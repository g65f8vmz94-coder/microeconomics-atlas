/* Shared paper, cancellable opening. No route or learning record waits for it. */
(()=>{
 'use strict';
 const cover=document.querySelector('#course-cover');if(!cover)return;
 const stage=cover.querySelector('[data-cover-stage]'),paper=cover.querySelector('[data-cover-paper]');
 const front=cover.querySelector('.pc-book-front'),backdrop=cover.querySelector('.pc-backdrop');
 const skip=cover.querySelector('[data-cover-skip]'),replay=cover.querySelector('[data-cover-replay]');
 const status=cover.querySelector('[data-cover-status]'),progress=cover.querySelector('.pc-progress i'),introMeta=cover.querySelector('.pc-intro-meta');
 const plates=[...cover.querySelectorAll('[data-cover-plate]')];
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const key='probability-between:cover-seen:v1';
 let playing=false,animations=[],timers=[],generation=0,returnFocus=null;
 const remember=()=>{try{sessionStorage.setItem(key,'1');}catch{}};
 const seen=()=>{try{return sessionStorage.getItem(key)==='1';}catch{return false;}};
 function clear(){generation++;timers.forEach(clearTimeout);timers=[];animations.forEach(a=>a.cancel());animations=[];}
 function end(reason='finished'){
  const wasPlaying=playing,skipHadFocus=document.activeElement===skip;playing=false;clear();cover.classList.remove('pc-opening');cover.dataset.coverPhase='settled';
  [stage,paper,front,backdrop,progress,introMeta,...plates].forEach(el=>el.removeAttribute('style'));
  skip.hidden=true;replay.hidden=false;remember();
  if(wasPlaying&&skipHadFocus&&returnFocus) returnFocus.focus({preventScroll:true});
  if(wasPlaying&&reason==='skip') status.textContent='已跳过开场，可直接开始学习。';
  else if(reason==='reduced') status.textContent='已采用减少动态效果设置，课程入口可直接使用。';
 }
 const delay=(fn,ms,run)=>{timers.push(setTimeout(()=>{if(playing&&generation===run)fn();},ms));};
 function animate(el,frames,options){const a=el.animate(frames,{fill:'both',...options});animations.push(a);return a;}
 function start(manual=false){
  end();if(reduced.matches||typeof stage.animate!=='function'){end('reduced');return;}
  if(manual)cover.scrollIntoView({block:'start',behavior:'instant'});
  returnFocus=manual?replay:cover.querySelector('.pc-route-primary');
  const r=stage.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=window.innerHeight;
  const mobile=vw<=760,availableH=vh-175,availableW=vw-56;
  const scale=Math.min(mobile?1.03:1.08,availableH/r.height,availableW/r.width);
  const dx=vw/2-(r.left+r.width/2),dy=vh/2-15-(r.top+r.height/2);
  playing=true;const run=generation;cover.classList.add('pc-opening');cover.dataset.coverPhase='book';skip.hidden=false;replay.hidden=false;status.textContent='';
  stage.style.transform=`translate(${dx}px,${dy}px) scale(${scale})`;
  paper.style.transform='rotate(0deg)';front.style.transform='rotateY(0deg)';
  animate(progress,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:4300,easing:'linear'});
  delay(()=>{
   cover.dataset.coverPhase='opening';
   animate(front,[{transform:'rotateY(0deg)',opacity:1},{transform:'rotateY(-115deg)',opacity:1}],{duration:790,easing:'cubic-bezier(.35,0,.15,1)'});
  },750,run);
  delay(()=>{
   cover.dataset.coverPhase='discrete';
   plates[1].style.visibility='visible';
   animate(plates[1],[{opacity:1,transform:'rotateY(90deg)'},{opacity:1,transform:'rotateY(0deg)'}],{duration:460,easing:'cubic-bezier(.25,.7,.2,1)'});
  },1550,run);
  delay(()=>{
   cover.dataset.coverPhase='density';
   plates[2].style.visibility='visible';
   animate(plates[2],[{opacity:1,transform:'rotateY(90deg)'},{opacity:1,transform:'rotateY(0deg)'}],{duration:400,easing:'cubic-bezier(.25,.7,.2,1)'});
  },2250,run);
  delay(()=>{
   cover.dataset.coverPhase='arriving';
   introMeta.style.display='none';
   animate(plates[2],[{opacity:1,transform:'rotateY(0deg)'},{opacity:1,transform:'rotateY(-100deg)'}],{duration:450,easing:'cubic-bezier(.4,0,.2,1)'});
   animate(plates[1],[{opacity:0},{opacity:0}],{duration:1});
   animate(paper,[{transform:'rotate(0deg)'},{transform:`rotate(${mobile?-5:-6}deg)`}],{duration:1050,easing:'cubic-bezier(.3,.7,.15,1)'});
   animate(stage,[{transform:`translate(${dx}px,${dy}px) scale(${scale})`},{transform:'translate(0px,0px) scale(1)'}],{duration:1050,easing:'cubic-bezier(.3,.7,.15,1)'});
   animate(backdrop,[{opacity:1},{opacity:0}],{duration:870,easing:'ease-out'});
  },2950,run);
  delay(()=>end(),4250,run);
 }
 skip.addEventListener('click',()=>end('skip'));
 replay.addEventListener('click',()=>start(true));
 document.addEventListener('keydown',e=>{if(playing&&e.key==='Escape'){e.preventDefault();end('skip');}});
 document.addEventListener('focusin',e=>{if(playing&&e.target!==skip&&e.target!==replay)end('focus');});
 cover.addEventListener('click',e=>{if(playing&&e.target.closest('a'))end('navigate');});
 const onUserScroll=()=>{if(playing)end('scroll');};
 window.addEventListener('wheel',onUserScroll,{passive:true});window.addEventListener('touchmove',onUserScroll,{passive:true});
 window.addEventListener('resize',()=>{if(playing)end('resize');});
 window.addEventListener('pagehide',()=>end());
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)end('hidden');});
 const onMotion=()=>{if(reduced.matches)end('reduced');};
 if(reduced.addEventListener)reduced.addEventListener('change',onMotion);else reduced.addListener(onMotion);
 replay.hidden=false;
 // Back/forward, fragment links and returning visits always enter at a stable page.
 const navigation=performance.getEntriesByType?.('navigation')[0];
 if(!reduced.matches&&!seen()&&!location.hash&&window.scrollY<30&&navigation?.type!=='back_forward')requestAnimationFrame(()=>start(false));
})();
