import { EN_STRINGS } from "./en.js?v=202612071501";

// localStorage can throw (blocked storage, private mode) – never let that stop the app.
export const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
};

export const STRINGS = {
  zh: {
    tagline: "德国合同快速解约：生成解约信 · 导出 PDF / Email · 查找解约地址 · 告诉你要不要寄挂号信",
    privacy: "所有数据仅在你的浏览器中处理，不会上传到任何服务器。",
    s1: "① 选择合同类型", s2: "② 选择服务商 / 收件人", s3: "③ 你的信息与合同信息", s4: "④ 解约期限计算", s5: "结果",
    searchPh: "输入公司名称，例如 Telekom、McFIT、Vattenfall…",
    noLocal: "内置数据库中没有找到。点击下方“联网搜索”自动查找地址。",
    online: "🔎 联网搜索解约地址", searching: "搜索中…",
    recipient: "收件人（可编辑）", recName: "收件人名称（可多行）", recStreet: "街道 / Postfach", recZip: "邮编", recCity: "城市",
    recEmail: "解约邮箱", recFax: "传真", recUrl: "在线解约页面",
    checkInvoice: "⚠️ 地址会变化：请务必与你最近的账单 / 合同确认书上的地址核对，以那里为准。",
    conf_official: "官方来源", conf_community: "第三方来源（未经官方确认）", verified: "核实于",
    sources: "来源", useThis: "使用此结果", openSite: "打开",
    you: "你的信息", name: "姓名", street: "街道门牌", zip: "邮编", city: "城市", email: "你的 Email",
    contract: "合同信息", ctype: "解约方式", t_ord: "普通解约（按期）", t_ao: "特别解约（Sonderkündigung）", t_wd: "撤回（14天内 Widerruf）",
    reason: "原因", reasonDate: "相关日期（通知日/搬家日/事件日）", newAddress: "新地址", customReason: "原因说明",
    otherBeitragsNo: "已缴费者的 Beitragsnummer", payoutIban: "退款 IBAN",
    options: "附加内容", o_confirm: "要求书面确认收到及合同结束日期", o_noads: "拒绝挽留电话 / 广告", o_sepa: "合同结束时撤销 SEPA 扣款授权",
    o_gdpr: "合同结束后要求删除个人数据（DSGVO Art.17）", o_porting: "携号转网（保留号码）", o_hardware: "询问设备退还方式",
    o_meter: "说明将另行提供电表读数 / 寄送结算单", o_payout: "余额退款到其他账户", o_handover: "请求约定交房 / 预检时间",
    o_deposit: "押金退还账户", o_zeugnis: "要求开具工作证明（qualifiziertes Zeugnis）",
    extra: "补充说明（可选）", remember: "在本机记住我的个人信息",
    calcStart: "合同开始日期", calcMin: "最低期限（月）", calcNotice: "通知期", calcRenew: "到期后", r_monthly: "按月续约", r_yearly: "按年续约", r_none: "无固定期限",
    u_day: "天", u_week: "周", u_month: "月", grund: "基本供应（Grundversorgung）", probezeit: "仍在试用期",
    calcResult: "最早结束日期", anytime: "随时可发", sendBy: "最晚送达日期", daysLeft: "剩余天数", useDate: "解约生效日期（写入信中）", endManual: "或手动指定日期",
    calcEstimate: "（估算：请填写合同开始日期以获得准确结果）",
    v_red: "必须寄亲笔签名的纸质原件", v_amber: "建议寄签名信件 / 保留送达凭证", v_green: "Email / PDF 即可，无需挂号信",
    v_gkv: "公立医保无需解约", v_rundfunk: "使用官方在线表格或签名信件",
    ch_button: "在线解约按钮 / 账户", ch_email: "Email", ch_fax: "传真（保留发送报告）", ch_brief: "普通信件",
    ch_einwurf: "Einwurf-Einschreiben（投递挂号信）", ch_rueckschein: "Einschreiben mit Rückschein（回执挂号信）", ch_bote: "当面递交 / 证人送达",
    st_best: "推荐", st_ok: "可以", st_no: "无效",
    preview: "解约信预览（可直接编辑）", pdf: "⬇️ 下载 PDF", mail: "📧 发送 Email", copy: "📋 复制全文", print: "🖨️ 打印", ics: "📅 添加提醒",
    copied: "已复制！", mailNote: "点“发送 Email”会打开你的邮箱，收件人、主题和完整解约信已经填好，检查后点发送即可。邮件正文本身就是有效的解约声明，不需要附件。",
    sendTo: "收件人", gmail: "用 Gmail 网页版发送", outlook: "用 Outlook.com 发送", sharePdf: "📤 分享 PDF（可附到邮件）",
    mailLong: "解约信太长，邮件程序可能截断：全文已复制到剪贴板，请在邮件正文中粘贴（Ctrl/⌘+V）。", mailLongCopy: "解约信太长：请先点“复制全文”，再粘贴到邮件正文。",
    pdfLib: "PDF 组件未加载（离线？），请刷新页面。", needName: "请先在“你的信息”里填写姓名——没有署名的解约无效。", pdfChars: "PDF 标准字体不支持中文/表情等字符，已替换为“?”。请用拉丁字母填写姓名和地址。",
    needEmail: "没有找到这家公司的解约邮箱。请在上面“收件人”里填写邮箱（查看账单或合同确认邮件），或者下载 PDF 邮寄 / 使用在线解约页面。",
    fillEmail: "📧 填写收件邮箱后发送", pdfSign: "⬇️ 下载 PDF（打印 → 亲笔签名 → 寄出）",
    redSend: "此合同不能用 Email 解约：下载 PDF，打印并亲笔签名后，用挂号信寄出（德国用 Einwurf-Einschreiben）或当面递交。",
    amberSend: "可以先发 Email 留底，但更稳妥的做法是同时把签名信件用挂号信寄出。",
    noMailSend: "这类合同不接受 Email：请使用官方在线表格，或下载 PDF 签名后邮寄。",
    signTitle: "电子签名（可选，仅用于 Textform）", signClear: "清除", signNote: "法定书面形式（租房、劳动合同）必须打印后用笔亲手签名——电子签名、扫描签名无效。",
    after: "寄出后", after1: "保存证据：邮件截图/发送记录、传真发送报告、挂号信凭条和投递记录。", after2: "2 周内未收到确认：在截止日前用另一种方式再发一次。", after3: "检查银行账户：合同结束后若仍被扣款，可在 8 周内退回 SEPA 扣款。",
    settings: "设置", close: "关闭", proxy: "CORS 代理地址（留空 = 使用内置代理）",
    settingsNote: "完全可选：不填也能正常生成 PDF 和发送 Email。代理用于从官网 Impressum / Kündigung 页面自动提取地址。",
    m_wikidata: "Wikidata：官网", m_proxy: "官网页面提取（代理）", m_links: "手动搜索链接",
    noProxy: "未配置代理——在设置中添加 Worker 地址即可自动提取官网上的地址。",
    found: "找到", nothing: "没有找到结果", disclaimer: "本工具不构成法律建议。法律信息截至 2026 年 12 月，请自行核实重要期限。",
    pickCat: "请先选择合同类型", stepHint: "填写越完整，信件越准确。没有的编号可以留空。",
    coTenants: "其他租客（每行一人，所有人都必须签名）", supplyAddress: "供电地址", rentalAddress: "租住地址（街道、楼层、位置）",
    customerNo: "客户编号", contractNo: "合同编号", phoneNo: "电话号码", meterNo: "电表编号", memberNo: "会员编号", policyNo: "保单号",
    plate: "车牌号", iban: "IBAN", beitragsNo: "广播费编号", personnelNo: "员工编号", cardNo: "卡号", accountEmail: "账户邮箱",
    subjectOverride: "合同名称（可选，如“Tarif MagentaMobil M”）", onlineOnly: "该服务只能在线取消，无需写信。", goCancel: "前往取消页面 →"
  },
  de: {
    tagline: "Verträge in Deutschland schnell kündigen: Kündigungsschreiben · PDF / E-Mail · Kündigungsadresse finden · Einschreiben nötig oder nicht?",
    privacy: "Alle Daten werden nur in deinem Browser verarbeitet und nirgends hochgeladen.",
    s1: "① Vertragsart wählen", s2: "② Anbieter / Empfänger", s3: "③ Deine Daten & Vertragsdaten", s4: "④ Kündigungsfrist berechnen", s5: "Ergebnis",
    searchPh: "Anbieter eingeben, z. B. Telekom, McFIT, Vattenfall …",
    noLocal: "Nicht in der Datenbank. Mit „Online suchen“ die Adresse automatisch finden.",
    online: "🔎 Kündigungsadresse online suchen", searching: "Suche läuft …",
    recipient: "Empfänger (bearbeitbar)", recName: "Empfänger (mehrzeilig)", recStreet: "Straße / Postfach", recZip: "PLZ", recCity: "Ort",
    recEmail: "Kündigungs-E-Mail", recFax: "Fax", recUrl: "Online-Kündigung",
    checkInvoice: "⚠️ Adressen ändern sich: Vergleiche mit deiner letzten Rechnung / Vertragsbestätigung – die dortige Angabe hat Vorrang.",
    conf_official: "Offizielle Quelle", conf_community: "Drittquellen (nicht offiziell bestätigt)", verified: "geprüft",
    sources: "Quellen", useThis: "Übernehmen", openSite: "Öffnen",
    you: "Deine Daten", name: "Name", street: "Straße Nr.", zip: "PLZ", city: "Ort", email: "Deine E-Mail",
    contract: "Vertragsdaten", ctype: "Art der Kündigung", t_ord: "Ordentlich (fristgerecht)", t_ao: "Außerordentlich (Sonderkündigung)", t_wd: "Widerruf (14 Tage)",
    reason: "Grund", reasonDate: "Datum (Schreiben / Umzug / Ereignis)", newAddress: "Neue Anschrift", customReason: "Begründung",
    otherBeitragsNo: "Beitragsnummer des Beitragszahlers", payoutIban: "IBAN für Erstattung",
    options: "Zusätze", o_confirm: "Schriftliche Bestätigung inkl. Vertragsende anfordern", o_noads: "Rückgewinnungsanrufe / Werbung untersagen", o_sepa: "SEPA-Mandat zum Vertragsende widerrufen",
    o_gdpr: "Datenlöschung nach Vertragsende (Art. 17 DSGVO)", o_porting: "Rufnummernmitnahme", o_hardware: "Rücksendung Leihgeräte erfragen",
    o_meter: "Zählerstand folgt / Schlussrechnung", o_payout: "Restguthaben auf anderes Konto", o_handover: "Termin für Übergabe / Vorabnahme",
    o_deposit: "Konto für Kautionsrückzahlung", o_zeugnis: "Qualifiziertes Arbeitszeugnis anfordern",
    extra: "Ergänzung (optional)", remember: "Meine Daten auf diesem Gerät speichern",
    calcStart: "Vertragsbeginn", calcMin: "Mindestlaufzeit (Monate)", calcNotice: "Kündigungsfrist", calcRenew: "Danach", r_monthly: "monatlich", r_yearly: "jährlich", r_none: "unbefristet",
    u_day: "Tage", u_week: "Wochen", u_month: "Monate", grund: "Grundversorgung", probezeit: "In der Probezeit",
    calcResult: "Frühestes Vertragsende", anytime: "jederzeit", sendBy: "Spätester Zugang", daysLeft: "Tage übrig", useDate: "Kündigungstermin (im Schreiben)", endManual: "oder Datum selbst wählen",
    calcEstimate: "(Schätzung – Vertragsbeginn eintragen für genaues Ergebnis)",
    v_red: "Unterschriebenes Papieroriginal erforderlich", v_amber: "Unterschriebener Brief / Zugangsnachweis empfohlen", v_green: "E-Mail / PDF genügt – kein Einschreiben nötig",
    v_gkv: "GKV: keine Kündigung nötig", v_rundfunk: "Online-Formular oder unterschriebener Brief",
    ch_button: "Kündigungsbutton / Online-Konto", ch_email: "E-Mail", ch_fax: "Fax (mit Sendebericht)", ch_brief: "Einfacher Brief",
    ch_einwurf: "Einwurf-Einschreiben", ch_rueckschein: "Einschreiben mit Rückschein", ch_bote: "Persönlich / per Bote mit Zeuge",
    st_best: "empfohlen", st_ok: "möglich", st_no: "unwirksam",
    preview: "Vorschau (direkt bearbeitbar)", pdf: "⬇️ PDF herunterladen", mail: "📧 E-Mail senden", copy: "📋 Text kopieren", print: "🖨️ Drucken", ics: "📅 Erinnerung",
    copied: "Kopiert!", mailNote: "„E-Mail senden“ öffnet dein Mailprogramm mit Empfänger, Betreff und vollständigem Kündigungstext – prüfen und abschicken. Die E-Mail selbst ist die Kündigung, ein Anhang ist nicht nötig.",
    sendTo: "An", gmail: "Mit Gmail senden", outlook: "Mit Outlook.com senden", sharePdf: "📤 PDF teilen (als Mail-Anhang)",
    mailLong: "Der Text ist für einen Mail-Link zu lang: Er wurde in die Zwischenablage kopiert – bitte in die E-Mail einfügen (Strg/⌘+V).", mailLongCopy: "Der Text ist zu lang: bitte erst „Text kopieren“ und dann in die E-Mail einfügen.",
    pdfLib: "PDF-Bibliothek nicht geladen (offline?) – bitte Seite neu laden.", needName: "Bitte zuerst deinen Namen unter „Deine Daten“ eintragen – eine Kündigung ohne Namen ist unwirksam.", pdfChars: "Die PDF-Schrift unterstützt keine chinesischen Zeichen/Emojis – sie wurden durch „?“ ersetzt. Bitte Namen und Adresse in lateinischer Schrift eingeben.",
    needEmail: "Für diesen Anbieter ist keine Kündigungs-E-Mail bekannt. Trage oben unter „Empfänger“ eine Adresse ein (siehe Rechnung/Vertragsbestätigung) oder nutze PDF per Post bzw. die Online-Kündigung.",
    fillEmail: "📧 Empfänger-E-Mail eintragen", pdfSign: "⬇️ PDF (drucken → unterschreiben → senden)",
    redSend: "Keine Kündigung per E-Mail möglich: PDF herunterladen, ausdrucken, eigenhändig unterschreiben und per Einschreiben (in DE: Einwurf-Einschreiben) senden oder persönlich übergeben.",
    amberSend: "Eine E-Mail ist als Vorab-Info möglich, sicherer ist zusätzlich der unterschriebene Brief per Einschreiben.",
    noMailSend: "E-Mail wird hier nicht akzeptiert: offizielles Online-Formular nutzen oder PDF unterschreiben und per Post senden.",
    signTitle: "Unterschrift zeichnen (optional, nur für Textform)", signClear: "Löschen", signNote: "Bei gesetzlicher Schriftform (Miete, Arbeit) ausdrucken und mit Stift unterschreiben – digitale/gescannte Unterschriften sind unwirksam.",
    after: "Nach dem Versand", after1: "Nachweise aufbewahren: gesendete E-Mail, Fax-Sendebericht, Einlieferungsbeleg und Sendungsverfolgung.", after2: "Nach 2 Wochen keine Bestätigung? Vor Fristende auf anderem Weg erneut senden.", after3: "Kontoauszüge prüfen: Unberechtigte SEPA-Lastschriften kannst du 8 Wochen lang zurückgeben.",
    settings: "Einstellungen", close: "Schließen", proxy: "CORS-Proxy-URL (leer = eingebauter Proxy)",
    settingsNote: "Komplett optional – PDF und E-Mail funktionieren ohne. Der Proxy liest Impressum/Kündigungsseiten der Anbieter aus.",
    m_wikidata: "Wikidata: Website", m_proxy: "Website auslesen (Proxy)", m_links: "Suchlinks",
    noProxy: "Kein Proxy eingerichtet – Worker-URL in den Einstellungen eintragen, um Adressen automatisch von der Website zu lesen.",
    found: "Gefunden", nothing: "Keine Ergebnisse", disclaimer: "Keine Rechtsberatung. Rechtsstand Dezember 2026 – wichtige Fristen bitte selbst prüfen.",
    pickCat: "Bitte zuerst die Vertragsart wählen", stepHint: "Je vollständiger, desto besser das Schreiben. Unbekannte Nummern leer lassen.",
    coTenants: "Weitere Mieter (eine Person pro Zeile – alle müssen unterschreiben)", supplyAddress: "Lieferanschrift", rentalAddress: "Mietobjekt (Straße, Etage, Lage)",
    customerNo: "Kundennummer", contractNo: "Vertragsnummer", phoneNo: "Rufnummer", meterNo: "Zählernummer", memberNo: "Mitgliedsnummer", policyNo: "Versicherungsnummer",
    plate: "Kennzeichen", iban: "IBAN", beitragsNo: "Beitragsnummer", personnelNo: "Personalnummer", cardNo: "Kartennummer", accountEmail: "Konto-E-Mail",
    subjectOverride: "Vertragsbezeichnung (optional, z. B. „Tarif MagentaMobil M“)", onlineOnly: "Dieser Dienst wird nur online gekündigt – kein Schreiben nötig.", goCancel: "Zur Kündigungsseite →"
  }
};

STRINGS.en = EN_STRINGS;

// Austria / Switzerland additions
Object.assign(STRINGS.zh, {
  tagline: "德国 · 奥地利 · 瑞士合同快速解约：生成解约信 · 导出 PDF / Email · 查找解约地址 · 告诉你要不要寄挂号信",
  country: "国家", t_wd_at: "撤回 Rücktritt（14天）",
  ch_einschreiben: "挂号信（Einschreiben）", ch_apost: "A-Post Plus（可追踪平信）",
  v_noletter: "无需写信：随住所注销自动结束", v_kvg: "签名信，须在11月30日前送达", v_utility: "向当地供应公司注销即可",
  noLetterHint: "不需要寄解约信。下面的信件仅在你收到错误账单时使用。",
  phoneOnly: "该商家只接受电话、聊天或门店解约，不接受信件/Email。请保存确认记录。",
  kvgSend: "下载 PDF，亲笔签名，用挂号信或 A-Post Plus 寄出——必须在11月30日前送达保险公司。"
});
Object.assign(STRINGS.de, {
  tagline: "Verträge in Deutschland, Österreich und der Schweiz schnell kündigen: Kündigungsschreiben · PDF / E-Mail · Kündigungsadresse finden · Einschreiben nötig oder nicht?",
  country: "Land", t_wd_at: "Rücktritt (14 Tage)",
  ch_einschreiben: "Einschreiben", ch_apost: "A-Post Plus (mit Sendungsverfolgung)",
  v_noletter: "Kein Schreiben nötig – endet mit der Abmeldung", v_kvg: "Unterschriebener Brief, Eingang bis 30. November", v_utility: "Abmeldung beim lokalen Werk genügt",
  noLetterHint: "Kein Kündigungsschreiben nötig. Das Schreiben unten nur verwenden, falls trotzdem eine Rechnung kommt.",
  phoneOnly: "Dieser Anbieter akzeptiert nur Kündigung per Telefon, Chat oder im Shop – keine Briefe/E-Mails. Bestätigung aufbewahren.",
  kvgSend: "PDF herunterladen, unterschreiben und per Einschreiben oder A-Post Plus senden – Eingang beim Versicherer bis 30. November."
});
Object.assign(STRINGS.en, {
  tagline: "Cancel contracts in Germany, Austria and Switzerland: cancellation letter · PDF / e-mail · find the address · do you need registered mail?",
  title: "Kündigungshelfer – cancel contracts in Germany, Austria & Switzerland",
  country: "Country", t_wd_at: "Withdrawal / Rücktritt (14 days)",
  ch_einschreiben: "Registered mail (Einschreiben)", ch_apost: "A-Post Plus (tracked letter)",
  v_noletter: "No letter needed – ends when you deregister", v_kvg: "Signed letter, must arrive by 30 November", v_utility: "Just deregister with the local utility",
  noLetterHint: "No cancellation letter needed. Use the letter below only if you still get a bill.",
  phoneOnly: "This provider only accepts cancellation by phone, chat or in a shop – no letters or e-mails. Keep the confirmation.",
  kvgSend: "Download the PDF, sign it and send it by registered mail or A-Post Plus – it must reach the insurer by 30 November."
});
STRINGS.zh.title = "Kündigungshelfer – 德国 · 奥地利 · 瑞士合同快速解约";
STRINGS.de.title = "Kündigungshelfer – Verträge in DE, AT und CH schnell kündigen";
STRINGS.zh.germanLetter = "解约信使用德语，这是德国、奥地利和瑞士德语区公司通用的做法。";
STRINGS.de.germanLetter = "";

const LANGS = ["zh", "de", "en"];
const urlLang = new URLSearchParams(location.search).get("lang");
const nav = (navigator.language || "").toLowerCase();
let lang = LANGS.includes(urlLang) ? urlLang
  : store.get("kh_lang") || (nav.startsWith("zh") ? "zh" : nav.startsWith("de") ? "de" : "en");
if (!LANGS.includes(lang)) lang = "en";
export const getLang = () => lang;
export function setLang(l) {
  lang = LANGS.includes(l) ? l : "en";
  store.set("kh_lang", lang);
  document.documentElement.lang = { zh: "zh-CN", de: "de", en: "en" }[lang];
  document.title = STRINGS[lang].title;
}
const fallback = () => (lang === "zh" ? STRINGS.zh : STRINGS.de);
export const t = (k) => STRINGS[lang][k] ?? fallback()[k] ?? k;
export const L = (obj) => (obj ? obj[lang] ?? obj.de ?? obj.zh ?? "" : "");
