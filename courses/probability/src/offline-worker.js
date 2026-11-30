// CACHE and URLS are generated from the corresponding site build.
const pageFiles = new Map();
for (const file of URLS.filter(name => name.endsWith('.html'))) {
  const page = new URL(file, self.registration.scope);
  pageFiles.set(page.pathname, page.href);
  pageFiles.set(page.pathname.slice(0, -'.html'.length), page.href);
  if (file === './index.html') pageFiles.set(new URL('./', page).pathname, page.href);
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(URLS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('probability-between-') && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

async function respond(event, url) {
  const request = event.request;
  const navigation = request.mode === 'navigate';
  const key = navigation && pageFiles.has(url.pathname) ? pageFiles.get(url.pathname) : request;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(key, copy)).catch(() => {}));
    }
    return response;
  } catch {
    const cache = await caches.open(CACHE);
    const file = await cache.match(key, {ignoreSearch:true}) || (navigation && await cache.match('./index.html'));
    if (!file) return Response.error();
    if (!navigation || !file.redirected) return file;

    // Hosting redirects .html to a short URL. A browser rejects a previously
    // redirected response when it serves a new, offline document navigation.
    const headers = new Headers(file.headers);
    headers.delete('content-encoding');
    headers.delete('content-length');
    return new Response(file.body, {status:file.status, statusText:file.statusText, headers});
  }
}

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method === 'GET' && url.origin === self.location.origin) {
    event.respondWith(respond(event, url));
  }
});
