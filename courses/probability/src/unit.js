(() => {
  'use strict';
  const node=document.getElementById('unit-data');if(!node)return;
  const u=JSON.parse(node.textContent),key='probability-between:study:v1';
  u.steps=Array.isArray(u.steps)?u.steps:[];u.practices=Array.isArray(u.practices)?u.practices:[];
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const empty=()=>({version:1,unit:{visited:[],lastStep:null,unsure:false},practice:{hintViewed:false,answerViewed:false,firstChoice:null,firstCorrect:null,firstIndependent:null,attempts:[],lastCorrect:null},units:{},practices:{}});
  const emptyAttempt=()=>({hintViewed:false,answerViewed:false,firstChoice:null,firstCorrect:null,firstIndependent:null,attempts:[],lastCorrect:null});
  let memory=empty(),persistent=true;
  function read(){
    if(persistent)try{const raw=localStorage.getItem(key);if(raw){const parsed=JSON.parse(raw);if(parsed.version===1&&parsed.unit&&parsed.practice)memory=parsed;}else memory=empty();}catch{persistent=false;}
    if(!memory.units||typeof memory.units!=='object')memory.units={};
    if(!memory.practices||typeof memory.practices!=='object')memory.practices={};
    const entry=memory.units[u.knowledgeId];
    if(!entry||typeof entry!=='object')memory.units[u.knowledgeId]={visited:[],lastStep:null,unsure:false};
    if(!Array.isArray(memory.units[u.knowledgeId].visited))memory.units[u.knowledgeId].visited=[];
    return memory;
  }
  function update(fn){const s=read();fn(s);try{localStorage.setItem(key,JSON.stringify(s));}catch{persistent=false;}if(!persistent&&$('#storage-notice'))$('#storage-notice').hidden=false;return s;}
  function unit(){return read().units[u.knowledgeId];}
  function attempt(id){const value=read().practices[id];return {...emptyAttempt(),...value,attempts:Array.isArray(value?.attempts)?value.attempts:[]};}
  function editAttempt(id,fn){update(s=>{s.practices[id]={...emptyAttempt(),...s.practices[id]};if(!Array.isArray(s.practices[id].attempts))s.practices[id].attempts=[];fn(s.practices[id]);});}
  function record(p){if(!p.attempts.length)return p.answerViewed?'已看过本题答案，尚未作答':p.hintViewed?'已看过提示，尚未作答':'尚未作答。';return `首次作答${p.firstCorrect?'正确':'错误'}（${p.firstIndependent?'未看提示或答案':'曾看提示或答案'}）；共 ${p.attempts.length} 次作答${p.attempts.length>1?'；最近一次'+(p.lastCorrect?'订正正确':'仍需订正'):''}。`;}
  const hash=()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return '';}};
  function activity(s,anchor=''){s.lastActivity={kind:'unit',knowledgeId:u.knowledgeId,sectionId:u.sectionId,route:u.route,anchor,at:new Date().toISOString()};}
  update(s=>{const v=s.units[u.knowledgeId].visited;if(!v.includes(u.route))v.push(u.route);activity(s,hash());});
  const routeFile=route=>`${route}-${u.sectionId.replace('.','-')}.html`;
  const remembered=unit().lastStep, requested=new URLSearchParams(location.search).get('fromStep');
  const auxiliary=/^(conditions|condition-|symbols|symbol-)/.test(hash());
  let current=u.steps.find(s=>s.id===hash())||u.steps.find(s=>s.id===requested)||(auxiliary?u.steps.find(s=>s.id===remembered):null)||u.steps[0];
  function showVisual(index){
    const figure=$('#unit-figure');if(!figure||!current)return;
    figure.dataset.state=current.toState||'';figure.dataset.step=String(index);
    const groups={'1.1':['atoms','atoms','atoms','atoms'],'1.2':['weather','weather','newspaper','newspaper'],'1.3':['balls','lots','geometry','geometry'],'1.4':['tree','tree','tree','tree'],'1.5':['dice','dice','mutex','tetrahedron']};
    const activeGroup=groups[u.sectionId]?.[index];
    if(activeGroup)figure.querySelectorAll('[data-visual-group]').forEach(el=>el.hidden=el.dataset.visualGroup!==activeGroup);
    figure.querySelectorAll('[data-visual-step]').forEach(el=>el.hidden=el.dataset.visualStep!==current.id);
    if(u.sectionId==='1.1'){
      let count=0;$$('[data-atom]').forEach(el=>{const bits=Number(el.dataset.hits);const selected=index===0||index===1&&bits===1||index===2&&bits>0||index===3&&bits<3;el.classList.toggle('selected',selected);el.setAttribute('aria-label',el.textContent+(selected?'，属于本步事件':'，不属于本步事件'));if(selected)count++;});
      const readout=$('[data-atom-count]');if(readout)readout.textContent=`本步选中 ${count} / 8 种结果（不是概率）`;
    }
    if(u.sectionId==='1.3'&&$('[data-area-readout]'))$('[data-area-readout]').textContent=index===3?'会面面积 2000 ÷ 总面积 3600 = 5/9':'固定总面积：60 × 60 = 3600';
  }
  function selectStep(scroll=false){
    const selected=u.steps.find(s=>s.id===hash());if(selected)current=selected;if(!current)return;
    const index=u.steps.indexOf(current);
    $$('[data-question]').forEach(el=>el.hidden=el.dataset.question!==current.id);
    $$('[data-explanation]').forEach(el=>el.hidden=el.dataset.explanation!==current.id);
    $$('[data-condition]').forEach(el=>el.classList.toggle('is-referenced',(current.conditionRefs||[]).includes(el.dataset.condition)));
    $$('[data-step]').forEach(el=>{if(el.dataset.step===current.id)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
    if($('[data-prev]'))$('[data-prev]').disabled=index===0;
    const next=$('[data-next]');if(next){next.href=index===u.steps.length-1?routeFile('practice'):'#'+u.steps[index+1].id;next.textContent=index===u.steps.length-1?'去做练习 →':'下一步 →';}
    if($('[data-step-counter]'))$('[data-step-counter]').textContent=`${index+1} / ${u.steps.length}`;
    $$('[data-route="review"]').forEach(a=>{const url=new URL(a.href);url.searchParams.set('fromStep',current.id);a.href=url.pathname.split('/').pop()+url.search+url.hash;});
    $$('[data-return-step]').forEach(a=>a.href='#'+current.id);
    $$('[data-open-conditions],[data-open-symbols]').forEach(a=>{const url=new URL(a.href);url.searchParams.set('fromStep',current.id);a.href=url.search+url.hash;});
    update(s=>{s.units[u.knowledgeId].lastStep=current.id;activity(s,current.id);});
    showVisual(index);
    if(scroll){if($('#conditions'))$('#conditions').open=false;const el=document.getElementById(current.id);el?.focus({preventScroll:true});el?.scrollIntoView({block:'start',behavior:'auto'});}
  }
  function revealCondition(){if(hash()==='conditions'||hash().startsWith('condition-'))$('#conditions')?.setAttribute('open','');if(hash()==='symbols'||hash().startsWith('symbol-'))$('#symbols')?.setAttribute('open','');}
  if(u.route==='learn'&&current){
    // Without scripts each step deep link lands on the full, static explanation.
    for(const heading of $$('[data-step-heading]')){
      const id=heading.dataset.stepHeading;
      document.getElementById(id)?.removeAttribute('id');
      heading.id=id;
    }
    selectStep();if(hash()&&hash()!==u.steps[0].id&&$('#conditions'))$('#conditions').open=false;
    if(hash()===current.id)requestAnimationFrame(()=>{
      if(hash()!==current.id)return;
      const heading=document.getElementById(current.id);
      heading?.focus({preventScroll:true});
      heading?.scrollIntoView({block:'start'});
    });
    window.addEventListener('hashchange',()=>{if(u.steps.some(s=>s.id===hash()))selectStep(true);revealCondition();});
    function go(id){const url=new URL(location.href);url.searchParams.delete('fromStep');url.hash=id;history.pushState(null,'',url);selectStep(true);}
    $('[data-prev]')?.addEventListener('click',()=>{const i=u.steps.indexOf(current);if(i>0)go(u.steps[i-1].id);});
    $$('[data-next],[data-step],[data-return-step]').forEach(a=>a.addEventListener('click',e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const href=a.getAttribute('href');if(href?.startsWith('#')&&u.steps.some(s=>'#'+s.id===href)){e.preventDefault();go(href.slice(1));}}));
    $$('[data-open-conditions],[data-open-symbols]').forEach(a=>a.addEventListener('click',e=>{
      if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();history.pushState(null,'',a.href);revealCondition();
      const target=document.getElementById(hash());if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}
    }));
    $('[data-copy-step]')?.addEventListener('click',async()=>{const url=new URL(location.href);url.search='';url.hash=current.id;const status=$('[data-copy-status]');try{await navigator.clipboard.writeText(url.href);if(status)status.textContent='已复制本步链接';}catch{if(status)status.textContent='本步地址：'+url.href;}});
    const unsure=$('[data-unit-unsure]');unsure?.setAttribute('aria-pressed',String(unit().unsure));
    unsure?.addEventListener('click',()=>{const s=update(s=>s.units[u.knowledgeId].unsure=!s.units[u.knowledgeId].unsure);unsure.setAttribute('aria-pressed',String(s.units[u.knowledgeId].unsure));const note=$('[data-unit-note]');if(note)note.textContent=s.units[u.knowledgeId].unsure?'已记下“还没懂”。':'已取消标记。';});
    revealCondition();
  }
  if(u.route==='review'){
    const step=new URLSearchParams(location.search).get('fromStep');
    if(u.steps.some(s=>s.id===step))$$('[data-route="learn"]').forEach(a=>a.href=routeFile('learn')+'#'+step);
  }
  function displayRecords(restore=false){ $$('[data-practice-id]').forEach(box=>{
    const p=attempt(box.dataset.practiceId),recordNode=box.querySelector('[data-attempt-record]');if(recordNode)recordNode.textContent=record(p);
    if(restore){const choice=p.attempts.at(-1)?.choice;box.querySelectorAll('input[name=choice]').forEach(el=>el.checked=el.value===choice);box.querySelectorAll('[data-feedback]').forEach(el=>el.hidden=el.dataset.feedback!==choice);}
  }); }
  if(u.route==='practice'){
    displayRecords(true);
    $$('[data-practice-id]').forEach(box=>{
      const id=box.dataset.practiceId,question=u.practices.find(p=>p.id===id);
      box.querySelector('[data-hint]')?.addEventListener('toggle',e=>{if(e.target.open){editAttempt(id,p=>p.hintViewed=true);displayRecords();}});
      box.querySelector('form')?.addEventListener('change',()=>box.querySelectorAll('[data-feedback]').forEach(el=>el.hidden=true));
      box.querySelector('form')?.addEventListener('submit',e=>{
        e.preventDefault();const choice=new FormData(e.target).get('choice');if(typeof choice!=='string'||!question?.correctOptionId||!box.querySelector(`[data-feedback="${CSS.escape(choice)}"]`))return;
        editAttempt(id,p=>{const correct=choice===question.correctOptionId,independent=!p.hintViewed&&!p.answerViewed;if(!p.attempts.length){p.firstChoice=choice;p.firstCorrect=correct;p.firstIndependent=independent;}p.attempts.push({at:new Date().toISOString(),choice,correct,independent});p.lastCorrect=correct;});
        box.querySelectorAll('[data-feedback]').forEach(el=>el.hidden=el.dataset.feedback!==choice);displayRecords();
        box.querySelector('[data-feedback]:not([hidden])')?.scrollIntoView({block:'nearest'});update(s=>activity(s,id));
      });
      box.querySelector('[data-answer-for]')?.addEventListener('click',()=>editAttempt(id,p=>p.answerViewed=true));
    });
  }
  if(u.route==='answer'){
    function markHash(){const id=hash().replace(/^answer-/,'');if(u.practices.some(p=>p.id===id))editAttempt(id,p=>p.answerViewed=true);}
    markHash();window.addEventListener('hashchange',markHash);
    if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.filter(e=>e.isIntersecting).forEach(e=>{editAttempt(e.target.closest('[data-answer-id]').dataset.answerId,p=>p.answerViewed=true);observer.unobserve(e.target);});},{threshold:0});$$('[data-answer-id] .answer-highlight').forEach(el=>observer.observe(el));}
  }
  function refresh(){if(u.route==='practice')displayRecords(true);if(u.route==='learn')$('[data-unit-unsure]')?.setAttribute('aria-pressed',String(unit().unsure));}
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh();});
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null)refresh();});
  if(u.route!=='learn')window.addEventListener('hashchange',()=>update(s=>activity(s,hash())));
})();
