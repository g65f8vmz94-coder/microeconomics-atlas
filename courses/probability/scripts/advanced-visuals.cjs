'use strict';
const {math:m,esc}=require('./rich-text.cjs');
const T=String.raw;
const {supplementVisuals}=require('./supplement-visuals.cjs');
const table=(heads,rows,caption)=>`<div class="responsive-table"><table class="teaching-table"><caption>${caption}</caption><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<${i?'td':'th'}>${c}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const svg=(label,body)=>`<svg class="concept-svg" viewBox="0 0 340 255" role="img" aria-label="${esc(label)}">${body}</svg>`;
const text=(x,y,t,extra='')=>`<text x="${x}" y="${y}" ${extra}>${esc(t)}</text>`;
const line=(x,y,X,Y,extra='')=>`<path d="M${x},${y} L${X},${Y}" fill="none" stroke="currentColor" ${extra}/>`;
const axes=()=>line(40,210,320,210)+line(40,210,40,20);
const curve=(f,x0,x1,ymax,color='#32635d')=>`<path d="${Array.from({length:121},(_,i)=>{const x=x0+(x1-x0)*i/120;return `${i?'L':'M'}${40+270*i/120},${210-175*f(x)/ymax}`;}).join(' ')}" fill="none" stroke="${color}" stroke-width="3"/>`;
const plot=(label,f,x0,x1,ymax,labels=[],extra='')=>svg(label,axes()+curve(f,x0,x1,ymax)+labels.map(([x,y,t])=>text(x,y,t)).join('')+extra);
const panel=(u,i,title,body,caption)=>`<section data-visual-step="${esc(u.steps[i].id)}"><h3>${title}</h3>${body}<p class="figure-caption">${caption}</p></section>`;
const chain=(rows)=>`<div class="reason-strip">${rows.map(([label,formula])=>`<p><strong>${label}</strong></p>${m(formula,true)}`).join('')}</div>`;
function joint(highlight=false){return table(['X₁ \\ X₂','0','1','2','行和'],[[0,'1/56',highlight?'<mark>10/56</mark>':'10/56','10/56','3/8'],[1,'5/56',highlight?'<mark>20/56</mark>':'20/56','10/56','5/8'],['列和','3/28','15/28','5/14','1']],'教材练习3.1题4 · 5白3红，先取1球再不放回取2球；X₁、X₂均为白球数');}
function triangle(slice=false){return svg('单位正方形中0≤y≤x≤1的三角形，密度为2',axes()+`<path d="M40 210L300 210L300 40Z" fill="#32635d" fill-opacity=".18" stroke="#32635d"/>`+(slice?line(105,167.5,300,167.5,'stroke-width="5"')+text(142,155,'固定 y = 1/4'):text(155,180,'f(x,y) = 2'))+text(300,230,'1')+text(22,45,'1')+text(316,205,'x')+text(25,22,'y'));}
function binomial(n,p,k){let v=(1-p)**n;for(let j=1;j<=k;j++)v*=((n-j+1)/j)*p/(1-p);return v;}
function poisson(l,k){let v=Math.exp(-l);for(let j=1;j<=k;j++)v*=l/j;return v;}
function advancedVisuals(u){
 const expected={'2.1':'step-rv-mapping','2.2':'step-expectation-definition','2.3':'step-bernoulli-to-binomial','2.4':'step-uniform-geometry','2.5':'step-discrete-mapping-merge','3.1':'step-joint-mapping-space','3.2':'step-discrete-conditional-renorm','3.3':'step-convolution-sum','3.4':'step-covariance-synergy','3.5':'step-convergence-in-probability'};
 if(u.steps.length!==(['2.5','3.4'].includes(u.sectionId)?7:4)||u.steps[0]?.id!==expected[u.sectionId])throw Error('Unknown visual '+u.sectionId);

 const p=(i,title,body,caption)=>panel(u,i,title,body,caption);let r='';
 if(u.sectionId==='2.1'){
  r+=p(0,'一枚硬币，两种金额',table(['硬币结果','概率','甲的金额 X','乙的金额 Y'],[['反面','1/2','20元','30元'],['正面','1/2','40元','10元']],'教材练习2.1题4 · 初始30元与20元，输赢10元'),'随机变量改变记录方式；两个结果的概率仍各为1/2。');
  const cdf=svg('甲的金额分布函数在20和40处各跳跃二分之一；左端实心右端空心',axes()+`<path d="M40 210H125M125 120H235M235 30H315" stroke="#32635d" stroke-width="3" fill="none"/>`+[[125,210],[235,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#f4f1e9" stroke="#32635d" stroke-width="2"/>`).join('')+[[125,120],[235,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#32635d"/>`).join('')+text(125,235,'20')+text(235,235,'40')+text(8,124,'1/2')+text(20,34,'1')+text(55,49,'F(x)')+text(317,235,'x'));
  r+=p(1,'从左向右，累计已包含的概率',cdf,'每个跳跃为1/2；台阶区间左闭右开，实心点表示当前函数值。');
  r+=p(2,'在跳跃点，取右侧的值',cdf+m(T`P(X=20)=F(20)-F(20-0)=1/2`,true),'横轴仍是同一笔赌资；从左极限到当前值的差，就是该点概率。');
  r+=p(3,'连续情形：概率看面积',svg('U(0,1)密度为1，区间四分之一到四分之三的面积为二分之一',axes()+`<rect x="50" y="50" width="250" height="160" fill="#32635d" fill-opacity=".08"/><rect x="112.5" y="50" width="125" height="160" fill="#32635d" fill-opacity=".3"/>`+line(50,50,300,50,'stroke-width="3"')+text(12,55,'1')+text(50,234,'0')+text(105,234,'1/4')+text(230,234,'3/4')+text(300,234,'1')+text(140,130,'面积 1/2')),'演示取U(0,1)：阴影面积=(3/4−1/4)×1=1/2；单点宽度为零。');
 }else if(u.sectionId==='2.2'){
  r+=p(0,'利润按概率加权',table(['结果','概率','净收益/元'],[['生存','0.998936','350'],['死亡','0.001064','−249650']],'教材练习2.2题3')+m(T`E(X)=350-250000(0.001064)=84`,true),'死亡率是教材题设，不是当前人群死亡率估计。84元是期望，不是单张保单保证收益。');
  r+=p(1,'先平方，再加权',chain([['由同一张分布表',T`E(X^2)=350^2(0.998936)+249650^2(0.001064)`],['计算结果',T`E(X^2)=66436300\ne84^2=7056`]]),'二阶矩单位为元²；无需重新求X²的分布。');
  r+=p(2,'波动远大于平均利润',table(['指标','计算结果'],[['期望','84元'],['方差','66,429,244元²'],['标准差','约8,150.41元']],'由本题分布计算')+m(T`D(X)=66436300-84^2`,true),'标准差与收益同单位；方差必须由二阶矩减去均值的平方。');
  r+=p(3,'边界给出上限，不给出精确概率',table(['偏离阈值','切比雪夫上界'],[['2σ','1/4'],['3σ','1/9'],['5σ','1/25']],'任意有限非零方差的随机变量')+m(T`P(|X-E(X)|\ge k\sigma)\le 1/k^2`,true),'数字来自1/k²；不要求正态，但不能把上界当作实际尾概率。');
 }else if(u.sectionId==='2.3'){
  r+=p(0,'成功位置不同，路径概率相同',table(['记录对象','模型','必须保留'],[['固定n次的成功数','二项','独立、同一成功率p'],['第一次成功的序号','几何','独立、同一p，序号从1起'],['不放回抽样的目标数','超几何','有限总体，等可能抽样']],'依据教材§2.3整理')+m(T`\binom nk\times p^k(1-p)^{n-k}`,true),'组合数统计成功位置；不是在不同模型之间随意换公式。');
  r+=p(1,'同样的均值，不同的方差',table(['模型','均值','方差'],[['二项','2.5','2.375'],['超几何','2.5',(2.375*9950/9999).toFixed(6)]] ,'迁移题：N=10000，M=500，n=50')+m(T`\frac{N-n}{N-1}=\frac{9950}{9999}`,true),'差异来自不放回；抽样比只是近似线索，精度仍要结合目标概率。');
  r+=p(2,'等过多久，尾概率怎样更新？',chain([['前m次失败',T`P(X>m)=(1-p)^m`],['前m+n次失败',T`P(X>m+n)=(1-p)^{m+n}`],['在前者内部重新归一化',T`P(X>m+n\mid X>m)=(1-p)^n`]]),'这里“超过n次”不等于“恰好第n次成功”；要求0<p<1。');
  r+=p(3,'固定平均次数3，比较同一个k',table(['k','B(10,0.3)','B(100,0.03)','泊松(3)'],Array.from({length:7},(_,k)=>[k,binomial(10,.3,k).toFixed(4),binomial(100,.03,k).toFixed(4),poisson(3,k).toFixed(4)]),'演示参数np=3；各列逐项按概率公式计算'),'有限n时并不完全相等。表中只显示k=0至6；未显示的尾部概率仍然存在。');
 }else if(u.sectionId==='2.4'){
  r+=p(0,'高度由总面积确定',svg('均匀分布区间长度乘密度高度等于1',axes()+`<rect x="70" y="65" width="215" height="145" fill="#32635d" fill-opacity=".2" stroke="#32635d"/>`+text(70,234,'a')+text(285,234,'b')+text(106,130,'总面积 = 1')+text(70,45,'高度 1/(b−a)')),'图为区间结构示意；实际概率由区间长度的比例计算。');
  r+=p(1,'指数尾概率沿同一时间轴衰减',plot('参数1的指数分布生存函数e的负t次方',x=>Math.exp(-x),0,4,1,[[43,235,'0'],[105,235,'1'],[175,235,'2'],[300,235,'4'],[12,40,'1'],[146,78,'P(X>t)']])+m(T`\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}`,true),'图取λ=1作演示。无记忆性针对单个指数寿命；系统寿命一般不具有此性质。');
  r+=p(2,'均值相同，标准差改变宽度',svg('均值0，标准差1与2的两条正态密度曲线',axes()+curve(x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),-5,5,.42)+curve(x=>Math.exp(-x*x/8)/(2*Math.sqrt(2*Math.PI)),-5,5,.42,'#a37c45')+text(165,233,'μ=0')+text(46,32,'σ=1（绿）')+text(210,32,'σ=2（金）')),'演示参数：绿色N(0,1)，金色N(0,4)；两条曲线的总面积均为1，峰高不是概率。');
  r+=p(3,'电压与标准分数逐点对应',table(['原电压/V','标准化z'],[['200','(200−220)/25 = −0.8'],['220','0'],['240','(240−220)/25 = 0.8']],'教材练习2.4题8 · X~N(220,25²)')+m(T`P(200<X\le240)=\Phi(0.8)-\Phi(-0.8)`,true),'四位表为0.5762；高精度值约0.57628920。标准化后，同一事件的概率保持不变。');
 }else if(u.sectionId==='2.5'){
  r+=p(0,'多个原值可落到同一个新值',table(['X','P(X)','Y=X²'],[['−1','1/4','1'],['0','1/2','0'],['1','1/4','1']],'演示用自拟分布')+m(T`P(Y=1)=P(X=-1)+P(X=1)=1/2`,true),'同值合并的是概率，不是把原来的取值相加。');
  const branches=svg('平方变换正负两个原像汇入同一个y',line(55,80,170,170,'stroke-width="2"')+line(285,80,170,170,'stroke-width="2"')+`<circle cx="55" cy="80" r="7" fill="#32635d"/><circle cx="285" cy="80" r="7" fill="#32635d"/><circle cx="170" cy="170" r="9" fill="#a37c45"/>`+text(23,52,'x = −√y')+text(248,52,'x = √y')+text(148,205,'Y = y')+text(100,237,'y>0，两侧都需计入'));
  r+=p(1,'先找原像区间，再求概率',branches+m(T`\{X^2\le y\}=\{-\sqrt y\le X\le\sqrt y\}`,true),'本图假设y>0；y<0时概率为0。CDF法首先处理事件与取值范围。');
  r+=p(2,'长度被放大，密度相应降低',table(['X轴','Y=2X轴'],[['区间长度 dx','区间长度 2dx'],['密度 fX(x)','密度 fX(x)/2'],['概率 fX(x)dx','同一概率']],'演示变换Y=2X')+m(T`f_Y(y)=\tfrac12 f_X(y/2)`,true),'因子1/2来自反函数导数；递减变换同样需要导数绝对值保证密度非负。');
  r+=p(3,'平方变换的两支一起贡献',branches+m(T`f_Y(y)=\frac{f_X(\sqrt y)+f_X(-\sqrt y)}{2\sqrt y}`,true),'连续X、y>0时使用；如果一侧不在X的支持范围，该侧密度为0。');
 }else if(u.sectionId==='3.1'){
  r+=p(0,'减去两条边，再补回重叠',svg('联合CDF四点差分，从大左下区域扣除两条区域后补回交叠',axes()+`<rect x="40" y="40" width="260" height="170" fill="#32635d" fill-opacity=".14"/><rect x="40" y="40" width="85" height="170" fill="#a37c45" fill-opacity=".24"/><rect x="40" y="150" width="260" height="60" fill="#a37c45" fill-opacity=".24"/><rect x="125" y="40" width="175" height="110" fill="#32635d" fill-opacity=".25" stroke="#32635d"/>`+text(125,232,'x₁')+text(300,232,'x₂')+text(12,154,'y₁')+text(12,44,'y₂')+text(173,96,'目标矩形'))+m(T`F(x_2,y_2)-F(x_1,y_2)-F(x_2,y_1)+F(x_1,y_1)`,true),'图中左下区域只画有限窗口示意；CDF原区域向负无穷延伸。边界取(x₁,x₂]×(y₁,y₂]。');
  r+=p(1,'把另一变量的所有取值加起来',joint(),'每格为联合概率；行和与列和分别给出两个边缘分布，所有格子合计为1。');
  r+=p(2,'连续联合概率是密度的区域积分',triangle()+m(T`\iint_D2\,dx\,dy=2\times\tfrac12=1`,true),'自拟演示：D为0≤y≤x≤1的三角形。密度2大于1并不矛盾，概率由面积积分给出。');
  r+=p(3,'固定x，沿允许的y范围累加',triangle()+m(T`f_X(x)=\int_0^x2\,dy=2x\quad(0<x<1)`,true),'同一三角形：给定x时纵向长度为x。区间外边缘密度为0；另一个边缘为2(1−y)。');
 }else if(u.sectionId==='3.2'){
  r+=p(0,'保留这一列，再除以列和',joint(true)+m(T`\frac{10/56}{30/56}=\frac13,\quad\frac{20/56}{30/56}=\frac23`,true),'已知X₂=1；原联合表保持不变，只有这一列进入新的概率范围。');
  r+=p(1,'固定y后，截面还要归一化',triangle(true)+m(T`f_{X\mid Y}(x\mid1/4)=\frac2{2(1-1/4)}=\frac43`,true),'演示三角形密度2。条件范围为1/4<x<1，长度3/4；(4/3)×(3/4)=1。');
  r+=p(2,'独立要求每格都等于边缘乘积',joint()+m(T`P(X_1=0,X_2=1)=5/28\ne(3/8)(15/28)`,true),'只要找到一格不满足即可否定独立；证明独立则需全部满足。');
  r+=p(3,'缺少的一角，给出一个反证',triangle()+chain([['在三角形中不可能同时发生',T`P(X<1/4,Y>3/4)=0`],['边缘概率的乘积却为正',T`P(X<1/4)P(Y>3/4)=\tfrac1{16}\tfrac1{16}=\tfrac1{256}`]]),'对该三角形分布，几何限制形成矛盾。一般应检查乘积关系，不能把单个矩形当作所有支持集的必要形状。');
 }else if(u.sectionId==='3.3'){
  r+=p(0,'和不超过z，对应斜线下方',svg('非负X与Y，和不超过z的积分区域为三角形',axes()+`<path d="M40 210L285 210L40 45Z" fill="#32635d" fill-opacity=".2" stroke="#32635d"/>`+text(278,233,'z')+text(20,49,'z')+text(115,134,'x + y ≤ z')+text(302,201,'x')+text(25,20,'y'))+m(T`f_{X_1+X_2}(z)=\int_0^z\lambda^2e^{-\lambda z}dx=\lambda^2ze^{-\lambda z}`,true),'教材练习3.3题4：两个相互独立、同参数λ>0的指数变量；这里z>0。');
  r+=p(1,'最大值与最小值，先改写事件',table(['事件','各分量必须满足','独立时'],[['最大值≤z','每一个≤z','∏Fᵢ(z)'],['最小值>z','每一个>z','∏[1−Fᵢ(z)]']],'独立性是把交集概率写成乘积的前提')+m(T`F_{\min}(z)=1-\prod_i[1-F_i(z)]`,true),'最小值先算“全部超过”的补集；串联系统寿命取最小值，并联系统取最大值。');
  r+=p(2,'函数期望：逐格乘，再求和',joint()+m(T`E(X_1X_2)=1\cdot1\cdot\tfrac{20}{56}+1\cdot2\cdot\tfrac{10}{56}=5/7`,true),'同一抽球表，第一行或X₂=0时乘积为0；无需先求乘积变量的完整分布。');
  r+=p(3,'独立性影响乘积，不阻止线性求和',table(['运算','条件','结果'],[['有限和的期望','各期望有限','E(ΣIₖ)=ΣE(Iₖ)'],['乘积的期望','独立且各期望有限','E(XY)=E(X)E(Y)']],'教材§3.3；迁移题来自练习3.3题11的改编')+m(T`E(\text{次品数})=20\times\frac{40}{100}=8`,true),'不放回的20个指示变量并不独立；每个位置的边缘概率仍由对称性得到0.4。');
 }else if(u.sectionId==='3.4'){
  r+=p(0,'先减均值，再看乘积符号',svg('以均值为中心的四象限，同号正贡献，异号负贡献',line(30,128,315,128)+line(170,230,170,25)+text(210,75,'同号：+')+text(66,75,'异号：−')+text(66,185,'同号：+')+text(210,185,'异号：−')+text(182,245,'X−E(X)')+text(28,22,'Y−E(Y)'))+m(T`\operatorname{Cov}(X,Y)=E[(X-EX)(Y-EY)]`,true),'协方差是偏差乘积的概率加权平均；不能只按散点的数量判断正负。');
  r+=p(1,'除去尺度后，再检验边界',chain([['标准化：方差均有限且为正',T`Z_X=(X-EX)/\sigma_X,\quad Z_Y=(Y-EY)/\sigma_Y`],['平方的期望非负',T`E[(tZ_X-Z_Y)^2]=t^2-2\rho t+1\ge0`],['判别式不大于0',T`4\rho^2-4\le0\implies|\rho|\le1`]]),'t取任意实数；零方差时分母为零，相关系数不定义。');
  r+=p(2,'左右对称相抵，依赖关系仍在',plot('X均匀分布于负1到1，Y等于X平方的抛物线',x=>x*x,-1,1,1,[[40,235,'−1'],[173,235,'0'],[302,235,'1'],[18,38,'1']])+m(T`E(X)=E(X^3)=0\implies\operatorname{Cov}(X,X^2)=0`,true),'联合分布集中在这条曲线上，没有通常的二维联合密度。协方差为0仍不能推出独立。');
  r+=p(3,'负协方差降低组合方差',plot('自拟变式组合方差37x平方减30x加9，最小点15/37',x=>37*x*x-30*x+9,0,1,17,[[40,235,'0'],[293,235,'1'],[80,33,'方差'],[185,245,'A的权重 x']],`<circle cx="${40+270*15/37}" cy="${210-175*(108/37)/17}" r="5" fill="#a37c45"/>`)+m(T`x^*=15/37,\quad D_{\min}=108/37`,true),'迁移题自拟变式：方差16、9，协方差−6，权重0≤x≤1。教材原题协方差为+6，答案不同。');
 }else if(u.sectionId==='3.5'){
  r+=p(0,'缩小的是超出误差带的概率',table(['对象','定理要求的极限'],[['误差带 ε','先固定任意ε>0'],['样本量 n','再令n趋于无穷'],['超出误差带','P(|Yₙ−c|≥ε)→0']],'依概率收敛的定义'),'不要求每一条样本路径都单调靠近c；有限n也不能说偏差绝不发生。');
  r+=p(1,'均值方差按1/n缩小',table(['n','均值的方差','偏离0.2的概率上界'],[[25,'1/25','1'],[100,'1/100','1/4'],[400,'1/400','1/16']],'演示：独立同分布、单次方差σ²=1，ε=0.2')+m(T`P(|\bar X_n-\mu|\ge0.2)\le\frac1{0.04n}`,true),'这些数是切比雪夫上界，不是模拟频率；有限期望、无限方差的辛钦定理需另作论证。');
  const bars=Array.from({length:41},(_,i)=>{const k=120+i,v=binomial(200,.7,k);return `<rect x="${40+i*6.6}" y="${210-v*2700}" width="5" height="${v*2700}" fill="#32635d" fill-opacity=".65"/>`;}).join('');
  const normal=Array.from({length:121},(_,i)=>{const k=120+i/3,v=Math.exp(-((k-140)**2)/84)/Math.sqrt(84*Math.PI);return `${i?'L':'M'}${40+i*2.2},${210-v*2700}`;}).join(' ');
  r+=p(2,'离散分布保留，叠加近似曲线',svg('二项分布200次概率0.7的质量柱，与对应正态密度比较',axes()+bars+`<path d="${normal}" fill="none" stroke="#a37c45" stroke-width="2"/>`+text(40,235,'120')+text(167,235,'140')+text(290,235,'160')+text(64,28,'绿：精确质量　金：近似密度')),'取供电题n=200、p=0.7。柱宽按1个计数单位；图仅显示120至160。有限n的离散分布并没有变成连续分布。');
  r+=p(3,'近似定位后，用精确概率检验临界点',table(['容量/台','能耗/单位','精确P(X≤容量)'],[[149,2235,'0.93045472'],[150,2250,'0.94940821'],[151,2265,'0.96405218']],'教材练习3.5题7；X~B(200,0.7)')+m(T`P(X\le m)=\sum_{k=0}^{m}\binom{200}k0.7^k0.3^{200-k}`,true),'150台尚未达到95%；151台满足。因此2265是最小整数容量。正态近似用于定位，精确和用于保证。');
 }
 if(!r)throw Error('Unknown visual '+u.sectionId);return r+supplementVisuals(u);
}
module.exports={advancedVisuals,binomial,poisson};
