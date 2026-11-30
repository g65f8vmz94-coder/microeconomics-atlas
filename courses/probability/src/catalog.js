(() => {
  'use strict';
  const input = document.getElementById('catalog-search');
  if (!input) return;

  const catalog = input.closest('main');
  const status = document.getElementById('search-status');
  const overview = status.textContent;
  const chapters = Array.from(catalog.querySelectorAll('.catalog-chapter'));
  const filters = Array.from(catalog.querySelectorAll('[data-catalog-filter]'));
  const empty = document.getElementById('no-results');
  const clear = document.getElementById('catalog-clear');

  function fold(text) {
    return text.normalize('NFKC').toLowerCase().trim();
  }

  function topicText(text) {
    return fold(text)
      .replace(/条件数学期望|条件均值/g, '条件期望')
      .replace(/重期望|塔式法则|迭代期望|tower property/g, '全期望')
      .replace(/贝叶斯(?:公式|定理)|bayes(?:' theorem)?/g, '贝叶斯')
      .replace(/均方误差|\bmse\b/g, '平方误差')
      .replace(/累积分布函数|\bcdf\b/g, '分布函数')
      .replace(/lognormal/g, '对数正态');
  }

  // Keep textbook item numbers exact. For example, 例2.3 is distinct from 例2.30.
  function bookText(text) {
    return fold(text).replace(/\s+/g, '').replace(/第(\d+)题/g, '题$1');
  }

  function chapterNumber(value) {
    return ({一:'1',二:'2',三:'3',四:'4',五:'5'})[value] || value;
  }

  function sourceKeys(text) {
    const normalized = bookText(text);
    const keys = new Set();
    for (const match of normalized.matchAll(/(?:练习|习题)(\d+\.\d+)题(\d+(?:\(\d+\))?(?:[、,]\d+(?:\(\d+\))?)*)/g)) {
      for (const number of match[2].split(/[、,]/)) {
        keys.add('题' + match[1] + '/' + number);
        keys.add('题' + match[1] + '/' + number.split('(')[0]);
      }
    }
    for (const match of normalized.matchAll(/习题([一二三四五]|[1-5])题(\d+(?:\(\d+\))?)/g)) {
      const prefix = '章末' + chapterNumber(match[1]) + '/';
      keys.add(prefix + match[2]); keys.add(prefix + match[2].split('(')[0]);
    }
    for (const match of normalized.matchAll(/例(?:题)?(\d+\.\d+)([′'’]?)/g)) keys.add('例'+match[1]+(match[2]?'′':''));
    for (const match of normalized.matchAll(/第一次作业(?:题)?(\d+)/g)) keys.add('作业'+match[1]);
    return keys;
  }

  function parseQuery(text) {
    const compact = bookText(text);
    const ex = /^(?:教材)?(?:课后)?(?:练习(?:题)?|习题|§)?(\d+\.\d+)(?:题|[-#])(\d+(?:\(\d+\))?)$/.exec(compact);
    if (ex) return { reference: '题' + ex[1] + '/' + ex[2] };
    const chapterExercise = /^(?:教材)?习题([一二三四五]|[1-5])题(\d+(?:\(\d+\))?)$/.exec(compact);
    if (chapterExercise) return { reference: '章末' + chapterNumber(chapterExercise[1]) + '/' + chapterExercise[2] };
    const example = /^(?:教材)?例(?:题)?(\d+\.\d+)([′'’]?)$/.exec(compact);
    if (example) return { reference: '例'+example[1]+(example[2]?'′':'') };
    const homework=/^(?:第一次作业|作业)(?:题)?(\d+)$/.exec(compact);
    if(homework)return {reference:'作业'+homework[1]};
    const scoped = /^(?:§\s*|第\s*)?(\d+\.\d+)(?:\s*节)?(?=\s|$)\s*/.exec(fold(text));
    const chapter = /^(?:第)?([一二三四五]|\d+)章$/.exec(compact);
    const rest = scoped ? fold(text).slice(scoped[0].length) : text;
    return {
      section: scoped?.[1],
      chapter: chapter && chapterNumber(chapter[1]),
      tokens: chapter ? [] : topicText(rest).split(/\s+/u).filter(Boolean)
    };
  }

  const rows = Array.from(catalog.querySelectorAll('.catalog-row,.catalog-extra'), node => {
    const index = node.querySelector('.catalog-index');
    const entries = Array.from(node.querySelectorAll('[data-catalog-entry]'), entry => ({
      node: entry,
      words: topicText(entry.dataset.terms),
      references: sourceKeys(entry.dataset.source)
    }));
    return {
      node, index, entries, extra: node.classList.contains('catalog-extra'),
      defaultSummary: index?.querySelector('summary span')?.textContent,
      words: topicText(node.dataset.search),
      openBeforeSearch: false,
      summary: index?.querySelector('summary span')
    };
  });

  let view = 'all';
  let previousQuery = false;

  function applyFilter(writeLocation) {
    for(const a of catalog.querySelectorAll("[data-full-book]")) a.href="book.html"+(input.value.trim()?"?q="+encodeURIComponent(input.value.trim()):"");
    const value = input.value.trim();
    const searching = Boolean(value);
    const query = parseQuery(value);
    const hasTerms = Boolean(query.tokens?.length);
    let sectionCount = 0;
    let entryCount = 0;
    let extraCount = 0;

    for (const row of rows) {
      if (searching && !previousQuery && row.index) row.openBeforeSearch = row.index.open;
      const inScope = (!query.section || query.section === row.node.dataset.section) &&
        (!query.chapter || (row.node.dataset.chapter || row.node.dataset.section.split('.')[0]) === query.chapter) &&
        (view === 'all' || row.node.dataset.status === view);
      let matches = 0;
      for (const entry of row.entries) {
        const found = inScope && (query.reference
          ? (entry.references.has(query.reference) || (entry.node.dataset.catalogEntry==='original' && entry.references.has(query.reference.split('(')[0])))
          : hasTerms && query.tokens.every(word => entry.words.includes(word)));
        entry.node.hidden = Boolean(query.reference || hasTerms) && !found;
        if (found) matches++;
      }
      const matchesSection = !query.reference && (!hasTerms || query.tokens.every(word => row.words.includes(word)));
      row.node.hidden = !inScope || (!matchesSection && !matches);
      row.node.classList.toggle('has-catalog-matches', matches > 0);
      if (row.index) {
        row.index.hidden = searching && (hasTerms || Boolean(query.reference)) && !matches;
        if (searching) row.index.open = matches > 0 || row.openBeforeSearch;
        else if (previousQuery) row.index.open = row.openBeforeSearch;
        row.summary.textContent = matches ? '匹配内容（' + matches + '）' : row.defaultSummary;
      }
      if (!row.node.hidden) { if(row.extra)extraCount++;else sectionCount++; entryCount+=matches; }
    }
    for (const chapter of chapters) chapter.hidden = !chapter.querySelector('.catalog-row:not([hidden]),.catalog-extra:not([hidden])');
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.catalogFilter === view));
    status.textContent = searching
      ? (entryCount ? '找到 '+entryCount+' 项匹配' : '找到 '+sectionCount+' 个小节')
      : view !== 'all' && filters.length ? '筛选得到的小节共 ' + sectionCount + ' 个' : overview;
    empty.hidden = sectionCount+extraCount !== 0;
    clear.hidden = !input.value;
    catalog.classList.toggle('catalog-searching', searching);
    previousQuery = searching;

    if (writeLocation) {
      const url = new URL(location.href);
      if (value) url.searchParams.set('q', value); else url.searchParams.delete('q');
      if (view !== 'all') url.searchParams.set('view', view); else url.searchParams.delete('view');
      if (url.href !== location.href) try { history.replaceState(history.state, '', url); } catch { /* Local-file viewers may forbid changing the URL. */ }
    }
  }

  function restoreLocation() {
    const params = new URLSearchParams(location.search);
    input.value = params.get('q') || '';
    view = ['ready','reference'].includes(params.get('view')) ? params.get('view') : 'all';
    applyFilter(false);
  }

  let composing = false;
  input.addEventListener('compositionstart', () => { composing = true; });
  input.form.addEventListener('submit', event => {
    event.preventDefault();
    if (composing || !input.value.trim()) return;
    applyFilter(true);
    const row = catalog.querySelector('.catalog-row:not([hidden]),.catalog-extra:not([hidden])');
    const result = row?.querySelector('.catalog-entry:not([hidden]) .catalog-entry-title');
    const first = row?.querySelector('.catalog-index');
    const destination = first?.open && result ? result : row?.querySelector('.row-links a') || row?.querySelector('h3,summary') || empty.querySelector('button');
    destination.focus({preventScroll:true});
    destination.scrollIntoView({block:'center'});
  });
  input.addEventListener('input', event => { if (!composing && !event.isComposing) applyFilter(true); });
  input.addEventListener('compositionend', () => { composing = false; applyFilter(true); });
  for (const button of filters) button.addEventListener('click', () => {
    view = button.dataset.catalogFilter;
    applyFilter(true);
  });
  for (const button of catalog.querySelectorAll('[data-catalog-clear]')) button.addEventListener('click', () => {
    input.value = '';
    view = 'all';
    applyFilter(true);
    input.focus();
  });
  window.addEventListener('popstate', restoreLocation);
  window.addEventListener('pageshow', event => { if (event.persisted) restoreLocation(); });
  restoreLocation();
})();
