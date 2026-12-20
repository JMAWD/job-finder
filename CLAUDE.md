# Job Finder: handoff

Read this first. Open other files only when the task needs them.

## What it is
Free job search for Sweden in one HTML file, plus a small AI server for step 2 (tailored CV, cover letter, interview prep, ad translation) and the Mentor. Swedish and English. Everything user-side stays in the browser.

- Repo: https://github.com/JMAWD/job-finder (public, all rights reserved since 20 Oct 2026)
- Live: https://jmawd.github.io/job-finder/
- Full docs: README in the repo. Jump to the part you need:
  - [What it does](https://github.com/JMAWD/job-finder#what-it-does)
  - [How it works](https://github.com/JMAWD/job-finder#how-it-works)
  - [Writing like a person](https://github.com/JMAWD/job-finder#writing-like-a-person)
  - [The fact check](https://github.com/JMAWD/job-finder#the-fact-check)
  - [Tests](https://github.com/JMAWD/job-finder#tests)
- Server setup: `server/SETUP.md`
- Releasing: `RELEASING.md` (one PR; merging deploys the server and publishes the release)

## Work list
Jira project Job Finder (JF), only for this app. Nothing from other projects goes in it.
https://johnmawdsley.atlassian.net/jira/software/projects/JF/boards
Open work: `project = JF AND statusCategory != Done`. Fetch only summary and status.

## File map
| Area | File |
|---|---|
| Layout and styles | `src/shell.html` |
| Search, tracking, i18n, everything else | `src/app.js` |
| Step 2 panel, PDF (`pdfBlob`) | `src/tailor.js` |
| Mentor | `src/mentor.js` |
| Fairs and events | `src/events.js` |
| Market tab, rejection pop-up | `src/market.js` |
| Places, English titles | `src/munis.txt`, `src/titles.txt` |
| AI server (Scaleway, Node 22) | `server/` |
| Fact check and sentence trace | `server/factcheck.js` |
| Dash removal, style check | `server/style.js` |
| Correction pass | `server/pipeline.js` |
| Content Security Policy | `csp.py` |
| Release (version bump, notes, deploy) | `release.py`, `docs/releases/`, `.github/workflows/release.yml` |
| Monthly market data | `market.py`, `data/market.json`, `.github/workflows/market.yml` |

Build: `python3 build.py` joins `src/` into `Job Finder.html`.

## Rules that must not break
- AI text: no em or en dashes as punctuation, uneven job lengths, no buzzwords, nothing made bigger, names never translated.
- Never invent experience. The fact check is plain code, not a second AI call.
- Server never logs the CV, the ad or flagged words. Sizes, timings and counts only.
- Mentor never estimates or uses age.
- No accounts, cookies or tracking. Swedish and English both updated for any UI text.

## Tests (run only the one that fits the change)
- Search, tracking, UI: `python3 build.py && python3 tests/test_app.py`
- Step 2: `python3 tests/test_tailor.py`
- Mentor: `python3 tests/test_mentor.py`
- Market: `python3 tests/test_market.py`, `python3 tests/test_market_counts.py`
- Events: `python3 tests/test_events.py`
- Server: `cd server && node --test`
Full suite only before a release.

## How we work
- One chat per Jira story. Start with the ticket key and the file or function.
- When John says yes to an addition: build, test, push, update README, cut the release, without asking at each step. Cutting the release means `python3 release.py X.Y.Z`, notes in `docs/releases/`, merge; never the browser.
- After a change, update the README section it touched and add a line under "Recent changes" below. Keep this file under a page.

## Recent changes
- 2026-10-27: Set up this handoff and the Jira project JF.
- 2026-10-27 (1.8.2): Key achievements at the top of the tailored CV (`server/prompts.js`, echo check in `server/style.js`); CV aims at two full pages from real material and `pdfBlob` fits the layout to its pages (`fitPages` in `src/tailor.js`).
- 2026-10-27: Release workflow: merging a version bump deploys to Scaleway and publishes the release (`RELEASING.md`).
- 2026-11-01 (1.8.3): Ads whose text states another place than their address are placed by the text (`statedMunis`, `placeFromText`, `inPlace` in `src/app.js`).
- 2026-11-11 (1.8.4): Dated export of sent applications on My applications, for Arbetsförmedlingen (`exportAppsHtml`, `appRows`, `sentApps` in `src/app.js`).
- 2026-12-19: Pull-request CI runs the build check and every test suite (`.github/workflows/ci.yml`); test packages pinned in `tests/requirements.txt`; `JF_SHOTS` keeps screenshots out of the repo; market test pinned to the 20 Oct figures.
- 2026-12-19: Server checks the request's size, type and fields before anything else (`badShape`, `bodyText` and the outer `handle` in `server/handler.js`); page messages `tl.e.big` and `tr.e.big`.
- 2026-12-19: Correction-call tokens reported as `repairTokens` in the answer and the log, with `totalTokens` in the log; `server/compare.html` counts them in its cost.
- 2026-12-19: CSV export neutralises formula-like cells (`csvCell`, `CSV_FORMULA` in `src/app.js`); Excel export already safe (text cells).
- 2026-12-19: Links from JobTech, event calendars and backups pass `webUrl` or `linkHref` (`src/app.js`) when read and again where they become an href: http, https and one checked mailto only.
- 2026-12-19: Backup restore reads and checks the whole file before changing anything (`readBackup`, `cleanSnap` in `src/app.js`): 20 MB cap, version check, `__proto__`/`constructor`/`prototype` keys dropped.
- 2026-12-19: CV files read through `readCvFile` (`src/tailor.js`, used by step 2 and the Mentor): 10 MB file, 8 MB unpacked, 100,000 characters; zip offsets checked.
- 2026-12-19: Content Security Policy in the page (`csp.py`, applied by `build.py`); fact and style checks built in as their own scripts (`JF_MODULES`), no `new Function`; policy tested in `tests/test_csp.py`, other suites use `bypass_csp`. New fetch hosts go in `csp.CONNECT`, image hosts in `csp.IMG`; no inline event handlers (the policy blocks them).
- 2026-12-19: Content Security Policy in the page (`csp.py`, applied by `build.py`); fact and style checks built in as their own scripts (`JF_MODULES`), no `new Function`; policy tested in `tests/test_csp.py`, other suites use `bypass_csp`. New fetch hosts go in `csp.CONNECT`.
- 2026-12-19: Wrong access codes throttled per address, 10 in 15 minutes (`badCode`, `clientAddr` in `server/handler.js`); page message `tl.e.attempts`.

## Parked
- Moving step 2, Mentor and server to a private repo (on hold).
- Name Kindvance: trademark and app store checks pending.
