// Minimal read-only CORS proxy for the Kündigungshelfer address search.
// Deploy on Cloudflare Workers (free plan is enough):
//   cd worker && npx wrangler deploy
// The site uses it automatically (DEFAULT_PROXY in js/app.js); users can override it in ⚙️.
//
// Usage: GET https://<worker>/?url=https%3A%2F%2Fwww.example.de%2Fimpressum
// Only GET, only http(s), only HTML/text responses, max 2 MB,
// and only for pages served from ALLOWED_ORIGINS (browsers always send Origin on cross-origin fetch).
// If you fork the site, add your own GitHub Pages origin here.

const ALLOWED_ORIGINS = [
  "https://shikanokotan.github.io",
  "http://localhost:8765",
  "http://127.0.0.1:8765"
];
const MAX_BYTES = 2 * 1024 * 1024;
const PRIVATE_HOST = /^(localhost|0\.0\.0\.0|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?$|\[?f[cd][0-9a-f]{2}:)/i;

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    const allowed = ALLOWED_ORIGINS.includes(origin);
    const cors = {
      "Access-Control-Allow-Origin": allowed ? origin : ALLOWED_ORIGINS[0],
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: allowed ? 204 : 403, headers: cors });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: cors });
    if (!allowed) return new Response("Forbidden origin", { status: 403, headers: cors });

    const target = new URL(request.url).searchParams.get("url");
    let url;
    try { url = new URL(target); } catch { return new Response("Bad url", { status: 400, headers: cors }); }
    if (!/^https?:$/.test(url.protocol)) return new Response("Bad protocol", { status: 400, headers: cors });
    if (PRIVATE_HOST.test(url.hostname)) return new Response("Forbidden host", { status: 403, headers: cors });

    let upstream;
    try {
      upstream = await fetch(url.toString(), {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; Kuendigungshelfer/1.0; +https://shikanokotan.github.io/kuendigen/)",
          "Accept": "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5",
          "Accept-Language": "de-DE,de;q=0.9"
        },
        redirect: "follow",
        cf: { cacheTtl: 3600, cacheEverything: true }
      });
    } catch (e) {
      return new Response("Upstream error", { status: 502, headers: cors });
    }
    const type = upstream.headers.get("Content-Type") || "";
    if (!/text\/|html|xml/.test(type)) return new Response("Unsupported content type", { status: 415, headers: cors });

    const len = Number(upstream.headers.get("Content-Length") || 0);
    if (len > MAX_BYTES) return new Response("Too large", { status: 413, headers: cors });
    const buf = await upstream.arrayBuffer();
    if (buf.byteLength > MAX_BYTES) return new Response("Too large", { status: 413, headers: cors });
    return new Response(buf, {
      status: upstream.status,
      headers: { ...cors, "Content-Type": type, "Cache-Control": "public, max-age=3600" }
    });
  }
};
