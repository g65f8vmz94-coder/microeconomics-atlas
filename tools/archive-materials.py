"""Archive the published course files as individually downloadable GitHub Release assets."""
import concurrent.futures
import hashlib
import json
import os
import pathlib
import subprocess
import tempfile
import urllib.parse

TAG = 'course-library-2026-11-30'
SITE = 'https://course-library-mingze.synb636.chatgpt.site'
items = json.loads(pathlib.Path('materials.json').read_text())
assert len(items) == len({i['id'] for i in items}) == 148

def gh(*args):
    return subprocess.check_output(['gh', *args],text=True)

def download_and_upload(item):
    assert item['url'].startswith(SITE+'/files/'+item['sha256']+'/')
    name = item['id'] + pathlib.Path(item['name']).suffix.lower()
    if name in existing and existing[name] == 'sha256:'+item['sha256']:
        return
    with tempfile.TemporaryDirectory() as tmp:
        dest = pathlib.Path(tmp)/name
        chunk = pathlib.Path(tmp)/'part'
        size = item['size']
        digest = hashlib.sha256()
        with dest.open('wb') as out:
            for start in range(0,size,8*1024**2):
                end=min(start+8*1024**2,size)-1
                subprocess.run(['curl','--fail','--silent','--show-error','--retry','5','--retry-all-errors','--connect-timeout','20','--max-time','180','--range',f'{start}-{end}',item['url'],'--output',str(chunk)],check=True)
                data=chunk.read_bytes()
                if len(data)!=end-start+1: raise ValueError('Range mismatch '+name)
                out.write(data); digest.update(data)
        if digest.hexdigest()!=item['sha256']: raise ValueError('File mismatch '+name)
        gh('release','upload',TAG,str(dest))
        print('Verified and uploaded '+name,flush=True)

if __name__=='__main__':
    release=subprocess.run(['gh','release','view',TAG,'--json','assets'],capture_output=True,text=True)
    if release.returncode:
        gh('release','create',TAG,'--draft','--target',os.environ['GITHUB_SHA'],'--title','课程书房 · 六科资料原件','--notes','148 个资料文件，含 142 份可见资料、阅读副本、题图及留档。文件编号、中文文件名、字节数与 SHA-256 见本分支 materials.json。')
    def assets():
        return json.loads(gh('release','view',TAG,'--json','assets'))['assets']
    existing={a['name']:a.get('digest') for a in assets()}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(download_and_upload,items))
    actual={a['name']:(a['size'],a.get('digest')) for a in assets()}
    for i in items:
        assert actual[i['id']+pathlib.Path(i['name']).suffix.lower()]==(i['size'],'sha256:'+i['sha256'])
    gh('release','edit',TAG,'--draft=false','--latest=false')
