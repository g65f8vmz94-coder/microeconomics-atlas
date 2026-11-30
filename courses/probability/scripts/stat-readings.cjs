'use strict';
const {esc,markdown}=require('./rich-text.cjs');
const {labs}=require('./stat-labs.cjs');
const {confidenceLab}=require('./stat-exam-cases.cjs');
const figures=[...labs,confidenceLab('mu'),confidenceLab('variance')];
const index=new Map(require('../content/book-index.json').map(e=>[e.id,e]));

// The first link goes to the relevant part of the author's lesson. Each additional
// item is a textbook question with its own conditions and direct solution.
const references={
  'sample-values':['understand','example-4-1','example-4-2'],
  'sample-variance':['recap','exercise-4-2-2','example-5-2'],
  'upper-tails':['recap','example-4-6','exercise-4-3-11'],
  'sampling-pivots':['recap','exercise-4-4-4','exercise-5-3-2'],
  'unbiased-weights':['practice','exercise-5-1-3','chapter-5-4'],
  'estimator-comparison':['recap','example-5-3','exercise-5-1-3'],
  'squared-estimators':['recap','exercise-5-1-1','exercise-5-1-2'],
  'poisson-likelihood':['understand','exercise-5-2-2'],
  'moment-density':['practice','exercise-5-2-1'],
  'binomial-boundary':['practice','example-5-10'],
  'confidence-mean':['practice','exercise-5-3-2'],
  'confidence-variance':['recap','example-5-16','exercise-5-3-3'],
  'rejection-threshold':['recap','example-5-23','example-5-23-prime'],
  'normal-right-tail':['understand','example-5-24'],
  'variance-ratio':['recap','example-5-28','exercise-5-6-2'],
  'binomial-tail':['understand','example-5-29'],
  'independence-cells':['recap','exercise-5-8-1']
};
const routes=[['understand','理解讲解'],['recap','复习要点'],['practice','独立练习'],['solution','练习完整答案']];
const examReadings={
  'final-b-q6':['exercise-5-2-2','exam-poisson','期末 B 卷第 6 题 · 两项估计的解答'],
  'final-b-q7':['topic-5-2','exam-moments','期末 B 卷第 7 题 · 两问解答'],
  'final-b-q8':['topic-5-1','solution','期末 B 卷第 8 题 · 三问解答'],
  'mid-a-q7':['topic-5-1','recap','期中 A 卷第 7 题 · 无偏性与方差比较方法'],
  'mid-a-q8':['topic-5-2','exam-binomial','期中 A 卷第 8 题 · 参数边界与完整解答'],
  'mid-a-q9':['topic-5-3','solution','期中 A 卷第 9 题 · 均值区间完整解答']
};
const examFigures={
  'poisson-likelihood':['final-b-q6'],'moment-density':['final-b-q7'],'squared-estimators':['final-b-q7','final-b-q8'],
  'unbiased-weights':['final-b-q8'],'estimator-comparison':['mid-a-q7'],'binomial-boundary':['mid-a-q8'],
  'sample-variance':['mid-a-q9'],'sampling-pivots':['mid-a-q9'],'confidence-mean':['mid-a-q9']
};
function markExamSections(html,id){
  const markers=id==='topic-5-2'?[['第 1 题解答','exam-moments'],['第 2 题解答','exam-binomial']]:
    id==='exercise-5-2-2'?[['经管期末 B 卷第 6 题','exam-poisson']]:[];
  for(const [title,key] of markers){
    const from='<strong>'+title+'</strong>';
    if(!html.includes(from))throw Error('缺少原题解答落点 '+id+' / '+title);
    html=html.replace(from,'<strong id="'+key+'" tabindex="-1">'+title+'</strong>');
  }
  return html;
}
const topicId=section=>'topic-'+section.replace('.','-');
const sectionFile=section=>'stats-'+section.replace('.','-')+'.html';
function forFigure(lab,available,ref){
  const [part,...ids]=references[lab.id];
  const links=[];
  const add=(id,anchor,label)=>{
    if(available.has(id))links.push(`<a data-figure-reading="${lab.id}" href="reading-${id}.html?figure=${lab.id}#${anchor}">${esc(label)}<span aria-hidden="true"> ↗</span></a>`);
  };
  const active=(examFigures[lab.id]||[]).map(key=>examReadings[key]).filter(([id])=>available.has(id));
  for(const [id,anchor,label] of active)add(id,anchor,label);
  if(!active.some(([id])=>id===topicId(lab.section)))add(topicId(lab.section),part,'§'+lab.section+' '+routes.find(r=>r[0]===part)[1]);
  for(const id of ids){
    const item=index.get(id);
    if(!item)throw Error('图表关联的教材编号不存在：'+id);
    const label=lab.id==='poisson-likelihood'?'教材对照 · 12 个观测的零次概率':ref(item)+' · '+item.title;
    add(id,'answer',label);
  }
  return links.length?'<nav class="figure-readings" aria-label="相关讲解与题解"><strong>配套阅读</strong><div>'+links.join('')+'</div></nav>':'';
}
function relatedFigures(e){
  return figures.filter(f=>e.id===topicId(f.section)||references[f.id].slice(1).includes(e.id)||(examFigures[f.id]||[]).some(key=>examReadings[key][0]===e.id));
}
function figureNav(e){
  if(!/^(?:[45]\.|ch[45]-end)/.test(e.group))return '';
  const links=relatedFigures(e).map(f=>`<a data-reading-figure="${f.id}" href="${sectionFile(f.section)}#${f.id}">${esc(f.name)} ↗</a>`);
  if(!links.length && /^[45]\./.test(e.group))links.push(`<a href="${sectionFile(e.group)}">§${e.group} 图表与公式 ↗</a>`);
  return links.length?'<nav class="reading-figures" aria-label="关联图表"><strong>对照图表</strong><div>'+links.join('')+'</div></nav>':'';
}
function topicBody(text,id){
  const patterns=[
    /^###\s+[^\n]*理解版[^\n]*$/m,
    /^###\s+[^\n]*复习版[^\n]*$/m,
    /^###\s+[^\n]*(?:巩固|独立|自测|练习)[^\n]*$/m,
    /^(?:####\s+(?:完整解答|完整答案|参考答案|参考解答)[^:\n：]*[：:]?|\*\*(?:完整解答|完整答案|参考答案|参考解答)[：:]?\*\*[：:]?)\s*$/m
  ];
  const markers=patterns.map(pattern=>pattern.exec(text));
  if(markers.some((m,i)=>!m||(i>0&&m.index<=markers[i-1].index)))throw Error('专题阅读锚点不完整：'+id);
  const introduction=text.slice(0,markers[0].index).trim();
  return (introduction?markdown(introduction):'')+markers.map((m,i)=>{
    const part=text.slice(m.index+m[0].length,markers[i+1]?.index??text.length).trim().replace(/\n+---\s*$/,'');
    if(!part)throw Error('专题阅读内容为空：'+id+' '+routes[i][0]);
    return `<div id="${routes[i][0]}" tabindex="-1" class="book-reading-part"><h3>${routes[i][1]}</h3>${markdown(part)}</div>`;
  }).join('');
}
module.exports={routes,topicId,sectionFile,forFigure,figureNav,relatedFigures,topicBody,examReadings,markExamSections};
