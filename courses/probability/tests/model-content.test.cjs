'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const lesson=require('../content/conditional.cjs');
const course=require('../content/course.json');
const {factoryCounts,orderedDraws}=require('../src/model.cjs');
test('教材例1.19与实际页面图像核对的数量一致',()=>{
  assert.deepEqual(lesson.model,{jiaGood:475,jiaBad:25,yiGood:644,yiBad:56});
  const n=factoryCounts(lesson.model);
  assert.deepEqual([n.jia,n.yi,n.good,n.bad,n.total],[500,700,1119,81,1200]);
  assert.equal(n.prior,0.0675);assert.equal(n.conditional,0.05);
  assert.ok(Math.abs(n.joint/(n.jia/n.total)-n.conditional)<1e-14);
});
test('独立枚举课件不放回模型：20个结果、12个条件结果、6个交集结果',()=>{
  const outcomes=orderedDraws(5,3);
  assert.equal(outcomes.length,20);
  assert.equal(new Set(outcomes.map(x=>`${x.i},${x.j}`)).size,20);
  assert.equal(outcomes.filter(x=>x.A).length,12);
  assert.equal(outcomes.filter(x=>x.A&&x.B).length,6);
  assert.equal(outcomes.filter(x=>x.A&&x.B).length/outcomes.filter(x=>x.A).length,0.5);
});
test('条件为零、负数与非法抽样不被悄悄计算',()=>{
  assert.throws(()=>factoryCounts({jiaGood:0,jiaBad:0,yiGood:5,yiBad:1}));
  assert.throws(()=>factoryCounts({...lesson.model,jiaBad:-1}));
  assert.throws(()=>orderedDraws(1,1));
  assert.throws(()=>orderedDraws(4,5));
});
test('稳定ID与条件/符号引用完整',()=>{
  const cond=new Set(lesson.conditions.map(c=>c.id)),sym=new Set(lesson.symbols.map(s=>s.id));
  assert.equal(cond.size,lesson.conditions.length);assert.equal(new Set(lesson.steps.map(s=>s.id)).size,lesson.steps.length);
  for(const s of [...lesson.steps,...lesson.formulas])for(const c of s.conditionRefs)assert.ok(cond.has(c),c);
  for(const f of lesson.formulas)for(const s of f.symbolRefs)assert.ok(sym.has(s),s);
  assert.equal(lesson.practice.options.filter(o=>o.id===lesson.practice.correctOptionId).length,1);
});
test('课程范围是龙永红第四版第1—5章，条件概率不误标课件节号',()=>{
  assert.deepEqual(course.chapters.map(c=>c.id),['ch1','ch2','ch3','ch4','ch5']);
  assert.equal(course.chapters.flatMap(c=>c.sections).length,27);
  assert.equal(course.chapters[0].sections.find(s=>s.id==='1.4').title,'条件概率');
  assert.equal(course.chapters[1].sections.find(s=>s.id==='2.2').title,'随机变量的数字特征');
  assert.equal(course.chapters.flatMap(c=>c.sections).filter(s=>s.status==='ready').length,15);
});
test('所有站内链接与锚点存在，生成的公式不是原始TeX占位',()=>{
  const dist=path.join(__dirname,'../dist');
  for(const file of fs.readdirSync(dist).filter(f=>f.endsWith('.html')&&!f.startsWith('._'))){
    const html=fs.readFileSync(path.join(dist,file),'utf8');
    assert.ok(html.includes('lang="zh-CN"'));assert.ok(!html.includes('katex-error'));
    const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length,`${file}: duplicate ids`);
    for(const match of html.matchAll(/href="([^"]+)"/g)){
      const href=match[1];if(/^(https?:|mailto:|data:)/.test(href))continue;
      const u=new URL(href,`https://example.test/${file}`);const target=path.join(dist,decodeURIComponent(u.pathname));
      assert.ok(fs.existsSync(target),`${file}: missing ${href}`);
      if(u.hash){const body=fs.readFileSync(target,'utf8');assert.ok(body.includes(`id="${decodeURIComponent(u.hash.slice(1))}"`),`${file}: missing anchor ${href}`);}
    }
  }
  for(const file of ['learn.html','review.html','practice.html','answer.html'])assert.ok(fs.readFileSync(path.join(dist,file),'utf8').includes('class="katex"'));
});
