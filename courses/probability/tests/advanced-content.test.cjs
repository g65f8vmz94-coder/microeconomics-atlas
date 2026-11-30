const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {units}=require('../scripts/chapter.cjs');const {binomial}=require('../scripts/advanced-visuals.cjs');
test('所有发布文稿不含转义产生的控制字符，公式字段与逐步图表完整',()=>{for(const u of units.filter(u=>Number(u.sectionId[0])>1)){assert.doesNotMatch(u.markdown,/[\x00-\x08\x0b-\x1f]/);for(const [formula] of u.markdown.replace(/\$\$[\s\S]*?\$\$/g,'').matchAll(/\$[^$]+\$/g))assert.doesNotMatch(formula,/\n/,'行内公式被换行破坏');assert.ok(u.source?.pdfPages?.length);assert.ok(u.formulas.every(f=>f.tex));assert.ok(u.symbols.every(s=>s.tex));const html=require('../scripts/advanced-visuals.cjs').advancedVisuals(u);for(const s of u.steps)assert.ok(html.includes('data-visual-step="'+s.id+'"'));}});
test('关键答案用独立枚举及精确二项和核验',()=>{
 const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} vs ${y}`);let e1=0,e2=0,e12=0,total=0;
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=b+1;c<8;c++)if(a!==b&&a!==c){const x=Number(a<5),y=Number(b<5)+Number(c<5);e1+=x;e2+=y;e12+=x*y;total++;}
 near(e1/total,5/8);near(e2/total,5/4);near(e12/total-e1/total*e2/total,-15/224);
 const cdf=k=>Array.from({length:k+1},(_,i)=>binomial(200,.7,i)).reduce((a,b)=>a+b,0);assert.ok(cdf(150)<.95);assert.ok(cdf(151)>.95);near(cdf(151),.9640521795644481);
 const p=Math.exp(-.5),reliability=3*p*p*(1-p)+p*p*p;near(reliability,.6573780032174674);
 const insurance=units.find(u=>u.sectionId==='2.2');near(insurance.model.inputs.expectedProfit,350-250000*.001064);assert.equal(insurance.model.inputs.stdDev,8150.41);
});
