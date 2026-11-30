'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const {entries,readingFiles,finished,ref}=require('../scripts/book.cjs');
const {labs}=require('../scripts/stat-labs.cjs');
const {confidenceLab}=require('../scripts/stat-exam-cases.cjs');
const {examReadings,forFigure,routes}=require('../scripts/stat-readings.cjs');
const review=require('../docs/STAT_MANUSCRIPT_REVIEW.json').items;
const root=path.resolve(__dirname,'..');
const html=name=>fs.readFileSync(path.join(root,'dist',name+'.html'),'utf8');
const stats=entries.filter(e=>/^(?:[45]\.|ch[45]-end)/.test(e.group));

test('两章原编号、审核副本、印刷页与实际发布文件一致',()=>{
  assert.equal(stats.length,116);
  assert.deepEqual(new Set(review.map(r=>r.id)),new Set(stats.map(e=>e.id)));
  assert.equal(review.length,116);
  assert.equal(stats.filter(e=>e.kind==='topic').length,12);
  for(const item of review){
    const body=fs.readFileSync(path.join(root,'content/readings',item.id+'.md'));
    assert.equal(crypto.createHash('sha256').update(body).digest('hex'),item.publishedSha256,item.id);
    assert.match(item.sourceSha256,/^[a-f0-9]{64}$/);
    assert.ok(item.printedPages.length && item.review.length && readingFiles.has(item.id),item.id);
  }
  assert.equal(stats.filter(e=>['example','exercise','chapter'].includes(e.kind)&&finished(e)).length,104);
});

test('每个统计图可进入已审讲解与题解，六道真题均有定位',()=>{
  const figures=[...labs,confidenceLab('mu'),confidenceLab('variance')];
  assert.equal(figures.length,17);
  for(const lab of figures){
    const links=forFigure(lab,readingFiles,ref);
    assert.ok(links.includes('data-figure-reading="'+lab.id+'"'),lab.id);
    assert.ok(html('stats-'+lab.section.replace('.','-')).includes(links),lab.id);
  }
  assert.equal(Object.keys(examReadings).length,6);
  const exam=html('exams');
  for(const [key,[id,anchor]] of Object.entries(examReadings)){
    const block=exam.split('id="'+key+'"')[1].split('</article>')[0];
    assert.ok(block.includes('reading-'+id+'.html#'+anchor),key);
    assert.equal(html('reading-'+id).split('id="'+anchor+'"').length-1,1,key);
  }
});

test('每节的条件、复习、习题和答案可以直接打开，泊松两组样本分列',()=>{
  const catalog=html('contents');
  for(const item of stats.filter(e=>e.kind==='topic')){
    const section=html('stats-'+item.group.replace('.','-')), reading=html('reading-'+item.id);
    const row=catalog.split('class="catalog-row" data-section="'+item.group+'"')[1].split('</article>')[0];
    const routeLinks=row.split('<div class="row-links">')[1].split('</div>')[0];
    for(const [anchor] of routes){
      assert.ok(routeLinks.includes('href="reading-'+item.id+'.html#'+anchor+'"'),item.id+' 目录 '+anchor);
      assert.ok(section.includes('reading-'+item.id+'.html#'+anchor),item.id+' '+anchor);
      assert.equal(reading.split('id="'+anchor+'"').length-1,1,item.id);
    }
    assert.ok(reading.includes('id="givens"'),item.id);
  }
  for(const name of ['4-4','5-8'])assert.ok(html('stats-'+name).includes('book.html#group-ch'+name[0]+'-end'));
  const poisson=fs.readFileSync(path.join(root,'content/readings/exercise-5-2-2.md'),'utf8');
  assert.match(poisson,/29/);assert.match(poisson,/0\.089/);assert.match(poisson,/0\.1353/);
});
