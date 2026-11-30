'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{createRequire}=require('node:module');
const root=process.env.PROBABILITY_TEST_ROOT||path.resolve(__dirname,'..');
const script=path.join(root,'scripts/chapter.cjs'),realRequire=createRequire(script);
function fixture(sectionId,count=1){
 const practice=[{id:'practice-b',title:'乙题',prompt:'乙题测试题干'},{id:'practice-a',title:'甲题',prompt:'甲题测试题干'}];
 return {json:{sectionId,knowledgeId:'test.'+sectionId,shortTitle:'测试单元',conditions:[{id:'c',label:'测试条件',text:'测试已知条件'}],symbols:[{id:'x',tex:'x',meaning:'测试量'}],formulas:[{id:'f',tex:'x=1',conditionRefs:['c'],symbolRefs:['x']}],states:[{id:'state',internalFixtureKey:'不应展示的内部字段'}],steps:Array.from({length:count},(_,i)=>({id:'step-'+i,label:'测试步骤',question:'测试问题是否可见',conditionRefs:[],toState:'state',formulaId:'f',persistentObject:'测试对象',why:'测试依据',result:'测试结论'})),practice,workedSolutions:[{id:'worked-c'}]},md:'## 二、复习版\n### 测试复习标题\n复习正文测试。\n## 三、图表需求\n无需新的教学内容。\n## 四、习题与完整答案\n### 甲题 `practice-a`\n甲题完整过程标记。\n### 例题 `worked-c`\n例题完整过程标记。\n### 乙题 `practice-b`\n乙题完整过程标记。\n'};
}
function renderer(fixtures){
 const fakeFs={...fs,readdirSync(target,...args){return target===path.join(root,'content/units')?Object.keys(fixtures):fs.readdirSync(target,...args);},readFileSync(target,...args){const match=String(target).match(/content\/units\/([0-9.]+)\/lesson\.(json|md)$/);if(match&&fixtures[match[1]])return match[2]==='json'?JSON.stringify(fixtures[match[1]].json):fixtures[match[1]].md;return fs.readFileSync(target,...args);}};
 const sandbox={module:{exports:{}},exports:{},__dirname:path.join(root,'scripts'),require:name=>name==='node:fs'?fakeFs:realRequire(name)};
 vm.runInNewContext(fs.readFileSync(script,'utf8'),sandbox,{filename:script});return sandbox.module.exports;
}
const html=renderer=>renderer.buildChapter((title,body)=>body);
test('隔离的未来章节按数字排序，导航跟随章号，步骤数量不固定',()=>{
 const render=renderer({'2.10':fixture('2.10',7),'2.2':fixture('2.2',1),'2.1':fixture('2.1',6)}),pages=html(render);
 assert.deepEqual(Array.from(render.units,u=>u.sectionId),['2.1','2.2','2.10']);
 assert.match(pages['learn-2-1.html'],/contents.html#ch2">第2章 \/ 随机变量的分布与数字特征/);
 assert.equal((pages['learn-2-1.html'].match(/data-question=/g)||[]).length,6);
 assert.equal((pages['learn-2-10.html'].match(/data-question=/g)||[]).length,7);
 assert.match(pages['learn-2-2.html'],/data-next href="practice-2-2.html"/);
 assert.match(pages['learn-2-2.html'],/下一节：§2.10/);
 assert.match(pages['learn-2-1.html'],/本步论证/);
 assert.doesNotMatch(pages['learn-2-1.html'],/internalFixtureKey|不应展示的内部字段|undefined/);
});
test('题解按稳定ID连接，JSON与Markdown不同顺序仍能对应，例题可直达',()=>{
 const pages=html(renderer({'2.1':fixture('2.1')})),page=pages['answer-2-1.html'];
 const body=id=>page.split(`data-answer-id="${id}">`)[1].split('</section>')[0];
 assert.match(body('practice-a'),/甲题完整过程标记/);assert.doesNotMatch(body('practice-a'),/乙题完整过程标记/);
 assert.match(body('practice-b'),/乙题完整过程标记/);assert.doesNotMatch(body('practice-b'),/甲题完整过程标记/);
 assert.match(page,/id="answer-worked-c"/);assert.match(page,/例题完整过程标记/);
 assert.match(pages['learn-2-1.html'],/href="#symbol-x" data-open-symbols/);
});
test('可选字段缺省仍可渲染，开放题不误造选择题或答案',()=>{
 const x=fixture('2.1');delete x.json.formal;delete x.json.source;delete x.json.objective;x.json.practice[0].options=[];
 const pages=html(renderer({'2.1':x}));for(const page of Object.values(pages))assert.doesNotMatch(page,/undefined|katex-error/);
 assert.match(pages['practice-2-1.html'],/请先写下解题过程/);assert.doesNotMatch(pages['practice-2-1.html'],/data-unit-form=/);
});
test('未定义引用在构建阶段明确报错，不静默渲染错误的条件或公式',()=>{
 const cases=[['conditionRefs',x=>x.json.steps[0].conditionRefs=['missing']],['symbolRefs',x=>x.json.formulas[0].symbolRefs=['missing']],['symbolRefs',x=>x.json.conditions[0].symbolRefs=['missing']],['formulaId',x=>x.json.steps[0].formulaId='missing'],['toState',x=>x.json.steps[0].toState='missing'],['correctOptionId',x=>{x.json.practice[0].options=[{id:'a',text:'选项'}];x.json.practice[0].correctOptionId='missing';}]];
 for(const [name,mutate] of cases){const x=fixture('2.1');mutate(x);assert.throws(()=>renderer({'2.1':x}),new RegExp(name));}
});
test('新章缺失或重复稳定题解ID时拒绝使用数组位置猜测',()=>{
 const x=fixture('2.1');x.md=x.md.replace('`practice-a`','');assert.throws(()=>html(renderer({'2.1':x})),/stable exercise id practice-a/);
 const y=fixture('2.1');y.md+='\n### 重复 `practice-a`\n重复内容';assert.throws(()=>html(renderer({'2.1':y})),/duplicate answer heading/);
});
