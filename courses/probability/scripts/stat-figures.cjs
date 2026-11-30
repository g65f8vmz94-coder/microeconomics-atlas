'use strict';
const {esc}=require('./rich-text.cjs');
const {frame,coordinates}=require('../src/stat-model.js');

const fmt=n=>Number(n.toFixed(3));
function line(x1,y1,x2,y2,cls){
  return `<line class="${cls}" x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}"/>`;
}
function svg(title,body,height=165){
  return `<svg viewBox="0 0 320 ${height}" role="img" aria-label="${esc(title)}" class="sl-svg"><title>${esc(title)}</title>${body}</svg>`;
}
function trace(axes,fn,lo,hi,count=160){
  return Array.from({length:count+1},(_,i)=>{
    const x=lo+(hi-lo)*i/count, [px,py]=coordinates(x,fn(x),axes);
    return (i?'L':'M')+fmt(px)+' '+fmt(py);
  }).join(' ');
}
function plot({title,axes,fn,ticks,yticks=[],areas=[],markers=[],openEnds=[],interactive}){
  const {top,bottom,left,right}=frame;
  const pos=x=>coordinates(x,0,axes)[0], yPos=y=>coordinates(0,y,axes)[1];
  let s='';
  for(const y of yticks){
    const py=yPos(y);
    s+=line(left,py,right,py,'sl-grid')+`<text class="sl-tick" x="${left-5}" y="${py+4}" text-anchor="end">${esc(String(y))}</text>`;
  }
  for(const [start,end] of areas){
    const lo=Math.max(start,axes.x[0]),hi=Math.min(end,axes.x[1]);
    if(hi>lo)s+=`<path class="sl-tail" d="${trace(axes,fn,lo,hi)} L${fmt(pos(hi))} ${bottom} L${fmt(pos(lo))} ${bottom} Z"/>`;
  }
  s+=line(left,bottom,right,bottom,'sl-axis')+line(left,top,left,bottom,'sl-axis');
  for(const tick of ticks){
    const [x,label]=Array.isArray(tick)?tick:[tick,String(tick)];
    s+=line(pos(x),bottom,pos(x),bottom+4,'sl-axis')+`<text class="sl-tick" x="${fmt(pos(x))}" y="${bottom+20}" text-anchor="middle">${esc(label)}</text>`;
  }
  s+=`<path class="sl-curve" d="${trace(axes,fn,...axes.x)}"/>`;
  for(const [x,cls='sl-guide'] of markers){
    const [px,py]=coordinates(x,fn(x),axes);
    s+=line(px,py,px,bottom,cls)+`<circle r="3.5" class="${cls==='sl-observed'?'sl-sample-dot':'sl-cut-dot'}" cx="${fmt(px)}" cy="${fmt(py)}"/>`;
  }
  for(const x of openEnds){
    const [px,py]=coordinates(x,fn(x),axes);
    s+=`<circle class="sl-open-end" cx="${fmt(px)}" cy="${fmt(py)}" r="4"/>`;
  }
  if(interactive){
    const [px,py]=coordinates(interactive.x,interactive.y,axes);
    s+=`<g data-sl-cursor transform="translate(${fmt(px)} ${fmt(py)})"><path data-sl-stem class="sl-guide" d="M0 0V${fmt(bottom-py)}"/><circle r="5.3" class="sl-active-point"/></g>`;
  }
  return svg(title,s);
}
function table(caption,headers,rows,footer=[]){
  const cells=row=>row.map((v,i)=>i===0?'<th scope="row">'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join('');
  return `<table class="sl-table"><caption>${esc(caption)}</caption><thead><tr>${headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+cells(row)+'</tr>').join('')}</tbody>${footer.length?'<tfoot><tr>'+cells(footer)+'</tr></tfoot>':''}</table>`;
}
function intervalGraphic(title,limits,xTicks,lo,hi,center){
  const axes={x:limits,y:[0,1]}, pos=x=>coordinates(x,0,axes)[0];
  let body=line(frame.left,64,frame.right,64,'sl-axis')+line(pos(lo),64,pos(hi),64,'sl-span');
  for(const x of [lo,hi])body+=line(pos(x),54,pos(x),74,'sl-end-cap');
  if(center!==undefined)body+=`<circle cx="${fmt(pos(center))}" cy="64" r="5" class="sl-active-point"/>`;
  for(const t of xTicks)body+=line(pos(t),76,pos(t),81,'sl-axis')+`<text class="sl-tick" x="${fmt(pos(t))}" y="99" text-anchor="middle">${t}</text>`;
  return svg(title,body,112);
}
function examLink(paper,n){
  return {href:'exams.html#'+paper+'-q'+n,label:(paper==='final-b'?'经管期末 B 卷':'经管期中 A 卷')+'第 '+n+' 题'};
}
function bookLink(page,label){return {href:'book.html?pdfPage='+(page+10)+'#local-book',label:label+' · 印刷 '+page+' 页'};}

module.exports={plot,table,svg,line,intervalGraphic,examLink,bookLink};
