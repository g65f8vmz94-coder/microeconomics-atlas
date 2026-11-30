'use strict';
const {math,esc}=require('./rich-text.cjs');
const {plot,svg,line,table,intervalGraphic,bookLink,examLink}=require('./stat-figures.cjs');
const {normalSample:xs,normal,critical,interval}=require('../src/stat-model.js');
const T=String.raw;
const examNine=examLink('mid-a',9);
const rawNormal='卷面观测为 '+xs.join('、')+'。假定独立同分布的正态样本，总体方差未知且为正。';
const gaussian=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI), t4=x=>3/8*(1+x*x/4)**(-2.5), chi4=x=>x*Math.exp(-x/2)/4;
function sampleRow(labels,values){
  return '<ol class="sl-tokens">'+values.map((v,i)=>`<li><small>${esc(labels[i])}</small><b>${esc(String(v))}</b></li>`).join('')+'</ol>';
}
const obsLabels=xs.map((_,i)=>'第 '+(i+1)+' 个');
const sampleForms={
  section:'4.1',id:'sample-values',name:'随机样本与观测值',question:'抽样前的五个位置，观测以后填进什么？',
  source:'经管期中 A 卷第 9 题 · 抽样前提',link:examNine,conditions:rawNormal,
  states:[
    {key:'before',label:'抽取前',figure:sampleRow(obsLabels,['X₁','X₂','X₃','X₄','X₅']),measure:'每个位置的总体分布',result:'N(μ, σ²)',note:'五个位置分别由同一正态总体独立抽取。'},
    {key:'after',label:'读入观测',figure:sampleRow(obsLabels,xs),measure:'本次样本量',result:'n = 5',note:'第三个和第五个观测都等于 9，两次观测都参与计算。'}
  ]
};
const spread={
  section:'4.2',id:'sample-variance',name:'离差与方差的分母',question:'五个数给出同一个离差平方和，为什么会有两种方差？',
  source:'经管期中 A 卷第 9 题 · 教材印刷 141 页',link:examNine,conditions:rawNormal+' 本题的样本方差用 n−1 作分母。',
  raw:table('离差的逐项计算',['观测值','减去 10','离差平方'],xs.map((x,i)=>[String(x),String(normal.deviations[i]),String(normal.squares[i])]),['合计','0',String(normal.ss)]),
  default:'corrected',states:[
    {key:'mean',label:'求样本均值',figure:sampleRow(obsLabels,xs),measure:'观测合计 50 ÷ 5',result:'均值 10',note:'每个观测减去 10，就得到 1、3、−1、−2、−1。'},
    {key:'uncorrected',label:'除以 n',figure:sampleRow(['1²','3²','(−1)²','(−2)²','(−1)²'],normal.squares),measure:'离差平方和 16 ÷ 5',result:'未修正方差 3.2',formula:T`S_0^2=\frac1n\sum_i(X_i-\bar X)^2`},
    {key:'corrected',label:'除以 n−1',figure:sampleRow(['1²','3²','(−1)²','(−2)²','(−1)²'],normal.squares),measure:'离差平方和 16 ÷ 4',result:'样本方差 4',note:'五个离差加总为零，四个确定以后第五个随之确定。样本标准差为 2。',formula:T`S^2=\frac1{n-1}\sum_i(X_i-\bar X)^2`}
  ]
};
const zOne=1.6448536269515,zTwo=1.95996398454;
const tails={
  section:'4.3',id:'upper-tails',name:'单侧与双侧分位数',question:'同样留出 5%，分到哪一侧会改变临界值？',
  source:'教材 §4.3 · 例 4.6 · 印刷 145 页',link:bookLink(145,'例 4.6 与分位数图'),conditions:'标准正态分布，阴影合计 0.05。分位数按右侧面积记号取值。图显示 −4 到 4，读数包含延伸至无穷的尾部。',
  raw:'<p>数值取标准正态分布分位数。右尾 0.05 的精确值约 1.64485，原书表列近似值 1.65。</p>',
  states:[['one','全在右侧',[[zOne,4]],[zOne],'1.6449','右侧为 5%，左侧累计 95%。'],['two','平分到两侧',[[-4,-zTwo],[zTwo,4]],[-zTwo,zTwo],'±1.9600','每侧 2.5%，中间保留 95%。']].map(([key,label,areas,cuts,result,note])=>({
    key,label,axis:'横轴 标准正态取值　·　阴影为尾概率',
    figure:plot({title:note,axes:{x:[-4,4],y:[0,.42]},fn:gaussian,ticks:[-4,-2,0,2,4],areas,markers:cuts.map(x=>[x])}),
    measure:'临界值',result,note
  }))
};
const pivots={
  section:'4.4',id:'sampling-pivots',name:'从同一样本选抽样分布',question:'同样五次观测，均值和方差各用哪种抽样分布？',
  source:'教材定理 4.2 · 经管期中 A 卷第 9 题的基础',link:bookLink(152,'正态样本的抽样分布'),conditions:rawNormal+' 下图固定 n=5，两侧各留 2.5%。曲线画出主要范围，数值取完整分布的尾概率。',
  states:[
    {key:'mu',label:'总体均值 μ',axis:'横轴 t 值　·　标点为两侧界值',
      figure:plot({title:'t 分布，自由度 4，双侧临界值 −2.776 与 2.776',axes:{x:[-5,5],y:[0,.4]},fn:t4,ticks:[-4,-2,0,2,4],areas:[[-5,-critical[95].t],[critical[95].t,5]],markers:[[-critical[95].t],[critical[95].t]]}),
      measure:'未知方差时的分布',result:'t，自由度 4',formula:T`\frac{\bar X-\mu}{S/\sqrt{5}}\sim t(4)`,note:'用 S 估计总体标准差，标准化的是样本均值。'},
    {key:'variance',label:'总体方差 σ²',axis:'横轴 χ² 值　·　分布取值非负',
      figure:plot({title:'卡方分布，自由度 4，两个临界值 0.484 与 11.143',axes:{x:[0,16],y:[0,.2]},fn:chi4,ticks:[0,4,8,12,16],areas:[[0,critical[95].low],[critical[95].high,16]],markers:[[critical[95].low],[critical[95].high]]}),
      measure:'平方离差和的分布',result:'χ²，自由度 4',formula:T`\frac{4S^2}{\sigma^2}\sim\chi^2(4)`,note:'这是用于比较的方差推断。卡方分布不对称，两侧界值也不关于均值对称。'}
  ]
};
const estimators={
  section:'5.1',id:'estimator-comparison',name:'四个估计量的权重',question:'先检查无偏性，哪一个无偏估计量的方差更小？',
  source:'经管期中 A 卷第 7 题 · 图版第 2 页',link:examLink('mid-a',7),
  conditions:'独立泊松样本，参数 μ>0。图版只列出前三个样本，但后两式用 X₄。按题给公式保留第四个样本。第一式的 a、b、c 未附约束。',
  raw:math(T`E\!\left(\sum w_i X_i\right)=\mu\sum w_i,\qquad\operatorname{Var}\!\left(\sum w_iX_i\right)=\mu\sum w_i^2`,true)+table('四个估计量一表对照',['估计量','期望 / μ','方差 / μ'],[['1','a+b+c','a²+b²+c²'],['2','1','1/3'],['3','1','1/4'],['4','−3/2','25/4']]),
  states:[
    ['symbolic','估计量 1',['a','b','c','0'],'a + b + c','a² + b² + c²','仅当 a+b+c=1 时无偏，此时方差系数至少为 1/3。'],
    ['three','估计量 2',['1/3','1/3','1/3','0'],'1','1/3','三个观测等权，估计量无偏。'],
    ['four','估计量 3',['1/4','1/4','1/4','1/4'],'1','1/4','四个观测等权。在题给无偏估计量中方差最小。'],
    ['signed','估计量 4',['1','−2','1/2','−1'],'−3/2','25/4','权重和为 −3/2，这是对 μ 的有偏估计。']
  ].map(([key,label,weights,sum,squares,note])=>({key,label,figure:sampleRow(['X₁','X₂','X₃','X₄'],weights),measure:'期望 / μ = '+sum+'　·　方差 / μ',result:squares,note}))
};

const squares={
  section:'5.1',id:'squared-estimators',name:'平方项与无偏修正',question:'目标变为平方或方差，要修正哪一项？',
  source:'期末 B 卷第 7(2)、8(2)、8(3) 题 · PDF 第 3—4 页',link:examLink('final-b',8),
  conditions:'第 8 题有六个独立同分布观测，总体均值 μ、方差 σ²，S² 用分母 5。第 (3) 问另给 μ=0。第 7 题沿用两段密度、0≤λ<1，样本量 n 由题设一般给定。',
  raw:'<p><a href="exams.html#final-b-q7">第 7 题的题号与原页 ↗</a></p>',
  states:[
    {key:'mean',label:'估计 μ²',figure:table('期末 B 卷第 8(2) 题 · 相同期望项相减',['项','期望'],[['X̄²','μ² + σ²/6'],['bS²','bσ²']]),
     measure:'消去多出的 σ²/6',result:'b = 1/6',formula:T`E(\bar X^2-bS^2)=\mu^2+(1/6-b)\sigma^2`},
    {key:'variance',label:'估计 σ²',figure:table('期末 B 卷第 8(3) 题 · μ=0 时',['k','平方项','期望 / σ²'],[['1','(X₂ − X₁)²','2'],['2','(X₃ − 2X₂)²','5'],['3','(X₄ − 3X₃)²','10']]),
     measure:'三个期望系数合计 17',result:'c = 1/17',note:'独立且均值为零使交叉项期望为零。三项期望相加即可。'},
    {key:'parameter',label:'核对 λ²',figure:table('第 7(2) 题的反例 · 网页取 λ=1/2、n=6',['比较项','值'],[['E(X)','1'],['Var(X)','1/3'],['E(X̄²)','1 + 1/18'],['目标 λ²','1/4']]),
     measure:'一个合法参数值即可检验无偏性',result:'19/18 ≠ 1/4',note:'这题的 λ 是分段密度的参数。总体均值为 3/2 − λ，X̄² 不能作为 λ² 的无偏估计量。',formula:T`E(\bar X^2)=[E(X)]^2+\frac{\operatorname{Var}(X)}{n}`}
  ]
};

const moment={
  section:'5.2',id:'moment-density',name:'分段密度与矩估计',question:'把概率从右边移到左边，总体均值怎样变化？',
  source:'经管期末 B 卷第 7(1) 题 · PDF 第 3 页',link:examLink('final-b',7),
  conditions:'左段 0<x<1 的密度为 λ，右段 1≤x<2 的密度为 1−λ，其他位置为 0。题设 0≤λ<1。两段都宽 1，面积等于各段的概率。',
  raw:math(T`E(X)=\tfrac12\lambda+\tfrac32(1-\lambda)=\tfrac32-\lambda`,true),
  states:[.25,.5,.75].map((lambda,i)=>{
    const y=v=>125-98*v;
    const fig=svg('宽度都等于 1 的两块密度，左高 '+lambda+'，右高 '+(1-lambda),
      `<rect class="sl-mass-one" x="40" y="${y(lambda)}" width="120" height="${98*lambda}"/><rect class="sl-mass-two" x="160" y="${y(1-lambda)}" width="120" height="${98*(1-lambda)}"/>`+
      line(40,125,282,125,'sl-axis')+line(40,23,40,125,'sl-axis')+
      [0,1,2].map((x)=>`<text class="sl-tick" x="${40+120*x}" y="147" text-anchor="middle">${x}</text>`).join('')+
      [[100,lambda],[220,1-lambda]].map(([x,v])=>`<text class="sl-tick" text-anchor="middle" x="${x}" y="${y(v)-7}">${v}</text>`).join(''),156);
    return {key:'p'+i,label:'λ = '+lambda,axis:'横轴 x　·　矩形高度为密度',figure:fig,measure:'总体均值 E(X)',result:String(1.5-lambda),note:'图上 λ 是演示值。令总体均值等于样本均值，得到原始矩解 3/2 − X̄；样本给出的解可能落在参数范围之外。'};
  })
};
function binomRelative(p,s,total){
  const best=s/total;
  if(s===0)return (1-p)**total;
  if(s===total)return p**total;
  return (p/best)**s*((1-p)/(1-best))**(total-s);
}
const binom={
  section:'5.2',id:'binomial-boundary',name:'二项估计与参数边界',question:'成功总数落在边界，还能取到最大似然值吗？',
  source:'经管期中 A 卷第 8 题 · 题型演示',link:examLink('mid-a',8),
  conditions:'n 个独立二项观测，每个有相同已知试验次数 m，题设 0<p<1。原卷没有指定数值。本图取 n=3、m=4，切换的是演示样本。',
  raw:math(T`L(p)\ \propto\ p^{\sum x_i}(1-p)^{nm-\sum x_i}`,true),
  states:[['inside','有成有败',[1,2,3]],['none','全零',[0,0,0]],['all','全满',[4,4,4]]].map(([key,label,values])=>{
    const count=values.reduce((s,x)=>s+x,0),p=count/12,inside=p>0&&p<1;
    return {key,label,axis:'横轴 p　·　纵轴 似然 / 似然上确界',figure:plot({title:'样本 '+values.join('、')+' 的相对似然',axes:{x:[0,1],y:[0,1.05]},fn:v=>binomRelative(v,count,12),ticks:[0,.25,.5,.75,1],yticks:[0,.5,1],markers:inside?[[p]]:[],openEnds:[0,1]}),
      measure:'观测 '+values.join('、')+'　·　矩方程给出 '+count+'/12',
      result:inside?'两种估计均为 0.5':'开区间内无最大值',note:inside?'样本均值除以 m 得 0.5，似然曲线在同一点达到峰值。':('矩方程的解为 '+p+'，在允许范围之外。似然随 p 趋近 '+p+' 时逼近上确界。空心端点表示边界不在参数空间内。')};
  })
};
function confidenceLab(target) {
  const mu=target==='mu',quantity=mu?'均值':'方差';
  return {section:'5.3',id:'confidence-'+(mu?'mean':'variance'),name:quantity+'区间宽度',question:'置信度提高，'+quantity+'区间如何变化？',
    source:mu?'期中 A 卷第 9 题 · 原题置信度 95%':'补充对照 · 同一组观测改估总体方差',link:examNine,
    conditions:rawNormal+' 双侧等尾。'+(mu?'六页整理本指明估计总体均值，原题置信度为 95%。90% 和 99% 用于比较。':'原题求总体均值的 95% 置信区间。此图用同一组样本比较总体方差在三个置信度下的区间。'),
    raw:'<p>样本均值 10、样本方差 4、标准差 2，自由度 4。数字由同一组五个观测计算。分位数取相应连续分布，区间最后保留三位小数。</p>',
    default:'p95',interval:true,control:'选择'+quantity+'区间的置信度',
    states:[90,95,99].map(level=>{
      const q=critical[level],ci=interval(level,target),text='['+ci.map(x=>x.toFixed(3)).join(', ')+']';
      const alpha=(100-level)/200;
      return {key:'p'+level,label:level+'%',axis:mu?'横轴 总体均值 μ　·　圆点是样本均值 10':'横轴 总体方差 σ²　·　两端是区间上下界',
        figure:intervalGraphic(level+'% '+quantity+'区间 '+text,mu?[5,15]:[0,80],mu?[5,7.5,10,12.5,15]:[0,20,40,60,80],...ci,mu?10:undefined),
        measure:level+'% '+quantity+'区间',result:text,
        note:mu?'每侧尾概率 '+alpha+'，t 的上侧临界值为 '+q.t.toFixed(5)+'。用标准误 2/√5 扩展到区间两端。':
          '每侧尾概率 '+alpha+'，卡方分布的左、右界值为 '+q.low.toFixed(5)+'、'+q.high.toFixed(5)+'。取倒数时两端交换。',
        formula:mu?T`10\ \pm\ ${q.t.toFixed(5)}\frac{2}{\sqrt5}`:T`\left[\frac{16}{${q.high.toFixed(5)}},\ \frac{16}{${q.low.toFixed(5)}}\right]`};
    })};
}
module.exports={cases:[sampleForms,spread,tails,pivots,estimators,squares,moment,binom],confidenceLab,binomRelative,gaussian};
