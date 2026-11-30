"""Build the three standalone courses from the release checkout, without network access."""

import base64
from functools import lru_cache
import gzip
import hashlib
from html import escape
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
from urllib.parse import urlencode, urlsplit


MICRO_OLD = 'https://microeconomics-atlas-mingze.synb636.chatgpt.site/'
LIBRARY_OLD = 'https://course-library-mingze.synb636.chatgpt.site'
PACKED_SCRIPT = re.compile(r'(<script type="text/plain" id="[\w-]+-gzip">)([A-Za-z0-9+/=]+)(</script>)')


def read(path):
    return path.read_text(encoding='utf-8')


def edit(path, old, new):
    source = read(path)
    if old not in source:
        raise ValueError(f'Updated course template needs review: {path.name} {old!r}')
    path.write_text(source.replace(old, new), encoding='utf-8')


def viewer(item):
    return '../../reader.html?' + urlencode({'id': item['id'], 'course': item['course']})


def build_micro(source, target, public_base, books):
    # The native build updates coverage.json as well as dist. Only build in this private copy.
    with tempfile.TemporaryDirectory(dir=target.parent) as workspace:
        project = Path(workspace) / 'atlas'
        shutil.copytree(source, project, ignore=shutil.ignore_patterns('.git', 'node_modules', 'dist', 'hosting-dist'))
        subprocess.run(['node', 'build.cjs'], cwd=project, check=True,
                       env={**os.environ, 'ATLAS_DESIGN_PILOT': '0'})
        (project / 'dist').rename(target)

    public_course = public_base.rstrip('/') + '/courses/microeconomics/'
    # The guided lessons include a gzipped copy of their sharing runtime in the downloaded HTML.
    @lru_cache(maxsize=32)
    def relocate_script(packed):
        data = gzip.decompress(base64.b64decode(packed))
        if MICRO_OLD.encode() not in data:
            return packed
        data = data.replace(MICRO_OLD.encode(), public_course.encode())
        return base64.b64encode(gzip.compress(data, mtime=0)).decode('ascii')

    book_links = '<a href="../../">课程书房</a> · <a href="../../materials.html?course=microeconomics">本课资料</a> · '
    for path in target.rglob('*'):
        if path.suffix not in {'.html', '.js', '.mjs', '.json'}:
            continue
        text = original = read(path)
        text = text.replace(MICRO_OLD + 'lesson-1-1?', MICRO_OLD + 'lesson-1-1.html?')
        if path.parent.name != 'downloads':
            # Inline model links are resolved against the lesson document, including on a project subpath.
            for route in ('downloads/', 'lesson-'):
                text = text.replace(MICRO_OLD + route, './' + route)
        text = text.replace(MICRO_OLD, public_course)
        if path.suffix == '.html':
            text = PACKED_SCRIPT.sub(lambda m: m[1] + relocate_script(m[2]) + m[3], text)
            if path.parent == target:
                text = text.replace('<a href="about.html">模型、代码与署名', book_links + '<a href="about.html">模型、代码与署名')
                text = text.replace('<div class="cover-mast"><span>中级微观经济学</span>',
                                    '<div class="cover-mast"><a class="cover-directory" href="../../">课程书房 · 中级微观经济学</a>')
        if text != original:
            path.write_text(text, encoding='utf-8')

    for filename, text in [('book-en.html', 'Read the English textbook in the course library'),
                           ('book-zh.html', '在线阅读书房收录的中文课本')]:
        url = escape(viewer(books[filename]), quote=True)
        edit(target / filename, '</aside>', f'<a href="{url}">{text} ↗</a></aside>')


def build_probability(source, target, book):
    shutil.copytree(source / 'dist', target)
    reader = viewer(book)
    html_reader = escape(reader, quote=True) + '&amp;page='
    # A matching PDF chosen by the learner still takes precedence in the book index.
    edit(target / 'assets' / 'book.js', "pdf?pdf+'#page='+a.dataset.pdfPage:'#local-book'",
         "pdf ? pdf+'#page='+a.dataset.pdfPage : " + json.dumps(reader + '&page=') + '+a.dataset.pdfPage')
    edit(target / 'assets' / 'book.js', 'if (!pdf){', "if (!pdf && link.hash === '#local-book'){")
    for path in target.glob('*.html'):
        text = original = read(path)
        text = re.sub(r'href="book\.html\?pdfPage=(\d+)#local-book"',
                      lambda match: 'href="' + html_reader + match[1] + '"', text)
        text = re.sub(r'href="#local-book" data-pdf-page="(\d+)"',
                      lambda match: f'href="{html_reader}{match[1]}" data-pdf-page="{match[1]}"', text)
        text = text.replace('<a href="exams.html">历年真题与建站范围',
                            '<a href="../../">课程书房</a><a href="../../materials.html?course=probability">本课资料</a>'
                            '<a href="exams.html">历年真题与建站范围')
        if text != original:
            path.write_text(text, encoding='utf-8')


def build_management(source, target, catalog):
    # The release includes the generated readingUnits, so rendering never needs npm or a CDN.
    target.mkdir()
    for name in ('index.html', 'styles.css', 'reading.css', 'enterprise-content.js',
                 'unit-pages.js', 'reading.js', 'materials.js', 'app.js'):
        shutil.copyfile(source / name, target / name)
    shutil.copytree(source / 'charts', target / 'charts')
    shutil.copytree(source / 'assets' / 'materials', target / 'assets' / 'materials')
    edit(target / 'index.html', f'href="{LIBRARY_OLD}"', 'href="../../"')

    by_sha = {item['sha256']: item for item in catalog if item['course'] == 'managerial-economics'}
    pdf_readers = {}
    for material in json.loads(read(source / 'content' / 'materials.json')):
        path = target / material['file']
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest != material['sha256']:
            raise ValueError('Managerial economics material checksum mismatch: ' + material['file'])
        if path.suffix.lower() == '.pdf' and digest in by_sha:
            pdf_readers[material['id']] = viewer(by_sha[digest])
    script = target / 'materials.js'
    edit(script, 'const materialsById =', 'const libraryPDFs = ' + json.dumps(pdf_readers) + ';\nconst materialsById =')
    edit(script, "const url = item.file + (page ? '#page='+page : '');",
         "const url = libraryPDFs[id] ? libraryPDFs[id] + (page ? '&page='+page : '') : item.file + (page ? '#page='+page : '');")


def build_courses(repo_root, output, public_base='https://kechengshufang.pages.dev/'):
    """Append complete course sites to output/courses; public_base is used by saved, offline micro lessons."""
    parsed = urlsplit(public_base)
    if parsed.scheme not in {'http', 'https'} or not parsed.netloc or parsed.query or parsed.fragment:
        raise ValueError('public_base must be the public HTTP(S) site root')
    repo_root, output = Path(repo_root), Path(output)
    source, courses = repo_root / 'courses', output / 'courses'
    courses.mkdir(parents=True, exist_ok=True)
    catalog = json.loads(read(repo_root / 'catalog.json'))['items']
    by_name = {(item['course'], item['name']): item for item in catalog}
    titles = {
        'book-en.html': by_name['microeconomics', '中微课本E.pdf'],
        'book-zh.html': by_name['microeconomics', '中微课本中文版.pdf'],
    }
    build_micro(source / 'intermediate-microeconomics', courses / 'microeconomics', public_base, titles)
    build_probability(source / 'probability', courses / 'probability',
                      by_name['probability', '概率论与数理统计_第四版_清晰版.pdf'])
    build_management(source / 'managerial-economics', courses / 'managerial-economics', catalog)
