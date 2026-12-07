// Legal rules engine: which delivery method is required/recommended,
// and the deadline calculator (Kündigungsfrist). Germany here; Austria/Switzerland verdicts in verdict-dach.js.
import { dachVerdict } from "./verdict-dach.js?v=202612071501";

const DAY = 86400000;

export function parseDate(s) {
  if (!s) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  // Years before 1900 are typos (e.g. "0024"); new Date(y, …) would also map 0–99 to 1900–1999.
  if (!y || !m || !d || y < 1900 || y > 2200) return null;
  const dt = new Date(y, m - 1, d);
  return isNaN(dt) ? null : dt;
}
export function toISO(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function fmtDE(d) {
  return d ? d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }) : "";
}
export function today() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
const lastDay = (y, m) => new Date(y, m + 1, 0).getDate();
const isMonthEnd = (d) => d.getDate() === lastDay(d.getFullYear(), d.getMonth());

export function addMonths(d, n) {
  const y = d.getFullYear(), m = d.getMonth() + n;
  const target = new Date(y, m, 1);
  const day = isMonthEnd(d) ? lastDay(target.getFullYear(), target.getMonth()) : Math.min(d.getDate(), lastDay(target.getFullYear(), target.getMonth()));
  return new Date(target.getFullYear(), target.getMonth(), day);
}
// Last day of a term of n months starting on `s` (§188 Abs. 2/3 BGB): 31.01. + 1 month → 28.02.; 30.06. + 1 → 29.07.
export function termEnd(s, n) {
  const t = new Date(s.getFullYear(), s.getMonth() + n, 1);
  const day = Math.min(s.getDate() - 1, lastDay(t.getFullYear(), t.getMonth()));
  return day === 0 ? addDays(t, -1) : new Date(t.getFullYear(), t.getMonth(), day);
}
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const daysBetween = (a, b) => Math.round((b - a) / DAY);

function addNotice(d, notice, sign = 1) {
  const v = Math.max(0, Number(notice.value) || 0) * sign;
  if (notice.unit === "month") return addMonths(d, v);
  if (notice.unit === "week") return addDays(d, v * 7);
  return addDays(d, v);
}
// Latest day the notice must be RECEIVED for a contract ending on `end` (§188 BGB, counted backwards).
export function latestReceipt(end, notice) {
  return addNotice(end, notice, -1);
}

function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}
// Nationwide public holidays (regional ones such as Heilige Drei Könige are not included).
export function isHoliday(dt) {
  const y = dt.getFullYear(), key = `${dt.getMonth() + 1}-${dt.getDate()}`;
  if (["1-1", "5-1", "10-3", "12-25", "12-26"].includes(key)) return true;
  const e = easter(y);
  return [-2, 1, 39, 50].some((off) => toISO(addDays(e, off)) === toISO(dt));
}

function nthWorkday(y, m, n) {
  // Werktage Mon–Fri (BGH VIII ZR 291/09: Saturday does not count for the Karenzzeit), excluding nationwide holidays.
  let count = 0;
  for (let d = 1; d <= 31; d++) {
    const dt = new Date(y, m, d);
    const wd = dt.getDay();
    if (wd !== 0 && wd !== 6 && !isHoliday(dt)) { count++; if (count === n) return dt; }
  }
  return null;
}

/**
 * Compute the earliest possible end of contract and the latest receipt date.
 * input: { catId, start, minTerm, notice:{value,unit}, renewal: "monthly"|"yearly"|"none",
 *          renewalMonths, grundversorgung, probezeit, now }
 */
export function computeDeadline(input) {
  const now = input.now || today();
  const notice = input.notice || { value: 1, unit: "month" };
  const out = { end: null, sendBy: null, rule: "" };
  const cc = input.country || "de";
  const monthEndOf = (d) => new Date(d.getFullYear(), d.getMonth(), lastDay(d.getFullYear(), d.getMonth()));
  const toMonthEnd = (rule) => {
    out.end = monthEndOf(addNotice(now, notice)); out.sendBy = latestReceipt(out.end, notice); out.rule = rule; return out;
  };

  if (cc === "ch") {
    if (input.catId === "miete") {
      let end = monthEndOf(addNotice(now, notice));
      if (end.getMonth() === 11) end = new Date(end.getFullYear() + 1, 0, 31); // 31 Dec is usually not a local termination date
      out.end = end; out.sendBy = latestReceipt(end, notice);
      out.rule = "Art. 266c OR: 3 Monate auf ortsüblichen Termin (Annahme: Monatsende ausser Dezember)";
      return out;
    }
    if (input.catId === "arbeit") {
      if (input.probezeit) { out.end = addDays(now, 7); out.sendBy = now; out.anytime = true; out.rule = "Art. 335b OR: Probezeit 7 Tage"; return out; }
      return toMonthEnd("Art. 335c OR: 1–3 Monate (je nach Dienstjahr) auf Monatsende");
    }
    if (input.catId === "krankenkasse") {
      let y = now.getFullYear();
      const deadline = (yy) => { let d = new Date(yy, 10, 30); while (d.getDay() === 0 || d.getDay() === 6) d = addDays(d, -1); return d; };
      if (now > deadline(y)) y++;
      out.end = new Date(y, 11, 31); out.sendBy = deadline(y);
      out.rule = "KVG: Eingang bis 30.11. → Wechsel auf 31.12. (mit ordentlicher Franchise auch Eingang bis 31.03. → 30.06.)";
      return out;
    }
    if (["strom", "gas"].includes(input.catId)) {
      out.end = now; out.sendBy = now; out.anytime = true; out.rule = "Abmeldung beim lokalen Werk auf das Auszugsdatum"; return out;
    }
  }
  if (cc === "at") {
    if (input.catId === "miete") return toMonthEnd("Vertrag / §1116 ABGB: Frist zum Monatsletzten (befristet nach 1 Jahr: 3 Monate, §29 MRG)");
    if (input.catId === "arbeit") {
      if (input.probezeit) { out.end = now; out.sendBy = now; out.anytime = true; out.rule = "Probezeit: jederzeit ohne Frist"; return out; }
      return toMonthEnd("§20 AngG / §1159 ABGB: 1 Monat zum Monatsletzten");
    }
  }

  if (cc === "de" && input.catId === "miete") {
    const third = nthWorkday(now.getFullYear(), now.getMonth(), 3);
    const base = now <= third ? now.getMonth() : now.getMonth() + 1;
    const endMonth = new Date(now.getFullYear(), base + 2, 1);
    out.end = new Date(endMonth.getFullYear(), endMonth.getMonth(), lastDay(endMonth.getFullYear(), endMonth.getMonth()));
    const sbMonth = new Date(now.getFullYear(), base, 1);
    out.sendBy = nthWorkday(sbMonth.getFullYear(), sbMonth.getMonth(), 3);
    out.rule = "§573c BGB: 3 Monate, Zugang bis 3. Werktag";
    return out;
  }
  if (cc === "de" && input.catId === "arbeit") {
    const days = input.probezeit ? 14 : (notice.unit === "week" ? notice.value * 7 : null);
    if (input.probezeit) {
      out.end = addDays(now, 14); out.sendBy = now; out.anytime = true; out.rule = "§622 Abs. 3 BGB: Probezeit 2 Wochen";
      return out;
    }
    if (days === 28) {
      let d = addDays(now, 28);
      while (!(d.getDate() === 15 || isMonthEnd(d))) d = addDays(d, 1);
      out.end = d; out.sendBy = addDays(d, -28);
      out.rule = "§622 Abs. 1 BGB: 4 Wochen zum 15. oder Monatsende";
      return out;
    }
    // contractual notice, usually "zum Monatsende"
    let d = addNotice(now, notice);
    d = new Date(d.getFullYear(), d.getMonth(), lastDay(d.getFullYear(), d.getMonth()));
    out.end = d; out.sendBy = latestReceipt(d, notice);
    out.rule = "Vertragliche Frist zum Monatsende";
    return out;
  }
  if (cc === "de" && input.catId === "krankenkasse") {
    const e = new Date(now.getFullYear(), now.getMonth() + 3, 0);
    out.end = e; out.sendBy = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    out.rule = "§175 SGB V: 2 volle Kalendermonate";
    return out;
  }
  if (cc === "de" && input.grundversorgung && ["strom", "gas"].includes(input.catId)) {
    out.end = addDays(now, 14); out.sendBy = now; out.anytime = true;
    out.rule = "§20 StromGVV / GasGVV: 2 Wochen";
    return out;
  }

  const start = input.start;
  if (!start) {
    out.end = addNotice(now, notice); out.sendBy = now; out.anytime = true;
    out.rule = "Ohne Vertragsbeginn: heute + Kündigungsfrist";
    out.estimate = true;
    return out;
  }
  const minTerm = Number(input.minTerm || 0);
  const minEnd = termEnd(start, minTerm);
  if (minTerm > 0 && latestReceipt(minEnd, notice) >= now) {
    out.end = minEnd; out.sendBy = latestReceipt(minEnd, notice);
    out.rule = "Ende der Mindestlaufzeit";
    return out;
  }

  // After the minimum term.
  const newLaw = start >= new Date(2022, 2, 1) || (["mobilfunk", "internet"].includes(input.catId) && start >= new Date(2021, 11, 1));
  let renewal = input.renewal;
  if (cc === "de" && renewal === "monthly" && !newLaw) renewal = "yearly";

  if (renewal === "monthly" && cc !== "de") {
    out.end = addNotice(now, notice); out.sendBy = now; out.anytime = true;
    out.rule = "Monatlich kündbar laut Vertrag";
    return out;
  }
  if (renewal === "monthly") {
    const cap = addNotice(now, { value: 1, unit: "month" }), e = addNotice(now, notice);
    out.end = e > cap ? cap : e;
    out.sendBy = now; out.anytime = true;
    out.rule = "Stillschweigend verlängert → jederzeit mit max. 1 Monat Frist (§309 Nr. 9 BGB / §56 TKG)";
    return out;
  }
  if (renewal === "yearly") {
    const months = Number(input.renewalMonths || 12);
    // Count every period from the original start date, so month-end drift cannot accumulate.
    let total = minTerm > 0 ? minTerm : months;
    const elapsed = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    const skip = Math.floor((elapsed - total - 24) / months);
    if (skip > 0) total += skip * months;
    let periodEnd = termEnd(start, total);
    let guard = 0;
    while (latestReceipt(periodEnd, notice) < now && guard++ < 1000) {
      total += months; periodEnd = termEnd(start, total);
    }
    out.end = periodEnd; out.sendBy = latestReceipt(periodEnd, notice);
    out.rule = cc !== "de" || newLaw ? "Verlängerung um Laufzeitperiode" : "Altvertrag (vor 01.03.2022): Verlängerung um bis zu 12 Monate";
    return out;
  }
  out.end = addNotice(now, notice); out.sendBy = now; out.anytime = true;
  out.rule = "Unbefristet: heute + Kündigungsfrist";
  return out;
}

/**
 * Decide the required / recommended delivery method.
 * ctx: { cat, provider, start (Date|null), daysLeft (number|null), type: "ordentlich"|"ausserordentlich"|"widerruf" }
 * returns { level: "red"|"amber"|"green", key, channels:[{id, status:"best"|"ok"|"no"}], points:[{zh,de}] }
 */
export function verdict(ctx) {
  const { cat, provider } = ctx;
  let form = provider?.formOverride || cat.form;
  const points = [];
  const p = (zh, de, en) => points.push({ zh, de, en });
  let level = "green";
  let key = "textform";

  const preOct2016 = ctx.start && ctx.start < new Date(2016, 9, 1);
  const cc = ctx.country || "de";
  let dach = null;

  if (cc !== "de") {
    dach = dachVerdict(cat, form, cc, p);
    level = dach.level; key = dach.key;
  } else if (form === "schrift") {
    level = "red"; key = "schriftform";
    p(
      cat.id === "miete"
        ? "§568 BGB 规定租房解约必须采用法定书面形式：纸质原件 + 所有租客亲笔签名。Email、PDF、传真、扫描件、WhatsApp 全部无效。"
        : "§623 BGB 规定劳动合同解约必须采用法定书面形式：纸质原件 + 亲笔签名。Email、PDF、传真、扫描件全部无效。",
      cat.id === "miete"
        ? "§568 BGB: Gesetzliche Schriftform – Papieroriginal mit eigenhändiger Unterschrift aller Mieter. E-Mail, PDF, Fax, Scan, WhatsApp sind unwirksam."
        : "§623 BGB: Gesetzliche Schriftform – Papieroriginal mit eigenhändiger Unterschrift. E-Mail, PDF, Fax, Scan sind unwirksam.",
      cat.id === "miete"
        ? "§568 BGB: rent cancellation requires statutory written form – paper original signed by hand by ALL tenants. E-mail, PDF, fax, scans and WhatsApp are invalid."
        : "§623 BGB: resignation requires statutory written form – paper original with handwritten signature. E-mail, PDF, fax and scans are invalid."
    );
    p("挂号信不是法律要求，但你需要证明对方已收到（Zugang）。推荐：Einwurf-Einschreiben（投入信箱挂号信，有投递记录），并请证人看着你装信封。最稳妥：由证人当面递交或请对方签收副本。",
      "Einschreiben ist nicht vorgeschrieben, aber du musst den Zugang beweisen. Empfehlung: Einwurf-Einschreiben und einen Zeugen beim Eintüten. Am sichersten: persönliche Übergabe durch einen Boten/Zeugen oder Empfangsquittung auf einer Kopie.",
      "Registered mail is not required by law, but you must be able to prove receipt. Recommended: Einwurf-Einschreiben (registered, dropped in the mailbox with a delivery record) plus a witness who sees you put the letter in the envelope. Safest: hand-delivery by a messenger/witness, or have them sign a copy as receipt.");
    p("不推荐 Einschreiben mit Rückschein（回执挂号信）：对方不在家或拒收时信件进入邮局待取，可能导致未及时送达。",
      "Nicht empfohlen: Einschreiben mit Rückschein – bei Abwesenheit landet der Brief in der Filiale und gilt ggf. erst bei Abholung (oder gar nicht) als zugegangen.",
      "Not recommended: Einschreiben mit Rückschein – if nobody is home the letter waits at the post office and may only count as received when collected (or never).");
  } else if (form === "special" && cat.id === "rundfunk") {
    level = "amber"; key = "rundfunk";
    p("最佳方式：rundfunkbeitrag.de 官方免费在线表格。或寄签名信件并附证明材料。", "Am besten: kostenloses Online-Formular auf rundfunkbeitrag.de. Alternativ unterschriebener Brief mit Nachweisen.", "Best: the free official online form on rundfunkbeitrag.de. Alternatively a signed letter with proof.");
    p("Email 不被官方接受为注销方式。寄信时建议用 Einwurf-Einschreiben 保留凭证；在收到书面确认前继续缴费。", "E-Mail wird nicht als Abmeldeweg angeboten. Per Post am besten als Einwurf-Einschreiben; bis zur schriftlichen Bestätigung weiterzahlen.", "E-mail is not offered as a way to deregister. By post preferably as Einwurf-Einschreiben; keep paying until you get written confirmation.");
  } else if (form === "special" && cat.id === "krankenkasse") {
    level = "green"; key = "gkv";
    p("公立医保（GKV）换保险公司无需自己解约：直接加入新公司即可（§175 SGB V）。", "GKV-Wechsel: keine eigene Kündigung nötig – einfach bei der neuen Kasse Mitglied werden (§175 SGB V).", "Switching public health insurance (GKV): no cancellation needed – just join the new fund (§175 SGB V).");
    p("私立医保（PKV）/附加险：Textform 即可（Email/PDF）。PKV 解约时必须证明已有后续保险（Anschlussversicherung，§205 VVG），否则解约无效！", "PKV / Zusatzversicherung: Textform genügt. Bei PKV muss eine Anschlussversicherung nachgewiesen werden (§205 Abs. 6 VVG), sonst ist die Kündigung unwirksam!", "Private (PKV) / supplementary insurance: text form (e-mail/PDF) is enough. For PKV you must prove follow-up insurance (§205(6) VVG), otherwise the cancellation is invalid!");
  } else if (form === "satzung") {
    level = "amber"; key = "satzung";
    p("协会章程不是格式条款（§310 Abs.4 BGB），§309 Nr.13 的 Textform 保护不适用——章程可以要求书面签名。", "Vereinssatzungen sind keine AGB (§310 Abs. 4 BGB) – §309 Nr. 13 gilt nicht, die Satzung darf Schriftform verlangen.", "Club statutes are not standard terms (§310(4) BGB) – the text-form protection of §309 Nr. 13 does not apply, so the statutes may require a signed letter.");
    p("请查看章程。不确定时：打印、亲笔签名后寄出（Einwurf-Einschreiben），可同时发送 Email 扫描件。", "Satzung prüfen. Im Zweifel: ausdrucken, unterschreiben, per Einwurf-Einschreiben senden – zusätzlich Scan per E-Mail.", "Check the statutes. If in doubt: print, sign, send by Einwurf-Einschreiben – and additionally e-mail a scan.");
  } else {
    // Textform world
    if (preOct2016) {
      level = "amber"; key = "alt2016";
      p("合同签订于2016年10月1日之前：当时的格式条款可以约定“书面形式”。此时最好寄送签名信件；不过按 §127 Abs.2 BGB，约定的书面形式通常也可以通过传真满足。",
        "Vertrag vor dem 01.10.2016: Damals durfte die AGB „Schriftform“ verlangen. Sicher ist ein unterschriebener Brief; nach §127 Abs. 2 BGB genügt bei vereinbarter Schriftform meist auch ein Fax.",
        "Contract signed before 1 Oct 2016: back then standard terms could require “written form”. A signed letter is safest; under §127(2) BGB a fax usually also satisfies agreed written form.");
    } else {
      p("消费者合同（2016年10月1日后签订）：法律只要求 Textform（§126b BGB），格式条款不能要求更严（§309 Nr.13 BGB）。Email、PDF 附件、传真、在线解约按钮都有效，无需亲笔签名，也无需挂号信。",
        "Verbrauchervertrag ab 01.10.2016: Textform genügt (§126b BGB), strengere Formen in AGB sind unwirksam (§309 Nr. 13 BGB). E-Mail, PDF-Anhang, Fax und Kündigungsbutton sind wirksam – keine Unterschrift, kein Einschreiben nötig.",
        "Consumer contract from 1 Oct 2016: the law only requires text form (§126b BGB) and standard terms may not demand more (§309 Nr. 13 BGB). E-mail, PDF attachment, fax and the online cancellation button are all valid – no signature, no registered mail needed.");
    }
    if (cat.btn) {
      p("在线签订的合同，商家必须在网站提供「Verträge hier kündigen」解约按钮（§312k BGB），提交后会立即收到确认——这是最方便、证据最可靠的方式。",
        "Online abgeschlossene Verträge: Der Anbieter muss einen Button „Verträge hier kündigen“ anbieten (§312k BGB). Du erhältst sofort eine Bestätigung – bequemster und beweissicherer Weg.",
        "Contracts concluded online: the provider must offer a “Verträge hier kündigen” button on its website (§312k BGB). You get a confirmation immediately – the easiest and best-documented way.");
    }
    p("举证责任在你：务必要求书面确认。若1–2周内未收到确认，请在截止日前通过传真或 Einwurf-Einschreiben再发一次。",
      "Du trägst die Beweislast für den Zugang: Bestätigung anfordern. Kommt binnen 1–2 Wochen keine, vor Fristende per Fax oder Einwurf-Einschreiben nachsenden.",
      "You must be able to prove receipt: ask for a confirmation. If none arrives within 1–2 weeks, send again by fax or Einwurf-Einschreiben before the deadline.");
  }

  // Urgency
  if (ctx.daysLeft != null) {
    if (ctx.daysLeft < 0) {
      p("⚠️ 按计算，本期解约截止日已过：解约将在下一个可能的时点生效（信中已写“hilfsweise zum nächstmöglichen Zeitpunkt”）。",
        "⚠️ Die Frist für diesen Termin ist rechnerisch verstrichen – die Kündigung wirkt dann zum nächstmöglichen Termin (im Schreiben „hilfsweise“ enthalten).",
        "⚠️ By calculation the deadline for this date has passed – the cancellation then takes effect at the next possible date (the letter already says “hilfsweise zum nächstmöglichen Zeitpunkt”).");
    } else if (ctx.daysLeft <= 3) {
      if (level === "red") {
        p("⏰ 距截止日仅剩 " + ctx.daysLeft + " 天：邮寄可能来不及！请亲自或让证人当面递交原件。",
          "⏰ Nur noch " + ctx.daysLeft + " Tage: Post könnte zu spät kommen! Original persönlich bzw. per Bote mit Zeuge übergeben.",
          "⏰ Only " + ctx.daysLeft + " days left: post may be too slow! Hand over the original in person or by a messenger with a witness.");
      } else if (!["textform", "ch_text", "ch_utility", "noletter"].includes(key)) {
        p("⏰ 距截止日仅剩 " + ctx.daysLeft + " 天：起决定作用的是对方“收到”的日期。请今天就把签名原件亲自或让证人当面递交（或用最快的挂号方式），并另发一份 Email 副本。",
          "⏰ Nur noch " + ctx.daysLeft + " Tage: Entscheidend ist der Zugang. Das unterschriebene Original heute persönlich bzw. per Bote mit Zeuge übergeben (oder schnellstmöglich eingeschrieben senden) und zusätzlich eine Kopie per E-Mail schicken.",
          "⏰ Only " + ctx.daysLeft + " days left: what counts is when they receive it. Hand over the signed original today in person or by a messenger with a witness (or send it registered by the fastest option), and also e-mail a copy.");
        level = "amber";
      } else {
        p("⏰ 距截止日仅剩 " + ctx.daysLeft + " 天：起决定作用的是对方“收到”的日期而不是寄出日期。请今天就通过解约按钮/Email 发送，并同时发传真（保留发送报告）。",
          "⏰ Nur noch " + ctx.daysLeft + " Tage: Entscheidend ist der Zugang, nicht das Absendedatum. Heute per Kündigungsbutton/E-Mail und zusätzlich per Fax (Sendebericht) senden.",
          "⏰ Only " + ctx.daysLeft + " days left: what counts is when they receive it, not when you send it. Send today via the cancellation button / e-mail and additionally by fax (keep the transmission report).");
        if (level === "green") level = "amber";
      }
    } else if (ctx.daysLeft <= 10 && level !== "green") {
      p("⏰ 剩余 " + ctx.daysLeft + " 天，邮寄请预留至少3个工作日。", "⏰ Noch " + ctx.daysLeft + " Tage – für Post mindestens 3 Werktage einplanen.", "⏰ " + ctx.daysLeft + " days left – allow at least 3 working days for post.");
    }
  }

  if (ctx.type === "widerruf" && cc === "at") {
    p("撤回（Rücktritt）：远程或上门签订的合同通常有14天撤回期（§11 FAGG），在期限内发出即可，Email 足够。",
      "Rücktritt: Bei Fern- und Auswärtsgeschäften 14 Tage Rücktrittsfrist (§11 FAGG); rechtzeitige Absendung genügt, E-Mail reicht.",
      "Withdrawal (Rücktritt): distance and off-premises contracts usually have a 14-day withdrawal period (§11 FAGG); sending it in time is enough, e-mail is fine.");
  } else if (ctx.type === "widerruf" && cc === "de") {
    p("撤回（Widerruf）：远程签订的合同通常有14天撤回期（§355 BGB），只需在期限内“发出”即可，Email 足够。",
      "Widerruf: Bei Fernabsatzverträgen 14 Tage Widerrufsfrist (§355 BGB); rechtzeitige Absendung genügt, E-Mail reicht.",
      "Withdrawal (Widerruf): contracts concluded at a distance usually have a 14-day withdrawal period (§355 BGB); sending it in time is enough, e-mail is fine.");
  }

  // Channel matrix
  if (dach) return { level, key, points, channels: dach.channels, titleKey: dach.titleKey, noLetter: dach.noLetter };
  const hasEmail = !!(provider?.email);
  const hasBtn = !!(provider?.cancelUrl || provider?.contactForm || provider?.onlineOnly);
  const channels = [];
  if (level === "red") {
    channels.push({ id: "bote", status: "best" }, { id: "einwurf", status: "best" }, { id: "rueckschein", status: "ok" },
      { id: "email", status: "no" }, { id: "fax", status: "no" }, { id: "button", status: "no" });
  } else if (key === "rundfunk") {
    channels.push({ id: "button", status: "best" }, { id: "einwurf", status: "ok" }, { id: "email", status: "no" });
  } else if (key === "satzung" || key === "alt2016") {
    channels.push({ id: "einwurf", status: "best" }, { id: "fax", status: "ok" }, { id: "email", status: hasEmail ? "ok" : "ok" }, { id: "button", status: hasBtn ? "ok" : "ok" });
  } else {
    channels.push({ id: "button", status: hasBtn || cat.btn ? "best" : "ok" }, { id: "email", status: "best" }, { id: "fax", status: "ok" },
      { id: "brief", status: "ok" }, { id: "einwurf", status: "ok" });
  }
  return { level, key, points, channels };
}
