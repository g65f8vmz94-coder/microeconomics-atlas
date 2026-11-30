const app = document.querySelector('#app');
const course = window.mayuanCourse;
const lessons = window.mayuanLessons;
const defaultLessonId = 'contradiction-universality-particularity';
let lesson = lessons[defaultLessonId];
let activeRoute = '';

function link(href, label, className = 'btn') { return `<a class="${className}" href="${href}">${label}</a>`; }
function pageHead(section, title, description) { return `<header class="page-head"><div class="container"><p class="kicker">马克思主义原理 / ${section}</p><h1>${title}</h1><p>${description}</p></div></header>`; }
function routes(mode, id = lesson.id) { return `#/${mode}/${id}`; }
function stageKey() { return `mayuan-stage-${lesson.id}`; }
function practiceLabel() { return lesson.exam.includes('网页编制') ? '单元自编练习' : lesson.exam.includes('整理真题') ? '整理真题练习' : '教材思考题'; }
function escapeHtml(value = '') { return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'); }
function manuscriptFold(key, title) {
  const manuscript = lesson.manuscript || (lesson.id === defaultLessonId && window.mayuanSampleReading);
  if (!manuscript?.[key]) return '';
  const body = key === 'understanding' && lesson.manuscript ? fullCaseReading(window.mayuanReadings[lesson.id]) : manuscriptText(manuscript[key]);
  return `<details class="manuscript-fold"><summary><span>${title}</span><small>Antigravity 已审讲稿</small></summary><div class="manuscript-body">${body}</div></details>`;
}
function routeStrip(current) {
  return `<div class="lesson-meta"><p class="manuscript-state ${lesson.reviewStatus ? 'is-reviewed' : 'is-pending'}">${lesson.reviewStatus || '讲稿待审核'}</p>${link(routes('sources'), '本节资料与原页', 'source-open')}</div><nav class="route-strip" aria-label="本节学习路线"><a href="${routes('lesson')}" ${current === 'lesson' ? 'aria-current="page"' : ''}>理解线<br><small>从材料找依据</small></a><a href="${routes('review')}" ${current === 'review' ? 'aria-current="page"' : ''}>复习线<br><small>定义与论证结构</small></a><a href="${routes('practice')}" ${current === 'practice' ? 'aria-current="page"' : ''}>练习<br><small>${lesson.examShort}</small></a></nav>`;
}
function mapSvg(active = '') {
  const map = lesson.map;
  return `<svg viewBox="${lesson.id === defaultLessonId ? '60 28 276 282' : '0 0 396 304'}" data-reviewed="${lesson.id === defaultLessonId}" role="group" aria-label="${map.ariaLabel}"><path class="map-link" d="${map.path}" fill="none"/>${map.nodes.map(([id, x, y, text, radius]) => `<g class="map-node" data-node="${id}" data-active="${active === id}" tabindex="0" role="button" aria-label="${text}"><circle cx="${x}" cy="${y}" r="${radius || 39}"/><text x="${x}" y="${y}">${text}</text></g>`).join('')}</svg>`;
}
function argumentBoard(active = '') {
  const flow = lesson.map.visualFlow;
  if (!flow) {
    if (lesson.id === defaultLessonId) return `<div class="argument-map keep-mobile">${mapSvg(active)}</div>`;
    const mobileNodes = lesson.map.nodes.map(([id, , , text]) => `<button type="button" class="mobile-map-node map-node" data-node="${id}" data-active="${active === id}" aria-label="${text}：${lesson.map.copy[id]}"><strong>${text}</strong><small>${lesson.map.copy[id]}</small></button>`).join('');
    return `<div class="argument-map">${mapSvg(active)}</div><div class="mobile-map-list" role="group" aria-label="手机节点列表">${mobileNodes}</div>`;
  }
  const item = entry => `<button type="button" class="board-step map-node" data-node="${entry.id}" data-active="${active === entry.id}" aria-label="${entry.label}：${entry.detail}"><span class="board-role">${entry.role}</span><strong>${entry.label}</strong><small>${entry.detail}</small></button>`;
  const byId = Object.fromEntries(flow.items.map(entry => [entry.id, entry]));
  let structure = `<div class="board-flow">${flow.items.map((entry, index) => `<div class="board-step-wrap">${item(entry)}${index < flow.items.length - 1 ? `<span class="board-arrow" aria-hidden="true">${flow.arrows?.[index] || '→'}</span>` : ''}</div>`).join('')}</div>`;
  if (flow.kind === 'condition-loop') structure = `<div class="loop-structure">${item(byId.existence)}<div class="relation-pair"><span><b class="direction-desktop">决定 →</b><b class="direction-mobile">决定 ↓</b></span><span><b class="direction-desktop">← 反映</b><b class="direction-mobile">↑ 反映</b></span></div>${item(byId.consciousness)}<span class="relation-down">经人民实践转化 ↓</span>${item(byId.practice)}<span class="relation-down">形成反作用 ↓</span>${item(byId.effect)}<span class="loop-return">反作用于社会存在 ↺</span></div>`;
  if (flow.kind === 'evidence-groups') structure = `<div class="branch-structure">${item(byId.people)}<span class="branch-label">主体地位分别由三类实践证明 ↓</span><div class="parallel-grid">${['material','spirit','change'].map(id => item(byId[id])).join('')}</div><span class="branch-label">三项都必须放回具体条件 ↓</span>${item(byId.conditions)}</div>`;
  if (flow.kind === 'causal-depth') structure = `<div class="depth-structure">${item(byId.root)}<span class="branch-label">社会承认条件制约两条对应关系 ↓</span><div class="parallel-grid two">${item(byId.concrete)}${item(byId.abstract)}</div><div class="parallel-grid two relation-result">${item(byId.use)}${item(byId.commodityValue)}</div><span class="branch-label">交换中检验价值能否实现 ↓</span>${item(byId.realization)}</div>`;
  if (flow.kind === 'condition-compare') structure = `<div class="compare-structure">${item(byId.laborPower)}<span class="branch-label">同一工作日分为必要劳动与剩余劳动 ↓</span>${item(byId.workday)}<div class="parallel-grid two compare-columns">${item(byId.absolute)}${item(byId.relative)}</div>${item(byId.surplus)}</div>`;
  if (flow.kind === 'hierarchy') structure = `<div class="hierarchy-structure"><div class="parallel-grid four">${['science','people','practice','development'].map(id => item(byId[id])).join('')}</div><span class="branch-label">四项内在贯通，共同收束 ↓</span>${item(byId.unity)}</div>`;
  return `<div class="argument-board" data-kind="${flow.kind}" role="group" aria-label="${lesson.map.ariaLabel}">
    <p class="board-question"><strong>图中要回答：</strong>${flow.question}</p>
    ${structure}
    <p class="board-boundary"><strong>结论边界：</strong>${flow.boundary}</p>
  </div>`;
}
function bindMap(root = document) {
  root.querySelectorAll('.map-node').forEach(node => {
    const activate = () => {
      root.querySelectorAll('.map-node').forEach(other => { const active = other.dataset.node === node.dataset.node; other.dataset.active = String(active); other.setAttribute('aria-pressed', String(active)); });
      const caption = root.querySelector('.argument-caption');
      if (caption) caption.textContent = lesson.map.copy[node.dataset.node];
      root.querySelectorAll('[data-map-copy]').forEach(copy => { copy.hidden = copy.dataset.mapCopy !== node.dataset.node; });
    };
    node.addEventListener('click', activate);
    node.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); } });
  });
}
function readStage() { try { const n = Number(sessionStorage.getItem(stageKey())); return Number.isInteger(n) && n >= 0 && n < lesson.stages.length ? n : 0; } catch { return 0; } }
function rememberStage(n) { try { sessionStorage.setItem(stageKey(), String(n)); } catch {} }
function sourceList() { return `<ul class="source-list">${lesson.sources.map(source => `<li><strong>${source.kind} · ${source.title}</strong><br>${source.detail}</li>`).join('')}</ul>`; }
function sourcesFold() { return `<details class="fold"><summary>展开本节来源与边界</summary><div class="fold-body">${sourceList()}${link(routes('sources'), '查看教材与题目原页', 'source-open')}</div></details>`; }

function home() {
  const sample = lessons[defaultLessonId];
  const featured = [
    { id: 'marxism-basic-features', chapter: '导论样板', description: '四个基本特征如何统一：按教材层级辨析科学性、人民性、实践性、发展性与革命性。', status: '已完成手机窄屏验收' },
    { id: sample.id, chapter: '第一章 · 已审正式样板', description: '矛盾的普遍性和特殊性：从一般规律与具体条件写到马克思主义中国化。', status: 'Antigravity 返回稿已审核 · 390/320 手机复核通过' },
    { id: 'practice-as-truth-criterion', chapter: '第二章样板', description: '实践为什么是检验真理的唯一标准：从真理本性写到实践标准的辩证性。', status: '已完成手机窄屏验收' },
    { id: 'social-being-social-consciousness', chapter: '第三章样板 A', description: '社会存在与社会意识：从现实条件、文化规律写到实践中的能动反作用。', status: '已完成手机窄屏验收' },
    { id: 'people-create-history', chapter: '第三章样板 B', description: '人民群众是历史的创造者：用三类实践、人物边界和历史条件组织论述。', status: '已完成手机窄屏验收' },
    { id: 'commodity-labor-contradictions', chapter: '第四章样板 A', description: '商品二因素、劳动二重性与私人劳动/社会劳动：沿交换过程追到深层根源。', status: '已完成手机窄屏验收' },
    { id: 'surplus-value-theory', chapter: '第四章样板 B', description: '剩余价值从哪里产生：从劳动力商品、工作日两部分写到理论意义。', status: '已完成手机窄屏验收' },
    { id: 'monopoly-and-competition', chapter: '第五章样板', description: '垄断为什么没有消除竞争：从竞争促集中写到垄断条件下竞争的新特点。', status: '已完成手机窄屏验收' },
    { id: 'socialism-from-utopia-to-science', chapter: '第六章样板', description: '科学社会主义的“科学”在哪里：从空想的三处缺口走到规律、主体和道路。', status: '已完成手机窄屏验收' },
    { id: 'communism-necessity-and-long-process', chapter: '第七章样板', description: '历史必然、长期过程与人的努力：区分客观方向、实践机制和时间尺度。', status: '已完成手机窄屏验收' }
  ];
  lesson = sample;
  app.innerHTML = `<section class="hero"><div class="container hero-inner"><div><p class="eyebrow">课程书房 / 2023 年版</p><h1>从材料证据，<br>走到卷面论证。</h1><p class="hero-lede">从导论到第七章，跟着案例读材料、辨原理、写答案。每节都可以单独复习，也可以直接查阅练习的完整答案。</p><div class="actions">${link(routes('lesson', sample.id), '从矛盾的普遍性与特殊性开始')}${link('#/contents', '查看全书目录', 'btn btn-quiet')}</div></div><figure class="argument-hero"><figcaption>第一章 · 点选概念查看关系</figcaption>${mapSvg('practice')}<p class="argument-caption">普遍规律与具体条件不是二选一；它们在实践中结合并推动理论发展。</p></figure></div></section>
  <section class="section"><div class="container"><div class="section-head"><div><p class="overline">全书精读</p><h2>10 个重点问题</h2></div><p>从一道具体问题切入，也可以从目录按教材顺序学习。</p></div><div class="grid-3">${featured.map(item => `<a class="toc-card" href="${routes('lesson', item.id)}"><h3>${item.chapter} <span>↗</span></h3><p>${item.description}</p></a>`).join('')}</div></div></section>
  <section class="section"><div class="container grid-2"><div class="notice"><strong>资料边界</strong><p>已核对 2023 年版教材、个人复习提纲、普通题库与中山大学整理真题。尚未发现可确认的本校教师课件，因此不把题库替代为课堂重点。</p></div><div class="panel"><h3>教材与题目原页</h3><p>按节查教材印刷页，按年份和题型查两份中山大学整理本。</p>${link('#/sources', '进入资料', 'source-open')}</div></div></section>`;
  bindMap(app);
}

function unitTopics(unit) {
  if (!unit.sections.length) return `<ol class="topic-list">${unit.topics.map(([title, page]) => `<li><span>${title}</span><small>第 ${page} 页</small></li>`).join('')}</ol>`;
  return unit.sections.map(section => `<details class="outline-section"><summary>${section.title}</summary><ol class="topic-list">${section.topics.map(([title, page]) => `<li><span>${title}</span><small>第 ${page} 页</small></li>`).join('')}</ol></details>`).join('');
}
function unitLessonLinks(unit) {
  if (!unit.lessons?.length) return '<p class="unit-empty">程序与讲稿尚未完成；教材目录和页码已核。</p>';
  return `<div class="unit-lessons">${unit.lessons.map(id => { const item = lessons[id]; return `<a href="${routes('lesson', id)}"><strong>${item.title}</strong><span>理解｜复习｜练习 →</span></a>`; }).join('')}</div>`;
}
function contents() {
  const sectionCount = course.units.reduce((sum, unit) => sum + unit.sections.length, 0);
  const topicCount = course.units.reduce((sum, unit) => sum + (unit.sections.length ? unit.sections.reduce((n, section) => n + section.topics.length, 0) : unit.topics.length), 0);
  app.innerHTML = `${pageHead('课程入口', '全书目录', `已按核实教材建立导论和七章目录，共 ${sectionCount} 个编号节、${topicCount} 个一级正文条目。考试范围只用于排先后，不删减正文覆盖。`)}<section class="section"><div class="container"><div class="notice"><strong>版本与状态</strong><p>${course.textbook.title}，${course.textbook.publisher}，${course.textbook.edition}，ISBN ${course.textbook.isbn}。${link('#/sources', '查教材与题源', 'text-link')}</p></div><div class="course-outline">${course.units.map(unit => { return `<article class="outline-unit"><header><div><p class="overline">${unit.number} · 教材 ${unit.pages} 页</p><h2>${unit.title}</h2></div><div class="status-stack"><span>${unit.lessons.length} 个学习单元</span></div></header><p class="unit-priority">${unit.priority}</p>${unitLessonLinks(unit)}<details class="unit-directory"><summary>查看教材逐项目录</summary><div>${unitTopics(unit)}</div></details></article>`; }).join('')}</div></div></section>`;
}

function materialBlock() {
  return `<section class="material" aria-labelledby="material-title"><p class="overline">${lesson.materialLabel}</p><h3 id="material-title">${lesson.materialTitle}</h3><blockquote>${lesson.material.map(item => `<span class="material-line" data-material="${item.id}">${item.text}</span>`).join('')}</blockquote><div class="chip-row" style="margin-top:14px">${lesson.material.map(item => `<button type="button" class="chip" data-highlight="${item.id}" aria-pressed="false">${item.tag}<small>点按标记</small></button>`).join('')}</div></section>`;
}
function principleChooser() {
  return `<div class="principles" role="group" aria-label="选择适用原理">${lesson.principles.map((item, index) => `<button type="button" class="principle-choice" data-principle="${item.id}" data-state=""><span class="choice-mark">${String.fromCharCode(65 + index)}</span><span><strong>${item.name}</strong><br><small>${item.why}</small></span></button>`).join('')}</div><p class="score" id="principle-feedback" aria-live="polite">先选一项，再看它是否能解释材料中的关系。</p>`;
}
function answerBuilder() {
  return `<div class="answer-builder"><p>按顺序点击答题块，组成一条可检查的论证链：</p>${lesson.answerOrder.map(item => `<button type="button" class="answer-block" data-answer="${item.id}" aria-pressed="false"><strong>${item.short}</strong><span>${item.text}</span></button>`).join('')}</div><div class="answer-output" id="answer-output"><h3>当前卷面答案</h3><p>还没有选择。完整答案始终可以在练习页直接查看。</p></div>`;
}
function lessonPage(params) {
  const reading = window.mayuanReadings[lesson.id];
  if (reading && (params.get('view') === 'case' || (!params.has('view') && lesson.id.startsWith('overview-')))) return casePage(params, reading);
  let stage = stepIndex(params);
  rememberStage(stage);
  const render = (focus = false) => {
    const current = lesson.stages[stage];
    const activeMap = lesson.map.activeByStage[stage];
    app.innerHTML = `${pageHead('理解线', lesson.title, '先从教学材料找证据，再选择原理，最后把关系组织成卷面答案。')}<section class="section"><div class="container">${routeStrip('lesson')}${readerModes(false, stage)}<div class="step-tabs" aria-label="理解线三个步骤">${lesson.stages.map((item, index) => `<button type="button" data-stage="${index}" aria-current="${index === stage ? 'step' : 'false'}"><span class="step-number">${index + 1}</span>${item.title}</button>`).join('')}</div><div class="lesson-layout"><article class="panel lesson-panel"><p class="overline">本步问题 · 第 ${stage + 1} / ${lesson.stages.length} 步</p><h2 id="stage-question" tabindex="-1">${current.prompt}</h2><button class="jump-link" id="jump-to-map" type="button">查看本步关系图 ↓</button><p>${current.explanation}</p>${stage === 0 ? materialBlock() : ''}${stage === 1 ? principleChooser() : ''}${stage === 2 ? answerBuilder() : ''}<div class="step-card"><strong>本步停顿</strong><p>${current.note}</p></div><div class="lesson-controls">${stage > 0 ? '<button class="btn btn-outline" id="prev" type="button">上一步</button>' : ''}${stage < lesson.stages.length - 1 ? '<button class="btn" id="next" type="button">下一步</button>' : link(routes('review'), '进入同节复习', 'btn btn-outline')}</div></article><aside class="panel side-panel"><p class="overline">同一对象 · 关系图</p><h3 id="argument-map-heading" tabindex="-1">${lesson.map.visualFlow ? '按论证位置点选' : '点图中的节点'}</h3><button class="jump-link jump-back" id="jump-to-question" type="button">↑ 回到本步问题</button>${argumentBoard(activeMap)}<p class="map-legend">图只呈现论证关系，不替代材料证据。节点可点击，也可用 Tab 聚焦后按 Enter 或空格查看。</p>${Object.entries(lesson.map.copy).map(([id, copy]) => `<p data-map-copy="${id}" ${activeMap === id ? '' : 'hidden'}>${copy}</p>`).join('')}${sourcesFold()}</aside></div>${manuscriptFold('understanding', '展开 Antigravity 已审完整理解讲稿')}</div></section>`;
    bindMap(app);
    if (stage === 0) bindMaterial();
    if (stage === 1) bindPrinciples();
    if (stage === 2) bindAnswer();
    app.querySelectorAll('[data-stage]').forEach(tab => tab.addEventListener('click', () => select(Number(tab.dataset.stage))));
    app.querySelector('#prev')?.addEventListener('click', () => select(stage - 1));
    app.querySelector('#next')?.addEventListener('click', () => select(stage + 1));
    const jump = target => { target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    app.querySelector('#jump-to-map')?.addEventListener('click', () => jump(app.querySelector('#argument-map-heading')));
    app.querySelector('#jump-to-question')?.addEventListener('click', () => jump(app.querySelector('#stage-question')));
    if (focus) { const target = document.getElementById('stage-question'); target?.focus({preventScroll:true}); target?.scrollIntoView({block:'start', behavior:'instant'}); }
  };
  const select = next => { stage = (next + lesson.stages.length) % lesson.stages.length; rememberStage(stage); history.replaceState(null, '', `${routes('lesson')}?${reading ? 'view=workshop&' : ''}step=${stage + 1}`); render(true); };
  render(false);
}
function bindMaterial() {
  const buttons = [...app.querySelectorAll('button[data-highlight]')];
  const marks = new Set(workState().marks || []);
  function paint(button) {
    const id = button.dataset.highlight, marked = marks.has(id);
    button.setAttribute('aria-pressed', String(marked));
    app.querySelector('[data-material="' + id + '"]').dataset.highlight = String(marked);
    button.querySelector('small').textContent = marked ? '已标记' : '点按标记';
  }
  buttons.forEach(button => {
    paint(button);
    button.onclick = () => {
      const id = button.dataset.highlight;
      if (marks.has(id)) marks.delete(id); else marks.add(id);
      saveWork('marks', [...marks]); paint(button);
    };
  });
}
function bindPrinciples() {
  const buttons = [...app.querySelectorAll('[data-principle]')];
  function paint(value) {
    buttons.forEach(button => {
      const active = button.dataset.principle === value;
      button.setAttribute('aria-pressed', String(active));
      button.dataset.state = active ? (value === 'correct' ? 'correct' : 'wrong') : '';
    });
    if (value) app.querySelector('#principle-feedback').textContent = lesson.principleFeedback[value === 'correct' ? 'correct' : 'wrong'];
  }
  paint(workState().principle);
  buttons.forEach(button => button.onclick = () => { saveWork('principle', button.dataset.principle); paint(button.dataset.principle); });
}
function bindAnswer() {
  const buttons = [...app.querySelectorAll('[data-answer]')];
  const chosen = (workState().blocks || []).filter(id => lesson.answerOrder.some(item => item.id === id));
  function paint() {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(chosen.includes(button.dataset.answer))));
    const match = chosen.every((id, i) => lesson.answerOrder[i].id === id);
    const feedback = chosen.length === lesson.answerOrder.length ? (match ? '这条论证链与本题参考结构一致。' : '回看段落衔接，检查哪一步提出了下一步的前提。') : '';
    app.querySelector('#answer-output').innerHTML = '<h3>已组织 ' + chosen.length + ' / ' + lesson.answerOrder.length + ' 段</h3>' + chosen.map(id => {
      const item = lesson.answerOrder.find(candidate => candidate.id === id);
      return '<p><strong>' + item.short + '　</strong>' + item.text + '</p>';
    }).join('') + '<p>' + (feedback || (chosen.length ? '再次点选可移除，再按需要的顺序添加。' : '点选上方答题块开始组织答案。')) + '</p>';
  }
  paint();
  buttons.forEach(button => button.onclick = () => {
    const id = button.dataset.answer, index = chosen.indexOf(id);
    if (index >= 0) chosen.splice(index, 1); else chosen.push(id);
    saveWork('blocks', chosen); paint();
  });
}
function reviewMap() {
  return `<div class="review-map">${lesson.review.mapNodes.map(([title, note], index) => `${index ? '<span class="review-arrow">→</span>' : ''}<div class="review-node ${index === 1 ? 'center' : ''}">${title}<br><small>${note}</small></div>`).join('')}</div>`;
}
function reviewPage() {
  const review = lesson.review;
  app.innerHTML = `${pageHead('复习线', lesson.title, '把题意压缩成可复做的定义、关系、方法和答题结构。')}<section class="section"><div class="container">${routeStrip('review')}<div class="review-reading">${manuscriptFold('review', '阅读本节完整复习讲解')}${lesson.manuscript ? link(routes('practice')+'?q=case','做讲稿配题','source-open') : ''}</div><div class="grid-2"><article class="panel"><p class="overline">概念</p><h2>${review.conceptHeading}</h2><table class="review-table"><thead><tr><th>概念</th><th>本节要写清</th></tr></thead><tbody>${review.rows.map(([name, text]) => `<tr><th>${name}</th><td>${text}</td></tr>`).join('')}</tbody></table></article><article class="panel"><p class="overline">方法与边界</p><h2>${review.methodHeading}</h2><p>${review.methodText}</p>${reviewMap()}<p class="source-note">${review.sourceNote}</p></article></div><section class="panel" style="margin-top:18px"><p class="overline">题源定位</p><h2>${review.examHeading}</h2><div class="exam-card"><div class="meta"><span>${lesson.exam}</span><span>${lesson.examFormat}</span></div><blockquote>${lesson.question}</blockquote></div><ol class="source-list" style="margin-top:18px">${review.outline.map(([label, text]) => `<li><strong>${label}：</strong>${text}</li>`).join('')}</ol>${link(routes('practice'), '直接做这道题')}</section><section class="panel" style="margin-top:18px"><p class="overline">易错辨析</p><h2>不要把相近说法混在一起</h2><div class="grid-3">${review.errors.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join('')}</div></section>${sourcesFold()}</div></section>`;
}
function practicePage(params) {
  const reading = window.mayuanReadings[lesson.id];
  if (reading && params.get('q') === 'case') return casePractice(reading);
  app.innerHTML = `${pageHead(practiceLabel(), '先写出你的论证链', `这道题来自 ${lesson.exam}。${lesson.practiceIntro}`)}<section class="section"><div class="container">${routeStrip('practice')}${practiceModes(false)}<div class="practice-layout"><article class="panel practice-panel"><div class="exam-card"><div class="meta"><span>${lesson.exam}</span><span>${lesson.examFormat}</span></div><blockquote>${lesson.question}</blockquote></div><h2>你准备在答案里扣住哪些要点？</h2><p>下面各项是答案中应出现的依据，但承担的作用不同。勾选后会给出结构反馈。</p><div class="evidence-grid">${lesson.practiceEvidence.map((item, index) => `<label class="evidence-item"><input type="checkbox" data-evidence="${index}"><span>${item}</span></label>`).join('')}</div><p class="score" id="practice-score" aria-live="polite">已选 0 / ${lesson.practiceEvidence.length}。先找全题意依据，再组织答案。</p><details class="fold"><summary>给一点提示</summary><div class="fold-body"><p>${lesson.practiceHint}</p></div></details></article><aside class="panel"><p class="overline">完整答案直达</p><h2>本题参考答案</h2><p>看完答案不计作独立完成；如果你先看了答案，之后的作答应记录为回看或订正。</p>${showAnswerControl()}<div id="full-answer" class="answer-output" tabindex="-1" hidden><h3>参考答案</h3>${(lesson.id === defaultLessonId ? window.mayuanSampleReading.answer : lesson.answerOrder.map(item => ({ heading: item.short, body: item.text }))).map(item => `<section class="answer-section"><h4>${item.heading}</h4><p>${item.body}</p></section>`).join('')}<p class="source-note">${lesson.answerSourceNote}</p></div>${sourcesFold()}</aside></div></div></section>`;
  const boxes = [...app.querySelectorAll('[data-evidence]')];
  const paint = () => {
    const count = boxes.filter(box => box.checked).length;
    app.querySelector('#practice-score').textContent = count === boxes.length
      ? '已选齐 ' + count + ' 项，可以按' + lesson.answerOrder.map(item => '“' + item.short + '”').join('、') + '组织答案。'
      : '已选 ' + count + ' / ' + boxes.length + ' 项。';
  };
  boxes.forEach(box => {
    box.checked = (workState().evidence || []).includes(box.dataset.evidence);
    box.onchange = () => { saveWork('evidence', boxes.filter(box => box.checked).map(box => box.dataset.evidence)); paint(); };
  });
  paint();
  bindShowAnswer();
}
function updateTopNav(resolved) {
  document.querySelectorAll('.top-nav a[data-mode]').forEach(anchor => { anchor.href = routes(anchor.dataset.mode); });
  document.querySelectorAll('.top-nav a').forEach(anchor => {
    const current = (['sources', 'contents'].includes(resolved) && anchor.getAttribute('href') === '#/' + resolved) || (resolved !== 'home' && anchor.dataset.mode === resolved);
    if (current) anchor.setAttribute('aria-current', 'page'); else anchor.removeAttribute('aria-current');
  });
}
function route() {
  const [path, query] = (location.hash || '#/').split('?'); const params = new URLSearchParams(query); const parts = path.slice(2).split('/'); const mode = parts[0];
  const resolved = path === '#/contents' ? 'contents' : ['lesson', 'review', 'practice', 'sources'].includes(mode) ? mode : 'home';
  if (!['home', 'contents'].includes(resolved) && (resolved !== 'sources' || parts[1])) lesson = lessons[parts[1]] || lessons[defaultLessonId];
  const previousRoute = activeRoute;
  if (resolved === 'home') home(); else if (resolved === 'contents') contents(); else if (resolved === 'sources') sourcesPage(Boolean(lessons[parts[1]])); else if (resolved === 'lesson') lessonPage(params); else if (resolved === 'review') reviewPage(); else practicePage(params);
  activeRoute = path + (params.get('q') || '') + (params.get('view') || '');
  document.title = `${resolved === 'home' ? '' : resolved === 'sources' ? '资料原页 · ' : resolved === 'contents' ? '课程目录 · ' : resolved === 'lesson' ? '理解线 · ' : resolved === 'review' ? '复习线 · ' : `${practiceLabel()} · `}马克思主义原理 · 课程书房`;
  app.dataset.rendered = location.hash || '#/';
  updateTopNav(resolved);
  if (previousRoute !== activeRoute) { app.focus({preventScroll:true}); window.scrollTo({top:0, behavior:'instant'}); }
}

window.addEventListener('hashchange', route);
route();
