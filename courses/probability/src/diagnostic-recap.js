'use strict';

(function () {
  const byId = id => document.getElementById(id);
  const cardNodes = [...document.querySelectorAll('.first-paper')];
  const papers = cardNodes.map(el => ({id:el.dataset.id, slug:el.dataset.slug, title:el.querySelector('h3').textContent}));
  const chapterNodes = [...document.querySelectorAll('[data-chapter]')];
  const ids = papers.map(p => p.id);
  const loads = new Map();
  const date = new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'numeric',day:'numeric'});
  let request = 0, signature, alarm, arrivalHash = location.hash;
  let openGroups = new Set();
  const openKey = 'probability-diagnostic-recap:expanded-v1';
  try { openGroups = new Set(JSON.parse(sessionStorage.getItem(openKey) || '[]')); } catch {}

  function el(tag, value, cls) {
    const node = document.createElement(tag);
    if (value != null) node.textContent = value;
    if (cls) node.className = cls;
    return node;
  }
  function link(label, href) {
    const a = el('a',label);
    a.href = href;
    return a;
  }
  function firstUrl(paper, first, section, target) {
    const url = new URL(paper.slug + '.html', location.href);
    url.searchParams.set('attempt',first);
    url.searchParams.set('from','recap');
    url.searchParams.set('section',section);
    url.searchParams.set('q',target?.q || 1);
    if (target?.part) url.searchParams.set('part',target.part);
    if (target?.step != null) url.searchParams.set('step',target.step);
    if (target?.part && target.step == null) url.hash = 'original-' + target.part;
    return url.href;
  }
  function resource(paper, group) {
    const name = 'DiagnosticRecap' + group;
    if (window[name]?.[paper.id]) return Promise.resolve(window[name][paper.id]);
    const src = 'assets/' + paper.slug + '-recap-' + group.toLowerCase() + '.js';
    if (!loads.has(src)) loads.set(src, new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = src;
      const fail = () => { loads.delete(src); script.remove(); reject(new Error('recap resource unavailable')); };
      script.onerror = fail;
      script.onload = () => window[name]?.[paper.id] ? resolve(window[name][paper.id]) : fail();
      document.head.append(script);
    }));
    return loads.get(src);
  }

  function paintCard(card, index) {
    const body = cardNodes[index].querySelector('[data-card]');
    const first = card.first;
    const complete = card.checked > 0 && card.checked === card.steps;
    const status = !first ? '未开考' : !first.submittedAt ? '首考进行中'
      : complete ? '已核完' : card.checked ? '部分已核' : '待核分';
    const meta = el('p', status,'paper-status');
    const score = el('p', complete ? String(card.earned) : '—','first-score');
    if (complete) score.append(el('small',' / 100'));
    const progress = el('p', '', 'score-detail');
    if (complete) progress.textContent = '首考自评 · '+date.format(first.startedAt);
    else if (card.checked) progress.textContent = '已核得 '+card.earned+' / '+card.checkedMax+' 分，另有 '+(card.possible-card.checkedMax)+' 分待核';
    else progress.textContent = !first ? '尚无首考记录' : first.submittedAt ? '已交卷，'+card.steps+' 步待核' : '交卷后可核分';
    const action = !first?.submittedAt || first.retaking
      ? link(first?.retaking ? '继续重做' : first ? '继续首考' : '查看试卷',card.slug+'.html')
      : link(complete ? '查看首考原答' : '核对首考分数',firstUrl(card,first.id,'first-title',card.pending));
    if (first?.attempts > 1) progress.append(el('span',first.retaking ? '本卷正在重做' : '已重做 '+(first.attempts-1)+' 次','retake-count'));
    body.replaceChildren(meta,score,progress,action);
  }

  function groupedMisses(misses, section) {
    const groups = new Map();
    for (const miss of misses) {
      const key = miss.paper.id + '/' + miss.part;
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(miss);
    }
    const list = el('ul',null,'miss-list');
    for (const rows of groups.values()) {
      const first = rows[0], item = el('li');
      const title = el('h4',first.paper.title+' · 第 '+first.q+' 题第 '+first.partNumber+' 问');
      const steps = el('ul',null,'step-losses');
      for (const miss of rows) {
        const li = el('li'), label = el('span');
        label.innerHTML = miss.label; // Only build-time rubric text, never a stored answer.
        li.append(el('b','第 '+(miss.index+1)+' 步'),label,el('span','得 '+miss.value+' / '+miss.max+' 分','step-score'));
        steps.append(li);
      }
      const nav = el('div',null,'miss-actions');
      nav.append(link('我的首考原答',firstUrl(first.paper,first.attempt,section,first)));
      nav.append(el('span','对应讲解','lesson-label'));
      for (const lesson of first.links) nav.append(link(lesson.label,lesson.href));
      nav.setAttribute('aria-label','首考原答和对应讲解');
      item.append(title, steps, nav); list.append(item);
    }
    return list;
  }
  function disclosure(id, summary) {
    const details = el('details',null,'breakdown');
    details.id = id;
    details.open = openGroups.has(id) || arrivalHash === '#'+id;
    details.append(summary);
    details.addEventListener('toggle',() => {
      if (!details.isConnected) return;
      if (details.open) openGroups.add(id); else openGroups.delete(id);
      try { sessionStorage.setItem(openKey,JSON.stringify([...openGroups])); } catch {}
    });
    return details;
  }
  function chapterTable(chapter, cards) {
    const table = el('table',null,'chapter-papers');
    table.append(el('caption','本章按试卷核对'));
    const head = table.createTHead().insertRow();
    for (const label of ['首考','失分','已核分值']) {
      const cell = el('th',label); cell.scope = 'col'; head.append(cell);
    }
    const body = table.createTBody();
    for (const card of cards) {
      const row = body.insertRow(), label = el('th',card.title);
      label.scope = 'row'; row.append(label);
      const t = chapter.byPaper[card.id];
      row.insertCell().textContent = t?.checked ? t.lost+' 分' : t ? '待核' : '—';
      row.insertCell().textContent = t ? t.checkedMax+' / '+t.possible+' 分' : card.first ? '首考进行中' : '未开考';
    }
    return table;
  }
  function paintChapters(model, submitted) {
    const checked = model.chapters.reduce((n,c) => n+c.checked,0);
    const total = model.chapters.reduce((n,c) => n+c.lost,0);
    byId('loss-total').textContent = checked ? '已确认失分 '+total+' 分' : '';
    byId('chapter-empty').hidden = Boolean(submitted);
    byId('chapter-key').hidden = !submitted;
    byId('chapter-rows').hidden = !submitted;
    byId('retake-note').hidden = !model.cards.some(c => c.first?.retaking);
    chapterNodes.forEach((host,i) => {
      host.replaceChildren();
      if (!submitted) return;
      const row = model.chapters[i], section = 'chapter-'+(i+1);
      const summary = el('summary'), title = el('span',null,'chapter-name');
      title.append(el('span','第 '+(i+1)+' 章','chapter-no'),el('b',host.dataset.title));
      const stat = el('span',row.checked ? '失 '+row.lost+' 分' : '待核','loss-number');
      const note = el('span','已核 '+row.checkedMax+' / '+row.possible+' 分','chapter-base');
      const meter = el('span',null,'chapter-meter');
      meter.setAttribute('aria-hidden','true');
      for (const [cls, amount] of [['earned-segment',row.earned],['lost-segment',row.lost]]) {
        const segment = el('i',null,cls);
        segment.style.width = (row.possible ? amount / row.possible * 100 : 0)+'%';
        meter.append(segment);
      }
      summary.append(title,stat,note,meter);
      const details = disclosure(section,summary);
      const body = el('div',null,'breakdown-body');
      body.append(el('p','已得 '+row.earned+' 分 · 已确认失 '+row.lost+' 分 · 余 '+(row.possible-row.checkedMax)+' 分待核。','audit-line'));
      body.append(chapterTable(row,model.cards));
      if (row.misses.length) body.append(groupedMisses(row.misses,section));
      if (row.lockedLoss) body.append(el('p','其中 '+row.lockedLoss+' 分来自正在重做的试卷，交卷后可看明细。','recap-foot'));
      if (!row.lost) body.append(el('p',row.checked ? '目前已核的步骤均获满分。' : '本章还没有已核的步骤。','recap-foot'));
      details.append(body);
      host.append(details);
    });
  }
  function paintRepeats(model) {
    const host = byId('repeat-rows');
    if (!model.repeated.length) {
      const text = model.cards.some(c=>c.checked)
        ? '当前可查看的首考记录中，还没有同类步骤在两道不同大题失分。'
        : '核分后，这里会列出反复失分的步骤和对应原答。';
      host.replaceChildren(el('p',text,'empty-state'));
      return;
    }
    host.replaceChildren(...model.repeated.map(m => {
      const id = 'method-'+m.id, summary = el('summary');
      summary.append(el('b',m.label),el('span',m.questions.size+' 道大题 · '+m.papers.size+' 套卷 · 失 '+m.lost+' 分','method-stat'));
      const details = disclosure(id,summary);
      const body = el('div',null,'breakdown-body');
      body.append(groupedMisses(m.misses,id)); details.append(body);
      return details;
    }));
  }
  function hideWhenUnavailable() {
    for (const c of cardNodes) c.querySelector('[data-card]').replaceChildren(el('p','暂未读取','muted'));
    byId('score-progress').textContent = '首考记录暂未读取';
    byId('loss-total').textContent = '';
    byId('retake-note').hidden = true;
    byId('chapter-rows').hidden = true;
    byId('chapter-key').hidden = true;
    for (const c of chapterNodes) c.replaceChildren();
    byId('chapter-empty').hidden = true;
    byId('repeat-rows').replaceChildren();
  }
  async function refresh() {
    if (document.hidden) return;
    const version = ++request;
    clearTimeout(alarm);
    let message = '浏览器暂时无法读取本机答卷。请在原来作答的浏览器中重试。';
    try {
      const records = await DiagnosticStore.firstByPaper(ids);
      if (version !== request) return;
      const deadlines = Object.values(records).map(r=>r.activeDeadline).filter(Boolean);
      if (deadlines.length) alarm = setTimeout(refresh,Math.max(50,Math.min(...deadlines)-Date.now()+50));
      const nextSignature = JSON.stringify(records);
      if (signature === nextSignature) return;
      message = '复盘所需的评分资料暂未载入。请重新读取，或恢复网络后再打开。';
      const points = {}, notes = {};
      // Remove historical question-level details immediately if another tab starts a retake.
      if (Object.values(records).some(r => r.retaking)) {
        byId('chapter-rows').hidden = true;
        byId('repeat-rows').replaceChildren();
      }
      await Promise.all(papers.map(async paper => {
        const first = records[paper.id];
        if (!first?.submittedAt) return;
        points[paper.id] = await resource(paper,'Points');
        const lost = points[paper.id].some(parts=>parts.some(part=>part.steps.some(([max],i) => {
          const mark = first.marks[part.id]?.[i];
          return Number.isInteger(mark) && mark >= 0 && mark < max;
        })));
        if (!first.retaking && lost) notes[paper.id] = await resource(paper,'Notes');
      }));
      if (version !== request) return;
      const model = RecapModel.summarize(papers,records,points,notes,chapterNodes.length);
      const submitted = model.cards.filter(c=>c.first?.submittedAt).length;
      const done = model.cards.filter(c=>c.steps && c.checked===c.steps).length;
      model.cards.forEach(paintCard);
      byId('score-progress').textContent = '已交 '+submitted+' / '+papers.length+' 套 · 核完 '+done+' 套';
      paintChapters(model,submitted); paintRepeats(model);
      byId('recap-alert').hidden = true; signature = nextSignature;
      if (arrivalHash) {
        const target = document.getElementById(arrivalHash.slice(1));
        if (target) {
          const focus = target.querySelector('summary') || target;
          focus.tabIndex = 0; focus.focus({preventScroll:true}); target.scrollIntoView({block:'start'});
        }
        arrivalHash = '';
      }
    } catch {
      if (version !== request) return;
      signature = undefined;
      hideWhenUnavailable();
      byId('recap-alert').querySelector('span').textContent = message;
      byId('recap-alert').hidden = false;
    }
  }
  const channels = [];
  for (const id of ids) {
    try {
      const channel = new BroadcastChannel('probability-between-diagnostic-'+id);
      channel.onmessage = refresh;
      channels.push(channel);
    } catch {}
  }
  byId('recap-retry').addEventListener('click',refresh);
  byId('main').addEventListener('click',event => {
    const source = event.target.closest('.breakdown a')?.closest('.breakdown');
    if (source) history.replaceState(null,'','#'+source.id);
  });
  window.addEventListener('pageshow',refresh);
  window.addEventListener('focus',refresh);
  document.addEventListener('visibilitychange',refresh);
  refresh();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
