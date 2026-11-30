'use strict';
const atoms=Array.from({length:8},(_,i)=>[2,1,0].map(k=>Boolean((7-i)&(1<<k)))).sort((a,b)=>b.filter(Boolean).length-a.filter(Boolean).length);
function factoryTree(priors,rates){
  if(priors.length!==rates.length||Math.abs(priors.reduce((s,x)=>s+x,0)-1)>1e-12||[...priors,...rates].some(x=>!Number.isFinite(x)||x<0||x>1))throw Error('Invalid probability tree');
  const joints=priors.map((p,i)=>p*rates[i]);const good=priors.map((p,i)=>p*(1-rates[i]));const total=joints.reduce((s,x)=>s+x,0);
  if(total<=0)throw Error('Condition has zero probability');
  return {joints,good,total,posterior:joints.map(x=>x/total)};
}
function meeting(window,wait){if(window<=0||wait<0||wait>window)throw Error('Invalid window');return {total:window**2,excluded:(window-wait)**2,area:window**2-(window-wait)**2};}
function dieTable(limit){const counts=[0,0,0,0];for(let x=1;x<=6;x++){const a=x<limit,b=x%2===1;counts[a?(b?0:1):(b?2:3)]++;}return counts;}
module.exports={atoms,factoryTree,meeting,dieTable};
