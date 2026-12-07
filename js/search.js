// Finding cancellation addresses:
//  1. built-in database (instant, offline)
//  2. Wikidata (no key, CORS-enabled): official website of the company
//  3. optional CORS proxy (your own Cloudflare Worker): web search + scrape Impressum/Kontakt/Kündigung pages
//  4. always: prepared search links
// No API key is needed for any of this.
import { PROVIDERS } from "./data.js?v=202612071143";
import { PROVIDERS_DACH } from "./countries.js?v=202612071143";

const ALL = [...PROVIDERS.map((p) => ({ ...p, country: p.country || "de" })), ...PROVIDERS_DACH];
export const providerById = (id) => ALL.find((p) => p.id === id);

const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9&+]/g, "");

export function searchLocal(q, catId, country = "de") {
  const n = norm(q);
  const pool = ALL.filter((p) => p.country === country);
  if (!n) return pool.filter((p) => !catId || p.cats.includes(catId));
  return pool
    .map((p) => {
      const names = [p.name, ...(p.aliases || [])].map(norm);
      let score = 0;
      names.forEach((x) => { if (x === n) score = Math.max(score, 3); else if (x.startsWith(n)) score = Math.max(score, 2); else if (x.includes(n) || n.includes(x)) score = Math.max(score, 1); });
      if (catId && p.cats.includes(catId)) score += 0.5;
      return { p, score };
    })
    .filter((x) => x.score >= 1)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p);
}

export function searchLinks(name, country = "de") {
  const where = { de: "", at: " Österreich", ch: " Schweiz" }[country] || "";
  const q = (s) => encodeURIComponent(s);
  return [
    { label: "Google: Kündigungsadresse", url: `https://www.google.com/search?q=${q(`"${name}" Kündigung Adresse${where}`)}` },
    { label: "Google: Kündigung E-Mail / Fax", url: `https://www.google.com/search?q=${q(`"${name}" kündigen E-Mail Fax${where}`)}` },
    { label: "Google: Impressum", url: `https://www.google.com/search?q=${q(`"${name}" Impressum${where}`)}` },
    { label: "DuckDuckGo: Kündigungsbutton", url: `https://duckduckgo.com/?q=${q(`${name} "Verträge hier kündigen"`)}` }
  ];
}

// ---------- Wikidata ----------
export async function wikidataLookup(name) {
  const base = "https://www.wikidata.org/w/api.php";
  const s = await fetch(`${base}?action=wbsearchentities&search=${encodeURIComponent(name)}&language=de&uselang=de&type=item&limit=5&format=json&origin=*`).then((r) => r.json());
  const ids = (s.search || []).map((x) => x.id);
  if (!ids.length) return [];
  const e = await fetch(`${base}?action=wbgetentities&ids=${ids.join("|")}&props=claims|labels|descriptions&languages=de|en&format=json&origin=*`).then((r) => r.json());
  return ids.map((id) => {
    const ent = e.entities[id];
    const site = ent?.claims?.P856?.[0]?.mainsnak?.datavalue?.value;
    return {
      id,
      label: ent?.labels?.de?.value || ent?.labels?.en?.value || id,
      description: ent?.descriptions?.de?.value || ent?.descriptions?.en?.value || "",
      website: site || null
    };
  }).filter((x) => x.website);
}

// ---------- CORS proxy (Cloudflare Worker, see /worker) ----------
async function viaProxy(proxy, url) {
  const r = await fetch(`${proxy.replace(/\/$/, "")}/?url=${encodeURIComponent(url)}`);
  if (!r.ok) throw new Error(`Proxy ${r.status}`);
  return r.text();
}

export async function proxyWebSearch(proxy, query) {
  const html = await viaProxy(proxy, `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`);
  const doc = new DOMParser().parseFromString(html, "text/html");
  return [...doc.querySelectorAll("a.result__a")].slice(0, 8).map((a) => {
    let href = a.getAttribute("href") || "";
    const m = href.match(/uddg=([^&]+)/);
    if (m) href = decodeURIComponent(m[1]);
    return { title: a.textContent.trim(), url: href };
  }).filter((x) => /^https?:/.test(x.url));
}

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const FAX_RE = /(?:telefax|fax)\s*[:.]?\s*(\+?[0-9][0-9 ()\/-]{6,22}[0-9])/gi;
const ADDR_RE = /([A-ZÄÖÜ][A-Za-zÄÖÜäöüß.\- ]{2,40}(?:straße|strasse|str\.|weg|platz|allee|ring|gasse|damm|ufer|chaussee|park|hof|markt)\s*\d+\s?[a-z]?(?:\s?[-–]\s?\d+)?)\s*[,\n·|]?\s*(?:D-|A-|CH-)?(\d{4,5})\s+([A-ZÄÖÜ][A-Za-zÄÖÜäöüß.\- ]{1,40})/g;
const POBOX_RE = /(Postfach\s+[0-9 ]{3,12})\s*[,\n·|]?\s*(?:D-|A-|CH-)?(\d{4,5})\s+([A-ZÄÖÜ][A-Za-zÄÖÜäöüß.\- ]{1,40})/g;

export function extractContacts(html, pageUrl) {
  // Detached documents have no innerText layout, so keep line structure explicitly.
  html = html.replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr|\/td|\/th|\/address|\/section|\/header|\/footer|\/dd|\/dt)\b[^>]*>/gi, "$&\n");
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script,style,noscript,svg").forEach((n) => n.remove());
  const text = (doc.body?.innerText || doc.body?.textContent || "").replace(/ /g, " ").replace(/[ \t]+/g, " ");
  const emails = new Set();
  (text.match(EMAIL_RE) || []).forEach((e) => { if (!/\.(png|jpe?g|gif|svg|webp)$/i.test(e) && !/example|sentry|wixpress/i.test(e)) emails.add(e.toLowerCase()); });
  doc.querySelectorAll('a[href^="mailto:"]').forEach((a) => emails.add(a.getAttribute("href").slice(7).split("?")[0].toLowerCase()));
  const faxes = new Set(); let m;
  while ((m = FAX_RE.exec(text))) faxes.add(m[1].trim());
  const addrs = new Set();
  while ((m = ADDR_RE.exec(text))) addrs.add(`${m[1].trim()}, ${m[2]} ${m[3].trim().split(/\s{2,}|\n/)[0]}`);
  while ((m = POBOX_RE.exec(text))) addrs.add(`${m[1].trim()}, ${m[2]} ${m[3].trim().split(/\s{2,}|\n/)[0]}`);
  const cancelLinks = new Set();
  doc.querySelectorAll("a[href]").forEach((a) => {
    const t = (a.textContent + " " + a.getAttribute("href")).toLowerCase();
    if (/k(ü|ue|u)ndig/.test(t)) {
      try { cancelLinks.add(new URL(a.getAttribute("href"), pageUrl).href); } catch (e) { /* ignore */ }
    }
  });
  return { emails: [...emails].slice(0, 10), faxes: [...faxes].slice(0, 5), addresses: [...addrs].slice(0, 8), cancelLinks: [...cancelLinks].slice(0, 8) };
}

export async function proxyScrape(proxy, website, onProgress) {
  const origin = new URL(website).origin;
  const paths = ["/impressum", "/kuendigung", "/kuendigen", "/vertrag-kuendigen", "/kontakt", "/", "/agb"];
  const agg = { emails: new Set(), faxes: new Set(), addresses: new Set(), cancelLinks: new Set(), pages: [] };
  for (const path of paths) {
    const url = origin + path;
    onProgress && onProgress(url);
    try {
      const html = await viaProxy(proxy, url);
      const c = extractContacts(html, url);
      if (c.emails.length || c.addresses.length || c.faxes.length || c.cancelLinks.length) agg.pages.push(url);
      c.emails.forEach((x) => agg.emails.add(x)); c.faxes.forEach((x) => agg.faxes.add(x));
      c.addresses.forEach((x) => agg.addresses.add(x)); c.cancelLinks.forEach((x) => agg.cancelLinks.add(x));
    } catch (e) { /* page missing – continue */ }
  }
  return { emails: [...agg.emails], faxes: [...agg.faxes], addresses: [...agg.addresses], cancelLinks: [...agg.cancelLinks], pages: agg.pages };
}
