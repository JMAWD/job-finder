"""The page's Content Security Policy, as a <meta> tag that build.py writes into the page.

The page runs only its own inline scripts, each allowed by its SHA-256 hash, so a script that someone manages to slip
into the page doesn't run, nor do inline event handlers (onerror= and the like), javascript: links or eval. It talks
only to the services below and to the tailoring server, and loads nothing else from the web.

A test that edits the built page (another server address, other market figures) changes a script, so its hash changes
too: call apply() on the edited page, with the test server in `extra`, to bring the policy up to date.
"""
import base64, hashlib, re
from urllib.parse import urlsplit

# Everything the page fetches: JobTech's three APIs and the four event calendars. The tailoring server is added from
# config.json.
CONNECT = ['https://jobsearch.api.jobtechdev.se', 'https://links.api.jobtechdev.se', 'https://historical.api.jobtechdev.se',
           'https://stockholmsmassan.se', 'https://www.kistamassan.se', 'https://www.malmomassan.se', 'https://data.visitsweden.com']
# Employer logos, from Arbetsförmedlingen's logo service (logo_url in JobTech's ads)
IMG = ['https://arbetsformedlingen.se']
PLACEHOLDER = '<!--__CSP__-->'
META = re.compile(r'<meta http-equiv="Content-Security-Policy" content="[^"]*">')
SCRIPT = re.compile(r'<script>(.*?)</script>', re.S)


def origin(url):
    """The scheme and host of an address, which is what a policy lists"""
    u = urlsplit(url.strip())
    return f'{u.scheme}://{u.netloc}' if u.scheme and u.netloc else ''


def policy(page, extra=()):
    hashes = ' '.join("'sha256-%s'" % base64.b64encode(hashlib.sha256(m.group(1).encode('utf-8')).digest()).decode()
                      for m in SCRIPT.finditer(page))
    connect = ' '.join(dict.fromkeys(CONNECT + [o for o in map(origin, extra) if o]))
    return '; '.join([
        "default-src 'none'",
        f'script-src {hashes}',
        "style-src 'unsafe-inline'",      # the page's own <style> and style="" attributes; no style sheets from elsewhere
        'img-src data: ' + ' '.join(IMG),  # the icon is a data: address; employer logos come from IMG
        f'connect-src {connect}',
        "base-uri 'none'",
        "form-action 'none'",
        "object-src 'none'",
    ])


def apply(page, extra=()):
    """The page with its policy written in, or brought up to date if it already has one"""
    tag = f'<meta http-equiv="Content-Security-Policy" content="{policy(page, extra)}">'
    if PLACEHOLDER in page:
        return page.replace(PLACEHOLDER, tag, 1)
    assert META.search(page), 'the page has no Content-Security-Policy tag or placeholder'
    return META.sub(lambda _: tag, page, count=1)
