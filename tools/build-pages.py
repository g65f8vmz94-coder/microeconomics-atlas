#!/usr/bin/env python3
"""Build the six courses, course library and reader from the checked-in course sources."""
import argparse
import json
from pathlib import Path
import re
import shutil
import sys
import tempfile
from urllib.parse import urlsplit, urlunsplit

TEMPLATES = Path(__file__).resolve().with_name('pages')
sys.path.insert(0, str(TEMPLATES))
from native_reader import build_reader
from standalone_courses import build_courses

PUBLIC_BASE = 'https://kechengshufang.pages.dev/'
ROOT_ATTR = re.compile(r"""(\b(?:href|src)=)(["'])(/(?!/)[^"']*)\2""")
HREF = re.compile(r"""(\bhref=)(["'])(https://[^"']*)\2""")


def read(path):
    return path.read_text(encoding='utf-8')


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding='utf-8')


def relative_html(text, prefix):
    return ROOT_ATTR.sub(lambda m: m[1] + m[2] + prefix + m[3][1:] + m[2], text)


def course_home(dist, courses):
    hosts = {urlsplit(course['site']).hostname: course['id'] for course in courses
             if course['site'].startswith('https://')}

    def target(match):
        url = urlsplit(match[3])
        course = hosts.get(url.hostname)
        if course is None:
            return match[0]
        path = url.path.lstrip('/')
        if path and course in ('microeconomics', 'probability') and not Path(path).suffix:
            path += '.html'
        href = urlunsplit(('', '', './courses/' + course + '/' + path, url.query, url.fragment))
        return match[1] + match[2] + href + match[2]

    text = HREF.sub(target, relative_html(read(dist / 'index.html'), './'))
    text = re.sub(r'(<a\b[^>]*href="\./courses/[^"]*") target="_blank" rel="noopener noreferrer"', r'\1', text)
    return text.replace('（新标签页）', '')


def rewrite_file(path, pairs):
    text = read(path)
    for old, new in pairs:
        if old not in text:
            raise ValueError(f'{path.name}: expected {old!r} in upstream course source')
        text = text.replace(old, new)
    write(path, text)


def library_courses(dist, out):
    destination = out / 'courses'
    shutil.copytree(dist / 'courses', destination)
    for index in destination.glob('*/index.html'):
        write(index, relative_html(read(index), '../../'))
    rewrites = {
        'political-economy/app.js': [
            ("'/reader.html?id=", "'../../reader.html?id="),
            ("location.pathname.startsWith('/courses/political-economy/')", "location.pathname.includes('/courses/political-economy/')"),
            ("returnLink.href='/'", "returnLink.href='../../'"),
        ],
        'money-and-banking/models/course-materials.mjs': [
            ("const library = 'https://course-library-mingze.synb636.chatgpt.site';",
             "const library = new URL('../../', document.baseURI).href;"),
            ("inLibrary ? '/' : library + '/'", "inLibrary ? '../../' : library"),
            ("(inLibrary ? '' : library) + '/reader.html?id='", "(inLibrary ? '../../' : library) + 'reader.html?id='"),
        ],
        'marxist-principles/content/reader-ui.js': [
            ('href="/reader.html?', 'href="../../reader.html?'),
            ('href="/materials.html?', 'href="../../materials.html?'),
        ],
    }
    for filename, pairs in rewrites.items():
        rewrite_file(destination / filename, pairs)


def build(root, out):
    library = root / 'courses/course-library'
    dist = library / 'dist'
    courses = json.loads(read(library / 'content/courses.json'))
    write(out / 'index.html', course_home(dist, courses))
    assets = out / 'assets'
    assets.mkdir()
    for source in (dist / 'assets').iterdir():
        if source.suffix in {'.css', '.webp', '.png', '.txt'}:
            shutil.copyfile(source, assets / source.name)
    library_courses(dist, out)
    build_courses(root, out, public_base=PUBLIC_BASE)
    build_reader(root, out, reader_origin=PUBLIC_BASE.rstrip('/'))
    write(out / 'course-status.html', relative_html(read(dist / 'course-status.html'), './'))
    shutil.copyfile(dist / 'assets/course-status.js', assets / 'course-status.js')
    rewrite_file(assets / 'course-status.js', [("fetch('/course-reviews.json')", "fetch('./course-reviews.json')")])
    reviews = json.loads(read(dist / 'course-reviews.json'))
    for review in reviews['courses']:
        for task in (review, review.get('assignment', {})):
            for key in ('lesson', 'prompt', 'source'):
                if task.get(key, '').startswith('/'):
                    task[key] = '.' + task[key]
    write(out / 'course-reviews.json', json.dumps(reviews, ensure_ascii=False))
    shutil.copytree(dist / 'handoffs', out / 'handoffs')
    write(out / '_routes.json', json.dumps({'version': 1, 'include': ['/files/*'], 'exclude': []}))
    (out / '.nojekyll').touch()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=TEMPLATES.parents[1])
    parser.add_argument('--output', type=Path, required=True, help='new or empty output directory')
    args = parser.parse_args()
    output = args.output.resolve()
    if output.exists() and (not output.is_dir() or any(output.iterdir())):
        parser.error('Choose a new or empty output directory.')
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temporary:
        stage = Path(temporary) / 'site'
        build(args.root.resolve(), stage)
        stage.replace(output)
    print(f'Built course library at {output}')
