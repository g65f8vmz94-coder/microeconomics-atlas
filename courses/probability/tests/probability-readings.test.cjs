'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto'), fs=require('node:fs'), path=require('node:path');
const {entries,finished}=require('../scripts/book.cjs');
const {originals}=require('../scripts/book-reading-figures.cjs');
const {items}=require('../docs/PROBABILITY_MANUSCRIPT_REVIEW.json');
const root=path.resolve(__dirname,'..');
const read=id=>fs.readFileSync(path.join(root,'dist','reading-'+id+'.html'),'utf8');

test('272份讲稿均有审核指纹、来源页与完整答案，全站393道教材原题可直达',()=>{
  const counts={1:0,2:0,3:0,homework:0};
  const copied=new Set();
  for(const row of items) {
    assert.ok(!copied.has(row.id),row.id);
    copied.add(row.id);
    const entry=entries.find(e=>e.id===row.id);
    const area=entry.group==='homework'?'homework':entry.group.match(/[1-3]/)[0];
    counts[area]++;
    const bytes=fs.readFileSync(path.join(root,'content/readings',row.id+'.md'));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),row.publishedSha256,row.id);
    assert.match(row.sourceSha256,/^[a-f0-9]{64}$/);
    assert.ok((row.printedPages||row.sourcePages).length && row.review.trim().length,row.id);
    for(const id of ['answer','givens'])assert.ok(read(row.id).includes('id="'+id+'"'),row.id);
  }
  assert.deepEqual(counts,{1:73,2:91,3:106,homework:2});
  assert.equal(entries.filter(e=>['example','exercise','chapter'].includes(e.kind)&&finished(e)).length,393);
  assert.ok(entries.every(finished));
});

test('教材题的图表只挂在对应编号，两种整数边界、横竖截线和作业条件可对照',()=>{
  for(const [id,render] of Object.entries(originals)) {
    const page=read(id);
    assert.ok(page.includes('id="diagram"') && page.includes(render()),id);
  }
  const threshold=originals['example-3-32']();
  for(const value of ['0.9020','0.9666','0.9450','首次 20','首次 26'])assert.ok(threshold.includes(value));
  const box=originals['homework-12']();
  assert.equal((box.match(/class="pair-match"/g)||[]).length,2);
  assert.equal((box.match(/<s>/g)||[]).length,4);
  const slices=originals['exercise-3-2-10']();
  assert.ok(slices.includes('fixed-x')&&slices.includes('fixed-y'));
});
