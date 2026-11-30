'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {entries,finished,groups,readingFiles}=require('../scripts/book.cjs');
const {units,file}=require('../scripts/chapter.cjs');
const dist=path.resolve(__dirname,'../dist');
const html=name=>fs.readFileSync(path.join(dist,name),'utf8');
test('教材编号连续且不与两套作业编号混用',()=>{
  const counts=[[30,52,8],[31,51,14],[32,57,14],[6,24,3],[34,25,12]];
  const exercises=[[8,6,13,15,10],[13,11,9,9,9],[11,15,13,10,8],[6,3,11,4],[3,3,4,3,5,3,2,2]];
  const sequence=n=>Array.from({length:n},(_,i)=>i+1);
  for(let ch=1;ch<=5;ch++){
    for(const [idx,kind] of ['example','exercise','chapter'].entries()){
      const list=entries.filter(e=>e.kind===kind&&(kind==='chapter'?e.group==='ch'+ch+'-end':e.group.startsWith(ch+'.')));
      assert.equal(list.length,counts[ch-1][idx]);
      if(kind==='exercise'){
        for(let s=1;s<=exercises[ch-1].length;s++)assert.deepEqual(list.filter(e=>e.group===ch+'.'+s).map(e=>e.n),sequence(exercises[ch-1][s-1]));
      }else {
        const regular=list.filter(e=>!e.suffix);
        assert.deepEqual(regular.map(e=>e.n),sequence(regular.length));
        assert.deepEqual(list.filter(e=>e.suffix).map(e=>e.id),ch===5&&kind==='example'?['example-5-23-prime']:[]);
      }
    }
  }
  assert.equal(entries.filter(e=>e.kind==='homework').length,13);
  assert.equal(entries.filter(e=>e.kind==='supp').length,14);
  assert.ok(entries.filter(e=>e.page).every(e=>Number.isInteger(e.page)&&e.page>=1&&e.page<=210));
  assert.ok(entries.every(e=>/^[a-z0-9-]+$/.test(e.id)&&e.title&&groups.some(([key])=>key===e.group)));
});
test('完整和关联解答的目标、书签与公式都存在',()=>{
  const book=html('book.html');
  for(const e of entries){
    const line=book.split('id="'+e.id+'" data-book-item')[1]?.split('</li>')[0];assert.ok(line,e.id);
    if(finished(e))assert.match(line,/class="book-reading"/);
    if(e.kind!=='topic'&&!finished(e))assert.doesNotMatch(line,/>完整答案 →</);
  }
  for(const u of units){
    const review=html(file(u,'review'));
    for(const f of u.formulas)assert.ok(review.includes('id="formula-'+f.id+'"'),f.id);
    for(const route of ['learn','review','practice','answer'])assert.ok(html(file(u,route)).includes('book.html#group-'+u.sectionId.replace('.','-')));
  }
  for(const id of readingFiles)assert.match(html('reading-'+id+'.html'),/id="answer" tabindex="-1"/);
  assert.ok(!/P\(\\overline\{AB\}\)=\\frac9\{10\}/.test(html('reading-homework-01.html')));
});
test('所有站内页面链接都能定位，发布包不含教材和个人作答记录',()=>{
  const names=fs.readdirSync(dist).filter(n=>n.endsWith('.html'));
  const bodies=new Map(names.map(n=>[n,html(n)]));
  const targets=new Map([...bodies].map(([n,s])=>[n,new Set([...s.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]))]));
  for(const [name,s] of bodies){
    for(const match of s.matchAll(/<a\b[^>]*?\bhref="([^"]*)"/g)){
      const url=new URL(match[1].replaceAll('&amp;','&'),'https://local.test/'+name);
      if(url.origin!=='https://local.test')continue;
      const target=url.pathname.slice(1)||'index.html';
      assert.ok(targets.has(target)&&(!url.hash||targets.get(target).has(decodeURIComponent(url.hash.slice(1)))),name+' → '+match[1]);
    }
  }
  const sw=html('sw.js');
  for(const name of names)assert.ok(sw.includes('"./'+name+'"'));
  assert.doesNotMatch(sw,/\.pdf"|content-drafts\/|\.local\//);
});
