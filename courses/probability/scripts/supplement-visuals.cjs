'use strict';
const {math:m,esc}=require('./rich-text.cjs');
const T=String.raw;
const jointRows=[{x:0,y:1,p:.2},{x:1,y:1,p:.3},{x:0,y:2,p:.1},{x:1,y:2,p:.4}];
function predictionModel(){
 const py={},means={};
 for(const r of jointRows){py[r.y]=(py[r.y]||0)+r.p;means[r.y]=(means[r.y]||0)+r.x*r.p;}
 for(const y of Object.keys(py))means[y]/=py[y];
 const mean=jointRows.reduce((s,r)=>s+r.x*r.p,0);
 const constantMSE=jointRows.reduce((s,r)=>s+(r.x-mean)**2*r.p,0);
 const conditionalMSE=jointRows.reduce((s,r)=>s+(r.x-means[r.y])**2*r.p,0);
 const explained=jointRows.reduce((s,r)=>s+(means[r.y]-mean)**2*r.p,0);
 return {py,means,mean,constantMSE,conditionalMSE,explained};
}
function normalPdf(y,mu=0,sigma=1){
 if(!Number.isFinite(mu)||!Number.isFinite(sigma)||sigma<=0)throw Error('Normal parameters require finite mu and positive sigma');
 return Math.exp(-.5*((y-mu)/sigma)**2)/(Math.sqrt(2*Math.PI)*sigma);
}
function lognormalPdf(x,mu=0,sigma=1){
 if(!Number.isFinite(mu)||!Number.isFinite(sigma)||sigma<=0)throw Error('Lognormal parameters require finite mu and positive sigma');
 return x<=0?0:normalPdf(Math.log(x),mu,sigma)/x;
}
function lognormalMoment(k,mu=0,sigma=1){
 if(![k,mu,sigma].every(Number.isFinite)||sigma<=0)throw Error('Moment requires finite parameters and positive sigma');
 return Math.exp(k*mu+k*k*sigma*sigma/2);
}
const table=(heads,rows,caption)=>`<div class="responsive-table"><table class="teaching-table"><caption>${caption}</caption><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<${i?'td':'th scope="row"'}>${c}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const txt=(x,y,t,attrs='')=>`<text x="${x}" y="${y}" ${attrs}>${esc(t)}</text>`;
function plot({label,f,lo,hi,max,ticks,shade,markers=[]}){
 const sx=x=>42+270*(x-lo)/(hi-lo),sy=y=>184-145*y/max;
 const points=(a,b,n=160)=>Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return [sx(x),sy(f(x))];});
 const path=p=>p.map(([x,y],i)=>(i?'L':'M')+x.toFixed(3)+','+y.toFixed(3)).join(' ');
 let body='<path d="M42,24 V184 H320" fill="none" stroke="currentColor"/>';
 if(shade){const [a,b]=shade;body+=`<path d="M${sx(a)},184 ${path(points(a,b)).replace(/^M/,'L')} L${sx(b)},184 Z" fill="#32635d" fill-opacity=".23"/>`;}
 body+=`<path d="${path(points(lo,hi))}" fill="none" stroke="#32635d" stroke-width="3"/>`;
 for(const [x,t] of ticks)body+=`<path d="M${sx(x)},184 v5" stroke="currentColor"/>`+txt(sx(x),212,t,'text-anchor="middle"');
 body+=txt(33,188,'0','text-anchor="end"')+txt(33,44,max.toFixed(1),'text-anchor="end"');
 for(const a of markers)body+=`<path d="M${sx(a.x)},184 V${sy(f(a.x))}" stroke="${a.color}" stroke-width="2" stroke-dasharray="5 3"/>`;
 return `<svg class="concept-svg supplement-plot" viewBox="0 0 340 230" role="img" aria-label="${esc(label)}">${body}</svg>`;
}
function supplementVisuals(u){
 if(!['2.5','3.4'].includes(u.sectionId))return '';
 const p=(i,title,body,caption)=>`<section data-visual-step="${esc(u.steps[i].id)}"><h3>${title}</h3>${body}<p class="figure-caption">${caption}</p></section>`;
 if(u.sectionId==='2.5'){
  const standard=plot({label:'标准正态密度，阴影为负0.5至0.5',f:normalPdf,lo:-3,hi:3,max:.5,ticks:[[-3,'−3'],[0,'0'],[3,'3']],shade:[-.5,.5]});
  const transformed=plot({label:'对数正态密度，阴影为指数负0.5至指数0.5，与上图为同一事件',f:lognormalPdf,lo:0,hi:5,max:.7,ticks:[[0,'0'],[1,'1'],[3,'3'],[5,'5']],shade:[Math.exp(-.5),Math.exp(.5)]});
  const density=p(4,'同一个事件，换一把横轴尺',`<p class="diagram-label">原变量 Y：标准正态</p>${standard}<p class="diagram-label">新变量 ${m(T`X=e^Y`)}：只取正数</p>${transformed}`+m(T`\begin{gathered}P(-0.5<Y<0.5)\\=P(e^{-0.5}<X<e^{0.5})\end{gathered}`,true)+m(T`dy=\frac{dx}{x},\quad x>0`,true),'演示参数μ=0、σ=1；曲线按密度公式计算，阴影对应同一事件。两图横纵轴尺度不同；窗口外的尾部仍存在。变换依据教材例2.30，印刷81 / PDF91。');
  const moments=p(5,'配方后，认出一个完整密度',`<div class="reason-strip"><p><strong>1 · 合并指数项，再配方</strong></p>${m(T`ky-\frac{(y-\mu)^2}{2\sigma^2}=-\frac{(y-\mu-k\sigma^2)^2}{2\sigma^2}+k\mu+\frac{k^2\sigma^2}{2}`,true)}<p><strong>2 · 提出与积分变量无关的常数</strong></p>${m(T`E(X^k)=e^{k\mu+k^2\sigma^2/2}\int_{-\infty}^{\infty}\frac{e^{-\frac{(y-\mu-k\sigma^2)^2}{2\sigma^2}}}{\sqrt{2\pi}\sigma}\,dy`,true)}<p><strong>3 · 剩余积分等于 1</strong></p>${m(T`Y_{\mathrm{shift}}\sim N(\mu+k\sigma^2,\sigma^2)`,true)}<p>中心改变，方差仍为正；整个实轴上的正态密度积分为1。</p></div>`,'依据教材例2.31（印刷82 / PDF92）展开配方过程。μ、k为有限实数，σ>0；k可以为负数或非整数。');
  const mean=lognormalMoment(1),variance=lognormalMoment(2)-mean**2;
  const meanPlot=plot({label:'对数正态密度上标记指数均值1和实际均值约1.6487',f:lognormalPdf,lo:0,hi:5,max:.7,ticks:[[0,'0'],[1,'1'],[3,'3'],[5,'5']],markers:[{x:1,color:'#a37c45'},{x:mean,color:'#32635d'}]});
  const parameters=p(6,'同样的参数，两个不同的平均',meanPlot+table(['计算顺序','数值'],[['<span class="value-gold">先平均，再指数</span>',m(T`e^{E(Y)}=1`)],['<span class="value-teal">先指数，再平均</span>',mean.toFixed(4)],['X 的方差',variance.toFixed(4)]],'演示参数μ=0、σ=1；虚线与上表颜色对应')+m(T`\frac{E(e^Y)}{e^{E(Y)}}=e^{\sigma^2/2}>1`,true),'数值由本节矩公式计算；图只显示0≤x≤5。这里Y为非退化正态变量，E(e^Y)有限，因而严格Jensen不等式适用。μ、σ²是ln X的参数。');
  return density+moments+parameters;
 }
 const a=predictionModel();
 const joint=table(['X ＼ Y','1','2','行和'],[[0,'<mark>0.2</mark>','0.1','0.3'],[1,'<mark>0.3</mark>','0.4','0.7'],['列和','<mark>0.5</mark>','0.5','1']],'本站自拟联合分布；每个格子是联合概率');
 const conditional=p(4,'先看同一列，再求平均',joint+m(T`m(1)=0\times\frac{0.2}{0.5}+1\times\frac{0.3}{0.5}=0.6`,true)+m(T`m(2)=0\times\frac{0.1}{0.5}+1\times\frac{0.4}{0.5}=0.8`,true),'高亮Y=1这一列；分母0.5由该列相加得到。表为本站自拟，定义依据教材3.11（印刷121 / PDF131）。数值m(y)与随机变量m(Y)要分清。');
 const average=p(5,'按条件出现的概率加权',table(['条件','条件均值','概率','贡献'],Object.keys(a.py).map(y=>['Y='+y,a.means[y].toFixed(1),a.py[y].toFixed(1),(a.means[y]*a.py[y]).toFixed(1)]),'沿用前一步的自拟联合表')+m(T`E[m(Y)]=0.6\times0.5+0.8\times0.5=0.7`,true)+m(T`E(X)=0\times0.3+1\times0.7=0.7`,true),'0.5为两列边缘概率；0.3、0.7为两行边缘概率。一般情形应按边缘概率加权，不可默认等权。重期望公式见教材印刷122—123 / PDF132—133。');
 const errorRows=jointRows.map(r=>[`${r.x}，${r.y}`,r.p.toFixed(1),a.means[r.y].toFixed(1),((r.x-a.means[r.y])**2*r.p).toFixed(3)]);
 const mse=p(6,'信息减少误差，但不消除误差',table(['X，Y','联合概率','预测值','加权误差'],errorRows,'沿用同一表；末列=(X−预测值)²×联合概率')+`<div class="mse-comparison"><p><span>只用总体均值 0.7</span><strong>${a.constantMSE.toFixed(2)}</strong></p><div class="mse-bar"><i style="width:100%;background:#a37c45"></i></div><p><span>按 Y 使用条件均值</span><strong>${a.conditionalMSE.toFixed(2)}</strong></p><div class="mse-bar"><i style="width:${100*a.conditionalMSE/a.constantMSE}%"></i></div></div>`+m(T`0.21=0.20+0.01`,true)+m(T`E[X-m(Y)\mid Y]=0`,true),'0.20由上表末列相加；0.21由四格对固定预测0.7计算；差值0.01=E[(m(Y)−0.7)²]。两条误差条使用同一比例尺。最优性证明见教材印刷124—125 / PDF134—135，完整推导可在本节答案页直接查阅。');
 return conditional+average+mse;
}
module.exports={supplementVisuals,jointRows,predictionModel,normalPdf,lognormalPdf,lognormalMoment};
