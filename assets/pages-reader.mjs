import {materialsURL, returnContext} from './material-navigation.mjs';

const library = 'https://course-library-mingze.synb636.chatgpt.site';
const params = new URLSearchParams(location.search);
const frame = document.getElementById('reader-frame');
const status = document.getElementById('reader-status');
const back = document.getElementById('back');
const standalone = document.getElementById('standalone');
const original = document.getElementById('original');

async function openMaterial() {
  if (params.has('from')) back.href = materialsURL(params, params.get('from'));
  if (!params.get('id')) {
    status.textContent = '请返回资料库选择要打开的资料。';
    return;
  }

  // The file service streams large PDFs and serves Markdown, math and figures on its own origin.
  // A full-page link remains available on browsers that restrict embedded websites.
  const reader = new URL('reader.html', library + '/');
  for (const key of ['id', 'page', 'from', 'course', 'kind', 'q']) {
    const value = params.get(key);
    if (value) reader.searchParams.set(key, value);
  }
  standalone.href = reader.href;
  standalone.hidden = false;

  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw Error('catalog');
    const {items} = await response.json();
    const requested = items.find(item => item.id === params.get('id'));
    const current = requested?.supersededBy ? items.find(item => item.id === requested.supersededBy) : requested;
    if (!current) {
      status.textContent = '未找到这份资料。请返回资料库重新选择。';
      return;
    }
    if (requested !== current && params.get('from') === requested.id) params.set('from', current.id);
    const {filters, originId} = returnContext(params, current);
    back.href = materialsURL(filters, originId);
    document.title = current.title + ' · 课程书房';
    document.getElementById('title').textContent = current.title;
    frame.title = current.title + ' · 正文与阅读控件';
    const file = new URL('files/' + current.sha256 + '/' + encodeURIComponent(current.name), library + '/');
    file.searchParams.set('download', '1');
    original.href = file.href;
    original.download = current.name;
    original.hidden = false;
  } catch {
    // Opening a bookmarked reader still works if the local index could not be loaded.
  }

  // Direct the embedded view to the document heading; the outer navigation remains visible.
  reader.hash = 'main';
  frame.src = reader.href;
  frame.hidden = false;
  status.hidden = true;
}

openMaterial();
