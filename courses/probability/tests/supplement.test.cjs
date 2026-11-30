'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {normalPdf,lognormalPdf,lognormalMoment,predictionModel}=require('../scripts/supplement-visuals.cjs');
const {advancedVisuals}=require('../scripts/advanced-visuals.cjs');
const {units}=require('../scripts/chapter.cjs');
const near=(x,y,tol=1e-10)=>assert.ok(Math.abs(x-y)<tol,`${x} differs from ${y}`);
function integral(f,a,b,n=12000){const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3;}
test('对数正态变换守恒概率，支持域包含非正数边界',()=>{
 for(const [mu,sigma,lo,hi] of [[0,1,-.5,.5],[.4,.7,-.3,1.2],[-.7,.5,-1.4,.2]]){
  near(integral(x=>lognormalPdf(x,mu,sigma),Math.exp(lo),Math.exp(hi)),integral(y=>normalPdf(y,mu,sigma),lo,hi));
 }
 for(const x of [-10,-1,0])assert.equal(lognormalPdf(x),0);
 assert.throws(()=>lognormalPdf(1,0,0));assert.throws(()=>lognormalMoment(1,0,-1));
});
test('正态积分独立核验负数阶与非整数阶矩，股票例题反推出均值和方差',()=>{
 for(const k of [-1,.5,1,2]){
  const mu=.3,sigma=.6;
  const numerical=integral(y=>Math.exp(k*y-(y-mu)**2/(2*sigma*sigma))/(Math.sqrt(2*Math.PI)*sigma),mu-10*sigma,mu+10*sigma);
  near(numerical,lognormalMoment(k,mu,sigma),1e-9);
 }
 const sigma2=Math.log(229/225),mu=Math.log(15)-sigma2/2;
 near(lognormalMoment(1,mu,Math.sqrt(sigma2)),15);
 near(lognormalMoment(2,mu,Math.sqrt(sigma2))-225,4);
 near(mu-Math.log(10),Math.log(22.5/Math.sqrt(229)));
 assert.ok(lognormalMoment(1)>Math.exp(0));
});
test('十个等权样本独立枚举条件均值、残差与任意预测器的误差分解',()=>{
 const samples=[[0,1],[0,1],[1,1],[1,1],[1,1],[0,2],[1,2],[1,2],[1,2],[1,2]];
 const avg=f=>samples.reduce((s,r)=>s+f(...r),0)/samples.length;
 const m=y=>{const group=samples.filter(r=>r[1]===y);return group.reduce((s,r)=>s+r[0],0)/group.length;};
 const model=predictionModel();near(model.mean,avg(x=>x));near(model.means[1],m(1));near(model.means[2],m(2));
 near(model.constantMSE,avg(x=>(x-.7)**2));near(model.conditionalMSE,avg((x,y)=>(x-m(y))**2));
 near(model.constantMSE,.21);near(model.conditionalMSE,.20);near(model.explained,.01);
 for(const [g1,g2] of [[.7,.7],[.6,.8],[0,1],[2,-1]]){
  const g=y=>y===1?g1:g2;
  near(avg((x,y)=>(x-g(y))**2),avg((x,y)=>(x-m(y))**2)+avg((x,y)=>(m(y)-g(y))**2));
  near(avg((x,y)=>(x-m(y))*(m(y)-g(y))),0);
 }
});
test('两节各七步均匹配专用图表；新增条件与自拟来源准确标识',()=>{
 for(const sid of ['2.5','3.4']){
  const u=units.find(u=>u.sectionId===sid),html=advancedVisuals(u);
  assert.equal(u.steps.length,7);assert.equal(u.practice.length,3);assert.equal(u.workedSolutions.length,2);assert.ok(!u.coverageNote);
  assert.equal((html.match(/data-visual-step=/g)||[]).length,7);
  for(const s of u.steps)assert.ok(html.includes(`data-visual-step="${s.id}"`));
 }
 const u=units.find(u=>u.sectionId==='3.4');
 assert.ok(u.formulas.find(f=>f.id==='form-known-factor').conditionRefs.includes('cond-known-factor-integrable'));
 assert.match(u.conditions.find(c=>c.id==='cond-known-factor-integrable').text,/可积/);
 assert.equal(u.practice.at(-1).source.kind,'original-exercise');
 assert.match(advancedVisuals(u),/本站自拟联合分布/);
});
