(function(){
  "use strict";
  const colors=["#28644f","#ad5e3a","#3c658a","#7b5b85"];
  const fmt=(v,d=2)=>Number(v).toLocaleString("zh-CN",{minimumFractionDigits:d,maximumFractionDigits:d});
  const bases = s => Object.assign({},s.defaults,Object.fromEntries(s.controls.map(c=>[c.id,c.value])));
  const keyFor=(scene,index)=>"p"+index;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function mount(root,scene,initial,remember){
    root.classList.add("finance-chart");
    root.innerHTML='<div class="finance-presets"></div><div class="finance-controls"></div><canvas role="img"></canvas><div class="finance-legend"></div><div class="result finance-result" aria-live="polite" aria-atomic="true"></div><div class="finance-readings"></div><div class="finance-formula"></div><p class="game-lead finance-task" tabindex="-1"></p><details class="finance-hint"><summary>看一步提示</summary><p></p></details><details class="finance-answer"><summary>核对本图推导</summary><p></p></details>';
    const $=s=>root.querySelector(s);
    let state=bases(scene),active="base",visual;
    $(".finance-presets").innerHTML=(scene.presets||[]).map((p,i)=>'<button type="button" data-finance-preset="'+i+'">'+esc(p.label)+'</button>').join("");
    $(".finance-controls").innerHTML=scene.controls.map(c=>{
      const id="finance-"+c.id;
      if(c.options)return '<label for="'+id+'">'+esc(c.label)+'<select data-control="'+c.id+'" id="'+id+'">'+c.options.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join("")+'</select></label>';
      return '<label for="'+id+'"><span>'+esc(c.label)+' <strong data-value="'+c.id+'"></strong></span><input data-control="'+c.id+'" id="'+id+'" type="range" min="'+c.min+'" max="'+c.max+'" step="'+(c.precise?'any':c.step)+'"></label>'+
        (c.precise?'<label class="finance-precise">精确输入（%）<input type="number" inputmode="decimal" data-number="'+c.id+'" min="'+c.min+'" max="'+c.max+'" step="any"></label>':"");
    }).join("");
    $(".finance-formula").innerHTML=scene.formula||"";
    $(".finance-task").textContent=scene.exercise;
    $(".finance-hint p").textContent=scene.hint;
    $(".finance-answer p").textContent=scene.answer;
    function sync(){
      for(const c of scene.controls) $('[data-control="'+c.id+'"]').value=state[c.id];
      for(const el of root.querySelectorAll("[data-number]"))el.value=state[el.dataset.number];
    }
    function update(){
      for(const c of scene.controls){
        if(c.options)continue;
        const digits=c.unit===" 年"?String(state[c.id]):Number(state[c.id]).toLocaleString("zh-CN",{maximumFractionDigits:5});
        const value=digits+(c.unit||"");
        $('[data-value="'+c.id+'"]').textContent=value;
        $('[data-control="'+c.id+'"]').setAttribute("aria-valuetext",value);
      }
      for(const b of root.querySelectorAll("[data-finance-preset]")){
        const p=scene.presets[Number(b.dataset.financePreset)];
        b.setAttribute("aria-pressed",Object.entries(Object.assign(bases(scene),p.values)).every(([k,v])=>String(state[k])===String(v))?"true":"false");
      }
      visual=scene.evaluate(state);
      $(".finance-result").innerHTML=visual.result;
      const headers=visual.headers||["读数","数值"];
      $(".finance-readings").innerHTML='<table class="finance-table cols-'+headers.length+'"><caption>当前参数下的逐项读数</caption><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+visual.rows.map(row=>'<tr>'+row.map((v,i)=>i===0?'<th scope="row">'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
      const series=visual.plot?.series||visual.bars.series;
      $(".finance-legend").innerHTML=series.map((s,i)=>'<span><i style="background:'+colors[i]+'"></i>'+esc(s.name)+'</span>').join("");
      root.dataset.state=JSON.stringify(state);
      draw();
    }
    function selectPreset(key,force=false){
      const index=/^p\d+$/.test(key)?Number(key.slice(1)):-1;
      const p=scene.presets?.[index];
      if(key!=="base"&&!p)return;
      if(active===key&&!force)return;
      active=key;state=Object.assign(bases(scene),p?.values);
      root.dataset.tab=key;sync();update();remember(key);
      root.dispatchEvent(new Event("gamecasechange",{bubbles:true}));
    }
    root.addEventListener("input",e=>{
      const id=e.target.dataset.control||e.target.dataset.number;
      if(!id)return;
      const c=scene.controls.find(c=>c.id===id);
      let value=c.options?e.target.value:Number(e.target.value);
      if(!c.options&&(e.target.value===""||!Number.isFinite(value)||value<c.min||value>c.max))return;
      state[id]=value;
      if(e.target.dataset.number)$('[data-control="'+id+'"]').value=value;
      else {const n=$('[data-number="'+id+'"]');if(n)n.value=value;}
      update();
    });
    root.addEventListener("click",e=>{
      const b=e.target.closest("[data-finance-preset]");
      if(b)selectPreset(keyFor(scene,Number(b.dataset.financePreset)),true);
    });
    function draw(){
      if(!visual)return;
      const canvas=$("canvas"),box=canvas.getBoundingClientRect(),dpr=devicePixelRatio||1;
      if(box.width===0)return;
      canvas.width=Math.round(box.width*dpr);canvas.height=Math.round(box.height*dpr);
      const ctx=canvas.getContext("2d");ctx.scale(dpr,dpr);
      const w=box.width,h=box.height,left=57,right=15,top=30,bottom=44,plotW=w-left-right,plotH=h-top-bottom;
      const graph=visual.plot,bars=visual.bars,all=graph?graph.series.flatMap(s=>s.points.map(p=>p[1])):bars.series.flatMap(s=>s.values);
      let low=Math.min(0,...all),high=Math.max(...all,1);
      const span=high-low;high+=span*.08;if(low<0)low-=span*.08;
      const axis=graph||bars;
      low=axis.yMin??low;high=axis.yMax??high;
      const y=v=>top+plotH*(1-(v-low)/(high-low));
      const short=v=>axis.yLabel.includes("千美元")?fmt(v,Math.abs(v)<10?1:0):Math.abs(v)>=1e12?v.toExponential(1):Math.abs(v)>=1e8?fmt(v/1e8,1)+"亿":Math.abs(v)>=10000?fmt(v/10000,1)+"万":fmt(v,Math.abs(v)<10?1:0);
      ctx.font="12px sans-serif";ctx.textBaseline="middle";
      for(let i=0;i<=4;i++){
        const value=low+(high-low)*i/4,py=y(value);
        ctx.strokeStyle="#dce2d6";ctx.beginPath();ctx.moveTo(left,py);ctx.lineTo(w-right,py);ctx.stroke();
        ctx.fillStyle="#40584a";ctx.textAlign="right";ctx.fillText(short(value),left-7,py);
      }
      ctx.strokeStyle="#8b998c";ctx.beginPath();ctx.moveTo(left,y(0));ctx.lineTo(w-right,y(0));ctx.stroke();
      ctx.textAlign="left";ctx.fillStyle="#40584a";ctx.fillText((graph||bars).yLabel,left,12);
      if(graph){
        const x=v=>left+(v-graph.xMin)/(graph.xMax-graph.xMin)*plotW;
        graph.series.forEach((series,i)=>{
          ctx.strokeStyle=colors[i];ctx.lineWidth=2.3;ctx.setLineDash(i===2?[4,4]:[]);
          ctx.beginPath();series.points.forEach(([vx,vy],j)=>j?ctx.lineTo(x(vx),y(vy)):ctx.moveTo(x(vx),y(vy)));ctx.stroke();
        });ctx.setLineDash([]);
        for(let i=0;i<=4;i++){
          const value=graph.xMin+(graph.xMax-graph.xMin)*i/4;
          ctx.textAlign=i===0?"left":i===4?"right":"center";ctx.fillText(fmt(value,Number.isInteger(value)?0:1),x(value),h-bottom+17);
        }
        for(const vx of graph.zeroMarkers||[]){
          ctx.beginPath();ctx.arc(x(vx),y(0),4,0,Math.PI*2);
          ctx.fillStyle="#fffdf8";ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=colors[1];ctx.stroke();
        }
        if(graph.marker){ctx.fillStyle=colors[0];ctx.beginPath();ctx.arc(x(graph.marker[0]),y(graph.marker[1]),4.5,0,Math.PI*2);ctx.fill();}
        ctx.textAlign="right";ctx.fillStyle="#40584a";ctx.fillText(graph.xLabel,w-right,h-6);
      }else{
        const gap=plotW/bars.labels.length,count=bars.series.length,bw=Math.min(36,gap*.72/count);
        bars.labels.forEach((label,index)=>{
          const center=left+(index+.5)*gap;
          bars.series.forEach((series,i)=>{
            const v=series.values[index];ctx.fillStyle=colors[i];ctx.fillRect(center+(i-count/2)*bw,y(Math.max(0,v)),Math.max(1,bw-3),Math.abs(y(v)-y(0)));
          });
          ctx.fillStyle="#40584a";ctx.textAlign="center";ctx.font="12px sans-serif";ctx.fillText(label,center,h-bottom+18,gap-3);
        });
      }
      canvas.setAttribute("aria-label",scene.title+"。"+$(".finance-result").textContent+"。逐项数值见下表。");
    }
    root.refreshChart=draw;
    const observer=new ResizeObserver(()=>{if(root.isConnected)draw();});
    observer.observe(root);root.disposeChart=()=>observer.disconnect();
    selectPreset(initial||"base",true);
    return selectPreset;
  }
  function register(scenes,prefix,origin){
    for(const scene of scenes)window.studyCharts.push({
      id:prefix+"-"+scene.id.replace("/","-"),title:scene.title,origin,
      source:scene.source,conditions:[scene.note],
      tabs:["base",...(scene.presets||[]).map((_,i)=>keyFor(scene,i))],
      mount:(root,initial,remember)=>mount(root,scene,initial,remember)
    });
  }
  register(window.financeScenes,"finance","企业融资决策");
  register(window.investmentScenes,"investment","企业投资决策");
})();
