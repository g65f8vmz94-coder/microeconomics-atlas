'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const paper = require('../content/diagnostics/final-b-2020.json');
const {empty,change} = require('../src/diagnostic-store.js');
const questions = paper.questions;
const parts = questions.flatMap(q=>q.parts);
const config = {duration:7200000,parts:new Set(parts.map(p=>p.id)),steps:id=>parts.find(p=>p.id===id).steps.map(s=>s.points)};
const dist = path.join(__dirname,'../dist');
const read = name=>fs.readFileSync(path.join(dist,name),'utf8');

test('原卷的题号、时长、分数、小问和逐步计分完整对应',()=>{
  assert.equal(paper.source.sha256,'cbfea6ef2bdb14d2ff75248c42744d2d7ba7be8c028fad173f1f18e4c3fa54e5');
  assert.equal(paper.durationMinutes,120);
  assert.deepEqual(questions.map(q=>q.points),[10,10,10,15,15,10,15,15]);
  assert.equal(config.parts.size,17);
  assert.equal(parts.flatMap(p=>p.steps).length,47);
  for (const q of questions) {
    assert.equal(q.parts.flatMap(p=>p.steps).reduce((n,s)=>n+s.points,0),q.points);
    for (const part of q.parts) {
      assert.ok(part.links.length && part.steps.every(s=>s.label && s.work && Number.isInteger(s.points) && s.points>0));
      for(const {href} of part.links){
        const [file,anchor]=href.split('#'); assert.ok(anchor && read(file).includes('id="'+anchor+'"'),href);
      }
    }
  }
});
test('题面文档与解答分发分离；章节、真题、首页均可直达',()=>{
  const page=read('diagnostic-2020-b.html');
  for (const p of parts) for (const s of p.steps) assert.ok(!page.includes(s.label),s.label);
  for (const p of parts) for (const l of p.links) assert.ok(!page.includes(l.href),l.href);
  assert.doesNotMatch(page,/<script[^>]+(?:app\.js|review\.js)|\.pdf["?#]/i);
  assert.match(page,/原卷给出标准正态分布函数/);
  assert.ok(!read('assets/diagnostic.js').includes('e^{-2}'));
  for (const f of ['index.html','contents.html','exams.html']) assert.ok(read(f).includes('href="diagnostic-2020-b.html"'));
});
test('到时先封卷，拒绝迟到的答案、重复交卷和陈旧标签页的笔迹',()=>{
  const state=empty(), t=1000, perform=(cmd,now)=>change(state,cmd,now,config);
  assert.ok(perform({type:'start',id:'first',previous:''},t));
  assert.ok(!perform({type:'start',id:'duplicate',previous:''},t));
  perform({type:'answer',id:'first',part:'q1a',value:'原答卷'},t+3000);
  perform({type:'grade',id:'first',part:'q1a',grades:[[0,1]]},t+4000);
  assert.deepEqual(state.attempts[0].marks,{});
  assert.ok(perform({type:'answer',id:'first',part:'q1a',value:'迟到'},t+7200000));
  const a=state.attempts[0];
  assert.equal(a.reason,'timeout'); assert.equal(a.submittedAt,t+7200000); assert.equal(a.answers.q1a,'原答卷');
  assert.ok(!perform({type:'submit',id:'first'},t+7400000));
  perform({type:'grade',id:'first',part:'q1a',grades:[[0,0],[1,1]]},t+7500000);
  assert.deepEqual(a.marks.q1a,{0:0,1:1});
  assert.ok(!perform({type:'grade',id:'first',part:'q1a',grades:[[0,1],[1,3]]},t+7600000));
  assert.deepEqual(a.marks.q1a,{0:0,1:1});
  perform({type:'grade',id:'first',part:'q1a',grades:[[1,null]]},t+7700000);
  assert.deepEqual(a.marks.q1a,{0:0});
  perform({type:'start',previous:'first',id:'second'},t+8000000);
  assert.equal(state.attempts.length,2); assert.deepEqual(state.attempts[1].answers,{});
  assert.ok(!perform({type:'grade',id:'first',part:'q1a',grades:[[0,1]]},t+8100000));
});
test('手动交卷固定原稿，纸笔标记和重做成绩相互独立',()=>{
  const data=empty(), act=(cmd,now)=>change(data,cmd,now,config);
  act({type:'start',id:'a',previous:''},10);
  act({type:'paper',id:'a',part:'q8c',value:true},20);
  act({type:'submit',id:'a'},30);
  act({type:'answer',id:'a',part:'q8c',value:'覆盖'},40);
  assert.deepEqual(data.attempts[0].answers,{}); assert.equal(data.attempts[0].paper.q8c,true);
  assert.equal(data.attempts[0].submittedAt,30); assert.equal(data.attempts[0].reason,'manual');
  act({type:'start',id:'b',previous:'a'},50); act({type:'submit',id:'b'},60);
  act({type:'grade',id:'a',part:'q8c',grades:[[1,1]]},70);
  assert.deepEqual(data.attempts[1].marks,{}); assert.equal(data.attempts[0].marks.q8c[1],1);
});
