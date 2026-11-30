(() => {
 'use strict';let raf=0;const items=[];
 const params=new URLSearchParams(location.search), backTo=params.get('figure');
 if(backTo){
   const link=Array.from(document.querySelectorAll('[data-reading-figure]')).find(a=>a.dataset.readingFigure===backTo);
   if(link){
     const url=new URL(link.href),value=params.get('value');
     if(value && /^[a-z0-9-]{1,32}$/.test(value))url.searchParams.set('v-'+(backTo.startsWith('confidence-')?'confidence':backTo),value);
     link.href=url.href;link.textContent='返回刚才的图表 · '+link.textContent;
     link.parentNode.prepend(link);
     const target=document.getElementById(location.hash.slice(1));
     if(target){
       const row=document.createElement('nav'),back=document.createElement('a');
       row.className='reading-return';row.setAttribute('aria-label','题解与图表对照');
       back.href=url.href;back.textContent='返回刚才的图表 ↗';back.dataset.contextFigure=backTo;row.append(back);
       if(target.id==='solution' && document.getElementById('practice')){
         const givens=document.createElement('a');givens.href='#practice';givens.textContent='再看练习条件 ↑';row.append(givens);
       }
       const heading=target.querySelector(':scope > h2,:scope > h3') || target.closest('p') || target;
       heading.after(row);
     }
   }
 }
 for(const view of document.querySelectorAll('[data-plot-comparison]')){
   const group=view.querySelector('.plot-choices'),controls=Array.from(group.querySelectorAll('button'));
   const panels=Array.from(view.querySelectorAll('[data-plot-panel]'));
   const select=key=>{
     for(const button of controls)button.setAttribute('aria-pressed',String(button.dataset.plotChoice===key));
     for(const panel of panels)panel.hidden=panel.dataset.plotPanel!==key;
   };
   group.hidden=false;
   const restorePlot=()=>{
     const key=new URLSearchParams(location.search).get('plot');
     select(controls.find(button=>button.dataset.plotChoice===key)?.dataset.plotChoice || controls[0].dataset.plotChoice);
   };
   for(const button of controls)button.addEventListener('click',()=>{
     const key=button.dataset.plotChoice;
     select(key);
     const url=new URL(location.href);
     url.searchParams.set('plot',key);
     try{history.replaceState(history.state,'',url);}catch{}
     schedule();
   });
   window.addEventListener('popstate',restorePlot);
   restorePlot();
 }
 const selector='.math-block,.prose table,.responsive-table,.draw-table-wrap,.book-reading-page .math-inline';
 document.querySelectorAll(selector).forEach((el,i)=>{
  if(el.parentElement.closest(selector))return;
  const hint=document.createElement('span');hint.className='reading-scroll-hint';hint.id='reading-scroll-'+i;hint.hidden=true;
  const item={el,hint,tab:el.getAttribute('tabindex'),description:el.getAttribute('aria-describedby')};items.push(item);el.addEventListener('scroll',()=>label(item),{passive:true});
 });
 function label({el,hint}){hint.textContent=el.scrollLeft<2?'向右滑动，查看完整公式或表格 →':el.scrollLeft+el.clientWidth>=el.scrollWidth-3?'← 向左滑动，返回开头':'← 可左右滑动 →';}
 function measure(){raf=0;for(const item of items){const {el,hint,tab,description}=item;const overflow=el.getClientRects().length&&el.clientWidth>0&&el.scrollWidth>el.clientWidth+2;if(overflow&&!hint.isConnected)el.after(hint);hint.hidden=!overflow;el.classList.toggle('reading-overflow',!!overflow);if(overflow){el.tabIndex=0;el.setAttribute('aria-describedby',[description,hint.id].filter(Boolean).join(' '));label(item);}else{if(tab===null)el.removeAttribute('tabindex');else el.setAttribute('tabindex',tab);if(description===null)el.removeAttribute('aria-describedby');else el.setAttribute('aria-describedby',description);}}}
 function schedule(){if(!raf)raf=requestAnimationFrame(measure);}
 const observer=new ResizeObserver(schedule);items.forEach(({el})=>observer.observe(el));
 document.addEventListener('toggle',schedule,true);window.addEventListener('resize',schedule);document.fonts?.ready.then(schedule);window.addEventListener('pageshow',()=>{items.forEach(({el})=>observer.observe(el));schedule();});window.addEventListener('pagehide',()=>{observer.disconnect();cancelAnimationFrame(raf);raf=0;});schedule();
})();
