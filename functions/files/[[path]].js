import catalog from '../../catalog.json' with { type: 'json' };

const release = 'https://github.com/g65f8vmz94-coder/microeconomics-atlas/releases/download/course-library-2026-11-30/';
const files = new Map(catalog.items.map(item => [item.sha256 + '/' + item.name, item]));
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Expose-Headers': 'Accept-Ranges, Content-Disposition, Content-Encoding, Content-Length, Content-Range, ETag, X-Content-SHA256',
};

function filenameHeader(name, download) {
  const ascii = name.replace(/[^\x20-\x7e]|["\\]/g, '_');
  const utf8 = encodeURIComponent(name).replace(/['()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
  return `${download ? 'attachment' : 'inline'}; filename="${ascii}"; filename*=UTF-8''${utf8}`;
}

function fileRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!match || size === 0 || (!match[1] && !match[2])) return null;
  const first = Number(match[1]);
  const last = Number(match[2]);
  if (!Number.isSafeInteger(first) || !Number.isSafeInteger(last)) return null;
  if (!match[1]) {
    return last === 0 ? null : { start: Math.max(0, size - last), end: size - 1 };
  }
  if (first >= size || (match[2] && last < first)) return null;
  return { start: first, end: match[2] ? Math.min(last, size - 1) : size - 1 };
}

function errorResponse(status, headers = {}) {
  return new Response(null, { status, headers: { ...cors, 'Cache-Control': 'no-store', ...headers } });
}

export async function onRequest({ request }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return errorResponse(405, { Allow: 'GET, HEAD' });
  }

  const url = new URL(request.url);
  const path = /^\/files\/([a-f0-9]{64})\/([^/]+)$/.exec(url.pathname);
  if (!path) return errorResponse(404);
  let name;
  try { name = decodeURIComponent(path[2]); } catch { return errorResponse(404); }
  const item = files.get(path[1] + '/' + name);
  if (!item) return errorResponse(404);

  const etag = '"' + item.sha256 + '"';
  const headers = new Headers({
    ...cors,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=31536000, immutable, no-transform',
    'Content-Disposition': filenameHeader(item.name, url.searchParams.get('download') === '1'),
    'Content-Type': item.type,
    ETag: etag,
    'X-Content-SHA256': item.sha256,
    'X-Content-Type-Options': 'nosniff',
  });
  const validators = (request.headers.get('If-None-Match') || '').split(',');
  if (validators.some(tag => tag.trim() === '*' || tag.trim().replace(/^W\//, '') === etag)) {
    return new Response(null, { status: 304, headers });
  }

  const rangeHeader = request.headers.get('Range');
  const ifRange = request.headers.get('If-Range');
  let range;
  if (rangeHeader !== null && (ifRange === null || ifRange === etag)) {
    range = fileRange(rangeHeader, item.size);
    if (!range) {
      headers.set('Content-Range', `bytes */${item.size}`);
      headers.set('Cache-Control', 'no-store');
      return new Response(null, { status: 416, headers });
    }
    headers.set('Content-Range', `bytes ${range.start}-${range.end}/${item.size}`);
  }
  const length = range ? range.end - range.start + 1 : item.size;
  const status = range ? 206 : 200;
  headers.set('Content-Length', String(length));
  if (request.method === 'HEAD') return new Response(null, { status, headers });

  const suffix = /\.[a-z0-9]+$/i.exec(item.name);
  if (!suffix || !/^[a-z0-9-]+$/.test(item.id)) return errorResponse(502);
  const upstreamHeaders = { 'Accept-Encoding': 'identity' };
  if (range) upstreamHeaders.Range = `bytes=${range.start}-${range.end}`;
  let upstream;
  try {
    upstream = await fetch(release + item.id + suffix[0].toLowerCase(), {
      headers: upstreamHeaders,
      redirect: 'follow',
      signal: request.signal,
    });
  } catch {
    return errorResponse(502);
  }
  const upstreamLength = upstream.headers.get('Content-Length');
  const encoding = upstream.headers.get('Content-Encoding');
  if (upstream.status !== status || !upstream.body ||
      (encoding && encoding.toLowerCase() !== 'identity') ||
      (upstreamLength !== null && Number(upstreamLength) !== length) ||
      (range && upstream.headers.get('Content-Range') !== headers.get('Content-Range'))) {
    if (upstream.body) await upstream.body.cancel();
    return errorResponse(502);
  }
  return new Response(upstream.body, { status, headers });
}
