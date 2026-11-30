'use strict';

const {esc,math}=require('./rich-text.cjs');
const {plot,table,examLink,bookLink}=require('./stat-figures.cjs');
const model=require('../src/stat-model.js');
const T=String.raw;

const weightLab={
  section:'5.1',id:'unbiased-weights',name:'无偏估计量的方差',question:'权重和始终是 1，怎样把方差降到最低？',
  source:'经管期末 B 卷第 8(1) 题 · PDF 第 4 页',link:examLink('final-b',8),
  conditions:'六个独立同分布的观测，总体均值 μ，方差 σ² 有限且为正。原题允许任意实数 a，本图展示 0 到 1，一并标出全域最小值。',
  raw:math(T`\widehat\mu=\tfrac a2(X_1+X_2)+\tfrac{1-a}{2}(X_3+X_4+X_5-X_6)`,true),
  slider:'weights', min:0, label:'系数 a', measure:'方差 / σ²', axis:'横轴 a　·　纵轴 方差 / σ²',
  ticks:[0,[1/3,'1/3'],[2/3,'2/3'],1],yticks:[0,0.5,1],presets:[[0,'a = 0'],[30,'a = 1/2'],[40,'最低点 2/3'],[60,'a = 1']],
  formula:T`\frac{\operatorname{Var}(\widehat\mu)}{\sigma^2}=\frac{a^2}{2}+(1-a)^2`,
  baseline:'方差系数 = 六个权重的平方和。最小值为 1/3，对应 a = 2/3。'
};
const poissonLab={
  section:'5.2',id:'poisson-likelihood',name:'泊松似然曲线',question:'同样十个观测，哪个 λ 的似然最大？',
  source:'经管期末 B 卷第 6 题 · PDF 第 3 页',link:examLink('final-b',6),
  conditions:'10 个独立同分布的泊松观测，参数 λ > 0。相对似然用峰值归一到 1。横轴展示参数的一段，λ=0 处只画右极限。',
  raw:'<p>按卷面顺序：'+model.poissonSample.join('、')+'。共 10 个，合计 20，有 3 个零。</p>',
  slider:'likelihood',min:1,label:'候选参数 λ',measure:'相对似然',axis:'横轴 λ　·　纵轴 相对似然',
  ticks:[0,1,2,3,4,5],yticks:[0,0.5,1],presets:[[10,'λ = 1'],[20,'峰值 λ = 2'],[30,'λ = 3'],[40,'λ = 4']],
  formula:T`\frac{L(\lambda)}{L(2)}=\exp\!\left(20\log\frac{\lambda}{2}-10(\lambda-2)\right)`,
  baseline:'样本中三个零对应的经验频率是 3/10。',answer:'<div class="sl-estimates">'+
    math(T`\widehat{P(X=0)}=e^{-2}\approx0.1353`,true)+math(T`\widehat{\lambda^2}=2^2=4`,true)+'</div>'
};
const examCases=require('./stat-exam-cases.cjs');
const testCases=require('./stat-test-cases.cjs');
const labs=[weightLab,poissonLab,...examCases.cases,...testCases.cases];

function sourceBlock(lab){
  return `<details class="sl-source"><summary>完整条件与数字来源</summary><div><p>${esc(lab.conditions)}</p>${lab.raw||''}<a href="${esc(lab.link.href)}">${esc(lab.link.label)} ↗</a></div></details>`;
}
function frameLab(lab,inner,readingLinks){
  return `<section class="stat-lab" id="${lab.id}" aria-labelledby="${lab.id}-title" data-sl-lab="${lab.id}"><header><p class="sl-source-name">${esc(lab.source)}</p><h2 id="${lab.id}-title">${esc(lab.question)}</h2></header>${inner}${sourceBlock(lab)}${readingLinks}</section>`;
}
function sliderLab(lab,readingLinks){
  const config=model.sliders[lab.slider],initial=config.read(config.initial);
  const figure=plot({title:lab.name+'。'+lab.baseline,axes:config.axes,fn:config.curve,ticks:lab.ticks,yticks:lab.yticks,interactive:initial,openEnds:lab.slider==='likelihood'?[0]:[]});
  const cells=initial.cells?`<div class="sl-weights"><p>六个样本的权重</p><ol>${initial.cells.map((v,i)=>`<li><span>X<sub>${i+1}</sub></span><b data-sl-weight>${v}</b></li>`).join('')}</ol></div>`:'';
  const reference=lab.presets.map(([tick])=>{const s=config.read(tick);return [s.value,s.reading]});
  return frameLab(lab,`<div class="sl-slider" data-sl-slider="${lab.slider}" data-sl-measure="${esc(lab.measure)}"><div class="sl-stage"><div class="sl-plot"><p class="sl-axis-key">${esc(lab.axis)}</p>${figure}</div><div class="sl-meter"><p><span>${esc(lab.label)}</span><strong data-sl-value>${initial.value}</strong></p><p><span>${esc(lab.measure)}</span><strong data-sl-reading>${esc(initial.reading)}</strong></p></div></div>
    <div class="sl-inputs" hidden><label for="${lab.id}-range">调节${esc(lab.label)}</label><input type="range" id="${lab.id}-range" data-sl-range min="${lab.min}" max="${config.max}" value="${config.initial}" aria-valuetext="${initial.value}"><div class="sl-buttons" role="group" aria-label="选择比较值">${lab.presets.map(([v,label])=>`<button type="button" data-sl-preset="${v}" aria-pressed="${v===config.initial}">${esc(label)}</button>`).join('')}</div><span class="sr-only" data-sl-slider-status aria-live="polite" aria-atomic="true"></span></div>
    <p class="sl-callout" aria-live="polite" aria-atomic="true" data-sl-detail>${esc(initial.detail)}</p>${cells}${lab.answer?'<div class="sl-fixed-answer"><strong>峰值处的两项估计</strong>'+lab.answer+'</div>':''}
    <details class="sl-values"><summary>计算式与数值对照</summary>${math(lab.formula,true)}${table('同一曲线上的取值',[lab.label,lab.measure],reference)}<p>${esc(lab.baseline)}</p></details></div>`,readingLinks);
}
function statesLab(lab,readingLinks=''){
  const first=lab.default||lab.states[0].key;
  const controls=lab.states.map(s=>`<button type="button" data-sl-choice="${s.key}" aria-pressed="${s.key===first}" aria-controls="${lab.id}-${s.key}">${esc(s.label)}</button>`).join('');
  const panels=lab.states.map(s=>`<div class="sl-state" id="${lab.id}-${s.key}" data-sl-panel="${s.key}"><h3 class="sl-state-heading">${esc(s.label)}</h3>${s.axis?'<p class="sl-axis-key">'+esc(s.axis)+'</p>':''}${s.figure||''}<p class="sl-answer${lab.interval?' stat-result':''}">${esc(s.measure)} <strong>${esc(s.result)}</strong></p>${s.note?'<p class="sl-note">'+esc(s.note)+'</p>':''}${s.formula?math(s.formula,true):''}</div>`).join('');
  return frameLab(lab,`<div data-sl-states data-sl-default="${first}"${lab.interval?' data-sl-sync="confidence"':''}><div class="sl-buttons" role="group" aria-label="${esc(lab.control||'选择图表状态')}" hidden>${controls}</div>${panels}<span class="sr-only" data-sl-announce aria-live="polite" aria-atomic="true"></span></div>`,readingLinks);
}
function renderLab(lab,readingLinks=''){return lab.slider?sliderLab(lab,readingLinks):statesLab(lab,readingLinks);}
function sectionLabs(id){return labs.filter(l=>l.section===id);}
module.exports={labs,sectionLabs,renderLab,statesLab,bookLink,examLink};
