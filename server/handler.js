"use strict";
/*
  Job Finder tailoring server: one Scaleway Serverless Function (Node 22).

  Job Finder's tailoring server: translation sends only ad text, application writing sends a CV and ad, and Mentor reads only a CV. The function checks the beta access code, limits how much each code can use, sends the request to Scaleway Generative APIs (Paris) with the prompts kept here on the server, and returns the text (or, for the Mentor, the advice as JSON) with the fact check, the style notes, a trace of where each sentence comes from and, for a CV, the keyword match kept apart from the evidence. It never stores or logs CV or ad text, or the words it flagged.

  Environment variables (set on the function in the Scaleway console):
    ALLOWED_ORIGINS   comma-separated sites allowed to call it, e.g. https://name.github.io  (add "null" to allow the downloaded file)
    AI_MODEL          model name, default mistral-medium-3.5-128b
    AI_MODELS         optional comma-separated models a request may pick instead (for comparing models side by side)
    AI_BASE_URL       default https://api.scaleway.ai/v1
    LIMIT_PER_HOUR    requests per access code per hour, default 15
    LIMIT_PER_DAY     requests per access code per day, default 40
    TRANSLATE_PER_HOUR  ad translations per access code per hour, default 20 (counted apart from the other tasks)
    TRANSLATE_PER_DAY   ad translations per access code per day, default 60
  Secret environment variables:
    AI_KEY            an IAM API secret key that is allowed to use Generative APIs
    ACCESS_CODES      comma-separated SHA-256 hashes of the beta access codes (make them with make-codes.mjs)
*/
const crypto = require("crypto");
const { PROMPTS, TASKS, AD_TASKS, CV_TASKS, OPTIONS, parseMentor } = require("./prompts.js");
const { finish } = require("./pipeline.js");
const { cleanAd, trimAd } = require("./factcheck.js");

// An ad longer than MAX_AD is cut at a paragraph and the answer says so, rather than refused. A short excerpt (the few
// lines a listing shows) is accepted down to MIN_EXCERPT when the person has chosen to go ahead with it.
// MAX_FACTS is for what the person adds that their CV leaves out, read as part of the CV.
const MAX_CV = 20000, MAX_AD = 20000, MAX_EXTRA = 2000, MAX_FACTS = 3000, MIN_AD = 100, MIN_EXCERPT = 30;
// The whole request, in bytes after any base64 decoding, checked before it is parsed. A CV at its limit plus a long ad
// (cut to MAX_AD after cleaning, so it may arrive longer) in Swedish letters, which take two bytes each, fits well inside.
const MAX_BODY = 256 * 1024, MAX_MODEL = 100;
// The fields a request may carry, and their types. Anything else is refused, so a request can't smuggle in a prompt
// or grow without limit. "model" is for compare.html, and is still only honoured when it is on AI_MODELS.
const FIELDS = { code: "string", task: "string", lang: "string", cv: "string", extra: "string", facts: "string", job: "object", excerpt: "boolean", model: "string" };
const JOB_FIELDS = { title: "string", employer: "string", text: "string" };
// The one hard limit here. The CV has its own too_long answer further down, an access code longer than any real one is
// simply not accepted, the ad is cut at a paragraph, and extra, facts, title and employer are cut to their lengths, all
// as before; MAX_BODY bounds every one of them.
const LIMITS = { model: MAX_MODEL };
const usage = new Map();   // access code hash -> timestamps of recent requests (per running instance)

const env = k => (process.env[k] || "").trim();
const list = k => env(k).split(",").map(s => s.trim()).filter(Boolean);
const sha256 = s => crypto.createHash("sha256").update(s, "utf8").digest("hex");

function corsHeaders(origin) {
  return { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600", "Vary": "Origin" };
}
function reply(status, data, origin) {
  return { statusCode: status, headers: { "Content-Type": "application/json; charset=utf-8", ...(origin ? corsHeaders(origin) : {}) }, body: JSON.stringify(data) };
}
const fail = (status, code, origin, extra = {}) => reply(status, { error: code, ...extra }, origin);

function codeOk(code) {
  if (typeof code !== "string" || code.length < 6 || code.length > 64) return null;
  const h = sha256(code.trim().toUpperCase());
  const hb = Buffer.from(h, "hex");
  for (const allowed of list("ACCESS_CODES")) {
    const ab = Buffer.from(allowed.toLowerCase(), "hex");
    if (ab.length === hb.length && crypto.timingSafeEqual(ab, hb)) return h;
  }
  return null;
}
// Translations are counted in their own bucket, so translating ads never uses up a tester's tailoring and Mentor requests
function overLimit(h, now = Date.now(), kind = "write") {
  const translate = kind === "translate";
  const perHour = +env(translate ? "TRANSLATE_PER_HOUR" : "LIMIT_PER_HOUR") || (translate ? 20 : 15);
  const perDay = +env(translate ? "TRANSLATE_PER_DAY" : "LIMIT_PER_DAY") || (translate ? 60 : 40);
  const key = translate ? h + ":translate" : h;
  const times = (usage.get(key) || []).filter(t => now - t < 864e5);
  const lastHour = times.filter(t => now - t < 36e5).length;
  if (lastHour >= perHour || times.length >= perDay) { usage.set(key, times); return { perHour, perDay }; }
  times.push(now); usage.set(key, times);
  return null;
}
// Wrong access codes, per address: past BAD_MAX in BAD_WINDOW, every request from that address is refused until the
// window has passed, so codes can't be guessed in bulk. Kept in the same per-instance map as the usage limits (see
// SETUP.md), as a hash of the address, never the address itself, and only for the window.
const BAD_MAX = 10, BAD_WINDOW = 15 * 60000;
const addrKey = ip => "bad:" + sha256("job-finder attempts " + ip).slice(0, 32);
// The address the platform's proxy added: the last one in X-Forwarded-For. Earlier ones are whatever the client sent.
function clientAddr(event) {
  const chain = header(event, "x-forwarded-for").split(",").map(s => s.trim()).filter(Boolean);
  return chain.length ? chain[chain.length - 1] : (event.requestContext?.identity?.sourceIp || "");
}
function badCode(key, now = Date.now(), add = false) {
  const times = (usage.get(key) || []).filter(t => now - t < BAD_WINDOW);
  if (add) times.push(now);
  if (times.length) usage.set(key, times); else usage.delete(key);
  return times.length >= BAD_MAX ? { retryAfter: Math.ceil((times[0] + BAD_WINDOW - now) / 1000) } : null;
}
function header(event, name) {
  const h = event.headers || {};
  const k = Object.keys(h).find(x => x.toLowerCase() === name);
  return k ? String(h[k]) : "";
}

const isPlain = v => v !== null && typeof v === "object" && !Array.isArray(v);
// Checks the shape of a parsed request: a plain object with known fields of the right types and sizes. Returns null
// when it is fine, or [status, error code] to answer with. Says nothing about which field, so the answer gives nothing away.
function badShape(req) {
  if (!isPlain(req)) return [400, "bad_body"];
  for (const [k, v] of Object.entries(req)) {
    if (!Object.hasOwn(FIELDS, k)) return [400, "unknown_field"];
    if (FIELDS[k] === "object" ? !isPlain(v) : typeof v !== FIELDS[k]) return [400, "bad_field"];
    if (LIMITS[k] && v.length > LIMITS[k]) return [413, "too_long"];
  }
  if (req.lang !== undefined && req.lang !== "sv" && req.lang !== "en") return [400, "bad_field"];
  if (req.job) for (const [k, v] of Object.entries(req.job)) {
    if (!Object.hasOwn(JOB_FIELDS, k)) return [400, "unknown_field"];
    if (typeof v !== JOB_FIELDS[k]) return [400, "bad_field"];
  }
  return null;
}
// The request body as text, or null when it is larger than MAX_BODY bytes. Base64 is measured after decoding.
function bodyText(event) {
  const raw = event.body == null ? "" : String(event.body);
  if (event.isBase64Encoded) {
    if (raw.length > Math.ceil(MAX_BODY / 3) * 4 + 4) return null;
    const buf = Buffer.from(raw, "base64");
    return buf.length > MAX_BODY ? null : buf.toString("utf8");
  }
  return Buffer.byteLength(raw, "utf8") > MAX_BODY ? null : raw;
}

async function callModel(messages, model, { maxTokens = 2500, temperature = 0.4, timeout = 90000 } = {}) {
  const base = env("AI_BASE_URL") || "https://api.scaleway.ai/v1";
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    const r = await fetch(`${base.replace(/\/+$/, "")}/chat/completions`, {
      method: "POST", signal: ctrl.signal,
      headers: { "Authorization": `Bearer ${env("AI_KEY")}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model, messages, temperature, max_tokens: maxTokens }),
    });
    if (!r.ok) return { error: r.status === 429 ? "ai_busy" : "ai_error", status: r.status };
    const j = await r.json();
    const text = j?.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) return { error: "ai_empty" };
    // "length" means the model hit max_tokens and stopped mid-text, so the person is told the end is missing
    return { text: text.trim(), model, cut: j?.choices?.[0]?.finish_reason === "length", tokens: j.usage ? { in: j.usage.prompt_tokens, out: j.usage.completion_tokens } : null };
  } catch (e) {
    return { error: e.name === "AbortError" ? "ai_timeout" : "ai_unreachable" };
  } finally { clearTimeout(timer); }
}

// Answers every request, even one that makes the code below fail in a way nobody planned for: the person gets a plain
// "internal_error" and the log gets only that word and the kind of error, never its message, which could hold a CV.
async function handle(event) {
  let okOrigin = null;
  try {
    const origin = header(event, "origin") || "null", allowed = list("ALLOWED_ORIGINS");
    okOrigin = allowed.includes("*") || allowed.includes(origin) ? origin : null;
    return await handleRequest(event, okOrigin);
  } catch (err) {
    console.error(JSON.stringify({ result: "internal_error", kind: err && err.name || typeof err }));
    return fail(500, "internal_error", okOrigin);
  }
}

async function handleRequest(event, okOrigin) {
  const method = (event.httpMethod || "").toUpperCase();
  if (method === "OPTIONS") return okOrigin ? { statusCode: 204, headers: corsHeaders(okOrigin), body: "" } : { statusCode: 403, body: "" };
  if (!okOrigin) return fail(403, "origin_not_allowed", null);
  if (method !== "POST") return fail(405, "use_post", okOrigin);
  if (!env("AI_KEY") || !list("ACCESS_CODES").length) return fail(503, "not_configured", okOrigin);

  // The page always sends JSON. A request that says it is something else is refused; one that says nothing is read as JSON.
  const type = header(event, "content-type").split(";")[0].trim().toLowerCase();
  if (type && type !== "application/json") return fail(415, "use_json", okOrigin);
  const text = bodyText(event);
  if (text === null) return fail(413, "body_too_large", okOrigin);
  let req;
  try { req = JSON.parse(text); }
  catch { return fail(400, "bad_json", okOrigin); }
  const bad = badShape(req);
  if (bad) return fail(bad[0], bad[1], okOrigin);
  const addr = clientAddr(event), ak = addr ? addrKey(addr) : null;
  const blocked = ak && badCode(ak);
  if (blocked) return fail(429, "too_many_attempts", okOrigin, blocked);
  const h = codeOk(req.code);
  if (!h) { if (ak) badCode(ak, Date.now(), true); return fail(401, "bad_code", okOrigin); }
  const task = req.task, lang = req.lang === "en" ? "en" : "sv";
  if (!TASKS.includes(task)) return fail(400, "bad_task", okOrigin, { tasks: TASKS });
  const needsAd = AD_TASKS.includes(task), needsCv = CV_TASKS.includes(task);
  const cv = needsCv && typeof req.cv === "string" ? req.cv.trim() : "";
  let ad = needsAd && typeof req.job?.text === "string" ? cleanAd(req.job.text) : "", adTrimmed = null;
  if (ad.length > MAX_AD) { const cut = trimAd(ad, MAX_AD); adTrimmed = { from: ad.length, to: cut.length }; ad = cut; }
  const excerpt = req.excerpt === true && task !== "translate";
  if (needsCv && cv.length < 200) return fail(400, "cv_too_short", okOrigin);
  if (needsAd && ad.length < (excerpt ? MIN_EXCERPT : MIN_AD)) return fail(400, "ad_too_short", okOrigin, { min: MIN_AD, minExcerpt: MIN_EXCERPT });
  if (cv.length > MAX_CV) return fail(413, "too_long", okOrigin, { maxCv: MAX_CV, maxAd: MAX_AD });
  const limit = overLimit(h, Date.now(), task === "translate" ? "translate" : "write");
  if (limit) return fail(429, "limit_reached", okOrigin, limit);

  const job = task === "translate" ? { text: ad } : { title: String(req.job?.title || "").slice(0, 300), employer: String(req.job?.employer || "").slice(0, 200), text: ad, excerpt: excerpt || Boolean(adTrimmed) };
  const extra = typeof req.extra === "string" ? req.extra.slice(0, MAX_EXTRA) : "";
  // Only the tasks that read both a CV and an ad take additions to the CV; the Mentor reads the saved CV alone
  const facts = needsCv && needsAd && typeof req.facts === "string" ? req.facts.trim().slice(0, MAX_FACTS).trim() : "";
  const started = Date.now();
  const model = req.model && list("AI_MODELS").includes(req.model) ? req.model : (env("AI_MODEL") || "mistral-medium-3.5-128b");
  const mentor = task === "mentor";
  const year = new Date().getFullYear();
  const out = await callModel(PROMPTS[task](lang, { cv, job, extra, facts, year }), model, OPTIONS[task]);
  const data = mentor && !out.error ? parseMentor(out.text) : null;
  if (mentor && !out.error && !data) out.error = "ai_bad_format";
  // Cleaned in code, fact-checked, corrected once if the CV or letter claims something the CV doesn't back up, and
  // style-checked (see pipeline.js). One correction call at most, within what is left of the time.
  let check = null, style = null, fixed = 0, trace = null, counts = null, impact = null, repairTokens = null;
  if (!out.error && !mentor && task !== "translate") {
    const ask = (messages, options) => callModel(messages, model, { ...options, timeout: Math.max(15000, Math.min(options?.timeout || 90000, 100000 - (Date.now() - started))) });
    const done = await finish({ text: out.text, task, lang, cv: needsCv ? cv : "", facts, ad: needsCv && needsAd ? ad : "", job, extra, year }, ask);
    ({ check, style, fixed, trace, counts, impact, repairTokens } = done); out.text = done.text;
  }
  // What the request cost: the first call and, when the fact check asked for one, the correction call
  const totalTokens = out.tokens || repairTokens ? { in: (out.tokens?.in || 0) + (repairTokens?.in || 0), out: (out.tokens?.out || 0) + (repairTokens?.out || 0) } : null;
  // Only sizes, timings and how many things the check flagged are logged, never the CV, the ad or the flagged words
  console.log(JSON.stringify({ task, lang, model, cvChars: cv.length, adChars: ad.length, ...(facts ? { factsChars: facts.length } : {}), ms: Date.now() - started, result: out.error || "ok", tokens: out.tokens || null, ...(repairTokens ? { repairTokens } : {}), totalTokens, ...(out.cut ? { cut: true } : {}), ...(check ? { flagged: check.issues.length } : {}), ...(fixed ? { fixed } : {}), ...(style ? { even: style.even, buzzwords: style.words.length, ...(style.echoes?.length ? { echoes: style.echoes.length } : {}) } : {}),
    ...(counts ? { sentences: counts } : {}), ...(impact ? { terms: impact.terms, before: impact.before, after: impact.after, unsupported: impact.unsupported.length } : {}), ...(adTrimmed ? { adTrimmed: adTrimmed.from } : {}), ...(excerpt ? { excerpt: true } : {}) }));
  if (out.error) return fail(out.error === "ai_busy" ? 503 : 502, out.error, okOrigin);
  return reply(200, mentor ? { data, model: out.model, tokens: out.tokens } : { text: out.text, model: out.model, tokens: out.tokens, ...(repairTokens ? { repairTokens } : {}), ...(out.cut ? { cut: true } : {}), ...(check ? { check } : {}), ...(fixed ? { fixed } : {}), ...(style ? { style } : {}),
    ...(trace != null ? { trace } : {}), ...(impact ? { impact } : {}), ...(adTrimmed ? { adTrimmed } : {}), ...(excerpt ? { excerpt: true } : {}), ...(facts ? { facts: true } : {}) }, okOrigin);
}

module.exports = { handle, _test: { usage, sha256, addrKey, badCode } };
