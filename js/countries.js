// Austria / Switzerland: per-country overrides of the German base data in data.js.
// Each override is merged into the German category (name/tips are merged per language).
//
// form values used here (see rules.js → verdict):
//   "agb"        AT consumer contract: terms may require Schriftform (signed letter), not more (§6 Abs 1 Z 4 KSchG)
//   "formfrei"   AT employment: no legal form, signed letter recommended
//   "ch_agb"     CH contract: no legal form, but "schriftlich" in the terms means signed letter (Art. 16/13 OR)
//   "ch_text"    CH insurance: text form (e-mail) allowed since the VVG revision (1.1.2022)
//   "ch_kvg"     CH basic health insurance (KVG): signed letter, must arrive by 30 Nov
//   "ch_utility" CH electricity/gas: no free supplier choice, just deregister with the local utility
//   "ch_arbeit"  CH employment: no legal form, contracts usually require writing
//   "noletter"   no letter needed at all (ORF-Beitrag, Serafe)
//   "schrift"    signed paper original required (rent)
//   "satzung"    club statutes decide
import { CATEGORIES } from "./data.js?v=202612071143";

export const COUNTRIES = {
  de: { flag: "🇩🇪", name: { zh: "德国", de: "Deutschland", en: "Germany" } },
  at: { flag: "🇦🇹", name: { zh: "奥地利", de: "Österreich", en: "Austria" } },
  ch: { flag: "🇨🇭", name: { zh: "瑞士", de: "Schweiz", en: "Switzerland" } }
};

const T = (zh, de, en) => ({ zh, de, en });

const AT = {
  mobilfunk: {
    form: "agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 24, renewal: "none", reasons: ["preis", "tod", "custom"],
    tips: T("奥地利（§135 TKG 2021）：最低期限最长24个月，期满后合同不定期延续，可提前1个月解约。携号转网是法定权利。运营商的格式条款可以要求签名书面形式（不能更严）。",
      "Österreich (§135 TKG 2021): Mindestvertragsdauer höchstens 24 Monate, danach unbefristet mit 1 Monat Frist kündbar. Rufnummernmitnahme ist gesetzlich garantiert. Die AGB dürfen Schriftform (Unterschrift) verlangen, aber nichts Strengeres.",
      "Austria (§135 TKG 2021): minimum term at most 24 months, afterwards open-ended and cancellable with 1 month’s notice. Number porting is a legal right. The terms may require written form (signed letter), but nothing stricter.")
  },
  internet: {
    form: "agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 24, renewal: "none", reasons: ["preis", "tod", "custom"],
    tips: T("与手机合同相同（§135 TKG 2021）：最低期限后提前1个月解约。记得归还路由器等租用设备。",
      "Wie Handyvertrag (§135 TKG 2021): nach der Mindestvertragsdauer mit 1 Monat Frist kündbar. Leihgeräte (Router) zurückgeben.",
      "Same as mobile (§135 TKG 2021): after the minimum term, cancel with 1 month’s notice. Return rented devices (router).")
  },
  strom: {
    form: "agb", btn: false, notice: { value: 2, unit: "week" }, minTerm: 0, renewal: "none", reasons: ["preis", "umzug", "tod", "custom"],
    tips: T("换供应商时，新供应商会替你办理（Lieferantenwechsel，约3周）。不定期合同通常可提前2–4周解约，具体看合同；有绑定期的合同按约定。涨价时有特别解约权。",
      "Beim Lieferantenwechsel erledigt der neue Lieferant die Kündigung (ca. 3 Wochen). Unbefristete Verträge meist mit 2–4 Wochen Frist kündbar – maßgeblich sind die AGB; bei Bindung gilt die vereinbarte Laufzeit. Bei Preiserhöhung: Sonderkündigungsrecht.",
      "When you switch supplier, the new supplier handles the cancellation (about 3 weeks). Open-ended contracts can usually be cancelled with 2–4 weeks’ notice – check the terms; contracts with a commitment run until it ends. Price increase: special right of cancellation.")
  },
  gas: {
    form: "agb", btn: false, notice: { value: 2, unit: "week" }, minTerm: 0, renewal: "none", reasons: ["preis", "umzug", "tod", "custom"],
    tips: T("与电费相同：新供应商代办解约；通常2–4周通知期，以合同为准。",
      "Wie Strom: der neue Lieferant kündigt für dich; meist 2–4 Wochen Frist laut AGB.",
      "Same as electricity: the new supplier cancels for you; usually 2–4 weeks’ notice according to the terms.")
  },
  fitness: {
    form: "agb", btn: false, notice: { value: 2, unit: "month" }, minTerm: 12, renewal: "yearly", renewalMonths: 6, reasons: ["preis", "tod", "custom"],
    tips: T("§15 KSchG：超过1年或不定期的持续性合同，消费者可在第一年末、之后每半年末解约，通知期2个月——即使合同约定了更长的期限。长期疾病等重大原因可特别解约。",
      "§15 KSchG: Dauerschuldverhältnisse über 1 Jahr oder unbefristet kann der Verbraucher zum Ende des ersten Jahres und danach jeweils zum Halbjahr mit 2 Monaten Frist kündigen – auch wenn der Vertrag länger bindet. Aus wichtigem Grund (z. B. dauerhafte Krankheit) auch vorzeitig.",
      "§15 KSchG: contracts for recurring services lasting more than a year or open-ended can be cancelled by consumers at the end of the first year and then every six months with 2 months’ notice – even if the contract says otherwise. Early cancellation for an important reason (e.g. long-term illness).")
  },
  streaming: {
    form: "agb", btn: false, reasons: ["preis", "custom"],
    tips: T("大多数流媒体在账户中一键取消，到计费周期结束。通过 App Store / Google Play 订阅的在应用商店取消。",
      "Die meisten Streamingdienste im Konto mit einem Klick zum Ende des Abrechnungszeitraums kündigen; App-Store-/Google-Play-Abos dort kündigen.",
      "Cancel most streaming services in your account with one click, effective at the end of the billing period; App Store / Google Play subscriptions are cancelled there.")
  },
  zeitung: {
    form: "agb", btn: false, notice: { value: 2, unit: "month" }, minTerm: 12, renewal: "yearly", renewalMonths: 6, reasons: ["preis", "tod", "custom"],
    tips: T("超过1年的订阅适用 §15 KSchG：第一年末、之后每半年末，提前2个月解约。",
      "Abos über 1 Jahr: §15 KSchG – zum Ende des ersten Jahres, danach halbjährlich mit 2 Monaten Frist kündbar.",
      "Subscriptions longer than a year: §15 KSchG – cancel at the end of the first year, then every six months, with 2 months’ notice.")
  },
  versicherung: {
    form: "agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "schaden", "tod", "custom"],
    tips: T("通常在保险年度结束（Hauptfälligkeit）前1个月解约。期限超过3年的合同，消费者可在第3年末及之后每年末提前1个月书面解约（§8 Abs 3 VersVG）。理赔后及保费上涨时有特别解约权。",
      "In der Regel 1 Monat vor Ende des Versicherungsjahres (Hauptfälligkeit). Verträge über 3 Jahre kann der Verbraucher zum Ende des 3. und jedes weiteren Jahres mit 1 Monat Frist schriftlich kündigen (§8 Abs 3 VersVG). Sonderkündigung nach Schadensfall und bei Prämienerhöhung.",
      "Usually 1 month before the end of the insurance year (Hauptfälligkeit). Contracts longer than 3 years can be cancelled by consumers in writing at the end of year 3 and every year after with 1 month’s notice (§8(3) VersVG). Special cancellation after a claim and on premium increases.")
  },
  kfz: {
    form: "agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "schaden", "verkauf", "custom"],
    tips: T("车险（Kfz-Haftpflicht）通常在保险年度结束前1个月解约；理赔后、保费上涨时可特别解约。卖车或注销车辆时合同结束（注意按比例退费）。",
      "Kfz-Haftpflicht: meist 1 Monat vor Ablauf des Versicherungsjahres kündbar; Sonderkündigung nach Schadensfall oder Prämienerhöhung. Bei Verkauf/Abmeldung endet der Vertrag (anteilige Prämie zurückfordern).",
      "Car liability insurance: usually cancellable 1 month before the end of the insurance year; special cancellation after a claim or premium increase. On sale/deregistration the contract ends (claim back the pro-rata premium).")
  },
  krankenkasse: {
    form: "agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "custom"],
    name: T("私人医疗 / 附加保险", "Private Kranken-/Zusatzversicherung", "Private / supplementary health insurance"),
    tips: T("奥地利的社会医疗保险（ÖGK 等）是强制保险，不能解约，随工作自动变更。只有私人医疗/附加保险可解约：按合同，期限超过3年的可在第3年末起每年提前1个月解约（§8 Abs 3 VersVG）。",
      "Die gesetzliche Krankenversicherung (ÖGK, BVAEB, SVS …) ist eine Pflichtversicherung und nicht kündbar. Kündbar ist nur die private Kranken-/Zusatzversicherung: laut Vertrag, bei Laufzeit über 3 Jahre zum Ende des 3. Jahres und danach jährlich mit 1 Monat Frist (§8 Abs 3 VersVG).",
      "Statutory health insurance (ÖGK, BVAEB, SVS …) is compulsory and cannot be cancelled. Only private / supplementary health insurance can be cancelled: per contract; if longer than 3 years, at the end of year 3 and yearly after with 1 month’s notice (§8(3) VersVG).")
  },
  bank: {
    form: "agb", btn: false, reasons: ["custom"],
    tips: T("消费者可随时解约支付账户，最多可约定1个月通知期（ZaDiG 2018）。先转移自动扣款和工资入账。",
      "Zahlungskonten können Verbraucher jederzeit kündigen, höchstens 1 Monat Frist darf vereinbart sein (ZaDiG 2018). Vorher Daueraufträge und Lastschriften umstellen.",
      "Consumers can close a payment account at any time; at most 1 month’s notice may be agreed (ZaDiG 2018). Move standing orders and direct debits first.")
  },
  verein: {
    name: T("协会 / 会员（ÖAMTC 等）", "Verein / Mitgliedschaft (ÖAMTC …)", "Club / membership (ÖAMTC …)"),
    tips: T("退会规则由章程（Statuten）决定，常见为年末前若干个月书面通知。请查看章程；不确定时寄签名信最稳妥。",
      "Austritt laut Statuten – häufig schriftlich einige Monate vor Jahresende. Statuten prüfen; im Zweifel unterschriebenen Brief senden.",
      "Leaving is governed by the statutes – often in writing a few months before year end. Check the statutes; if in doubt, send a signed letter.")
  },
  miete: {
    notice: { value: 1, unit: "month", toMonthEnd: true }, reasons: ["custom"],
    tips: T("租客可以书面（亲笔签名）或通过法院解约（§33 MRG），Email 无效。通知期以合同为准，未约定时通常1个月至月底；定期租约（befristet）满1年后可提前3个月至月底解约（§29 MRG）。建议寄挂号信（Einschreiben）。",
      "Mieter kündigen schriftlich mit eigenhändiger Unterschrift oder gerichtlich (§33 MRG) – E-Mail ist unwirksam. Frist laut Vertrag, sonst meist 1 Monat zum Monatsletzten; befristete Verträge nach Ablauf des ersten Jahres mit 3 Monaten zum Monatsletzten (§29 MRG). Als Einschreiben senden.",
      "Tenants cancel in writing with a handwritten signature or through the court (§33 MRG) – e-mail is invalid. Notice per contract, otherwise usually 1 month to the end of a month; fixed-term leases after the first year with 3 months to the end of a month (§29 MRG). Send by registered mail.")
  },
  arbeit: {
    form: "formfrei", notice: { value: 1, unit: "month", toMonthEnd: true }, reasons: ["custom"],
    tips: T("雇员辞职：法定1个月至月底（§20 AngG；工人自2021年起同样适用），合同/集体合同可延长。法律不要求特定形式，但若合同约定书面形式则 Email 无效——建议递交签名信并请对方签收副本。试用期（最长1个月）内可随时解约。",
      "Arbeitnehmerkündigung: 1 Monat zum Monatsletzten (§20 AngG, seit 2021 auch für Arbeiter), Vertrag/Kollektivvertrag kann länger sein. Gesetzlich formfrei – verlangt der Vertrag Schriftform, ist E-Mail unwirksam. Am besten unterschriebenen Brief übergeben und Empfang auf Kopie bestätigen lassen. In der Probezeit (max. 1 Monat) jederzeit.",
      "Resignation: 1 month to the end of a month (§20 AngG, since 2021 also for blue-collar workers); the contract or collective agreement may say longer. No legal form, but if the contract requires writing, e-mail is invalid – hand over a signed letter and have receipt confirmed on a copy. During probation (max. 1 month) at any time.")
  },
  rundfunk: {
    form: "noletter",
    name: T("ORF 广播费（ORF-Beitrag）", "ORF-Beitrag", "ORF fee (ORF-Beitrag)"),
    tips: T("自2024年起 ORF-Beitrag 按主要住所（Hauptwohnsitz）收取，不需要单独登记或注销：在户籍处（Meldeamt）注销主要住所后缴费义务自动结束。搬到已有人缴费的住址或重复扣费时，联系 ORF-Beitrags Service（OBS）。",
      "Seit 2024 hängt der ORF-Beitrag am Hauptwohnsitz – keine eigene An- oder Abmeldung nötig: Mit der Abmeldung des Hauptwohnsitzes beim Meldeamt endet die Pflicht. Bei Zuzug zu einem Beitragszahler oder doppelter Vorschreibung die ORF-Beitrags Service GmbH (OBS) kontaktieren.",
      "Since 2024 the ORF fee is tied to your main residence – no separate registration or deregistration: deregistering your main residence at the registration office ends it. If you move in with someone who already pays, or are charged twice, contact ORF-Beitrags Service (OBS).")
  },
  bahn: {
    form: "agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "custom"],
    name: T("ÖBB 优惠卡 / KlimaTicket / 公交年票", "ÖBB Vorteilscard / KlimaTicket / Öffi-Jahreskarte", "ÖBB Vorteilscard / KlimaTicket / transit pass"),
    tips: T("自动续期的年卡请在到期前按条款取消（通常可在线办理）。具体期限以发卡方条款为准。",
      "Automatisch verlängerte Jahreskarten rechtzeitig vor Ablauf laut Bedingungen kündigen (meist online). Fristen laut Bedingungen des Ausgebers.",
      "Cancel auto-renewing annual passes in time before they expire as the conditions require (usually online). Deadlines per the issuer’s conditions.")
  },
  sonstiges: {
    form: "agb", btn: false, reasons: ["preis", "tod", "custom"],
    tips: T("消费者合同：格式条款可要求书面签名，但不能要求更严格的形式或特殊送达方式（§6 Abs 1 Z 4 KSchG）。超过1年的持续性服务合同适用 §15 KSchG（第一年末起每半年、提前2个月）。",
      "Verbraucherverträge: AGB dürfen Schriftform verlangen, aber keine strengere Form oder besondere Zugangserfordernisse (§6 Abs 1 Z 4 KSchG). Dauerschuldverhältnisse über 1 Jahr: §15 KSchG (zum Ende des 1. Jahres, dann halbjährlich, 2 Monate Frist).",
      "Consumer contracts: terms may require written form, but no stricter form or special delivery requirements (§6(1) Z 4 KSchG). Recurring-service contracts over a year: §15 KSchG (end of year 1, then every six months, 2 months’ notice).")
  }
};

const CH = {
  mobilfunk: {
    form: "ch_agb", btn: false, notice: { value: 2, unit: "month" }, minTerm: 12, renewal: "none", reasons: ["preis", "tod", "custom"],
    tips: T("瑞士没有类似德国的电信解约法：通知期和最低期限都按合同（常见60天、最低12个月）。合同写“schriftlich”时需寄亲笔签名信（Art. 16/13 OR）；Sunrise 只接受电话/聊天/门店解约。",
      "In der Schweiz regelt der Vertrag Frist und Mindestlaufzeit (oft 60 Tage, 12 Monate). Verlangen die AGB „schriftlich“, braucht es einen eigenhändig unterschriebenen Brief (Art. 16/13 OR). Sunrise akzeptiert nur Kündigung per Telefon/Chat/Shop.",
      "In Switzerland the contract sets notice and minimum term (often 60 days, 12 months). If the terms say “schriftlich”, you need a hand-signed letter (Art. 16/13 OR). Sunrise only accepts cancellation by phone/chat/shop.")
  },
  internet: {
    form: "ch_agb", btn: false, notice: { value: 2, unit: "month" }, minTerm: 12, renewal: "none", reasons: ["preis", "tod", "custom"],
    tips: T("通知期按合同（Swisscom 多为60天）。记得归还路由器 / TV-Box。",
      "Frist laut Vertrag (Swisscom meist 60 Tage). Router / TV-Box zurückgeben.",
      "Notice per contract (Swisscom mostly 60 days). Return router / TV box.")
  },
  strom: {
    form: "ch_utility", btn: false, notice: { value: 0, unit: "day" }, minTerm: 0, renewal: "none", reasons: ["umzug", "tod", "custom"],
    tips: T("瑞士家庭用户不能自由选择电力供应商，只能使用当地电力公司。搬家时向当地电力公司注销（Abmeldung，多为在线表格），报告搬出日的电表读数。",
      "Haushalte können den Stromlieferanten nicht frei wählen. Beim Umzug beim lokalen Elektrizitätswerk abmelden (meist Online-Formular) und den Zählerstand am Auszugstag melden.",
      "Households in Switzerland cannot choose their electricity supplier. When moving out, deregister with the local utility (usually an online form) and report the meter reading on moving day.")
  },
  gas: {
    form: "ch_utility", btn: false, notice: { value: 0, unit: "day" }, minTerm: 0, renewal: "none", reasons: ["umzug", "tod", "custom"],
    tips: T("与电力相同：向当地供气公司注销并报告读数。",
      "Wie Strom: beim lokalen Gasversorger abmelden und Zählerstand melden.",
      "Same as electricity: deregister with the local gas utility and report the meter reading.")
  },
  fitness: {
    form: "ch_agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "tod", "custom"],
    tips: T("按合同：多数健身房会员自动续约1年，需在到期前（常见1–3个月）书面解约。有医生证明的长期疾病通常可提前解约或暂停。",
      "Laut Vertrag: Abos verlängern sich oft um 1 Jahr, Kündigung meist 1–3 Monate vor Ablauf schriftlich. Bei längerer Krankheit mit Arztzeugnis ist oft eine vorzeitige Auflösung oder ein Unterbruch möglich.",
      "Per contract: memberships often renew for a year; cancel in writing usually 1–3 months before expiry. Long illness with a doctor’s certificate often allows early termination or a pause.")
  },
  streaming: {
    form: "ch_agb", btn: false, reasons: ["preis", "custom"],
    tips: T("在账户中一键取消即可；通过 App Store / Google Play 订阅的在应用商店取消。",
      "Im Konto mit einem Klick kündigen; App-Store-/Google-Play-Abos dort kündigen.",
      "Cancel with one click in your account; App Store / Google Play subscriptions are cancelled there.")
  },
  zeitung: {
    form: "ch_agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "tod", "custom"],
    tips: T("按订阅条款，通常在到期前解约。", "Laut Abo-Bedingungen, meist vor Ablauf der Abo-Periode.", "Per the subscription terms, usually before the period ends.")
  },
  versicherung: {
    form: "ch_text", btn: false, notice: { value: 3, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "schaden", "tod", "custom"],
    tips: T("修订后的 VVG（2022年起，也适用于旧合同）：任何合同可在第3年末及之后每年末提前3个月解约（Art. 35a VVG），且可用 Email 等文字形式。理赔后及保费上涨时有特别解约权。",
      "Revidiertes VVG (seit 2022, auch für ältere Verträge): Kündigung auf Ende des 3. und jedes folgenden Jahres mit 3 Monaten Frist (Art. 35a VVG) – auch per E-Mail (Textnachweis). Sonderkündigung nach Schadenfall und bei Prämienerhöhung.",
      "Revised VVG (since 2022, also for older contracts): cancel at the end of year 3 and every year after with 3 months’ notice (Art. 35a VVG) – e-mail is allowed (proof by text). Special cancellation after a claim and on premium increases.")
  },
  kfz: {
    form: "ch_text", btn: false, notice: { value: 3, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "schaden", "verkauf", "custom"],
    tips: T("车险适用 VVG：按合同期限，最晚第3年末可提前3个月解约；可用 Email。保费上涨或理赔后可特别解约。卖车时退回车牌，合同随之结束。",
      "Autoversicherung nach VVG: laut Vertrag, spätestens auf Ende des 3. Jahres mit 3 Monaten Frist; E-Mail genügt. Sonderkündigung bei Prämienerhöhung oder nach Schadenfall. Bei Verkauf Kontrollschilder abgeben – der Vertrag endet.",
      "Car insurance under the VVG: per contract, at the latest at the end of year 3 with 3 months’ notice; e-mail is enough. Special cancellation on premium increase or after a claim. When selling, hand in the plates – the contract ends.")
  },
  krankenkasse: {
    form: "ch_kvg", btn: false, notice: { value: 1, unit: "month" }, minTerm: 0, renewal: "none", reasons: ["custom"],
    name: T("医疗保险（基本险 KVG）", "Krankenkasse (Grundversicherung KVG)", "Health insurance (basic KVG)"),
    tips: T("基本险（KVG）每年可换：收到新保费通知后，解约信须在11月30日前送达（不是寄出），合同于12月31日结束；普通免赔额的标准模式也可在3月31日前送达、6月30日结束。须亲笔签名，建议挂号信或 A-Post Plus。先确认新保险公司已接受你，附加险（VVG）单独处理。",
      "Grundversicherung (KVG): nach Erhalt der neuen Prämie muss die Kündigung bis 30. November beim Versicherer EINTREFFEN (Poststempel zählt nicht), Ende 31. Dezember. Mit ordentlicher Franchise im Standardmodell auch per 30. Juni (Eingang bis 31. März). Unterschrieben, am besten eingeschrieben oder per A-Post Plus. Erst kündigen, wenn die neue Kasse bestätigt hat; Zusatzversicherungen (VVG) separat.",
      "Basic insurance (KVG): after the new premium notice, the cancellation must ARRIVE at the insurer by 30 November (postmark doesn’t count), ending 31 December. With the ordinary deductible in the standard model also to 30 June (arrival by 31 March). Signed, preferably registered or A-Post Plus. Only cancel once the new insurer has confirmed; supplementary insurance (VVG) is separate.")
  },
  bank: {
    form: "ch_agb", btn: false, reasons: ["custom"],
    tips: T("银行账户通常可随时解约（按银行条款）。先转移自动扣款（LSV/eBill）和工资入账。",
      "Konten sind meist jederzeit kündbar (laut Bank-AGB). Vorher Lastschriften (LSV/eBill) und Lohnzahlung umstellen.",
      "Accounts can usually be closed at any time (per bank terms). Move direct debits (LSV/eBill) and salary first.")
  },
  verein: {
    name: T("协会 / 会员（TCS 等）", "Verein / Mitgliedschaft (TCS …)", "Club / membership (TCS …)"),
    tips: T("按章程（Statuten）；法律规定会员可提前半年至年末退会（Art. 70 ZGB），章程可另行规定。",
      "Laut Statuten; gesetzlich ist der Austritt mit halbjährlicher Frist auf Ende des Kalenderjahres möglich (Art. 70 ZGB), sofern die Statuten nichts anderes regeln.",
      "Per the statutes; by law you can leave with six months’ notice to the end of the calendar year (Art. 70 ZGB) unless the statutes say otherwise.")
  },
  miete: {
    notice: { value: 3, unit: "month", chTermin: true }, reasons: ["custom"],
    tips: T("住房租约：3个月通知期，至当地惯例的解约日（Art. 266c OR，很多地方是除12月外的每月月底，请查当地规定），须在期限开始前送达。须亲笔签名的书面形式（Art. 266l OR），Email 无效；合同上所有租客都要签名；家庭住房须配偶明确同意（Art. 266m OR）。可提出合适的接租人提前退租（Art. 264 OR）。",
      "Wohnungsmiete: 3 Monate Frist auf einen ortsüblichen Kündigungstermin (Art. 266c OR – vielerorts jedes Monatsende ausser Dezember, Gemeinde prüfen); die Kündigung muss vor Beginn der Frist eintreffen. Schriftlich mit Unterschrift (Art. 266l OR), E-Mail ungültig; alle Mieter im Vertrag unterschreiben; bei Familienwohnung ausdrückliche Zustimmung des Ehegatten (Art. 266m OR). Ausserterminlich mit zumutbarem Nachmieter (Art. 264 OR).",
      "Flat rental: 3 months’ notice to a locally customary date (Art. 266c OR – in many places every month end except December, check your municipality); it must arrive before the notice period starts. Written with signature (Art. 266l OR), e-mail invalid; all tenants on the lease sign; for a family home the spouse must expressly consent (Art. 266m OR). Early exit by proposing a suitable replacement tenant (Art. 264 OR).")
  },
  arbeit: {
    form: "ch_arbeit", notice: { value: 1, unit: "month", toMonthEnd: true }, reasons: ["custom"],
    tips: T("法定通知期（Art. 335c OR）：第1年1个月，第2–9年2个月，之后3个月，均至月底；试用期7天。法律不要求形式，但合同通常要求书面——递交签名信并请对方签收副本，或寄挂号信。",
      "Gesetzliche Frist (Art. 335c OR): im 1. Dienstjahr 1 Monat, 2.–9. Jahr 2 Monate, danach 3 Monate, jeweils auf Monatsende; Probezeit 7 Tage. Gesetzlich formfrei, Arbeitsverträge verlangen aber meist Schriftform – unterschriebenen Brief übergeben und Empfang quittieren lassen oder eingeschrieben senden.",
      "Statutory notice (Art. 335c OR): 1 month in year 1, 2 months in years 2–9, then 3 months, always to month end; probation 7 days. No legal form, but employment contracts usually require writing – hand over a signed letter and get a receipt, or send it registered.")
  },
  rundfunk: {
    form: "noletter",
    name: T("Serafe 广播电视费", "Serafe (Radio-/TV-Abgabe)", "Serafe (radio/TV fee)"),
    tips: T("Serafe 按住户收取，数据来自居民登记，不需要自己注销：在市镇（Einwohnerkontrolle）办理迁出/搬离瑞士后自动处理。如收到错误账单，联系 Serafe。",
      "Die Serafe-Abgabe wird pro Haushalt aufgrund der Einwohnerregister erhoben – keine eigene Abmeldung nötig: Ab- oder Wegzug bei der Einwohnerkontrolle melden, der Rest läuft automatisch. Bei falscher Rechnung Serafe kontaktieren.",
      "The Serafe fee is charged per household from the residents’ register – no deregistration needed: report your move or departure to the municipality (Einwohnerkontrolle), the rest is automatic. Contact Serafe about wrong bills.")
  },
  bahn: {
    form: "ch_agb", btn: false, notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "yearly", reasons: ["preis", "custom"],
    name: T("SBB GA / 半价卡（Halbtax）/ 公交年票", "SBB GA / Halbtax / Verbundabo", "SBB GA / Half Fare / transit pass"),
    tips: T("自动续期的 GA/半价卡可在 SwissPass 账户中在线取消，请按当前条款的期限办理。",
      "Automatisch verlängerte GA/Halbtax-Abos online im SwissPass-Konto kündigen – Frist laut aktuellen Bedingungen.",
      "Auto-renewing GA / Half Fare passes can be cancelled online in your SwissPass account – deadline per the current conditions.")
  },
  sonstiges: {
    form: "ch_agb", btn: false, reasons: ["preis", "tod", "custom"],
    tips: T("瑞士没有类似德国 Textform 的消费者保护：合同未规定形式时 Email 也有效；写明“schriftlich”时只有亲笔签名信（或合格电子签名）有效（Art. 16/13/14 OR）。用挂号信或 A-Post Plus 证明送达。",
      "Die Schweiz kennt keine Textform-Regel wie Deutschland: Ohne Formvorschrift genügt auch eine E-Mail; steht „schriftlich“ im Vertrag, zählt nur ein eigenhändig unterschriebener Brief (oder qualifizierte E-Signatur, Art. 16/13/14 OR). Zugang per Einschreiben oder A-Post Plus beweisen.",
      "Switzerland has no text-form rule like Germany: without a form requirement an e-mail is fine; if the contract says “schriftlich”, only a hand-signed letter (or qualified e-signature) counts (Art. 16/13/14 OR). Prove delivery by registered mail or A-Post Plus.")
  }
};

const OVERRIDES = { at: AT, ch: CH };

function mergeT(base, over) { return over ? { ...base, ...over } : base; }

export function catsFor(country) {
  const ov = OVERRIDES[country];
  if (!ov) return CATEGORIES;
  return CATEGORIES.map((c) => {
    const o = ov[c.id];
    if (!o) return c;
    return { ...c, ...o, name: mergeT(c.name, o.name), tips: mergeT(c.tips, o.tips), country };
  });
}

// Providers in Austria / Switzerland.
export const PROVIDERS_DACH = [
  { id: "a1", country: "at", name: "A1", aliases: ["A1 Telekom", "A1 Telekom Austria", "bob", "yesss"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "A1 Telekom Austria AG\nKundenbetreuung", street: "Postfach 1001", zip: "1011", city: "Wien" },
    conf: "community", verified: "2026-12",
    note: T("多个指南一致给出此邮政信箱；A1 要求签名的书面解约。公司地址为 Lassallestraße 9, 1020 Wien。", "Mehrere Ratgeber nennen dieses Postfach; A1 verlangt eine schriftliche, unterschriebene Kündigung. Firmensitz: Lassallestraße 9, 1020 Wien.", "Several guides give this PO box; A1 requires a written, signed cancellation. Head office: Lassallestraße 9, 1020 Wien."),
    sources: ["https://durchblicker.at/kuendigung/a1", "https://www.sepastop.eu/de-at/tv-internet-telefon/a1/"] },
  { id: "magenta", country: "at", name: "Magenta", aliases: ["Magenta Telekom", "T-Mobile Austria", "UPC Austria"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "T-Mobile Austria GmbH\nMagenta Kundenservice", street: "Rennweg 97-99", zip: "1030", city: "Wien" },
    conf: "official", verified: "2026-12",
    note: T("地址来自 Magenta 官方隐私声明/AGB。也可通过官网联系表单上传签名的解约信。", "Anschrift laut Magenta-Datenschutzinfo/AGB. Unterschriebene Kündigung kann auch über das Kontaktformular hochgeladen werden.", "Address from Magenta’s privacy notice / terms. A signed cancellation can also be uploaded via the contact form."),
    sources: ["https://www.magenta.at/datenschutzinfos", "https://durchblicker.at/kuendigung/magenta"] },
  { id: "drei", country: "at", name: "Drei", aliases: ["3", "Hutchison Drei", "Drei Austria"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "Hutchison Drei Austria GmbH", street: "Postfach 333", zip: "1211", city: "Wien" },
    email: "serviceteam@drei.at",
    conf: "community", verified: "2026-12",
    note: T("邮政信箱和邮箱来自第三方指南；公司地址为 Brünner Straße 52, 1210 Wien。须签名。", "Postfach und E-Mail laut Ratgebern; Firmensitz Brünner Straße 52, 1210 Wien. Unterschrift erforderlich.", "PO box and e-mail from third-party guides; head office Brünner Straße 52, 1210 Wien. Signature required."),
    sources: ["https://durchblicker.at/kuendigung/drei"] },
  { id: "swisscom", country: "ch", name: "Swisscom", aliases: ["Swisscom Schweiz", "Wingo", "M-Budget Mobile"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "Swisscom (Schweiz) AG", street: "Alte Tiefenaustrasse 6", zip: "3050", city: "Bern" },
    cancelUrl: "https://www.swisscom.ch/de/privatkunden/hilfe/daten-und-rechnungen/anschluss-kuendigen-pausieren.html",
    conf: "official", verified: "2026-12",
    note: T("Swisscom 多数套餐须提前60天解约；也可在 My Swisscom 或电话办理。", "Bei Swisscom gilt meist eine Frist von 60 Tagen; Kündigung auch in My Swisscom oder telefonisch.", "Swisscom usually requires 60 days’ notice; you can also cancel in My Swisscom or by phone."),
    sources: ["https://www.swisscom.ch/de/privatkunden/hilfe/daten-und-rechnungen/anschluss-kuendigen-pausieren.html"] },
  { id: "sunrise", country: "ch", name: "Sunrise", aliases: ["UPC Schweiz", "yallo", "Lebara"], cats: ["mobilfunk", "internet"], onlineOnly: true, phoneOnly: true,
    cancelUrl: "https://www.sunrise.ch/",
    conf: "community", verified: "2026-12",
    note: T("Sunrise 的条款不接受信件/Email 解约，只能电话、聊天或门店办理（联邦法院已认可）。请保存聊天记录或确认短信作为证据。", "Sunrise akzeptiert laut AGB keine Kündigung per Brief/E-Mail, nur per Telefon, Chat oder Shop (vom Bundesgericht gestützt). Chatverlauf oder Bestätigungs-SMS aufbewahren.", "Per its terms Sunrise does not accept cancellation by letter/e-mail, only by phone, chat or in a shop (upheld by the Federal Supreme Court). Keep the chat log or confirmation SMS."),
    sources: ["https://www.netzwoche.ch/news/2023-10-20/update-mit-kommentar-sunrise-darf-weiterhin-auf-muendliche-kuendigung-bestehen"] },
  { id: "salt", country: "ch", name: "Salt", aliases: ["Salt Mobile"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "Salt Mobile SA", street: "Avenue de Malley 2", zip: "1008", city: "Prilly" },
    conf: "community", verified: "2026-12",
    note: T("多个指南给出此地址（也有指南写 Renens）。建议挂号寄出并要求书面确认。", "Mehrere Ratgeber nennen diese Anschrift (teils auch Renens). Eingeschrieben senden und Bestätigung verlangen.", "Several guides give this address (some say Renens). Send registered and ask for confirmation."),
    sources: ["https://www.sepastop.eu/de-ch/handyvertrag/salt-mobile/"] }
];
