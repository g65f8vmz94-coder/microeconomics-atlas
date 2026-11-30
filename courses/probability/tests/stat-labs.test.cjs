'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const m=require('../src/stat-model.js');
const {labs}=require('../scripts/stat-labs.cjs');
const {confidenceLab,binomRelative,gaussian}=require('../scripts/stat-exam-cases.cjs');
const {student,fisher}=require('../scripts/stat-test-cases.cjs');
const course=require('../content/statistics.json');
const file=name=>fs.readFileSync(path.join(__dirname,'../dist',name),'utf8');
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,JSON.stringify([a,b,tol]));
function area(fn,lo,hi,n=24000){
  const h=(hi-lo)/n;
  let sum=fn(lo)+fn(hi);
  for(let i=1;i<n;i++)sum+=(i%2?4:2)*fn(lo+h*i);
  return sum*h/3;
}
test('真题图按原始样本、参数域和估计量族计算',()=>{
  assert.equal(m.poisson.n,10);assert.equal(m.poisson.total,20);assert.equal(m.poissonSample.filter(x=>x===0).length,3);
  assert.equal(m.poissonLikelihood(2),1);near(m.poissonLikelihood(1),Math.exp(10)/2**20);
  near(Math.exp(-m.poisson.mean),.1353352832366);assert.ok(m.poissonLikelihood(.1)>0);
  for(let i=0;i<=60;i++){
    const a=i/60,w=[a/2,a/2,(1-a)/2,(1-a)/2,(1-a)/2,-(1-a)/2];
    near(w.reduce((s,x)=>s+x),1);near(w.reduce((s,x)=>s+x*x,0),m.weightVariance(a));
    assert.ok(m.weightVariance(a)>=1/3-1e-12);near(m.weightVariance(a),1/3+1.5*(a-2/3)**2);
  }
  assert.equal(binomRelative(0,0,12),1);assert.equal(binomRelative(1,12,12),1);
  assert.equal(binomRelative(.5,6,12),1);assert.ok(binomRelative(.01,0,12)<1);
  assert.ok(file('stats-5-2.html').includes('开区间内无最大值'));near(1+(1/3)/6,19/18);
});
test('三种置信度使用相应尾概率，均值与方差区间均嵌套',()=>{
  const tTail4=x=>{const s=x/Math.sqrt(4+x*x);return .5-.75*s+s**3/4;};
  const chiTail4=x=>Math.exp(-x/2)*(1+x/2);
  for(const level of [90,95,99]){
    const q=m.critical[level],tail=(100-level)/200;
    near(tTail4(q.t),tail);near(chiTail4(q.high),tail);near(chiTail4(q.low),1-tail);
    for(const key of ['mu','variance']){
      const limits=m.interval(level,key);
      assert.ok(limits[0]<limits[1] && limits[0]>0);
      if(level>90){const prev=m.interval(level===95?90:95,key);assert.ok(limits[0]<prev[0]&&limits[1]>prev[1]);}
    }
  }
});
test('曲线密度、拒绝域、整数尾部和列联表可独立复算',()=>{
  near(area(gaussian,1.875,9),.03039636176526);near(area(x=>student(x,8),-1,0),.3267032464563);
  for(const [d1,d2,lo,hi] of [[7,6,.19536605,5.69547047],[6,7,.17557812,5.11859661]]){
    near(area(x=>fisher(x,d1,d2),0,lo),.025,1e-8);near(area(x=>fisher(x,d1,d2),0,hi),.975,1e-8);
  }
  const pmf=Array.from({length:21},(_,k)=>m.binomialMass(20,k,.9));
  near(pmf.reduce((a,b)=>a+b),1);
  near(pmf.slice(0,16).reduce((a,b)=>a+b),.04317449528446);
  near(pmf.slice(0,17).reduce((a,b)=>a+b),.13295332343434);
  const c=m.crossTable([[43,162],[13,121]]);assert.deepEqual(c.sums,[205,134]);assert.deepEqual(c.cols,[56,283]);near(c.expected[0][0],205*56/339);near(c.total,7.468768303892439);
});
test('十二节在无脚本 HTML 内有图表、读数、来源和稳定锚点',()=>{
  const all=[...labs,confidenceLab('mu'),confidenceLab('variance')];
  assert.equal(all.length,17);assert.equal(new Set(all.map(l=>l.id)).size,17);
  for(const section of course){
    const local=all.filter(l=>l.section===section.id);assert.ok(local.length,section.id);
    const html=file('stats-'+section.id.replace('.','-')+'.html');
    for(const lab of local){
      assert.ok(html.includes('aria-labelledby="'+lab.id+'-title"'));
      assert.ok(html.includes('href="'+lab.link.href+'"')&&html.includes('完整条件与数字来源'));
      for(const state of lab.states||[])assert.ok(html.includes('id="'+lab.id+'-'+state.key+'" data-sl-panel')&&html.includes(state.result));
    }
  }
  const exam=file('exams.html');
  for(const id of ['poisson-likelihood','moment-density','squared-estimators-parameter','unbiased-weights','estimator-comparison','binomial-boundary','sample-variance','comparison'])assert.ok(exam.includes('#'+id+'"'),id);
  for(const asset of ['stat-model.js','stat-labs.js','stat-labs.css'])assert.ok(file('sw.js').includes('./assets/'+asset));
});
