/**
 * Cloudflare Pages Function: /vendor/:filename
 * Same-origin edge cache proxy for Lancito's 5 core static dependencies.
 * - If physical files exist in /vendor/, Cloudflare Pages serves them statically without invoking this function.
 * - Otherwise, this function fetches from jsDelivr/unpkg on Cloudflare's global edge, caches at the edge,
 *   and serves them under your own domain so visitors in mainland China never hit blocked third-party CDNs!
 */

const VENDOR_MANIFEST = {
  'topojson-client.min.js': {
    contentType: 'application/javascript; charset=utf-8',
    mirrors: [
      'https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js',
      'https://unpkg.com/topojson-client@3.1.0/dist/topojson-client.min.js'
    ]
  },
  'globe.gl.min.js': {
    contentType: 'application/javascript; charset=utf-8',
    mirrors: [
      'https://cdn.jsdelivr.net/npm/globe.gl@2.32.1/dist/globe.gl.min.js',
      'https://unpkg.com/globe.gl@2.32.1/dist/globe.gl.min.js'
    ]
  },
  'marked.min.js': {
    contentType: 'application/javascript; charset=utf-8',
    mirrors: [
      'https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js',
      'https://unpkg.com/marked@12.0.2/marked.min.js'
    ]
  },
  'exifr.lite.umd.js': {
    contentType: 'application/javascript; charset=utf-8',
    mirrors: [
      'https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/lite.umd.js',
      'https://unpkg.com/exifr@7.1.3/dist/lite.umd.js'
    ]
  },
  'countries-110m.json': {
    contentType: 'application/json; charset=utf-8',
    mirrors: [
      'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',
      'https://unpkg.com/world-atlas@2/countries-110m.json'
    ]
  }
};

export async function onRequestGet(context) {
  const { params, request } = context;
  const rawPath = Array.isArray(params.path) ? params.path.join('/') : String(params.path || '');
  const entry = VENDOR_MANIFEST[rawPath];

  if (!entry) {
    return new Response('Vendor asset not allowed', { status: 404 });
  }

  const cache = typeof caches !== 'undefined' && caches.default ? caches.default : null;
  const cacheKey = new Request(request.url, { method: 'GET' });
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  for (const upstream of entry.mirrors) {
    try {
      const res = await fetch(upstream, {
        cf: { cacheTtl: 86400 * 30, cacheEverything: true }
      });
      if (!res.ok) continue;
      const body = await res.arrayBuffer();
      const response = new Response(body, {
        status: 200,
        headers: {
          'Content-Type': entry.contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
          'X-Lancito-Vendor-Source': 'cloudflare-edge-cache'
        }
      });
      if (cache) {
        context.waitUntil(cache.put(cacheKey, response.clone()));
      }
      return response;
    } catch (_) {
      // Try next upstream mirror
    }
  }

  return new Response('Failed to fetch upstream vendor asset', { status: 502 });
}
