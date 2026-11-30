'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { esc, markdown } = require('./rich-text.cjs');
const {buildRecap} = require('./diagnostic-recap.cjs');
const original = require('../content/diagnostics/final-b-2020.json');
const firstMock = require('../content/diagnostics/mock-final-1.json');
const secondMock = require('../content/diagnostics/mock-final-2.json');

const papers = [
  {paper:original, slug:'diagnostic-2020-b', title:'2020 经管期末 B 卷', coverTitle:'期末 B 卷', origin:'中山大学 · 2020 学年第二学期', kind:'历年真题'},
  ...[firstMock,secondMock].map((paper,i) => ({
    paper, slug:'diagnostic-mock-'+(i+1), title:paper.title, coverTitle:paper.title,
    origin:'概率之间 · 原创模拟卷', kind:'原创模拟卷'
  }))
];

const hub = 'diagnostics.html';
const footerNote = '答卷与自评分保存在当前浏览器。交卷后可查看解答、分步核分和错题讲解。';

function frameHead(title, scripts) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#f5f2ea">
    <title>${esc(title)} · 概率之间</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="assets/katex/katex.min.css"><link rel="stylesheet" href="assets/diagnostic.css">
    ${scripts.map(s=>'<script defer src="assets/'+s+'.js"></script>').join('')}</head>`;
}
function header(href, label) {
  return `<body><a class="skip" href="#main">跳到正文</a><header><div class="top"><span class="brand"><b aria-hidden="true">∴</b> 概率之间</span><span class="division">闭卷诊断</span><a id="return" href="${href}">${label}</a></div></header>`;
}
function listPage() {
  const rows=papers.map(({paper,slug,title,kind})=>{
    const count=paper.questions.reduce((n,q)=>n+q.parts.length,0);
    return `<li><a class="paper-row" href="${slug}.html" data-exam-id="${esc(paper.id)}">
      <div class="paper-name"><small>${kind}</small><h2>${esc(title).replace('B 卷','<span class="volume-name">B 卷</span>')}</h2>
      <p>${paper.questions.length} 道大题 · ${count} 个小问</p></div>
      <div class="paper-action"><span data-progress></span><b data-open>查看试卷</b></div></a></li>`;
  }).join('');
  return frameHead('期末闭卷诊断',['diagnostic-store','diagnostic-list'])+header('contents.html','课程目录')+
    `<main id="main" class="exam-list"><p class="kicker">经管概率统计 · 教材第 1—5 章</p><h1>期末闭卷诊断</h1>
    <p class="list-info">每套 120 分钟，满分 100 分，全程不使用计算器。</p>
    <p class="muted">先选试卷，点击「开始」后才计时。每套单独保存答卷和核分记录。</p><a class="recap-link" href="diagnostic-recap.html">查看三卷首考复盘</a><ul>${rows}</ul></main></body></html>`;
}

function questionTemplate(q, i) {
  const parts = q.parts.map((part, j) => `<section class="part" data-part="${part.id}">
    <h3>${q.parts.length === 1 ? '作答要求' : '第 '+(j+1)+' 小问'}${part.points ? '<span class="part-points">'+part.points+' 分</span>' : ''}</h3>
    <div class="ask">${markdown(part.ask)}</div>
    <div class="response"><label for="answer-${part.id}">我的作答</label>
      <textarea id="answer-${part.id}" data-answer="${part.id}" rows="3" placeholder="写下推导与结果" spellcheck="false"></textarea>
      <label class="paper-check"><input type="checkbox" data-paper="${part.id}">已在纸上作答</label></div>
  </section>`).join('');
  return `<template id="paper-${q.id}"><article class="sheet" data-question="${q.id}" data-points="${q.points}">
    <div class="sheet-title"><h2 tabindex="-1">第 ${i+1} 题</h2><span>${q.points} 分</span></div>
    <div class="stem">${markdown(q.stem)}</div>${parts}</article></template>`;
}

// The exam document contains only what a candidate would see on the paper.
// Worked solutions and even the names of the marking steps live in a separate file.
function markingPart(part) {
  const partKey = {steps:part.steps.map(s => {
    const equivalent = s.equivalents && !/^无[。.]?$/.test(s.equivalents);
    return {points:s.points, label:s.label,
      labelHtml:markdown(s.label).trim().replace(/^<p>|<\/p>$/g,''),
      html:markdown(s.work || s.criteria)+(equivalent ? '<div class="equivalent"><b>等价解法</b>'+markdown(s.equivalents)+'</div>' : '')};
  }),links:part.links};
  if (part.answer) {
    partKey.solution = '<section class="worked"><h4>参考答案</h4><div class="derivation">'+markdown(part.answer)+'</div>'+
      '<details><summary>完整推导</summary><div class="derivation">'+markdown(part.derivation)+'</div></details></section>';
    partKey.markNotes = '<details class="mark-notes"><summary>前步算错时如何给分 · 常见失分</summary>'+
      '<div class="derivation">'+markdown(part.errorCarriedForward)+'</div><ul>'+part.pitfalls.map(p=>'<li class="derivation">'+markdown(p)+'</li>').join('')+'</ul></details>';
    partKey.section = part.textbookSection;
  }
  return partKey;
}
function buildPaper(out, {paper,slug,title,coverTitle,origin,kind}) {
  const key = Object.fromEntries(paper.questions.flatMap(q => q.parts.map(p => [p.id,markingPart(p)])));
  const marking = 'assets/'+slug+'-review.js';
  fs.writeFileSync(path.join(out, marking), 'window.DiagnosticMarking = '+JSON.stringify(key)+';\n');
  const total = paper.questions.reduce((n,q)=>n+q.points,0);
  const instructions = paper.rules ? '<details class="exam-instructions"><summary>完整作答说明</summary><ul>'+
    paper.rules.map(rule=>'<li>'+markdown(rule)+'</li>').join('')+'</ul></details>' : '';
  const rubricNote = kind === '历年真题'
    ? '按每一步独立给分，等价解法同样计分。步骤分为本站建议分。第 8 题原卷未单列分值，按满分 100 减去前七题的 85 分计为 15 分。'
    : '按步骤对照自己的原稿给分，等价解法按同一标准计分。前一步算错时，可展开各问的给分说明。';
  return frameHead(title+' · 闭卷诊断',['diagnostic-store','diagnostic'])+header(hub,'选择试卷')+`
    <main id="main" data-duration="${paper.durationMinutes}" data-paper="${esc(paper.id)}" data-marking="${marking}">
      <p id="storage-warning" class="warning" role="status" hidden></p>
      <section id="landing" class="cover">
        <p class="kicker">${esc(origin)}</p><h1>经管概率统计<br><span>${esc(coverTitle)}</span></h1>
        <dl class="facts"><div><dt>考试时间</dt><dd>${paper.durationMinutes} <small>分钟</small></dd></div><div><dt>卷面总分</dt><dd>${total} <small>分</small></dd></div><div><dt>试题数量</dt><dd>${paper.questions.length} <small>道大题</small></dd></div></dl>
        <p class="cover-note">范围为教材第 1—5 章。请备好纸笔，闭卷作答，全程不使用计算器。</p>${instructions}
        <p class="muted">点开始后连续计时，离开页面也会计时。可在此输入，或在纸上写完后勾选对应小问。时间到自动交卷。</p>
        <button class="primary" id="start" type="button" disabled>开始 ${paper.durationMinutes} 分钟诊断</button>
        <p class="fine">${footerNote}</p>
      </section>
      <section id="sitting" hidden aria-label="闭卷作答">
        <h1 class="session-title">${title}</h1><div class="timebar"><div><span>剩余时间</span> <strong id="clock" role="timer" aria-live="off">${paper.durationMinutes}:00</strong></div><span id="saved" role="status"></span></div>
        <p id="clock-alert" class="sr-only" role="status"></p>${instructions}
        <div class="desk"><aside class="index"><h2>答题卡</h2><p id="progress"></p><nav id="question-nav" class="tiles" aria-label="选择试题"></nav><button type="button" data-action="hand-in" class="outline submit-side">交卷</button></aside>
        <div class="workspace"><div id="question"></div><nav class="movement" aria-label="试题翻页"><button type="button" data-action="prev">上一题</button><button type="button" data-action="next">下一题 →</button><button type="button" data-action="hand-in" id="last-submit" class="primary" hidden>检查并交卷</button></nav></div></div>
      </section>
      <section id="checked" hidden aria-label="答卷核分">
        <p class="kicker">${title}</p><h1 class="result-title" tabindex="-1">诊断结果</h1><p id="submitted"></p>
        <div class="scoreboard"><div><span id="score-label">已核得分</span><strong id="score"></strong></div><div><b id="checked-count"></b><p id="score-note"></p></div></div>
        <div class="result-actions"><label for="history">答卷记录</label><select id="history"></select><button type="button" data-action="again" class="outline">重新诊断</button><a id="recap-back" class="recap-link" href="diagnostic-recap.html">三卷首考复盘</a></div>
        <div id="grade-body"><nav class="review-nav"><button type="button" data-action="pending">继续核分</button><a href="#mistakes">查看失分小问 ↓</a></nav>
          <p class="fine">${rubricNote}</p>
          <div class="desk"><aside class="index"><h2>按题核分</h2><nav class="tiles" id="review-nav" aria-label="选择核分试题"></nav></aside><div class="workspace"><div id="review-question"></div>
          <nav class="movement" aria-label="核分翻页"><button type="button" data-action="prev">上一题</button><button type="button" data-action="next">下一题 →</button></nav></div></div>
          <section id="mistakes" tabindex="-1"><h2>失分小问</h2><p>有步骤已扣分的小问会出现在这里。点击讲解可回到对应的推导或图表。</p><div id="mistake-list"></div></section></div>
        <p id="review-status" role="status"></p><button type="button" data-action="retry" hidden>重新加载核分内容</button>
      </section>
      <section id="recap-unavailable" class="cover" hidden><h1>首考原答</h1><p id="unavailable-copy"></p><nav class="review-nav"><a href="diagnostic-recap.html">返回首考复盘</a><a id="resume-paper" href="${slug}.html">打开这套试卷</a></nav></section>
      <noscript><p class="warning">请开启 JavaScript，以便开始计时、保存作答和交卷。</p></noscript>
      <div id="announcement" class="sr-only" role="status"></div>
      ${paper.questions.map(questionTemplate).join('')}
    </main>
    <dialog id="confirm-box" aria-labelledby="dialog-title" aria-describedby="dialog-copy"><form method="dialog"><h2 id="dialog-title"></h2><p id="dialog-copy"></p><div class="dialog-actions"><button value="cancel" autofocus>取消</button><button value="confirm" class="primary" id="confirm-action"></button></div></form></dialog>
    </body></html>`;
}
function buildDiagnostic(out) {
  return {[hub]:listPage(), 'diagnostic-recap.html':buildRecap(out,papers,frameHead,header), ...Object.fromEntries(papers.map(p=>[p.slug+'.html',buildPaper(out,p)]))};
}
module.exports = {buildDiagnostic};
