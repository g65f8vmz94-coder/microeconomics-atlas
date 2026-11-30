#!/usr/bin/env python3
"""Build the portable GitHub Pages site from the course-library branch.

Run from any directory: python3 tools/build-pages.py --output _site
The destination must be new or empty. The build does not need the network or Node.
For changes to course content, regenerate courses/course-library/dist first.
"""
import argparse
from html import escape
import json
from pathlib import Path
import re
import shutil
import tempfile
from urllib.parse import unquote, urlsplit


TEMPLATES = Path(__file__).resolve().with_name('pages')
ROOT_ATTR = re.compile(r'(?P<attr>\b(?:href|src)=)(?P<q>["\'])(?P<path>/(?!/)[^"\']*)(?P=q)')
RELEASE_URL = re.compile(r'\((https://github\.com/[\w.-]+/[\w.-]+/releases/download/[^()\s]+)\)')


def read(path):
    return path.read_text(encoding='utf-8')


def write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(value, encoding='utf-8')


def change(text, old, new):
    if old not in text:
        raise ValueError(f'Missing build input {old!r}. Check the updated course source.')
    return text.replace(old, new)


def write_json(path, data):
    write(path, json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')


def public_catalog(root):
    catalog = json.loads(read(root / 'catalog.json'))
    records = json.loads(read(root / 'materials.json'))
    by_id = {row['id']: row for row in records}
    mirrors = {urlsplit(url).path.rsplit('/', 1)[1]: url
               for url in RELEASE_URL.findall(read(root / 'MATERIALS.md'))}
    origins = {urlsplit(row['url']).netloc for row in records}
    if len(origins) != 1 or len(by_id) != len(records) or {row['id'] for row in catalog['items']} != set(by_id):
        raise ValueError('The public material catalog and download manifest disagree.')
    library = 'https://' + origins.pop()
    for item in catalog['items']:
        record = by_id[item['id']]
        url = urlsplit(record['url'])
        expected = '/files/' + item['sha256'] + '/' + item['name']
        if (url.scheme != 'https' or unquote(url.path) != expected or
                any(record[k] != item[k] for k in ('name', 'sha256', 'size'))):
            raise ValueError('Download record mismatch: ' + item['id'])
        filename = item['id'] + Path(item['name']).suffix.lower()
        item['originalUrl'] = record['url']
        item['githubUrl'] = mirrors[filename]
        if item.get('lessonUrl', '').startswith('/courses/'):
            item['lessonUrl'] = library + item['lessonUrl']
    return library, catalog


def relative_html(text, prefix, library=None):
    def rewrite(match):
        path = match['path']
        link = library + path if library and path.startswith('/courses/') else prefix + path[1:]
        return match['attr'] + match['q'] + link + match['q']
    return ROOT_ATTR.sub(rewrite, text)


def course_home(dist, out, courses, library):
    text = relative_html(read(dist / 'index.html'), './', library)
    images = change(read(TEMPLATES / 'images.js'), '@@LIBRARY@@', library)
    text = change(text, '</head>', '  <link rel="stylesheet" href="./assets/pages.css">\n'
                  '  <script>\n' + images + '</script>\n</head>')
    for course in courses:
        if not course['site'].startswith('/courses/'):
            continue
        course_id = course['id']
        if not (dist / 'courses' / course_id / 'index.html').is_file():
            raise ValueError('Missing course backup: ' + course_id)
        subject = escape(course['subject'], quote=True)
        backup = (f'<a class="pages-backup" href="./courses/{course_id}/" '
                  f'aria-label="{subject}备用入口">备用入口</a>')
        material_link = re.compile(r'(<a class="materials-link" href="(?:\./)?materials\.html\?course='
                                   + re.escape(course_id) + r'"[^<>]*>[^<>]*</a>)')
        text, count = material_link.subn(lambda m: '<div class="course-actions">' + m[1] + backup + '</div>', text)
        if count != 1:
            raise ValueError('Expected one course window for ' + course_id)
    write(out / 'index.html', text)


def course_backups(dist, out, library):
    shutil.copytree(dist / 'courses', out / 'courses')
    for index in (out / 'courses').glob('*/index.html'):
        name = index.parent.name
        text = relative_html(read(index), '../../')
        bridge = '<nav><a href="../../">课程书房</a>'
        canonical = escape(library + '/courses/' + name + '/', quote=True)
        text = change(text, bridge, f'<nav><a href="{canonical}">常用课程入口</a><a href="../../">课程书房</a>')
        text = change(text, '<span>正式开放', '<span>备用入口 · 学习记录保存在当前站点。正式开放')
        write(index, text)

    # These three course snapshots generate reader URLs at runtime from their document's URL.
    rewrites = {
        'political-economy/app.js': [
            ("'/reader.html?id=", "'../../reader.html?id="),
            ("location.pathname.startsWith('/courses/political-economy/')", "location.pathname.includes('/courses/political-economy/')"),
            ("returnLink.href='/'", "returnLink.href='../../'"),
        ],
        'money-and-banking/models/course-materials.mjs': [
            ("inLibrary ? '/' : library + '/'", "inLibrary ? '../../' : library + '/'"),
            ("(inLibrary ? '' : library) + '/reader.html?id='", "(inLibrary ? '../../' : library + '/') + 'reader.html?id='"),
        ],
        'marxist-principles/content/reader-ui.js': [
            ('href="/reader.html?', 'href="../../reader.html?'),
            ('href="/materials.html?', 'href="../../materials.html?'),
        ],
    }
    for file, replacements in rewrites.items():
        path = out / 'courses' / file
        text = read(path)
        for old, new in replacements:
            text = change(text, old, new)
        write(path, text)


def materials_and_review(dist, out, catalog, library):
    for page in ('materials.html', 'course-status.html'):
        text = relative_html(read(dist / page), './')
        write(out / page, text.replace('正在读取云端资料目录', '正在读取资料目录'))
    write_json(out / 'catalog.json', catalog)
    reviews = json.loads(read(dist / 'course-reviews.json'))
    for review in reviews['courses']:
        if review['lesson'].startswith('/courses/'):
            review['lesson'] = library + review['lesson']
        for task in (review, review.get('assignment', {})):
            for field in ('prompt', 'source'):
                if task.get(field, '').startswith('/'):
                    task[field] = '.' + task[field]
    write_json(out / 'course-reviews.json', reviews)
    shutil.copytree(dist / 'handoffs', out / 'handoffs')

    assets = out / 'assets'
    for source in (dist / 'assets').iterdir():
        if source.is_file() and source.suffix in {'.css', '.webp', '.png', '.txt'}:
            shutil.copyfile(source, assets / source.name)
    scripts = {
        'material-navigation.mjs': [("'/materials.html", "'./materials.html"), ("'/reader.html?", "'./reader.html?")],
        'course-status.js': [("fetch('/course-reviews.json')", "fetch('./course-reviews.json')")],
        'materials.js': [
            ("fetch('/api/materials')", "fetch('./catalog.json')"),
            ("'/#course-", "'./#course-"), ("'/#courses'", "'./#courses'"),
            ("'/files/' + item.sha256 + '/' + encodeURIComponent(item.name)", "item.originalUrl"),
            ("actions.append(download);", "actions.append(download, link('GitHub 备用下载', item.githubUrl));"),
            ("正在读取云端资料目录", "正在读取资料目录"), ("云端已保存", "目录共收录"),
        ],
    }
    for name, replacements in scripts.items():
        text = read(dist / 'assets' / name)
        for old, new in replacements:
            text = change(text, old, new)
        write(assets / name, text)
    for source, dest in [('reader.html', out / 'reader.html'), ('pages-reader.mjs', assets / 'pages-reader.mjs')]:
        write(dest, change(read(TEMPLATES / source), '@@LIBRARY@@', library))
    shutil.copyfile(TEMPLATES / 'pages.css', assets / 'pages.css')


def build(root, out):
    course_library = root / 'courses' / 'course-library'
    dist = course_library / 'dist'
    library, catalog = public_catalog(root)
    courses = json.loads(read(course_library / 'content' / 'courses.json'))
    (out / 'assets').mkdir(parents=True)
    course_home(dist, out, courses, library)
    course_backups(dist, out, library)
    materials_and_review(dist, out, catalog, library)
    (out / '.nojekyll').touch()
    return len(courses), sum(not item.get('hidden') for item in catalog['items'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=TEMPLATES.parents[1], help='course-library checkout')
    parser.add_argument('--output', type=Path, required=True, help='new or empty output directory')
    args = parser.parse_args()
    output = args.output.resolve()
    if output.exists() and (not output.is_dir() or any(output.iterdir())):
        parser.error('Choose a new or empty output directory.')
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temporary:
        stage = Path(temporary) / 'site'
        courses, materials = build(args.root.resolve(), stage)
        stage.replace(output)
    print(f'Built {courses} course entries and {materials} visible materials in {output}')
