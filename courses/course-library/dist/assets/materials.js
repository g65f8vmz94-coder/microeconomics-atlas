import {materialsURL, readerURL} from './material-navigation.mjs';

const subjects = {
  'microeconomics':'中级微观经济学', 'probability':'概率论与数理统计', 'managerial-economics':'管理经济学',
  'political-economy':'政治经济学', 'money-and-banking':'货币金融学', 'marxist-principles':'马克思主义原理'
};
const notes = {
  'managerial-economics':'目前已核实教师课件与题库。指定教材完整原件和可确认的本校期末原卷仍待补齐。',
  'political-economy':'按指定第二版教材归档。教师考核通知与期末读书材料按原件标注。未核实往年卷面原卷。',
  'marxist-principles':'真题条目保留资料标注的学校、年份与整理身份，可用于练习对照。'
};
const courses = Object.keys(subjects);
const kinds = ['教材','课件','真题','作业','详解','题库'];
const form = document.getElementById('filters');
const list = document.getElementById('list');
const summary = document.getElementById('summary');
const error = document.getElementById('error');
let materials = [];
let byId = new Map();
let pending = 0;
let loaded = false;
for (const [id, name] of Object.entries(subjects)) form.elements.course.add(new Option(name, id));

function size(n) {
  if (n >= 1024**3) return (n / 1024**3).toFixed(2) + ' GB';
  if (n >= 1024**2) return (n / 1024**2).toFixed(1) + ' MB';
  return Math.ceil(n / 1024) + ' KB';
}
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function link(text, href, className) {
  const node = element('a', text, className);
  node.href = href;
  return node;
}

function fromURL() {
  const params = new URLSearchParams(location.search);
  for (const key of ['course','kind','q']) form.elements[key].value = params.get(key) || '';
}

function cardFor(item, filters) {
  const card = element('article', '', 'resource');
  card.id = 'material-' + item.id;
  card.tabIndex = -1;
  const title = element('h2', item.title);
  title.id = 'name-' + item.id;
  card.setAttribute('aria-labelledby', title.id);
  const body = element('div');
  const type = item.name.split('.').pop().toUpperCase();
  body.append(element('p', [subjects[item.course], item.kind, type, size(item.size)].join(' · '), 'meta'), title);
  if (item.note) body.append(element('p', item.note));

  const actions = element('nav', '', 'resource-actions');
  actions.setAttribute('aria-label', item.title + '资料操作');
  if (/\.(pdf|md|txt|png|jpe?g)$/i.test(item.name)) {
    actions.append(link('在线阅览', readerURL(item.id, filters, item.id), 'primary'));
  }
  const file = '/files/' + item.sha256 + '/' + encodeURIComponent(item.name);
  const download = link('下载原件', file + '?download=1');
  download.download = item.name;
  actions.append(download);
  card.append(body, actions);

  const related = element('nav', '', 'related');
  related.setAttribute('aria-label', item.title + '相关资料');
  for (const id of item.related || []) {
    const other = byId.get(id);
    if (other) related.append(link('对应资料 · ' + other.title, readerURL(id, filters, item.id)));
  }
  if (item.lessonUrl && (/^https:\/\//.test(item.lessonUrl) || /^\/courses\//.test(item.lessonUrl))) {
    related.append(link('对应课程讲解', item.lessonUrl));
  }
  if (related.children.length) card.append(related);
  return card;
}

function render() {
  const filters = new FormData(form);
  const course = filters.get('course'), kind = filters.get('kind'), q = filters.get('q').trim().toLowerCase();
  form.querySelector('[type="reset"]').disabled = !course && !kind && !filters.get('q');
  document.getElementById('back-to-courses').href = course ? '/#course-' + course : '/#courses';
  if (!loaded) return;
  const found = materials.filter(item => (!course || item.course === course) && (!kind || item.kind === kind)
    && (!q || [item.title, item.note, item.name, subjects[item.course]].join(' ').toLowerCase().includes(q)));
  summary.textContent = materials.length ? '共 ' + found.length + ' 份' +
    (found.length !== materials.length ? '，云端已保存 ' + materials.length + ' 份' : '') +
    (pending ? '，另有 ' + pending + ' 份正在上传' : '') : '资料正在入库，完成后会显示在这里。';
  document.getElementById('empty').hidden = found.length > 0 || materials.length === 0;
  const note = document.getElementById('course-note');
  note.textContent = notes[course] || '';
  note.hidden = !note.textContent;
  list.replaceChildren(...found.map(item => cardFor(item, filters)));
}

function focusLinkedItem() {
  if (!location.hash.startsWith('#material-')) return;
  try {
    const card = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (card?.classList.contains('resource')) {
      card.focus({preventScroll:true});
      card.scrollIntoView({block:'start'});
    }
  } catch { /* An invalid fragment still opens the filtered list. */ }
}

async function load() {
  error.hidden = true;
  summary.textContent = '正在读取云端资料目录…';
  try {
    const response = await fetch('/api/materials');
    if (!response.ok) throw Error('catalog');
    const data = await response.json();
    pending = Math.max(0, Number(data.pendingVisible) || 0);
    materials = data.items.filter(item => !item.hidden).sort((a,b) =>
      courses.indexOf(a.course) - courses.indexOf(b.course) || kinds.indexOf(a.kind) - kinds.indexOf(b.kind)
      || a.title.localeCompare(b.title, 'zh-CN', {numeric:true}));
    byId = new Map(materials.map(item => [item.id, item]));
    loaded = true;
    render();
    focusLinkedItem();
  } catch {
    summary.textContent = '';
    error.hidden = false;
  }
}
function applyFilters() {
  history.replaceState(history.state, '', materialsURL(new FormData(form)));
  render();
}
let timer;
form.addEventListener('submit', event => {
  event.preventDefault();
  clearTimeout(timer);
  applyFilters();
});
form.addEventListener('input', event => {
  clearTimeout(timer);
  if (event.target.type === 'search') timer = setTimeout(applyFilters, 100);
  else applyFilters();
});
form.addEventListener('reset', () => {
  clearTimeout(timer);
  setTimeout(applyFilters, 0);
});
addEventListener('popstate', () => {
  clearTimeout(timer);
  fromURL();
  render();
  focusLinkedItem();
});
document.getElementById('retry').addEventListener('click', load);
fromURL();
render();
load();
