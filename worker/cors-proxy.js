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
// Private/special hosts. All IPv6 literals are refused (the sites we read are reachable by name).
const PRIVATE_HOST = /^(localhost|.*\.localhost|.*\.local|.*\.internal|0\.|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.|198\.1[89]\.|22[4-9]\.|2[3-5]\d\.|\[)/i;
const MAX_HOPS = 5;
const badUrl = (u) => !/^https?:$/.test(u.protocol) || PRIVATE_HOST.test(u.hostname.replace(/\.$/, ""));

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
    if (badUrl(url)) return new Response("Forbidden url", { status: 403, headers: cors });

    // Follow redirects by hand so every hop is checked against the private-host list.
    let upstream;
    for (let hop = 0; ; hop++) {
      try {
        upstream = await fetch(url.toString(), {
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; Kuendigungshelfer/1.0; +https://shikanokotan.github.io/kuendigen/)",
            "Accept": "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5",
            "Accept-Language": "de-DE,de;q=0.9"
          },
          redirect: "manual",
          cf: { cacheTtl: 3600, cacheEverything: true }
        });
      } catch (e) {
        return new Response("Upstream error", { status: 502, headers: cors });
      }
      const loc = upstream.status >= 300 && upstream.status < 400 && upstream.headers.get("Location");
      if (!loc) break;
      if (hop >= MAX_HOPS) return new Response("Too many redirects", { status: 508, headers: cors });
      try { url = new URL(loc, url); } catch { return new Response("Bad redirect", { status: 502, headers: cors }); }
      if (badUrl(url)) return new Response("Forbidden redirect", { status: 403, headers: cors });
    }
    const type = upstream.headers.get("Content-Type") || "";
    if (!/text\/|html|xml/.test(type)) return new Response("Unsupported content type", { status: 415, headers: cors });

    const len = Number(upstream.headers.get("Content-Length") || 0);
    if (len > MAX_BYTES) return new Response("Too large", { status: 413, headers: cors });
    // Count bytes while streaming: chunked/compressed bodies have no reliable Content-Length.
    const chunks = []; let size = 0;
    const reader = upstream.body ? upstream.body.getReader() : null;
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) { await reader.cancel(); return new Response("Too large", { status: 413, headers: cors }); }
      chunks.push(value);
    }
    const buf = new Uint8Array(size); let off = 0;
    for (const c of chunks) { buf.set(c, off); off += c.byteLength; }
    return new Response(buf, {
      status: upstream.status,
      headers: { ...cors, "Content-Type": type, "Cache-Control": "public, max-age=3600" }
    });
  }
};
