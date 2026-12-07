// Delivery-method verdict for Austria and Switzerland (Germany: see rules.js).
// Returns { level, key, titleKey?, noLetter?, channels } and pushes explanation points via p(zh, de, en).

export function dachVerdict(cat, form, cc, p) {
  const at = cc === "at";
  if (form === "noletter") {
    p(...(at
      ? ["ORF-Beitrag 按主要住所自动收取：在户籍处注销主要住所即可，不需要写解约信。", "Der ORF-Beitrag hängt am Hauptwohnsitz: Abmeldung beim Meldeamt genügt, kein Kündigungsschreiben nötig.", "The ORF fee follows your main residence: deregistering it at the registration office is enough – no cancellation letter."]
      : ["Serafe 按居民登记自动收取：向市镇（Einwohnerkontrolle）申报迁出即可，不需要写解约信。", "Serafe richtet sich nach dem Einwohnerregister: Wegzug bei der Einwohnerkontrolle melden genügt, kein Kündigungsschreiben nötig.", "Serafe follows the residents’ register: reporting your move to the municipality is enough – no cancellation letter."]));
    p("如果仍收到账单：写信或在线联系收费机构，附上迁出证明。", "Kommt trotzdem eine Rechnung: Inkassostelle mit Abmeldebestätigung kontaktieren.", "If a bill still arrives: contact the collection office with your deregistration certificate.");
    return { level: "green", key: "noletter", titleKey: "v_noletter", noLetter: true, channels: [] };
  }

  if (form === "schrift") {
    if (at) {
      p("§33 MRG：租客须以书面形式（亲笔签名）或通过法院解约。Email、WhatsApp、未签名的 PDF 无效。所有租客都应签名。",
        "§33 MRG: Mieter kündigen schriftlich mit eigenhändiger Unterschrift oder gerichtlich. E-Mail, WhatsApp oder ein unsigniertes PDF sind unwirksam. Alle Mieter sollten unterschreiben.",
        "§33 MRG: tenants cancel in writing with a handwritten signature or through the court. E-mail, WhatsApp or an unsigned PDF are invalid. All tenants should sign.");
    } else {
      p("Art. 266l OR：须书面形式并亲笔签名，Email 无效。合同上所有租客都要签名；家庭住房还须配偶明确同意（Art. 266m OR）。",
        "Art. 266l OR: schriftlich mit eigenhändiger Unterschrift, E-Mail ist ungültig. Alle Mieter im Vertrag unterschreiben; bei der Familienwohnung braucht es die ausdrückliche Zustimmung des Ehegatten (Art. 266m OR).",
        "Art. 266l OR: in writing with a handwritten signature; e-mail is invalid. All tenants on the lease sign; for a family home the spouse must expressly consent (Art. 266m OR).");
      p("挂号信一般在可到邮局领取时即视为送达，而不是等到7天领取期结束——但仍请尽早寄出。",
        "Ein Einschreiben gilt in der Regel als zugegangen, sobald es auf der Post abgeholt werden kann – nicht erst nach Ablauf der 7-tägigen Abholfrist. Trotzdem früh senden.",
        "A registered letter usually counts as received as soon as it can be collected at the post office – not only after the 7-day collection period. Still, send early.");
    }
    p("你需要证明对方在期限前收到：寄挂号信（Einschreiben），或当面递交并请对方在副本上签收。",
      "Du musst den rechtzeitigen Zugang beweisen: per Einschreiben senden oder persönlich übergeben und den Empfang auf einer Kopie bestätigen lassen.",
      "You must prove it arrived in time: send it by registered mail, or hand it over and have receipt confirmed on a copy.");
    return { level: "red", key: "schriftform", channels: [
      { id: "einschreiben", status: "best" }, { id: "bote", status: "best" }, { id: "brief", status: "ok" },
      { id: "email", status: "no" }, { id: "fax", status: "no" }, { id: "button", status: "no" }] };
  }

  if (form === "agb") {
    p("奥地利消费者合同：格式条款可以要求书面形式（亲笔签名），但不能要求更严格的形式或特殊送达方式（§6 Abs 1 Z 4 KSchG）。在奥地利，“书面”原则上指亲笔签名。",
      "Österreich: AGB dürfen für die Kündigung Schriftform (eigenhändige Unterschrift) verlangen, aber keine strengere Form und keine besonderen Zugangserfordernisse (§6 Abs 1 Z 4 KSchG). „Schriftlich“ heißt grundsätzlich mit Unterschrift.",
      "Austria: standard terms may require written form (handwritten signature) for cancellation, but nothing stricter and no special delivery requirements (§6(1) Z 4 KSchG). “Written” generally means signed.");
    p("最稳妥：打印、签名后用挂号信寄出。如果合同或商家明确接受 Email / 在线表单，也可以用——请保存确认。没有奥地利版“解约按钮”。",
      "Am sichersten: ausdrucken, unterschreiben, eingeschrieben senden. Akzeptiert der Anbieter laut AGB E-Mail oder Online-Formular, geht auch das – Bestätigung aufbewahren. Einen gesetzlichen Kündigungsbutton gibt es in Österreich nicht.",
      "Safest: print, sign and send by registered mail. If the provider’s terms accept e-mail or an online form, that works too – keep the confirmation. Austria has no statutory cancellation button.");
    p("要求书面确认。1–2 周内没有回复时，在期限前再发一次。",
      "Schriftliche Bestätigung verlangen. Kommt binnen 1–2 Wochen keine, vor Fristende erneut senden.",
      "Ask for written confirmation. If none arrives within 1–2 weeks, send again before the deadline.");
    return { level: "amber", key: "at_agb", channels: [
      { id: "einschreiben", status: "best" }, { id: "brief", status: "ok" }, { id: "email", status: "ok" },
      { id: "button", status: "ok" }, { id: "fax", status: "ok" }] };
  }

  if (form === "formfrei" || form === "ch_arbeit") {
    p(at ? "奥地利劳动法对辞职没有形式要求，但合同或集体合同常约定书面形式——此时 Email/WhatsApp 无效。"
         : "瑞士劳动法对辞职没有形式要求（Art. 335 OR），但劳动合同通常约定书面形式——此时只有亲笔签名信有效。",
      at ? "Gesetzlich ist die Arbeitnehmerkündigung formfrei, aber Arbeits- oder Kollektivvertrag verlangen oft Schriftform – dann sind E-Mail/WhatsApp unwirksam."
         : "Gesetzlich ist die Kündigung formfrei (Art. 335 OR), Arbeitsverträge verlangen aber meist Schriftform – dann zählt nur ein eigenhändig unterschriebener Brief.",
      at ? "By law resignation needs no particular form, but employment or collective agreements often require writing – then e-mail/WhatsApp are invalid."
         : "By law resignation needs no particular form (Art. 335 OR), but employment contracts usually require writing – then only a hand-signed letter counts.");
    p("推荐：当面递交签名信并请雇主在副本上签收，或寄挂号信。期限从对方收到时开始计算。",
      "Empfehlung: unterschriebenen Brief übergeben und Empfang auf einer Kopie quittieren lassen oder eingeschrieben senden. Die Frist läuft ab Zugang.",
      "Recommended: hand over a signed letter and get receipt confirmed on a copy, or send it registered. The notice period runs from receipt.");
    return { level: "amber", key: at ? "at_arbeit" : "ch_arbeit", channels: [
      { id: "bote", status: "best" }, { id: "einschreiben", status: "best" }, { id: "email", status: "ok" }] };
  }

  if (form === "satzung") {
    p("退会方式由章程决定。章程要求书面时须亲笔签名。", "Der Austritt richtet sich nach den Statuten. Verlangen sie Schriftform, ist eine Unterschrift nötig.", "Leaving is governed by the statutes. If they require writing, a signature is needed.");
    p("不确定时：打印、签名，用挂号信寄出，可同时发 Email。", "Im Zweifel: ausdrucken, unterschreiben, eingeschrieben senden – zusätzlich per E-Mail.", "If in doubt: print, sign, send by registered mail – and additionally by e-mail.");
    return { level: "amber", key: "satzung", channels: [
      { id: "einschreiben", status: "best" }, { id: "brief", status: "ok" }, { id: "email", status: "ok" }] };
  }

  // ---- Switzerland ----
  if (form === "ch_text") {
    p("修订后的 VVG（2022年起，也适用于旧合同）允许以可留存文字证明的方式解约：Email 有效，不需要签名或挂号信。",
      "Seit der VVG-Revision (2022, auch für ältere Verträge) genügt jede Form, die den Nachweis durch Text ermöglicht: E-Mail ist gültig, keine Unterschrift und kein Einschreiben nötig.",
      "Since the VVG revision (2022, also for older contracts) any form that allows proof by text is enough: e-mail is valid – no signature or registered mail needed.");
    p("关键是保险公司在期限前收到：要求确认；临近截止日时另寄挂号信。",
      "Entscheidend ist der Eingang vor Fristablauf: Bestätigung verlangen; kurz vor Fristende zusätzlich eingeschrieben senden.",
      "What matters is that the insurer receives it before the deadline: ask for confirmation; close to the deadline also send it registered.");
    return { level: "green", key: "ch_text", channels: [
      { id: "email", status: "best" }, { id: "button", status: "ok" }, { id: "einschreiben", status: "ok" }, { id: "brief", status: "ok" }] };
  }

  if (form === "ch_kvg") {
    p("基本险（KVG）：解约信必须在11月30日前送达保险公司（邮戳不算），否则只能明年再换。",
      "Grundversicherung (KVG): Die Kündigung muss spätestens am 30. November beim Versicherer eintreffen – der Poststempel zählt nicht. Sonst ist der Wechsel erst ein Jahr später möglich.",
      "Basic insurance (KVG): the cancellation must reach the insurer by 30 November – the postmark doesn’t count. Otherwise you can only switch a year later.");
    p("寄亲笔签名的信，用挂号信或 A-Post Plus（可追踪），并提前一周寄出。先拿到新保险公司的接受确认；有欠费催款时不能换。附加险（VVG）不受影响，需单独处理。",
      "Unterschriebenen Brief per Einschreiben oder A-Post Plus senden, am besten eine Woche vorher. Erst die Aufnahmebestätigung der neuen Kasse abwarten; bei gemahnten Ausständen ist kein Wechsel möglich. Zusatzversicherungen (VVG) bleiben bestehen und werden separat gekündigt.",
      "Send a signed letter by registered mail or A-Post Plus, ideally a week early. Wait for the new insurer’s acceptance first; outstanding reminded debts block the switch. Supplementary insurance (VVG) stays and is cancelled separately.");
    return { level: "amber", key: "ch_kvg", titleKey: "v_kvg", channels: [
      { id: "einschreiben", status: "best" }, { id: "apost", status: "best" }, { id: "brief", status: "ok" }, { id: "button", status: "ok" }] };
  }

  if (form === "ch_utility") {
    p("瑞士家庭用户不能换电力/燃气供应商，所以没有“解约”，只需在搬出时向当地供应公司注销并报告电表读数。",
      "Haushalte können Strom/Gas nicht frei wählen – es gibt keine Kündigung, nur die Abmeldung beim lokalen Werk beim Auszug mit Zählerstand.",
      "Households can’t switch electricity/gas supplier – there is no cancellation, only deregistration with the local utility when moving out, with the meter reading.");
    p("多数供应公司提供在线表格；Email 或信件也可以。", "Meist gibt es ein Online-Formular; E-Mail oder Brief gehen auch.", "Most utilities offer an online form; e-mail or letter also work.");
    return { level: "green", key: "ch_utility", titleKey: "v_utility", channels: [
      { id: "button", status: "best" }, { id: "email", status: "ok" }, { id: "brief", status: "ok" }] };
  }

  // ch_agb (default Switzerland)
  p("瑞士没有类似德国的 Textform 保护：合同没有规定形式时 Email 也有效；若条款写明“schriftlich”，只有亲笔签名的信（或合格电子签名）有效（Art. 16/13/14 OR），扫描件 Email 有风险。",
    "Keine Textform-Regel wie in Deutschland: Ohne Formvorschrift genügt eine E-Mail; verlangen die AGB „schriftlich“, zählt nur ein eigenhändig unterschriebener Brief bzw. eine qualifizierte E-Signatur (Art. 16/13/14 OR) – ein Scan per E-Mail ist riskant.",
    "No text-form rule like Germany: without a form requirement an e-mail is fine; if the terms say “schriftlich”, only a hand-signed letter or qualified e-signature counts (Art. 16/13/14 OR) – a scanned letter by e-mail is risky.");
  p("最稳妥：签名信用挂号信或 A-Post Plus 寄出。有些商家只接受电话/在线解约（如 Sunrise）——保存确认记录。",
    "Am sichersten: unterschriebener Brief per Einschreiben oder A-Post Plus. Manche Anbieter akzeptieren nur Telefon/Online (z. B. Sunrise) – Bestätigung aufbewahren.",
    "Safest: a signed letter by registered mail or A-Post Plus. Some providers only accept phone/online cancellation (e.g. Sunrise) – keep the confirmation.");
  return { level: "amber", key: "ch_agb", channels: [
    { id: "einschreiben", status: "best" }, { id: "apost", status: "ok" }, { id: "button", status: "ok" }, { id: "email", status: "ok" }, { id: "brief", status: "ok" }] };
}
