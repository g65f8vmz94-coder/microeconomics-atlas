'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {markdown} = require('../scripts/rich-text.cjs');
const read = name => fs.readFileSync(path.join(__dirname,'../dist',name),'utf8');

for (const [i,stepCount] of [[1,49],[2,47]]) {
  const paper = require('../content/diagnostics/mock-final-'+i+'.json');
  const slug = 'diagnostic-mock-'+i;
  test(paper.title+'的学生题面、专属解答与核分相符', () => {
    const doc = read(slug+'.html');
    assert.equal((doc.match(/<summary>完整作答说明<\/summary>/g)||[]).length,2);
    for (const rule of paper.rules) assert.ok(doc.includes(markdown(rule)));
    assert.ok(!paper.rules.join('').includes('正态分布'));
    assert.equal(paper.durationMinutes,120);
    assert.equal(paper.totalPoints,100);
    assert.equal(paper.id,'mock-final-'+i);
    assert.deepEqual(paper.questions.map(q=>q.points),[10,10,10,15,15,10,15,15]);
    assert.ok(doc.includes('data-paper="'+paper.id+'"'));
    assert.ok(doc.includes('data-marking="assets/'+slug+'-review.js"'));
    assert.doesNotMatch(doc,/<script[^>]*src="[^"]*review\.js|原卷未单列分值|前步算错时如何给分|diagnostic-2020-b-review\.js/);
    const context = {window:{}};
    vm.runInNewContext(read('assets/'+slug+'-review.js'),context);
    const key = context.window.DiagnosticMarking;
    const ids = paper.questions.flatMap(q=>q.parts.map(p=>p.id));
    assert.equal(new Set(ids).size,19); assert.deepEqual(Object.keys(key),ids);
    assert.equal(Object.values(key).reduce((n,p)=>n+p.steps.length,0),stepCount);
    for (const q of paper.questions) {
      assert.equal(q.parts.reduce((n,p)=>n+p.points,0),q.points);
      assert.ok(doc.includes(markdown(q.stem)));
      for (const p of q.parts) {
        const k=key[p.id];
        assert.ok(doc.includes(markdown(p.ask)) && k.solution.includes(markdown(p.answer)) && k.solution.includes(markdown(p.derivation)),p.id);
        assert.ok(k.markNotes.includes(markdown(p.errorCarriedForward)) && p.pitfalls.every(x=>k.markNotes.includes(markdown(x))));
        assert.equal(k.steps.reduce((n,s)=>n+s.points,0),p.points);
        assert.ok(!doc.includes(k.solution) && !doc.includes(k.markNotes));
        assert.equal(k.section,p.textbookSection); assert.doesNotMatch(k.section,/Codex|匹配入口/);
        assert.ok(k.links.length>=1 && k.links.length<=2);
        for (const [j,s] of k.steps.entries()) {
          const step=p.steps[j];
          assert.ok(Number.isInteger(s.points) && s.points>0 && s.html.includes(markdown(step.criteria)));
          if (step.equivalents && step.equivalents!=='无。') assert.ok(s.html.includes(markdown(step.equivalents)));
          assert.doesNotMatch(s.labelHtml,/\$|katex-error/);
        }
        for (const {href,label} of k.links) {
          const [file,anchor]=href.split('#');
          assert.ok(label && anchor && read(file).includes('id="'+anchor+'"'),href);
          assert.ok(!doc.includes(href) && !read('diagnostics.html').includes(href));
        }
      }
    }
    assert.ok(read('sw.js').includes('"./assets/'+slug+'-review.js"'));
  });
}
test('选卷入口静态可用，三份答卷具有独立网址与储存标识',()=>{
  const hub=read('diagnostics.html');
  assert.doesNotMatch(hub,/data-answer=|DiagnosticMarking|review\.js|核分步骤|已掌握/);
  for (const file of ['index','contents','exams']) assert.ok(read(file+'.html').includes('href="diagnostics.html"'));
  for (const [id,slug] of [['final-b-2020','diagnostic-2020-b'],['mock-final-1','diagnostic-mock-1'],['mock-final-2','diagnostic-mock-2']]) {
    assert.ok(hub.includes('href="'+slug+'.html" data-exam-id="'+id+'"'));
    assert.ok(read(slug+'.html').includes('href="diagnostics.html"'));
  }
});
