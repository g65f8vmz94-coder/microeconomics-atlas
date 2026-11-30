'use strict';

const { esc, math } = require('./rich-text.cjs');
const {sectionLabs,renderLab}=require('./stat-labs.cjs');
const {confidenceLab}=require('./stat-exam-cases.cjs');
const {readingFiles,ref,publishedIn}=require('./book.cjs');
const readings=require('./stat-readings.cjs');
function labWithReading(lab){return renderLab(lab,readings.forFigure(lab,readingFiles,ref));}
const {normalSample:observations,normal:sample,sampleStats,critical}=require('../src/stat-model.js');
const course = require('../content/course.json');
const stats = require('../content/statistics.json');
const papers = require('../content/exams.json');
const allSections = course.chapters.flatMap(chapter => chapter.sections);
const byId = new Map(allSections.map(section => [section.id, section]));
const titles = {
  direct: '经管卷直接考查',
  support: '真题所用的基础',
  chapter: '整章补充'
};

function statsFile(id) { return 'stats-' + id.replace('.', '-') + '.html'; }
function sectionLink(id) {
  const section = byId.get(id);
  const url = section.status === 'reference' ? statsFile(id) : 'review-' + id.replace('.', '-') + '.html';
  return `<a href="${url}">§${esc(id)} ${esc(section.title)}</a>`;
}
function questionGroups(paper) {
  const groups = new Map();
  for (const task of paper.questions) {
    const number = Number(/^\d+/.exec(task.ref)[0]);
    if (!groups.has(number)) groups.set(number, []);
    groups.get(number).push(task);
  }
  return groups;
}
function examLinks(section) {
  const links = [];
  for (const paper of papers) {
    for (const [number, tasks] of questionGroups(paper)) {
      const direct = tasks.some(q => q.sections.includes(section));
      const supporting = tasks.some(q => q.supportSections?.includes(section));
      if (direct || supporting) links.push(`<li><a href="exams.html#${paper.id}-q${number}">${esc(paper.label)} · 第 ${number} 题</a> <small>${direct ? '直接考查' : '解题前提'}</small></li>`);
    }
  }
  return links.length ? `<ul class="exam-backrefs">${links.join('')}</ul>` : '<p>两份可确认的经管卷中未找到直接对应的试题。</p>';
}
const paperOverview = {
  'final-b': '8 道大题，共 100 分。第 6、7、8 题分别为 10、15、15 分，合计 40 分，涉及无偏性、方差比较、最大似然与矩估计。题面见 PDF 第 1–4 页，附答见第 5–6 页。',
  'mid-a': '现有重排件正文列 9 道大题，卷首写 8 题。第 7–9 题连续考查估计量、参数估计与区间估计。题号以正文为准，下方标注的 PDF 页码来自两页图版。选择六页整理本后按该版页码跳转。'
};
const questionFigures={
  'final-b-q6':[['5.2','poisson-likelihood','沿曲线找泊松似然峰值']],
  'final-b-q7':[['5.2','moment-density','第 (1) 问 · 查看分段密度与矩估计'],['5.1','squared-estimators-parameter','第 (2) 问 · 检查目标 λ²']],
  'final-b-q8':[['5.1','unbiased-weights','第 (1) 问 · 调整六个样本的权重'],['5.1','squared-estimators','第 (2)、(3) 问 · 比较平方项']],
  'mid-a-q7':[['5.1','estimator-comparison','比较四个估计量']],
  'mid-a-q8':[['5.2','binomial-boundary','比较内点与边界']],
  'mid-a-q9':[['4.2','sample-variance','查看离差平方和'],['5.3','comparison','切换置信区间']]
};
// The book problems illustrate the method; their numbers belong to their own statements.
const practiceByExam = {
  'final-b-q1':['exercise-3-2-4','answer','由条件分布回到联合分布'],
  'final-b-q2':['example-2-29','answer','标准正态变量平方的密度'],
  'final-b-q3':['chapter-3-10','diagram','从指示事件的区域读联合表'],
  'final-b-q4':['exercise-3-2-10','diagram','用横切、竖切比较两个条件方向'],
  'final-b-q5':['exercise-3-5-8','answer','均匀取整误差相加'],
  'mid-a-q1':['exercise-1-1-8','diagram','怎样把并事件分成互斥区域'],
  'mid-a-q2':['exercise-1-4-12','answer','已知观察结果后反推类型'],
  'mid-a-q4':['topic-3-3-1','diagram','函数取相同值时合并哪些概率'],
  'mid-a-q5':['exercise-3-2-10','diagram','固定横坐标后怎样读条件密度'],
  'mid-a-q6':['chapter-4-2','answer','用切比雪夫不等式控制样本均值误差']
};

function paperBlock(paper) {
  const questionRows = [...questionGroups(paper)].map(([n, tasks]) => {
    const diagrams=questionFigures[paper.id+'-q'+n]||[];
    const visualLinks=diagrams.map(([id,anchor,label])=>`<a href="${statsFile(id)}#${anchor}">${esc(label)} →</a>`).join('');
    const reading=readings.examReadings[paper.id+'-q'+n];
    const answerLink=reading && readingFiles.has(reading[0])?'<a href="reading-'+reading[0]+'.html#'+reading[1]+'">'+esc(reading[2])+' ↗</a>':'';
    const practice=practiceByExam[paper.id+'-q'+n];
    const related=practice && readingFiles.has(practice[0])
      ? '<div class="stats-routes"><a href="reading-'+practice[0]+'.html#'+practice[1]+'">教材对照 · '+esc(practice[2])+'</a></div>' : '';
    const pg = [...new Set(tasks.map(t => t.page))].join('、');
    const answerPages = paper.id==='final-b' ? (n<5?[5]:n===5?[5,6]:[6]) : [];
    const answers = answerPages.map(page=>`<a href="#exam-original" data-exam-page="${page}" data-exam="${paper.id}">卷附答案第 ${page} 页</a>`).join(' · ');
    return `<article class="exam-question" id="${paper.id}-q${n}"><h3>第 ${n} 题</h3><p class="exam-location">原卷 PDF 第 ${pg} 页 · <a href="#exam-original" data-exam-question="${n}" data-exam-page="${tasks[0].page}" data-exam="${paper.id}">查原题</a>${answers?' · '+answers:''}</p>${visualLinks?'<div class="stats-routes">'+visualLinks+answerLink+'</div>':''}${related}<ul>${tasks.map(q => `<li><strong>${esc(q.ref)}</strong> ${esc(q.summary)}<div class="exam-tags">${q.sections.map(sectionLink).join('')}</div>${q.note ? '<p class="small">' + esc(q.note) + '</p>' : ''}</li>`).join('')}</ul></article>`;
  }).join('');
  return `<section class="exam-section" id="${paper.id}"><h2>${esc(paper.label)}</h2><p>${esc(paperOverview[paper.id])}</p>${questionRows}</section>`;
}
function examPage(layout) {
  return layout('历年真题与教材范围', `<main id="main" class="wrap reading-main stats-main"><a class="chapter-back" href="contents.html">← 课程目录</a>
    <div class="page-heading"><h1>历年真题考到哪一章？</h1><p>经管类 · 龙永红《概率论与数理统计》第四版</p><a class="book-ref-link" href="diagnostic-2020-b.html">直接进入 2020 经管期末 B 卷闭卷诊断</a> · <a class="book-ref-link" href="diagnostics.html">选择模拟卷</a></div>
    <section class="exam-conclusion"><h2>第 5 章，最远见于 §5.3「置信区间」</h2><p>2020 学年经管期末 B 卷直接考到 §5.2。2023—2024 学年经管期中 A 卷第 9 题进一步要求估计置信区间。网站因此覆盖第 1—5 章，共 27 节。</p><div class="stats-routes"><a href="${statsFile('5.3')}">查看 §5.3 的条件与算例 →</a><a href="contents.html#ch4">从第 4 章开始 →</a></div></section>
    <nav class="stats-routes exam-nav" aria-label="选择试卷">${papers.map(p=>`<a href="#${p.id}">${esc(p.label)}</a>`).join('')}<a href="#other-evidence">其他材料</a><a href="#exam-original">打开原卷</a></nav>
    <section id="other-evidence" class="exam-section"><h2>如何确定建站范围</h2><dl class="evidence-list">
      <div><dt>第 1—3 章</dt><dd>两卷都涉及概率计算、随机变量、联合分布或极限定理。下方逐题列出对应小节。</dd></div>
      <div><dt>第 4—5 章</dt><dd>§4.2 和 §5.1—§5.3 有直接试题。§4.1、§4.3、§4.4 为样本、分位数及抽样分布的基础。§5.4—§5.8 随第 5 章收录，两份经管卷均未直接考查这些小节。</dd></div>
      <div><dt>第 6、7 章</dt><dd>全书另有方差分析和回归分析。现有两份经管卷均未出现这两章的直接命题。本学期的实际范围仍以任课老师公布为准。</dd></div>
      <div><dt>其他卷别与说明</dt><dd>2022 学年第 1 学期期末 B 卷未标明专业方向，选择第 6 题考无偏估计，填空第 4 题考均值置信区间，仅作旁证。计算机学院模拟卷第八题考到 §5.5 单正态总体假设检验，卷面注明模拟；已辨认的 9 份理工期末卷另行核对。课程说明中的“全部章节”没有列出章名、教材版本或适用学期。</dd></div>
      <div><dt>同卷去重</dt><dd>“19级”按卷头归入 2020 学年第二学期。带“22级”“24”的两份 PDF，以及压缩包内另一份经管期中 PDF 和 22年.html，均与同一张期中 A 卷题序及数据相符，共计一卷。</dd></div></dl></section>
    <details class="book-source" id="exam-original"><summary>打开自己的经管原卷 PDF</summary><p>选择下列文件后，“查原题”可直达对应页。文件在当前标签页读取。</p><ul>${papers.flatMap(p=>p.files.map(f=>'<li>'+esc(f.name)+(f.archive?'（压缩包内的六页重排本）':'')+'</li>')).join('')}</ul>
    <div class="js-only"><label for="exam-pdf">选择原卷</label> <input id="exam-pdf" type="file" accept=".pdf,application/pdf"><p role="status" id="exam-file-status"></p><a id="exam-open-page" hidden target="_blank" rel="noopener">打开原页 ↗</a></div></details>
    ${papers.map(paperBlock).join('')}<a href="#main">回到试卷选择 ↑</a></main><script type="application/json" id="exam-file-ids">${JSON.stringify(Object.fromEntries(papers.flatMap(p=>p.files.map(f=>[f.sha256,{id:p.id,pages:f.pagesByQuestion||null}]))))}</script><script defer src="assets/exams.js"></script>`,'','data-page="exams"');
}

const quantiles={t025:critical[95].t,chi025:critical[95].high,chi975:critical[95].low};
function sampleTable() {
  return `<table class="stat-values"><caption>经管期中 A 卷第 9 题 · 五个观测值</caption><thead><tr><th scope="col">序号</th><th scope="col">观测值</th><th scope="col">减去均值</th><th scope="col">离差平方</th></tr></thead><tbody>${observations.map((x,i)=>`<tr><th scope="row">${i+1}</th><td>${x}</td><td>${x-sample.mean}</td><td>${sample.squares[i]}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">合计</th><td>50</td><td>0</td><td>${sample.ss}</td></tr></tfoot></table>
    <p>均值为 50 ÷ 5 = 10。离差平方和为 16，除以自由度 4 得样本方差 4，标准差为 2。</p>`;
}
function ciComparison() {
  return `<section id="comparison" class="stats-panel"><h2>同一份样本，估计哪个参数？</h2><p>经管期中 A 卷第 9 题的两页图版遗漏了待估参数。压缩包内六页整理本第 5 页写明求总体均值 μ。先看均值区间，再切换到本站补充的方差区间，观察统计量如何变化。</p>
    <details><summary>查看全部观测值与计算条件</summary>${sampleTable()}<p>假定独立同分布的正态样本，总体方差未知且为正；两种计算都取双侧 95%。</p></details>
    <div class="stats-switch" role="group" aria-label="选择待估参数" hidden><button type="button" data-choose-param="mu" aria-pressed="true">总体均值 μ</button><button type="button" data-choose-param="variance" aria-pressed="false">总体方差 σ²</button></div>
    <div data-param-panel="mu">${labWithReading(confidenceLab('mu'))}</div><div data-param-panel="variance">${labWithReading(confidenceLab('variance'))}</div>
    <p class="source-line">分布依据见教材 §4.4、§5.3。临界值按相应分布分位数计算，代入未舍入值后将区间显示到三位小数。</p></section>`;
}
function pageLink(page,label) {
  return `<a href="book.html?pdfPage=${page+10}#local-book">${esc(label)} · 印刷 ${page} 页</a>`;
}
function bookSources(section) {
  const figures=(section.figures||[]).map(f=>'<li>'+pageLink(f.page,'图 '+f.number+' '+f.title)+'</li>').join('');
  const a=section.appendix;
  const appendix=a?'<li>'+pageLink(a.start,'附录 '+a.id+' '+a.title)+(a.end>a.start?' 至 '+a.end+' 页':'')+'</li>':'';
  return figures||appendix?'<details class="stat-book-figures"><summary>本节相关原书图表</summary><ul>'+figures+appendix+'</ul></details>':'';
}
function statsPage(section, index, layout) {
  const id=section.id, group=id.replace('.','-'), diagrams=sectionLabs(id);
  const available=publishedIn(id);
  const topic=available.find(e=>e.kind==='topic');
  const questions=available.filter(e=>e.kind!=='topic');
  const topicLink=topic?readings.routes.map(([anchor,label])=>'<a href="reading-'+topic.id+'.html#'+anchor+'">'+esc(label)+'</a>').join(''):'';
  const endKey=id==='4.4'?'ch4-end':id==='5.8'?'ch5-end':'';
  const endItems=endKey?publishedIn(endKey):[];
  const endLink=endItems.length?'<p class="stats-routes"><a href="book.html#group-'+endKey+'">'+(id==='4.4'?'习题四':'习题五')+' · '+endItems.length+' 道章末题解 →</a></p>':'';
  const list=questions.length?'<details class="section-solutions" id="readings"><summary>本节教材题解 · '+questions.length+' 道</summary><ul>'+questions.map(e=>'<li><a href="reading-'+e.id+'.html#givens">'+esc(ref(e)+' · '+e.title)+'</a><a aria-label="'+esc(ref(e)+'完整答案')+'" href="reading-'+e.id+'.html#answer">完整答案 ↗</a></li>').join('')+'</ul></details>':'';
  const pager=[stats[index-1]||{id:'3.5',title:'大数定律与中心极限定理'},stats[index+1]];
  return layout('§'+id+' '+section.title,`<main id="main" class="wrap reading-main stats-main"><a class="chapter-back" href="contents.html#ch${id[0]}">← 第 ${id[0]} 章目录</a>
    <div class="page-heading"><p class="eyebrow">§${id} · ${titles[section.evidence]}</p><h1>${esc(section.title)}</h1><p>龙永红第四版 · 印刷页 ${section.start}–${section.end} / PDF 页 ${section.start+10}–${section.end+10}</p></div>
    <nav class="stats-routes" aria-label="本节内容">${topicLink}${diagrams.map(l=>`<a href="#${l.id}">${esc(l.name)}</a>`).join('')}${id==='5.3'?'<a href="#comparison">置信区间对照</a>':''}<a href="#reference">公式与条件</a><a href="#exam-links">真题对照</a>${questions.length?'<a href="#readings">本节题解</a>':''}<a href="book.html#group-${group}">本节教材题号</a></nav>
${diagrams.map(labWithReading).join('')}
${id==='5.3'?ciComparison():''}
    <section id="reference" class="exam-conclusion"><h2>公式与条件</h2><h3>${esc(section.label)}</h3>${math(section.tex,true)}<p class="stat-condition"><strong>适用条件</strong>　${esc(section.conditions)}</p></section>
${id==='4.2'?'<p class="stats-routes"><a href="stats-5-3.html#comparison">用这组样本统计量构造置信区间 →</a></p>':''}
${list}${endLink}
    <section id="exam-links" class="exam-section"><h2>本节与真题</h2>${examLinks(id)}<a href="exams.html">查看两份经管卷的逐题对照 →</a></section>
    <section class="exam-section"><h2>对照原书</h2><p>课件对照：${esc(section.source)}${section.source.startsWith('ch4')?'。课件署名为 X.Y. Wang 与 J. Luo':'。这组旧课件止于置信区间'}。</p><a href="book.html#group-${group}">查看本节的例题、练习和原书页码 →</a>${bookSources(section)}${available.length?'':'<p class="small">分步讲解和逐题答案待审稿后接入。</p>'}</section>
    <nav class="stats-routes stats-neighbors" aria-label="相邻小节"><a href="${pager[0].id==='3.5'?'review-3-5.html':statsFile(pager[0].id)}">← §${pager[0].id} ${esc(pager[0].title)}</a>${pager[1]?`<a href="${statsFile(pager[1].id)}">§${pager[1].id} ${esc(pager[1].title)} →</a>`:'<a href="book.html#group-ch5-end">习题五 →</a>'}</nav>
    </main>${id==='5.3'?'<script defer src="assets/exams.js"></script>':''}`,'','data-page="statistics"');
}
function buildExams(layout) {
  return { 'exams.html':examPage(layout), ...Object.fromEntries(stats.map((section,index)=>[statsFile(section.id),statsPage(section,index,layout)])) };
}
module.exports={buildExams,statsFile,stats,sampleStats,quantiles};
