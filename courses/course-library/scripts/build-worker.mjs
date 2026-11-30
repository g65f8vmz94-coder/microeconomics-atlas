import {mkdir,readFile,readdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.join(root,'dist');
const output=path.join(dist,'server/index.js');
const worker=await readFile(path.join(root,'worker/library.mjs'),'utf8');
const assets={};
const snapshot=JSON.parse(await readFile(path.join(root,'content/reviewed-snapshot.json'),'utf8'));
const courseFiles=new Set(snapshot.files.map(({file})=>file.replace(/^course-previews\//,'courses/')));

async function visit(directory,relative=''){
  for(const entry of await readdir(directory,{withFileTypes:true})){
    if(entry.name.startsWith('.')||(relative===''&&entry.name==='server'))continue;
    const rel=path.posix.join(relative,entry.name),absolute=path.join(directory,entry.name);
    if(entry.isDirectory())await visit(absolute,rel);
    else if(entry.isFile()){
      if(rel.startsWith('courses/')&&!courseFiles.has(rel))continue;
      const raw=await readFile(absolute),zipped=gzipSync(raw,{level:9});
      assets['/'+rel]={base64:zipped.toString('base64'),gzipSize:zipped.length,rawSize:raw.length,etag:createHash('sha256').update(raw).digest('hex')};
    }
  }
}
await visit(dist);
if(!assets['/index.html'])throw new Error('dist/index.html 不存在，请先生成静态页面');
const bundle=`${worker}\nconst EMBEDDED_ASSETS=${JSON.stringify(assets)};\nexport default createLibraryWorker(EMBEDDED_ASSETS);\n`;
await mkdir(path.dirname(output),{recursive:true});
await writeFile(output,bundle);
console.log(`已生成云端 Worker：${Object.keys(assets).length} 个静态文件，${Buffer.byteLength(bundle)} 字节。`);
