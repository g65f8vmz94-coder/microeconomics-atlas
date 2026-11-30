const IMAGE_TYPE = /^image\/(?:png|jpeg|gif|webp)$/i;
const IMAGE_NAME = /\.(?:png|jpe?g|gif|webp)$/i;

function mappedImage(name, images, materials, requireExactName) {
  if (!name || /[/\\:#?]/.test(name) || !IMAGE_NAME.test(name)) return null;
  if (!images || typeof images !== 'object' || Array.isArray(images) || !Object.hasOwn(images, name)) return null;
  if (!Array.isArray(materials)) return null;
  const target = materials.find(item => item?.id === images[name]);
  if (!target || !/^[a-f0-9]{64}$/.test(target.sha256) || typeof target.name !== 'string'
    || !IMAGE_NAME.test(target.name) || !IMAGE_TYPE.test(target.type || '')) return null;
  if (requireExactName && target.name !== name) return null;
  return '/files/' + target.sha256 + '/' + encodeURIComponent(target.name);
}

export function resolveMarkdownImage(source, images, materials) {
  if (typeof source !== 'string') return null;
  try {
    return mappedImage(decodeURIComponent(source), images, materials, false);
  } catch {
    return null;
  }
}

export function resolveWikiImage(source, images, materials) {
  if (typeof source !== 'string' || !source.startsWith('assets/')) return null;
  return mappedImage(source.slice('assets/'.length), images, materials, true);
}

// Run after Markdown sanitization so text in code samples and links keeps its original meaning.
export function renderWikiImages(root, images, materials) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.textContent.includes('![[') && !node.parentElement?.closest('pre,code,a')) nodes.push(node);
  }
  for (const node of nodes) {
    const text = node.textContent;
    const fragment = document.createDocumentFragment();
    let last = 0;
    for (const match of text.matchAll(/!\[\[([^\]\r\n]+)\]\]/g)) {
      const url = resolveWikiImage(match[1], images, materials);
      if (!url) continue;
      const name = match[1].slice('assets/'.length).replace(/\.[^.]+$/, '');
      const label = name.replace(/-p(\d+)$/i, '（第 $1 页）').replaceAll('-', ' ');
      const link = document.createElement('a');
      link.className = 'original-figure';
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', '查看' + label + '原图（新标签页）');
      const image = document.createElement('img');
      image.src = url;
      image.alt = label;
      image.loading = 'lazy';
      image.decoding = 'async';
      const caption = document.createElement('span');
      caption.textContent = label + ' · 查看原图';
      link.append(image, caption);
      fragment.append(text.slice(last, match.index), link);
      last = match.index + match[0].length;
    }
    if (last) {
      fragment.append(text.slice(last));
      node.replaceWith(fragment);
    }
  }
}
