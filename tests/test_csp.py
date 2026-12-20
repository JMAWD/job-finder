"""The page's Content Security Policy (csp.py) with the real built page, as people get it.

    python3 build.py && python3 tests/test_csp.py

The other suites open the page with the policy switched off, because Playwright's checks written as strings run
through eval, which the policy forbids. This one keeps it on and uses only checks that need no eval. It goes through
the parts of the app that load or fetch anything (a search, the events, step 2 with its in-browser fact check, the
Market tab, My applications and its exports, the Mentor) and fails on any violation. Then it checks that the policy
really stops what it is there for: an inline event handler or a script slipped into the page.

The job services, the event calendars and the tailoring server are replaced with fixed answers, as in the other tests."""
import asyncio, json, pathlib, re, sys
from playwright.async_api import async_playwright

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from test_app import jobsearch, joblinks, history, check, passed, SW
from test_events import stockholm, malmo, kista, visit

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = (ROOT / 'index.html').as_uri()
TAILOR = json.loads(re.search(r'"tailor": ("[^"]*")', (ROOT / 'index.html').read_text(encoding='utf-8')).group(1))
AD_TEXT = 'Om tjänsten\nVi söker en software engineer som kan FMEA och kvalitetsarbete i produktionen.\n\nKvalifikationer\nErfarenhet av FMEA och 8D.\n' * 3
CV = 'Kvalitetsingenjör med åtta års erfarenhet av FMEA, 8D och leverantörsrevisioner inom fordonsindustrin. ' * 4
# Employer logos come from Arbetsförmedlingen's logo service. One loads, one is missing and must disappear quietly
PNG = bytes.fromhex('89504e470d0a1a0a0000000d4948445200000001000000010806000000'
                    '1f15c4890000000d49444154789c6360f8cfc0f01f0005000201e2a3b8a30000000049454e44ae426082')
LOGO = 'https://arbetsformedlingen.se/rest/employer-logo-api/api/v1/organisation/{}/logotyper/logo.png'
SW[0]['logo_url'] = LOGO.format('5560000001'); SW[2]['logo_url'] = LOGO.format('5560000002')
async def logos(route):
    ok_ = route.request.url == SW[0]['logo_url']
    await route.fulfill(status=200 if ok_ else 404, content_type='image/png' if ok_ else 'text/plain', body=PNG if ok_ else b'')

WATCH = """window.__csp = []; document.addEventListener('securitypolicyviolation', e => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI));"""

async def ads(route):
    url = route.request.url
    if '/ad/' in url:
        a = next((x for x in SW if url.rstrip('/').endswith('/' + x['id'])), None)
        return await route.fulfill(status=200, content_type='application/json', headers={'access-control-allow-origin': '*'},
                                   body=json.dumps({**a, 'description': {'text': AD_TEXT}}) if a else '{}')
    await jobsearch(route)

async def tailor(route):
    body = json.loads(route.request.post_data or '{}')
    reply = {'text': '## Det som matchar\n- FMEA: åtta års erfarenhet', 'model': 'test', 'tokens': {'in': 1, 'out': 1}, 'check': {'ok': True, 'issues': []}}
    if body.get('task') == 'translate': reply = {'text': 'About the job ' * 20, 'model': 'test'}
    await route.fulfill(status=200, content_type='application/json', headers={'access-control-allow-origin': '*'}, body=json.dumps(reply))

async def until(pg, js, timeout=15):
    """Waits for a condition without Playwright's string checks, which the policy would block"""
    for _ in range(int(timeout * 10)):
        if await pg.evaluate(js): return True
        await pg.wait_for_timeout(100)
    return False

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        ctx = await browser.new_context(locale='en-US', viewport={'width': 1280, 'height': 1000}, accept_downloads=True)
        await ctx.add_init_script(WATCH)
        await ctx.route('https://jobsearch.api.jobtechdev.se/**', ads)
        await ctx.route('https://links.api.jobtechdev.se/**', joblinks)
        await ctx.route('https://historical.api.jobtechdev.se/**', history)
        await ctx.route('https://stockholmsmassan.se/**', stockholm)
        await ctx.route('https://www.malmomassan.se/**', malmo)
        await ctx.route('https://www.kistamassan.se/**', kista)
        await ctx.route('https://data.visitsweden.com/**', visit)
        await ctx.route('https://arbetsformedlingen.se/rest/employer-logo-api/**', logos)
        if TAILOR: await ctx.route(TAILOR + '/**', tailor); await ctx.route(TAILOR, tailor)
        pg = await ctx.new_page(); errors = []; pg.on('pageerror', lambda e: errors.append(str(e)))
        await pg.goto(PAGE)
        policy = await pg.locator('meta[http-equiv="Content-Security-Policy"]').get_attribute('content')
        check('the page carries its policy, with no unsafe-eval and no inline scripts allowed by name',
              policy.startswith("default-src 'none'") and 'unsafe-eval' not in policy and "script-src 'unsafe-inline'" not in policy, policy)

        await pg.fill('#place', 'Göteborg'); await pg.fill('#kw-input', 'software engineer'); await pg.press('#kw-input', 'Enter')
        await pg.click('#go')
        await pg.locator('article.co').first.wait_for(timeout=20000)
        check('a search works under the policy', await pg.locator('article.co').count() > 0)
        loaded = await until(pg, "() => [...document.querySelectorAll('img.logo')].some(i => i.complete && i.naturalWidth > 0)", 10)
        await pg.wait_for_timeout(500)
        logo_state = await pg.evaluate("() => [...document.querySelectorAll('img.logo')].map(i => [i.getAttribute('src').split('/')[8], i.complete && i.naturalWidth > 0])")
        check('employer logos load under the policy', loaded, logo_state)
        check('a logo that fails to load is removed, not shown broken', all(ok_ for _, ok_ in logo_state) and not any(o == '5560000002' for o, _ in logo_state), logo_state)
        await pg.locator('#events .ev-name').first.wait_for(timeout=15000)
        check('the event calendars load under the policy', await pg.locator('#events .ev-name').count() > 0)

        if TAILOR:
            await pg.evaluate("openTailor('101', 'list')")
            check('step 2 opens and fetches the full ad', await until(pg, "(document.getElementById('tl-ad') || {}).value?.includes('Kvalifikationer')"))
            await pg.fill('#tl-code', 'TESTA-CODE2'); await pg.fill('#tl-cv', CV)
            await pg.locator('#tailor [data-tl=go]').click()
            await pg.locator('#tailor .tl-out', has_text='Det som matchar').wait_for(timeout=15000)
            check('step 2 reaches the tailoring server under the policy', 'FMEA' in await pg.locator('#tailor .tl-out').inner_text())
            check('the fact check and style check run in the browser without eval', await pg.evaluate("() => !!checks() && typeof compiled('style', m => m.styleCheck) === 'function'"))
            await pg.keyboard.press('Escape')

        await pg.click('#tab-market'); await pg.wait_for_timeout(500)
        check('the Market tab draws its charts under the policy', await pg.locator('#market .mk-chart').count() > 0)
        await pg.click('#tab-app'); await pg.wait_for_timeout(300)
        async with pg.expect_download() as dl: await pg.click('#bk-down')
        check('a backup downloads under the policy', (await dl.value).suggested_filename.startswith('job-finder-backup-'))
        if TAILOR:
            await pg.click('#tab-mentor'); await pg.wait_for_timeout(300)
            check('the Mentor opens under the policy', await pg.locator('#mentor').is_visible())

        violations = await pg.evaluate('window.__csp')
        check('nothing the app does breaks the policy', violations == [], violations)
        check('no script errors', not errors, errors)

        # What the policy is for: markup or a script slipped into the page can't run
        await pg.evaluate("""() => { const d = document.createElement('div'); d.innerHTML = '<img src="data:," onerror="window.__ran = 1">'; document.body.append(d); }""")
        await pg.wait_for_timeout(300)
        check('an inline event handler slipped into the page does not run', await pg.evaluate('window.__ran') is None and any('script-src' in v for v in await pg.evaluate('window.__csp')),
              await pg.evaluate('window.__csp'))
        await pg.evaluate("() => { const s = document.createElement('script'); s.textContent = 'window.__ran2 = 1'; document.body.append(s); }")
        await pg.wait_for_timeout(200)
        check('a script element slipped into the page does not run', await pg.evaluate('window.__ran2') is None)
        await browser.close()
    print(f'{len(passed)} checks passed')

if __name__ == '__main__':
    try: asyncio.run(main())
    except AssertionError as e: print('FAILED', e); sys.exit(1)
