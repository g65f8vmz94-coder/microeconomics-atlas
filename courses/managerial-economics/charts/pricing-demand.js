(() => {
  'use strict';

  const charts = window.studyCharts;
  const fmt = (number, places = 2) => {
    const factor = 10 ** places;
    const rounded = Math.round((number + Number.EPSILON * Math.abs(number)) * factor) / factor;
    return rounded.toLocaleString('zh-CN', {maximumFractionDigits: places});
  };
  const money = number => fmt(number);
  const pct = fraction => '<span class="pd-percent">' + fmt(100 * fraction) + '%</span>';
  const math = (name, content) => '<math aria-label="' + name + '" xmlns="http://www.w3.org/1998/Math/MathML">' + content + '</math>';
  const frac = (num, den) => '<mfrac><mrow>' + num + '</mrow><mrow>' + den + '</mrow></mfrac>';
  const mi = text => '<mi>' + text + '</mi>';

  function choice(name, title, entries) {
    return '<label class="pd-choice"><span>' + title + '</span><select name="' + name + '">' +
      entries.map(([id, text]) => '<option value="' + id + '">' + text + '</option>').join('') + '</select></label>';
  }

  function table(caption, headings, rows) {
    return '<table class="pd-table"><caption>' + caption + '</caption><thead><tr>' +
      headings.map(h => '<th scope="col">' + h + '</th>').join('') + '</tr></thead><tbody>' +
      rows.map(([label, ...cells]) => '<tr><th scope="row">' + label + '</th>' +
        cells.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  }
  const legend = '<ul class="pd-legend"><li><i class="pd-demand" aria-hidden="true"></i>需求 D</li>' +
    '<li><i class="pd-mr" aria-hidden="true"></i>边际收益 MR</li><li><i class="pd-mc" aria-hidden="true"></i>边际成本 MC</li></ul>';

  // Clip a line y = a + bx to the data window before transforming to SVG coordinates.
  function segment(xMax, yMin, yMax, a, b) {
    if (!b) return [[0,a],[xMax,a]];
    const limits = [(yMin-a)/b, (yMax-a)/b].sort((x,y)=>x-y);
    const start = Math.max(0,limits[0]), end = Math.min(xMax,limits[1]);
    return end < start ? [] : [[start,a+b*start],[end,a+b*end]];
  }

  function plot({xMax, yMin, yMax, xTicks, yTicks, xText, yText, lines, q, guideY, price, band, caption}) {
    const left=42, right=323, top=26, bottom=178;
    const x = value => left + value * (right-left)/xMax;
    const y = value => bottom - (value-yMin)*(bottom-top)/(yMax-yMin);
    const stroke = (x1,y1,x2,y2,className) => '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="pd-'+className+'"/>';
    const dot = (px, py, key) => '<circle cx="'+x(px)+'" cy="'+y(py)+'" r="4.4" class="pd-dot pd-'+key+'"/>';
    const axes = stroke(left,top,left,bottom,'axis') + stroke(left,y(0),right,y(0),'axis');
    const grid = yTicks.map(value=>stroke(left,y(value),right,y(value),'grid')+
      '<text x="'+(left-5)+'" y="'+(y(value)+4)+'" text-anchor="end">'+fmt(value)+'</text>').join('');
    const ticks = xTicks.map(value=>stroke(x(value),y(0),x(value),y(0)+4,'axis')+
      '<text x="'+x(value)+'" y="'+(bottom+20)+'" text-anchor="middle">'+fmt(value)+'</text>').join('');
    const shaded=band ? '<rect class="pd-band" x="'+x(band[0])+'" y="'+top+'" width="'+(x(band[1])-x(band[0]))+'" height="'+(bottom-top)+'"/>' : '';
    const paths=lines.map(([name,a,b])=>{
      const points=segment(xMax,yMin,yMax,a,b);
      return '<polyline class="pd-line pd-'+name+'" points="'+points.map(([xx,yy])=>x(xx)+','+y(yy)).join(' ')+'"/>';
    }).join('');
    const guides=stroke(x(q),y(0),x(q),y(price ?? guideY),'guide')+
      (price === null ? '' : stroke(left,y(price),x(q),y(price),'guide'))+dot(q,guideY,'mr')+
      (price === null ? '' : dot(q,price,'demand'));
    return '<svg class="pd-chart" role="img" viewBox="0 0 340 224" aria-label="'+caption+'">' +
      '<text class="pd-axis-name" x="4" y="15">'+yText+'</text>'+shaded+grid+axes+ticks+paths+guides+
      '<text class="pd-axis-name" x="'+right+'" y="219" text-anchor="end">'+xText+'</text></svg>';
  }

  const demand = q => 12-.4*q;
  const marginalRevenue = q => 12-.8*q;
  const marginalCost = q => 4+1.2*q;
  const totalCost = q => .6*q*q+4*q+5;
  const totalRevenue = q => q*demand(q);
  const profit = q => totalRevenue(q)-totalCost(q);
  const quantities = {profit:4, revenue:15, floor:5};

  const singleSteps = {
    profit:{
      quantity:'解 12 − 0.8Q = 4 + 1.2Q，得 Q = 4。此时 MR = MC = 8.8。交点左侧增产能多赚，右侧增产会少赚。',
      price:'从 Q = 4 向上读需求曲线，P = 12 − 0.4 × 4 = 10.4。边际收益的读数 8.8 用来找销量。',
      check:'利润函数 π(Q) = −Q² + 8Q − 5 在 Q = 4 取最大值。'
    },
    revenue:{
      quantity:'总收益最大时 MR = 0。由 12 − 0.8Q = 0 得 Q = 15；继续增加销量，边际收益变负。',
      price:'从 Q = 15 向上读需求曲线，P = 12 − 0.4 × 15 = 6。',
      check:'总收益达到 90，成本却达到 200。选定这个销量时，利润为 −110。'
    },
    floor:{
      quantity:'利润至少 10 要求 −Q² + 8Q − 5 ≥ 10，即 (Q − 3)(Q − 5) ≤ 0。可行区间是着色的 [3,5]。区间内 MR > 0，收入在右端 Q = 5 最高。',
      price:'在可行区间右端 Q = 5，从需求曲线读得 P = 12 − 0.4 × 5 = 10。',
      check:'两端利润都为 10。销量 3 和 5 的收益分别为 32.4、50，区间内总收益随销量上升。'
    }
  };

  function singlePrice(host) {
    host.innerHTML='<div class="pd-component"><div class="pd-controls">'+
      choice('singleGoal','选择题目目标',[['profit','利润最大'],['revenue','总收益最大'],['floor','利润至少 10，总收益最大']])+
      choice('singleStep','选择读图步骤',[['quantity','找销量'],['price','回需求读价格'],['check','核算收益和利润']])+
      '</div><div data-plot></div>'+legend+'<div class="pd-result" aria-live="polite" data-output></div>'+
      '<details class="pd-details"><summary>查看完整算式与三问结果</summary><div data-full></div></details></div>';
    const goal = host.querySelector('[name="singleGoal"]'), step=host.querySelector('[name="singleStep"]');
    host.querySelector('[data-full]').innerHTML='<p>题库给出 P = 12 − 0.4Q，TC = 0.6Q² + 4Q + 5。总收益 TR = PQ = 12Q − 0.4Q²，故 MR = 12 − 0.8Q，MC = 1.2Q + 4。销售收入减总成本得 π = −Q² + 8Q − 5。</p>'+
      '<p>利润最大时 MR = MC 得 4；收入最大时 MR = 0 得 15。加上利润下限，须先解 (Q − 3)(Q − 5) ≤ 0，再在 [3,5] 内取总收益最大的 5。</p>'+
      table('代回需求与成本逐项核对',['目标','销量／单价','收入／成本','利润'],
        [['利润最大',4],['收入最大',15],['有利润下限',5]].map(([name,q])=>[name,fmt(q)+' ／ '+fmt(demand(q)),fmt(totalRevenue(q))+' ／ '+fmt(totalCost(q)),fmt(profit(q))]))+
      '<p class="pd-note">题库第 3 问参考解的中间不等式右端印为 10，展开利润约束所得右端为 0。上表按题给原函数复算。</p>';
    function update() {
      const type=goal.value, stage=step.value, q=quantities[type], p=demand(q), mr=marginalRevenue(q);
      host.querySelector('[data-plot]').innerHTML=plot({xMax:20,yMin:-4,yMax:28,xTicks:[0,4,8,12,16,20],yTicks:[-4,0,8,16,24,28],
        xText:'销量 Q（产品单位）',yText:'每单位金额',lines:[['demand',12,-.4],['mr',12,-.8],['mc',4,1.2]],q,guideY:mr,
        price:stage==='quantity'?null:p,band:type==='floor'?[3,5]:null,caption:'统一价格下的需求、边际收益和边际成本；选择的销量为 '+q+'。'});
      const output=host.querySelector('[data-output]');
      let headline='销量 Q = '+q;
      if(stage==='price') headline='Q = '+q+' 时，单价 P = '+fmt(p);
      if(stage==='check') headline='总收益 '+fmt(totalRevenue(q))+' · 利润 '+fmt(profit(q));
      output.innerHTML='<strong>'+headline+'</strong><p>'+singleSteps[type][stage]+'</p>'+(stage==='check'?
        '<p>TR = '+fmt(p)+' × '+q+' = '+fmt(totalRevenue(q))+'。TC = 0.6 × '+q+'² + 4 × '+q+' + 5 = '+fmt(totalCost(q))+'。π = '+fmt(totalRevenue(q))+' − '+fmt(totalCost(q))+' = '+fmt(profit(q))+'。</p>':'');
    }
    goal.addEventListener('change',update);step.addEventListener('change',update);update();
  }

  const segments = {
    A:{name:'头等舱 A',a:4200,b:2},
    B:{name:'经济舱 B',a:2200,b:.25}
  };
  function segmentResult(model) {
    const q=(model.a-200)/(2*model.b);
    const p=model.a-model.b*q;
    return {q,p,tr:q*p,contribution:(p-200)*q};
  }

  function airlineSegments(host) {
    host.innerHTML='<div class="pd-component"><div class="pd-controls">'+
      choice('airMarket','选择课件市场',[['A','头等舱 A'],['B','经济舱 B']])+
      choice('airStep','选择读图步骤',[['quantity','由 MR 求乘客数'],['price','由需求求票价'],['compare','核对两舱结果']])+
      '</div><p class="pd-equation" data-functions></p><div data-plot></div>'+legend+
      '<div class="pd-result" data-output aria-live="polite"></div>'+
      '<details class="pd-details"><summary>查看完整算式与金额</summary><div data-full></div></details>'+
      '<details class="pd-details"><summary>身份识别、自选菜单与转售怎样区分？</summary>'+
      table('分组依据与限制 · 课件第 11—18 页',['观察条件','对应判断'],[
        ['卖方可识别群体','能按身份或可验证限制分组，又能阻止跨组套利时，可以考虑分市场定价。'],
        ['买方自己选档','同一菜单开放给所有人，数量、版本或条件引导不同购买者自己分流。课件的电熨斗例可对照。'],
        ['低价商品可转售','低价组有机会转给高价组，身份检验本身不足以维持价差。'],
        ['逐单位支付意愿已知','这是完全价格歧视的理想信息条件，比识别舱级或群体要求更多。']
      ])+'<p class="pd-note">课件按两个已分隔的市场处理舱级。实际舱位服务、成本和可自选条款也可能不同，单凭价差无法认定价格歧视。</p></details></div>';
    const market=host.querySelector('[name="airMarket"]'), step=host.querySelector('[name="airStep"]');
    host.querySelector('[data-full]').innerHTML='<p>头等舱解 4,200 − 4Q<sub>A</sub> = 200 得 1,000 人，再用 P<sub>A</sub> = 4,200 − 2Q<sub>A</sub> 得 2,200 美元。经济舱解 2,200 − 0.5Q<sub>B</sub> = 200 得 4,000 人，再用 P<sub>B</sub> = 2,200 − 0.25Q<sub>B</sub> 得 1,200 美元。</p>'+
      table('两组分开核数',['市场','乘客数','票价（美元）','贡献额（万美元）'],Object.values(segments).map(s=>{
        const c=segmentResult(s);return [s.name,fmt(c.q),fmt(c.p),fmt(c.contribution/10000)];
      }))+'<p>总售票收入为 220 万 + 480 万 = 700 万美元，5,000 位乘客对应的增量成本为 100 万美元。总贡献额为 600 万美元。若固定成本为 F 美元，模型中的总利润为 6,000,000 − F 美元。</p>';
    function update() {
      const code=market.value,model=segments[code],{q,p,tr,contribution}=segmentResult(model),stage=step.value;
      host.querySelector('[data-functions]').innerHTML='需求 Q<sub>'+code+'</sub> = '+(code==='A'?'2,100 − 0.5P':'8,800 − 4P')+'<sub>'+code+'</sub>，'+
        'MR<sub>'+code+'</sub> = '+fmt(model.a)+' − '+fmt(2*model.b)+'Q<sub>'+code+'</sub>。';
      host.querySelector('[data-plot]').innerHTML=plot({xMax:4500,yMin:0,yMax:4400,xTicks:[0,1000,2000,3000,4000],yTicks:[0,1000,2000,3000,4000],
        xText:'乘客数 Q（人）',yText:'美元／乘客',lines:[['demand',model.a,-model.b],['mr',model.a,-2*model.b],['mc',200,0]],
        q,guideY:200,price:stage==='quantity'?null:p,caption:model.name+'的需求、边际收益与共同边际成本。与边际成本交点对应 '+fmt(q)+' 人。'});
      let headline, detail;
      if(stage==='quantity'){
        headline=model.name+' · '+fmt(q)+' 人';
        detail='令 MR = MC：'+fmt(model.a)+' − '+fmt(2*model.b)+' × Q = 200，解得 Q = '+fmt(q)+'。交点高度 200 表示每多一位乘客的边际收益与成本。';
      } else if(stage==='price'){
        headline=model.name+' · 每位 '+fmt(p)+' 美元';
        detail='沿 Q = '+fmt(q)+' 向上读需求曲线。票价 P = '+fmt(model.a)+' − '+fmt(model.b)+' × '+fmt(q)+' = '+fmt(p)+' 美元。';
      } else {
        headline=model.name+' · 贡献额 '+fmt(contribution/10000)+' 万美元';
        detail='售票收入 '+fmt(tr/10000)+' 万美元，新增乘客的成本 '+fmt(q*200/10000)+' 万美元。头等舱与经济舱贡献额之和为 600 万美元，题中未给固定成本。';
      }
      host.querySelector('[data-output]').innerHTML='<strong>'+headline+'</strong><p>'+detail+'</p>'+
        (stage==='compare'?table('两舱读数',['市场','乘客数','票价（美元）'],Object.values(segments).map(s=>{const {q,p}=segmentResult(s);return [s.name,fmt(q),fmt(p)];})): '');
    }
    market.addEventListener('change',update);step.addEventListener('change',update);update();
  }

  const baseQ = quantities.profit;
  const basePrice = demand(baseQ), baseMC=marginalCost(baseQ), baseAC=totalCost(baseQ)/baseQ;
  const mathL = math('勒纳指数等于价格减边际成本除以价格，等于弹性绝对值的倒数',frac(mi('P')+'<mo>−</mo>'+mi('MC'),mi('P'))+'<mo>=</mo>'+frac('<mn>1</mn>',mi('ε')));
  const mathM = math('相对边际成本的最优加成为一除以弹性绝对值减一',frac(mi('P')+'<mo>−</mo>'+mi('MC'),mi('MC'))+'<mo>=</mo>'+frac('<mn>1</mn>',mi('ε')+'<mo>−</mo><mn>1</mn>'));
  function markupBases(host) {
    host.innerHTML='<div class="pd-component"><div class="pd-controls">'+
      choice('markBasis','选择核算方法',[['quote','按单位完全成本报价'],['same','同一成交价换分母'],['elasticity','检验弹性与内点条件']])+
      '<div data-multiplier>'+choice('markFactor','售价为完全成本的',[['1.5','1.5 倍'],['2','2 倍']])+'</div>'+
      '<div data-volume hidden>'+choice('markQ','在需求曲线上选择销量',[['4','4 单位'],['10','10 单位'],['15','15 单位'],['20','20 单位']])+'</div></div>'+
      '<div data-view></div><div class="pd-result" aria-live="polite" data-output></div>'+
      '<details class="pd-details"><summary>完整口径与适用条件</summary>'+
      '<p>按完全成本报价，用预先核算的单位全成本 AC 作分母，P = AC × (1 + m)。这种报价还要接受需求和成本的检验。</p>'+
      '<p>令有符号的点价格弹性 E<sub>p</sub> = (dQ/dP)(P/Q)，向下倾斜的需求下为负。用其绝对值 ε = −E<sub>p</sub>，可将边际收益写为 MR = P(1 − 1/ε)。</p>'+
      '<p>可微、单一价格、正价格和正边际成本的通常内部最优点满足 MR = MC，故 ε > 1。按售价、按边际成本计算的两个比率分别如下。</p>'+
      '<p class="pd-math-line">'+mathL+'</p><p class="pd-math-line">'+mathM+'</p>'+
      '<p>给定需求时，ε 通常随销量而变。在本题以 MR = MC 与利润凹性核对最大值。用售价作分母的比率和以成本作分母的加成须分列。</p></details></div>';
    const mode=host.querySelector('[name="markBasis"]'),factor=host.querySelector('[name="markFactor"]'),volume=host.querySelector('[name="markQ"]');
    function update(){
      const view=host.querySelector('[data-view]'),out=host.querySelector('[data-output]');
      host.querySelector('[data-multiplier]').hidden=mode.value!=='quote';
      host.querySelector('[data-volume]').hidden=mode.value!=='elasticity';
      if(mode.value==='quote'){
        const k=Number(factor.value),quote=baseAC*k;
        const extra=quote>12?'这个报价还超过需求曲线的最高支付意愿 12，题给需求下没有正销量。':'若按这个价销售，需求量会改变；原先以 4 单位分摊得到的 AC 只用于这次报价。';
        view.innerHTML=table('以 4 单位为标准核算量',['项目','金额或比率'],[
          ['总成本 TC(4)',money(totalCost(4))],['平均成本 AC',money(totalCost(4))+' ÷ 4 = '+money(baseAC)],
          ['以成本为分母的加成',pct(k-1)],['报价',money(baseAC)+' × '+fmt(k)+' = '+fmt(quote,3)]]);
        out.innerHTML='<strong>完全成本报价 '+fmt(quote,3)+'</strong><p>'+extra+'</p>';
      } else if(mode.value==='same'){
        view.innerHTML=table('同一最优点 · Q = 4，P = 10.4',['核算口径','分子 ÷ 分母','比率'],[
          ['以售价为分母','(10.4 − 8.8) ÷ 10.4',pct((basePrice-baseMC)/basePrice)],
          ['以边际成本为分母','(10.4 − 8.8) ÷ 8.8',pct((basePrice-baseMC)/baseMC)],
          ['以平均成本为分母','(10.4 − 7.65) ÷ 7.65',pct((basePrice-baseAC)/baseAC)]]);
        out.innerHTML='<strong>最优售价 10.4，百分比随口径变化</strong><p>MC(4) = 8.8，AC(4) = 7.65。前两个比率共用 1.6 的价差，第三个用 2.75 的价差。</p>';
      } else {
        const q=Number(volume.value),p=demand(q),mr=marginalRevenue(q),mc=marginalCost(q),e=p/(.4*q);
        const verdict=q===4?'这里 ε > 1 且 MR = MC。利润函数严格凹，内点给出最大利润。':
          e===1?'这里 ε = 1，MR = 0。MC 为正，销量 15 对应收入最大点。':
          e<1?'这里 ε < 1，MR 已为负，MC 仍为正。它不能满足普通内部最优条件。':
          '这里 ε > 1，但 MR 小于 MC。弹性大于 1 只是必要条件，这个点仍可通过减量提高利润。';
        view.innerHTML=table('由题库同一条需求曲线核验',['读数','代入结果'],[
          ['售价 P',money(p)],['有符号点弹性 Eₚ','−2.5 × '+fmt(p)+' ÷ '+q+' = −'+fmt(e)],
          ['弹性绝对值 ε',fmt(e)],['MR 与 MC',fmt(mr)+' 与 '+fmt(mc)]]);
        out.innerHTML='<strong>Q = '+q+' · ε = '+fmt(e)+'</strong><p>'+verdict+'</p>';
      }
    }
    [mode,factor,volume].forEach(el=>el.addEventListener('change',update));update();
  }

  charts.push(
    {id:'single-price',section:'3.1',title:'统一价格下先找销量，再回读价格',question:'同一条需求曲线上，利润最大和收入最大各对应哪个销量与价格？',pages:'13',origin:'题库 7 原题复算',
      source:'第 13 页给出统一价格下的定量原则。需求、成本与三项目标来自题库 7「垄断市场」第 1 题。该资料属于复习题库，题中没有指定币种。表内各数由原函数推算。',
      conditions:['所有单位以相同单价出售。原题 P = 12 − 0.4Q，TC = 0.6Q² + 4Q + 5，销量和价格非负。5 为零产量时的固定成本；每单位价格、MR、MC 使用同一货币单位。','课件第 13 页给出以 MR = MC 求利润最大化销量的条件。题库另外要求收入最大，以及利润至少为 10 时的收入最大。需求在非负价格下可至 Q = 30，图窗固定展示 0 至 20，涵盖三个结果。'],mount:singlePrice},
    {id:'airline-segments',section:'3.1',title:'航空两舱的乘客数与票价',question:'两组旅客的边际成本都为 200 美元，为什么最优票价会有两个？',pages:'14—18',origin:'课件航空算例',
      source:'需求和边际收益函数来自第三章课件第 15 页，200 美元／客来自第 16 页。选择条件另参考第 11—14、17—18 页，数值按课件原函数推算。',
      conditions:['课件把洛杉矶至北京航班的头等舱 A 与经济舱 B 作为两个可分隔市场。组间套利被阻止，两个需求彼此独立，各舱按统一票价出售。','每增加一位乘客的边际成本为 200 美元，本题没有另给共享座位容量约束或固定成本金额。销量按人数，票价、MR 和 MC 按美元／客。图窗在两舱间保持相同。'],mount:airlineSegments},
    {id:'markup-bases',section:'3.1',title:'同一价格的三种加成口径',question:'把百分比的分母从售价换成边际成本或平均成本，会得到怎样不同的结果？',pages:'22—23',origin:'课件倍数与题库数例',
      source:'第 22—23 页给出完全成本加成及其与最优价格的关系。以题库 7「垄断市场」第 1 题的需求和成本复算并对照第 22 页的售价倍数。点弹性条件另与第三章两份复习笔记核对。',
      conditions:['标准核算量取题库的利润最优销量 Q = 4。其 AC = TC(4)/4，MC 由总成本求导。1.5 倍和 2 倍是课件所举售价相对成本的倍数。','点弹性 Eₚ = (dQ/dP)(P/Q)，ε 取其绝对值。弹性加成式要求可微的向下倾斜需求、单一价格、正的边际成本和内部最优。'],mount:markupBases}
  );
})();
