(() => {
  const tried = new WeakSet();
  function retry(image) {
    if (!(image instanceof HTMLImageElement) || tried.has(image) || image.naturalWidth) return;
    const src = image.getAttribute('src') || '';
    if (!/^(?:\.\/)?assets\/[^/]+\.(?:webp|png|jpe?g)$/i.test(src)) return;
    tried.add(image);
    image.src = new URL(src, '@@LIBRARY@@/').href;
  }
  document.addEventListener('error', event => retry(event.target), true);
  document.addEventListener('DOMContentLoaded', () => {
    for (const image of document.images) if (image.complete) retry(image);
  }, {once: true});
})();
