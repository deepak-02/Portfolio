"""Check the public pages before deployment or against the live domain."""
import json
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://www.deepak-ck.in/'
PAGES = {SITE: 'ProfilePage', SITE + 'services/': 'CollectionPage', SITE + 'sanchara/': 'Article'}
LIVE = '--live' in sys.argv


def read(url):
    assert url.startswith(SITE), url
    if LIVE:
        with urlopen(url, timeout=15) as response:
            assert response.status == 200 and response.url == url, (url, response.url)
            assert 'noindex' not in response.headers.get('X-Robots-Tag', '').lower(), url
            return response.read()
    path = ROOT / urlsplit(url).path.lstrip('/')
    return (path / 'index.html' if path.is_dir() else path).read_bytes()


class Page(HTMLParser):
    def __init__(self, data):
        super().__init__()
        self.meta = {}
        self.links = []
        self.ids = set()
        self.h1 = 0
        self.canonicals = []
        self.title = ''
        self.schema = []
        self.capture = None
        self.feed(data.decode('utf-8-sig'))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids, a['id']
            self.ids.add(a['id'])
        if tag == 'meta':
            self.meta[a.get('property') or a.get('name')] = a.get('content', '')
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonicals.append(a['href'])
        if tag == 'a' and 'href' in a:
            self.links.append(a['href'])
        if tag == 'h1':
            self.h1 += 1
        if tag == 'title' or (tag == 'script' and a.get('type') == 'application/ld+json'):
            self.capture = tag

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = None

    def handle_data(self, data):
        if self.capture == 'title':
            self.title += data
        if self.capture == 'script':
            schema = json.loads(data)
            self.schema.extend(schema.get('@graph', [schema]))


def audit():
    robots = RobotFileParser()
    robots.parse(read(SITE + 'robots.txt').decode().splitlines())
    sitemap = SITE + 'sitemap.xml'
    assert sitemap in robots.site_maps()
    xml = ElementTree.fromstring(read(sitemap))
    assert {e.text for e in xml.findall('./{*}url/{*}loc')} == set(PAGES), 'Unexpected sitemap URLs'
    pages = {url: Page(read(url)) for url in PAGES}
    assert len({p.title for p in pages.values()}) == len(PAGES)
    assert len({p.meta['description'] for p in pages.values()}) == len(PAGES)
    for url, page in pages.items():
        meta = page.meta
        assert page.title and page.h1 == 1 and page.canonicals == [url], url
        assert 'noindex' not in meta['robots'].lower() and 'nofollow' not in meta['robots'].lower()
        assert meta['og:url'] == url and meta['og:image'] == meta['twitter:image']
        for prefix in ('og:', 'twitter:'):
            for key in ('title', 'description', 'image:alt'):
                assert meta[prefix + key].strip(), key
        assert read(meta['og:image'])[:2] in (b'\x89P', b'\xff\xd8')
        for bot in ('Googlebot', 'bingbot', 'OAI-SearchBot', 'PerplexityBot'):
            assert robots.can_fetch(bot, url) and robots.can_fetch(bot, meta['og:image']), bot
        entity, = [item for item in page.schema if item['@type'] == PAGES[url]]
        assert entity['url'] == url and entity['isPartOf']['@id'] == SITE + '#website'
        if PAGES[url] == 'CollectionPage':
            assert len(entity['mainEntity']['itemListElement']) == 6
            assert len(entity['hasPart']) == 2
        targets = {urljoin(url, href) for href in page.links}
        assert set(PAGES) - {url} <= targets, url
        for link in targets:
            target, _, anchor = link.partition('#')
            if target in pages and anchor:
                assert anchor in pages[target].ids, link
        print('PASS', url, entity['@type'])
    if not LIVE:
        toolkit = Page(read(SITE + 'freelance-client-toolkit.html'))
        assert 'noindex' in toolkit.meta['robots']


if __name__ == '__main__':
    audit()
