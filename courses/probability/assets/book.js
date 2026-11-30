(() => {
  'use strict';
  const form = document.querySelector('[data-book-form]');
  if (!form) return;
  const input = document.getElementById('book-q');
  const filter = document.getElementById('book-filter');
  const status = document.querySelector('[data-book-count]');
  const empty = document.querySelector('[data-book-empty]');
  const groups = [...document.querySelectorAll('[data-book-group]')];
  const clean = s => s.normalize('NFKC').toLowerCase().replace(/\s+/gu, '');
  const normalizeTerm = s => clean(s).replace(/条件数学期望|条件均值/g,'条件期望').replace(/累积分布函数|cdf/g,'分布函数').replace(/马尔可夫/g,'马尔科夫');
  function parseQuery(value) {
    const q = clean(value).replace(/^教材/, '').replace(/第(\d+)题?(?=$|\(\d+\)$)/,'题$1');
    let m = /^例(?:题)?(\d+)\.(\d+)([′'’])?$/.exec(q);
    if (m) return {id:'example-'+m[1]+'-'+Number(m[2])+(m[3]?'-prime':'')};
    m = /^(?:§|练习(?:题)?|习题)?(\d+)\.(\d+)(?:题|[-/#])(\d+)(?:\(\d+\))?$/.exec(q);
    if (m) return {id:'exercise-'+m[1]+'-'+m[2]+'-'+Number(m[3])};
    m = /^(?:章末习题|习题)([一二三四五1-5])(?:题|[-/#])?(\d+)(?:\(\d+\))?$/.exec(q);
    if (m) return {id:'chapter-'+({一:1,二:2,三:3,四:4,五:5}[m[1]]||m[1])+'-'+Number(m[2])+(m[3]?'-prime':'')};
    m = /^(作业|第一次作业|补充题)(?:题)?(\d+)$/.exec(q);
    if (m) return {id:(m[1]==='补充题'?'supp-':'homework-')+m[2].padStart(2,'0')};
    m = /^(?:§|第)?(\d+\.\d+)(?:节)?$/.exec(q);
    if (m) return {group:m[1]};
    m = /^第?([一二三四五1-5])章$/.exec(q);
    if (m) return {chapter:String({一:1,二:2,三:3,四:4,五:5}[m[1]]||m[1])};
    return {terms:value.trim().split(/\s+/u).filter(Boolean).map(normalizeTerm)};
  }
  const lists = groups.map(group => ({
    group, key:group.dataset.bookGroup,
    items:[...group.querySelectorAll('[data-book-item]')].map(node => ({
      node, text:normalizeTerm(node.querySelector('.book-ref').textContent+' '+node.dataset.title+' '+group.querySelector('summary').childNodes[0].textContent)
    }))
  }));
  function currentTarget() { return document.getElementById(location.hash.slice(1)); }
  function revealTarget(scroll) {
    const target=currentTarget();
    if (!target) return;
    const group=target.closest('[data-book-group]');
    if (group) group.open=true;
    if (target.id==='local-book') target.open=true;
    if (scroll) requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
  }
  function display(updateURL) {
    const q=input.value.trim(), parsed=parseQuery(q), st=filter.value;
    form.closest('main').toggleAttribute('data-active-query',Boolean(q||st!=='all'));
    let total=0;
    for (const {group,key,items} of lists) {
      let count=0;
      for (const {node,text} of items) {
        const match=parsed.id ? node.id===parsed.id : parsed.group ? parsed.group===key :
          parsed.chapter ? (key.startsWith(parsed.chapter+'.')||key==='ch'+parsed.chapter+'-end') :
          parsed.terms.every(term=>text.includes(term));
        const visible=match && (st==='all'||(node.dataset.ready==='true')===(st==='full'));
        node.hidden=!visible;
        if (visible) count++;
      }
      total+=count;
      group.hidden=!count;
      group.querySelector('summary span').textContent=count+' 项';
      group.open=Boolean((q||st!=='all')&&count);
    }
    status.textContent='共 '+total+' 项'+(q?'匹配「'+q+'」':'');
    empty.hidden=total>0;
    if (updateURL) {
      const url=new URL(location.href);url.hash='';
      if (q) url.searchParams.set('q',q);else url.searchParams.delete('q');
      if (st!=='all') url.searchParams.set('state',st);else url.searchParams.delete('state');
      try{history.replaceState(null,'',url);}catch{}
    }
    revealTarget(false);
  }
  function restore() {
    const params=new URLSearchParams(location.search);
    input.value=params.get('q')||'';
    filter.value=!filter.hidden && ['full','pending'].includes(params.get('state'))?params.get('state'):'all';
    display(false); revealTarget(Boolean(location.hash));
  }
  let composing=false;
  input.addEventListener('compositionstart',()=>{composing=true;});
  input.addEventListener('compositionend',()=>{composing=false;display(true);});
  form.addEventListener('submit',ev=>{
    ev.preventDefault();
    if(composing)return;
    display(true);
    if(!input.value.trim())return;
    const heading=form.closest('main').querySelector('[data-book-group]:not([hidden]) [data-book-item]:not([hidden]) h3');
    if(heading){
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    }
  });
  input.addEventListener('input',()=>{if(!composing)display(true);});
  filter.addEventListener('change',()=>display(true));
  form.querySelector('[data-book-reset]').addEventListener('click',()=>{input.value='';filter.value='all';display(true);input.focus();});
  document.querySelector('.book-jumps').addEventListener('click',ev=>{
    if(ev.target.closest('a')){input.value='';filter.value='all';display(true);}
  });
  window.addEventListener('hashchange',()=>revealTarget(true));
  window.addEventListener('popstate',restore);
  restore();

  const source=document.getElementById('local-book');
  const picker=document.getElementById('book-pdf');
  const message=document.getElementById('book-pdf-status');
  const opener=document.getElementById('book-open-pdf');
  const links=[...document.querySelectorAll('[data-pdf-page]')];
  const initialPage=Number(new URLSearchParams(location.search).get('pdfPage'));
  let pdf='', requestedPage=Number.isInteger(initialPage)&&initialPage>=1&&initialPage<=323?initialPage:11, selection=0;
  if (location.hash==='#local-book' && requestedPage!==11) {
    source.open=true;
    message.textContent='选择清晰版教材即可打开 PDF 第 '+requestedPage+' 页。';
  }
  function refreshFileLinks() {
    for (const a of links) {
      a.setAttribute('href',pdf ? pdf+'#page='+a.dataset.pdfPage : "../../reader.html?id=probability-6ccd6f1ac7bd&course=probability&page="+a.dataset.pdfPage);
      if(pdf){a.target='_blank';a.rel='noopener';}else{a.removeAttribute('target');}
    }
    opener.hidden=!pdf;
    if(pdf) {opener.href=pdf+'#page='+requestedPage;opener.textContent='打开 PDF 第 '+requestedPage+' 页 ↗';}
    else opener.removeAttribute('href');
  }
  for (const link of links) link.addEventListener('click',()=>{
    requestedPage=Number(link.dataset.pdfPage);
    if (!pdf && link.hash === '#local-book'){
      source.open=true;message.textContent='请先选择教材文件，将打开 PDF 第 '+requestedPage+' 页。';
      requestAnimationFrame(()=>picker.focus({preventScroll:true}));
    }
  });
  picker.addEventListener('change',async()=>{
    const ticket=++selection, file=picker.files[0];
    if(pdf) URL.revokeObjectURL(pdf);
    pdf='';refreshFileLinks();message.textContent='';
    if(!file)return;
    try{
      const [header,trailer]=await Promise.all([file.slice(0,5).text(),file.slice(-1024).text()]);
      if(ticket!==selection)return;
      if(header!=='%PDF-' || file.size!==174125771 || !trailer.includes('<2903d7637d33fb5466711a6ba39b9b96>')){
        message.textContent='文件与已核对的 323 页清晰版不匹配。可按条目所列的印刷页手动查阅。';return;
      }
      pdf=URL.createObjectURL(file);refreshFileLinks();
      message.textContent='已选 '+file.name+'。各题的“查看教材原页”现可直接跳页。';
    }catch{if(ticket===selection)message.textContent='浏览器未能读取文件，可按印刷页手动查阅。';}
  });
})();
