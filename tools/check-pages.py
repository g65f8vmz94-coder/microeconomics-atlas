#!/usr/bin/env python3
"""Verify public links, course entry points and self-hosted reader assets under a project mount."""
from argparse import ArgumentParser
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Links(HTMLParser):
    def __init__(self, page):
        super().__init__(convert_charrefs=True)
        self.refs = []
        self.feed(page.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        for key in ('href', 'src'):
            if attrs.get(key):
                self.refs.append((tag, attrs.get('class', '').split(), attrs[key]))


def check(site):
    mount = 'https://pages.example/project/'
    ids = {'microeconomics', 'probability', 'managerial-economics', 'political-economy',
           'money-and-banking', 'marxist-principles'}

    def local(page, target):
        dest = urlsplit(urljoin(mount + page, target))
        if dest.scheme == 'data':
            return
        assert dest.hostname == 'pages.example' and dest.path.startswith('/project/'), (page, target)
        path = site / unquote(dest.path[len('/project/'):])
        if path.is_dir():
            path /= 'index.html'
        if not path.is_file() and not path.suffix:
            path = path.with_suffix('.html')
        assert path.is_file(), (page, target)

    home = Links(site / 'index.html')
    covers = [href for _, classes, href in home.refs if 'course-cover' in classes]
    assert set(covers) == {'./courses/' + name + '/' for name in ids}
    assert len(covers) == len(ids)
    assert len([1 for _, classes, _ in home.refs if 'materials-link' in classes]) == len(ids)
    entry_pages = ['index.html', 'materials.html', 'reader.html', 'course-status.html']
    entry_pages += ['courses/' + name + '/index.html' for name in ids]
    for page in entry_pages:
        for tag, classes, href in Links(site / page).refs:
            url = urlsplit(href)
            assert not (url.hostname or '').endswith('chatgpt.site'), (page, href)
            assert tag != 'iframe', (page, href)
            if url.netloc:
                assert tag == 'a' and 'course-cover' not in classes
            else:
                local(page, href)
    items = json.loads((site / 'catalog.json').read_text())['items']
    by_id = {row['id']: row for row in items}
    assert len(by_id) == len(items) and {row['course'] for row in items} == ids
    for row in items:
        assert unquote(row['originalUrl']) == './files/' + row['sha256'] + '/' + row['name']
        assert row['githubUrl'].startswith('https://github.com/') and '/releases/download/' in row['githubUrl']
        assert row['githubUrl'].endswith('/' + row['id'] + Path(row['name']).suffix.lower())
        if row.get('lessonUrl'):
            local('materials.html', row['lessonUrl'])
        refs = set(row.get('related', [])) | set(row.get('images', {}).values())
        refs.update(row[k] for k in ('previewId', 'supersededBy') if row.get(k))
        assert refs <= by_id.keys(), row['id']
    for review in json.loads((site / 'course-reviews.json').read_text())['courses']:
        for record in (review, review.get('assignment', {})):
            for field in ('lesson', 'source', 'prompt'):
                if record.get(field):
                    local('course-status.html', record[field])
    for asset in ('assets/reader.js', 'vendor/pdfjs/pdf.min.mjs', 'vendor/pdfjs/pdf.worker.min.mjs',
                  'vendor/marked.js', '.nojekyll'):
        assert (site / asset).is_file(), asset
    paths = [p for p in site.rglob('*') if p.is_file()]
    assert len(paths) <= 20000
    assert all(p.stat().st_size <= 25 * 1024 * 1024 for p in paths)
    assert json.loads((site / '_routes.json').read_text())['include'] == ['/files/*']
    print(f'{len(covers)} same-origin courses, {len(items)} material records, {len(paths)} published files')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('site', type=Path)
    check(parser.parse_args().site.resolve())
