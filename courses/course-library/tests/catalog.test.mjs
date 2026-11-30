import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import {catalog, renderPage} from '../scripts/catalog.mjs';

const read = (path, encoding) => readFile(new URL('../'+path,import.meta.url),encoding);
const courses = JSON.parse(await read('content/courses.json','utf8'));
const template = await read('src/index.html','utf8');
const page = await read('dist/index.html','utf8');

test('各课程链接留在正式站，显示的页面可由目录完全再生',async()=>{
  const {live, preview, planned} = catalog(courses);
  assert.equal(page,renderPage(template,courses));
  assert.ok(!/@@[A-Z_]+@@|<iframe|<script/i.test(page));
  const newTabHrefs = new Set([...page.matchAll(/href="([^"]*)" target="_blank" rel="noopener noreferrer"/g)]
    .map(([,href]) => href.replaceAll('&amp;', '&')));
  for (const course of live) {
    assert.ok(newTabHrefs.has(course.site));
    for (const e of course.entries) {
      if(course.local) assert.ok(e.href.startsWith(course.site+'#/'));
      else assert.equal(new URL(e.href).origin,new URL(course.site).origin);
      assert.ok(newTabHrefs.has(e.href));
    }
    assert.ok(page.includes('href="/materials.html?course='+course.id+'"'));
  }
  for (const course of preview) {
    assert.ok(newTabHrefs.has(course.site));
    for (const e of course.entries) assert.ok(newTabHrefs.has(e.href));
    assert.ok(page.includes(course.subject+' · 互动预览'));
    assert.ok(page.includes('href="/materials.html?course='+course.id+'"'));
  }
  for (const c of planned) {
    assert.ok(page.includes('<li id="course-'+c.id+'">'));
    assert.ok(!page.match(new RegExp('<li id="course-'+c.id+'">[^]*?<\\/li>'))[0].includes('<a '));
  }
  for (const f of await readdir(new URL('../src/assets/',import.meta.url))) {
    if (!f.startsWith('.')) assert.deepEqual(await read('src/assets/'+f),await read('dist/assets/'+f));
  }
});

test('三门新课按真实已审范围正式开放，完成与缺稿状态保持可见',()=>{
  const {live, preview, planned} = catalog(courses);
  const money = live.find(course => course.id === 'money-and-banking');
  assert.ok(money);
  assert.ok(!preview.some(course => course.id === 'money-and-banking'));
  assert.ok(!planned.some(course => course.id === 'money-and-banking'));
  assert.equal(money.site,'/courses/money-and-banking/');
  assert.ok(money.entries.some(entry => entry.href.endsWith('#/lesson/chapter4-bond-pricing')));
  const html = renderPage(template,courses);
  assert.match(html,/6 门已开放/);
  assert.match(html,/第 1—25 章：29 个学习单元均已审核接入/);
  assert.doesNotMatch(html,/第 5—25 章讲稿待补/);
  assert.match(html,/第一至第十八章：54 条理解、复习与练习路线均已审上线/);
  assert.match(html,/导论及第一至第七章：32 个单元均已审上线/);
  assert.match(html,/course-status.html/);
});

test('新增课程或把最后一门待接入课程上线，封面、数量和导航一同更新',()=>{
  const waiting = {id:'new-course',subject:'待接入课程',status:'planned'};
  const existing = {id:'first',subject:'课程甲',title:'第一门课',site:'https://first.example/',status:'live'};
  const pair = [existing,waiting];
  assert.match(renderPage(template,pair),/1 门待接入/);
  const active = {...waiting,status:'live',title:'新课程',site:'https://new.example/',entries:[{label:'章节',path:'/chapters'}]};
  const html=renderPage(template,[existing,active]);
  assert.match(html,/2 门已开放/);
  assert.ok(html.includes('href="https://new.example/chapters"'));
  assert.ok(!html.includes('href="#upcoming"'));
  assert.ok(html.includes('tabindex="-1" hidden'));
});

test('课程标识、正式网址和快捷入口可检查，文字按文本呈现',()=>{
  const c = {id:'one',status:'live',title:'A & B',subject:'<科目>',site:'https://a.example/',entries:[{label:'<读>',path:'/intro'}]};
  assert.match(renderPage(template,[c]),/A &amp; B/);
  assert.match(renderPage(template,[c]),/&lt;读&gt;/);
  assert.throws(()=>catalog([c,c]));
  assert.throws(()=>catalog([{...c,site:'javascript:void(0)'}]));
  assert.throws(()=>catalog([{...c,entries:[{label:'错误站点',path:'//another.example/'}]}]));
  assert.throws(()=>catalog([{id:'preview-bad',status:'preview',subject:'坏预览',title:'坏',site:'https://wrong.example/'}]));
  assert.throws(()=>catalog([{id:'preview-bad',status:'preview',subject:'坏预览',title:'坏',site:'../../安全/',entries:[{label:'越界',path:'../secret'}]}]));
  assert.throws(()=>catalog([{id:'unreviewed',status:'live',subject:'未审课',title:'未审课',site:'/courses/unreviewed/'}]));
  assert.throws(()=>catalog([{id:'mismatch',status:'preview',subject:'错路由',title:'错路由',site:'/courses/another/'}]));
});

test('选科索引与课程卡同源，每卡只设一个主入口，全部快捷项可展开',()=>{
  const html = renderPage(template,courses);
  assert.equal(courses.filter(course=>course.status !== 'planned').length,6);
  const {live,preview} = catalog(courses);
  for (const course of [...live,...preview]) {
    assert.ok(html.includes('<a href="#course-'+course.id+'">'+course.subject+'</a>'));
    const start = html.indexOf('id="course-'+course.id+'"');
    const card = html.slice(start,html.indexOf('</article>',start));
    assert.equal(card.split('href="'+course.site+'"').length-1,1);
    assert.ok(card.includes('href="/materials.html?course='+course.id+'"'));
    const more = card.slice(card.indexOf('<details class="more-shortcuts">'),card.indexOf('</details>'));
    assert.ok(more.includes('快捷入口 <span>'+course.entries.length+'</span>'));
    for (const entry of course.entries) assert.ok(more.includes('>'+entry.label+'</a>'));
  }
});

