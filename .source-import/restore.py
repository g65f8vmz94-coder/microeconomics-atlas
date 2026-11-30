#!/usr/bin/env python3
"""Restore and verify the six public course source directories. Python 3.9+, standard library."""

import argparse
import hashlib
import json
import re
import shutil
import stat
import tarfile
import tempfile
import time
from http.client import HTTPException
from pathlib import Path
from urllib.error import URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener


ROOTS = {'course-library', 'managerial-economics', 'marxist-principles',
         'money-and-banking', 'political-economy', 'probability'}
INDEX_HASH = 'ab9ee9d2b2672731d8a7b7c5d06aa2536c8343e81cb1fc7e975fe3014713eae9'
ARCHIVE_HASH = '44a97403642a4d6af4b2733502df898df3832bdaae585257c064b0f67313fc1e'
TREE_HASH = 'cbd35d114d9c2202b2c57a67b96f0da40ed3014eb3f447fed8e431532ec8fe7f'
SOURCE_HOST = 'course-library-mingze.synb636.chatgpt.site'
DIGEST = re.compile(r'[0-9a-f]{64}')


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def file_hash(path):
    digest = hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b''):
            digest.update(chunk)
    return digest.hexdigest()


def read_parts(index_path, parts_dir, archive):
    data = index_path.read_bytes()
    require(sha256(data) == INDEX_HASH, 'Unexpected part index SHA-256')
    index = json.loads(data)
    require(index['format'] == 1 and index['encoding'] == 'tar.xz', 'Unknown archive format')
    require(index['sha256'] == ARCHIVE_HASH and index['treeSha256'] == TREE_HASH, 'Release does not match this restorer')
    with archive.open('xb') as output:
        for number, row in enumerate(index['parts'], 1):
            name = f'part-{number:04d}.bin'
            require(row['name'] == name, 'Unexpected part name or order')
            source = parts_dir / name
            require(source.is_file() and not source.is_symlink(), f'Missing regular part {name}')
            require(source.stat().st_size == row['size'] <= index['partBytes'], f'Incorrect part size {name}')
            body = source.read_bytes()
            require(sha256(body) == row['sha256'], f'Incorrect part SHA-256 {name}')
            output.write(body)
    require(archive.stat().st_size == index['size'] and file_hash(archive) == ARCHIVE_HASH, 'Incorrect joined archive')


def valid_url(url, digest):
    value = urlsplit(url)
    return (value.scheme == 'https' and value.netloc == SOURCE_HOST and not value.query and not value.fragment
            and re.fullmatch('/files/' + digest + '/[^/]+', value.path) is not None)


def check_tree(manifest):
    require(manifest['format'] == 1 and sorted(manifest['roots']) == sorted(ROOTS), 'Unknown source directories')
    entries, sizes = {}, {}
    for row in manifest['entries']:
        name = row['path']
        pieces = name.split('/')
        require(pieces[0] in ROOTS and all(piece not in {'', '.', '..', '.git', '.github', '.gitmodules'} for piece in pieces), f'Unsafe path {name!r}')
        require(not any(ord(c) < 32 or ord(c) == 127 or c in '\\:' for c in name), 'Invalid path characters')
        require(name not in entries, f'Duplicate path {name!r}')
        if row['type'] == 'file':
            digest, size = row['sha256'], row['size']
            require(DIGEST.fullmatch(digest) and isinstance(size, int) and 0 <= size <= 100 * 1024**2, f'Invalid file {name}')
            require(row['mode'] in {0o644, 0o755} and sizes.setdefault(digest, size) == size, f'Invalid mode or conflicting size for {name}')
        else:
            require(row['type'] == 'dir' and row['mode'] == 0o755, f'Unexpected link, special file or directory mode {name}')
        entries[name] = row
    for name in entries:
        if '/' in name:
            parent = name.rsplit('/', 1)[0]
            require(parent in entries and entries[parent]['type'] == 'dir', f'Invalid parent {parent}')
        else:
            require(entries[name]['type'] == 'dir', 'A course root must be a directory')
    require(all(entries.get(root, {}).get('type') == 'dir' for root in ROOTS), 'Missing root')
    external = manifest['external']
    require(all(h in sizes and valid_url(url, h) for h, url in external.items()), 'Invalid public material URL or digest')
    return entries, sizes, external


def unpack(archive_path, store):
    with tarfile.open(archive_path, 'r|xz') as archive:
        members = iter(archive)
        header = next(members)
        require(header.name == 'tree.json' and header.isfile() and header.size < 2 * 1024**2, 'Unexpected archive header')
        manifest = archive.extractfile(header).read()
        require(sha256(manifest) == TREE_HASH, 'Incorrect tree SHA-256')
        entries, sizes, external = check_tree(json.loads(manifest))
        required = set(sizes) - set(external)
        for member in members:
            name = member.name
            digest = name.removeprefix('blobs/')
            require(name == 'blobs/' + digest and digest in required, f'Unknown or duplicate archive member {name!r}')
            require(member.isfile() and member.size == sizes[digest], f'Invalid archive member {name!r}')
            body = archive.extractfile(member)
            destination = store / digest
            with destination.open('xb') as output:
                shutil.copyfileobj(body, output)
            require(file_hash(destination) == digest, 'Incorrect stored SHA-256 ' + digest)
            required.remove(digest)
        require(not required, f'Missing {len(required)} archive members')
    return entries, sizes, external


class PublicRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        digest = urlsplit(req.full_url).path.split('/')[2]
        require(valid_url(newurl, digest), 'Public file redirected outside its approved location')
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch_public(digest, size, url, destination, cache, offline):
    cached = cache / digest if cache else None
    if cached and cached.is_file() and not cached.is_symlink():
        require(cached.stat().st_size == size and file_hash(cached) == digest, 'Invalid cached file ' + digest)
        shutil.copyfile(cached, destination)
        return
    require(not offline, 'Missing offline material ' + digest)
    opener = build_opener(PublicRedirects())
    for attempt in range(3):
        try:
            request = Request(url, headers={'Accept-Encoding': 'identity', 'User-Agent': 'course-books-source-restorer/1'})
            with opener.open(request, timeout=60) as response, destination.open('wb') as output:
                require(response.status == 200 and valid_url(response.geturl(), digest), 'Incomplete public response')
                count = 0
                for block in iter(lambda: response.read(256 * 1024), b''):
                    count += len(block)
                    require(count <= size, 'Oversized public material ' + digest)
                    output.write(block)
            require(destination.stat().st_size == size and file_hash(destination) == digest, 'Incorrect public material ' + digest)
            return
        except (OSError, URLError, HTTPException, ValueError, EOFError) as exc:
            if attempt == 2:
                raise RuntimeError('Could not verify public material ' + digest) from exc
            time.sleep(2 ** attempt)


def verify(directory, entries):
    found = set()
    for target in directory.rglob('*'):
        name = target.relative_to(directory).as_posix()
        require(name in entries, f'Unexpected destination path {name!r}')
        info, row = target.lstat(), entries[name]
        require(stat.S_IMODE(info.st_mode) == row['mode'], 'Unexpected mode ' + name)
        if row['type'] == 'dir':
            require(stat.S_ISDIR(info.st_mode), 'Expected directory ' + name)
        else:
            require(stat.S_ISREG(info.st_mode) and info.st_size == row['size'] and file_hash(target) == row['sha256'], 'File mismatch ' + name)
        found.add(name)
    require(found == set(entries), 'Destination tree is incomplete')


def main():
    here = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--index', type=Path, default=here / 'parts.json')
    parser.add_argument('--parts-dir', type=Path, default=here / 'parts')
    parser.add_argument('--output', type=Path, default=Path('sources'), help='new or empty directory, or an identical restored tree')
    parser.add_argument('--cache', type=Path, help='optional local material cache, one filename per SHA-256')
    parser.add_argument('--offline', action='store_true', help='require external material bytes in the local cache')
    args = parser.parse_args()
    output = args.output.absolute()
    require(output.name not in {'', '.', '..', '.git', '.github'} and not output.is_symlink(), 'Invalid output path')
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='.course-restore-', dir=output.parent) as scratch:
        working = Path(scratch)
        archive, blobs, tree = working / 'archive.tar.xz', working / 'blobs', working / 'tree'
        blobs.mkdir()
        read_parts(args.index, args.parts_dir, archive)
        entries, sizes, external = unpack(archive, blobs)
        if output.exists() and any(output.iterdir()):
            verify(output, entries)
            print('Existing source tree matches the release.')
            return
        for digest, url in external.items():
            fetch_public(digest, sizes[digest], url, blobs / digest, args.cache, args.offline)
        tree.mkdir()
        for name, row in sorted(entries.items()):
            target = tree / name
            if row['type'] == 'dir':
                target.mkdir()
            else:
                shutil.copyfile(blobs / row['sha256'], target)
            target.chmod(row['mode'])
        verify(tree, entries)
        tree.replace(output)
        print(f'Verified {len(ROOTS)} directories, {len(entries)} paths and {len(sizes)} distinct file contents.')


if __name__ == '__main__':
    main()
