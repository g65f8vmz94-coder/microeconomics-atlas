"""Build the self-hosted course materials list and reader from the published archive.

build_reader(repo_root, out, *, reader_origin=...) writes the reader pages, assets,
vendor dependencies and catalog.json into out, returning the emitted catalog.
All links resolve under the current mount. Only the static GitHub Pages mirror uses
reader_origin for original file bytes, since that host cannot run the file function.
"""
from html import escape
import json
from pathlib import Path
import re
import shutil
from urllib.parse import quote, unquote, urlsplit, urlunsplit


DEFAULT_FILE_ORIGIN = 'https://kechengshufang.pages.dev'
RELEASE_LINK = re.compile(r'\((https://github\.com/[\w.-]+/[\w.-]+/releases/download/[^()\s]+)\)')
ROOT_ATTRIBUTE = re.compile(r'(\b(?:href|src)=["\'])/(?!/)')
STATIC_COURSES = {'microeconomics', 'probability'}


def read(path):
    return path.read_text(encoding='utf-8')


def write(path, text):
    path.write_text(text, encoding='utf-8')


def adapt(text, changes):
    for before, after in changes:
        if before not in text:
            raise ValueError(f'The course-library reader changed upstream. Missing {before!r}.')
        text = text.replace(before, after)
    return text


def local_lesson(value, course, source_sites, library_host):
    url = urlsplit(value)
    if (not url.netloc or url.hostname == library_host) and url.path.startswith('/courses/' + course + '/'):
        path = '.' + url.path
    elif url.scheme == 'https' and source_sites.get(course) == url.hostname:
        path = './courses/' + course + '/' + url.path.lstrip('/')
    else:
        raise ValueError('Unrecognized course lesson: ' + value)
    if course in STATIC_COURSES:
        page = path.removeprefix('./courses/' + course + '/').strip('/')
        if page and not Path(page).suffix:
            path = './courses/' + course + '/' + page + '.html'
    return urlunsplit(('', '', path, url.query, url.fragment))


def load_catalog(root, course_library):
    catalog = json.loads(read(root / 'catalog.json'))
    records = {row['id']: row for row in json.loads(read(root / 'materials.json'))}
    sites = {row['id']: urlsplit(row['site']).hostname for row in
             json.loads(read(course_library / 'content' / 'courses.json'))}
    mirrors = {url.rsplit('/', 1)[1]: url for url in RELEASE_LINK.findall(read(root / 'MATERIALS.md'))}
    ids = {item['id'] for item in catalog['items']}
    if len(ids) != len(catalog['items']) or ids != records.keys():
        raise ValueError('Material catalog and release inventory disagree.')
    for item in catalog['items']:
        record = records[item['id']]
        name = item['name']
        source = urlsplit(record['url'])
        file_path = '/files/' + item['sha256'] + '/' + name
        if (not re.fullmatch(r'[a-f0-9]{64}', item['sha256']) or name in {'.', '..'}
                or not name or '/' in name or '\\' in name or '\x00' in name
                or source.scheme != 'https' or unquote(source.path) != file_path
                or any(record[k] != item[k] for k in ('name', 'sha256', 'size'))):
            raise ValueError('Invalid original file for ' + item['id'])
        item['originalUrl'] = './files/' + item['sha256'] + '/' + quote(name, safe='')
        item['githubUrl'] = mirrors[item['id'] + Path(name).suffix.lower()]
        if item.get('lessonUrl'):
            item['lessonUrl'] = local_lesson(item['lessonUrl'], item['course'], sites, source.hostname)
        references = set(item.get('related', ())) | set(item.get('images', {}).values())
        references.update(item[k] for k in ('previewId', 'supersededBy') if item.get(k))
        if not references <= ids:
            raise ValueError('Unknown material reference on ' + item['id'])
    return catalog


def build_reader(repo_root, out, *, reader_origin=DEFAULT_FILE_ORIGIN):
    root, out = Path(repo_root), Path(out)
    course_library = root / 'courses' / 'course-library'
    dist = course_library / 'dist'
    assets = out / 'assets'
    assets.mkdir(parents=True, exist_ok=True)

    # A static GitHub Pages mirror reads these same public files through CORS.
    # Cloudflare previews, custom domains and any other mount use their own /files/.
    remote = urlsplit(reader_origin or DEFAULT_FILE_ORIGIN)
    if (remote.scheme != 'https' or not remote.hostname or remote.username or remote.password
            or remote.query or remote.fragment):
        raise ValueError('Specify the HTTPS public base for the GitHub mirror.')
    file_meta = '<meta name="public-file-service" content="' + escape(remote.geturl().rstrip('/') + '/', quote=True) + '">'
    for name in ('materials.html', 'reader.html'):
        text = ROOT_ATTRIBUTE.sub(r'\1./', read(dist / name))
        text = adapt(text, [('</head>', file_meta + '\n</head>')])
        write(out / name, text.replace('正在读取云端资料目录', '正在读取资料目录'))

    for name in ('materials.css', 'library.css', 'favicon.png'):
        shutil.copyfile(dist / 'assets' / name, assets / name)
    shutil.copytree(dist / 'vendor', out / 'vendor', dirs_exist_ok=True)
    shutil.copyfile(Path(__file__).with_name('reader-links.mjs'), assets / 'reader-links.mjs')

    nav = adapt(read(dist / 'assets' / 'material-navigation.mjs'), [
        ("return '/materials.html'", "return './materials.html'"),
        ("return '/reader.html?'", "return './reader.html?'"),
    ])
    write(assets / 'material-navigation.mjs', nav)

    materials = adapt(read(dist / 'assets' / 'materials.js'), [
        ("fetch('/api/materials')", "fetch('./catalog.json')"),
        ("'/#course-'", "'./#course-'"), ("'/#courses'", "'./#courses'"),
        ("'/files/' + item.sha256 + '/' + encodeURIComponent(item.name)", "fileURL(item)"),
        ("actions.append(download);", "actions.append(download, link('GitHub 备用下载', item.githubUrl));"),
        (r"(/^https:\/\//.test(item.lessonUrl) || /^\/courses\//.test(item.lessonUrl))",
         "item.lessonUrl.startsWith('./courses/')"),
        ('正在读取云端资料目录', '正在读取资料目录'), ('云端已保存', '目录共收录'),
    ])
    write(assets / 'materials.js', "import {fileURL} from './reader-links.mjs';\n" + materials)

    images = adapt(read(dist / 'assets' / 'reader-images.mjs'), [
        ("'/files/' + target.sha256 + '/' + encodeURIComponent(target.name)", "fileURL(target)"),
    ])
    write(assets / 'reader-images.mjs', "import {fileURL} from './reader-links.mjs';\n" + images)

    reader = adapt(read(dist / 'assets' / 'reader.js'), [
        ("fetch('/api/materials')", "fetch('./catalog.json')"),
        ("'/files/'+item.sha256+'/'+encodeURIComponent(item.name)", "fileURL(item)"),
        ("'/files/'+readable.sha256+'/'+encodeURIComponent(readable.name)", "fileURL(readable)"),
        ("action('下载原件',original+'?download=1').download=item.name;",
         "action('下载原件',original+'?download=1').download=item.name;\n  action('GitHub 备用下载',item.githubUrl);"),
        (r"(/^https:\/\//.test(item.lessonUrl)||/^\/courses\//.test(item.lessonUrl))",
         "item.lessonUrl.startsWith('./courses/')"),
        ("import('/vendor/pdfjs/pdf.min.mjs')", "import('../vendor/pdfjs/pdf.min.mjs')"),
        ("='/vendor/pdfjs/pdf.worker.min.mjs'", "=new URL('../vendor/pdfjs/pdf.worker.min.mjs',import.meta.url).href"),
        *[("'/vendor/pdfjs/" + directory + "/'", "new URL('../vendor/pdfjs/" + directory + "/',import.meta.url).href")
          for directory in ('cmaps', 'standard_fonts', 'wasm')],
        ("const doc=new DOMParser().parseFromString(window.marked.parse(text), 'text/html');",
         "const template=document.createElement('template');template.innerHTML=window.marked.parse(text);\n"
         " const doc=template.content;"),
        ("doc.body.", "doc."),
        (r"if(el.tagName==='A'&&href&&(/^(https?:\/\/|#)/.test(href))) {el.href=href;el.rel='noopener noreferrer';}",
         "if(el.tagName==='A'&&href){const local=markdownLink(href,item,materials);if(local){el.href=local;el.rel='noopener noreferrer';}}"),
        ("renderWikiImages(article,item.images,materials);", "renderWikiImages(article,item.images,materials);\n renderWikiLinks(article,item,materials);"),
    ])
    write(assets / 'reader.js', "import {fileURL, markdownLink, renderWikiLinks} from './reader-links.mjs';\n" + reader)
    catalog = load_catalog(root, course_library)
    write(out / 'catalog.json', json.dumps(catalog, ensure_ascii=False, separators=(',', ':')) + '\n')
    return catalog
