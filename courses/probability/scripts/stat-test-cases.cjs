'use strict';
const {math}=require('./rich-text.cjs');
const {plot,svg,line,table,bookLink}=require('./stat-figures.cjs');
const {sampleStats,binomialMass,crossTable}=require('../src/stat-model.js');
const {gaussian}=require('./stat-exam-cases.cjs');
const T=String.raw;
function gammaHalf(x) {
  const start=Number.isInteger(x)?1:.5;
  let value=start===1?1:Math.sqrt(Math.PI);
  for(let k=start;k<x;k++)value*=k;
  return value;
}
function student(x,df){
  return gammaHalf((df+1)/2)/(Math.sqrt(df*Math.PI)*gammaHalf(df/2))*(1+x*x/df)**(-(df+1)/2);
}
function fisher(x,d1,d2){
  const a=d1/2,b=d2/2,beta=gammaHalf(a)*gammaHalf(b)/gammaHalf(a+b);
  return (d1/d2)**a*x**(a-1)/(beta*(1+d1*x/d2)**(a+b));
}
const fixedTest={
  section:'5.4',id:'rejection-threshold',name:'左尾拒绝域',question:'显著性水平变了，观测得到的 t 会跟着变吗？',
  source:'教材例 5.21、5.23、5.23′ · 印刷 179、182、184 页',link:bookLink(184,'例 5.23′'),
  conditions:'独立正态样本，总体方差未知且为正。n=9，样本均值 17.4 mg/kg，样本标准差 2.4 mg/kg。原假设 μ=18.2，备择 μ<18.2。',
  raw:math(T`t=\frac{17.4-18.2}{2.4/\sqrt9}=-1`,true),
  default:'a05',states:[['a01','0.01',-2.89645945],['a05','0.05',-1.85954804],['a10','0.10',-1.39681531]].map(([key,alpha,cut])=>({
    key,label:'α = '+alpha,axis:'横轴 t 值　·　阴影为左侧拒绝域',
    figure:plot({title:'拒绝域在 '+cut.toFixed(3)+' 左侧，观测 t 固定在 −1',axes:{x:[-4,4],y:[0,.41]},fn:x=>student(x,8),ticks:[-4,-2,0,2,4],areas:[[-4,cut]],markers:[[cut],[-1,'sl-observed']]}),
    measure:'左侧临界值',result:cut.toFixed(3),note:'观测 t = −1，在拒绝域外。固定这组样本，单侧 p 值始终约 0.1733。'
  }))
};
const knownSigma={
  section:'5.5',id:'normal-right-tail',name:'右尾检验与 p 值',question:'同一条正态曲线，显著性水平和 p 值分别是哪块面积？',
  source:'教材例 5.24 · 印刷 187 页',link:bookLink(187,'例 5.24'),
  conditions:'灯管寿命是正态总体，独立抽取 25 只，已知总体标准差为 200 小时。样本均值 1575 小时。检验 H₀: μ≤1500（边界 μ₀=1500），H₁: μ>1500，α=0.05。',
  raw:math(T`z=\frac{1575-1500}{200/\sqrt{25}}=1.875`,true),
  states:[['critical','看拒绝域',1.644853627,'显著性水平 α','0.0500','右侧 5% 的界值是 1.645，观测 z = 1.875 已进入拒绝域。'],['pvalue','看 p 值',1.875,'右尾 p 值','0.0304','以观测 z = 1.875 为界，右侧面积约 0.0304，小于 0.05。']].map(([key,label,start,measure,result,note])=>({
    key,label,axis:'横轴 z 值　·　按当前界值涂右尾',figure:plot({title:note,axes:{x:[-3.5,3.5],y:[0,.42]},fn:gaussian,ticks:[-3,-2,-1,0,1,2,3],areas:[[start,3.5]],markers:[[1.644853627],[1.875,'sl-observed']]}),measure,result,note
  }))
};
const yarnOld=[1.42,1.49,1.46,1.34,1.38,1.54,1.38,1.51], yarnNew=[1.55,1.47,1.52,1.60,1.43,1.53,1.54];
const old=sampleStats(yarnOld), fresh=sampleStats(yarnNew);
const ratios={
  section:'5.6',id:'variance-ratio',name:'方差比与自由度',question:'把分子与分母对调，临界值怎样随之改变？',
  source:'教材例 5.28 及方差比较 · 印刷 193—195 页',link:bookLink(194,'双正态总体的方差比较'),
  conditions:'两组独立正态样本。检验两总体方差相等对双侧备择，α=0.05，两侧各为 0.025。旧纱 8 个观测，新纱 7 个。',
  raw:'<p>旧纱（kg）　'+yarnOld.join('、')+'。<br>新纱（kg）　'+yarnNew.join('、')+'。</p><p>网页以原始观测计算。原书使用舍入后的方差，方差比写为 1.645。</p>',
  states:[['old','旧纱 / 新纱',old,fresh,.19536605,5.69547047],['new','新纱 / 旧纱',fresh,old,.17557812,5.11859661]].map(([key,label,top,bottom,lo,hi])=>{
    const ratio=top.variance/bottom.variance,d1=top.n-1,d2=bottom.n-1;
    return {key,label,axis:'横轴 F 值　·　两端阴影为拒绝域',
      figure:plot({title:'F('+d1+','+d2+')，两侧临界值 '+lo.toFixed(3)+' 与 '+hi.toFixed(3),axes:{x:[0,7],y:[0,1.05]},fn:x=>fisher(x,d1,d2),ticks:[0,1,2,3,4,5,6,7],areas:[[0,lo],[hi,7]],markers:[[lo],[hi],[ratio,'sl-observed']]}),
      measure:'F('+d1+', '+d2+') 的观测比值',result:ratio.toFixed(4),
      note:'分子样本方差 '+top.variance.toFixed(6)+'，分母 '+bottom.variance.toFixed(6)+'。非拒绝区间 ['+lo.toFixed(3)+', '+hi.toFixed(3)+']；对调后判断相同。'};
  })
};
const counts=Array.from({length:21},(_,i)=>binomialMass(20,i,.9));
function massFigure(cut) {
  const pos=k=>32+k*13.45, y=p=>127-p/.30*100;
  let b=line(26,127,306,127,'sl-axis');
  for(const p of [0.1,.2,.3])b+=line(26,y(p),306,y(p),'sl-grid')+`<text class="sl-tick" x="24" y="${y(p)+4}" text-anchor="end">${p.toFixed(1)}</text>`;
  counts.forEach((v,k)=>{b+=`<rect class="${k<=cut?'sl-mass-one':'sl-mass-rest'}" x="${pos(k)-4.2}" y="${y(v)}" width="8.4" height="${127-y(v)}"/>`;});
  for(const k of [0,5,10,15,20])b+=`<text class="sl-tick" x="${pos(k)}" y="149" text-anchor="middle">${k}</text>`;
  b+=line(pos(cut)+6,22,pos(cut)+6,127,'sl-guide');
  return svg('二项计数各整数点的概率，累加从 0 至 '+cut+' 的柱。',b,160);
}
const exactBinomial={
  section:'5.7',id:'binomial-tail',name:'精确二项检验',question:'拒绝域多收一个整数，还能控制在 5% 或 10% 以内吗？',
  source:'教材例 5.29 · 印刷 196—197 页',link:bookLink(197,'例 5.29'),
  conditions:'20 次独立、等成功概率的伯努利试验，观察到 16 次成功。检验 H₀: p≥0.9 对 H₁: p<0.9，左尾概率在 H₀ 的边界 p₀=0.9 最大。',
  raw:'<p>教材印刷页 197 将两个累计概率列为 0.0468、0.1361。图中按二项概率逐项求和，界点的选择与原书相同。</p>',
  states:[15,16].map(k=>({key:'k'+k,label:'累加至 '+k,axis:'横轴 成功次数　·　纵轴 概率',figure:massFigure(k),measure:'P(K ≤ '+k+')',result:counts.slice(0,k+1).reduce((a,b)=>a+b,0).toFixed(5),
    note:k===15?'左尾约占 4.32%，可以作为这两个显著性水平下的拒绝域。':'若把 16 也纳入拒绝域，错误拒绝概率会达到 13.30%。因此原题观察到 16 时不拒绝 H₀。'}))
};
const observed=[[43,162],[13,121]],cross=crossTable(observed),rowNames=['吸烟','不吸烟'];
const independence={
  section:'5.8',id:'independence-cells',name:'列联表与卡方贡献',question:'同一张表里，每格观察数与独立时应有的数相差多少？',
  source:'教材练习 5.8 第 1 题 · 印刷 203 页',link:bookLink(203,'练习 5.8 第 1 题'),
  conditions:'调查 339 名 50 岁以上的人。行按是否吸烟，列按是否患慢性气管炎。观测独立，分类互斥完备。各格期望频数均大于 5，用 Pearson 卡方统计量，α=0.01。',
  raw:math(T`E_{ij}=\frac{n_{i\cdot}n_{\cdot j}}{n},\qquad \chi^2=\sum_{i,j}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}`,true),
  states:[['obs','观察频数',observed,'人',0,'原始样本','339 人','吸烟组 205 人，不吸烟组 134 人；两列分别为 56、283 人。'],['expected','期望频数',cross.expected,'人',2,'第一格的期望频数','33.86','用行合计 205 乘列合计 56，再除以 339。期望频数可以是小数。'],['terms','每格贡献',cross.terms,'',3,'四格贡献之和','χ² = '+cross.total.toFixed(3),'自由度为 1，上侧 1% 临界值约 6.635，拒绝独立性假设。结论描述关联。']].map(([key,label,grid,unit,digits,measure,result,note])=>{
    let headers=['分组','患病','未患病']; const rows=grid.map((row,i)=>[rowNames[i],...row.map(v=>v.toFixed(digits))]);
    let foot=[];
    if(key!=='terms'){headers.push('合计');rows.forEach((r,i)=>r.push(String(cross.sums[i])));foot=['合计',...cross.cols.map(String),String(cross.n)];}
    return {key,label,figure:table(label+(unit?'（'+unit+'）':''),headers,rows,foot),measure,result,note};
  })
};
module.exports={cases:[fixedTest,knownSigma,ratios,exactBinomial,independence],student,fisher};
