(() => {
  'use strict';
  const normalSample = [11,13,9,8,9];
  const poissonSample = [3,2,0,5,4,3,1,0,2,0];
  function sampleStats(values) {
    const n=values.length, total=values.reduce((s,x)=>s+x,0), mean=total/n;
    const deviations=values.map(x=>x-mean), squares=deviations.map(x=>x*x);
    const ss=squares.reduce((s,x)=>s+x,0);
    return {n,total,mean,deviations,squares,ss,variance:ss/(n-1)};
  }
  const normal = sampleStats(normalSample), poisson = sampleStats(poissonSample);
  const frame = {left:36,right:300,top:14,bottom:136};
  function scale(x, low, high, start, end) { return start+(x-low)*(end-start)/(high-low); }
  function coordinates(x,y,axes) {
    return [scale(x,...axes.x,frame.left,frame.right),scale(y,...axes.y,frame.bottom,frame.top)];
  }
  function weightVariance(a) { return a*a/2+(1-a)**2; }
  function poissonLikelihood(lambda) {
    if (lambda===0) return 0;
    return Math.exp(poisson.total*Math.log(lambda/poisson.mean)-poisson.n*(lambda-poisson.mean));
  }
  const sliders = {
    weights: {
      axes:{x:[0,1],y:[0,1.05]}, max:60, initial:40, toX:tick=>tick/60, curve:weightVariance,
      read(tick) {
        const a=tick/60, value=weightVariance(a);
        const reduced=tick===40?'2/3':tick===30?'1/2':Number(a.toFixed(3)).toString();
        return {x:a,y:value,value:reduced,reading:value.toFixed(4),detail:tick===40?'在题给估计量族内取最小值 1/3。':'六个权重之和为 1，估计量仍然无偏。',
          cells:[a/2,a/2,(1-a)/2,(1-a)/2,(1-a)/2,-(1-a)/2].map(w=>(Math.abs(w)<1e-9?0:w).toFixed(3))};
      }
    },
    likelihood:{
      axes:{x:[0,5],y:[0,1.05]}, max:50, initial:20, toX:tick=>tick/10, curve:poissonLikelihood,
      read(tick) {
        const x=tick/10, y=poissonLikelihood(x);
        return {x,y,value:x.toFixed(1),reading:y<0.0001?'< 0.0001':y.toFixed(4),
          detail:tick===20?'样本均值 20 ÷ 10 = 2，曲线在这里达到峰值。':'相对似然等于候选参数的似然除以峰值处的似然。'};
      }
    }
  };
  const critical = {
    90:{t:2.131846786336,low:0.710723021397,high:9.487729036781},
    95:{t:2.776445105198,low:0.484418557088,high:11.143286781878},
    99:{t:4.604094871416,low:0.206989093496,high:14.860259000560}
  };
  function interval(level, target) {
    const q=critical[level];
    if(target==='mu'){
      const half=q.t*Math.sqrt(normal.variance/normal.n);
      return [normal.mean-half,normal.mean+half];
    }
    return [normal.ss/q.high,normal.ss/q.low];
  }
  function binomialMass(n,k,p) {
    if(k<0||k>n)return 0;
    let choose=1;
    for(let j=1;j<=Math.min(k,n-k);j++) choose=choose*(n-j+1)/j;
    return choose*p**k*(1-p)**(n-k);
  }
  function crossTable(rows) {
    const sums=rows.map(row=>row.reduce((a,b)=>a+b,0));
    const cols=rows[0].map((_,i)=>rows.reduce((s,row)=>s+row[i],0));
    const n=sums.reduce((s,v)=>s+v,0);
    const expected=rows.map((row,i)=>row.map((_,j)=>sums[i]*cols[j]/n));
    const terms=rows.map((row,i)=>row.map((v,j)=>(v-expected[i][j])**2/expected[i][j]));
    return {sums,cols,n,expected,terms,total:terms.flat().reduce((a,b)=>a+b,0)};
  }
  const api={normalSample,normal,poissonSample,poisson,sampleStats,frame,coordinates,scale,
    sliders,weightVariance,poissonLikelihood,critical,interval,binomialMass,crossTable};
  if(typeof module==='object' && module.exports)module.exports=api;
  else window.ProbabilityStatModel=api;
})();
