#!/usr/bin/env python3
"""Check a built Pages directory against a nested project URL, without network access."""
from argparse import ArgumentParser
from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Links(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.ids = set()
        self.feed(path.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        for attribute in ('href', 'src'):
            if attrs.get(attribute):
                self.links.append((attrs[attribute], attrs.get('class', '').split()))


def check(site):
    pages = {path.relative_to(site).as_posix(): Links(path) for path in site.rglob('*.html')}
    mount = '/test/project/site/'
    host = 'https://pages.example'
    counts = Counter()

    def local(path, href):
        destination = urlsplit(urljoin(host + mount + path, href))
        if destination.geturl().startswith('data:') or destination.netloc != 'pages.example':
            return
        assert destination.path.startswith(mount), f'{path}: escaped project directory at {href}'
        name = unquote(destination.path[len(mount):])
        target = site / name
        if target.is_dir():
            name = (target / 'index.html').relative_to(site).as_posix()
            target = site / name
        assert target.is_file(), f'{path}: missing {href}'
        counts['local references'] += 1
        fragment = unquote(destination.fragment)
        # Course routes and material/review records are rendered from JSON by their application.
        if fragment and name in pages and not fragment.startswith(('/', 'material-', 'review-')):
            assert fragment in pages[name].ids, f'{path}: missing anchor {href}'

    for name, parsed in pages.items():
        for href, classes in parsed.links:
            local(name, href)
            if name == 'index.html':
                for group in ('course-cover', 'materials-link', 'pages-backup'):
                    if group in classes:
                        counts[group] += 1
                        if group == 'course-cover':
                            assert href.startswith('https://'), f'Missing established study origin: {href}'
    assert counts['course-cover'] == counts['materials-link'] == 6
    assert counts['pages-backup'] == 3

    catalog = json.loads((site / 'catalog.json').read_text(encoding='utf-8'))['items']
    ids = set(row['id'] for row in catalog)
    assert len(ids) == len(catalog)
    for row in catalog:
        assert row['originalUrl'].startswith('https://')
        assert unquote(urlsplit(row['originalUrl']).path) == '/files/' + row['sha256'] + '/' + row['name']
        assert row['githubUrl'].startswith('https://github.com/') and '/releases/download/' in row['githubUrl']
        assert row['githubUrl'].endswith('/' + row['id'] + Path(row['name']).suffix.lower())
        related = list(row.get('related', [])) + list(row.get('images', {}).values())
        related += [row[key] for key in ('previewId', 'supersededBy') if row.get(key)]
        assert set(related) <= ids, f'Broken material relationships: {row["id"]}'
        counts['visible materials'] += not row.get('hidden')
    for record in json.loads((site / 'course-reviews.json').read_text(encoding='utf-8'))['courses']:
        assert record['lesson'].startswith('https://')
        for task in (record, record.get('assignment', {})):
            for field in ('prompt', 'source'):
                if field in task:
                    local('course-status.html', task[field])
    assert (site / '.nojekyll').is_file()
    print(dict(counts, pages=len(pages), files=len(catalog)))


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('site', type=Path)
    check(parser.parse_args().site.resolve())
