function inlineText(text) {
  const html = escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '$1');
  if ((html.match(/[①-⑨]/g) || []).length < 2) return html;
  return html.split(/(?=[①-⑨])/).map(part => /^[①-⑨]/.test(part) ? '<span class="enumerated">' + part + '</span>' : part).join('');
}

function manuscriptText(text) {
  const out = [];
  let list = '';
  function close() { if (list) out.push('</' + list + '>'); list = ''; }
  for (const line of text.split('\n').map(s => s.trim())) {
    if (!line) { close(); continue; }
    if (line === '---') { close(); continue; }
    if (line.startsWith('### ')) { close(); out.push('<h3>' + inlineText(line.slice(4)) + '</h3>'); continue; }
    if (line.startsWith('|')) {
      close();
      const cells = line.split('|').slice(1,-1).map(cell => cell.trim());
      if (cells[0] === '易混点' || cells.every(cell => /^-+$/.test(cell))) continue;
      out.push('<section class="reading-comparison"><h4>' + inlineText(cells[0]) + '</h4><p>常见误区　' + inlineText(cells[1]) + '</p><p>准确表述　' + inlineText(cells[2]) + '</p></section>');
      continue;
    }
    const bullet = line.match(/^(-|\d+\.)\s+(.+)$/);
    if (bullet) {
      const kind = bullet[1] === '-' ? 'ul' : 'ol';
      if (list !== kind) { close(); list = kind; out.push('<' + kind + '>'); }
      out.push('<li>' + inlineText(bullet[2]) + '</li>');
    } else {
      close();
      out.push(line.startsWith('>') ? '<blockquote>' + inlineText(line.slice(1).trim()) + '</blockquote>' : '<p>' + inlineText(line) + '</p>');
    }
  }
  close();
  return out.join('');
}

function workState() {
  try { return JSON.parse(sessionStorage.getItem('mayuan-work-' + lesson.id)) || {}; } catch { return {}; }
}
function saveWork(field, value) {
  try { sessionStorage.setItem('mayuan-work-' + lesson.id, JSON.stringify({ ...workState(), [field]: value })); } catch {}
}
function stepIndex(params) {
  if (!params.has('step')) return readStage();
  const n = Number(params.get('step')) - 1;
  return Number.isInteger(n) ? Math.min(Math.max(n, 0), lesson.stages.length - 1) : 0;
}
function readerModes(isCase, stage) {
  if (!lesson.manuscript) return '';
  const url = routes('lesson');
  return `<nav class="reader-modes" aria-label="本节理解方式"><a href="${url}?view=case&step=${stage + 1}" ${isCase ? 'aria-current="page"' : ''}>研读讲稿案例</a><a href="${url}?view=workshop&step=${stage + 1}" ${isCase ? '' : 'aria-current="page"'}>练习卷面表达</a></nav>`;
}
function sourceCaption(id) {
  const { exams, bookQuestions } = window.mayuanSources;
  const exam = exams[id], book = bookQuestions[id];
  if (exam) return `中山大学整理真题 · ${exam[0]} · ${exam[1]}。${exam[2]}。卷别未标。`.replaceAll('。。','。');
  if (book) return `教材原题 · ${book[1]}，教材印刷第 ${book[0]} 页。题目未标分值。`;
  return '讲稿自编练习，依据本节教材正文编写，无年份卷别和分值。';
}
function practiceModes(fromCase) {
  if (!lesson.manuscript) return '';
  return `<nav class="reader-modes" aria-label="本节练习选择"><a href="${routes('practice')}?q=case" ${fromCase ? 'aria-current="page"' : ''}>讲稿配题</a><a href="${routes('practice')}" ${fromCase ? '' : 'aria-current="page"'}>${lesson.id.startsWith('overview-') ? '全节综合练习' : '要点勾选练习'}</a></nav>`;
}
function showAnswerControl() {
  return '<button class="btn" id="show-answer" type="button" aria-controls="full-answer" aria-expanded="false">一键展开完整答案</button>';
}
function bindShowAnswer() {
  const button = app.querySelector('#show-answer');
  button.addEventListener('click', () => {
    const answer = app.querySelector('#full-answer');
    answer.hidden = !answer.hidden;
    button.setAttribute('aria-expanded', String(!answer.hidden));
    button.textContent = answer.hidden ? '一键展开完整答案' : '收起完整答案';
    if (!answer.hidden) jumpTo(answer);
  });
}

const localPdfUrls = new Map();
function inLibrary() {
  return /^https?:$/.test(location.protocol) && location.pathname.includes('/courses/marxist-principles/');
}
function pdfLink(key, page, label) {
  const pdf = window.mayuanSources.pdfs[key];
  if (inLibrary()) return `<a class="source-open" href="../../reader.html?id=marxist-principles-${pdf.sha.slice(0, 12)}&amp;page=${page}">${label} ↗</a>`;
  const url = localPdfUrls.get(key);
  if (url) return `<a class="source-open" href="${url}#page=${page}" target="_blank" rel="noopener">${label} ↗</a>`;
  return `<button type="button" class="source-open" data-open-pdf="${key}">选择原件 · ${label}</button>`;
}
function sourcesPage(scoped) {
  const { pdfs, exams, bookQuestions, physicalPage } = window.mayuanSources;
  const selected = scoped ? lesson : null;
  const topics = selected ? (selected.coverageTopics || []).map(topic => [topic.title, topic.page]) : course.units.map(unit => [unit.number + ' · ' + unit.title, Number(unit.pages.match(/\d+/)[0])]);
  if (selected && !topics.length) {
    const pageRanges = selected.bookPages.matchAll(/(?:第\s*)?(\d+)\s*[—–-]\s*\d+/g);
    for (const [range, start] of pageRanges) topics.push([selected.title + ' · ' + range, Number(start)]);
  }
  function examRow(id) {
    const [year, type, score, p4, p16] = exams[id];
    return `<li><strong>${year} · ${type} · ${lessons[id].title}</strong><p>${score}。卷别未标。</p><div class="source-actions">${pdfLink('papers', p4, '4 页本第 ' + p4 + ' 页')}${p16 ? pdfLink('answers', p16, '16 页本第 ' + p16 + ' 页') : ''}</div></li>`;
  }
  const question = selected && bookQuestions[selected.id];
  const subjectIds = scoped ? [selected.id].filter(id => exams[id]) : Object.keys(exams);
  const sourceNote = inLibrary() ? '<a class="source-open" href="../../materials.html?course=marxist-principles">打开课程书房资料库 ↗</a>' :
    '<p class="source-note">独立预览使用你选择的本地 PDF。打开书房内的课程时，可直接跳转到资料库原页。</p>';
  app.innerHTML = `${pageHead('资料', scoped ? selected.title : '教材与题源', scoped ? selected.bookPages : '查教材原页、整理题的年份与题型，以及各类复习资料的出处。')}
    <section class="section"><div class="container">${scoped ? `<div class="source-actions">${link(routes('lesson'), '返回本节', 'btn btn-outline')}${link('#/sources', '全部资料', 'btn btn-quiet')}</div>` : ''}
    <div class="panel resource-panel"><h2>教材原页</h2><p>《马克思主义基本原理》2023 年版，本书编写组，高等教育出版社。2023 年 2 月第 2 版、第 1 次印刷，ISBN 978-7-04-059900-8。</p>${sourceNote}
    <ul class="resource-list">${topics.map(([title, printed]) => `<li><strong>${title}</strong><span>教材印刷第 ${printed} 页</span>${pdfLink('book', physicalPage(printed), 'PDF 第 ' + physicalPage(printed) + ' 页')}</li>`).join('')}
    ${question ? `<li><strong>${question[1]}</strong><span>教材印刷第 ${question[0]} 页</span>${pdfLink('book', physicalPage(question[0]), '题目原页 · PDF 第 ' + physicalPage(question[0]) + ' 页')}</li>` : ''}</ul>
    </div>
    ${subjectIds.length ? `<div class="panel resource-panel"><h2>中山大学整理真题</h2><p>两个整理本的页数不同。下列页码各自对应原 PDF。现有资料未确认本校年份卷别试卷。</p><ul class="resource-list">${subjectIds.map(examRow).join('')}</ul></div>` : ''}
    ${scoped ? `<div class="panel resource-panel"><h2>本节练习出处</h2>${selected.manuscript ? '<p><strong>讲稿配题</strong>　' + sourceCaption(selected.id) + '</p>' : ''}<p><strong>卷面练习</strong>　${selected.exam}。${selected.examFormat}。</p>${sourceList()}</div>` : `<div class="panel resource-panel"><h2>复习资料与课堂范围</h2><ul class="resource-list"><li><strong>教材思考题</strong>第五章第 1 题见印刷第 276 页，第七章第 2 题见印刷第 350 页。<div class="source-actions">${pdfLink('book',286,'第五章原题')}${pdfLink('book',360,'第七章原题')}</div></li>
    <li><strong>普通题库</strong>《2023〈马原〉题库（含答案）》与《马原题库.docx》供额外练习。${pdfLink('bank',1,'打开 PDF 题库')}</li><li><strong>个人提纲与知识点汇总</strong>《马克思主义基本原理复习提纲》和《大学马克思主义原理知识点总结.ppt》可用来整理复习顺序。当前资料未能确认本班任课教师、课件或正式划定的考试范围。</li></ul></div>`}
    <input type="file" id="local-pdf" accept="application/pdf,.pdf" hidden><p class="score" id="file-status" role="status" hidden></p></div></section>`;
  let selectedKey, trigger;
  const picker = app.querySelector('#local-pdf');
  const status = app.querySelector('#file-status');
  function message(text) {
    trigger.after(status);
    status.hidden = false;
    status.textContent = text;
  }
  app.querySelectorAll('[data-open-pdf]').forEach(button => button.onclick = () => {
    trigger = button;
    selectedKey = button.dataset.openPdf;
    message('请选择 ' + pdfs[selectedKey].file);
    picker.value = '';
    picker.click();
  });
  picker.onchange = async () => {
    const file = picker.files[0];
    if (!file) return;
    const key = selectedKey, requestButton = trigger;
    const pdf = pdfs[key];
    if (file.size !== pdf.size) { message('文件大小与核对版本不同。请选择 ' + pdf.file); return; }
    try {
      if (globalThis.crypto?.subtle) {
        message('正在核对文件内容…');
        const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
        const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2,'0')).join('');
        if (!requestButton.isConnected || trigger !== requestButton) return;
        if (hash !== pdf.sha) { message('文件内容与核对版本不同。请选择 ' + pdf.file); return; }
      } else if (file.name !== pdf.file) { message('请选择同名原件 ' + pdf.file); return; }
      localPdfUrls.set(key, URL.createObjectURL(file));
      const copies = [...app.querySelectorAll('[data-open-pdf]')].filter(el => el.dataset.openPdf === selectedKey);
      const index = copies.indexOf(trigger);
      sourcesPage(scoped);
      const replacement = [...app.querySelectorAll('a.source-open')].filter(el => el.href.startsWith(localPdfUrls.get(selectedKey)))[index];
      replacement?.focus();
      if (replacement) {
        const ready = app.querySelector('#file-status');
        replacement.after(ready);
        ready.hidden = false;
        ready.textContent = '已载入原件，可打开指定页。';
      }
    } catch { message('读取文件失败，请重新选择原件。'); }
  };
}

function fullCaseReading(reading) {
  return `<h3>贯穿材料</h3>${reading.material.map(line => `<blockquote>${inlineText(line)}</blockquote>`).join('')}
    ${reading.steps.map((step, i) => `<section class="reading-step"><h3>第 ${i + 1} 步 · ${inlineText(step.title)}</h3><dl>${['本步问题','材料依据','适用原理','为什么适用','结论','停顿检查'].map(key => `<dt>${key}</dt><dd>${inlineText(step[key])}</dd>`).join('')}</dl></section>`).join('')}`;
}
function jumpTo(element) {
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
function draftBox(key, label) {
  const text = workState()[key] || '';
  return `<label class="draft-label" for="student-draft">${label}</label><textarea id="student-draft" rows="4" placeholder="在这里写下你的判断和依据">${escapeHtml(text)}</textarea><small class="draft-note">草稿保存在当前浏览器标签页。</small>`;
}
function bindDraft(key) {
  app.querySelector('#student-draft')?.addEventListener('input', event => saveWork(key, event.target.value));
}
function casePractice(reading) {
  app.innerHTML = `${pageHead('练习', lesson.title, '根据题意组织作答，可随时展开本题的完整答案。')}<section class="section"><div class="container">${routeStrip('practice')}${practiceModes(true)}
    <div class="practice-layout"><article class="panel"><p class="overline">讲稿配题</p><h2 id="exercise-question">${inlineText(reading.question)}</h2><p class="source-note">${sourceCaption(lesson.id)} ${link(routes('sources'), '核对原页', 'text-link')}</p>
    ${draftBox('casePracticeDraft', '我的卷面答案')}</article><aside class="panel"><h2>本题参考答案</h2><p class="draft-note">按已审讲稿展开，方便逐段对照。</p>${showAnswerControl()}
    <div class="answer-output manuscript-body" id="full-answer" tabindex="-1" hidden><h3>参考答案</h3>${manuscriptText(lesson.manuscript.answer)}</div></aside></div></div></section>`;
  bindShowAnswer();
  bindDraft('casePracticeDraft');
}

function caseGraph(graph, stage) {
  const suggested = graph.highlights[stage];
  const names = ids => ids.map(id => graph.nodes.find(node => node.id === id).label).join('、');
  return `<div class="case-graph" aria-label="可操作的讲稿关系图"><p class="board-question">${inlineText(graph.question)}</p>
    <p class="graph-stage">本步涉及　${inlineText(names(suggested))}</p><div class="graph-nodes" role="group" aria-label="选择概念节点">${graph.nodes.map(node => `<button type="button" class="graph-node" data-graph-node="${node.id}" data-step-target="${suggested.includes(node.id)}" aria-pressed="${node.id === suggested[0]}">${inlineText(node.label)}</button>`).join('')}</div>
    <div class="graph-detail" aria-live="polite">${graph.nodes.map(node => {
      const edges = graph.edges.filter(edge => [...edge.from, ...edge.to].includes(node.id));
      return `<section data-node-detail="${node.id}" ${node.id === suggested[0] ? '' : 'hidden'}><h4>${inlineText(node.label)}</h4><p>${inlineText(node.detail)}</p><ul class="edge-list">${edges.map(edge => `<li><strong>${inlineText(names(edge.from))} → ${inlineText(names(edge.to))}</strong><span>${inlineText(edge.meaning)}</span></li>`).join('')}</ul></section>`;
    }).join('')}</div></div>`;
}

function bindCaseGraph() {
  const nodes = app.querySelectorAll('[data-graph-node]');
  nodes.forEach(node => node.addEventListener('click', () => {
    nodes.forEach(other => other.setAttribute('aria-pressed', String(node === other)));
    app.querySelectorAll('[data-node-detail]').forEach(detail => { detail.hidden = detail.dataset.nodeDetail !== node.dataset.graphNode; });
  }));
}

function casePage(params, reading) {
  let stage = stepIndex(params);
  const render = (focus = false) => {
    rememberStage(stage);
    const step = reading.steps[stage], state = workState();
    const marks = state.caseMarks || [];
    const material = `<div class="case-lines" role="group" aria-label="点选有用的材料句">${reading.material.map((line, i) =>
      `<button type="button" data-case-line="${i}" aria-pressed="${marks.includes(i)}"><span class="line-number">${i + 1}</span><span>${inlineText(line)}</span></button>`).join('')}</div>`;
    let task = '';
    if (stage === 1) {
      const indices = [2, 0, 1];
      task = `<fieldset class="case-choices"><legend>哪条原理能直接解释本步证据？</legend>${indices.map(i =>
        `<label><input type="radio" name="case-principle" value="${i}" ${state.casePrinciple === i ? 'checked' : ''}><span>${inlineText(reading.steps[i]['适用原理'])}</span></label>`).join('')}</fieldset><p id="case-choice-feedback" class="score" aria-live="polite"></p>`;
    }
    if (stage === 2) task = draftBox('caseArgument', '用材料、原理和适用条件写一段论证');
    app.innerHTML = `${pageHead('理解线', lesson.title, lesson.bookPages)}<section class="section"><div class="container">${routeStrip('lesson')}${readerModes(true, stage)}
      <div class="step-tabs" aria-label="讲稿研读步骤">${['找材料依据', '选适用原理', '写卷面论证'].map((label, i) => `<button type="button" data-stage="${i}" aria-current="${stage === i ? 'step' : 'false'}"><span class="step-number">${i + 1}</span>${label}</button>`).join('')}</div>
      <div class="lesson-layout"><article class="panel lesson-panel"><p class="overline">本步问题 · 第 ${stage + 1} / 3 步</p><h2 id="stage-question" tabindex="-1">${inlineText(step['本步问题'])}</h2>
      <button class="jump-link" type="button" id="jump-to-map">查看本步关系图 ↓</button>
      ${stage === 0 ? `<h3>讲稿材料</h3><p class="draft-note">点选支持判断的句子，再与讲稿依据对照。</p>${material}` : `<details class="fold"><summary>回看并标记本题材料</summary>${material}</details>`}
      ${task}<details class="fold case-reason"><summary>对照本步推理</summary><dl>${['材料依据','适用原理','为什么适用','结论'].map(key => `<dt>${key}</dt><dd>${inlineText(step[key])}</dd>`).join('')}</dl></details>
      <div class="step-card"><strong>停顿检查</strong><p>${inlineText(step['停顿检查'])}</p></div>
      <div class="lesson-controls">${stage > 0 ? '<button class="btn btn-outline" id="prev" type="button">上一步</button>' : ''}${stage < 2 ? '<button class="btn" id="next" type="button">下一步</button>' : link(routes('practice') + '?q=case', '做讲稿配题')}</div></article>
      <aside class="panel side-panel"><p class="overline">概念关系</p><h3 id="argument-map-heading" tabindex="-1">沿箭头查看论证</h3><button class="jump-link" type="button" id="jump-to-question">↑ 回到本步问题</button>${caseGraph(reading.graph, stage)}${sourcesFold()}</aside></div>
      ${manuscriptFold('understanding', '阅读全文')}</div></section>`;
    bindCaseGraph();
    const select = next => {
      stage = next;
      history.replaceState(null, '', routes('lesson') + '?view=case&step=' + (stage + 1));
      render(true);
    };
    app.querySelectorAll('[data-stage]').forEach(b => b.onclick = () => select(Number(b.dataset.stage)));
    const prev = app.querySelector('#prev'), next = app.querySelector('#next');
    if (prev) prev.onclick = () => select(stage - 1);
    if (next) next.onclick = () => select(stage + 1);
    app.querySelector('#jump-to-map').onclick = () => jumpTo(app.querySelector('#argument-map-heading'));
    app.querySelector('#jump-to-question').onclick = () => jumpTo(app.querySelector('#stage-question'));
    app.querySelectorAll('[data-case-line]').forEach(button => button.onclick = () => {
      const i = Number(button.dataset.caseLine);
      const selected = workState().caseMarks || [];
      const newMarks = selected.includes(i) ? selected.filter(mark => mark !== i) : [...selected, i];
      saveWork('caseMarks', newMarks);
      button.setAttribute('aria-pressed', String(newMarks.includes(i)));
    });
    if (stage === 1) {
      function feedback(value) {
        app.querySelector('#case-choice-feedback').textContent = value === undefined ? '选定后可对照讲稿推理。' :
          value === stage ? '这一条解释了本步材料。' + step['为什么适用'] :
          '这条原理用于同一案例的另一问。请再核对本步的证据。' + step['材料依据'];
      }
      feedback(state.casePrinciple);
      app.querySelectorAll('[name="case-principle"]').forEach(input => input.onchange = () => {
        const value = Number(input.value);
        saveWork('casePrinciple', value);
        feedback(value);
      });
    }
    if (stage === 2) bindDraft('caseArgument');
    if (focus) jumpTo(app.querySelector('#stage-question'));
  };
  render();
}
