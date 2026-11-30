'use strict';
(async function () {
  const byId = id => document.getElementById(id);
  const main = byId('main');
  const templates = [...main.querySelectorAll('template')];
  const questions = templates.map(t => {
    const sheet = t.content.querySelector('.sheet');
    return {id:sheet.dataset.question, points:Number(sheet.dataset.points),
      parts:[...sheet.querySelectorAll('[data-part]')].map(n => n.dataset.part)};
  });
  const parts = questions.flatMap(q => q.parts);
  const full = questions.reduce((n, q) => n + q.points, 0);
  const options = {id:main.dataset.paper, duration:Number(main.dataset.duration)*60000,
    parts:new Set(parts), steps:id => window.DiagnosticMarking?.[id]?.steps.map(s => s.points)};
  let volatile = false;
  const store = await DiagnosticStore.open(options, () => {
    volatile = true;
    byId('storage-warning').hidden = false;
    byId('storage-warning').textContent = '浏览器暂时无法保存到本机。本页仍可作答，请保留纸面答卷，关闭或刷新可能丢失记录。';
  });
  let bus;
  try { bus = new BroadcastChannel('probability-between-diagnostic-'+options.id); } catch {}
  let record = {attempts:[]}, attempt, page = 0, mode = '', mounted = '', keyPromise;
  let writing = 0, expiring = false, threshold = '', action = null, focusedTarget = '';
  const date = ms => new Intl.DateTimeFormat('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(ms);
  const node = (tag, value, cls) => {
    const n = document.createElement(tag);
    if (value !== undefined) n.textContent = value;
    if (cls) n.className = cls;
    return n;
  };
  const button = (label, act) => {
    const b = node('button', label); b.type = 'button'; b.dataset.action = act; return b;
  };
  const answered = id => Boolean(attempt?.paper[id] || attempt?.answers[id]?.trim());
  const readPos = () => new URL(location.href).searchParams;
  const bookmark = 'probability-diagnostic-position:'+options.id;
  function savedQuestion(id) {
    try {
      const saved = JSON.parse(localStorage.getItem(bookmark));
      return saved?.id===id && Number.isInteger(saved.page) && saved.page>=0 && saved.page<questions.length ? saved.page : 0;
    } catch { return 0; }
  }
  function setPos(id, n, leaveRecap = false) {
    const url = new URL(location.href);
    if (id) { url.searchParams.set('attempt',id); url.searchParams.set('q',String(n+1)); }
    else { url.searchParams.delete('attempt'); url.searchParams.delete('q'); }
    for (const key of ['part','step']) url.searchParams.delete(key);
    if (leaveRecap) { url.searchParams.delete('from'); url.searchParams.delete('section'); }
    focusedTarget = '';
    url.hash = '';
    history.replaceState(null,'',url);
    try { if (id) localStorage.setItem(bookmark,JSON.stringify({id,page:n})); } catch {}
  }
  let mathFrame = 0;
  function checkFormulaWidths() {
    cancelAnimationFrame(mathFrame);
    mathFrame = requestAnimationFrame(() => {
      const root = mode === 'sitting' ? byId('question') : byId('review-question');
      for (const group of root.querySelectorAll('.stem,.ask,.derivation,.mark-steps h4')) {
        let overflow = false;
        for (const formula of group.querySelectorAll('.math-block,.math-inline,.responsive-table')) {
          const wide = formula.scrollWidth > formula.clientWidth + 2;
          overflow ||= wide;
          if (wide && !formula.hasAttribute('tabindex')) {
            formula.tabIndex = 0;
            formula.setAttribute('aria-label','数学内容，可横向滚动');
          }
        }
        let cue = group.querySelector('.formula-cue');
        if (overflow && !cue) {
          cue = node('p','较长的公式或表格可左右滑动。','formula-cue');
          group.append(cue);
        }
        if (cue) cue.hidden = !overflow;
      }
    });
  }
  main.addEventListener('toggle',checkFormulaWidths,true);
  window.addEventListener('resize',checkFormulaWidths);
  document.fonts?.ready.then(checkFormulaWidths);
  function heading() { return document.querySelector((mode === 'sitting' ? '#question' : '#review-question')+' .sheet-title h2'); }
  function goto(n, focus = true) {
    if (!attempt) return;
    page = Math.min(questions.length-1, Math.max(0, n));
    setPos(attempt.id, page);
    paint();
    if (focus) heading()?.focus();
  }
  async function run(command, notify = true) {
    const result = await store.run(command);
    record = result.record;
    if (result.changed && notify) { if (bus) bus.postMessage('changed'); }
    paint();
  }
  function ensureKey() {
    if (window.DiagnosticMarking) return Promise.resolve();
    if (!keyPromise) keyPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = main.dataset.marking || 'assets/diagnostic-2020-b-review.js';
      s.onload = () => window.DiagnosticMarking ? resolve() : reject(new Error('missing key'));
      s.onerror = () => { s.remove(); reject(new Error('unavailable')); };
      document.head.append(s);
    });
    return keyPromise;
  }
  function tiles(parent, review) {
    if (!parent.childElementCount) {
      questions.forEach((_,i) => {
        const b = button('', 'page'); b.dataset.index = i;
        b.append(node('b',String(i+1)),node('small'));
        parent.append(b);
      });
    }
    [...parent.children].forEach((b,i) => {
      const ids = questions[i].parts;
      let label;
      if (review) {
        const m = statusOf(ids);
        label = m.done === m.total ? '已核' : m.done ? '在核' : '待核';
      } else {
        const count = ids.filter(answered).length;
        label = count === ids.length ? '已答' : count ? '部分' : '未答';
      }
      b.lastChild.textContent = label;
      b.setAttribute('aria-label','第 '+(i+1)+' 题，'+label);
      if (i === page) b.setAttribute('aria-current','step'); else b.removeAttribute('aria-current');
    });
  }
  function pager(container) {
    container.querySelector('[data-action="prev"]').disabled = page === 0;
    const end = page === questions.length-1;
    const next = container.querySelector('[data-action="next"]');
    next.disabled = end;
    if (mode === 'sitting') { next.hidden = end; byId('last-submit').hidden = !end; }
  }
  function tick() {
    if (mode === 'unavailable') {
      const latest = record.attempts.at(-1);
      if (latest && !latest.submittedAt && Date.now() >= latest.deadline && !expiring) {
        expiring = true;
        run({type:'read'}).finally(() => { expiring = false; });
      }
    }
    if (mode !== 'sitting' || !attempt) return;
    const seconds = Math.max(0,Math.ceil((attempt.deadline-Date.now())/1000));
    byId('clock').textContent = Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    byId('clock').classList.toggle('near',seconds<=300);
    const mark = seconds<=60 ? '1 分钟' : seconds<=300 ? '5 分钟' : '';
    if (mark && mark!==threshold) byId('clock-alert').textContent = '剩余时间不足或等于 '+mark;
    threshold = mark;
    if (!seconds && !expiring) {
      expiring = true;
      run({type:'read'}).finally(() => { expiring = false; });
    }
  }
  function renderSitting(stamp) {
    if (mounted!==stamp) {
      byId('question').replaceChildren(templates[page].content.cloneNode(true)); mounted=stamp;
    }
    const sheet = byId('question');
    for (const box of sheet.querySelectorAll('[data-answer]')) {
      const value = attempt.answers[box.dataset.answer] || '';
      if (box.value!==value && !(writing && box===document.activeElement)) box.value=value;
    }
    for (const box of sheet.querySelectorAll('[data-paper]')) {
      if (!writing || box!==document.activeElement) box.checked=Boolean(attempt.paper[box.dataset.paper]);
    }
    byId('progress').textContent = '已作答 '+parts.filter(answered).length+' / '+parts.length+' 小问';
    byId('saved').textContent = volatile ? '仅本页暂存' : writing ? '正在保存…' : '本机已保存';
    tiles(byId('question-nav'),false); pager(byId('sitting')); tick();
  }
  function statusOf(ids) {
    let done=0,total=0,score=0,possible=0,missed=false;
    for (const id of ids) window.DiagnosticMarking[id].steps.forEach((s,i) => {
      const v=attempt.marks[id]?.[i]; total++; possible+=s.points;
      if (v!=null) { done++; score+=v; if(v<s.points) missed=true; }
    });
    return {done,total,score,possible,missed};
  }
  function remediation(parent, links) {
    for (const l of links) { const a=node('a',l.label+' ↗'); a.href=l.href; parent.append(a); }
  }
  function reviewSheet() {
    const fragment=templates[page].content.cloneNode(true);
    const pos=readPos();
    for (const part of fragment.querySelectorAll('[data-part]')) {
      const id=part.dataset.part, key=window.DiagnosticMarking[id];
      const mine=node('details',undefined,'original');
      mine.id='original-'+id;
      mine.open=true; mine.append(node('summary','我的原答卷'));
      if (attempt.answers[id]?.trim()) mine.append(node('p',attempt.answers[id],'literal'));
      if (attempt.paper[id]) mine.append(node('p','已在纸上作答，请对照纸面原稿。'));
      if (!answered(id)) mine.append(node('p','交卷时此问留空。'));
      if (pos.get('from')==='recap' && pos.get('part')===id) {
        const here=node('nav',undefined,'related recap-original-links');
        here.setAttribute('aria-label','此问的首考复盘与讲解');
        const back=node('a','返回首考复盘'); back.href=recapReturn(pos);
        here.append(back,node('b','对应讲解')); remediation(here,key.links); mine.append(here);
      }
      part.querySelector('.response').replaceWith(mine);
      if (key.solution) part.insertAdjacentHTML('beforeend',key.solution);
      const row=node('div',undefined,'grade-actions');
      const status=node('strong'); status.dataset.partScore=id;
      const good=button('本问全对','all'); good.dataset.partId=id;
      const zero=button('本问 0 分','zero'); zero.dataset.partId=id;
      row.append(status,good,zero); part.append(row);
      const steps=node('ol',undefined,'mark-steps');
      key.steps.forEach((s,i) => {
        const item=node('li'), h=node('h4',(i+1)+'. ');
        h.id='mark-'+id+'-'+i;
        if (s.labelHtml) h.insertAdjacentHTML('beforeend',s.labelHtml);
        else h.append(document.createTextNode(s.label));
        const work=node('div',undefined,'derivation'); work.innerHTML=s.html;
        const mark=node('label',undefined,'step-mark'); const caption=node('span','本步得分'); caption.id='points-'+id+'-'+i; mark.append(caption);
        const sel=node('select'); sel.dataset.grade=id; sel.dataset.step=i; sel.setAttribute('aria-labelledby',h.id+' '+caption.id);
        sel.append(new Option('待核','')); for (let v=0;v<=s.points;v++) sel.append(new Option(v+' 分',String(v)));
        mark.append(sel,node('span','/ '+s.points+' 分')); item.append(h,work,mark); steps.append(item);
      });
      const learning=node('div',undefined,'related'); learning.append(node('b','对应讲解')); remediation(learning,key.links);
      part.append(steps);
      if (key.markNotes) part.insertAdjacentHTML('beforeend',key.markNotes);
      if (key.section) learning.prepend(node('p',key.section,'reference-section'));
      part.append(learning);
    }
    byId('review-question').replaceChildren(fragment);
  }
  function markSummary() {
    const sum=statusOf(parts);
    byId('score-label').textContent = sum.done === sum.total ? '卷面自评' : '已核得分';
    byId('score').textContent = (sum.done ? sum.score : '—')+' / '+full;
    byId('checked-count').textContent = '已核 '+sum.done+' / '+sum.total+' 步';
    byId('score-note').textContent = sum.done===sum.total ? '已完成本次核分，可逐步调整。' : '未核步骤暂不计入。全部核完后显示卷面自评。';
    const target=byId('mistake-list'); const rows=[];
    questions.forEach((q,qi) => q.parts.forEach((id,pi) => {
      const s=statusOf([id]); if (!s.missed) return;
      const div=node('div',undefined,'mistake');
      const b=button('第 '+(qi+1)+' 题'+(q.parts.length>1?' · 第 '+(pi+1)+' 问':''),'part');
      b.dataset.partId=id; b.dataset.index=qi; div.append(b,node('span',s.done===s.total ? s.score+' / '+s.possible+' 分' : '尚有步骤待核'));
      remediation(div,window.DiagnosticMarking[id].links); rows.push(div);
    }));
    if (!rows.length) rows.push(node('p',sum.done===sum.total?'本次自评满分，没有失分小问。':'当前已核步骤还没有记下失分。'));
    target.replaceChildren(...rows);
    byId('checked').querySelector('[data-action="pending"]').disabled = sum.done===sum.total;
  }
  function renderReview(stamp) {
    const result=byId('checked');
    byId('submitted').textContent = (attempt.reason==='timeout'?'时间到，已自动交卷':'已手动交卷')+' · '+date(attempt.submittedAt)+' · 用时 '+Math.floor((attempt.submittedAt-attempt.startedAt)/60000)+' 分 '+Math.floor((attempt.submittedAt-attempt.startedAt)%60000/1000)+' 秒';
    const select=byId('history');
    if (select.options.length!==record.attempts.length) {
      select.replaceChildren(...record.attempts.map((a,i)=>new Option('第 '+(i+1)+' 次 · '+date(a.startedAt),a.id)).reverse());
    }
    select.value=attempt.id;
    if (!window.DiagnosticMarking) {
      byId('grade-body').hidden=true; byId('score').textContent='— / '+full;
      byId('review-status').textContent='正在打开分步解答…';
      if (!keyPromise) ensureKey().then(() => paint()).catch(() => {
        if (mode!=='checked') return;
        byId('review-status').textContent='答卷已保留。请恢复网络或打开完整离线网站，再重新加载核分内容。';
        result.querySelector('[data-action="retry"]').hidden=false;
      });
      return;
    }
    byId('grade-body').hidden=false; byId('review-status').textContent='';
    result.querySelector('[data-action="retry"]').hidden=true;
    if (mounted!==stamp) { reviewSheet(); mounted=stamp; }
    for (const sel of byId('review-question').querySelectorAll('[data-grade]')) {
      sel.value=attempt.marks[sel.dataset.grade]?.[sel.dataset.step] ?? '';
    }
    for (const tag of byId('review-question').querySelectorAll('[data-part-score]')) {
      const s=statusOf([tag.dataset.partScore]);
      tag.textContent=s.done===s.total ? s.score+' / '+s.possible+' 分' : '已核 '+s.done+' / '+s.total+' 步';
    }
    tiles(byId('review-nav'),true); pager(result); markSummary();
  }
  function recapReturn(pos) {
    const section=pos.get('section') || '';
    return 'diagnostic-recap.html'+(pos.get('from')==='recap' && /^(chapter-[1-5]|method-[a-z-]+|first-title)$/.test(section) ? '#'+section : '');
  }
  function paint() {
    const newest=record.attempts.at(-1);
    const pos=readPos();
    const fromRecap=pos.get('from')==='recap';
    const targetFirst=fromRecap && pos.has('attempt');
    const first=record.attempts[0];
    const invalidFirst=targetFirst && (!first?.submittedAt || first.id!==pos.get('attempt'));
    const sealed=targetFirst && newest && !newest.submittedAt && newest.id!==first?.id;
    byId('recap-unavailable').hidden=!(invalidFirst || sealed);
    if (invalidFirst || sealed) {
      for (const id of ['landing','sitting','checked']) byId(id).hidden=true;
      byId('review-question').replaceChildren(); byId('mistake-list').replaceChildren();
      byId('confirm-box').close(); action=null;
      byId('unavailable-copy').textContent=sealed && !invalidFirst
        ? '本卷正在重做，交卷后可从这里重看首考原答。'
        : '当前浏览器没有这份已交卷的首考记录。请回到当时作答的浏览器查看。';
      byId('resume-paper').textContent=sealed && !invalidFirst ? '继续本次闭卷作答' : '打开这套试卷';
      byId('return').hidden=false;
      mode='unavailable'; attempt=undefined; mounted=''; focusedTarget='';
      return;
    }
    const chosen=newest && (!newest.submittedAt ? newest : record.attempts.find(a=>a.id===pos.get('attempt')) || newest);
    const next=!chosen ? 'landing' : chosen.submittedAt ? 'checked' : 'sitting';
    if (chosen) {
      const requested=Number(pos.get('q'));
      page=pos.get('attempt')===chosen.id && Number.isInteger(requested) && requested>=1 && requested<=questions.length ? requested-1 : savedQuestion(chosen.id);
      if (pos.get('attempt')!==chosen.id) setPos(chosen.id,page);
    }
    if (mode!==next || attempt?.id!==chosen?.id) {
      byId('confirm-box').close(); action=null; mounted=''; threshold='';
      byId('question').replaceChildren(); byId('review-question').replaceChildren(); byId('mistake-list').replaceChildren();
      if (next==='checked') byId('announcement').textContent='已交卷，可以按步骤核分。';
    }
    mode=next; attempt=chosen;
    for (const id of ['landing','sitting','checked']) byId(id).hidden=id!==mode;
    byId('return').hidden=mode==='sitting';
    byId('start').disabled=false;
    const stamp=mode+'-'+(attempt?.id||'')+'-'+page;
    const layoutChanged = mounted !== stamp;
    if (mode==='sitting') renderSitting(stamp);
    if (mode==='checked') renderReview(stamp);
    if (mode==='checked') {
      const back=byId('recap-back');
      back.href=recapReturn(pos);
      back.textContent=fromRecap ? '返回首考复盘' : '三卷首考复盘';
      const part=pos.get('part');
      if (targetFirst && window.DiagnosticMarking && questions[page].parts.includes(part)) {
        const stamp=attempt.id+'/'+part+'/'+pos.get('step');
        if (focusedTarget!==stamp) {
          const original=byId('original-'+part);
          const target=pos.has('step') && /^\d+$/.test(pos.get('step'))
            ? original?.parentElement.querySelector('select[data-step="'+Number(pos.get('step'))+'"]') : original?.querySelector('summary');
          if (target) { focusedTarget=stamp; target.focus({preventScroll:true}); target.scrollIntoView({block:'start'}); }
        }
      }
    }
    if (layoutChanged) checkFormulaWidths();
  }
  const newId=() => crypto.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  async function start(previous) {
    const id=newId(); setPos(id,0,true);
    await run({type:'start',previous,id});
    if (mode==='sitting') heading()?.focus();
  }
  function confirmAction(kind) {
    action={kind,id:attempt.id,previous:record.attempts.at(-1)?.id || ''};
    const submit=kind==='submit';
    byId('dialog-title').textContent=submit?'现在交卷？':'开始新一次诊断？';
    const left=parts.filter(id=>!answered(id)).length;
    byId('dialog-copy').textContent=submit ?
      (left?'还有 '+left+' 个小问未作答。':'所有小问都已作答。')+'交卷后原答卷将锁定，可按步骤核分。' :
      '上一份答卷和核分记录会保留。新答卷从空白开始，重新计时 '+main.dataset.duration+' 分钟。';
    byId('confirm-action').textContent=submit?'确认交卷':'开始新答卷';
    const dialog=byId('confirm-box'); dialog.returnValue=''; dialog.showModal();
  }
  byId('confirm-box').addEventListener('close',async e => {
    const pending=action; action=null;
    if (!pending || e.target.returnValue!=='confirm' || pending.id!==attempt?.id) return;
    if (pending.kind==='submit') {
      await run({type:'submit',id:pending.id});
      if (mode==='checked') byId('checked').querySelector('h1').focus();
    } else await start(pending.previous);
  });
  byId('start').addEventListener('click',()=>start(''));
  main.addEventListener('click',e => {
    const b=e.target.closest('button[data-action]'); if (!b) return;
    switch(b.dataset.action) {
      case 'prev': goto(page-1); break;
      case 'next': goto(page+1); break;
      case 'page': goto(Number(b.dataset.index)); break;
      case 'hand-in': confirmAction('submit'); break;
      case 'again': confirmAction('again'); break;
      case 'retry': keyPromise=null; paint(); break;
      case 'pending': {
        const i=questions.findIndex(q=>q.parts.some(id=>{const s=statusOf([id]);return s.done<s.total;}));
        if(i>=0) { goto(i,false); [...byId('review-question').querySelectorAll('select')].find(s=>s.value==='')?.focus(); }
        break;
      }
      case 'part':
        goto(Number(b.dataset.index),false);
        byId('review-question').querySelector('[data-part="'+b.dataset.partId+'"] select')?.focus(); break;
      case 'all':
      case 'zero': {
        const part=b.dataset.partId;
        run({type:'grade',id:attempt.id,part,grades:options.steps(part).map((v,i)=>[i,b.dataset.action==='all'?v:0])}); break;
      }
    }
  });
  async function edit(type,part,value) {
    writing++;
    byId('saved').textContent=volatile?'仅本页暂存':'正在保存…';
    try { await run({type,id:attempt.id,part,value}); }
    finally { writing--; if(!writing) paint(); }
  }
  main.addEventListener('input',e=>{
    if (mode==='sitting' && e.target.matches('[data-answer]')) edit('answer',e.target.dataset.answer,e.target.value);
  });
  main.addEventListener('change',e=>{
    const el=e.target;
    if (el.id==='history') { setPos(el.value,0,true); paint(); }
    else if (mode==='sitting' && el.matches('[data-paper]')) edit('paper',el.dataset.paper,el.checked);
    else if (mode==='checked' && el.matches('[data-grade]'))
      run({type:'grade',id:attempt.id,part:el.dataset.grade,grades:[[Number(el.dataset.step),el.value===''?null:Number(el.value)]]});
  });
  const sync=()=>run({type:'read'});
  if(bus) bus.onmessage=sync;
  window.addEventListener('focus',sync); window.addEventListener('pageshow',sync);
  window.addEventListener('popstate',sync);
  document.addEventListener('visibilitychange',()=>{ if (!document.hidden) sync(); });
  await sync(); setInterval(tick,500);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
