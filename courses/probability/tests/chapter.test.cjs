const test=require('node:test'),assert=require('node:assert/strict');
const {units}=require('../scripts/chapter.cjs');
const {atoms,factoryTree,meeting,dieTable}=require('../src/chapter-model.cjs');
test('十五节稳定身份、三十二题与完整引用；四面体条件不误指向骰子',()=>{
 assert.equal(units.length,15);assert.equal(new Set(units.map(u=>u.knowledgeId)).size,15);
 assert.equal(units.flatMap(u=>u.practice).length,32);
 for(const u of units){const ids=new Set(u.conditions.map(c=>c.id));for(const s of u.steps){for(const id of s.conditionRefs)assert.ok(ids.has(id));if(s.formulaId)assert.ok(u.formulas.some(f=>f.id===s.formulaId));assert.ok(u.states.some(v=>v.id===s.toState));}for(const p of u.practice)assert.equal(p.options.filter(o=>o.id===p.correctOptionId).length,1);}
 assert.deepEqual(units[4].steps[3].conditionRefs,['cond-tetrahedron']);
});
test('事件格由独立布尔枚举核验：恰好1个为3，至少1个及至多2个为7',()=>{
 assert.deepEqual(atoms.map(a=>a.map((v,i)=>v?'ABC'[i]:'bar'+'ABC'[i]).join('')),['ABC','ABbarC','AbarBC','barABC','AbarBbarC','barABbarC','barAbarBC','barAbarBbarC']);
 assert.equal(atoms.length,8);assert.equal(atoms.filter(a=>a.filter(Boolean).length===1).length,3);
 assert.equal(atoms.filter(a=>a.some(Boolean)).length,7);assert.equal(atoms.filter(a=>!a.every(Boolean)).length,7);
});
test('概率树保持六条路径总和1、后验和1，联合量与教材精确结果一致',()=>{
 const t=factoryTree([.45,.35,.2],[.04,.02,.05]);const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12);
 t.joints.forEach((v,i)=>near(v,[.018,.007,.01][i]));near(t.total,.035);
 near([...t.joints,...t.good].reduce((s,x)=>s+x,0),1);t.posterior.forEach((v,i)=>near(v,[18/35,7/35,10/35][i]));
 assert.throws(()=>factoryTree([.5,.5],[0,0]));
});
test('几何面积用多边形鞋带公式独立核验，并检验零等待及全等待边界',()=>{
 const polygon=[[0,0],[20,0],[60,40],[60,60],[40,60],[0,20]];
 const area=Math.abs(polygon.reduce((s,[x,y],i)=>{const [a,b]=polygon[(i+1)%polygon.length];return s+x*b-y*a;},0))/2;
 assert.equal(area,2000);assert.equal(meeting(60,20).area,area);assert.equal(meeting(60,0).area,0);assert.equal(meeting(60,60).area,3600);
 assert.match(units[2].conditions[2].text,/相互独立/);
});
test('骰子边际改变不删除样本点，系统可靠度枚举16个元件状态',()=>{
 assert.deepEqual(dieTable(5),[2,2,1,1]);assert.deepEqual(dieTable(4),[2,1,1,2]);
 let success=0,both=0;for(let n=0;n<16;n++){const a=[0,1,2,3].map(i=>!!(n&(1<<i)));const w=a.reduce((s,x)=>s*(x?.9:.1),1);if(a[0]||a[1]||a[2]&&a[3]){success+=w;if(a[0])both+=w;}}
 assert.ok(Math.abs(success-.9981)<1e-12);assert.ok(Math.abs(both-.9)<1e-12);
});
