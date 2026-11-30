'use strict';
// Original cover artwork. These plates identify the subject; lesson data live in content/.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function samplePlate(){
 const points=[];
 for(let r=0;r<13;r++)for(let c=0;c<13;c++){
  const x=66+c*24+(r%2)*12,y=36+r*24;
  if((x-210)**2+(y-180)**2<149**2){const a=((x-165)/88)**2+((y-180)/123)**2<1;points.push(`<circle cx="${x}" cy="${y}" r="${a?3.8:2.7}" class="${a?'pc-dot-in':'pc-dot-out'}"/>`);}
 }
 return `<svg viewBox="0 0 420 360" aria-hidden="true"><defs><clipPath id="pc-space-clip"><circle cx="210" cy="180" r="151"/></clipPath></defs><circle cx="210" cy="180" r="151" class="pc-space"/><g clip-path="url(#pc-space-clip)"><ellipse cx="165" cy="180" rx="88" ry="123" class="pc-event"/>${points.join('')}</g><text x="331" y="68" class="pc-greek">Ω</text><text x="134" y="186" class="pc-greek pc-letter-a">A</text><path d="M81 312H145M300 285L348 319H387" class="pc-guide"/><text x="34" y="332" class="pc-svg-label">事件</text><text x="314" y="341" class="pc-svg-label">样本空间</text></svg>`;
}
function discretePlate(){
 const weights=[1,8,28,56,70,56,28,8,1];
 return `<svg viewBox="0 0 420 360" aria-hidden="true"><path class="pc-axis" d="M45 40V290H384"/><g>${weights.map((v,i)=>`<path class="pc-bar" d="M${71+i*35} 290V${290-v*3}"/><circle class="pc-point" cx="${71+i*35}" cy="${290-v*3}" r="4"/>`).join('')}</g><text x="38" y="325" class="pc-svg-label">离散的取值</text><text x="250" y="54" class="pc-greek">P(X = x)</text></svg>`;
}
function densityPlate(){
 const pts=Array.from({length:121},(_,i)=>{const x=-3.6+i*.06;return [40+(x+3.6)/7.2*340,290-Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)*510];});
 const d=pts.map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' ');
 const part=pts.filter(([x])=>x>=148&&x<=270);
 return `<svg viewBox="0 0 420 360" aria-hidden="true"><path class="pc-axis" d="M40 55V290H385"/><path class="pc-density-area" d="M${part[0][0]} 290 ${part.map(p=>'L'+p[0].toFixed(2)+' '+p[1].toFixed(2)).join(' ')} L${part.at(-1)[0]} 290Z"/><path class="pc-density" d="${d}"/><path class="pc-guide" d="M148 290V197M270 290V197"/><text x="40" y="325" class="pc-svg-label">连续的分布</text><text x="303" y="65" class="pc-greek">f(x)</text></svg>`;
}
function homeCover(){return `<section class="prob-cover" id="course-cover" aria-labelledby="pc-title" data-cover-phase="settled">
 <div class="pc-backdrop" aria-hidden="true"></div>
 <div class="pc-ambient" aria-hidden="true"><span>Ω</span><i></i><b>01—05</b></div>
 <div class="pc-topline"><span>一本教材 · 两种读法</span><button type="button" class="pc-replay" data-cover-replay hidden><span aria-hidden="true">↻</span> 重播开场</button></div>
 <div class="pc-grid">
  <div class="pc-copy"><p class="pc-kicker">PROBABILITY, UNDERSTOOD</p><h1 id="pc-title"><span>概率</span><span>之间<span class="pc-title-point" aria-hidden="true">·</span></span></h1><p class="pc-subtitle">从已知，走向可能。</p><p class="pc-description">看清条件，找到关系。<br>让每一步推理都有来处。</p><div class="pc-routes"><a href="learn-1-1.html" class="pc-route-primary">开始理解 <span aria-hidden="true">↗</span></a><a href="review-1-1.html" class="pc-route-review">进入复习 <span aria-hidden="true">→</span></a></div><a class="pc-directory" href="contents.html">按章节找到你要学的内容 <span aria-hidden="true">↓</span></a></div>
  <figure class="pc-exhibit" aria-labelledby="pc-art-caption">
   <div class="pc-stage" data-cover-stage>
    <div class="pc-paper" data-cover-paper>
     <div class="pc-paper-edge" aria-hidden="true"></div>
     <div class="pc-plate pc-plate-events" data-cover-plate="events"><div class="pc-plate-heading"><span>01 / EVENTS</span><span>随机事件</span></div>${samplePlate()}<div class="pc-plate-foot"><span>所有可能，落在一张纸上。</span><span>Ω</span></div></div>
     <div class="pc-plate pc-plate-discrete" data-cover-plate="discrete" aria-hidden="true"><div class="pc-plate-heading"><span>02 / DISTRIBUTION</span><span>随机变量</span></div>${discretePlate()}<div class="pc-plate-foot"><span>从一个结果，到一种分布。</span><span>X</span></div></div>
     <div class="pc-plate pc-plate-density" data-cover-plate="density" aria-hidden="true"><div class="pc-plate-heading"><span>03 / CONTINUOUS</span><span>连续分布</span></div>${densityPlate()}<div class="pc-plate-foot"><span>在变化之中，辨认规律。</span><span>f</span></div></div>
     <div class="pc-book-front" aria-hidden="true"><div class="pc-book-rule"></div><p class="pc-book-edition">第四版 · 第1—5章</p><p class="pc-book-title">概率论<br><span>与数理统计</span></p><p class="pc-book-en">PROBABILITY<br>AND MATHEMATICAL<br>STATISTICS</p><div class="pc-book-art"><i></i><b>Ω</b><span>∴</span></div><p class="pc-book-author">龙永红 主编</p><p class="pc-book-note">本站原创书目封面</p></div>
    </div>
   </div>
   <figcaption id="pc-art-caption"><span class="pc-caption-line"></span>封面图版为概念示意，具体条件与推导见课程。</figcaption>
  </figure>
 </div>
 <div class="pc-bottomline"><p>龙永红《概率论与数理统计》<span>第四版 · 第1—5章</span></p><a href="contents.html">打开课程地图 <span aria-hidden="true">↗</span></a></div>
 <div class="pc-intro-meta" aria-hidden="true"><span>从纸上的符号，走进概率的世界。</span><div class="pc-progress"><i></i></div></div>
 <button type="button" class="pc-skip" data-cover-skip hidden>跳过开场 <span aria-hidden="true">↗</span></button>
 <span class="sr-only" data-cover-status role="status"></span>
</section>`;}
module.exports={homeCover,samplePlate,discretePlate,densityPlate};
