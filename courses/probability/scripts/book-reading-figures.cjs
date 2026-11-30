'use strict';

const {esc,math}=require('./rich-text.cjs');
const tex=String.raw;
const colors={ink:'#245e54',line:'#92a698',pale:'#c5dcd0',gold:'#eed7b5',warm:'#9b4e2e',paper:'#fffdf6'};
const stroke=(x1,y1,x2,y2,color=colors.line,width=1.3,dash='')=>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const label=(x,y,value,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${esc(value)}</text>`;
const dot=(x,y,filled=true,color=colors.ink)=>`<circle cx="${x}" cy="${y}" r="3.8" fill="${filled?color:colors.paper}" stroke="${color}" stroke-width="2"/>`;
const path=(d,color=colors.ink,fill='none',width=2.4)=>`<path d="${d}" stroke="${color}" fill="${fill}" stroke-width="${width}" stroke-linejoin="round"/>`;
const polygon=(points,fill)=>path('M'+points.map(p=>p.join(' ')).join('L')+'Z',colors.ink,fill,1.2);
const svg=(description,height,shape)=>`<svg class="book-plot" viewBox="0 0 300 ${height}" role="img" aria-label="${esc(description)}">${shape}</svg>`;
const chart=(heading,shape,caption)=>`<figure class="question-chart"><figcaption><strong>${heading}</strong></figcaption>${shape}<p>${caption}</p></figure>`;
const panel=(id,name,content)=>({id,name,content});
function comparison(title,panels) {
  return `<div data-plot-comparison><div class="plot-choices" hidden role="group" aria-label="${esc(title)}">${panels.map((p,i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="plot-${p.id}" data-plot-choice="${p.id}">${p.name}</button>`).join('')}</div>${panels.map(p=>`<div id="plot-${p.id}" data-plot-panel="${p.id}">${p.content}</div>`).join('')}</div>`;
}
function axes(originX,originY,endX,topY,xLabel,yLabel){
  return stroke(originX,originY,endX,originY,colors.ink)+stroke(originX,originY,originX,topY,colors.ink)+label(endX,originY+19,xLabel,'end')+label(originX,topY-7,yLabel);
}
function venn(){
  const render=(key,split)=>{
    const a=split?colors.pale:'#b4ccc0',mid=split?'#e3bf85':a;
    const circles=`<defs><clipPath id="intersection-${key}"><circle cx="115" cy="81" r="54"/></clipPath></defs><circle cx="115" cy="81" r="54" fill="${a}"/><circle cx="179" cy="81" r="54" fill="${colors.gold}"/><circle cx="179" cy="81" r="54" fill="${mid}" clip-path="url(#intersection-${key})"/><circle cx="115" cy="81" r="54" fill="none" stroke="${colors.ink}" stroke-width="1.8"/><circle cx="179" cy="81" r="54" fill="none" stroke="${colors.warm}" stroke-width="1.8"/>`;
    const names=split?label(96,86,'A−B')+label(147,86,'A∩B')+label(197,86,'B−A'):label(107,86,'A')+label(194,86,'B−A');
    return svg(split?'A、B 两圈的并分成仅在 A、在交集和仅在 B 的三区':'A 整圈和只属于 B 的月牙共同覆盖并集',152,circles+names);
  };
  return comparison('选择并事件的分解',[
    panel('two','两块',chart('保留整个 A，再补上 B−A',render('two',false),'公共部分随 A 计入。两块的并覆盖所有至少属于一个事件的点。')),
    panel('three','三块',chart('沿两条边界分成三块',render('three',true),'从左到右是仅在 A、同时在 A 与 B、仅在 B。三个区域两两互斥。'))
  ]);
}
function port(){
  const X=x=>43+8*x,Y=y=>225-8*y,pt=(x,y)=>[X(x),Y(y)];
  const corners=[[0,0],[2,0],[24,22],[24,24],[23,24],[0,1]].map(([x,y])=>pt(x,y));
  let shape=polygon([[0,0],[24,0],[24,24],[0,24]].map(([x,y])=>pt(x,y)),colors.paper)+polygon(corners,colors.pale);
  shape+=stroke(X(0),Y(0),X(24),Y(24),colors.line,1,'3 3')+axes(43,225,253,24,'','乙到港 y（时）')+label(244,261,'甲到港 x（时）','end');
  shape+=label(35,242,'0')+label(X(24),242,'24')+label(32,Y(24)+4,'24','end')+label(88,88,'甲先到')+label(192,186,'乙先到');
  return chart('哪两艘船会同时占用泊位？',svg('24小时正方形内，y=x−2 与 y=x+1 之间的等待带',266,shape),'甲占 1 小时，乙占 2 小时。着色带满足 '+math(tex`x-2<y<x+1`)+'。两侧空白三角形的直角边分别为 22、23 小时。');
}
function independentAreas(){
  const shape=`<rect x="73" y="19" width="150" height="150" fill="${colors.paper}" stroke="${colors.ink}"/><rect x="73" y="19" width="60" height="150" fill="${colors.pale}"/><rect x="73" y="94" width="150" height="75" fill="${colors.gold}"/><rect x="73" y="94" width="60" height="75" fill="#b2a97f"/>`+stroke(133,19,133,169,colors.ink)+stroke(73,94,223,94,colors.warm)+label(103,61,'A')+label(171,138,'B')+label(103,137,'A∩B')+label(102,187,'0.4')+label(235,136,'0.5','start');
  return chart('同样的比例，在 B 内还成立吗？',svg('单位正方形内，A为左侧0.4宽的竖带，B为底部0.5高的横带',198,shape),'均匀投点。图中 0.4、0.5 是示意取值。交区面积为 0.2，恰为两带面积之积。');
}
function cdfPair(){
  function draw(half){
    const x=67,y=162,end=213,scale=118,h=half?0.5:1;
    const curve=path(`M19 ${y}H${x} Q${(x+end)/2} ${y} ${end} ${y-h*scale}`)+path(`M${end} ${y-scale}H282`);
    let shape=axes(x,y,284,29,'x','F(x)')+stroke(x,y-scale,282,y-scale,colors.line,1,'3 4')+label(x-10,y+16,'0')+label(end,y+16,'1')+label(x-8,y-scale+3,'1','end')+curve;
    if(half)shape+=dot(end,y-scale/2,false)+dot(end,y-scale)+label(x-8,y-scale/2+4,'½','end')+stroke(x,y-scale/2,end-6,y-scale/2,colors.line,1,'3 4');
    return svg(half?'从0到1前为半倍平方曲线，1处开点为二分之一，闭点为1':'0到1为平方曲线，与两端水平线连续衔接',194,shape);
  }
  return comparison('切换两种分布函数',[
    panel('cdf-continuous','第（1）问',chart('抛物线接到 1',draw(false),'在 '+math(tex`0<x<1`)+' 上密度为 '+math('2x')+'。两端的接点均连续。')),
    panel('cdf-jump','第（2）问',chart('在 1 处跳了多少？',draw(true),'空心点是左极限，实心点是函数值。两点间的高度差 ½ 就是 '+math('P(X=1)')+'。'))
  ]);
}
function portfolio(){
  const shape=axes(43,168,281,23,'标准差 s','期望')+stroke(43,99,197,52,colors.ink,3)+stroke(197,52,260,33,colors.ink,2,'5 4')+stroke(43,99,246,161,colors.warm,2,'5 4')+dot(43,99)+dot(120,75.5)+dot(197,52)+label(46,88,'无风险','start')+label(117,65,'各半')+label(197,40,'风险资产')+stroke(197,56,197,168,colors.line,1,'3 4')+label(197,186,'σ')+label(34,103,'γ₀','end');
  return chart('提高风险资产的权重，组合在哪里？',svg('以标准差为横轴，均值为纵轴，无风险、等权与风险资产三点共线，虚线展示允许借款或卖空后的延伸',204,shape),'图按 '+math(tex`\mu>\gamma_0`)+' 示意。实线是两种资产均无负权重时的组合。允许借款时向右上延伸，允许卖空风险资产时出现向右下的射线。');
}
function parabola(){
  const shape=polygon([[46,145],[242,145],[242,47],[46,47]],colors.paper)+path('M46 145 Q95 145 144 47 H242 V145 Z',colors.ink,colors.pale,1.8)+stroke(144,48,144,145,colors.warm,1.5,'4 3')+axes(46,145,264,33,'x','y')+label(39,161,'0')+label(144,161,'1')+label(242,161,'2')+label(36,52,'1','end')+label(92,86,'y = x²')+label(195,97,'整条截线');
  return chart('在矩形内取出抛物线以下的面积',svg('横轴0到2，纵轴0到1；x=1以前取抛物线以下，之后取满高度',184,shape),'在 '+math(tex`0\le x\le1`)+' 竖切高度为 '+math('x^2')+'，过 1 后取满高度 1。着色面积 4/3，矩形面积 2。');
}
function pentagon(){
  const X=x=>66+59*x,Y=y=>215-59*y,pt=(x,y)=>[X(x),Y(y)];
  const base=polygon([[0,0],[1,0],[2,1],[2,3],[0,1]].map(([x,y])=>pt(x,y)),colors.pale)+axes(X(0),Y(0),226,27,'x','y')+label(X(0)-8,Y(0)+16,'0')+[1,2].map(x=>label(X(x),Y(0)+18,String(x))).join('')+[1,2,3].map(y=>label(X(0)-9,Y(y)+4,String(y),'end')).join('');
  const cut=(x,y,u,v)=>stroke(X(x),Y(y),X(u),Y(v),colors.warm,3)+dot(X(x),Y(y),true,colors.warm)+dot(X(u),Y(v),true,colors.warm);
  return comparison('固定哪个变量',[
    panel('fixed-x','固定 x · 竖切',chart('同一个 x 允许哪些 y？',svg('五边形内在x等于0.5与1.5处的两条竖截线',248,base+cut(.5,0,.5,1.5)+cut(1.5,.5,1.5,2.5)),'示意取 x=0.5、1.5。上界为 x+1，下界为 max(0, x−1)。以 x=1 为界，截线长度从 x+1 变为 2。')),
    panel('fixed-y','固定 y · 横切',chart('同一个 y 允许哪些 x？',svg('同一五边形在y等于0.5与2处的两条横截线',248,base+cut(0,.5,1.5,.5)+cut(1,2,2,2)),'示意取 y=0.5、2。左端为 max(0, y−1)，右端为 min(2, y+1)。截线长度在 y=1 处分段，条件密度等于正长度的倒数。'))
  ]);
}
function boxPairs() {
  const first=[3,2,2], second=[2,3,4], names=['蓝','绿','白'];
  function table(conditioned) {
    const rows=first.map((count,i)=>{
      const cells=second.map((other,j)=>{
        const belongs=i===0||j===0, wanted=(i===0&&j===2)||(i===2&&j===0);
        const className=conditioned ? (wanted?'pair-match':belongs?'pair-given':'pair-outside') : '';
        return '<td class="'+className+'">'+(conditioned&&!belongs?'<s>':'')+count*other+(conditioned&&!belongs?'</s>':'')+(conditioned&&wanted?' ✦':'')+'</td>';
      }).join('');
      return '<tr><th scope="row">'+names[i]+'（'+count+'）</th>'+cells+'</tr>';
    }).join('');
    return '<div class="responsive-table"><table class="teaching-table"><caption>每格是两只具体球的配对数</caption><thead><tr><th scope="col">盒一 ∖ 盒二</th>'+second.map((n,i)=>'<th scope="col">'+names[i]+'（'+n+'）</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
  }
  return comparison('改变抽球条件',[
    panel('all-pairs','全部球对',chart('从两盒各取一个球，有多少种配对？',table(false),'按题中两盒各色球数相乘。第一盒共 7 只，第二盒共 9 只，九格一共 63 对。')),
    panel('blue-given','已知至少一蓝',chart('至少有一只蓝球时，分母缩到哪几格？',table(true),'留下蓝色行与蓝色列，共 35 对。划去的四格不满足条件。两格 ✦ 含一蓝一白，共 12＋4＝16 对，条件概率为 '+math(tex`\frac{16}{35}`)+'。'))
  ]);
}

function failureThreshold() {
  function rate(n, required) {
    // Start with all components surviving, then include one more failure at a time.
    let mass=0.9**n, sum=mass;
    for(let failures=1;failures<=n-required;failures++){
      mass*=(n-failures+1)/failures/9;
      sum+=mass;
    }
    return sum;
  }
  function view(strict) {
    const first=strict?26:20;
    const X=n=>44+(n-15)*13, Y=p=>162-(p-.78)*570;
    const bound=n=>strict?Math.floor(4*n/5)+1:Math.ceil(4*n/5);
    const marks=[];
    for(let n=15;n<=32;n++){
      const p=rate(n,bound(n));
      marks.push(dot(X(n),Y(p),true,n===first?colors.warm:colors.ink));
    }
    const limit=stroke(X(15),Y(.95),X(32),Y(.95),colors.warm,1,'4 3')+label(39,Y(.95)+3,'0.95','end');
    const ticks=[15,20,25,30].map(n=>label(X(n),181,String(n))).join('');
    const body=axes(44,162,282,23,'','可靠率')+label(270,199,'元件数 n','end')+label(39,Y(.8)+3,'0.80','end')+limit+ticks+marks.join('')+label(X(first)+1,Y(rate(first,bound(first)))-10,'首次 '+first);
    const description=strict?'烧坏数严格小于元件数的五分之一时，首次达到0.95是在26个':'允许恰好烧坏五分之一时，首次达到0.95是在20个';
    const caption='独立元件，单个在 100 小时仍工作的概率为 0.9。每个点是一个整数 n 下的精确二项概率。n＝25 时为 '+rate(25,bound(25)).toFixed(4)+'，n＝28 时为 '+rate(28,bound(28)).toFixed(4)+'。';
    return chart('装上更多元件，可靠率每次都上升吗？',svg(description,205,body),caption);
  }
  return comparison('选择报废边界',[
    panel('at-threshold','坏满 20% 即报废',view(true)),
    panel('over-threshold','允许恰好坏 20%',view(false))
  ]);
}
function indicators() {
  const X=x=>43+102*x, Y=y=>160-102*y;
  const area=(points,color)=>polygon(points.map(([x,y])=>[X(x),Y(y)]),color);
  const regions=area([[0,0],[0,1],[1,1]],colors.pale)+area([[0,0],[1,1],[2,1]],colors.gold)+area([[0,0],[2,1],[2,0]],colors.paper);
  const labels=label(X(.29),Y(.75),'(0,0)')+label(X(1.05),Y(.82),'(1,0)')+label(X(1.50),Y(.31),'(1,1)');
  const drawing=axes(X(0),Y(0),267,40,'x','y')+label(34,181,'0')+label(X(1),181,'1')+label(X(2),181,'2')+label(32,Y(1)+4,'1');
  const matrix='<div class="responsive-table"><table class="teaching-table"><caption>联合概率 P(U = u, V = v)</caption><thead><tr><th scope="col">U ∖ V</th><th scope="col">0</th><th scope="col">1</th></tr></thead><tbody><tr><th scope="row">0</th><td>1/4</td><td>0</td></tr><tr><th scope="row">1</th><td>1/4</td><td>1/2</td></tr></tbody></table></div>';
  return comparison('对应区域与联合概率',[
    panel('indicator-regions','看区域',chart('两个指示变量能取哪几对值？',svg('宽2高1的矩形，两条从原点出发的直线y=x与y=x/2分出三个有面积的区域，标签为(U,V)',194,regions+labels+drawing),'区域标签为 (U,V)。斜率较大的线是 y=x，另一条是 y=x/2。在此均匀模型中，两条边界线的概率都为零。')),
    panel('indicator-table','看联合表',chart('为什么右上角的概率是零？',matrix,'三个区域的面积为 1/2、1/2 和 1，分别除以总面积 2。若 V＝1，则 x＞2y；因 y≥0，必有 x＞y，即 U＝1。'))
  ]);
}

function trapezoid(){
  const X=x=>45+66*x,Y=y=>146-66*y;
  const base=polygon([[0,0],[3,0],[2,1],[1,1]].map(([x,y])=>[X(x),Y(y)]),colors.pale)+axes(45,146,274,56,'x','y')+label(35,163,'0')+[1,2,3].map(n=>label(X(n),163,String(n))).join('')+label(36,Y(1)+3,'1','end');
  const line=(x,y,u,v)=>stroke(X(x),Y(y),X(u),Y(v),colors.warm,3);
  return comparison('选择梯形的截线方向',[
    panel('trapezoid-x','竖切',chart('边缘密度为什么分三段？',svg('梯形内的三条竖直截线',187,base+line(.5,0,.5,.5)+line(1.5,0,1.5,1)+line(2.5,0,2.5,.5)),'从左到右，截线高度依次为 x、1、3−x，分界点为 x=1、2。')),
    panel('trapezoid-y','横切',chart('固定 y 后可取哪些 x？',svg('梯形内的两条水平截线',187,base+line(.25,.25,2.75,.25)+line(.75,.75,2.25,.75)),'在高度 y，左端是 y，右端是 3−y，水平截线长度为 3−2y。'))
  ]);
}
function rectangleMinimum(){
  const X=x=>71+72*x,Y=y=>192-72*y;
  const rectangle=[[0,0],[1,0],[1,2],[0,2]];
  const fill=(points,color)=>polygon(points.map(([x,y])=>[X(x),Y(y)]),color);
  const axis=axes(71,192,191,33,'x','y')+label(61,210,'0')+label(X(1),210,'1')+label(58,Y(2)+4,'2');
  return comparison('选择章末题的小问',[
    panel('below-line','第（1）问',chart('哪些点满足 y ≤ 3x？',svg('在一乘二矩形中，直线y=3x与上边相交于x=2/3',224,fill(rectangle,colors.paper)+fill([[0,0],[1,0],[1,2],[2/3,2]],colors.pale)+axis+label(183,90,'y = 3x')),'直线从原点到上边的交点 (2/3, 2)。着色面积占整个矩形的 2/3。')),
    panel('above-both','第（2）问',chart('最小值超过 t 时还剩哪一块？',svg('t为0.5示意，着色是横坐标和纵坐标均大于阈值的右上矩形',224,fill(rectangle,colors.paper)+fill([[.5,.5],[1,.5],[1,2],[.5,2]],colors.pale)+axis+label(X(.5),210,'t')+label(57,Y(.5)+4,'t')),'图取 t=0.5 示意。对 0≤t≤1，剩余矩形边长为 1−t 和 2−t，总面积为 2，由此可得最小值的生存概率。'))
  ]);
}
const originals={
  'exercise-1-1-8':venn,'exercise-1-3-13':port,'exercise-1-5-1':independentAreas,
  'exercise-2-1-11':cdfPair,'exercise-2-2-6':portfolio,'exercise-3-1-6':parabola,
  'exercise-3-2-10':pentagon,'chapter-3-10':indicators,'chapter-3-7':trapezoid,'chapter-3-14':rectangleMinimum,'homework-12':boxPairs,'example-3-32':failureThreshold
};
module.exports={originals};
