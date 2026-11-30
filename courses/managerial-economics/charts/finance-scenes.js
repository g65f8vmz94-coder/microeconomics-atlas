(function(){
"use strict";

const M = FinanceModels;
const fmt = (value, digits = 2) => Number(value).toLocaleString("zh-CN", { minimumFractionDigits: digits, maximumFractionDigits: digits });
const pct = (value, digits = 2) => fmt(value * 100, digits) + "%";
const math = content => '<math xmlns="http://www.w3.org/1998/Math/MathML">' + content + '</math>';
const fraction = (top, bottom) => '<mfrac><mrow>' + top + '</mrow><mrow>' + bottom + '</mrow></mfrac>';
const formula = {
  compound: math('<mi>FV</mi><mo>=</mo><mi>PV</mi><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>N</mi></msup>'),
  discount: math('<msub><mi>PV</mi><mi>t</mi></msub><mo>=</mo>' + fraction('<msub><mi>CF</mi><mi>t</mi></msub>', '<msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>t</mi></msup>')),
  annuity: math('<mi>PV</mi><mo>=</mo><mi>C</mi><mo>×</mo>' + fraction('<mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mrow><mo>−</mo><mi>N</mi></mrow></msup>', '<mi>r</mi>')),
  rates: math('<mi>EAR</mi><mo>=</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo>' + fraction('<mi>APR</mi>','<mi>m</mi>') + '<mo>)</mo></mrow><mi>m</mi></msup><mo>−</mo><mn>1</mn>'),
  gordon: math('<msub><mi>P</mi><mn>0</mn></msub><mo>=</mo>' + fraction('<msub><mi>D</mi><mn>1</mn></msub>','<mi>r</mi><mo>−</mo><mi>g</mi>')),
  terminal: math('<msub><mi>P</mi><mi>N</mi></msub><mo>=</mo>' + fraction('<msub><mi>D</mi><mrow><mi>N</mi><mo>+</mo><mn>1</mn></mrow></msub>','<mi>r</mi><mo>−</mo><mi>g</mi>')),
  capm: math('<msub><mi>R</mi><mi>E</mi></msub><mo>=</mo><msub><mi>R</mi><mi>f</mi></msub><mo>+</mo><mi>β</mi><mo>×</mo><mi>MRP</mi>'),
  wacc: math('<mi>WACC</mi><mo>=</mo><msub><mi>w</mi><mi>D</mi></msub><msub><mi>R</mi><mi>D</mi></msub><mo>(</mo><mn>1</mn><mo>−</mo><mi>T</mi><mo>)</mo>') + math('<mo>+</mo><msub><mi>w</mi><mi>E</mi></msub><msub><mi>R</mi><mi>E</mi></msub><mo>+</mo><msub><mi>w</mi><mi>P</mi></msub><msub><mi>R</mi><mi>P</mi></msub>'),
  mm: math('<msub><mi>V</mi><mi>L</mi></msub><mo>=</mo><msub><mi>V</mi><mi>U</mi></msub><mo>+</mo><mi>T</mi><mi>D</mi>'),
  tradeoff: math('<mi>V</mi><mo>=</mo><msub><mi>V</mi><mi>U</mi></msub><mo>+</mo><mi>T</mi><mi>D</mi><mo>−</mo><mi>a</mi><msup><mi>D</mi><mn>2</mn></msup>')
};
const range = (id, label, min, max, step, value, unit = "") => ({ id, label, min, max, step, value, unit });
const select = (id, label, options, value) => ({ id, label, options, value });
const preset = (label, values) => ({ label, values });
const scenes = [
  {
    id: "time/compound", group: "货币时间价值", title: "钱从哪一年开始增长？", source: "课件第 13、16—19 页，中文作业第 1 页 I-1",
    question: "第 5 年才存入的钱，到第 15 年经历了几次复利？",
    defaults: { amount: 1000000, start: 5, years: 10, rate: 5 },
    controls: [range("start","存入时点",0,10,1,5," 年"),range("years","实际持有期数",1,113,1,10," 年"),range("rate","每年收益率",0,25,.5,5,"%")],
    presets: [preset("第 5 年存入",{amount:1000000,start:5,years:10,rate:5}),preset("单利与复利",{amount:100,start:0,years:2,rate:5}),preset("113 年作业核算",{amount:100,start:0,years:113,rate:4.5}),preset("课件 59 年",{amount:1,start:0,years:59,rate:20})],
    note: "金额和利率均按选定例题。中文作业 I-1 给出 100 澳元、113 年和年利率 4.5%。59 年、20%仅是课件历史演算参数。每年按同一利率复利，期间没有追加或取走资金。",
    exercise: "100 万元在第 5 年末存入，到第 15 年末取出，年复利率 5%。若提早到第 4 年末存入，增加多少终值？",
    hint: "分别标出存入和取出时点，两次计算只有实际持有期数改变。",
    answer: "原例复利 10 期，终值 1,628,894.63 元。提早一年后复利 11 期，终值 1,710,339.36 元，增加 81,444.73 元。检验时把持有期从 10 调至 11。113 年作业复算为 14,459.09 澳元，较早解答写的 13,623.60 有算术错误。",
    formula: formula.compound,
    evaluate(s) {
      const rate=s.rate/100, future=s.amount*(1+rate)**s.years, simple=s.amount*(1+rate*s.years);
      return { rows:[["存入年份",s.start+" 年"],["取出年份",(s.start+s.years)+" 年"],["复利终值",fmt(future)],["单利终值",fmt(simple)]],
        result:`<p>本金 <strong>${fmt(s.amount)}</strong>，实际复利 <strong>${s.years} 期</strong>。</p><p>复利终值 <strong>${fmt(future)}</strong>，利息再生的利息为 ${fmt(future-simple)}。</p>`,
        plot:{xLabel:"年份",yLabel:"金额",xMin:s.start,xMax:s.start+s.years,series:[{name:"复利",points:Array.from({length:s.years+1},(_,t)=>[s.start+t,s.amount*(1+rate)**t])},{name:"单利",points:[[s.start,s.amount],[s.start+s.years,simple]]}]} };
    }
  },
  {
    id:"time/discount",group:"货币时间价值",title:"先折回今天，再相加",source:"课件第 23 页方法，中文作业第 1 页 I-2、题库 6 第 27 题",
    question:"两个日期的现金流，怎样放到同一个标尺上？",
    controls:[select("case","选择现金流",[["office","办公楼，第一年租金和第二年售价"],["factory","组装厂，五年年末净现金流"]],"office"),range("rate","年贴现率",0,25,.5,12,"%")],
    note:"中文原题第 1 页明确给出首年租金现金流 40,000 美元、次年出售现金流 850,000 美元和 12% 的资本成本。组装厂来自题库 6 原题，每年税后净现金流 100,000 元，第 5 年末资产无偿移交。图中补设各年末收到现金。",
    exercise:"题库 6 第 27 题，今天投资 312,700 元，接下来五年每年末流入 100,000 元，资金机会成本 12%，第五年末无偿移交。净现值是多少？",
    hint:"先折现五笔流入，再减去今天的初始投资。最后一次现金流属于第 5 年。",
    answer:"五年流入现值为 360,477.62 元，净现值为 47,777.62 元。原题解保留整数 47,777 元。图上切换“组装厂”并把贴现率设为 12% 可逐年复核。",
    formula:formula.discount,
    evaluate(s) {
      const cash=s.case==="office"?[40000,850000]:[100000,100000,100000,100000,100000],rate=s.rate/100;
      const pv=cash.map((c,i)=>c/(1+rate)**(i+1)),sum=pv.reduce((a,b)=>a+b,0),initial=s.case==="office"?0:312700;
      return {headers:["到账时点","未来现金","折回今天"],rows:cash.map((c,i)=>[i+1+" 年末",fmt(c),fmt(pv[i])]),
        result:`<p>流入的现值合计 <strong>${fmt(sum)}</strong>。</p>${initial?`<p>减去初始投资 ${fmt(initial)}，净现值为 <strong>${fmt(sum-initial)}</strong>。</p>`:"<p>先分别处理每笔到账时间，再把今天的金额相加。</p>"}`,
        bars:{labels:cash.map((_,i)=>"第 "+(i+1)+" 年"),series:[{name:"未来现金",values:cash},{name:"现值",values:pv}],yLabel:"金额"} };
    }
  },
  {
    id:"time/annuity",group:"货币时间价值",title:"付款提早一期，现值怎样变？",source:"课件第 8、23—24 页，中文作业第 1 页 I-3、I-6",
    question:"每次付相同的钱，付款日改变会不会影响选择？",
    controls:[select("case","选择情境",[["lease","租赁，年付 1 万，共 6 次"],["monthly","课件开篇，每月 1 万，共 120 次"]],"lease"),range("rate","每期贴现率",0,12,.1,6,"%"),select("due","第一笔付款",[["end","一期后，普通年金"],["start","现在，先付年金"]],"end")],
    presets:[preset("年末租赁",{case:"lease",rate:6,due:"end"}),preset("年初租赁",{case:"lease",rate:6,due:"start"}),preset("开篇月付例",{case:"monthly",rate:.5,due:"end"})],
    note:"中文原题 I-3 明确年末付租、期限六年、期末残值为零。比较租买时假定使用效果和其他费用相同。月付例补设月贴现率 0.5%及同一币种，原课件第 8 页未给贴现率、付款先后及 A 的币种。此处每期利率在月付例为月利率。利率为零时，直接将各期支付相加。",
    exercise:"每年末付 10,000 元，共 6 次，年贴现率 6%，立即购买需 50,000 元。若改为每年初付款，租买结论会变吗？",
    hint:"普通年金的每笔现金流都提早一期。对今天的价值有什么影响？",
    answer:"年末付款现值为 49,173.24 元。年初付款现值为 52,123.64 元。与购买的 50,000 元比较，在这些条件下，年末付时租赁费用较低，年初付时购买费用较低。",
    formula:formula.annuity,
    evaluate(s) {
      const periods=s.case==="lease"?6:120,per=10000,r=s.rate/100;
      const ordinary=per*M.annuityFactor(r,periods),value=ordinary*(s.due==="start"?1+r:1),buy=s.case==="lease"?50000:1200000;
      return {rows:[["每期支付",fmt(per)],["支付次数",periods],["年金现值",fmt(value)],["立即支付",fmt(buy)]],
        result:`<p>${s.case==="lease"?"年":"月"}利率为 <strong>${fmt(s.rate,1)}%</strong>，第一笔在${s.due==="start"?"今天":"一期后"}。</p><p>分期金额的现值 <strong>${fmt(value)}</strong>，比立即支付${value>buy?"多":"少"} ${fmt(Math.abs(value-buy))}。</p>`,
        bars:{labels:["普通年金","先付年金","立即支付"],series:[{name:"同一时点的价值",values:[ordinary,ordinary*(1+r),buy]}],yLabel:"金额"} };
    }
  },
  {
    id:"time/rates",group:"货币时间价值",title:"换计息频率，保持一年后的钱相同",source:"课件第 24 页周期口径，中文作业第 4 页 I-22、I-23",
    question:"半年报价与月度报价不同，为什么可以代表同一个年回报？",
    controls:[range("apr","原名义年利率 APR",0,20,.001,3.897,"%"),select("from","原每年计息次数",[["1","1 次"],["2","2 次"],["12","12 次"]],"2"),select("to","换算到每年计息次数",[["1","1 次"],["2","2 次"],["12","12 次"]],"12")],
    note:"中文原题 I-22 写明周期为 12，采用每年计息 12 次的名义年率，最接近 B 的 7.21%。这里只换算同一有效年利率。若直接把同一个名义年利率用于不同计息频率，一年后的本息会改变。零息债券也可以按月复利报价，报价周期不代表每月支付息票。",
    exercise:"半年复利的名义年利率为 3.897%，求等效的按月复利名义年利率。另算面值 100、价格 75、4 年到期零息债券的有效年利率和月复利 APR。",
    hint:"把两种报价都化为一年后的增长倍数，再令它们相等。",
    answer:"3.897% 的半年报价对应有效年利率 3.93497%，等效月复利 APR 为 3.86573%。零息债券的有效年利率约 7.45699%，月复利 APR 约 7.21365%。两种年率需要注明复利口径。",
    formula:formula.rates,
    evaluate(s) {
      const from=Number(s.from),to=Number(s.to),ear=(1+s.apr/100/from)**from-1,converted=to*((1+ear)**(1/to)-1);
      return {rows:[["原每期利率",pct(s.apr/100/from,5)],["有效年利率",pct(ear,5)],["目标每期利率",pct(converted/to,5)],["目标 APR",pct(converted,5)]],
        result:`<p>同一有效年利率 <strong>${pct(ear,5)}</strong>。</p><p>改按每年 ${to} 次计息，名义年利率为 <strong>${pct(converted,5)}</strong>。</p>`,
        bars:{labels:["原报价","等效报价"],series:[{name:"100 元一年后的本息",values:[100*(1+ear),100*(1+converted/to)**to]}],yLabel:"元"} };
    }
  },
  {
    id:"debt/price",group:"债务融资",title:"息票相同，债券价格为什么变？",source:"课件第 31—39 页，中文作业第 3—4 页 I-14 至 I-19",
    question:"收益率由 8%降到 6%，哪部分现金流的现值会上升？",
    defaults:{face:2000,coupon:8,years:10,frequency:1,yield:8},
    controls:[range("yield","名义年到期收益率",0,18,.1,8,"%"),range("years","剩余年数",1,20,1,10," 年"),select("frequency","每年付息次数",[["1","每年一次"],["2","每半年一次"]],1)],
    presets:[preset("课件，6%溢价",{face:2000,coupon:8,years:10,frequency:1,yield:6}),preset("课件，8%平价",{face:2000,coupon:8,years:10,frequency:1,yield:8}),preset("课件，10%折价",{face:2000,coupon:8,years:10,frequency:1,yield:10}),preset("作业，半年付息",{face:100,coupon:9,years:3,frequency:2,yield:11}),preset("作业，零息债券",{face:100,coupon:0,years:15,frequency:1,yield:4.5})],
    note:"估值时点在付息刚结束后，未来约定现金流足额支付，无应计利息、赎回权或违约调整。半年付息时，年息票和名义年收益率各除以 2，剩余期数乘以 2。课件第 38 页的 1754.3 为近似计算，精确复算为 1754.22。",
    exercise:"面值 2000 元、年息票率 8%、十年后到期、每年末付息。按 6%、8%、10%分别估值，并说明折价时额外收益从哪里来。",
    hint:"将每年的 160 元与第 10 年的 2000 元本金分开折现。",
    answer:"三个价格分别为 2294.40、2000.00、1754.22 元。折价买入者既收到息票，也在到期兑付面值时收回高于买入价格的本金。到期收益率按所有约定现金流解出。",
    formula:formula.discount,
    evaluate(s) {
      const b=M.bond(s.face,s.coupon/100,s.years,s.yield/100,Number(s.frequency));
      return {rows:[["票面价值",fmt(s.face)],["每期息票",fmt(s.face*s.coupon/100/s.frequency)],["未来付息期数",b.periods],["息票现值",fmt(b.coupons)],["本金现值",fmt(b.principal)]],
        result:`<p>债券价值 <strong>${fmt(b.price)}</strong>，${Math.abs(b.price-s.face)<.001?"平价":b.price>s.face?"溢价":"折价"}。</p><p>票面利率 ${s.coupon}% 维持当前例题的约定，市场要求的收益率为 ${fmt(s.yield,1)}%。</p>`,
        plot:{xLabel:"名义年收益率 %",yLabel:"价格",xMin:0,xMax:18,marker:[s.yield,b.price],series:[{name:"债券价格",points:Array.from({length:73},(_,i)=>[i/4,M.bond(s.face,s.coupon/100,s.years,i/400,Number(s.frequency)).price])},{name:"票面价值",points:[[0,s.face],[18,s.face]]}]} };
    }
  },
  {
    id:"debt/yield",group:"债务融资",title:"由成交价倒推出债务成本",source:"课件第 40—42 页，中文作业第 5 页 II-4",
    question:"票面利率为 8%，溢价筹资时的资金成本还是 8%吗？",
    defaults:{face:2000,coupon:8,years:10,frequency:1},
    controls:[range("price","发行或市场价格",500,3000,10,2250," 元"),range("tax","边际税率",0,40,1,30,"%")],
    presets:[preset("课件溢价债券",{face:2000,coupon:8,years:10,frequency:1,price:2250,tax:30}),preset("作业半年付息债券",{face:1000,coupon:8,years:5,frequency:2,price:900,tax:38})],
    note:"课件第 41 页求税前成本。课件预设的 30% 税率用于连接后续 WACC。作业 II-4 的边际税率 38% 由原题给定，两种案例均按利息可以当期充分抵税的教材模型处理。忽略发行费用。半年债的年税前成本使用半年收益率乘 2 的报价口径。银行筛查、监督、契约再协商另按第 42 页讲解。",
    exercise:"价格 2250 元、面值 2000 元、息票率 8%、每年付息、剩余十年，求 YTM。再代回定价式验证，说明 160÷2250 为什么不等于 YTM。",
    hint:"先假设一个收益率，使未来息票和本金的现值合计等于 2250。",
    answer:"YTM 为 6.27912%，代回价格约为 2250。160÷2250≈7.11111%只含息票收益，YTM还计入溢价部分向面值回归。作业的 900 元半年债，半年收益率约 5.31493%，名义年收益率约 10.62985%，38%税率下税后成本约 6.59051%。",
    formula:formula.discount,
    evaluate(s) {
      const y=M.yield(s.price,s.face,s.coupon/100,s.years,s.frequency),after=y*(1-s.tax/100),check=M.bond(s.face,s.coupon/100,s.years,y,s.frequency).price;
      return {rows:[["票面利率",pct(s.coupon/100)],["每期收益率",pct(y/s.frequency,5)],["名义年 YTM",pct(y,5)],["代回债券价格",fmt(check)]],
        result:`<p>税前债务成本 <strong>${pct(y,5)}</strong>。</p><p>按本图 ${s.tax}% 税率，税后口径为 <strong>${pct(after,5)}</strong>。</p>`,
        bars:{labels:["票面利率","税前 YTM","税后成本"],series:[{name:"百分比",values:[s.coupon,y*100,after*100]}],yLabel:"%"} };
    }
  },
  {
    id:"equity/growth",group:"股权估值",title:"分子里的股利属于哪一年？",source:"课件第 43—49 页，中文作业第 1—2 页 I-7 至 I-10",
    question:"刚发的股利与下一次股利，代入模型时差在哪里？",
    controls:[range("dividend","题目给出的每股股利",1,8,.25,5," 元"),select("timing","给定股利的时点",[["next","下一年末 D₁"],["paid","刚刚支付 D₀"]],"next"),range("growth","永续增长率",0,12,.1,5,"%"),range("required","必要收益率",5,20,.1,10,"%")],
    presets:[preset("课件零增长",{dividend:5,timing:"next",growth:0,required:10}),preset("课件固定增长",{dividend:5,timing:"next",growth:5,required:10}),preset("作业 D₀",{dividend:1.75,timing:"paid",growth:9.2,required:12.3})],
    note:"正的未来股利、固定永续增长率，且必要收益率严格大于增长率。将股价表示为无限股利现值还需折现后的远期转售价格趋零。第 47 页递推式有误，统一采用 Dₜ=D₁(1+g)ᵗ⁻¹。第 45 页一期持有的原例为 (1+15)÷1.08≈14.81 元。",
    exercise:"给定股利 5 元、必要收益率 10%、增长率 5%。若 5 元分别表示 D₁ 和 D₀，今天的估值分别是多少？",
    hint:"先写出下一年末真正会收到的 D₁，再计算。",
    answer:"5 元是 D₁ 时，估值 100 元。5 元是 D₀ 时，D₁=5.25，估值 105 元。若 r≤g，当前正股利的无限现值序列不收敛，图中会提示条件失效。",
    formula:formula.gordon,
    evaluate(s) {
      const g=s.growth/100,r=s.required/100,d1=s.dividend*(s.timing==="paid"?1+g:1),valid=r>g;
      const cash=Array.from({length:5},(_,i)=>d1*(1+g)**i);
      return {rows:cash.map((d,i)=>["第 "+(i+1)+" 年股利",fmt(d,4)]),
        result:valid?`<p>下一年末股利 D₁ = <strong>${fmt(d1,4)}</strong>。</p><p>今天的模型价值 <strong>${fmt(d1/(r-g))}</strong>。</p>`:'<p class="warning">r ≤ g，正股利的永续现值不收敛。请检查增长假设或提高必要收益率。</p>',
        bars:{labels:cash.map((_,i)=>"第 "+(i+1)+" 年"),series:[{name:"未来股利",values:cash},{name:"各期股利现值",values:cash.map((d,i)=>d/(1+r)**(i+1))}],yLabel:"元"} };
    }
  },
  {
    id:"equity/stages",group:"股权估值",title:"终值应该停在第几年？",source:"课件第 50—52 页",
    question:"第 5 年开始的永续股利，为什么先折到第 4 年末？",
    controls:[range("years","第一阶段年数",1,8,1,4," 年"),range("early","第一阶段股利增长率",0,12,1,0,"%"),range("late","第二阶段永续增长率",0,12,1,5,"%"),range("required","必要收益率",5,20,1,10,"%")],
    presets:[preset("第 50 页，四年后增长",{years:4,early:0,late:5,required:10}),preset("第 51—52 页，两段增长",{years:6,early:4,late:8,required:10})],
    note:"D₁固定为 5 元。第一阶段含第 1 至 N 年，第 N+1 年起按第二阶段增长率。第 51 页题干没有完整重列 D₁与贴现率，此处依据其展开算式采用 5 元和 10%。",
    exercise:"前四年每年末股利 5 元，从第 5 年起每年增长 5%，必要收益率 10%。写出 D₅、P₄及 P₀，并说明第 4 年股利算了几次。",
    hint:"P₄只包含第 5 年起的股利，与第 4 年的 5 元同在 t=4 折现。",
    answer:"D₅=5.25，P₄=105。四笔股利现值约 15.84933，终值的现值约 71.71641，总计 87.56574 元。第 4 年股利独立计一次。第二个课件例子早期现值约 23.81337，后段现值约 185.42759，总计 209.24095 元。",
    formula:formula.terminal+formula.discount,
    evaluate(s) {
      const d=M.dividends(5,s.early/100,s.years,s.late/100,s.required/100);
      const rows=d.flows.map((v,i)=>["D"+(i+1),fmt(v,5)]);
      if(d.terminal!==null) rows.push(["P"+s.years+"（后段终值）",fmt(d.terminal,5)]);
      return {rows,result:d.value===null?'<p class="warning">第二阶段增长率不低于必要收益率，永续估值条件失效。</p>':`<p>第 ${s.years} 年末的后段终值 <strong>${fmt(d.terminal)}</strong>。</p><p>今天的总价值 <strong>${fmt(d.value)}</strong> = 早期股利现值 ${fmt(d.early)} + 后段现值 ${fmt(d.present)}。</p>`,
        bars:{labels:d.value===null?["早期股利"]:["早期股利","后段股利"],series:[{name:d.value===null?"仅第一阶段现值":"今天的现值",values:d.value===null?[d.early]:[d.early,d.present]}],yLabel:"元"} };
    }
  },
  {
    id:"cost/equity",group:"资本成本与权重",title:"市场回报率与风险溢价",source:"课件第 53—57、79 页",
    question:"题目给 12%，它指整个市场回报，还是超过无风险利率的部分？",
    controls:[range("riskfree","无风险利率",0,8,.5,3,"%"),range("market","题目给出的市场数值",0,20,.5,12,"%"),select("kind","这个数值表示",[["total","市场总回报率"],["premium","市场风险溢价"]],"total"),range("beta","股票的 β",0,2.5,.1,.8)],
    presets:[preset("第 56 页，β=0.8",{riskfree:3,market:12,kind:"total",beta:.8}),preset("第 56 页，β=1.2",{riskfree:3,market:12,kind:"total",beta:1.2}),preset("第 79 页的风险溢价",{riskfree:5,market:12,kind:"premium",beta:1.4})],
    note:"CAPM给出模型要求的回报。实际实现收益有不确定性。第 53 页 DDM 成本为 5÷30+5%=21.6667%，第 57 页固定优先股成本为 2÷15=13.3333%。留存收益也有股东资金的机会成本。DDM的折现率反映风险，模型本身没有单独估计 β。",
    exercise:"无风险利率 5%，β=1.4。若“12%”分别是市场总回报和市场风险溢价，权益成本各是多少？",
    hint:"先求超过无风险利率的那一段，再乘 β。",
    answer:"若为市场总回报，权益成本为 5%+1.4×(12%−5%)=14.8%。若为风险溢价，成本为 5%+1.4×12%=21.8%。课件第 78—79 页使用后一种条件。",
    formula:formula.capm,
    evaluate(s) {
      const premium=s.kind==="total"?s.market-s.riskfree:s.market,result=s.riskfree+s.beta*premium;
      return {rows:[["无风险部分",fmt(s.riskfree)+"%"],["市场风险溢价",fmt(premium)+"%"],["β放大后的风险部分",fmt(s.beta*premium)+"%"],["权益成本",fmt(result)+"%"]],
        result:`<p>市场风险溢价为 <strong>${fmt(premium)}%</strong>。</p><p>模型要求的权益回报为 <strong>${fmt(result)}%</strong>。</p>`,
        plot:{xLabel:"β",yLabel:"权益成本 %",xMin:0,xMax:2.5,marker:[s.beta,result],series:[{name:"必要收益率",points:[[0,s.riskfree],[2.5,s.riskfree+2.5*premium]]}]} };
    }
  },
  {
    id:"cost/wacc",group:"资本成本与权重",title:"每类资金按多少市值进入 WACC？",source:"课件第 58、78—80 页",
    question:"剩余期限差一期，债务市值和总资本成本怎样改变？",
    controls:[select("years","剩余年付息期数",[["19","19 期，复现第 80 页"],["20","20 期，按题干另一解释"]],"19"),range("stock","作为当前市价的普通股价格",1,6,.1,3.5," 元"),range("tax","企业所得税率",0,40,1,30,"%")],
    note:"债券总面值 120 万元，息票率 15%，年 YTM=8%；优先股 1 万股，市价 56 元，年股利 10 元；普通股 300 万股，CAPM成本 21.8%。题干称普通股 3.50 为“发行价”，按解答另设它也是当前市价。课件的 20 年与解答的 19 期需核实。税盾仅在债务项计入一次。",
    exercise:"按第 80 页的剩余 19 期以及 3.50 元当前市价，算三类资金的市值、权重和税后成本。再改成剩余 20 期，哪些量会改变？",
    hint:"先算债券市场价值，再把三项市值相加。优先股的股息率按面值算，成本按市场价算。",
    answer:"19 期时债务市值 200.67023 万元，总市值 1306.67023 万元。债务、普通股、优先股权重分别为 15.35737%、80.35692%、4.28570%，WACC=19.14313%。20 期时债务市值 202.47244 万元，总市值 1308.47244 万元，WACC=19.12447%。税后债务成本 5.6%、优先股成本 17.85714%、普通股成本 21.8%。",
    formula:formula.wacc,
    evaluate(s) {
      const w=M.wacc(Number(s.years),s.stock,s.tax/100),labels=["债务","普通股","优先股"];
      return {headers:["资金","市值／万元","权重","税后口径"],rows:labels.map((x,i)=>[x,fmt([w.debt,w.equity,w.preferred][i]),pct(w.weights[i]),pct(w.costs[i])]),
        result:`<p>总市值 <strong>${fmt(w.total,5)} 万元</strong>，权重合计 100%。</p><p>WACC = <strong>${pct(w.rate,5)}</strong>。各项的贡献按下图加总。</p>`,
        bars:{labels,series:[{name:"对 WACC 的贡献",values:w.contributions.map(c=>c*100)}],yLabel:"百分点"} };
    }
  },
  {
    id:"cost/marginal",group:"资本成本与权重",title:"旧债估权重，新钱用什么成本？",source:"中文作业第 5 页，资本成本第 5 题",
    question:"筹资额提高后，新债超过额度，哪一个利率应该进入新项目的 WACC？",
    controls:[range("funding","新筹资金总额",250,1000,25,750," 万美元")],
    note:"原题第 5 页规定，新债不超过 250 万美元时按面值发行，收益率 13.65%。超过 250 万时，全部新债收益率升至 16%。旧债同为 13.65% 的收益率用于另行计算现有市值。普通股 120 万股，每股按 10 美元计，税率 30%，权益成本由 CAPM 得 18.4%。",
    exercise:"按当前市值权重筹集 750 万美元。先算债务市值与需要新增的债务，再判断是否超过 250 万美元额度，最后算 WACC。",
    hint:"把债券每半年现金流折现。确定市场价值权重后，才将 750 万美元分给债务和股权。",
    answer:"债务市值为 799.96876 万美元，债务权重 39.99906%。新增债务 299.99297 万美元，超过额度。使用 16%的新债成本，税后11.2%；权益成本18.4%，WACC=15.52007%。门槛总筹资额约625.01464万美元。",
    formula:formula.wacc,
    evaluate(s) {
      const debt=M.bond(1000,.08,5,.1365,2).price,wd=debt/(debt+1200),newDebt=s.funding*wd,over=s.funding>250/wd;
      const rate = over ? .16 : .1365;
      const cost=wd*rate*.7+(1-wd)*.184;
      return {rows:[["旧债市场价值",fmt(debt,5)],["市场价值债务权重",pct(wd,5)],["本轮新增债务",fmt(newDebt,5)],["触发门槛的总筹资额",fmt(250/wd,5)]],
        result:`<p>新债${over?"超过":"未超过"} 250 万美元，全部按 ${pct(rate)} 的年收益率发行。</p><p>本轮 WACC = <strong>${pct(cost,5)}</strong>。</p>`,
        bars:{labels:["新增债务","额度门槛"],series:[{name:"万美元",values:[newDebt,250]}],yLabel:"万美元"} };
    }
  },
  {
    id:"leverage/replicate",group:"杠杆与 MM",title:"个人借贷怎样复制企业杠杆？",source:"课件第 59—64 页",
    question:"同样自有 500 元，买有杠杆公司的股票与自己借钱买股票，收益为什么相同？",
    controls:[select("mode","比较的组合",[["lever","自有 500 元，复制公司杠杆"],["unlever","自有 2000 元，抵消公司杠杆"]],"lever"),range("personal","个人借贷利率",5,15,.5,10,"%")],
    note:"无杠杆公司资产 10000 元、1000 股，股价 10 元。有杠杆公司借 5000 元并回购 500 股，债息率 10%。表内三种经营收益是各自情境值，未给情境概率。完全复制要求借贷条件相同，且可按相同价格买卖；个人是否选择该组合还取决于偏好。",
    exercise:"个人自有 500 元，再以 10%借 500 元，买无杠杆公司 100 股。分别计算衰退、正常、扩张时的净收益，与 500 元直接买有杠杆公司股票比较。",
    hint:"先算 100 股的现金收益，再减个人利息。直接投资有杠杆公司时，可买 50 股。",
    answer:"无杠杆公司 100 股收益为 50、150、250 元，减个人利息 50，净收益为 0、100、200 元。直接买有杠杆公司 50 股也得到 0、100、200，除以自有资金 500，回报为 0%、20%、40%。将个人利率调到 12%，复制组合各少 10 元，差额来自借款条件。",
    evaluate(s) {
      const lever=s.mode==="lever",base=lever?500:2000,company=lever?[0,100,200]:[100,300,500];
      const personal=lever?[50,150,250].map(x=>x-500*s.personal/100):[0,200,400].map(x=>x+1000*s.personal/100);
      const labels=["衰退","正常","扩张"];
      return {headers:["情境","直接组合收益","个人调整收益"],rows:labels.map((x,i)=>[x,fmt(company[i]),fmt(personal[i])]),
        result:`<p>两种组合均使用自有资金 <strong>${base} 元</strong>。</p><p>个人利率为 ${fmt(s.personal,1)}%，${s.personal===10?"三种状态的收益全部相同。":"逐状态收益出现差额，原来的精确复制条件改变。"} </p>`,
        bars:{labels,series:[{name:lever?"有杠杆公司股票":"无杠杆公司股票",values:company},{name:lever?"借款买无杠杆股票":"杠杆股票＋贷出资金",values:personal}],yLabel:"元"} };
    }
  },
  {
    id:"leverage/mm",group:"杠杆与 MM",title:"股东收益下降，总价值为何可能增加？",source:"课件第 65—77 页，第 69—73 页金额口径",
    question:"利息从企业流出以后，去了债权人、股东还是税收？",
    controls:[select("taxed","模型的税收条件",[["yes","企业所得税 30%"],["no","无税"]],"yes"),range("debt","永续债务",0,9000,500,8000," 万元")],
    note:"统一用每年 EBIT=2000 万元、无杠杆资本成本 15%、债务成本 10%。假设固定永续债务、可充分使用利息税盾、按 10%折现税盾，无财务困境或交易成本，经营风险不变。图中权益市值始终由 E=V−D 计算。第 75 页的 5000/5000例属于另一组数据。",
    exercise:"按 30%税率、债务 8000 万元计算税后净收益、债权人与股东的合计收益、每年税盾、税盾现值、企业价值和权益市值。",
    hint:"每年利息是 800，税在扣除利息后的金额上算。价值采用永续现金流的现值。",
    answer:"税后净收益 840，债权人利息 800，两者合计 1640 万元。无债时合计 1400，增加的 240 是每年税盾。税盾现值 2400，企业价值 11733.33333，权益市值 3733.33333 万元。模型权益成本 22.5%，WACC约 11.93182%。",
    formula:formula.mm,
    evaluate(s) {
      const d=M.capitalMM(s.debt,s.taxed==="yes"),untaxed=d.unlevered*.15;
      return {rows:[["税后股东收益",fmt(d.income)],["债权人利息",fmt(d.interest)],["每年税盾",fmt(d.tax*d.interest)],["税盾现值",fmt(d.shield)],["企业价值",fmt(d.value)],["权益市值",fmt(d.equity)]],
        result:`<p>投资者每年合计 <strong>${fmt(d.total)} 万元</strong>，无债基准为 ${fmt(untaxed)}。</p><p>权益成本 <strong>${pct(d.re)}</strong>，WACC <strong>${pct(d.wacc)}</strong>。</p>`,
        plot:{xLabel:"债务／万元",yLabel:"价值／万元",xMin:0,xMax:9000,marker:[s.debt,d.value],series:[{name:"企业价值",points:Array.from({length:19},(_,i)=>[i*500,M.capitalMM(i*500,s.taxed==="yes").value])},{name:"无杠杆价值",points:[[0,d.unlevered],[9000,d.unlevered]]}]} };
    }
  },
  {
    id:"structure/tradeoff",group:"融资选择",title:"税盾增加到哪一步值得？",source:"课件第 81—83 页示意图，数值函数为原创演示",
    question:"增加一单位债务，同时增加多少税盾和多少困境成本？",
    controls:[range("debt","演示债务",0,100,1,30),range("severity","困境成本系数 a",.002,.01,.001,.005)],
    note:"课件只给理论示意图。为可计算演示，补设 Vᵤ=100、税率 30%、困境成本现值 aD²，金额用任意同一单位，a 的单位为每单位金额的倒数。曲线显示相对无债基准100的价值增量，结果框给出企业总价值。这里的最优点只属于这组演示函数。",
    exercise:"在演示模型 V=100+0.3D−0.005D² 中，分别计算 D=20、30、40 的企业价值，找出最优债务并说明理由。",
    hint:"比较增加一单位债务的税盾 0.3 与困境成本的边际增量 2aD。",
    answer:"三种价值依次为 104、104.5、104，最优债务 D=0.3÷(2×0.005)=30。此处边际困境成本等于边际税盾。将 a 提高到 0.01，最优 D降为15。所有数字均是教学演示。",
    formula:formula.tradeoff,
    evaluate(s) {
      const shield=.3*s.debt,cost=s.severity*s.debt*s.debt,value=100+shield-cost,opt=.3/(2*s.severity);
      return {rows:[["税盾现值",fmt(shield)],["困境成本现值",fmt(cost)],["边际税盾",fmt(.3,3)],["边际困境成本",fmt(2*s.severity*s.debt,3)]],
        result:`<p>企业价值 <strong>${fmt(value)}</strong>。</p><p>本组函数的最优债务 <strong>${fmt(opt,2)}</strong>，当前债务为 ${s.debt}。</p>`,
        plot:{xLabel:"债务",yLabel:"较无债的价值增量",xMin:0,xMax:100,marker:[s.debt,value-100],series:[{name:"税盾减困境成本",points:Array.from({length:101},(_,d)=>[d,.3*d-s.severity*d*d])},{name:"只计税盾",points:[[0,0],[100,30]]},{name:"无债基准",points:[[0,0],[100,0]]}]} };
    }
  },
  {
    id:"structure/order",group:"融资选择",title:"缺口由哪一种资金补上？",source:"课件第 84—86 页，资金金额为原创演示",
    question:"融资缺口相同，内部现金和债务容量改变时，为什么会走到不同选择？",
    controls:[range("need","资金需求",0,200,10,100," 万元"),range("cash","可动用内部现金",0,200,10,40," 万元"),range("capacity","新增债务容量",0,200,10,30," 万元"),select("theory","观察角度",[["order","优序融资，按资金缺口推演"],["timing","市场时机，按管理层判断讨论"]],"order"),select("valuation","管理层对股票价格的判断",[["fair","接近其估计的价值"],["high","高于其估计的价值"],["low","低于其估计的价值"]],"fair")],
    note:"金额为演示设定。内部现金具有机会成本，第 84 页“没有成本”只能就节省外部发行和信息成本解释。市场时机图只呈现理论中的管理层倾向，其判断可能有误，也不由股价涨跌直接推出。",
    exercise:"资金需求 100 万元，可动用内部现金 40 万元，新增债务容量 30 万元。按优序融资安排各来源。若可动用现金增加到 80，三项各是多少？",
    hint:"先用内部现金填缺口，再按剩余缺口与债务容量较小者安排债务。",
    answer:"第一种情况为内部40、债务30、股权30。现金增加到80后为内部80、债务20、股权0。内部现金仍对应股东的机会成本。市场时机理论另看管理层对相对估值的判断。",
    evaluate(s) {
      const internal=Math.min(s.need,s.cash),debt=Math.min(s.need-internal,s.capacity),equity=s.need-internal-debt;
      const timing={fair:"仅凭这一判断无法唯一决定融资来源，还要检查成本、容量和投资需求。",high:"理论预期管理层更倾向发行股权；仍需评估新增项目与融资的实际条件。",low:"有外部融资需求时，理论预期更倾向债务；若债务容量不足，融资选择仍受约束。"}[s.valuation];
      return {rows:[["内部现金",fmt(internal)],["新增债务",fmt(debt)],["剩余股权缺口",fmt(equity)]],
        result:s.theory==="order"?`<p>按当前可用资金依次填补 <strong>${s.need} 万元</strong>需求。</p><p>内部 ${internal}、债务 ${debt}、股权 ${equity} 万元。</p>`:`<p>${timing}</p><p>下表仍列当前资金约束下的优序基准，便于比较。</p>`,
        bars:{labels:["内部现金","新增债务","剩余股权"],series:[{name:"按优序填补的金额",values:[internal,debt,equity]}],yLabel:"万元"} };
    }
  }
];


function amend(id, configure) { configure(scenes.find(s => s.id === id)); }
amend("time/compound",s=>{
  s.presets.push(preset("提早一年，仍第15年取出",{amount:1000000,start:4,years:11,rate:5}));
  s.answer=s.answer.replace("检验时把持有期从 10 调至 11。","检验时把存入时点改为4、持有期改为11，取出时点仍为15。");
});
amend("time/discount",s=>{
  s.controls.find(c=>c.id==="rate").step="any";
  s.controls.find(c=>c.id==="rate").precise=true;
  s.presets=[
    preset("办公楼，12%",{case:"office",rate:12}),
    preset("组装厂，12%",{case:"factory",rate:12}),
    preset("18%接近临界点",{case:"factory",rate:18}),
    preset("项目IRR临界点",{case:"factory",rate:18.002414496631935}),
    preset("18.5%转为负值",{case:"factory",rate:18.5})
  ];
});
amend("time/rates",s=>{
  s.controls.find(c=>c.id==="apr").step="any";
  s.controls.find(c=>c.id==="apr").precise=true;
  s.presets=[
    preset("半年报价3.897%",{apr:3.897,from:"2",to:"12"}),
    preset("练习1，零息债报价",{apr:((100/75)**.25-1)*100,from:"1",to:"12"})
  ];
  s.note+="“零息债报价”按钮直接按75元价格、100元到期额和4年计算，内部保留完整精度；手输舍入年率会有末位差异。";
});
amend("debt/price",s=>{
  s.presets.push(preset("练习2，10%半年付息",{face:2000,coupon:8,years:10,frequency:2,yield:10}));
});
amend("equity/growth",s=>{
  s.presets.push(preset("5元改作D₀",{dividend:5,timing:"paid",growth:5,required:10}));
  s.presets.push(preset("练习1，2美元为D₀",{dividend:2,timing:"paid",growth:4,required:7}));
  s.presets.push(preset("练习1，2美元为D₁",{dividend:2,timing:"next",growth:4,required:7}));
});
amend("equity/stages",s=>{
  s.presets.push(preset("练习2，后期增长6%",{years:4,early:0,late:6,required:10}));
});
amend("cost/wacc",s=>{
  s.presets=[
    preset("课件19期口径",{years:"19",stock:3.5,tax:30}),
    preset("题干20期口径",{years:"20",stock:3.5,tax:30}),
    preset("练习2，税率20%",{years:"19",stock:3.5,tax:20})
  ];
});
amend("cost/marginal",s=>{
  s.presets=[preset("筹资750万",{funding:750}),preset("筹资500万，额度内",{funding:500}),preset("筹资625万，接近门槛",{funding:625})];
});
amend("leverage/replicate",s=>{
  s.presets=[
    preset("同利率复制",{mode:"lever",personal:10}),
    preset("个人利率12%",{mode:"lever",personal:12}),
    preset("恢复10%并抵消杠杆",{mode:"unlever",personal:10}),
    preset("练习2，个人利率14%",{mode:"lever",personal:14})
  ];
});
amend("leverage/mm",s=>{
  s.presets=[preset("含税，债务8000万",{taxed:"yes",debt:8000}),preset("无税，债务8000万",{taxed:"no",debt:8000}),preset("含税，无债基准",{taxed:"yes",debt:0})];
});
amend("structure/tradeoff",s=>{
  s.presets=[preset("债务20",{severity:.005,debt:20}),preset("债务30",{severity:.005,debt:30}),preset("债务40",{severity:.005,debt:40}),preset("困境系数翻倍",{severity:.01,debt:15})];
});
amend("structure/order",s=>{
  s.presets=[preset("内部现金40万",{need:100,cash:40,capacity:30,theory:"order",valuation:"fair"}),preset("内部现金80万",{need:100,cash:80,capacity:30,theory:"order",valuation:"fair"}),preset("管理层认为高估",{need:100,cash:40,capacity:30,theory:"timing",valuation:"high"}),preset("管理层认为低估",{need:100,cash:40,capacity:30,theory:"timing",valuation:"low"})];
});
scenes.push({
  id:"leverage/buyback",group:"杠杆与 MM",title:"第75页，借债回购",source:"课件第75页给定资本结构，附新增永续税盾重估",
  question:"同样借1000回购，权益为什么可能写成4000或4300？",
  controls:[select("basis","权益金额的处理",[
    ["given","原页给定权益，等额减少"],
    ["revalue","计入新增永续税盾重估"]
  ],"given"),range("extra","新增永续债务并回购",0,2000,100,1000," 万元")],
  presets:[preset("重组前",{basis:"given",extra:0}),preset("原页给定权益",{basis:"given",extra:1000}),preset("计入新增税盾重估",{basis:"revalue",extra:1000})],
  note:"本图初始D=E=5000万元，Ru=15%、Rd=10%、税率30%，使用第75页独立数据。原页按E减去回购金额代入。重估分支额外假设固定永续债务、可充分使用税盾、按Rd折现，新增税盾价值归原股东。它与EBIT=2000万元的图采用不同初始企业价值。",
  exercise:"新增1000万元债务回购股票，分别按原页给定E'=4000和计入新增税盾的E'=4300计算权益成本。",
  hint:"先写新债D'=6000。再看是否把新增税盾现值加回权益，最后用同一个有税MM公式。",
  answer:"重组前权益成本18.5%。原页给定权益4000时为20.25%；补充永续税盾重估条件后，新增税盾300，权益4300，权益成本19.88372%。两种结果对应不同的权益处理条件。",
  evaluate(s){
    const extra=s.extra, debt=5000+extra, gain=s.basis==="revalue"?.3*extra:0, equity=5000-extra+gain,re=.15+.035*debt/equity;
    return {rows:[["初始债务／权益","5000／5000"],["新增税盾计入的价值",fmt(gain)],["新债务",fmt(debt)],["回购后的权益",fmt(equity)]],
      result:"<p>重组后权益 <strong>"+fmt(equity)+" 万元</strong>。</p><p>权益成本 <strong>"+pct(re,5)+"</strong>。重组前为18.5%。</p>",
      bars:{labels:["原权益","回购后权益"],series:[{name:"股权市场价值／万元",values:[5000,equity]}],yLabel:"万元"}};
  }
});
window.financeScenes=scenes;
})();
