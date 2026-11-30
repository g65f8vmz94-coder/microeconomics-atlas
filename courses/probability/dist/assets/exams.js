(() => {
  'use strict';
  const chooser=document.querySelector('.stats-switch');
  if(chooser){
    const buttons=[...chooser.querySelectorAll('button')], panels=[...document.querySelectorAll('[data-param-panel]')];
    function select(value,save=false){
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.chooseParam===value)));
      panels.forEach(p=>p.hidden=p.dataset.paramPanel!==value);
      if(save){
        try{
          const url=new URL(location.href);
          if(value==='variance')url.searchParams.set('target','variance');else url.searchParams.delete('target');
          if(/^#confidence-(?:mean|variance)/.test(url.hash))url.hash='comparison';
          history.replaceState(history.state,'',url);
        }catch{}
      }
    }
    buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.chooseParam,true)));
    function restoreTarget(){
      const url=new URL(location.href),hash=url.hash;
      const target=hash.startsWith('#confidence-variance')?'variance':hash.startsWith('#confidence-mean')?'mu':url.searchParams.get('target');
      select(target==='variance'?'variance':'mu');
    }
    window.addEventListener('pageshow',restoreTarget);window.addEventListener('hashchange',restoreTarget);window.addEventListener('popstate',restoreTarget);
    restoreTarget();chooser.hidden=false;
  }
  const picker=document.getElementById('exam-pdf');
  if(!picker)return;
  const section=document.getElementById('exam-original'), status=document.getElementById('exam-file-status');
  const opener=document.getElementById('exam-open-page'), accepted=JSON.parse(document.getElementById('exam-file-ids').textContent);
  const links=[...document.querySelectorAll('[data-exam-page]')];
  let url='', selected='', wanted='', page=1, ticket=0, question=0, alternatePages=null;
  function pageFor(number, fallback) {
    return alternatePages?.[number-1] || fallback;
  }
  function refresh(){
    for(const a of links){
      const matches=selected && a.dataset.exam===selected;
      a.href=matches?url+'#page='+pageFor(Number(a.dataset.examQuestion),a.dataset.examPage):'#exam-original';
      if(matches){a.target='_blank';a.rel='noopener';}else a.removeAttribute('target');
    }
    opener.hidden=!url || (wanted && wanted!==selected);
    if(!opener.hidden){
      const target=pageFor(question,page);
      opener.href=url+'#page='+target;opener.textContent='打开 PDF 第 '+target+' 页 ↗';
    }else opener.removeAttribute('href');
  }
  for(const a of links)a.addEventListener('click',()=>{
    wanted=a.dataset.exam;question=Number(a.dataset.examQuestion)||0;page=Number(a.dataset.examPage);refresh();
    if(wanted===selected)return;
    section.open=true;status.textContent='请先选择对应试卷，将打开 PDF 第 '+page+' 页。';
    requestAnimationFrame(()=>picker.focus({preventScroll:true}));
  });
  picker.addEventListener('change',async()=>{
    const current=++ticket, file=picker.files[0];
    if(url)URL.revokeObjectURL(url);
    url='';selected='';alternatePages=null;refresh();status.textContent='';if(!file)return;
    try{
      if(file.size>12*1024*1024)throw Error('size');
      const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
      if(current!==ticket)return;
      const hash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
      if(!Object.hasOwn(accepted,hash))throw Error('edition');
      selected=accepted[hash].id;alternatePages=accepted[hash].pages;url=URL.createObjectURL(file);refresh();
      status.textContent='已识别 '+file.name+'。'+(wanted && wanted!==selected?'请用这份卷子对应的“查原题”链接。':'可打开选定原页。');
    }catch{if(current===ticket)status.textContent='未匹配到所列原卷，可用题目旁的 PDF 页码手动翻查。';}
  });
})();
