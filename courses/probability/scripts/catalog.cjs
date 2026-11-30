'use strict';

const { esc, rich } = require('./rich-text.cjs');
const { heading: splitHeading, names: formulaNames }=require('./formula-reference.cjs');
const {sectionLabs}=require('./stat-labs.cjs');
const {stats,statsFile}=require('./exams.cjs');
const {entries:bookItems,readingFiles,finished,publishedIn,ref}=require('./book.cjs');
const { file, reviewSections } = require('./chapter.cjs');

// These navigation labels identify the worked problems whose drafts only supply a prompt.
const workedLabels = {
  'sol-guo-demorgan': '畅销与滞销的对立事件',
  'sol-1-2-fund': '从基金持有比例计算事件概率',
  'sol-1-3-birthday': '至少两人生日相同的概率',
  'sol-1-4-elisa': '贝叶斯公式与阳性结果的解释',
  'sol-1-5-antiaircraft': '三次独立试验的全概率与条件概率',
  'sol-2-1-gambling-cdf': '抛硬币后的金额与分布函数',
  'sol-2-2-life-insurance': '寿险保单的期望收益',
  'sol-2-3-instrument-test-binomial': '仪器调试与合格台数的二项分布',
  'sol-2-4-voltage-normal-bayes': '正态电压与元件损坏概率',
  'sol-2-5-circle-area-perimeter': '随机半径下的周长和面积',
  'sol-3-1-two-stage-balls': '两阶段不放回抽球的联合分布',
  'sol-3-2-two-stage-conditional-balls': '已知第二次抽球结果时的条件分布',
  'sol-3-3-exponential-convolution-sum': '两个独立指数随机变量的和',
  'sol-3-4-two-stage-negative-covariance': '两阶段不放回抽球的协方差',
  'sol-3-5-factory-power-clt': '正态近似与机床供电容量'
};

const stepTerms = {
  'step-bayes-restrict': '贝叶斯公式 后验概率',
  'step-bayes-update': '贝叶斯公式 后验概率',
  'step-conditional-expectation-tower': '条件数学期望',
  'step-conditional-expectation-average': '条件期望 全期望公式',
  'step-optimal-mse-prediction': '条件期望 最优预测 均方误差'
};

function renderEntry({ kind, label, title, href, words = [], source = '', answer = '' }) {
  const searchText = [title, source, ...words].filter(Boolean).join(' ');
  // Use the same mathematical typesetting as the corresponding lesson labels.
  const heading = ['original','topic'].includes(kind) ? esc(title) : rich(title.replace(/\b1\/x\b/g, '\\frac{1}{x}'));
  return `<li class="catalog-entry" data-catalog-entry="${kind}"
    data-terms="${esc(searchText)}" data-source="${esc(source)}">
    <div class="catalog-entry-main"><small>${esc(label)}</small>
      <a class="catalog-entry-title" href="${esc(href)}">${heading}</a>
      ${source ? `<span class="catalog-entry-source">${esc(source)}</span>` : ''}
    </div>
    ${answer ? `<a class="catalog-answer-link" href="${esc(answer)}" aria-label="查看${esc(title)}的完整答案">完整答案 ↗</a>` : ''}
  </li>`;
}

function entriesFor(unit, sample) {
  if (!unit) return '';
  const formulas = new Map(unit.formulas.map(formula => [formula.id, formula]));
  const conditions = new Map(unit.conditions.map(condition => [condition.id, condition.label]));
  const steps = unit.steps.map((step, index) => ({
    kind: 'learn', label: '理解 · 第' + (index + 1) + '步', title: step.label,
    href: file(unit, 'learn') + '#' + step.id,
    words: [step.question, formulas.get(step.formulaId)?.label, stepTerms[step.id], ...step.conditionRefs.map(id => conditions.get(id))]
  }));
  const topics = reviewSections(unit).map(section => ({
    kind: 'review', label: '复习', title: splitHeading(section.title).title.replace(/^\s*\d+[.、]\s*/, ''),
    href: file(unit, 'review') + '#' + section.anchor,
    words: [section.title, ...Array.from(section.body.matchAll(/^####\s+(.+)$/gm), m => m[1])]
  }));
  const formulaLinks = unit.formulas.map(formula => ({
    kind:'review', label:'公式与条件', title:formula.label || formulaNames[formula.id] || '本节公式',
    href:file(unit,'review')+'#formula-'+formula.id,
    words:formula.conditionRefs.map(id=>conditions.get(id))
  }));
  const questions = unit.practice.map((question, index) => ({
    kind: 'practice', label: '练习 · 第' + (index + 1) + '题', title: question.title || ('练习 ' + (index + 1)),
    source: question.source?.itemId, words: [question.prompt, question.goal],
    href: file(unit, 'practice') + '#' + question.id, answer: file(unit, 'answer') + '#answer-' + question.id
  }));
  const examples = unit.workedSolutions.map((question, index) => ({
    kind: 'worked', label: '例题解答', title: question.title || workedLabels[question.id] || ('本节例题 ' + (index + 1)),
    source: question.source?.itemId, words: [question.prompt, question.goal],
    href: file(unit, 'answer') + '#answer-' + question.id
  }));
  const sampleEntries = unit.sectionId === '1.4' ? [
    {kind:'learn', label:'理解 · 四格表样板', title:sample.title, href:'learn.html#read-table', source:sample.source.itemId, words:['条件概率 甲厂 乙厂']},
    {kind:'worked', label:'例题解答 · 四格表样板', title:'两厂产品的条件次品率', href:'review.html#worked-answer', source:sample.source.itemId, words:['条件概率 甲厂 乙厂']},
    {kind:'practice', label:'练习 · 课件样板', title:sample.practice.title, href:'practice.html#problem-givens', answer:'answer.html#answer', source:'郭昕课件 · ' + sample.practice.source.itemId, words:[sample.practice.prompt]}
  ] : [];
  return [...steps, ...topics, ...formulaLinks, ...questions, ...examples, ...sampleEntries].map(renderEntry).join('');
}

function originalEntry(e) {
  const topic=e.kind==='topic', statistics=topic && /^[45]\./.test(e.group);
  if(!readingFiles.has(e.id) && topic)return renderEntry({kind:'topic',label:'教材专题',title:e.title,source:ref(e),href:'book.html#'+e.id});
  if(!readingFiles.has(e.id))return renderEntry({kind:'original',label:'教材题解',title:e.title,source:ref(e),href:'book.html#'+e.id,answer:e.href});
  return renderEntry({
    kind:topic?'topic':'original', label:topic?'教材专题':e.kind==='homework'?'作业原题':'教材原题',
    title:e.title, source:ref(e), href:'reading-'+e.id+'.html#'+(statistics?'understand':'givens'),
    answer:topic?'':'reading-'+e.id+'.html#answer', words:topic?['理解 复习']:[],
  });
}

function extraGroup(key,title,chapter) {
  const items=bookItems.filter(e=>e.group===key && finished(e));
  if(!items.length)return '';
  return '<div class="catalog-extra" data-section="'+key+'" data-chapter="'+chapter+'" data-search="'+esc(title)+'">'+
    '<details class="catalog-index"><summary><span>'+esc(title)+'</span></summary><ul class="catalog-entry-list">'+
    items.map(originalEntry).join('')+'</ul></details></div>';
}

function sectionRow(section, unit, sample) {
  const reference=stats.find(s=>s.id===section.id);
  const readings=reference?publishedIn(section.id):bookItems.filter(e=>e.group===section.id && (readingFiles.has(e.id) || (finished(e) && e.href)));
  const topic=readings.find(e=>e.kind==='topic');
  const entries = reference ? [

    ...sectionLabs(section.id).map(l=>({kind:'review',label:'交互图表',title:l.name,href:statsFile(section.id)+'#'+l.id,words:[l.question,l.source]})),
    {kind:'review',label:'公式与条件',title:reference.label,href:statsFile(section.id)+'#reference',words:[reference.question,reference.focus]},
    {kind:'review',label:'试卷对照',title:'本节与历年经管真题',href:statsFile(section.id)+'#exam-links',words:['真题',reference.title]},
    ...(section.id==='5.3'?[{kind:'review',label:'交互算例',title:'切换估计对象、置信度与区间宽度',href:statsFile(section.id)+'#comparison'}]:[])
  ].map(renderEntry).join('')+readings.map(originalEntry).join('') : entriesFor(unit, sample)+readings.map(originalEntry).join('');
  const routes = [];
  if (unit || (reference && topic)) {
    const destinations = [
      ['learn', 'understand', '理解版'],
      ['review', 'recap', '复习版'],
      ['practice', 'practice', '做练习'],
      ['answer', 'solution', '完整答案'],
    ];
    for (const [page, anchor, label] of destinations) {
      const href = unit ? file(unit, page) : `reading-${topic.id}.html#${anchor}`;
      routes.push(`<a href="${href}">${label} →</a>`);
    }
  }
  if (reference && !unit) {
    routes.push(`<a href="${statsFile(section.id)}">图表与条件 →</a>`);
    routes.push(`<a href="book.html#group-${section.id.replace('.','-')}">教材题号 →</a>`);
  }
  return `<article class="catalog-row" data-section="${esc(section.id)}" data-status="${esc(section.status)}"
    data-search="${esc([section.id,section.title,section.why].join(' '))}">
    <div class="section-number">${esc(section.id)}</div><div class="section-content">
      <h3 tabindex="-1">${esc(section.title)}${section.partial ? '<span class="sample-badge">部分开放</span>' : ''}</h3>
      <p class="catalog-overview">${esc(section.why)}</p>
      ${routes.length ? `<div class="row-links">${routes.join('')}</div>` : ''}
      ${entries ? `<details class="catalog-index">
        <summary><span>本节知识点与题目</span></summary><ul class="catalog-entry-list">${entries}</ul>
      </details>` : ''}
      <details class="plan-detail"><summary>教材与课件位置</summary>
        <p>教材 §${esc(section.id)}，始于印刷页${section.page}（PDF页${section.page+10}）。</p>
        <p>课件：${esc(section.source)}。</p><p>${esc(section.visual)}。</p>
      </details>
    </div></article>`;
}

function catalogBody(course, units, sample) {
  const bySection = new Map(units.map(unit => [unit.sectionId, unit]));
  const total = course.chapters.reduce((count, chapter) => count + chapter.sections.length, 0);
  const practiceCount = units.reduce((count, unit) => count + unit.practice.length, 0);
  const chapterLinks = course.chapters.map(chapter =>
    `<a href="#${esc(chapter.id)}">第${Number(chapter.number)}章</a>`).join('');
  const chapters = course.chapters.map(chapter => `<section class="catalog-chapter" id="${esc(chapter.id)}">
    <div class="chapter-heading"><span>${esc(chapter.number)}</span><div><h2>${esc(chapter.title)}</h2>
      <p>教材印刷页 ${esc(chapter.pages)} · ${esc(chapter.question)}</p></div></div>
    <div class="catalog-list">${chapter.sections.map(section => sectionRow(section, bySection.get(section.id), sample)).join('')}</div>
    ${extraGroup('ch'+Number(chapter.number)+'-end','习题'+['','一','二','三','四','五'][Number(chapter.number)]+' · 章末题解',String(Number(chapter.number)))}
  </section>`).join('');
  return `<main id="main" class="wrap page-main course-catalog">
    <div class="page-heading"><h1>课程目录</h1><p>龙永红《概率论与数理统计》第四版 · 第 1—5 章</p><a class="book-ref-link" href="diagnostics.html">闭卷诊断 · 选真题或模拟卷</a> · <a class="book-ref-link" href="diagnostic-2020-b.html">直达 2020 期末 B 卷</a><br><a class="book-ref-link" href="exams.html">历年经管卷逐题对照 →</a><br><a class="book-ref-link" data-full-book href="book.html">按教材原题号查找 · 教材与题目索引 →</a></div>
    <section class="catalog-tools" aria-label="查找课程内容">
      <form class="catalog-inputs js-only" role="search" action="contents.html" aria-label="搜索课程目录"><label for="catalog-search">按知识点、节号或教材题号查找</label>
        <div class="catalog-search-row"><input type="search" id="catalog-search" name="q" placeholder="例如：条件期望、2.5、练习2.5题8" autocomplete="off" enterkeyhint="search">
          <button type="button" id="catalog-clear" data-catalog-clear hidden>清除</button></div>
        ${total > units.length ? '<div class="catalog-filter" role="group" aria-label="学习状态"><button data-catalog-filter="all" aria-pressed="true">全部小节</button><button data-catalog-filter="ready" aria-pressed="false">已有分步讲解</button><button data-catalog-filter="reference" aria-pressed="false">统计图表与讲稿</button></div>' : ''}
      </form>
      <p id="search-status" role="status" aria-live="polite" aria-atomic="true" class="small">${total}个教材小节 · ${units.length}节分步讲解 · ${total-units.length}节统计考点 · ${practiceCount}道交互练习</p>
      <nav class="catalog-jumps" aria-label="目录内跳转">${chapterLinks}<a href="#records">学习记录 ↓</a></nav>
    </section>
    ${chapters}
    ${extraGroup('homework','第一次作业 · 原题与完整答案','')}
    <p id="no-results" hidden>没有找到匹配的内容。<button type="button" data-catalog-clear class="quiet-button">清除搜索，查看全部</button> <a data-full-book href="book.html">到教材与题目索引查找 →</a></p>
    <section id="records" class="records-section"><div class="section-heading"><p class="eyebrow">YOUR NOTES / 学习记录</p><h2>记下做过什么。</h2><p>记录仅保存在当前浏览器。看过讲解、看过提示、看过答案与首次作答分别记录。</p></div>
      <div id="record-summary" class="record-summary">开启页面脚本后可查看本机记录。</div>
      <div class="record-actions js-only"><button type="button" data-action="export-records" class="button secondary">导出本课程记录</button><details><summary>清空本课程记录</summary><p class="small">只清空“概率之间”的本机记录。</p><button type="button" data-action="clear-records" class="button secondary">确认清空</button></details></div>
      <p id="record-action-status" role="status" class="small"></p>
    </section></main>`.replace(/[ \t]+$/gm, '');
}

module.exports = { catalogBody };
