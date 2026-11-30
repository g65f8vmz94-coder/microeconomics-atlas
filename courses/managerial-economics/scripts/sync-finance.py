"""Build six website units from reviewed financing manuscripts and explicit chart links."""
from pathlib import Path
import json,re,sys

root=Path(__file__).resolve().parents[1]
spec=[
("finance-time-value","把现金流放到同一天",["time/compound","time/discount","time/annuity","time/rates"],
 ["提前一年存入，取出时间不变，为什么多赚的不止5万元？","同样的未来流入，贴现率提高后今天值多少？","六次付款都提早一期，租买结论会改变吗？","保持一年后的本息相同，怎样换算利率报价？"],
 "下半学期原课件第二章，第8—30页。时间轴以第0年末为今天，第5年末存入、第15年末取出共10期。作业 I-3 明确第六年末残值为零、每年年末付租，另假设两种方案的使用效果及其他费用相同。开篇月付例补设同币种、月贴现率0.5%、一期后首付。年金利率为零时直接相加。中文作业第1页可核对113年复利和办公楼现金流，第4页 I-22 给出四年零息债、价格为面值的75%及每年12个计息期。题库6第27题已定位第3页，年末收款为明确补充。七套题库未经核实为本校期末原卷。",
 [("零息债券的两种年率","融资中文作业第4页 I-22。原题求每年12期的名义年率，本题另算有效年率。",[(4,"p1","按题设计算零息债报价")]),
  ("贴现率提高到18%，决策反转了吗？","题库6第27题的原创迁移，只将年贴现率改为18%。",[(2,"p2","按18%复算项目现值"),(2,"p3","查看项目IRR临界点"),(2,"p4","对比18.5%的负净现值")])]),
("finance-debt","债券价格与债务成本",["debt/price","debt/yield"],
 ["面值和票息相同，市场为什么愿付不同的价格？","成交价2250元怎样反推出债务资金成本？"],
 "课件第31—42页。年付例面值2000元、票面8%、剩余10年。估值在付息刚结束后，忽略发行费用、应计利息、违约和提前赎回，约定现金流足额支付。半年付息使用名义年YTM并同步换算期数、票息和单期收益率。税盾计算假定利息可抵扣且当期充分使用；30%税率为连接后续WACC的追加参数。中文作业第5页 II-4 给定发行价900美元、面值1000美元和边际税率38%。",
 [("半年付息债的税前与税后成本","融资中文作业第5页 II-4。原题问税后债务成本，本题逐步计算半年收益率与税前年成本。",[(2,"p1","按900元半年付息债复算")]),
  ("同为10%名义收益率，改成半年付息","课件第34—39页原例的原创迁移，改变付息与报价周期。",[(1,"p2","原例，10%年付"),(1,"p5","迁移，10%半年付")])]),
("finance-equity-value","股利增长与股票估值",["equity/growth","equity/stages"],
 ["5元是刚发的股利，还是下一次股利？","第5年起的永续股利，终值应放在哪个时点？"],
 "课件第43—52页。正的永续股利模型要求必要收益率大于永续增长率，并假设折现后的远期转售价趋零。固定增长原例D₁=5、g=5%、r=10%；两阶段第51—52页按展开式补明D₁=5及r=10%。第47页递推式已按相邻两期增长一次修正。中文原题第2页 I-10 只写年股息2.00美元。配套解答按D₀选C，若读作下一期D₁则得到选项B，原文没有指明支付时点。",
 [("年股利2美元，分别按D₀与D₁理解","融资中文作业第2页 I-10。配套完整解答按D₀选C，教学练习另检验D₁口径。",[(1,"p4","2美元为刚支付D₀"),(1,"p5","2美元为下一年D₁")]),
  ("后期永续增长率提高到6%","课件第50页原例的原创迁移，其他条件不变。",[(2,"p0","原例，后期增长5%"),(2,"p2","迁移，后期增长6%")])]),
("finance-capital-cost","从资金成本到WACC",["cost/equity","cost/wacc","cost/marginal"],
 ["题目给的12%，是市场总回报还是市场风险溢价？","债务、优先股和普通股各按多少市值加权？","旧债用于估权重，新筹资金该使用哪个报价？"],
 "课件第53—58、78—80页。WACC用于项目估值需经营风险、目标资本结构与现金流口径匹配。综合题按解答补设3.50元发行价也是当前普通股市价，分19期与20期计算；单凭今天刚付息不能确定剩余19期。债务税盾只计一次并假定可充分使用，普通股与优先股股利无该税盾。中文作业第5页 II-5 以新股发行价每股10美元估算权益市值。新增债务不超过250万美元时报价13.65%，突破后全部新债报价16%。税率迁移题固定所有市值与税前资金成本，属于条件比较。",
 [("筹资750万，是否超过新债额度？","融资中文作业第5页 II-5（Trumpit Resorts）。计算金额以万美元计，500万美元规模用于额外比较。",[(3,"p0","筹资750万的题设"),(3,"p1","降为500万，按13.65%发行")]),
  ("税率从30%降到20%","课件第78—80页的原创迁移，固定19期、市值和税前成本。",[(2,"p0","19期、税率30%"),(2,"p2","19期、税率20%")])]),
("finance-leverage","自制杠杆与MM定理",["leverage/replicate","leverage/mm","leverage/buyback"],
 ["同样自有500元，个人借钱能复制公司杠杆吗？","有税和无税各自如何比较有债与无债企业？","新增税盾的价值，是否计入回购后的权益？"],
 "课件第59—77页。复制例以元计，三种状态未给概率，逐状态比较即可；个人与公司借贷条件、交易可行性等相同才能精确复制。EBIT=2000例以万元计，假定固定永续债务、充分使用税盾并按债务成本折现、无财务困境或交易成本且经营风险不变。有税权益成本式在E>0范围使用。第75页另给D=E=5000、Ru=15%、Rd=10%、税率30%，与前例初始估值不同；4000为按原页给定金额代入，4300为计入新增永续税盾重估的补充条件。",
 [("借债回购后的两种权益处理","课件第75页原例，加上新增永续税盾重估的条件辨析。",[(3,"p0","重组前D=E=5000"),(3,"p1","原页给定权益4000"),(3,"p2","新增税盾重估后权益4300")]),
  ("个人借款利率提高到14%","课件第60—64页的原创迁移，公司利率及市价保持题设值。",[(1,"p0","借贷条件相同"),(1,"p3","个人利率改为14%")])]),
("finance-structure","税盾困境与融资顺序",["structure/tradeoff","structure/order"],
 ["税盾与困境成本同时增长，最优债务在哪？","内部现金增加后，还需要多少债务和股权？"],
 "课件第81—86页仅给理论示意，数值函数与金额均为原创演示。权衡图补设Vu=100、税率30%、困境成本现值aD²；图上显示相对100的价值增量，结果框显示总价值。练习1统一用亿元、a单位为亿元的倒数。优序例按100万元需求、可动用现金和新增债务容量分配，保持其他条件不变。内部资金有机会成本。市场时机讨论管理层的估值判断，判断可能有误；融资倾向同时受项目需求与债务容量约束。第84页标题与正文不符，第85页没有完整案例条件。",
 [("困境成本翻倍后的最优债务","原创演示，依课件第81—83页的定性关系设置函数。",[(1,"p0","原函数，债务20"),(1,"p1","原函数，债务30"),(1,"p2","原函数，债务40"),(1,"p3","系数翻倍，债务15")]),
  ("内部现金从40万增加到80万","原创演示，依课件第84页优序融资逻辑。",[(2,"p0","现金40万的资金分配"),(2,"p1","现金80万的资金分配")])])
]
counts=[5,5,3,2,6,2,6,3,3,3,3,4,3,3,4,4]
# Explicit per-chart counts, used to validate exact deep-link targets.
preset_counts={"time/compound":5,"time/discount":5,"time/annuity":3,"time/rates":2,"debt/price":6,"debt/yield":2,
 "equity/growth":6,"equity/stages":3,"cost/equity":3,"cost/wacc":3,"cost/marginal":3,"leverage/replicate":4,
 "leverage/mm":3,"leverage/buyback":3,"structure/tradeoff":4,"structure/order":4}
routes={c:(u,i+1) for u,_,charts,_,_,_ in spec for i,c in enumerate(charts)}
def clean(s):
    s=re.sub(r'\n---\s*(?=\n|$)', '\n', s)
    s=s.replace('（不剧透）','').replace('预览页中','图中')
    # Replace preparation-only chart codes with the corresponding reading link.
    for chart,(unit,step) in routes.items():
        s=s.replace(chr(96)+'#'+chart+chr(96),'[本步图表](#/lesson/'+unit+'?step='+str(step)+')')
    return s.strip()
def h3s(s):
    parts=re.split(r'^### (.+)\n',s,flags=re.M)
    return [(parts[i].strip(),parts[i+1].strip()) for i in range(1,len(parts),2)]

files=sorted((root/'content/finance-manuscripts').glob('*.md'))
assert len(files)==len(spec)
for file,(id,title,charts,questions,conditions,pspec) in zip(files,spec):
    text=file.read_text()
    sections=re.split(r'^## (.+)\n',text,flags=re.M)
    sections={sections[i].strip():sections[i+1] for i in range(1,len(sections),2)}
    lesson=h3s(sections['一、理解课'])
    intro=lesson[0][1]
    steps=[]
    for i,(heading,body) in enumerate(lesson[1:]):
        if i==0:body=intro+'\n\n'+body
        steps.append({"title":re.sub(r'^第.步：','',heading),"question":questions[i],"body":clean(body),"chart":"finance-"+charts[i].replace('/','-'),"tab":"base","variants":["base"]+["p"+str(n) for n in range(preset_counts[charts[i]])],"practiceNumber":min(i+1,2)})
    review=[{"title":re.sub(r'^\d+\.\s*','',head),"body":clean(body)} for head,body in h3s(sections['二、同节复习'])]
    if id=="finance-leverage":
        steps.append({"title":"借债回购的权益重估","question":questions[2],"body":review[1]["body"],"chart":"finance-leverage-buyback","tab":"base","variants":["base","p0","p1","p2"],"practiceNumber":1})
    practice=[]
    for (head,body),(ptitle,source,refs) in zip(h3s(sections['三、独立练习']),pspec):
        body=re.sub(r'^>.*\n','',body,flags=re.M).strip()
        question=body.split('<details>')[0]
        folds=re.findall(r'<details>\s*<summary>.*?</summary>\s*([\s\S]*?)</details>',body)
        assert len(folds)==2,(id,len(folds))
        practice.append({"title":ptitle,"source":source,"question":clean(question),"hint":clean(folds[0]),"answer":clean(folds[1]),"refs":[{"step":n,"tab":tab,"label":label} for n,tab,label in refs]})
    assert len(steps)==len(charts) and len(practice)==2,id
    result={"id":id,"title":title,"conditions":conditions,"steps":steps,"review":review,"practice":practice}
    output=root/'content'/f'{id}.json'
    rendered=json.dumps(result,ensure_ascii=False,indent=2)+'\n'
    if '--check' in sys.argv:
        assert output.read_text()==rendered,'Needs sync: '+id
    else:output.write_text(rendered)
print('Six financing units synchronized' if '--check' not in sys.argv else 'Financing manuscripts and website units match')
