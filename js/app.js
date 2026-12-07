import { REASONS } from "./data.js?v=202612071501";
import { COUNTRIES, catsFor } from "./countries.js?v=202612071501";
import { t, L, getLang, setLang, store } from "./i18n.js?v=202612071501";
import { EN_RULES } from "./en.js?v=202612071501";
import { computeDeadline, verdict, parseDate, toISO, fmtDE, today, daysBetween, addDays } from "./rules.js?v=202612071501";
import { buildLetter } from "./letter.js?v=202612071501";
import { makePdf, makePlainPdf } from "./pdf.js?v=202612071501";
import { searchLocal, searchLinks, wikidataLookup, proxyScrape, proxyWebSearch, providerById } from "./search.js?v=202612071501";

const $ = (id) => document.getElementById(id);
const safeUrl = (u) => (/^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : "");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const urlCountry = new URLSearchParams(location.search).get("country");
const navLang = (navigator.language || "").toLowerCase();
let initialCountry = COUNTRIES[urlCountry] ? urlCountry : store.get("kh_country") || (navLang.endsWith("-at") ? "at" : navLang.endsWith("-ch") ? "ch" : "de");
if (!COUNTRIES[initialCountry]) initialCountry = "de";

const state = {
  country: initialCountry,
  cat: null,
  provider: null,
  edited: false,
  letter: null,
  deadline: null,
  values: {}
};

const PERSONAL = ["name", "street", "zip", "city", "email"];
const RECIPIENT = ["recName", "recStreet", "recZip", "recCity", "recEmail", "recFax", "recUrl"];
const DEFAULT_OPTS = { confirm: true, noads: true, sepa: true, gdpr: false };

// ---------- i18n ----------
function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $("providerSearch").placeholder = t("searchPh");
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === getLang()));
  document.querySelectorAll("[data-country]").forEach((b) => {
    b.classList.toggle("on", b.dataset.country === state.country);
    b.title = L(COUNTRIES[b.dataset.country].name);
    b.querySelector(".cname").textContent = L(COUNTRIES[b.dataset.country].name);
  });
  $("germanLetter").textContent = t("germanLetter");
  $("germanLetter").hidden = !t("germanLetter");
}

// ---------- Step 1: categories ----------
function renderCats() {
  $("catGrid").innerHTML = catsFor(state.country).map((c) => `
    <button type="button" class="cat ${c.id === state.cat.id ? "on" : ""}" data-cat="${c.id}">
      <span class="ic">${c.icon}</span><span>${esc(L(c.name))}</span>${c.form === "schrift" ? '<span class="lock" title="Schriftform">✍️</span>' : ""}
    </button>`).join("");
  const tip = $("catTips");
  tip.hidden = false;
  tip.textContent = "💡 " + L(state.cat.tips);
}

function selectCat(id) {
  const cats = catsFor(state.country);
  state.cat = cats.find((c) => c.id === id) || cats[0];
  id = state.cat.id;
  setParam("cat", id);
  if (state.provider && !state.provider.cats.includes(id)) clearProvider();
  renderCats();
  renderContractFields();
  renderReason();
  renderOptions();
  initCalc();
  renderSuggestions();
  if (["miete", "arbeit"].includes(id)) { $("providerSearch").value = ""; }
  update();
}

// ---------- Step 2: provider ----------
function renderSuggestions() {
  const q = $("providerSearch").value.trim();
  const list = searchLocal(q, state.cat.id, state.country).filter((p) => q || p.cats.includes(state.cat.id)).slice(0, 12);
  const box = $("suggestions");
  if (q && !list.length) { box.innerHTML = `<span class="muted small">${esc(t("noLocal"))}</span>`; return; }
  box.innerHTML = list.map((p) => `<button type="button" class="chip ${state.provider?.id === p.id ? "on" : ""}" data-pid="${p.id}">${esc(p.name)}</button>`).join("");
}

function clearProvider() {
  state.provider = null;
  $("providerInfo").innerHTML = "";
  $("providerSearch").value = "";
  RECIPIENT.forEach((k) => setVal(k, ""));
}

function selectProvider(p) {
  state.provider = p;
  if (!p.cats.includes(state.cat.id)) { selectCat(p.cats[0]); }
  $("providerSearch").value = p.name;
  const post = p.postal || {};
  setVal("recName", post.recipient || p.name);
  setVal("recStreet", post.street || "");
  setVal("recZip", post.zip || "");
  setVal("recCity", post.city || "");
  setVal("recEmail", p.email || "");
  setVal("recFax", p.fax || "");
  setVal("recUrl", p.cancelUrl || p.contactForm || "");
  renderProviderInfo();
  renderSuggestions();
  update();
}

function renderProviderInfo() {
  const p = state.provider;
  if (!p) { $("providerInfo").innerHTML = ""; return; }
  const addr = p.postal ? [p.postal.recipient, p.postal.street, `${p.postal.zip} ${p.postal.city}`].filter(Boolean).join("\n") : "—";
  const rows = [];
  if (!p.onlineOnly) rows.push(["📮", addr]);
  if (p.email) rows.push(["✉️", `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`]);
  if (p.fax) rows.push(["📠", esc(p.fax)]);
  if (p.cancelUrl) rows.push(["🔗", `<a href="${esc(p.cancelUrl)}" target="_blank" rel="noopener">${esc(p.cancelUrl)}</a>`]);
  if (p.contactForm) rows.push(["📝", `<a href="${esc(p.contactForm)}" target="_blank" rel="noopener">${esc(p.contactForm)}</a>`]);
  $("providerInfo").innerHTML = `
    <div class="pinfo">
      <div class="head"><strong>${esc(p.name)}</strong>
        <span><span class="badge ${p.conf}">${esc(t("conf_" + p.conf))}</span> <span class="muted small">${esc(t("verified"))} ${esc(p.verified)}</span></span></div>
      <dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${k === "📮" ? esc(v) : v}</dd>`).join("")}</dl>
      <div class="small">${esc(L(p.note))}</div>
      ${p.sources?.length ? `<div class="small muted">${esc(t("sources"))}: ${p.sources.map((s, i) => `<a href="${esc(s)}" target="_blank" rel="noopener">[${i + 1}]</a>`).join(" ")}</div>` : ""}
    </div>`;
}

// ---------- Online search ----------
// Built-in proxy (worker/ in this repo). Only answers requests from the GitHub Pages site and localhost.
const DEFAULT_PROXY = "https://kuendigen-proxy.suraimu.workers.dev";

function settings() {
  return { proxy: store.get("kh_proxy") || DEFAULT_PROXY };
}

async function onlineSearch() {
  if ($("onlineSearch").disabled) return; // a search is already running
  const name = $("providerSearch").value.trim() || state.provider?.name;
  if (!name) { $("providerSearch").focus(); return; }
  const s = settings();
  const box = $("onlineResults");
  box.hidden = false;
  box.innerHTML = `
    <h4>🌍 ${esc(t("m_wikidata"))}</h4><div id="orWiki"><span class="spinner"></span>${esc(t("searching"))}</div>
    <h4>🕸️ ${esc(t("m_proxy"))}</h4><div id="orProxy" class="small">${s.proxy ? `<span class="spinner"></span>${esc(t("searching"))}` : esc(t("noProxy"))}</div>
    <h4>🔗 ${esc(t("m_links"))}</h4><div class="suggestions">${searchLinks(name, state.country).map((l) => `<a class="chip" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>`;
  const btn = $("onlineSearch"); btn.disabled = true;

  const wikiP = wikidataLookup(name).then((res) => {
    $("orWiki").innerHTML = res.length
      ? `<ul>${res.slice(0, 4).map((r) => `<li><a href="${esc(r.website)}" target="_blank" rel="noopener">${esc(r.label)}</a> <span class="muted">${esc(r.description)}</span> – <a href="${esc(new URL(r.website).origin)}/impressum" target="_blank" rel="noopener">Impressum</a></li>`).join("")}</ul>`
      : `<span class="muted">${esc(t("nothing"))}</span>`;
    return res;
  }).catch((e) => { $("orWiki").textContent = "⚠️ " + e.message; return []; });

  const proxyP = s.proxy ? (async () => {
    const wiki = await wikiP;
    let site = wiki[0]?.website;
    if (!site) {
      const res = await proxyWebSearch(s.proxy, `${name} Impressum`);
      const candidates = res.filter((r) => !/volders|aboalarm|giga|anwalt|smartk|mein-deal|wikipedia|facebook|xpendy|check24|verivox|kuendigen\.|kündigen\.|vertrag/i.test(r.url));
      // Prefer the result whose main domain (e.g. "urbansportsclub" in urbansportsclub.com) matches the company name.
      const n = name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const joined = n.replace(/[^a-z0-9]/g, "");
      const words = n.split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !/^(gmbh|ag|se|kg|und|der|die|das|club)$/.test(w));
      const score = (u) => {
        const host = new URL(u).hostname.replace(/^www\./, "").split(".");
        const main = (host.length >= 2 ? host[host.length - 2] : host[0]).replace(/-/g, "");
        if (main === joined) return 3;
        if (main.includes(joined) || joined.includes(main) && main.length >= 4) return 2;
        return words.some((w) => main.includes(w)) ? 1 : 0;
      };
      const best = candidates.map((r) => ({ r, s: score(r.url) })).sort((a, b) => b.s - a.s)[0];
      site = best?.s > 0 ? best.r.url : candidates[0]?.url;
    }
    if (!site) throw new Error(t("nothing"));
    const progress = (u) => { $("orProxy").innerHTML = `<span class="spinner"></span>${esc(u)}`; };
    let out = await proxyScrape(s.proxy, site, progress);
    const empty = (o) => !o.addresses.length && !o.emails.length && !o.faxes.length && !o.cancelLinks.length;
    const parts = new URL(site).hostname.split(".");
    if (empty(out) && parts.length > 2 && parts[0] !== "www") {
      // e.g. shop.example.com → try www.example.com
      site = `https://www.${parts.slice(-2).join(".")}/`;
      out = await proxyScrape(s.proxy, site, progress);
    }
    renderProxyResult(out, site);
  })().catch((e) => { $("orProxy").textContent = "⚠️ " + e.message; }) : Promise.resolve();

  await Promise.allSettled([wikiP, proxyP]);
  btn.disabled = false;
}

function renderProxyResult(out, site) {
  const chips = (arr, kind) => arr.map((x) => `<button type="button" class="chip fill" data-fill="${kind}" data-val="${esc(x)}">${esc(x)}</button>`).join(" ");
  const html = [];
  html.push(`<div class="muted">${esc(t("found"))} @ <a href="${esc(site)}" target="_blank" rel="noopener">${esc(new URL(site).host)}</a> (${out.pages.length})</div>`);
  if (out.addresses.length) html.push(`<div>📮 ${chips(out.addresses, "addr")}</div>`);
  if (out.emails.length) html.push(`<div>✉️ ${chips(out.emails, "email")}</div>`);
  if (out.faxes.length) html.push(`<div>📠 ${chips(out.faxes, "fax")}</div>`);
  if (out.cancelLinks.length) html.push(`<div>🔗 ${out.cancelLinks.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//, ""))}</a> <button type="button" class="chip fill" data-fill="url" data-val="${esc(u)}">＋</button>`).join("<br>")}</div>`);
  if (out.addresses.length + out.emails.length + out.faxes.length + out.cancelLinks.length === 0) html.push(`<span class="muted">${esc(t("nothing"))}</span>`);
  $("orProxy").innerHTML = html.join("");
}

function fillFromChip(kind, val) {
  if (kind === "addr") {
    const m = val.match(/^(.*),\s*(?:[A-Z]{1,2}-)?(\d{4,5})\s+(.+)$/);
    if (m) { setVal("recStreet", m[1]); setVal("recZip", m[2]); setVal("recCity", m[3]); }
    if (!$("recName").value) setVal("recName", $("providerSearch").value);
  } else if (kind === "email") setVal("recEmail", val);
  else if (kind === "fax") setVal("recFax", val);
  else if (kind === "url") setVal("recUrl", val);
  toast("✓");
  update();
}

// ---------- Step 3: fields ----------
function field(id, labelKey, type = "text", full = false) {
  const val = state.values[id] ?? "";
  if (type === "textarea") return `<label class="${full ? "full" : ""}"><span>${esc(t(labelKey))}</span><textarea id="f_${id}" data-v="${id}" rows="2">${esc(val)}</textarea></label>`;
  return `<label class="${full ? "full" : ""}"><span>${esc(t(labelKey))}</span><input id="f_${id}" data-v="${id}" type="${type}" value="${esc(val)}"></label>`;
}

function renderContractFields() {
  const c = state.cat;
  const html = c.fields.map((f) => {
    if (f === "coTenants") return field(f, "coTenants", "textarea", true);
    if (f === "rentalAddress" || f === "supplyAddress") return field(f, f, "text", true);
    return field(f, f);
  });
  if (!["miete", "arbeit", "rundfunk"].includes(c.id)) html.push(field("subjectOverride", "subjectOverride", "text", true));
  $("contractFields").innerHTML = html.join("");
  // type options availability
  const seg = $("typeSeg");
  const special = ["miete", "arbeit", "rundfunk", "krankenkasse", "verein", "bank"].includes(c.id);
  const noWiderruf = special || state.country === "ch"; // CH has no general 14-day withdrawal right
  const noLetterCat = c.form === "noletter" || c.form === "ch_utility";
  seg.style.display = c.id === "rundfunk" || noLetterCat ? "none" : "";
  seg.querySelector('[value="widerruf"]').parentElement.style.display = noWiderruf ? "none" : "";
  seg.querySelector('[value="widerruf"]').parentElement.querySelector("span").textContent = t(state.country === "at" ? "t_wd_at" : "t_wd");
  const chKvg = state.country === "ch" && c.id === "krankenkasse"; // KVG: only the ordinary switch exists
  seg.querySelector('[value="ausserordentlich"]').parentElement.style.display = ["miete", "arbeit", "bank", "verein"].includes(c.id) || chKvg ? "none" : "";
  const resetType = noLetterCat || chKvg || (noWiderruf && getType() === "widerruf") || (special && getType() !== "ordentlich" && c.id !== "krankenkasse");
  if (resetType) seg.querySelector('[value="ordentlich"]').checked = true;
}

function getType() { return document.querySelector('input[name="ctype"]:checked')?.value || "ordentlich"; }

function renderReason() {
  const c = state.cat;
  const type = c.id === "rundfunk" ? "ausserordentlich" : getType();
  const box = $("reasonBox");
  if (type === "ordentlich") { box.innerHTML = ""; return; }
  if (type === "widerruf") { box.innerHTML = field("reasonDate", "reasonDate", "date"); return; }
  const reasons = c.reasons.map((r) => `<option value="${r}" ${state.values.reason === r ? "selected" : ""}>${esc(L(REASONS[r]))}</option>`).join("");
  if (!c.reasons.includes(state.values.reason)) state.values.reason = c.reasons[0];
  const r = state.values.reason;
  const tpl = REASONS[r].text;
  const html = [`<label class="full"><span>${esc(t("reason"))}</span><select id="f_reason" data-v="reason">${reasons}</select></label>`];
  if (tpl.includes("{reasonDate}")) html.push(field("reasonDate", "reasonDate", "date"));
  if (tpl.includes("{newAddress}")) html.push(field("newAddress", "newAddress", "text", true));
  if (tpl.includes("{otherBeitragsNo}")) html.push(field("otherBeitragsNo", "otherBeitragsNo"));
  if (tpl.includes("{customReason}")) html.push(field("customReason", "customReason", "textarea", true));
  box.innerHTML = html.join("");
}

function allowedOpts(c) {
  const base = ["miete", "arbeit", "rundfunk"].includes(c.id) ? ["confirm"] : ["confirm", "noads", "sepa", "gdpr"];
  return [...base, ...(c.options || [])];
}

function renderOptions() {
  const c = state.cat;
  const opts = allowedOpts(c);
  state.values.opts = state.values.opts || { ...DEFAULT_OPTS };
  const o = state.values.opts;
  const html = opts.map((k) => `<label class="check"><input type="checkbox" data-opt="${k}" ${o[k] ?? (k === "porting" || k === "hardware" || k === "meter" || k === "zeugnis" || k === "handover") ? "checked" : ""}> ${esc(t("o_" + k))}</label>`);
  // initialise default-on category options
  opts.forEach((k) => { if (o[k] === undefined) o[k] = ["porting", "hardware", "meter", "zeugnis", "handover"].includes(k); });
  $("optionsBox").innerHTML = html.join("") + ((o.payout || o.deposit) && opts.some((k) => k === "payout" || k === "deposit") ? field("payoutIban", "payoutIban", "text", true) : "");
}

// ---------- Step 4: calculator ----------
function initCalc() {
  const c = state.cat;
  $("cMin").value = c.minTerm ?? 0;
  $("cNotice").value = c.notice.value;
  $("cUnit").value = c.notice.unit;
  $("cRenew").value = c.renewal;
  const cc = state.country;
  $("grundWrap").style.display = cc === "de" && ["strom", "gas"].includes(c.id) ? "" : "none";
  $("probeWrap").style.display = c.id === "arbeit" ? "" : "none";
  const hideList = { de: ["miete", "krankenkasse", "rundfunk"], at: ["rundfunk"], ch: ["krankenkasse", "strom", "gas", "rundfunk"] }[cc];
  const hide = hideList.includes(c.id);
  ["cStart", "cMin", "cRenew"].forEach((id) => { $(id).closest("label").style.display = hide || ["arbeit", "bank", "miete"].includes(c.id) ? "none" : ""; });
  $("cNotice").closest("label").style.display = hide ? "none" : "";
  $("cStart").value = "";
  $("cGrund").checked = false;
  $("cProbe").checked = false;
  $("endDate").value = "";
  state.endManual = false;
}

function calc() {
  const c = state.cat;
  if (c.id === "rundfunk") { $("calcOut").innerHTML = ""; return null; }
  const d = computeDeadline({
    catId: c.id,
    country: state.country,
    renewalMonths: c.renewalMonths,
    start: parseDate($("cStart").value),
    minTerm: $("cMin").value,
    notice: { value: Math.max(0, Number($("cNotice").value) || 0), unit: $("cUnit").value },
    renewal: $("cRenew").value,
    grundversorgung: $("cGrund").checked,
    probezeit: $("cProbe").checked
  });
  const left = d.anytime ? null : daysBetween(today(), d.sendBy);
  const urgent = left != null && left <= 3;
  $("calcOut").innerHTML = `
    <div class="box"><div class="k">${esc(t("calcResult"))}</div><div class="v">${fmtDE(d.end)}</div></div>
    <div class="box"><div class="k">${esc(t("sendBy"))}</div><div class="v ${urgent ? "urgent" : ""}">${d.anytime ? esc(t("anytime")) : fmtDE(d.sendBy)}</div></div>
    <div class="box"><div class="k">${esc(t("daysLeft"))}</div><div class="v ${urgent ? "urgent" : ""}">${left ?? "—"}</div></div>
    <div class="rule">${esc(getLang() === "en" ? EN_RULES[d.rule] ?? d.rule : d.rule)} ${d.estimate ? esc(t("calcEstimate")) : ""}</div>`;
  if (!state.endManual) $("endDate").value = d.end > today() ? toISO(d.end) : "";
  d.daysLeft = left;
  return d;
}

// ---------- Result ----------
function collect() {
  const v = { ...state.values };
  PERSONAL.concat(RECIPIENT).forEach((k) => { v[k] = $(k).value.trim(); });
  v.type = state.cat.id === "rundfunk" ? "ausserordentlich" : getType();
  v.extra = $("extra").value.trim();
  const allowed = allowedOpts(state.cat);
  v.opts = Object.fromEntries(Object.entries(state.values.opts || {}).filter(([k]) => allowed.includes(k)));
  if (!allowed.includes("confirm")) v.opts.confirm = false;
  v.endDate = $("endDate").value;
  v.country = state.country;
  const cid = state.cat.id;
  // The subject override field is not rendered for these categories – never let a stale value leak in.
  if (["miete", "arbeit", "rundfunk"].includes(cid)) delete v.subjectOverride;
  // The auto-filled end date is the ORDINARY notice end; don't put it into an extraordinary/withdrawal letter.
  const typeMatters = !["miete", "arbeit", "verein", "bank", "rundfunk"].includes(cid) && !(state.country === "ch" && ["strom", "gas", "krankenkasse"].includes(cid));
  if (typeMatters && v.type !== "ordentlich" && !state.endManual) v.endDate = "";
  v.providerName = state.provider && !["miete", "arbeit"].includes(state.cat.id) ? state.provider.name : ($("providerSearch").value.trim() || "");
  return v;
}

function renderVerdict(d) {
  const prov = state.provider ? { ...state.provider, email: $("recEmail").value || state.provider.email, cancelUrl: $("recUrl").value || state.provider.cancelUrl }
    : { email: $("recEmail").value, cancelUrl: $("recUrl").value };
  const start = parseDate($("cStart").value);
  const v = verdict({ cat: state.cat, provider: prov, start, daysLeft: d ? d.daysLeft : null, type: getType(), country: state.country });
  const icon = { red: "✍️", amber: "⚠️", green: "✅" }[v.level];
  const titleKey = v.titleKey ? v.titleKey : v.key === "gkv" ? "v_gkv" : v.key === "rundfunk" ? "v_rundfunk" : "v_" + v.level;
  const ch = v.channels.map((c) => `<span>${esc(t("ch_" + c.id))}</span><span class="st ${c.status}">${esc(t("st_" + c.status))}</span>`).join("");
  $("verdict").innerHTML = `
    <div class="verdict ${v.level}">
      <div class="title">${icon} ${esc(t(titleKey))}</div>
      <ul>${v.points.map((p) => `<li>${esc(L(p))}</li>`).join("")}</ul>
      ${ch ? `<div class="channels">${ch}</div>` : ""}
    </div>`;
  state.verdict = v;
}

function renderOnlineOnly() {
  const p = state.provider;
  const url = safeUrl($("recUrl").value) || p?.cancelUrl;
  if (p?.onlineOnly) {
    $("onlineOnlyBox").innerHTML = `<div class="online-only">${p.phoneOnly ? "📞 " + esc(t("phoneOnly")) : "🖱️ " + esc(t("onlineOnly"))}<div class="row"><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${esc(t("goCancel"))}</a></div></div>`;
  } else if (url && state.verdict?.level !== "red" && state.cat.id !== "rundfunk") {
    $("onlineOnlyBox").innerHTML = `<div class="row" style="margin-bottom:10px"><a class="btn secondary" href="${esc(url)}" target="_blank" rel="noopener">🔗 ${esc(t("goCancel"))}</a></div>`;
  } else if (url && state.cat.id === "rundfunk" && state.country === "de") {
    $("onlineOnlyBox").innerHTML = `<div class="row" style="margin-bottom:10px"><a class="btn secondary" href="${esc(url)}" target="_blank" rel="noopener">🔗 rundfunkbeitrag.de</a></div>`;
  } else $("onlineOnlyBox").innerHTML = "";
}

function update() {
  const d = calc();
  state.deadline = d;
  renderVerdict(d);
  renderOnlineOnly();
  const v = collect();
  state.letter = buildLetter(state.cat, v);
  if (!state.edited) $("preview").value = state.letter.text;
  renderSend();
  // signature only makes sense for Textform
  $("signBox").style.display = state.verdict.level === "red" ? "none" : "";
  saveDraft();
}

// ---------- Export ----------
function fileName(ext) {
  const who = ($("providerSearch").value || state.cat.subject).replace(/[^\wäöüÄÖÜß-]+/g, "_").slice(0, 40);
  return `Kuendigung_${who}_${toISO(new Date())}.${ext}`;
}

function exportPdf() {
  if (!$("name").value.trim()) toast(t("needName"));
  const doc = buildPdf();
  if (doc) doc.save(fileName("pdf"));
}

function mailParts() {
  return {
    to: $("recEmail").value.trim(),
    subject: state.letter.subject,
    body: state.edited ? $("preview").value : state.letter.emailBody
  };
}

function mailOk() {
  const ch = state.verdict.channels.find((c) => c.id === "email");
  return !!ch && ch.status !== "no" && !state.provider?.onlineOnly;
}

function sendMail() {
  const { to, subject, body } = mailParts();
  if (!$("name").value.trim()) { toast(t("needName")); $("name").scrollIntoView({ behavior: "smooth", block: "center" }); $("name").focus(); return; }
  if (!to) {
    $("recipientBox").open = true;
    $("recEmail").scrollIntoView({ behavior: "smooth", block: "center" });
    $("recEmail").focus();
    return;
  }
  const url = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (url.length <= 1900) { location.href = url; return; }
  // Many mail clients (Outlook/Windows) cut mailto links at ~2000 chars: put the full text on the clipboard instead.
  const short = "[Kündigungstext aus der Zwischenablage hier einfügen: Strg/⌘ + V]";
  (navigator.clipboard ? navigator.clipboard.writeText(body) : Promise.reject()).then(() => toast(t("mailLong"))).catch(() => toast(t("mailLongCopy")))
    .finally(() => { location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(short)}`; });
}

function buildPdf() {
  if (!window.jspdf) { toast(t("pdfLib")); return null; }
  const sig = state.verdict.level !== "red" && signature.has ? $("signPad").toDataURL("image/png") : null;
  const doc = state.edited ? makePlainPdf($("preview").value, { signature: sig }) : makePdf(state.letter, { signature: sig });
  if (doc.lossy) toast(t("pdfChars"));
  return doc;
}

async function sharePdf() {
  const doc = buildPdf(); if (!doc) return;
  const file = new File([doc.output("blob")], fileName("pdf"), { type: "application/pdf" });
  const { subject, body } = mailParts();
  try { await navigator.share({ files: [file], title: subject, text: body }); } catch (e) { /* cancelled */ }
}

function renderSend() {
  const v = state.verdict;
  const ok = mailOk();
  const { to, subject, body } = mailParts();
  let msg = "";
  if (v.noLetter) msg = t("noLetterHint");
  else if (v.key === "ch_kvg") msg = t("kvgSend");
  else if (v.level === "red") msg = t("redSend");
  else if (state.provider?.onlineOnly) msg = "";
  else if (!ok) msg = t("noMailSend");
  else if (!$("name").value.trim()) msg = t("needName");
  else if (!to) msg = t("needEmail");
  else if (v.level === "amber") msg = t("amberSend");
  const hint = $("sendHint");
  hint.hidden = !msg; hint.textContent = msg;
  hint.className = "small send-hint" + (v.level === "red" ? " red" : "");

  const bm = $("btnMail"), bp = $("btnPdf");
  bm.hidden = !ok;
  bm.textContent = to ? t("mail") : t("fillEmail");
  bm.className = "btn big" + (to ? "" : " secondary");
  bp.textContent = v.level === "red" ? t("pdfSign") : t("pdf");
  bp.className = "btn big" + (ok && to ? " secondary" : "");
  $("mailTo").textContent = ok && to ? `${t("sendTo")}: ${to} — ${subject}` : "";
  $("mailAlt").hidden = !(ok && to);
  $("mailNote").hidden = !ok;
  if (ok && to) {
    const q = encodeURIComponent;
    $("lnkGmail").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}&su=${q(subject)}&body=${q(body)}`;
    $("lnkOutlook").href = `https://outlook.live.com/mail/0/deeplink/compose?to=${q(to)}&subject=${q(subject)}&body=${q(body)}`;
  }
  $("btnShare").hidden = !canShareFiles;
}

const canShareFiles = (() => {
  try { return !!navigator.canShare && navigator.canShare({ files: [new File(["x"], "x.pdf", { type: "application/pdf" })] }); } catch (e) { return false; }
})();

async function copyText() {
  try { await navigator.clipboard.writeText($("preview").value); toast(t("copied")); }
  catch (e) { $("preview").select(); toast("Ctrl/⌘ + C"); }
}

function printLetter() {
  $("printArea").textContent = $("preview").value;
  window.print();
}

function downloadIcs() {
  const d = state.deadline;
  if (!d) return;
  const name = $("providerSearch").value || L(state.cat.name);
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const ev = (date, title, desc, uid) => [
    "BEGIN:VEVENT", `UID:${uid}-${Date.now()}@kuendigungshelfer`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${toISO(date).replace(/-/g, "")}`, `DTEND;VALUE=DATE:${toISO(addDays(date, 1)).replace(/-/g, "")}`,
    `SUMMARY:${title}`, `DESCRIPTION:${desc}`, "BEGIN:VALARM", "TRIGGER:-PT9H", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "END:VALARM", "END:VEVENT"
  ].join("\r\n");
  const sendRemind = addDays(d.sendBy, -7) > today() ? addDays(d.sendBy, -7) : today();
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Kuendigungshelfer//DE",
    ev(sendRemind, `Kündigung senden: ${name}`, `Spätester Zugang: ${fmtDE(d.sendBy)}`, "send"),
    ev(addDays(today(), 14), `Kündigungsbestätigung prüfen: ${name}`, `Keine Bestätigung? Vor ${fmtDE(d.sendBy)} erneut senden.`, "check"),
    ev(d.end, `Vertragsende: ${name}`, "Lastschriften prüfen.", "end"),
    "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = fileName("ics");
  a.click();
}

// ---------- Signature pad ----------
const signature = { has: false };
function initSignature() {
  const c = $("signPad"), ctx = c.getContext("2d");
  let drawing = false;
  const pos = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
  ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.strokeStyle = "#0b1a6b";
  c.addEventListener("pointerdown", (e) => { drawing = true; c.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.moveTo(...pos(e)); });
  c.addEventListener("pointermove", (e) => { if (!drawing) return; ctx.lineTo(...pos(e)); ctx.stroke(); signature.has = true; });
  ["pointerup", "pointercancel"].forEach((ev) => c.addEventListener(ev, () => { drawing = false; }));
  $("signClear").onclick = () => { ctx.clearRect(0, 0, c.width, c.height); signature.has = false; };
}

// ---------- Persistence ----------
function saveDraft() {
  if ($("remember").checked) {
    const p = {}; PERSONAL.forEach((k) => { p[k] = $(k).value; });
    store.set("kh_personal", JSON.stringify(p));
  }
}
function loadDraft() {
  let p = null;
  try { p = JSON.parse(store.get("kh_personal") || "null"); } catch (e) { store.del("kh_personal"); }
  if (!p || typeof p !== "object") return;
  { PERSONAL.forEach((k) => { $(k).value = p[k] || ""; }); $("remember").checked = true; }
}

function setVal(id, v) { $(id).value = v; }
function setParam(k, v) {
  try { const u = new URL(location.href); u.searchParams.set(k, v); history.replaceState(null, "", u); } catch (e) { /* file:// etc. */ }
}
function toast(msg) {
  const el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
  document.body.appendChild(el); setTimeout(() => el.remove(), 1600);
}

// ---------- Wiring ----------
function wire() {
  document.querySelectorAll("[data-lang]").forEach((b) => b.onclick = () => { setLang(b.dataset.lang); setParam("lang", b.dataset.lang); applyI18n(); renderAllDynamic(); });
  $("catGrid").onclick = (e) => { const b = e.target.closest("[data-cat]"); if (b) selectCat(b.dataset.cat); };
  $("providerSearch").addEventListener("input", () => {
    if (state.provider && $("providerSearch").value.trim() !== state.provider.name) {
      state.provider = null; RECIPIENT.forEach((k) => setVal(k, "")); renderProviderInfo();
    }
    renderSuggestions(); update();
  });
  $("providerSearch").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const first = searchLocal(e.target.value, state.cat.id, state.country)[0]; first ? selectProvider(first) : onlineSearch(); } });
  $("suggestions").onclick = (e) => { const b = e.target.closest("[data-pid]"); if (b) selectProvider(providerById(b.dataset.pid)); };
  document.querySelectorAll("[data-country]").forEach((b) => b.onclick = () => selectCountry(b.dataset.country));
  $("onlineSearch").onclick = onlineSearch;
  $("onlineResults").addEventListener("click", (e) => { const b = e.target.closest("[data-fill]"); if (b) fillFromChip(b.dataset.fill, b.dataset.val); });

  document.querySelector(".col-form").addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.v) state.values[el.dataset.v] = el.value;
    if (el.dataset.opt) { state.values.opts[el.dataset.opt] = el.checked; if (["payout", "deposit"].includes(el.dataset.opt)) renderOptions(); }
    if (el.id === "endDate") state.endManual = !!el.value;
    if (el.name === "ctype") renderReason();
    if (el.id === "f_reason") renderReason();
    if (el.id === "remember" && !el.checked) store.del("kh_personal");
    if (el.id !== "providerSearch") update();
  });
  $("preview").addEventListener("input", () => { state.edited = true; $("btnReset").hidden = false; renderSend(); });
  $("btnReset").onclick = () => { state.edited = false; $("btnReset").hidden = true; update(); };
  $("btnPdf").onclick = exportPdf;
  $("btnMail").onclick = sendMail;
  $("btnShare").onclick = sharePdf;
  $("btnCopy").onclick = copyText;
  $("btnPrint").onclick = printLetter;
  $("btnIcs").onclick = downloadIcs;

  const dlg = $("settings");
  $("openSettings").onclick = () => {
    $("setProxy").value = store.get("kh_proxy") || ""; dlg.showModal();
  };
  dlg.addEventListener("close", () => {
    store.del("kh_key"); store.del("kh_model");
    const px = $("setProxy").value.trim();
    if (px) store.set("kh_proxy", px); else store.del("kh_proxy");
  });
}

function selectCountry(cc) {
  if (!COUNTRIES[cc] || cc === state.country) return;
  state.country = cc;
  store.set("kh_country", cc);
  setParam("country", cc);
  clearProvider();
  $("onlineResults").hidden = true;
  applyI18n();
  selectCat(state.cat.id);
}

function renderAllDynamic() {
  renderCats(); renderSuggestions(); renderProviderInfo(); renderContractFields(); renderReason(); renderOptions(); update();
}

setLang(getLang());
applyI18n();
loadDraft();
wire();
initSignature();
selectCat(new URLSearchParams(location.search).get("cat") || "mobilfunk");
