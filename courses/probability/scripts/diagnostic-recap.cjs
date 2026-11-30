'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {esc, markdown} = require('./rich-text.cjs');
const course = require('../content/course.json');
const map = require('../content/diagnostics/recap-map.json');

// Points are also needed while a retake is in progress. Keep its lesson links and
// the names of the methods in a separate, post-submission resource.
function writeIndex(out, group, slug, id, value) {
  const name = 'DiagnosticRecap' + group;
  const js = '(window.' + name + ' ||= {})[' + JSON.stringify(id) + '] = ' + JSON.stringify(value) + ';\n';
  fs.writeFileSync(path.join(out, 'assets', slug + '-recap-' + group.toLowerCase() + '.js'), js);
}

function buildRecap(out, papers, frameHead, header) {
  for (const {paper, slug} of papers) {
    const tags = map.papers[paper.id];
    const notes = {};
    const questions = paper.questions.map(q => q.parts.map(part => {
      if (tags[part.id]?.length !== part.steps.length) throw new Error('Missing step mapping: ' + paper.id + '/' + part.id);
      const detail = {links:part.links, steps:[]};
      notes[part.id] = detail;
      const steps = part.steps.map((s, i) => {
        const [ch, skill] = tags[part.id][i].split(':');
        const chapter = Number(ch);
        if (!map.skills[skill] || !course.chapters[chapter - 1]) throw new Error('Unknown recap tag: ' + tags[part.id][i]);
        detail.steps.push({skill, method:map.skills[skill], label:markdown(s.label).trim().replace(/^<p>|<\/p>$/g, '')});
        return [s.points, chapter];
      });
      return {id:part.id, steps};
    }));
    writeIndex(out, 'Points', slug, paper.id, questions);
    writeIndex(out, 'Notes', slug, paper.id, notes);
  }
  const cards = papers.map(({paper, slug, title}) =>
    `<article class="first-paper" data-id="${esc(paper.id)}" data-slug="${slug}"><h3>${esc(title)}</h3>
    <div data-card><p class="muted">等待读取本机记录</p></div></article>`).join('');
  const chapters = course.chapters.map((c, i) =>
    `<div data-chapter="${i+1}" data-title="${esc(c.title)}"></div>`).join('');
  return frameHead('三卷首考复盘',['diagnostic-store','recap-model','diagnostic-recap'])
    .replace('</head>', '<link rel="stylesheet" href="assets/diagnostic-recap.css"></head>') + header('diagnostics.html','选择试卷') +
    `<main id="main" class="recap"><div class="recap-intro"><p class="kicker">期末闭卷诊断 · 第 1—5 章</p>
    <h1>三卷首考复盘</h1><p>每套卷都保留第一次闭卷的原答与自评分。重做单独记录。</p></div>
    <p id="recap-alert" class="warning" hidden><span></span> <button type="button" id="recap-retry">重新读取</button></p>
    <section aria-labelledby="first-title"><div class="section-title"><h2 id="first-title">首考成绩</h2><p id="score-progress" role="status">正在读取…</p></div>
    <div class="first-papers">${cards}</div><p class="recap-foot">答卷保存在作答时使用的浏览器中。全部步骤核完后显示卷面自评。</p></section>
    <section aria-labelledby="chapter-title"><div class="section-title"><h2 id="chapter-title">每章失分</h2><span id="loss-total"></span></div>
    <p>按评分步骤归章。每一步只计一次，待核部分另列。</p><p id="chapter-empty" class="empty-state">交卷后，可在这里查看五章的核分进度和失分小问。</p>
    <p id="retake-note" class="recap-foot" hidden>重做中的试卷仍计入首考成绩和章别失分。交卷后可再次查看这套卷的错题与讲解。</p>
    <div id="chapter-key" class="recap-key" hidden><span><i class="earned-segment"></i>已得</span><span><i class="lost-segment"></i>失分</span><span><i class="pending-segment"></i>待核</span></div>
    <div id="chapter-rows" hidden>${chapters}</div></section>
    <section aria-labelledby="repeat-title"><div class="section-title"><h2 id="repeat-title">反复失分的步骤</h2></div>
    <p>同类步骤在至少两道不同大题中扣分，才计为反复失分。同一大题内的多个小问合计为一道。</p>
    <div id="repeat-rows"><p class="empty-state">核分后，这里会列出反复失分的步骤和对应原答。</p></div></section>
    <noscript><p class="warning">请启用 JavaScript 读取本机的首考记录。</p></noscript></main></body></html>`;
}

module.exports = {buildRecap};
