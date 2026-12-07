// Minimal read-only CORS proxy for the Kündigungshelfer address search.
// Deploy on Cloudflare Workers (free plan is enough):
//   npx wrangler deploy worker/cors-proxy.js --name kuendigen-proxy --compatibility-date 2026-01-01
// Then paste the worker URL into the site's settings (⚙️).
//
// Usage: GET https://<worker>/?url=https%3A%2F%2Fwww.example.de%2Fimpressum
// Only GET, only http(s), only HTML/text responses, max 2 MB.
// Set ALLOWED_ORIGIN to your GitHub Pages origin to stop others from using your worker.

const ALLOWED_ORIGIN = "*"; // e.g. "https://<user>.github.io"
const MAX_BYTES = 2 * 1024 * 1024;

export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Max-Age": "86400"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: cors });

    const origin = request.headers.get("Origin");
    if (ALLOWED_ORIGIN !== "*" && origin && origin !== ALLOWED_ORIGIN) return new Response("Forbidden", { status: 403, headers: cors });

    const target = new URL(request.url).searchParams.get("url");
    let url;
    try { url = new URL(target); } catch { return new Response("Bad url", { status: 400, headers: cors }); }
    if (!/^https?:$/.test(url.protocol)) return new Response("Bad protocol", { status: 400, headers: cors });
    if (/^(localhost|127\.|10\.|192\.168\.|169\.254\.|\[?::1)/.test(url.hostname)) return new Response("Forbidden host", { status: 403, headers: cors });

    const upstream = await fetch(url.toString(), {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; Kuendigungshelfer/1.0)",
        "Accept": "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5",
        "Accept-Language": "de-DE,de;q=0.9"
      },
      redirect: "follow",
      cf: { cacheTtl: 3600, cacheEverything: true }
    });
    const type = upstream.headers.get("Content-Type") || "";
    if (!/text\/|html|xml/.test(type)) return new Response("Unsupported content type", { status: 415, headers: cors });

    const buf = await upstream.arrayBuffer();
    if (buf.byteLength > MAX_BYTES) return new Response("Too large", { status: 413, headers: cors });
    return new Response(buf, {
      status: upstream.status,
      headers: { ...cors, "Content-Type": type, "Cache-Control": "public, max-age=3600" }
    });
  }
};
