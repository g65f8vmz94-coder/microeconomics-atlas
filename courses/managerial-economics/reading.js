const directory = [
  {id: 'enterprise-system', chapter: '第一章', section: '第一节', title: '现代企业制度与企业类型', pages: '3—21', summary: '茶饮店扩张后，谁拥有财产，谁承担债务？'},
  {id: 'production-goals', chapter: '第一章', section: '第二节', title: '企业生产经营的基本目标', pages: '22—41', summary: '多雇一个工时能多产多少？多出的产值值不值得这份工资？'},
  {id: 'agency-governance', chapter: '第一章', section: '第三节', title: '公司经营中的委托—代理问题', pages: '42—72', summary: '同一份业绩怎样影响下期报酬？一项经营决策又把风险转给了谁？'},
  {id: 'enterprise-location', chapter: '第二章', section: '', title: '企业选址', pages: '1—15', summary: '沿着原料地到市场的一条路，比较运费、熟练工与客户的位置。'},
];
directory.push(
  {id:'pricing-decisions', chapter:'第三章', section:'第一节', title:'如何定价', pages:'3—25', summary:'从统一价格到分组定价，比较企业的不同目标。'},
  {id:'pricing-products', chapter:'第三章', section:'第二节', title:'更复杂的定价问题', pages:'27—38', summary:'比较捆绑、包装与固定比例联产。'},
  {id:'pricing-interdependence', chapter:'第三章', section:'第三节', title:'企业间的依赖性', pages:'40—45', summary:'在竞争对手的反应中理解价格与策略。'},
  {id:'competition-characteristics', chapter:'第四章', section:'第一节', title:'企业竞争的特点与分类', pages:'3—18', summary:'从两家咖啡店出发，判断市场边界，再看美洲铝业的进入壁垒。'},
  {id:'competition-forces', chapter:'第四章', section:'第二节', title:'竞争强度与地位', pages:'20—42', summary:'识别五种力量，读服务器和个人电脑的历史份额表。'},
  {id:'competition-methods', chapter:'第四章', section:'第三节', title:'企业竞争的内容', pages:'44—55', summary:'在一家净化器厂的八项行动中，区分降本、降价和改进服务。'},
  {id:'competition-cases', chapter:'第四章', section:'第四节', title:'企业竞争实例', pages:'57—60', summary:'对照日本企业、钢铁和家庭用纸案例，区分已知结果与待验证的解释。'},
  {id:'game-foundations', chapter:'第五章', section:'第一节', title:'从博弈分类到读矩阵', pages:'2—13、17、22', summary:'从两家咖啡店的密封报价出发，逐格找出谁有理由改变选择。'},
  {id:'game-best-responses', chapter:'第五章', section:'第二节', title:'最佳反应与企业竞争', pages:'14—27', summary:'比较智猪与两张广告表，再算未来收益何时足以维持合作。'},
  {id:'game-risk-mixing', chapter:'第五章', section:'第三节', title:'保底收益与混合策略', pages:'28—31', summary:'分清保证值与实得值，用对手的无差异条件算混合概率。'},
  {id:'game-commitment', chapter:'第五章', section:'第四节', title:'可信承诺与行动顺序', pages:'32—35、37', summary:'关掉一条线，或把价格提前锁定，看对手会怎样回应。'},
  {id:'game-applications', chapter:'第五章', section:'第五节', title:'选址协调与合作剩余', pages:'36、38—39', summary:'移动饮料摊、错开投资项目，再算不同备选下双方愿接受的补偿。'}
);
directory.push(...[{"id": "finance-time-value", "chapter": "下半学期 · 第二章", "section": "第一节", "title": "把现金流放到同一天", "pages": "8—30", "summary": "标出收付款时点，比较复利、年金与不同频率的利率报价。"}, {"id": "finance-debt", "chapter": "下半学期 · 第二章", "section": "第二节", "title": "债券价格与债务成本", "pages": "31—42", "summary": "把票息和面值分别折现，由价格反求到期收益率。"}, {"id": "finance-equity-value", "chapter": "下半学期 · 第二章", "section": "第三节", "title": "股利增长与股票估值", "pages": "43—52", "summary": "先分清D₀与D₁，再把两阶段股利的终值放回正确时点。"}, {"id": "finance-capital-cost", "chapter": "下半学期 · 第二章", "section": "第四节", "title": "从资金成本到WACC", "pages": "53—58、78—80", "summary": "用市场价值算权重，区分旧债估值与新增资金报价。"}, {"id": "finance-leverage", "chapter": "下半学期 · 第二章", "section": "第五节", "title": "自制杠杆与MM定理", "pages": "59—77", "summary": "逐状态复制公司杠杆，再分别核算税盾与回购后的权益。"}, {"id": "finance-structure", "chapter": "下半学期 · 第二章", "section": "第六节", "title": "税盾困境与融资顺序", "pages": "81—86", "summary": "在原创演示中比较税盾与困境成本，再按资金缺口安排融资。"}]);
for (const unit of readingUnits) {
  if (unit.catalog) directory.push({id:unit.id, title:unit.title, ...unit.catalog});
}
const byId = new Map(readingUnits.map(u => [u.id, u]));
const chartRegistry = new Map(window.studyCharts.map(c => [c.id, c]));
const chartNodes = new Map();
const drafts = new Map();
const modeLabels = {lesson: '理解课', review: '同节复习', practice: '独立练习'};
const questionCharts = {
  'pricing-decisions': [['airline-segments','single-price','markup-bases'],['market-exit']],
  'pricing-products': [['channel-bundles','pack-sizes'],['joint-output']],
  'pricing-interdependence': [['price-game'],['price-game']],
  'production-goals': [['wheat-output','profit-input']],
  'agency-governance': [['agency-conflicts','governance-map']],
  'enterprise-location': [['location-evidence'],['location-evidence'],['freight-location','historical-wages']],
};
const pricingPracticeTitles = {
  'pricing-decisions': ['价格歧视与垄断题辨错', '统一价与市场退出'],
  'pricing-products': ['成套定价与交叉弹性', '联产品与免费处置'],
  'pricing-interdependence': ['广告竞争与纳什均衡', '价格匹配与最佳反应'],
};
const pricingPracticeSources = {
  'pricing-decisions': ['题库 3 单选 2（含原题及限定条件后的改编题）及题库 6 计算 25', '原创迁移题'],
  'pricing-products': ['题库 4 第 8 章第 7 题改编及题库 7 交叉弹性题', '原创迁移题'],
  'pricing-interdependence': ['题库 7「纳什均衡」第 1 题，重复博弈补充假设', '原创迁移题'],
};
function practiceTitle(u, index) {
  return pricingPracticeTitles[u.id]?.[index] || u.practice[index].title;
}
function escapeLabel(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function unitPath(mode, id) {
  const slug = mode === 'practice' && id === 'enterprise-system' ? 'enterprise-form' : id;
  return '#/' + mode + '/' + slug;
}
function chapterLabel(meta) { return [meta.chapter, meta.section].filter(Boolean).join(' · '); }
function catalogRows(chapter) {
  return directory.filter(item => item.chapter === chapter).map(meta => `
    <article class="catalog-row"><div class="catalog-main"><p class="unit-ref">${meta.section ? meta.section+' · ' : ''}${meta.source || '课件第 '+meta.pages+' 页'}</p>
      ${meta.section ? `<h3><a href="${unitPath('lesson',meta.id)}">${meta.title}</a></h3>` : ''}<p>${meta.summary}</p></div>
      <nav class="unit-routes" aria-label="${meta.title}的学习入口">${Object.entries(modeLabels).map(([mode,label]) =>
      link(unitPath(mode,meta.id),label,'route-link')).join('')}</nav></article>`).join('');
}
function catalogSections() {
  return `<div class="catalog-group"><h2>第一章　绪论</h2>${catalogRows('第一章')}</div>
    <div class="catalog-group"><h2><a href="#/lesson/enterprise-location">第二章　企业选址</a></h2>${catalogRows('第二章')}</div>
    <div class="catalog-group"><h2>第三章　价格战略</h2>${catalogRows('第三章')}</div>
    <div class="catalog-group"><h2>第四章　企业竞争</h2>${catalogRows('第四章')}</div>
    <div class="catalog-group"><h2>第五章　博弈论与企业竞争</h2>${catalogRows('第五章')}</div>
    <div class="catalog-group"><p class="unit-ref">下半学期 · 沿用原课件编号</p><h2 id="finance-catalog" tabindex="-1">第二章　企业融资决策</h2>${catalogRows('下半学期 · 第二章')}</div>
    <div class="catalog-group"><p class="unit-ref">下半学期 · 案例与题库</p><h2 id="investment-catalog" tabindex="-1">企业投资决策</h2>${catalogRows('下半学期 · 企业投资决策')}</div>`;
}
function contents() {
  app.innerHTML = `<header class="page-head"><div class="container"><p class="eyebrow">管理经济学 · 决策书房</p><h1>课程目录</h1>
    <p>上半学期从《绪论》读到《博弈论与企业竞争》，下半学期先算融资成本，再在《企业投资决策》中估算一个项目值多少钱。每个单元都可以直接打开理解课、同节复习和独立练习。</p></div></header>
    <section class="section"><div class="container catalog">${catalogSections()}${scopeNote()}</div></section>`;
}
function scopeNote() {
  return `<details class="fold scope"><summary>授课材料与考试范围</summary><div class="fold-body">
    <p>上半学期按《绪论》《企业选址》《价格战略》《企业竞争》《博弈论与企业竞争》五份授课PDF编排。下半学期沿《第二章 企业融资决策_1106.pdf》的原编号，拆为六个网站学习单元。《企业投资决策》六节以国际纸业工作簿和题库为依据，正式课件正文与页码待补。页码从各PDF封面起算，网站分节用于组织学习。</p>
    <p>融资中文作业共两部分，折现现金流模型 23 题、资本成本 9 题。题面、11 页参考解答和 6 页复算稿可在课程资料中对照。七套旧题库的本校期末原卷身份、考试覆盖上限、教材版次及印刷页码仍待核。第四章集中度公式来自复习笔记第 3 页。</p></div></details>`;
}
function unitHeader(meta, mode) {
  return `<header class="page-head unit-head"><div class="container"><p class="eyebrow"><a href="#/contents">课程目录</a><span>/</span>${chapterLabel(meta)}<span>/</span>${modeLabels[mode]}</p>
    <h1>${meta.title}</h1></div></header>`;
}
function disclosure(label, html, className = '') {
  return `<details class="fold ${className}"><summary>${label}</summary><div class="fold-body prose">${html}</div></details>`;
}
function selection(params, key, length, fallback = 0) {
  const raw = params.get(key);
  const index = raw && /^[1-9]\d*$/.test(raw) ? Number(raw) - 1 : -1;
  return index >= 0 && index < length ? index : fallback;
}
function lessonKey(id) { return 'me:lesson:' + id + ':step'; }
function readLessonStep(id, count) {
  try {
    const n = Number(sessionStorage.getItem(lessonKey(id)));
    if (Number.isInteger(n) && n >= 0 && n < count) return n;
  } catch { /* The current step is also in the URL. */ }
  return 0;
}
function stepMenu(u, step) {
  return `<details class="fold unit-menu"><summary>本节步骤 <span>${step + 1} / ${u.steps.length} · ${escapeLabel(u.steps[step].title)}</span></summary>
    <nav aria-label="本节步骤">${u.steps.map((s,i) => `<a href="${unitPath('lesson',u.id)}?step=${i+1}" ${i === step ? 'aria-current="step"' : ''}>${i+1}．${escapeLabel(s.title)}</a>`).join('')}</nav></details>`;
}
function chartHref(u, id) { return unitPath('lesson',u.id) + '?chart=' + id; }
function relatedCharts(u, ids) {
  return ids.map(id => link(chartHref(u,id), escapeLabel(chartRegistry.get(id).title), 'text-link')).join('');
}
function figureLink(unit, number, tab, label, from) {
  const step = unit.steps[number - 1];
  const query = new URLSearchParams({step: number, chart: step.chart, tab});
  if (from) query.set('from', from);
  return link(unitPath('lesson', unit.id) + '?' + query, escapeLabel(label), 'text-link');
}
function rememberTab(tab) {
  const [path, search] = location.hash.split('?');
  const params = new URLSearchParams(search);
  params.set('tab', tab);
  history.replaceState(null, '', path + '?' + params);
}
function chartBody(chart, key, step, requestedTab, fromPractice) {
  let entry = chartNodes.get(key);
  if (!entry) {
    const body = document.createElement('div');
    body.className = 'chart-content';
    body.dataset.chart = chart.id;
    const select = chart.mount(body, requestedTab || step.tab, rememberTab, step);
    entry = {body, select};
    chartNodes.set(key, entry);
  } else if (requestedTab && typeof entry.select === 'function') {
    entry.select(requestedTab, fromPractice);
  }
  return entry.body;
}
function lessonPracticeLink(u, step, from, fallbackLabel, tab) {
  const [id, question] = (from || '').split('.');
  const original = byId.get(id);
  if (original && /^[1-9]\d*$/.test(question) && original.practice[Number(question)-1]) {
    return link(unitPath('practice',id) + '?q=' + question, '回到习题 · ' + escapeLabel(practiceTitle(original, Number(question)-1)), 'text-link');
  }
  if (step.variants && tab) {
    const number = u.steps.indexOf(step) + 1;
    const matched = u.practice.flatMap((item,i) => item.refs?.some(ref =>
      (!ref.unit || ref.unit === u.id) && ref.step === number && ref.tab === tab)
      ? [link(unitPath('practice',u.id)+'?q='+(i+1),'练习 · '+escapeLabel(practiceTitle(u,i)),'text-link')] : []);
    if (matched.length) return matched.join(' ');
    return '<button type="button" class="text-link game-exercise-link" data-game-exercise>做本图练习</button>';
  }
  if (!step.practiceNumber) return link(unitPath('practice',u.id),fallbackLabel,'text-link');
  return link(unitPath('practice',u.id) + '?q=' + step.practiceNumber,
    '练习 · ' + escapeLabel(practiceTitle(u, step.practiceNumber-1)), 'text-link');
}
function setTableLabels(root) {
  root.querySelectorAll('.prose table').forEach(table => {
    table.setAttribute('role','table');
    const heading = table.closest('article,section')?.querySelector('h2,h3');
    if (heading) table.setAttribute('aria-label',heading.textContent);
    table.querySelectorAll('thead,tbody').forEach(group => group.setAttribute('role','rowgroup'));
    table.querySelectorAll('tr').forEach(row => row.setAttribute('role','row'));
    const headings = [...table.querySelectorAll('thead th')];
    headings.forEach(th => { th.scope = 'col'; th.setAttribute('role','columnheader'); });
    table.querySelectorAll('tbody tr').forEach(row => {
      [...row.cells].forEach((cell,index) => {
        if (index === 0) {
          const label = document.createElement('th');
          label.scope = 'row';
          label.setAttribute('role','rowheader');
          label.append(...cell.childNodes);
          cell.replaceWith(label);
        } else if (headings[index]) {
          cell.setAttribute('role','cell');
          const label = document.createElement('span');
          label.className = 'field-label';
          label.setAttribute('aria-hidden','true');
          label.textContent = headings[index].textContent;
          cell.prepend(label);
        }
      });
    });
  });
}
function readingLesson(meta, u, params) {
  const requestedStep = selection(params,'step',u.steps.length,-1);
  const chartId = params.get('chart');
  const candidates = u.steps.filter(s => s.chart === chartId);
  const matched = candidates.find(s => s.variants?.includes(params.get('tab')));
  const explicitChart = chartId && u.steps[requestedStep]?.chart === chartId
    ? requestedStep : u.steps.indexOf(matched || candidates[0]);
  const current = explicitChart >= 0 ? explicitChart : selection(params,'step',u.steps.length,readLessonStep(u.id,u.steps.length));
  const step = u.steps[current], chart = chartRegistry.get(step.chart);
  const chartKey = step.tab ? u.id + '/' + current : chart.id;
  const requestedTab = (step.variants || chart.tabs)?.includes(params.get('tab')) ? params.get('tab') : null;
  const base = unitPath('lesson',u.id);
  if (explicitChart < 0 && params.get('step') !== String(current + 1)) history.replaceState(null,'',base + '?step=' + (current + 1));
  try { sessionStorage.setItem(lessonKey(u.id),String(current)); } catch { /* Explicit links still work. */ }
  const next = current + 1 < u.steps.length
    ? link(base + '?step=' + (current+2),'下一步')
    : link(unitPath('review',u.id),'进入同节复习');
  app.innerHTML = unitHeader(meta,'lesson') + `<section class="section reading-section"><div class="container">
    ${stepMenu(u,current)}
    <div class="step-prompt"><p class="overline">本步问题 · 第 ${current+1} / ${u.steps.length} 步</p>
      <h2 id="reading-question" tabindex="-1">${step.question}</h2>
      <nav class="jump-actions" aria-label="本步阅读方式"><button data-focus="chart-heading">操作图表</button><button data-focus="explanation-title">读本步讲解</button><span data-lesson-practice>${lessonPracticeLink(u,step,params.get('from'),'做本节练习',requestedTab || step.tab)}</span></nav></div>
    ${disclosure('本节完整条件与数字来源',u.conditions+sourceLinks(meta),'unit-conditions')}
    <div class="learning-spread">
      <section class="panel figure-panel" aria-labelledby="chart-heading"><p class="overline">${escapeLabel(chart.origin)}${chart.pages ? ' · 课件第 '+escapeLabel(chart.pages)+' 页' : ''}</p>
        <h3 id="chart-heading" tabindex="-1">${escapeLabel(chart.title)}</h3>
        ${disclosure('查这张图的条件和出处','<ul>' + chart.conditions.map(s => '<li>' + escapeLabel(s) + '</li>').join('') +
        '</ul><p>' + escapeLabel(chart.source) + '</p>','figure-source')}
        <div id="chart-slot"></div>
        <button class="chart-reset" type="button">恢复本图初始值</button></section>
      <article class="panel reasoning" aria-labelledby="explanation-title"><p class="overline">本步讲解</p><h3 id="explanation-title" tabindex="-1">${escapeLabel(step.title)}</h3>
        <div class="prose">${step.body}</div></article>
    </div><nav class="lesson-controls step-controls" aria-label="继续学习">${current ? link(base+'?step='+current,'上一步','btn btn-outline') : ''}${next}
      <span data-lesson-practice>${lessonPracticeLink(u,step,params.get('from'),'同节练习',requestedTab || step.tab)}</span></nav>
    </div></section>`;
  const slot = app.querySelector('#chart-slot');
  function updateGameLinks() {
    if (!step.variants) return;
    const tab = slot.firstElementChild?.dataset.tab || step.tab;
    for (const node of app.querySelectorAll('[data-lesson-practice]')) node.innerHTML = lessonPracticeLink(u,step,params.get('from'),'同节练习',tab);
  }
  slot.append(chartBody(chart,chartKey,step,requestedTab,!!params.get('from')));
  slot.firstElementChild?.refreshChart?.();
  updateGameLinks();
  slot.addEventListener('gamecasechange',updateGameLinks);
  app.querySelector('.chart-reset').addEventListener('click', () => {
    chartNodes.get(chartKey)?.body.disposeChart?.();
    chartNodes.delete(chartKey);
    slot.replaceChildren(chartBody(chart,chartKey,step));
    slot.firstElementChild?.refreshChart?.();
    if (step.tab) rememberTab(step.tab);
    updateGameLinks();
    moveTo(app.querySelector('#chart-heading'));
  });
  for (const button of app.querySelectorAll('[data-focus]')) button.addEventListener('click',() => moveTo(document.getElementById(button.dataset.focus)));
  if (step.variants) app.querySelector('.reading-section').addEventListener('click',event=>{
    if (event.target.closest('[data-game-exercise]')) moveTo(slot.querySelector('.game-lead'));
  });
  setTableLabels(app);
  window.fitFinanceMath(app);
  return explicitChart >= 0 ? 'chart-heading' : null;
}
function readingReview(meta, u) {
  const base = unitPath('review',u.id);
  app.innerHTML = unitHeader(meta,'review') + `<section class="section"><div class="container reading-stack">
    <nav class="jump-links review-index" aria-label="复习页内目录">${u.review.map((s,i) => link(base+'?part='+(i+1),escapeLabel(s.title),'text-link')).join('')}</nav>
    ${disclosure('本节条件与资料来源',u.conditions+sourceLinks(meta),'unit-conditions')}
    ${u.review.map((s,i) => `<section class="panel review-part"><h2 id="review-${i+1}" tabindex="-1">${escapeLabel(s.title)}</h2>
      <div class="prose">${s.body}</div></section>`).join('')}
    <section class="panel return-panel"><h2>回到图中验证</h2><div class="jump-links">${u.steps.map((s,i) => s.tab ? figureLink(u,i+1,s.tab,s.title) : relatedCharts(u,[s.chart])).join('')}</div>
      ${link(unitPath('practice',u.id),'进入同节练习')}
      <div class="jump-links" aria-label="完整答案直达">${u.practice.map((p,i) => link(unitPath('practice',u.id)+'?q='+(i+1)+'&answer=1',escapeLabel(practiceTitle(u,i))+' · 完整答案','text-link')).join('')}</div></section>
    </div></section>`;
  setTableLabels(app);
  window.fitFinanceMath(app);
  app.querySelector('.review-index').addEventListener('click', event => {
    const anchor = event.target.closest('a');
    if (anchor?.hash !== location.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    moveTo(document.getElementById('review-' + new URLSearchParams(anchor.hash.split('?')[1]).get('part')));
  });
}
function bindDraft(u, index) {
  const input = app.querySelector('#written-answer'), key = 'me:draft:' + u.id + ':' + (index + 1);
  const state = app.querySelector('#draft-state');
  input.value = drafts.get(key) || '';
  try {
    input.value = sessionStorage.getItem(key) ?? input.value;
    state.textContent = '在当前标签页暂存';
  } catch { state.textContent = '本次打开期间保留'; }
  input.addEventListener('input', () => {
    drafts.set(key,input.value);
    try { sessionStorage.setItem(key,input.value); } catch { state.textContent = '本次打开期间保留'; }
  });
}
function readingPractice(meta, u, params) {
  const i = selection(params,'q',u.practice.length);
  const item = u.practice[i], base = unitPath('practice',u.id);
  const list = u.practice.length > 1 ? `<nav class="practice-picker" aria-label="选择本节习题">${u.practice.map((p,j) =>
    `<a href="${base}?q=${j+1}" ${i === j ? 'aria-current="page"' : ''}>${j+1}．${escapeLabel(practiceTitle(u,j))}</a>`).join('')}</nav>` : '';
  const figures = item.refs ? item.refs.map(ref => figureLink(byId.get(ref.unit || u.id),ref.step,ref.tab,ref.label,u.id+'.'+(i+1))).join('') : relatedCharts(u,questionCharts[u.id][i]);
  app.innerHTML = unitHeader(meta,'practice') + `<section class="section"><div class="container task-width">${list}
    <article class="panel writing-panel"><p class="overline">第 ${i+1} / ${u.practice.length} 题 · ${meta.chapter} ${meta.title}</p>
    <h2 id="written-title" tabindex="-1">${escapeLabel(practiceTitle(u,i))}</h2>
    ${item.source ? `<p class="source-note">${escapeLabel(item.source)}</p>` : pricingPracticeSources[u.id] ? `<p>来源：${escapeLabel(pricingPracticeSources[u.id][i])}。题库未经核实为本校期末原卷。</p>` : '<p>题目来源及设定见下方题设。</p>'}
    <div class="jump-actions"><button type="button" id="key-shortcut" aria-controls="written-key">直达完整答案</button></div>
    <div class="prose question-stem">${item.question}</div>
    <div class="writing-space"><label for="written-answer">我的作答</label><small id="draft-state"></small>
    <textarea rows="3" id="written-answer" placeholder="可以在这里记下判断和算式，也可以在纸上作答。" aria-describedby="draft-state"></textarea></div>
    ${disclosure('给我一点提示',item.hint,'practice-hint')}
    <details class="fold worked-answer" id="written-key"><summary id="key-label">查看完整答案</summary><div class="fold-body prose">${item.answer}</div></details>
    </article><aside class="panel return-panel"><h3>回看对应讲解</h3><div class="jump-links" aria-label="本题对应图表">${figures}</div>
    ${link(unitPath('review',u.id),'同节复习','text-link')}${sourceLinks(meta)}</aside></div></section>`;
  bindDraft(u,i);
  setTableLabels(app);
  window.fitFinanceMath(app);
  const answer = app.querySelector('#written-key');
  app.querySelector('#key-shortcut').addEventListener('click', () => {
    answer.open = true;
    moveTo(app.querySelector('#key-label'));
  });
  if (params.get('answer') === '1') { answer.open = true; return 'key-label'; }
  return null;
}
