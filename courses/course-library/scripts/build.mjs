import {mkdir, readFile, writeFile, copyFile, readdir} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {catalog, renderPage} from './catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const src = path.join(root,'src');
const dist = path.join(root,'dist');
const reviewed = JSON.parse(await readFile(path.join(root,'content/reviewed-snapshot.json'),'utf8'));
async function copyReviewed({file,sha256}) {
  if (!/^course-previews\/[a-z-]+\/(?:[a-z-]+\/)*[\w.-]+$/.test(file)) throw Error('课程文件名无效：'+file);
  const data = await readFile(path.join(root,file));
  if (createHash('sha256').update(data).digest('hex') !== sha256) throw Error('课程文件已变更：'+file);
  const destination = path.join(dist,'courses',file.slice('course-previews/'.length));
  await mkdir(path.dirname(destination),{recursive:true});
  await writeFile(destination,data);
}

async function copyTree(from,to) {
  await mkdir(to,{recursive:true});
  for (const entry of await readdir(from,{withFileTypes:true})) {
    if (entry.name.startsWith('.')) continue;
    const source=path.join(from,entry.name), target=path.join(to,entry.name);
    if (entry.isDirectory()) await copyTree(source,target);
    else if (entry.isFile()) await copyFile(source,target);
  }
}
const [raw, template, assets] = await Promise.all([
  readFile(path.join(root,'content/courses.json'),'utf8'), readFile(path.join(src,'index.html'),'utf8'),
  readdir(path.join(src,'assets'), {withFileTypes:true})
]);
const courses = JSON.parse(raw);
const {live, preview, planned} = catalog(courses);
const names = assets.filter(file=>file.isFile() && !file.name.startsWith('.')).map(file=>file.name);
for (const file of ['hero.webp','favicon.png','market-license.txt', ...[...live,...preview].map(c=>c.art).filter(Boolean)]) {
  if (!names.includes(file)) throw new Error('找不到课程素材：'+file);
}
await mkdir(path.join(dist,'assets'),{recursive:true});
await Promise.all([
  ...names.map(name=>copyFile(path.join(src,'assets',name),path.join(dist,'assets',name))),
  copyFile(path.join(src,'library.css'),path.join(dist,'assets/library.css')),
  copyFile(path.join(src,'materials.css'),path.join(dist,'assets/materials.css')),
  copyFile(path.join(src,'materials.js'),path.join(dist,'assets/materials.js')),
  copyFile(path.join(src,'reader.js'),path.join(dist,'assets/reader.js')),
  copyFile(path.join(src,'reader-images.mjs'),path.join(dist,'assets/reader-images.mjs')),
  copyFile(path.join(src,'materials.html'),path.join(dist,'materials.html')),
  copyFile(path.join(src,'reader.html'),path.join(dist,'reader.html')),
  copyFile(path.join(src,'course-status.html'),path.join(dist,'course-status.html')),
  copyFile(path.join(src,'course-status.css'),path.join(dist,'assets/course-status.css')),
  copyFile(path.join(src,'course-status.js'),path.join(dist,'assets/course-status.js')),
  copyFile(path.join(root,'content/course-reviews.json'),path.join(dist,'course-reviews.json')),
  copyTree(path.join(root,'handoffs'),path.join(dist,'handoffs')),
  copyTree(path.join(src,'vendor'),path.join(dist,'vendor')),
  ...reviewed.files.map(copyReviewed),
  writeFile(path.join(dist,'index.html'),renderPage(template,courses))
]);
console.log('已生成课程总览与资料阅读页，正式开放 '+live.length+' 门，互动预览 '+preview.length+' 门，待接入 '+planned.length+' 门。');
