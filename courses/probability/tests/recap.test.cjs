'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {summarize} = require('../src/recap-model.js');
const map = require('../content/diagnostics/recap-map.json');
const papers = [['final-b-2020','diagnostic-2020-b'],['mock-final-1','diagnostic-mock-1'],['mock-final-2','diagnostic-mock-2']]
  .map(([id,slug]) => ({id,slug, title:id, source:require('../content/diagnostics/'+id+'.json')}));
const read = file => fs.readFileSync(path.join(__dirname,'../dist',file),'utf8');
const context = {window:{}};
for (const p of papers) for (const kind of ['points','notes']) {
  vm.runInNewContext(read('assets/'+p.slug+'-recap-'+kind+'.js'),context);
}
const points = context.window.DiagnosticRecapPoints, notes = context.window.DiagnosticRecapNotes;
const first = (id, marks, retaking=false) => ({id, submittedAt:2000, marks, retaking});
const b = papers[0].id, one = papers[1].id;
const result = records => summarize(papers, records, points, notes, 5);

test('五章归属逐步对应三份原评分表，正确核分总分为 300', () => {
  const records = {};
  let count = 0;
  for (const p of papers) {
    const parts = p.source.questions.flatMap(q => q.parts), marks = {};
    assert.deepEqual(Object.keys(map.papers[p.id]),parts.map(x=>x.id));
    for (const part of parts) {
      const entry = points[p.id].flat().find(row=>row.id===part.id);
      assert.equal(entry.steps.length,part.steps.length);
      assert.equal(notes[p.id][part.id].steps.length,part.steps.length);
      marks[part.id] = {};
      part.steps.forEach((s,i)=>{
        const [max,ch] = entry.steps[i], mapped = map.papers[p.id][part.id][i];
        assert.equal(max,s.points); assert.equal(ch,Number(mapped.split(':')[0]));
        const n = notes[p.id][part.id].steps[i];
        assert.equal(n.method,map.skills[n.skill]); assert.ok(n.label && !n.label.includes('katex-error'));
        marks[part.id][i] = max; count++;
      });
      assert.equal(JSON.stringify(notes[p.id][part.id].links),JSON.stringify(part.links));
    }
    records[p.id]=first('first-'+p.id,marks);
  }
  const m=result(records);
  assert.equal(count,143);
  assert.deepEqual(m.cards.map(c=>[c.earned,c.possible,c.lost]),[[100,100,0],[100,100,0],[100,100,0]]);
  assert.equal(m.chapters.reduce((n,c)=>n+c.earned,0),300);assert.equal(m.repeated.length,0);
});

test('仅用已交首考的有效整数分，零分与待核分开，分章失分守恒', () => {
  const m=result({[b]:first('b',{q2a:{0:1,1:null,2:0}}),[one]:{id:'sit',submittedAt:null,marks:{q2a:{0:0}}}});
  assert.deepEqual([m.cards[0].earned,m.cards[0].checked,m.cards[0].checkedMax,m.cards[0].lost],[1,2,4,3]);
  assert.equal(m.cards[1].checked,0); assert.equal(m.cards[2].steps,0);
  assert.deepEqual(m.chapters.map(c=>c.lost),[0,3,0,0,0]);
  assert.equal(m.repeated.length,0);
  const bad=result({[b]:first('b',{q2a:{0:3,1:-1,2:'0'}})});
  assert.equal(bad.cards[0].checked,0);
});

test('同大题重复评分步骤只算一道；同号不同试卷是两道，重做中的明细封存', () => {
  const rows = {[b]:first('first-b',{q4a:{0:0,1:0}})};
  assert.equal(result(rows).repeated.length,0);
  rows[one]=first('first-one',{q4a:{0:0}});
  const group=result(rows).repeated[0];
  assert.deepEqual([group.id,group.questions.size,group.papers.size,group.misses.length],['normalize',2,2,3]);
  assert.deepEqual(group.misses.map(s=>s.attempt),['first-b','first-b','first-one']);
  rows[b].retaking=true;
  const locked=result(rows);
  assert.equal(locked.repeated.length,0);assert.equal(locked.chapters[2].lockedLoss,3);
  assert.equal(locked.chapters[2].lost,group.lost);
  assert.equal(locked.chapters[2].misses.length,1);
});

test('选卷与考场不载入复盘分类，复盘入口支持离线和无脚本提示', () => {
  const page=read('diagnostic-recap.html');
  assert.match(page,/<noscript>/);assert.ok(read('diagnostics.html').includes('href="diagnostic-recap.html"'));
  for (const p of papers) {
    for (const f of [page,read('diagnostics.html'),read(p.slug+'.html')]) {
      assert.ok(!f.includes('-recap-notes.js') && !f.includes('-recap-points.js'));
    }
    assert.ok(!read('assets/'+p.slug+'-recap-points.js').includes('href'));
    assert.ok(read('sw.js').includes('./assets/'+p.slug+'-recap-notes.js'));
  }
  assert.ok(read('sw.js').includes('./diagnostic-recap.html'));
});
