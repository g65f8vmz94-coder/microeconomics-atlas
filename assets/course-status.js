const container = document.getElementById('courses');
const index = document.getElementById('review-index');
const status = document.getElementById('load-status');
const retry = document.getElementById('retry');

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch { /* A local selection is also available when clipboard access is denied. */ }
  }
  const previous = document.activeElement;
  const field = element('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;top:0;left:-10000px';
  document.body.append(field);
  try {
    field.select();
    if (!document.execCommand('copy')) throw Error('copy');
  } finally {
    field.remove();
    previous?.focus({preventScroll:true});
  }
}

async function loadRecord(item) {
  const complete = item.pendingCount === 0;
  const card = element('article', '', 'review-record');
  card.id = 'review-' + item.id;
  card.tabIndex = -1;
  card.dataset.course = item.id;

  const header = element('header', '', 'review-header');
  const heading = element('h2', item.subject);
  heading.id = 'subject-' + item.id;
  card.setAttribute('aria-labelledby', heading.id);
  const course = element('a', '进入已审课程', 'review-entry');
  course.href = item.lesson;
  course.setAttribute('aria-label', '进入' + item.subject + '已审课程');
  header.append(heading, course);
  card.append(header, element('h3', '已审范围'), element('p', item.reviewedScope, 'reviewed'),
    element('h3', '当前待补'), element('p', item.pendingScope, 'pending'));

  const primary = element('div', '', 'manuscript-task');
  card.append(primary);
  const prompts = [loadPrompt(primary, item, complete)];
  if (item.assignment) {
    const task = item.assignment;
    const section = element('section', '', 'assignment-task');
    section.id = task.id;
    section.tabIndex = -1;
    const source = element('a', '打开作业原题');
    source.href = task.source;
    section.append(element('h3', task.title), element('p', task.note), source);
    card.append(section);
    prompts.push(loadPrompt(section, {subject:task.title, prompt:task.prompt}, false));
  }
  container.append(card);
  const jump = element('a', item.subject + (complete ? ' · 已审齐' : ' · ' + item.pendingCount + ' 份待补'));
  jump.href = '#' + card.id;
  index.append(jump);
  await Promise.all(prompts);
}

async function loadPrompt(section, item, complete) {
  const actions = element('div', '', 'review-actions');
  const copy = element('button', complete ? '复制当前任务' : '复制补稿提示词');
  copy.type = 'button';
  copy.disabled = true;
  const download = element('a', complete ? '下载当前任务' : '下载提示词');
  download.href = item.prompt;
  download.download = item.subject + '-Antigravity当前任务.md';
  actions.append(copy, download);
  const feedback = element('p', '', 'copy-status');
  feedback.setAttribute('role', 'status');

  const details = element('details');
  const summary = element('summary', item.auditNote ? '审核依据与完整提示词' : '查看作业题解完整提示词');
  const pre = element('pre', '正在读取提示词…', 'prompt-text');
  pre.tabIndex = 0;
  pre.setAttribute('aria-label', item.subject + '完整提示词');
  details.append(summary);
  if (item.auditNote) details.append(element('h3', '审核依据'), element('p', item.auditNote));
  details.append(pre);
  section.append(actions, feedback, details);
  try {
    const response = await fetch(item.prompt);
    if (!response.ok) throw Error('prompt');
    const text = await response.text();
    pre.textContent = text;
    copy.disabled = false;
    copy.addEventListener('click', async () => {
      try {
        await copyText(text);
        feedback.textContent = '已复制完整提示词，可直接粘贴给 Antigravity。';
      } catch {
        details.open = true;
        pre.focus();
        feedback.textContent = '请选中下方完整提示词复制，或下载文件。';
      }
    });
  } catch {
    pre.textContent = '提示词暂时无法读取，请刷新重试。';
    feedback.textContent = '复制暂不可用。';
  }
}

async function load() {
  retry.hidden = true;
  status.textContent = '正在读取讲稿记录…';
  try {
    const response = await fetch('./course-reviews.json');
    if (!response.ok) throw Error('manifest');
    const data = await response.json();
    container.replaceChildren();
    index.replaceChildren();
    const prompts = data.courses.map(loadRecord);
    index.hidden = !data.courses.length;
    status.textContent = '核对日期 ' + data.reviewedAt;
    if (location.hash) document.getElementById(location.hash.slice(1))?.focus();
    await Promise.all(prompts);
  } catch {
    status.textContent = '讲稿记录暂时无法读取。';
    retry.hidden = false;
  }
}

retry.addEventListener('click', load);
load();
