(function(){
"use strict";
const M=typeof module==="object" && module.exports ? require("./investment-models.js") : InvestmentModels;
const range=(id,label,min,max,step,value,unit="")=>({id,label,min,max,step,value,unit});
const select=(id,label,options,value)=>({id,label,options,value});
const money=(n,d=2)=>(Math.abs(n) < 0.5 * 10 ** -d ? 0 : Number(n)).toLocaleString("zh-CN",{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=(n,d=5)=>money(n*100,d)+"%";
const line=(fn,min=0,max=40)=>Array.from({length:161},(_,i)=>{const x=min+(max-min)*i/160;return [x,fn(x)];});
const bar=(labels,values,yLabel="千美元",name="当前参数")=>({labels,series:[{name,values}],yLabel});
const formula=text=>`<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>${text}</mtext></math>`;
const paperSource="课程案例 Excel · Cash Flows / Cash flows_inflation；原案例全文与正式课件待补";
const paperNote="金额为千美元；2007=t₀，2008—2013=t₁…t₆。按原表同年末投入营运资本、期末全额收回。亏损税盾假定当期可抵扣公司其他应税利润。项目现金流不扣融资利息，贴现率须与项目风险及现金流口径匹配。";
const modes={base:{inflation:0,salvageTax:false,rate:.0965},tax:{inflation:0,salvageTax:true,rate:.0965},both:{inflation:.02,salvageTax:true,rate:.0965},full:{inflation:.02,salvageTax:true,rate:.096536}};
const scenes=[
{
 id:"cash/relevant",group:"01 增量现金流",title:"这笔钱会因为项目改变吗？",source:"题库5 第39—40题；金额为原创增量现金流演示",
 question:"新产线使用自有仓库，也会挤走旧产品销售。项目评价应该留下哪些收支？",
 controls:[range("sunk","已支付且不可收回的调研费",0,100,5,30," 万元"),range("rent","仓库每年放弃的税前净租金",0,40,5,20," 万元"),range("cannibal","每年被挤走的旧产品税前净现金流",0,30,5,10," 万元")],
 presets:[{label:"原始情境",values:{sunk:30,rent:20,cannibal:10}},{label:"只增加已付调研费",values:{sunk:80}},{label:"仓库没有替代用途",values:{rent:0}}],
 note:"原创演示：新产线每年收入120、付现成本70万元，暂不计税、投资支出和营运资本，仅辨认经营增量。调研费在决策前已不可逆支付；仓库可出租；旧产品损失为企业整体的净影响。利息属于融资现金流，在项目FCF/WACC口径下另行处理。",
 exercise:"只把已付调研费由30改为80万元，未来每年经营增量是否改变？若仓库没有替代用途，经营增量是多少？",
 hint:"分别比较“做项目”和“不做项目”未来还会发生的现金流。",
 answer:"已付调研费无论做与不做都无法收回，未来经营增量仍为120−70−20−10=20万元。仓库无替代用途时，增量为120−70−0−10=40万元；这不是完整NPV，还要加入建设投资等现金流。",
 evaluate(s){const v=120-70-s.rent-s.cannibal;return {bars:bar(["收入","付现成本","租金机会","旧业务","合计"],[120,-70,-s.rent,-s.cannibal,v],"万元/年","经营增量"),rows:[["新增收入",120],["新增付现成本",-70],["机会成本",-s.rent],["旧业务净损失",-s.cannibal],["已付调研费，当前排除",s.sunk]],result:`<p>未来每年经营增量 <strong>${money(v)} 万元</strong>。</p><p>改变已付调研费不改变这笔未来现金流。</p>`};}
},
{
 id:"cash/operating",group:"01 增量现金流",title:"利润为什么不等于现金流？",source:"Excel · Cash Flows C17:C28；题库6 第15题",
 question:"首年EBIT为负200，为什么原表仍有2,880的经营现金流？",
 controls:[range("dep","本年折旧",0,4000,100,3000," 千美元"),select("credit","负利润的税盾条件",[["yes","可当期抵扣公司其他应税利润"],["no","本期不可用，不估算未来抵扣"]],"yes")],
 presets:[{label:"原表：折旧3000",values:{dep:3000,credit:"yes"}},{label:"仅把折旧改为0",values:{dep:0}},{label:"税盾本期不可用",values:{credit:"no"}}],
 note:"固定销售4,000、生产和销售管理付现成本3,200、成本节约2,000，税率40%。折旧滑杆只用于辨认本年税盾，未重建整项资产折旧计划。负税款需要可当期抵扣的条件，不是自动得到政府补贴。题库原选D只表示折旧本身非现金支出，不代表折旧不影响税后现金流。",
 exercise:"恢复原表，算EBIT、所得税、NOPAT、OCF。若亏损不能在本期抵扣，本期OCF差多少？",
 hint:"先算税，再加回非付现折旧。不要把本年税盾与未来能否抵扣混为一谈。",
 answer:"EBIT=4000−3200+2000−3000=−200；可当期抵扣时税款−80，NOPAT=−120，OCF=−120+3000=2880。不可当期抵扣时税款0，OCF=2800，少80。完整首年FCF还要减2000资本支出和400营运资本，分别为480与400。",
 formula:formula("OCF = EBIT − 税款 + 折旧"),
 evaluate(s){const ebit=2800-s.dep,taxes=.4*(s.credit==="yes"?ebit:Math.max(0,ebit)),nopat=ebit-taxes,ocf=nopat+s.dep;return {bars:bar(["EBIT","NOPAT","OCF"],[ebit,nopat,ocf]),rows:[["EBIT",money(ebit)],["所得税，负数为可用抵扣",money(taxes)],["NOPAT",money(nopat)],["加回折旧",money(s.dep)],["OCF",money(ocf)],["减投资2400后的FCF",money(ocf-2400)]],result:`<p>经营现金流 <strong>${money(ocf)}</strong>，自由现金流 <strong>${money(ocf-2400)}</strong> 千美元。</p><p>折旧没有再次付现，但会通过税款影响现金流。</p>`};}
},
{
 id:"cash/terminal",group:"01 增量现金流",title:"最后一年，回收哪两笔钱？",source:"Excel · Cash flows_inflation H8、H11:H12；残值净值迁移为原创",
 question:"设备卖价、设备账面净值和营运资本存量，分别进入哪一步？",
 controls:[range("sale","设备处置价格",0,3000,100,1800," 千美元"),range("book","处置时账面净值",0,3000,100,0," 千美元"),select("inflation","销售与营运资本场景",[["0","不增长"],["2","按原表2%增长"]],"2")],
 presets:[{label:"原通胀表末年",values:{sale:1800,book:0,inflation:"2"}},{label:"只改账面净值600",values:{book:600}},{label:"无通胀对照",values:{inflation:"0"}}],
 note:"税率40%，假设处置损益全部按该税率计税且亏损抵扣可用；税后残值=售价−税率×(售价−账面净值)。原表已折旧至0。NWC回收假设全部按账面实现，不另产生损益。改变净值只演示处置环节，未重建此前折旧税盾。",
 exercise:"原通胀表末年新增营运资本21.64864，期末累计存量1104.08080。设备税后回收多少？为什么不能只回收末年的21.64864？",
 hint:"先算处置税，再把存量回收与当期新增额分别记账。",
 answer:"税后设备回收=1800−40%×(1800−0)=1080。NWC收回的是全部累计存量1104.08080，合计2184.08080；扣除末年追加21.64864后，投资与回收的净流入2162.43216。若处置净值为600，单独看处置税后流入为1320。",
 evaluate(s){const p=M.paper({inflation:Number(s.inflation)/100}),row=p.rows[5],tax=.4*(s.sale-s.book),net=s.sale-tax;return {bars:bar(["卖价","处置税","税后残值","NWC回收"],[s.sale,-tax,net,row.nwc]),rows:[["处置税款",money(tax)],["税后设备回收",money(net)],["本年NWC新增",money(row.change,5)],["期末NWC全部存量",money(row.nwc,5)],["合计回收流入",money(net+row.nwc,5)]],result:`<p>设备与营运资本合计回收 <strong>${money(net+row.nwc)} 千美元</strong>。</p><p>存量回收与当年新增是两笔不同的现金流。</p>`};}
},
{
 id:"value/npv",group:"02 净现值与回收期",title:"五年的收入，今天值多少？",source:"题库6 PDF第3页 第27题；年末收款为补明时点",
 question:"今天投入312,700元，随后五年每年税后净现金流100,000元，第五年末无偿移交。",
 controls:[{...range("rate","每年贴现率",0,30,.1,12,"%"),precise:true},range("initial","初始投资",250000,400000,100,312700," 元")],
 presets:[{label:"原题12%",values:{rate:12,initial:312700}},{label:"18%：仍略大于0",values:{rate:18}},{label:"精确IRR",values:{rate:18.002414496631924}},{label:"18.5%迁移",values:{rate:18.5}}],
 note:"每年100,000已是税后净现金流，不再重复扣所得税；第五年无偿移交，残值流入为0。视作独立、可选项目，贴现率反映相同风险机会成本，其他约束另查。原答案使用折现因子取整得47,777元。",
 exercise:"原题净现值是多少？只把贴现率改为18%和18.5%，判断是否改变。",
 hint:"保留t₀负投资；五笔年末流入分别折现，最后相加。",
 answer:"12%时NPV=47777.62023元；18%时仍为正17.10209元；18.5%为−3491.88947元。精确IRR约18.00241450%，不能把18%当作精确临界点。NPV=0时在本模型中不增加也不减少价值。",
 evaluate(s){const c=[-s.initial,...Array(5).fill(100000)],pv=c.map((v,t)=>v/(1+s.rate/100)**t),v=M.npv(c,s.rate/100);return {headers:["时点","现金流/元","现值/元"],rows:c.map((v,t)=>[t===0?"今天":"第"+t+"年末",money(v),money(pv[t])]),bars:{labels:["0","1","2","3","4","5"],series:[{name:"原现金流",values:c},{name:"折到今天",values:pv}],yLabel:"元"},result:`<p>净现值 <strong>${money(v)} 元</strong>。</p><p>${Math.abs(v)<1e-6?"本模型价值增量为0。":v>0?"该贴现率下价值增量为正。":"该贴现率下价值增量为负。"}</p>`};}
},
{
 id:"value/payback",group:"02 净现值与回收期",title:"回本快，是否一定更值得投？",source:"题库1 Word 单选第34题；10%贴现率为原创追加条件",
 question:"投入20,000元，随后四年收入8,000、7,000、5,000、5,000元，逐年累加看看。",
 controls:[range("rate","折现回收期所用年利率",0,20,1,10,"%"),range("last","第四年净现金流",0,15000,1000,5000," 元")],
 presets:[{label:"原题现金流",values:{rate:10,last:5000}},{label:"只取消第四年流入",values:{last:0}},{label:"只加大第四年流入",values:{last:15000}}],
 note:"原题只问普通返本期，答案C=3年。原题没有贴现率，10%为对照演示。现金流假设在年末发生；分数年回收期只有补充“年内均匀实现”等插值假设才成立，图中分数值作为估算另列。",
 exercise:"计算原题普通回收期。加设10%贴现率后，到哪一年末回收？把第四年现金流改为0，两种评价怎样变化？",
 hint:"普通回收期只累加金额；折现回收期先折现再累加。观察回收期之后的现金流。",
 answer:"普通回收期第3年末；10%下到第4年末才覆盖，若年内线性插值估算约3.93280年，NPV=229.49252元。第四年改0后，普通回收期仍为3年，但4年内不能折现回收，NPV约−3185.57476元。",
 evaluate(s){const c=[-20000,8000,7000,5000,s.last],raw=M.payback(c),discount=M.payback(c,s.rate/100);return {plot:{xMin:0,xMax:4,xLabel:"年末时点",yLabel:"累计净额/元",series:[{name:"普通累计",points:raw.cumulative.map((v,t)=>[t,v])},{name:"折现累计",points:discount.cumulative.map((v,t)=>[t,v])}]},headers:["年末","普通累计/元","折现累计/元"],rows:raw.cumulative.map((v,t)=>[t,money(v),money(discount.cumulative[t])]),result:`<p>普通回收：第 <strong>${raw.end} 年末</strong>。折现回收：<strong>${discount.end===null?"4年内未回收":"第"+discount.end+"年末"}</strong>。</p><p>线性插值估算 ${discount.fraction===null?"不适用":money(discount.fraction,5)+"年"}；NPV ${money(M.npv(c,s.rate/100))} 元。</p>`};}
},
{
 id:"decision/profile",group:"03 IRR与项目选择",title:"IRR是曲线在哪里过零？",source:"题库6第27题的延伸；题库5第41题条件辨析",
 question:"固定项目现金流，改变资金机会成本。IRR会跟着所选贴现率移动吗？",
 controls:[{...range("rate","资金机会成本",0,40,.1,12,"%"),precise:true}],
 presets:[{label:"原题12%",values:{rate:12}},{label:"精确IRR",values:{rate:18.002414496631924}},{label:"提高到25%",values:{rate:25}}],
 note:"本题是先投入、后续非负流入的常规投资型现金流，在r>−1范围NPV单调下降且只有一个IRR。IRR由现金流决定，机会成本用于评价。NPV>0与IRR>r等价需要这些条件，不能套到所有现金流。",
 exercise:"不用改变现金流，分别选择12%与25%。NPV、IRR、投资判断中哪些改变？",
 hint:"图上的整条曲线只由现金流决定；选定机会成本只改变曲线上的观察点。",
 answer:"IRR仍为18.00241450%。12%时NPV=47777.62023元，为正；25%时NPV为负。IRR不随用于评价的贴现率改变；若改变现金流，整条曲线及IRR才会改变。",
 evaluate(s){const c=[-312700,...Array(5).fill(100000)],v=M.npv(c,s.rate/100),irr=M.conventionalIRR(c);return {plot:{xMin:0,xMax:40,xLabel:"贴现率/%",yLabel:"净现值/元",marker:[s.rate,v],zeroMarkers:[irr*100],series:[{name:"固定现金流的NPV",points:line(x=>M.npv(c,x/100))}]},rows:[["所选机会成本",pct(s.rate/100)],["唯一IRR",pct(irr)],["当前NPV/元",money(v)]],result:`<p>IRR固定为 <strong>${pct(irr)}</strong>；当前NPV为 <strong>${money(v)} 元</strong>。</p>`};}
},
{
 id:"decision/compare",group:"03 IRR与项目选择",title:"40%的项目一定胜过25%吗？",source:"原创同期限项目；用于解释题库5第41题的适用边界",
 question:"A投入100、一年后回收140；B投入1000、一年后回收1250。机会成本相同，该选谁？",
 controls:[range("rate","相同风险的机会成本",0,45,1,10,"%"),select("relation","项目关系",[["exclusive","互斥，只能选一个"],["independent","独立，可同时选择"]],"exclusive"),range("budget","可用初始预算",0,1500,50,1500," 万元")],
 presets:[{label:"互斥，预算充足",values:{rate:10,relation:"exclusive",budget:1500}},{label:"独立，可同时投",values:{relation:"independent"}},{label:"预算只有150",values:{relation:"independent",budget:150}},{label:"机会成本30%",values:{rate:30}}],
 note:"两个项目均一年、相同风险、无其他相互影响，单位万元。保留“暂不投资”选项；受预算约束时在可行组合中比较NPV。多项目资本约束问题通常需组合选择，不能普遍按IRR排序。",
 exercise:"预算充足且互斥、r=10%时选哪个？如果两者独立呢？只把预算降到150呢？",
 hint:"分别计算金额增量，再检查能否同时选、是否付得起。",
 answer:"A的IRR=40%，NPV=27.27273；B的IRR=25%，NPV=136.36364。互斥且预算足够选B；独立且预算≥1100，两者都选，NPV合计163.63636；预算150时仅A可行。增量B−A为(−900,1110)，交叉利率23.33333%。",
 evaluate(s){const v=M.choose(s.rate/100,s.relation,s.budget);return {plot:{xMin:0,xMax:45,xLabel:"机会成本/%",yLabel:"NPV/万元",series:[{name:"项目A",points:line(x=>M.npv([-100,140],x/100),0,45)},{name:"项目B",points:line(x=>M.npv([-1000,1250],x/100),0,45)}]},headers:["项目","IRR","当前NPV/万元"],rows:[["A", "40%",money(v.values[0])],["B","25%",money(v.values[1])],["交叉利率","23.33333%","B−A的IRR"]],result:`<p>当前可行选择：<strong>${v.best.name}</strong>。</p><p>所需投入 ${money(v.best.cost)} 万元，净现值 ${money(v.best.value)} 万元。</p>`};}
},
{
 id:"decision/multiple",group:"03 IRR与项目选择",title:"两个IRR，应该拿哪一个判断？",source:"原创条件辨析；防止把题库5第41题规则绝对化",
 question:"项目以后还要支付清理费用，现金流出现负、正、负，NPV不再一定单调。",
 controls:[select("pattern","现金流结构",[["two","投资与清理：(−100,230,−132)"],["none","无实数IRR：(−100,50,−10)"],["finance","融资型：(100,−110)"]],"two"),range("rate","评价贴现率",0,40,1,15,"%")],
 presets:[{label:"双IRR，r=15%",values:{pattern:"two",rate:15}},{label:"双IRR，r=25%",values:{rate:25}},{label:"没有IRR",values:{pattern:"none"}},{label:"融资型，r=15%",values:{pattern:"finance"}}],
 note:"单位万元，各现金流位于整数年末，t₀为今天。这里直接按已给风险匹配贴现率计算NPV。符号多次变化可能产生多个IRR，不保证一定有多个实根。单个IRR数值或Excel的一次求根不能替代完整判断。",
 exercise:"对(−100,230,−132)计算10%、15%、20%、25%时NPV。为什么“r小于某一个IRR就投”会出错？",
 hint:"乘以(1+r)²后求二次方程，并看两个根之间与外侧的符号。",
 answer:"IRR为10%与20%；NPV在两根处为0，15%时0.18904，25%时−0.48万元，只有10%<r<20%时NPV为正。融资型(100,−110)在r>10%时NPV反而为正。无实数IRR例可照常算NPV。",
 evaluate(s){const flows={two:[-100,230,-132],none:[-100,50,-10],finance:[100,-110]}[s.pattern],roots=M.shortIRRs(flows),v=M.npv(flows,s.rate/100);return {plot:{xMin:0,xMax:40,xLabel:"贴现率/%",yLabel:"NPV/万元",marker:[s.rate,v],zeroMarkers:roots.map(r=>r*100).filter(r=>r>=0&&r<=40),series:[{name:"NPV曲线",points:line(x=>M.npv(flows,x/100))}]},rows:[["现金流",flows.join("，")],["r>−1的实数IRR",roots.length?roots.map(r=>pct(r)).join("；"):"无"],["当前NPV",money(v,5)]],result:`<p>实数IRR：<strong>${roots.length?roots.map(r=>pct(r,2)).join("、"):"无"}</strong>。</p><p>当前NPV ${money(v,5)} 万元；按当前条件判断，不强选一个IRR。</p>`};}
},
{
 id:"paper/wacc",group:"04 国际纸业综合案例",title:"先确定案例的贴现率",source:"Excel · Cost of Capital E17:E33、G18:J28；市场资料标2006年12月",
 question:"500百万股应乘每股市价24美元，还是账面值5美元？",
 controls:[select("basis","权益估值口径",[["market","市价24美元，原表正确权重"],["book","误用账面值5美元，对照错误"]],"market"),range("beta","股票Beta",.5,1.8,.1,1.1,"")],
 presets:[{label:"原表市值权重",values:{basis:"market",beta:1.1}},{label:"误用账面权益",values:{basis:"book"}},{label:"只把Beta改为1.2",values:{beta:1.2}}],
 note:"原表：债务500+2500=3000百万美元，按表以其余额近似市值；股数500百万股，税率40%，10年国债4.60%、A级公司债5.78%、市场溢价6%。原表把全部债务统一采用A级长期报价，是案例简化，不是当前市场数据。公司WACC用于项目还需风险和资本结构适配。",
 exercise:"算债务和权益权重、CAPM权益成本、两项WACC贡献，并保留完整9.6536%供后续使用。",
 hint:"股数×市场价格求E。税只进入债务成本项一次。",
 answer:"D=3000、E=12000、V=15000百万美元；wD=20%、wE=80%。Ke=4.6%+1.1×6%=11.2%；Kd税后=5.78%×60%=3.468%。WACC=0.2×3.468%+0.8×11.2%=9.6536%。表中NOPAT现金流另用千美元，两者不可把金额直接混加。",
 evaluate(s){const w=M.wacc(s.basis==="market"?24:5,s.beta);return {bars:bar(["债务贡献","权益贡献","合计"],[w.debtPart*100,w.equityPart*100,w.rate*100],"百分点","WACC组成"),rows:[["债务/百万美元",money(w.debt)],["权益/百万美元",money(w.equity)],["债务权重",pct(w.wd)],["权益权重",pct(w.we)],["权益成本",pct(w.ke)],["税后债务成本",pct(.0578*.6)]],result:`<p>${s.basis==="book"?"<span class='warning'>误用账面权重的对照结果：</span>":"按原表市值权重："}<strong>${pct(w.rate,4)}</strong>。</p><p>后续现金流表同时存在9.65%与9.6536%两种引用，需分别复现。</p>`};}
},
{
 id:"paper/flows",group:"04 国际纸业综合案例",title:"沿着七个时点，重建整张现金流表",source:paperSource,
 question:"先定位年份，再把NOPAT、折旧、资本支出、营运资本和回收合成FCF。",
 controls:[select("mode","复现口径",[["base","Cash Flows原表：无增长、未扣处置税、9.65%"],["tax","只加入处置税，9.65%"],["both","通胀和处置税均加入，9.65%"],["full","通胀表B30：完整WACC 9.6536%"]],"base"),range("year","查看经营年份",2008,2013,1,2008," 年")],
 presets:[{label:"基础表2008年",values:{mode:"base",year:2008}},{label:"基础表2013年",values:{year:2013}},{label:"通胀表2013年",values:{mode:"full",year:2013}}],
 note:paperNote+" 基础表设备回收1800，通胀表扣处置税后1080。原案例文字缺失，不擅自把两个口径归结为同一个条件。",
 exercise:"基础表首年FCF为什么只有480？切到通胀表末年，重建7005.89881。",
 hint:"经营现金流再减本年新投入，最后一年另加设备与营运资本回收。",
 answer:"基础表2008：NOPAT−120+折旧3000−CapEx2000−ΔNWC400=480。通胀表2013：1843.46665+3000−21.64864+1080+1104.08080=7005.89881千美元。基础表NPV=1247.12955；通胀表按9.6536%为1483.10404。",
 evaluate(s){const p=M.paper(modes[s.mode]),r=p.rows[s.year-2008];return {bars:{...bar(["07","08","09","10","11","12","13"],p.flows,"千美元","各年FCF（2007—2013）"),yMin:-18000,yMax:9000},rows:[["查看年份",s.year],["NOPAT",money(r.nopat,5)],["加回折旧",money(r.depreciation)],["资本支出",money(-r.capex)],["NWC当期新增，流出",money(-r.change,5)],["设备税后/原表回收",money(r.salvage)],["NWC存量回收",money(r.recovery,5)],["本年FCF",money(r.fcf,5)]],result:`<p>${s.year} 年FCF：<strong>${money(r.fcf)} 千美元</strong>。</p><p>项目NPV ${money(p.npv,5)}，IRR ${pct(p.irr)}；贴现率 ${pct(modes[s.mode].rate,4)}。</p>`};}
},
{
 id:"inflation/changes",group:"05 通胀与口径一致",title:"净现值增加了，究竟是哪项改变？",source:"Excel · Cash Flows B32；Cash flows_inflation B30、C29:H29；独立拆分复算",
 question:"两张表的NPV相差235.97449，能否全部归因于2%通胀？",
 controls:[range("inflation","销售和节约额年增长率",0,5,.5,2,"%"),select("precision","最后一步的贴现率",[["full","完整9.6536%"],["rounded","仍用9.65%"]],"full")],
 presets:[{label:"拆分两张原表差异",values:{inflation:2,precision:"full"}},{label:"最后仍用9.65%",values:{precision:"rounded"}},{label:"增长率降到0",values:{inflation:0}}],
 note:"按顺序一次改变一项：①基础表；②只扣处置税；③再让收入、费用与节约额按给定增长率联动，折旧保持历史成本额；④最后改变贴现率精度。这里演示现金流假设变化，不主张通胀在所有项目上必定提高NPV。",
 exercise:"固定9.65%先算残值税影响，再算2%增长影响，最后把贴现率改为9.6536%。三项应加成多少？",
 hint:"别直接比较一次改了多项的两个终点；每次只改一个条件。",
 answer:"基础1247.12955→只扣处置税832.86222（−414.26733）→再加2%增长1485.38972（+652.52750）→完整WACC1483.10404（−2.28568）。总变化235.97449千美元。原通胀表第29行逐期现值使用9.65%，B30的命名WACC使用9.6536%，两者并非同一精度。",
 evaluate(s){const cases=[M.paper(modes.base),M.paper(modes.tax),M.paper({...modes.both,inflation:s.inflation/100}),M.paper({...modes.both,inflation:s.inflation/100,rate:s.precision==="full"?.096536:.0965})],v=cases.map(p=>p.npv);return {bars:bar(["基础","扣处置税","再加增长","最后利率"],v,"千美元","各口径NPV"),headers:["步骤","NPV/千美元","比上一步变化"],rows:v.map((n,i)=>[["基础","处置税","收入与节约增长","利率精度"][i],money(n,5),i?money(n-v[i-1],5):"起点"]),result:`<p>最终NPV <strong>${money(v[3],5)}</strong>，总变化 <strong>${money(v[3]-v[0],5)}</strong> 千美元。</p><p>先区分条件，再解释变化的原因。</p>`};}
},
{
 id:"inflation/real",group:"05 通胀与口径一致",title:"名义与实际，两条路算同一个价值",source:"Excel通胀表的现金流；名义/实际等价转换为原创教学扩展",
 question:"把每一笔名义现金流都换成t₀购买力，再用实际利率，会得到什么？",
 controls:[range("inflation","统一价格指数年增长率",0,5,.5,2,"%"),select("pair","观察的折现配对",[["matched","名义配名义；实际配实际"],["wrong","错误对照：实际现金流配名义利率"]],"matched")],
 presets:[{label:"一致配对，2%",values:{inflation:2,pair:"matched"}},{label:"只把配对搞错",values:{pair:"wrong"}},{label:"零通胀",values:{inflation:0}}],
 note:"本图固定完整名义WACC=9.6536%，对所生成的完整名义FCF逐期除以(1+π)^t，换成t₀购买力；实际利率=(1+名义利率)/(1+π)−1。设备投资、税款、折旧税盾与回收均包含在完整FCF中。原表保持部分金额不变，不能据此把整张表直接命名为“实际现金流表”。",
 exercise:"π=2%时求实际贴现率，并比较两种正确NPV。若只把实际现金流配上名义贴现率，为什么不再等价？",
 hint:"证明每期的两个分母乘积相等，而不是只对销售额做通胀调整。",
 answer:"实际利率=1.096536/1.02−1=7.50352941%。名义FCF配9.6536%、完整FCF逐期平减后配7.50352941%，NPV都为1483.10404千美元。错误混搭重复扣除了通胀影响；在本例下估值变低，不是另一种正确估值方法。",
 evaluate(s){const pi=s.inflation/100,p=M.paper({inflation:pi}),real=p.flows.map((v,t)=>v/(1+pi)**t),rr=1.096536/(1+pi)-1,correct=M.npv(real,rr),wrong=M.npv(real,.096536);return {headers:["时点","名义FCF","t₀购买力FCF"],rows:p.flows.map((v,t)=>[t,money(v),money(real[t])]),bars:{labels:["07","08","09","10","11","12","13"],series:[{name:"名义FCF",values:p.flows},{name:"完整平减后FCF",values:real}],yLabel:"千美元"},result:`<p>实际利率 <strong>${pct(rr)}</strong>。</p><p>名义路径 ${money(p.npv,5)}；正确实际路径 ${money(correct,5)}。</p>${s.pair==="wrong"?`<p class="warning">错误混搭 ${money(wrong,5)} 千美元。</p>`:""}`};}
},
{
 id:"risk/sensitivity",group:"06 假设、风险与边际",title:"哪个假设改变，项目会过零？",source:"题库5第44题；基于Excel完整通胀表的原创敏感性演示",
 question:"一次只改销售、节约额、生产成本率或资本支出，追踪NPV的变化。",
 controls:[select("variable","单独改变的条件",[["sales","销售收入水平"],["savings","运营节约额"],["production","生产成本率"],["capital","建设资本支出"]],"savings"),{...range("change","相对基准变化",-40,40,.1,0,"%"),precise:true}],
 presets:[{label:"基准节约额",values:{variable:"savings",change:0}},{label:"节约额减少20%",values:{change:-20}},{label:"生产成本率增加10%",values:{variable:"production",change:10}},{label:"资本支出增加10%",values:{variable:"capital",change:10}}],
 note:"基准π=2%、完整WACC=9.6536%。只改变一个输入，其会计关联项仍同步重算：销售影响变动费用和NWC；资本支出影响折旧和10%处置收入；生产成本率“增加10%”指75%×1.10=82.5%，不是加10个百分点。敏感性变化不自带发生概率。",
 exercise:"仅将运营节约额降20%，NPV正负是否改变？使NPV恰为0的节约额最低约是基准的多少？",
 hint:"每次重新计算经营现金流，再找曲线与零轴的交点。",
 answer:"临界节约额约为基准的83.22658%，允许下降约16.77342%；降20%将使NPV为负。销售水平临界约67.50403%，生产成本率临界约81.09708%，资本支出临界约基准112.43917%；都依赖本图其他条件固定。",
 evaluate(s){const key=s.variable,base=key==="production"?.75:1,calc=x=>M.paper({[key]:base*(1+x/100)}).npv,v=calc(s.change),zero=M.root(calc,-60,60);return {plot:{xMin:-40,xMax:40,zeroMarkers:[zero],xLabel:"相对基准变化/%",yLabel:"NPV/千美元",marker:[s.change,v],series:[{name:"单因素NPV",points:line(calc,-40,40)}]},rows:[["当前输入",key==="production"?pct(base*(1+s.change/100)):pct(1+s.change/100,2)+"（基准=100%）"],["当前NPV",money(v,5)],["理论过零变化",zero===null?"所查范围内未找到":money(zero,5)+"%"],["其余条件","固定，关联现金流重算"]],result:`<p>当前NPV <strong>${money(v)} 千美元</strong>。</p><p>过零变化 ${zero===null?"所查范围内未找到":money(zero,5)+"%"}；这不是该变化的发生概率。</p>`};}
},
{
 id:"risk/scenarios",group:"06 假设、风险与边际",title:"几项假设一起变，结果如何分布？",source:"题库6第14题、题库5第44题；概率与组合全部为原创演示",
 question:"低、中、高三个经营情境同时改变销售、节约额和生产成本率。",
 controls:[range("bad","低情境主观概率",0,50,5,25,"%"),range("good","高情境主观概率",0,50,5,25,"%")],
 presets:[{label:"25% / 50% / 25%",values:{bad:25,good:25}},{label:"提高低情境权重",values:{bad:50,good:25}},{label:"不给低情境权重",values:{bad:0,good:25}}],
 note:"低：销售与节约均90%、生产成本率78%；中：100%、100%、75%；高：110%、110%、72%。π、税率和WACC固定为完整案例口径。中情境概率=1−低−高；滑杆范围保证非负。概率是假设，不能由敏感性曲线推导；概率加权结果不是严格风险定价或风险中性估值证明。",
 exercise:"先算三种NPV，再用25%、50%、25%求加权值。加权值为正是否意味着每个情境都赚钱？",
 hint:"保留低情境的负值；把各NPV乘相应概率后相加。",
 answer:"低−514.26135、中1483.10404、高3626.41831千美元；25/50/25加权为1519.59126千美元，低情境仍亏损。提高低情境权重会降低加权结果。真实概率和风险贴现率需要额外证据。",
 evaluate(s){const v=[M.paper({sales:.9,savings:.9,production:.78}).npv,M.paper().npv,M.paper({sales:1.1,savings:1.1,production:.72}).npv],p=[s.bad/100,1-(s.bad+s.good)/100,s.good/100],weighted=v.reduce((a,n,i)=>a+n*p[i],0);return {bars:bar(["低","中","高"],v,"千美元","情境NPV"),headers:["情境","假设概率","NPV/千美元"],rows:v.map((n,i)=>[["低","中","高"][i],pct(p[i],0),money(n,5)]),result:`<p>按所设概率加权：<strong>${money(weighted,5)} 千美元</strong>。</p><p>概率加权不能消除某个情境下的损失。</p>`};}
},
{
 id:"risk/marginal",group:"06 假设、风险与边际",title:"投资到哪里，边际条件才合适？",source:"题库1 单选第18题；连续曲线为原创示意",
 question:"资金投入可连续拆分时，下一小笔投入的回报与成本怎样比较？",
 controls:[range("amount","当前连续投入量",0,800,20,400," 万元"),range("shift","边际资金成本整体上移",0,6,1,0," 个百分点")],
 presets:[{label:"原示意交点400",values:{amount:400,shift:0}},{label:"当前投入200",values:{amount:200}},{label:"成本上移3点",values:{amount:300,shift:3}}],
 note:"原创函数MRR=20−0.02I、MCC=8+0.01I+上移量，纵轴为百分率。相同期限、风险可比、连续可分，边际回报递减、边际成本递增，且在可行内点时有MRR=MCC。离散、互斥、有预算约束项目需直接比较可行方案，不要求恰好相等。",
 exercise:"求原示意交点；成本曲线上移3个百分点后交点是多少？若只能选整台设备，为什么不能硬套等式？",
 hint:"先解两条函数相等，再检查内点和连续可分的前提。",
 answer:"20−0.02I=8+0.01I得I=400。上移3点后I=300。离散项目可能没有相等点，应在可行方案中比较净价值，而不是插出一台无法购买的分数设备。",
 evaluate(s){const mr=20-.02*s.amount,mc=8+.01*s.amount+s.shift,opt=(12-s.shift)/.03;return {plot:{xMin:0,xMax:800,xLabel:"连续投入/万元",yLabel:"边际率/%",marker:[s.amount,mr],series:[{name:"MRR",points:[[0,20],[800,4]]},{name:"MCC",points:[[0,8+s.shift],[800,16+s.shift]]}]},rows:[["当前MRR",money(mr,2)+"%"],["当前MCC",money(mc,2)+"%"],["内点交点I",money(opt)],["边际差",money(mr-mc,2)+"个百分点"]],result:`<p>本示意交点 <strong>${money(opt)} 万元</strong>。</p><p>${Math.abs(mr-mc)<1e-7?"当前位于交点。":mr>mc?"当前下一小笔投入的边际回报高于成本。":"当前边际成本高于边际回报。"}</p>`};}
}
];

if(typeof module==="object" && module.exports) module.exports=scenes;
else window.investmentScenes=scenes;
})();
