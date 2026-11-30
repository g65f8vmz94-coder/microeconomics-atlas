import {readerURL, returnContext} from './material-navigation.mjs';

const libraryRoot = new URL('../', import.meta.url);
const oldCourseNames = new Map([
  ['microeconomics-atlas-mingze', 'microeconomics'],
  ['probability-atlas-mingze', 'probability'],
  ['manage-economics-mingze', 'managerial-economics'],
]);
const staticCourses = new Set(['microeconomics', 'probability']);

export function fileURL(item) {
  const mirror = libraryRoot.hostname.endsWith('.github.io');
  const service = mirror && document.querySelector('meta[name="public-file-service"]')?.content;
  return new URL(item.originalUrl, service || libraryRoot).href;
}

function courseLink(course, path, query, hash) {
  let page = path.replace(/^\/+|\/+$/g, '');
  if (page && staticCourses.has(course) && !/\.[^/]+$/.test(page)) page += '.html';
  return new URL('courses/' + course + '/' + page + query + hash, libraryRoot).href;
}

function materialReader(target, item, page) {
  const {filters, originId} = returnContext(new URLSearchParams(location.search), item);
  const url = new URL(readerURL(target.id, filters, originId), libraryRoot);
  if (page) url.searchParams.set('page', page);
  return url.href;
}

function attachment(path, item, materials) {
  const basename = decodeURIComponent(path.split('/').at(-1)).normalize('NFC');
  const candidates = materials.filter(other => other.course === item.course &&
    other.name.normalize('NFC') === basename);
  if (candidates.length === 1) return candidates[0];
  const related = candidates.filter(other => item.related?.includes(other.id));
  if (related.length === 1) return related[0];
  // The source note names this assignment before it was archived under its published filename.
  if (item.id === 'probability-69456b0028fe' && basename === '概统第一次作业.pdf') {
    return materials.find(other => item.related?.includes(other.id) && other.name === '概统第一次作业-原题.pdf');
  }
}

function libraryLink(url, path, item, materials) {
  const page = path.replace(/^\/+/, '');
  const course = page.match(/^courses\/([\w-]+)(\/.*)?$/);
  if (course) return courseLink(course[1], course[2] || '', url.search, url.hash);
  const file = page.match(/^files\/([a-f0-9]{64})\/(.+)$/);
  if (file) {
    const target = materials.find(other => other.sha256 === file[1] &&
      other.name.normalize('NFC') === decodeURIComponent(file[2]).normalize('NFC'));
    return target ? fileURL(target) + url.search + url.hash : null;
  }
  if (/^(reader|materials|course-status)(?:\.html)?$/.test(page)) {
    const route = page.endsWith('.html') ? page : page + '.html';
    return new URL(route + url.search + url.hash, libraryRoot).href;
  }
  if (!page || page === 'index.html') return new URL('./' + url.search + url.hash, libraryRoot).href;
  if (page === 'api/materials' || page === 'catalog.json') return new URL('catalog.json', libraryRoot).href;
  const target = attachment(page, item, materials);
  return target ? materialReader(target, item, (url.hash.match(/^#page=(\d+)$/) || [])[1]) : null;
}

// The original Markdown bytes are archived unchanged, including links written before the move.
// Map the archived course/site names to their published paths and retain third-party citations.
export function markdownLink(value, item, materials) {
  if (typeof value !== 'string' || !value.trim()) return null;
  const raw = value.trim();
  if (raw.startsWith('#/')) return courseLink(item.course, '', '', raw);
  if (raw.startsWith('#')) return raw;
  try {
    const url = new URL(raw, libraryRoot);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return null;
    const [siteName, account] = url.hostname.split('.');
    if (account === 'synb636') {
      if (siteName === 'course-library-mingze') return libraryLink(url, url.pathname, item, materials);
      const course = oldCourseNames.get(siteName);
      return course ? courseLink(course, url.pathname, url.search, url.hash) : null;
    }
    if (url.origin !== libraryRoot.origin) return url.href;
    const path = url.pathname.startsWith(libraryRoot.pathname)
      ? url.pathname.slice(libraryRoot.pathname.length) : url.pathname;
    return libraryLink(url, path, item, materials);
  } catch {
    return null;
  }
}

export function renderWikiLinks(article, item, materials) {
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    if (walker.currentNode.textContent.includes('[[') &&
        !walker.currentNode.parentElement?.closest('pre,code,a')) nodes.push(walker.currentNode);
  }
  for (const node of nodes) {
    const text = node.textContent, fragment = document.createDocumentFragment();
    let end = 0;
    for (const match of text.matchAll(/(?<!!)\[\[([^\]\n]+)\]\]/g)) {
      const [path, label = path] = match[1].split('|');
      let target;
      try { target = attachment(path, item, materials); } catch { continue; }
      fragment.append(text.slice(end, match.index));
      if (target) {
        const link = document.createElement('a');
        const page = target.type === 'application/pdf' && label.match(/第\s*(\d+)[\d\s、—–－-]*页/)?.[1];
        link.href = materialReader(target, item, page);
        link.textContent = label;
        fragment.append(link);
      } else {
        fragment.append(label);
      }
      end = match.index + match[0].length;
    }
    if (end) {
      fragment.append(text.slice(end));
      node.replaceWith(fragment);
    }
  }
}
