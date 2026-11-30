"use strict";
const InvestmentModels={
  npv(flows,rate){return flows.reduce((sum,value,t)=>sum+value/(1+rate)**t,0);},
  root(fn,low,high){
    let a=fn(low),b=fn(high);if(!Number.isFinite(a)||!Number.isFinite(b)||a*b>0)return null;
    for(let i=0;i<120;i++){const mid=(low+high)/2,value=fn(mid);if(a*value<=0)high=mid;else{low=mid;a=value;}}
    return (low+high)/2;
  },
  conventionalIRR(flows){return this.root(rate=>this.npv(flows,rate),-.9,5);},
  payback(flows,rate=0){
    let total=flows[0];const cumulative=[total];let end=null,fraction=null;
    for(let t=1;t<flows.length;t++){const value=flows[t]/(1+rate)**t,previous=total;total+=value;cumulative.push(total);if(end===null&&total>=-1e-8){end=t;fraction=t-1-previous/value;}}
    return {cumulative,end,fraction};
  },
  wacc(price=24,beta=1.1,tax=.4){
    const debt=3000,equity=500*price,total=debt+equity,wd=debt/total,we=equity/total,kd=.0578,ke=.046+beta*.06;
    return {debt,equity,total,wd,we,kd,ke,debtPart:wd*kd*(1-tax),equityPart:we*ke,rate:wd*kd*(1-tax)+we*ke};
  },
  paper(options={}){
    const p={inflation:.02,salvageTax:true,rate:.096536,sales:1,savings:1,production:.75,admin:.05,working:.1,capital:1,tax:.4,credit:true,...options};
    let prior=0;const flows=[-16000*p.capital],rows=[];
    for(let t=1;t<=6;t++){
      const sales=(t===1?4000:10000)*(1+p.inflation)**(t-1)*p.sales;
      const savings=(t===1?2000:3500)*(1+p.inflation)**(t-1)*p.savings;
      const depreciation=3000*p.capital,ebit=sales*(1-p.production-p.admin)+savings-depreciation;
      const taxes=p.tax*(p.credit?ebit:Math.max(0,ebit)),nopat=ebit-taxes,ocf=nopat+depreciation;
      const nwc=p.working*sales,change=nwc-prior;prior=nwc;
      const capex=t===1?2000*p.capital:0,salvage=t===6?1800*p.capital*(p.salvageTax?1-p.tax:1):0,recovery=t===6?nwc:0;
      const fcf=ocf-capex-change+salvage+recovery;flows.push(fcf);
      rows.push({t,year:2007+t,sales,savings,depreciation,ebit,taxes,nopat,ocf,nwc,change,capex,salvage,recovery,fcf});
    }
    return {flows,rows,npv:this.npv(flows,p.rate),irr:this.conventionalIRR(flows)};
  },
  shortIRRs(flows){
    if(flows.length===2)return [-flows[1]/flows[0]-1].filter(r=>r>-1);
    const [a,b,c]=flows,discriminant=b*b-4*a*c;
    if(discriminant<0)return [];
    return [...new Set([(-b+Math.sqrt(discriminant))/(2*a)-1,(-b-Math.sqrt(discriminant))/(2*a)-1])].filter(r=>r>-1).sort((a,b)=>a-b);
  },
  choose(rate,relation,budget){
    const cash=[[-100,140],[-1000,1250]],values=cash.map(c=>this.npv(c,rate));
    const feasible=[{name:"暂不投资",cost:0,value:0},...values.map((value,i)=>({name:["A","B"][i],cost:[100,1000][i],value}))];
    if(relation==="independent")feasible.push({name:"A 与 B",cost:1100,value:values[0]+values[1]});
    return {values,best:feasible.filter(x=>x.cost<=budget).sort((a,b)=>b.value-a.value)[0]};
  }
};
if(typeof module!=="undefined")module.exports=InvestmentModels;
