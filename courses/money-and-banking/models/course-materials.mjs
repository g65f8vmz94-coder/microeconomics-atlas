const library = 'https://course-library-mingze.synb636.chatgpt.site';
export const offlineReader = document.querySelector('meta[name="local-course-reader"]') !== null;
const inLibrary = /\/(?:courses|course-previews)\/money-and-banking(?:\/|$)/.test(location.pathname);
export const libraryHome = inLibrary ? '../../' : library + '/';
export const textbookId = 'money-and-banking-3562278d45cd';

export function readerUrl(material, page = 1) {
  const number = Math.max(1, Math.min(material.pages || 1, Number(page) || 1));
  if (offlineReader) return '/course-files/' + encodeURIComponent(material.id) + (material.pages ? '#page=' + number : '');
  if (material.localOnly) return null;
  return (inLibrary ? '../../' : library + '/') + 'reader.html?id=' + encodeURIComponent(material.id) + '&page=' + number;
}
