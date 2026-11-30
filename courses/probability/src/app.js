(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const data = window.PROBABILITY_DATA;
  const page = document.body.dataset.page;
  const KEY = 'probability-between:study:v1';
  const blank = () => ({version:1,unit:{visited:[],lastStep:null,unsure:false},practice:{hintViewed:false,answerViewed:false,firstChoice:null,firstCorrect:null,firstIndependent:null,attempts:[],lastCorrect:null}});
  let state = blank(), persistent = true;
  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  function readLatest(){
    if(persistent)try{const raw=localStorage.getItem(KEY);const v=raw?JSON.parse(raw):blank();state=v?.version===1?{...blank(),...v,unit:{...blank().unit,...v.unit},practice:{...blank().practice,...v.practice}}:blank();}catch{persistent=false;}
    if(!Array.isArray(state.unit.visited))state.unit.visited=[];if(!Array.isArray(state.practice.attempts))state.practice.attempts=[];
    return state;
  }
  function update(fn){readLatest();fn(state);try{localStorage.setItem(KEY,JSON.stringify(state));}catch{persistent=false;}if(!persistent)$('#storage-notice').hidden=false;}
  function activity(s,anchor=''){s.lastActivity={kind:'sample',knowledgeId:data.knowledgeId,route:page,anchor,at:new Date().toISOString()};}
  function markVisited(kind){update(s=>{if(!s.unit.visited.includes(kind))s.unit.visited.push(kind);activity(s,hash());});}
  const hash=()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return '';}};
  readLatest();
  function recordText(){const p=state.practice;if(!p.attempts.length)return p.answerViewed?'已看过完整答案，尚未作答':p.hintViewed?'已看过提示，尚未作答':'尚未作答';const first=p.firstCorrect?'正确':'错误';const independence=p.firstIndependent?'未看本题提示或答案':'曾看本题提示或答案';const latest=p.attempts.length>1?`；最近一次${p.lastCorrect?'订正正确':'仍需订正'}`:'';return `首次作答${first}（${independence}）；共${p.attempts.length}次作答${latest}。`;}
  function renderRecords(){
    readLatest();if(!$('#record-summary'))return;
    const visited=state.unit.visited;const names={learn:'理解版',review:'复习版',practice:'习题页',answer:'完整答案'};
    $('#record-summary').replaceChildren();
    const sections=[['条件概率',visited.length?`打开过：${visited.map(v=>names[v]||v).join('、')}。`:'还没有阅读记录。',state.unit.unsure?'已手动标记“还没懂”。':'尚未手动标记。'],['不放回抽样',recordText(),`提示：${state.practice.hintViewed?'看过':'未看'}；答案：${state.practice.answerViewed?'看过':'未看'}。`]];
    for(const [title,first,second] of sections){const div=document.createElement('div');const h=document.createElement('strong');h.textContent=title;div.append(h);for(const t of [first,second]){const p=document.createElement('p');p.textContent=t;div.append(p);}$('#record-summary').append(div);}
    if(state.unit.lastStep&&data.steps.some(s=>s.id===state.unit.lastStep)){const a=document.createElement('a');a.href='learn.html#'+state.unit.lastStep;a.textContent='继续上次理解步骤 →';$('#record-summary').firstChild.append(a);}
    for(const u of window.COURSE_UNITS||[]){
      const r=state.units?.[u.id];if(!r)continue;
      const el=document.createElement('div');el.className='record-unit';
      const h=document.createElement('strong');h.textContent='§'+u.sectionId+' '+u.title;el.append(h);
      const p=document.createElement('p');p.textContent='打开过：'+r.visited.map(v=>names[v]||v).join('、')+'。'+(r.unsure?'已标记“还没懂”。':'');el.append(p);
      if(u.steps.includes(r.lastStep)){const a=document.createElement('a');a.href='learn-'+u.sectionId.replace('.','-')+'.html#'+r.lastStep;a.textContent='继续上次步骤 →';el.append(a);}
      for(const q of u.practice){const a=state.practices?.[q.id];if(!a)continue;const p=document.createElement('p');p.className='practice-state';p.textContent=q.title+'：'+(a.attempts.length?`首次${a.firstCorrect?'正确':'错误'}（${a.firstIndependent?'未看提示或答案':'看过提示或答案'}），共 ${a.attempts.length} 次；最近${a.lastCorrect?'正确':'仍需订正'}。`:a.answerViewed?'已看答案，尚未作答。':a.hintViewed?'已看提示，尚未作答。':'尚未作答。');el.append(p);}
      $('#record-summary').append(el);
    }
  }
  if(['learn','review','practice','answer'].includes(page))markVisited(page);
  if(['review','practice','answer'].includes(page))window.addEventListener('hashchange',()=>update(s=>activity(s,hash())));
  if(page==='answer')update(s=>s.practice.answerViewed=true);
  if(page==='home'){
    $$('.scope-toggle button').forEach(b=>b.addEventListener('click',()=>{
      const restricted=b.dataset.heroScope==='restricted';
      $$('.scope-toggle button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      $('#hero-matrix').dataset.state=restricted?'restricted':'whole';
      $('#hero-matrix').dataset.focus=restricted?'jia-bad':'total-bad';
      $('#hero-fraction').innerHTML=restricted?'25 / 500 <small>甲厂次品 / 甲厂产品</small>':'81 / 1200 <small>次品 / 全部产品</small>';
      $('#hero-percent').innerHTML=restricted?'5<span>%</span>':'6.75<span>%</span>';
    }));
  }
  let currentStep=data.steps[0];
  function selectedStep(){const id=hash();return data.steps.find(s=>s.id===id)||currentStep||data.steps[0];}
  function selectStep(focus=false){
    currentStep=selectedStep();const index=data.steps.indexOf(currentStep);
    $$('[data-step-question]').forEach(el=>el.hidden=el.dataset.stepQuestion!==currentStep.id);
    $$('[data-step-explanation]').forEach(el=>el.hidden=el.dataset.stepExplanation!==currentStep.id);
    $('#lesson-matrix').dataset.state=currentStep.state;$('#lesson-matrix').dataset.focus=currentStep.focus;
    $('#matrix-caption').textContent=currentStep.state==='restricted'?'甲厂这一行是当前范围；乙厂与合计留在原处作对照。':'四个原始数量来自教材；合计由相加得到。';
    $$('[data-condition]').forEach(el=>el.classList.toggle('is-referenced',currentStep.conditionRefs.includes(el.dataset.condition)));
    $$('[data-step-link]').forEach(el=>{if(el.dataset.stepLink===currentStep.id)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
    const prev=$('#previous-step'),next=$('#next-step');prev.href='#'+data.steps[Math.max(0,index-1)].id;prev.setAttribute('aria-disabled',String(index===0));prev.tabIndex=index===0?-1:0;
    next.href=index===data.steps.length-1?'practice.html':'#'+data.steps[index+1].id;next.textContent=index===data.steps.length-1?'去做一道题 →':'下一步 →';
    $$('.to-review').forEach(a=>{const url=new URL(a.href);url.searchParams.set('fromStep',currentStep.id);a.href=url.pathname.split('/').pop()+url.search+url.hash;});
    update(s=>{s.unit.lastStep=currentStep.id;activity(s,currentStep.id);});
    if(focus)$('#'+currentStep.id).focus({preventScroll:true});
  }
  if(page==='learn'){
    currentStep=data.steps.find(s=>s.id===hash())||data.steps[0];
    selectStep();
    $$('#previous-step,#next-step,[data-step-link]').forEach(a=>a.addEventListener('click',e=>{
      if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const href=a.getAttribute('href');if(!href?.startsWith('#')||!data.steps.some(s=>'#'+s.id===href))return;
      e.preventDefault();if(location.hash!==href)history.pushState(null,'',href);selectStep(true);$('#conditions').open=false;$('#'+currentStep.id).scrollIntoView({block:'start',behavior:'auto'});
    }));
    if(currentStep.id!==data.steps[0].id)$('#conditions').open=false;
    window.addEventListener('hashchange',()=>{if(data.steps.some(s=>s.id===hash())){selectStep(true);$('#conditions').open=false;$('#'+currentStep.id).scrollIntoView({block:'start',behavior:'auto'});}});
    $('#replay-step').addEventListener('click',()=>{
      const matrix=$('#lesson-matrix');matrix.classList.remove('replay-highlight');
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){void matrix.offsetWidth;matrix.classList.add('replay-highlight');}
    });
    $('#lesson-matrix').addEventListener('animationend',e=>e.currentTarget.classList.remove('replay-highlight'));
    const unsure=$('[data-action="toggle-unsure"]');unsure.setAttribute('aria-pressed',String(state.unit.unsure));
    unsure.addEventListener('click',()=>{update(s=>s.unit.unsure=!s.unit.unsure);unsure.setAttribute('aria-pressed',String(state.unit.unsure));$('#lesson-note').textContent=state.unit.unsure?'已记下“还没懂”，可在课程目录中回看。':'已取消“还没懂”标记。';});
  }
  $$('[data-show-conditions]').forEach(a=>a.addEventListener('click',()=>{if($('#conditions'))$('#conditions').open=true;}));
  if(page==='review'){
    const wanted=new URLSearchParams(location.search).get('fromStep');
    if(data.steps.some(s=>s.id===wanted))$$('.return-learn').forEach(a=>{a.href='learn.html#'+wanted;a.textContent=a.closest('.route-tabs')?'理解版':'回到刚才的理解步骤 →';});
  }
  function revealHash(){const hash=location.hash.slice(1);let node;try{node=document.getElementById(decodeURIComponent(hash));}catch{return;}if(node){for(let el=node;el;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;}}
  revealHash();window.addEventListener('hashchange',revealHash);
  if(page==='practice'){
    restoreSample();
    $('#practice-hint').addEventListener('toggle',e=>{if(e.currentTarget.open){update(s=>s.practice.hintViewed=true);$('#attempt-record').textContent=recordText();}});
    $('#practice-form').addEventListener('change',()=>$('#practice-feedback').hidden=true);
    $('#practice-form').addEventListener('submit',e=>{
      e.preventDefault();const chosen=new FormData(e.currentTarget).get('choice');const option=data.practice.options.find(o=>o.id===chosen);if(!option)return;
      const correct=chosen===data.practice.correctOptionId;update(s=>{const p=s.practice;const independent=!p.hintViewed&&!p.answerViewed;
      if(!p.attempts.length){p.firstChoice=chosen;p.firstCorrect=correct;p.firstIndependent=independent;}
      p.attempts.push({at:new Date().toISOString(),choice:chosen,correct,independent});p.lastCorrect=correct;activity(s,'practice-form');});
      const box=$('#practice-feedback');box.hidden=false;box.classList.toggle('correct',correct);box.replaceChildren();
      const title=document.createElement('strong');title.textContent=correct?'这次作答正确':'再检查一下计算范围';const text=document.createElement('p');text.textContent=option.feedback;box.append(title,text);$('#attempt-record').textContent=recordText();box.scrollIntoView({block:'nearest'});
    });
  }
  if(page==='contents'){
    renderRecords();
    $('[data-action="clear-records"]').addEventListener('click',()=>{state=blank();try{localStorage.removeItem(KEY);}catch{persistent=false;}renderRecords();renderResume();$('#record-action-status').textContent='已清空本课程记录。其他课程记录保留。';});
    $('[data-action="export-records"]').addEventListener('click',()=>{readLatest();const blob=new Blob([JSON.stringify({course:'概率之间',exportedAt:new Date().toISOString(),...state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='概率之间-学习记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#record-action-status').textContent='已导出本课程的学习记录。';});
  }
  function restoreSample(){
    if(page!=='practice')return;readLatest();$('#attempt-record').textContent=recordText();const choice=state.practice.attempts.at(-1)?.choice;const option=data.practice.options.find(o=>o.id===choice);$$('#practice-form input').forEach(el=>el.checked=el.value===choice);const box=$('#practice-feedback');box.hidden=!option;if(option){box.classList.toggle('correct',choice===data.practice.correctOptionId);box.replaceChildren();const h=document.createElement('strong'),p=document.createElement('p');h.textContent=choice===data.practice.correctOptionId?'这次作答正确':'再检查一下计算范围';p.textContent=option.feedback;box.append(h,p);}
  }
  function renderResume(){
    if(!['home','contents'].includes(page))return;readLatest();let panel=$('[data-resume]');if(!panel){panel=document.createElement('aside');panel.dataset.resume='';panel.className='resume-panel';if(page==='home')$('.pc-routes')?.before(panel);else $('.catalog-tools')?.before(panel);}
    const a=state.lastActivity;let href='',title='';
    if(a&&Number.isFinite(Date.parse(a.at))&&['learn','review','practice','answer'].includes(a.route)){
      if(a.kind==='unit'){
        const u=(window.COURSE_UNITS||[]).find(unit=>unit.id===a.knowledgeId&&unit.sectionId===a.sectionId);
        if(u){
          const questions=u.practice.map(q=>q.id),cases=u.worked||[];
          const anchors={
            learn:u.steps, review:['formal',...(u.review||[])], practice:questions,
            answer:[...questions,...cases].map(id=>'answer-'+id).concat(cases.length?['worked',...cases.slice(1).map(id=>'worked-'+id)]:[])
          };
          href=a.route+'-'+u.sectionId.replace('.','-')+'.html'+(anchors[a.route].includes(a.anchor)?'#'+a.anchor:'');
          title='§'+u.sectionId+' '+u.title;
        }
      }
      if(a.kind==='sample'){
        const anchors={learn:data.steps.map(s=>s.id),review:['definition','symbols','derivation','worked-answer','measure-proof','pitfalls'],practice:['problem-givens','practice-form','practice-hint'],answer:['answer','problem-givens']};
        href=a.route+'.html'+(anchors[a.route].includes(a.anchor)?'#'+a.anchor:'');
        title='条件概率样板';
      }
    }
    const old=state.unit.visited.length||Object.keys(state.units||{}).length;panel.hidden=!href&&!old;panel.replaceChildren();if(panel.hidden)return;
    const copy=document.createElement('div'),label=document.createElement('small'),strong=document.createElement('strong'),link=document.createElement('a');label.textContent=href?'上次读到':'本机已有学习记录';strong.textContent=title||'继续你的课程';copy.append(label,strong);link.href=href||'contents.html#records';link.className='resume-action';link.textContent=href?'继续学习 →':'查看已有记录 →';panel.append(copy,link);
  }
  function refresh(){readLatest();if(page==='contents')renderRecords();restoreSample();renderResume();if(page==='learn')$('[data-action="toggle-unsure"]').setAttribute('aria-pressed',String(state.unit.unsure));}
  renderResume();window.addEventListener('pageshow',e=>{if(e.persisted)refresh();});window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)refresh();});
  if(!persistent)$('#storage-notice').hidden=false;
  if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
    navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{const el=$('#offline-status');if(el)el.textContent='本机已缓存已开放课程与目录，可离线重读';}).catch(()=>{const el=$('#offline-status');if(el)el.textContent='可使用下载的离线版阅读';});
  }
})();
