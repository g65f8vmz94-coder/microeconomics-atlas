'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const course=require('../content/course.json');
const papers=require('../content/exams.json');
const {stats,statsFile,sampleStats,quantiles}=require('../scripts/exams.cjs');
const html=name=>fs.readFileSync(path.join(__dirname,'../dist',name),'utf8');
test('两份不同经管卷逐题映射，直接考点与前置条件分别计数',()=>{
  const sections=new Set(course.chapters.flatMap(c=>c.sections.map(s=>s.id)));
  assert.deepEqual(papers.map(p=>p.questions.length),[17,23]);
  assert.deepEqual(papers.map(p=>new Set(p.questions.map(q=>parseInt(q.ref,10))).size),[8,9]);
  assert.equal(new Set(papers.flatMap(p=>p.files.map(f=>f.sha256))).size,4);
  const finals=papers.map(p=>p.questions.flatMap(q=>q.sections));
  assert.deepEqual(finals.map(list=>list.sort().at(-1)),['5.2','5.3']);
  for(const p of papers)for(const q of p.questions){
    assert.ok([...q.sections,...q.supportSections||[]].every(id=>sections.has(id)));
    assert.ok(q.page>=1 && q.page<=(p.id==='final-b'?4:2));
  }
  assert.deepEqual(stats.filter(s=>s.evidence==='direct').map(s=>s.id),['4.2','5.1','5.2','5.3']);
  assert.equal(stats.filter(s=>s.evidence==='chapter').length,5);
});
test('统计部分十二节都可打开公式、条件、教材题与试卷依据',()=>{
  for(const s of stats){
    const h=html(statsFile(s.id));
    assert.ok(h.includes('id="reference"') && h.includes('class="katex"') && h.includes(s.conditions));
    assert.ok(h.includes('book.html#group-'+s.id.replace('.','-')) && h.includes('id="exam-links"'));
    assert.ok(!h.includes('katex-error'));
    const hasReading=require('../scripts/book.cjs').publishedIn(s.id).length>0;
    assert.equal(h.includes('分步讲解和逐题答案待审稿后接入'),!hasReading);
    if(hasReading)assert.ok(h.includes('class="figure-readings"')||h.includes('id="readings"'));
  }
  const h=html('exams.html');
  assert.ok(h.includes('id="final-b-q8"') && h.includes('id="mid-a-q9"') && h.includes('卷附答案第 6 页'));
});
test('同一组观测的两种区间由相应分布独立复核',()=>{
  const v=sampleStats([11,13,9,8,9]);assert.equal(v.mean,10);assert.equal(v.variance,4);
  assert.deepEqual(v.squares,[1,9,1,4,1]);assert.equal(v.ss,16);
  const chiTail4=x=>Math.exp(-x/2)*(1+x/2);
  assert.ok(Math.abs(chiTail4(quantiles.chi025)-.025)<1e-12);
  assert.ok(Math.abs(chiTail4(quantiles.chi975)-.975)<1e-12);
  const s=quantiles.t025/Math.sqrt(4+quantiles.t025**2);
  assert.ok(Math.abs((.5-3*s/4+s**3/4)-.025)<1e-12);
  const h=html(statsFile('5.3'));
  assert.match(h,/\[7\.517, 12\.483\]/);
  assert.ok(h.includes('['+(16/quantiles.chi025).toFixed(3)+', '+(16/quantiles.chi975).toFixed(3)+']'));
  assert.ok(h.includes('遗漏了待估参数'));
});
