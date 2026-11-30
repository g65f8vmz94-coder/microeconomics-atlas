const assert = require('node:assert/strict');
const M = require('../charts/investment-models.js');
const scenes = require('../charts/investment-scenes.js');

function near(actual, expected, tolerance = 1e-6) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual+' ≠ '+expected);
}
const full = M.paper();
const base = M.paper({inflation:0,salvageTax:false,rate:.0965});
const expectedFlows = [
  [-16000,480,3900,4500,4500,4500,7300],
  [-16000,480,3946,4612.92,4681.1784,4750.801968,7005.89881056]
];
for (const [i,model] of [base,full].entries()) {
  assert.equal(model.flows.length,7);
  model.flows.forEach((v,t) => near(v,expectedFlows[i][t]));
  near(M.npv(model.flows,model.irr),0);
}
near(base.npv,1247.12954698747);near(base.irr,.1173767381);
near(full.npv,1483.10403525323);near(full.irr,.12138237256);
near(full.rows[5].nwc,1104.0808032);near(full.rows[5].change,21.6486432);
near(full.rows[0].ocf,2880);near(M.paper({credit:false}).flows[1],400);
near(M.wacc().rate,.096536);near(M.wacc(5).rate,.069825454545);
near(M.wacc(24,1.2).rate,.101336);

const taxOnly = M.paper({salvageTax:true,inflation:0,rate:.0965});
const rounded = M.npv(full.flows,.0965);
near(taxOnly.npv-base.npv,-414.26732531);
near(rounded-taxOnly.npv,652.52749735);
near(full.npv-rounded,-2.28568377);near(M.npv(taxOnly.flows,.096536),830.67818359);
const real = full.flows.map((v,t)=>v/1.02**t);
const realRate = 1.096536/1.02-1;
near(real[6],6221.03765027);near(real[2]/(1+realRate)**2,3281.79381412);
near(real[6]/(1+realRate)**6,4030.19902652);
near(M.npv(real,realRate),full.npv);near(M.npv(real,.096536),164.70662223);
const five = [-312700,...Array(5).fill(100000)];
near(M.npv(five,.12),47777.62023450);near(M.npv(five,.18),17.10209419);
near(M.npv(five,.25),-43772);near(M.npv(five,.185),-3491.88947,1e-5);
near(M.conventionalIRR(five),.180024144966);
const payback = [-20000,8000,7000,5000,5000];
assert.equal(M.payback(payback).end,3);assert.equal(M.payback(payback,.1).end,4);
near(M.payback(payback,.1).fraction,3.9328);
assert.equal(M.payback([...payback.slice(0,-1),0],.1).end,null);
const twoRoots = M.shortIRRs([-100,230,-132]);
near(twoRoots[0],.1);near(twoRoots[1],.2);
assert.deepEqual(M.shortIRRs([-100,50,-10]),[]);
near(M.shortIRRs([100,-110])[0],.1);
assert.equal(M.choose(.1,'exclusive',1500).best.name,'B');
assert.equal(M.choose(.1,'independent',1500).best.name,'A 与 B');
assert.equal(M.choose(.1,'independent',150).best.name,'A');
const thresholds = {sales:.6750403019,savings:.8322658339,production:.8109708288,capital:1.1243917356};
for (const [key,input] of Object.entries(thresholds)) near(M.paper({[key]:input}).npv,0,.00001);
near(M.paper({savings:.8}).npv,-285.29422,.00001);
const low=M.paper({sales:.9,savings:.9,production:.78}).npv;
const high=M.paper({sales:1.1,savings:1.1,production:.72}).npv;
near(.25*low+.5*full.npv+.25*high,1519.59125537);
near(.5*low+.25*full.npv+.25*high,1020.24990790);

let stateCount=0;
assert.equal(scenes.length,15);
for (const scene of scenes) {
  const defaults=Object.fromEntries(scene.controls.map(c=>[c.id,c.value]));
  const variants = [
    {},...scene.presets.map(p=>p.values),
    ...scene.controls.flatMap(c=>(c.options?c.options.map(([value])=>value):[c.min,c.max]).map(value=>({[c.id]:value})))
  ];
  for(const patch of variants) {
    const view=scene.evaluate({...defaults,...patch});
    const values=view.plot?.series.flatMap(line=>line.points.flat())??view.bars.series.flatMap(b=>b.values);
    assert.ok(values.every(Number.isFinite),scene.id);
    assert.ok(view.rows.length && view.result,scene.id);
    assert.doesNotMatch(JSON.stringify(view),/NaN|Infinity|undefined/);
    stateCount++;
  }
}
console.log('15 个投资图表，'+stateCount+' 个模型状态。工作簿两表、折现配对、项目选择及风险临界值全部通过。');
