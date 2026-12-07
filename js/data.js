// Contract categories, legal rules and the built-in provider database.
//
// form:  "schrift"  = gesetzliche Schriftform (§126 BGB): signed paper original required
//        "text"     = Textform (§126b BGB) is enough: e-mail, PDF, fax, Kündigungsbutton
//        "satzung"  = depends on statutes/contract (Verein) – signed letter is the safe choice
//        "special"  = own procedure (Rundfunkbeitrag, Krankenkasse)
//
// notice: default notice period used by the deadline calculator.

export const CATEGORIES = [
  {
    id: "mobilfunk", icon: "📱", form: "text", btn: true,
    name: { zh: "手机合同", de: "Handyvertrag" },
    subject: "Mobilfunkvertrag",
    fields: ["customerNo", "contractNo", "phoneNo"],
    options: ["porting"],
    notice: { value: 1, unit: "month" }, minTerm: 24, renewal: "monthly",
    reasons: ["preis", "aenderung", "umzug_tk", "tod", "custom"],
    tips: {
      zh: "自2021年12月1日起（TKG）最低期限结束后，可随时以1个月通知期解约。携号转网可随时申请，新运营商通常会帮你办理。",
      de: "Seit 01.12.2021 (TKG) nach Ablauf der Mindestlaufzeit monatlich mit 1 Monat Frist kündbar. Rufnummernmitnahme jederzeit möglich – meist übernimmt der neue Anbieter das."
    }
  },
  {
    id: "internet", icon: "🌐", form: "text", btn: true,
    name: { zh: "宽带 / 网络 / 座机", de: "Internet / DSL / Festnetz" },
    subject: "Internet- und Telefonvertrag",
    fields: ["customerNo", "contractNo", "phoneNo"],
    options: ["hardware", "porting"],
    notice: { value: 1, unit: "month" }, minTerm: 24, renewal: "monthly",
    reasons: ["preis", "aenderung", "umzug_tk", "minderleistung", "tod", "custom"],
    tips: {
      zh: "换供应商时可以让新供应商替你解约（Anbieterwechsel），避免断网。搬家时如果原供应商在新地址无法提供同等服务，可提前1个月解约（§60 TKG）。",
      de: "Beim Anbieterwechsel kann der neue Anbieter die Kündigung übernehmen (keine Versorgungslücke). Bei Umzug: Sonderkündigung mit 1 Monat Frist, wenn die Leistung am neuen Wohnort nicht verfügbar ist (§60 TKG)."
    }
  },
  {
    id: "strom", icon: "⚡", form: "text", btn: true,
    name: { zh: "电费", de: "Strom" },
    subject: "Stromliefervertrag",
    fields: ["customerNo", "contractNo", "meterNo", "supplyAddress"],
    options: ["meter"],
    notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "monthly",
    reasons: ["preis", "umzug", "tod", "custom"],
    tips: {
      zh: "换电力供应商时，新供应商会自动替你解约，通常无需自己写信。基本供电（Grundversorgung）可随时以2周通知期解约。涨价时有特别解约权。",
      de: "Bei einem Anbieterwechsel kündigt in der Regel der neue Lieferant für dich. Grundversorgung: jederzeit mit 2 Wochen Frist kündbar. Bei Preiserhöhung: Sonderkündigungsrecht."
    }
  },
  {
    id: "gas", icon: "🔥", form: "text", btn: true,
    name: { zh: "燃气", de: "Gas" },
    subject: "Gasliefervertrag",
    fields: ["customerNo", "contractNo", "meterNo", "supplyAddress"],
    options: ["meter"],
    notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "monthly",
    reasons: ["preis", "umzug", "tod", "custom"],
    tips: {
      zh: "与电费相同：新供应商可代为解约；基本供应（Grundversorgung）2周通知期；涨价有特别解约权。",
      de: "Wie bei Strom: der neue Lieferant kann kündigen; Grundversorgung 2 Wochen Frist; Sonderkündigungsrecht bei Preiserhöhung."
    }
  },
  {
    id: "fitness", icon: "🏋️", form: "text", btn: true,
    name: { zh: "健身房", de: "Fitnessstudio" },
    subject: "Mitgliedschaftsvertrag",
    fields: ["memberNo"],
    options: [],
    notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "monthly",
    reasons: ["krankheit", "preis", "umzug_weit", "tod", "custom"],
    tips: {
      zh: "2022年3月1日后签的合同：最低期限后自动续约变为按月，可随时以1个月通知期解约。单纯搬家通常不构成特别解约理由（BGH XII ZR 42/15），长期疾病有医生证明可以。",
      de: "Verträge ab 01.03.2022: nach der Mindestlaufzeit monatlich kündbar (1 Monat Frist). Ein Umzug allein ist meist kein Sonderkündigungsgrund (BGH XII ZR 42/15), dauerhafte Krankheit mit Attest schon."
    }
  },
  {
    id: "streaming", icon: "🎬", form: "text", btn: true,
    name: { zh: "流媒体 / 数字订阅", de: "Streaming / Digital-Abo" },
    subject: "Abonnement",
    fields: ["customerNo", "accountEmail"],
    options: [],
    notice: { value: 0, unit: "day" }, minTerm: 1, renewal: "monthly",
    reasons: ["preis", "custom"],
    tips: {
      zh: "大多数流媒体可以在账户设置中一键取消，直接到当前计费周期结束。通过 App Store / Google Play 订阅的，必须在应用商店里取消。",
      de: "Die meisten Streamingdienste kündigst du im Konto mit einem Klick zum Ende des Abrechnungszeitraums. Über App Store / Google Play abgeschlossene Abos dort kündigen."
    }
  },
  {
    id: "zeitung", icon: "📰", form: "text", btn: true,
    name: { zh: "报纸 / 杂志", de: "Zeitung / Zeitschrift" },
    subject: "Abonnement",
    fields: ["customerNo"],
    options: [],
    notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "monthly",
    reasons: ["preis", "tod", "custom"],
    tips: {
      zh: "2022年3月1日后签订的订阅在最低期限后可按月解约。",
      de: "Abos ab 01.03.2022 sind nach der Mindestlaufzeit monatlich kündbar."
    }
  },
  {
    id: "versicherung", icon: "🛡️", form: "text", btn: true,
    name: { zh: "保险（责任/家财/法律等）", de: "Versicherung (Haftpflicht, Hausrat …)" },
    subject: "Versicherungsvertrag",
    fields: ["policyNo"],
    options: [],
    notice: { value: 3, unit: "month" }, minTerm: 12, renewal: "yearly",
    reasons: ["beitrag", "schaden", "tod", "custom"],
    tips: {
      zh: "通常需在保险年度结束前3个月解约（§11 VVG）。保费上涨（无保障提升）或理赔后1个月内有特别解约权。合同超过3年，可在第3年末解约。",
      de: "In der Regel 3 Monate zum Ende des Versicherungsjahres (§11 VVG). Sonderkündigung bis 1 Monat nach Beitragserhöhung oder nach einem Schadensfall. Verträge über 3 Jahre: zum Ende des 3. Jahres kündbar."
    }
  },
  {
    id: "kfz", icon: "🚗", form: "text", btn: true,
    name: { zh: "车险", de: "Kfz-Versicherung" },
    subject: "Kfz-Versicherungsvertrag",
    fields: ["policyNo", "plate"],
    options: [],
    notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "yearly",
    reasons: ["beitrag", "schaden", "verkauf", "custom"],
    tips: {
      zh: "保险年度通常为日历年，需在11月30日前送达（1个月通知期）。保费上涨通知后1个月内可特别解约。卖车后合同转给买家，注销车辆则合同自动结束。",
      de: "Versicherungsjahr = meist Kalenderjahr → Kündigung muss bis 30.11. zugehen. Sonderkündigung binnen 1 Monat nach Beitragserhöhung. Bei Verkauf geht der Vertrag auf den Käufer über, bei Abmeldung endet er."
    }
  },
  {
    id: "krankenkasse", icon: "🏥", form: "special",
    name: { zh: "医疗保险（公保/私保）", de: "Krankenversicherung" },
    subject: "Mitgliedschaft / Versicherungsvertrag",
    fields: ["policyNo"],
    options: [],
    notice: { value: 2, unit: "month", toMonthEnd: true }, minTerm: 12, renewal: "monthly",
    reasons: ["beitrag", "custom"],
    tips: {
      zh: "公立医保（GKV）：自2021年1月1日起无需自己解约！只要加入新的医保公司，新公司会电子通知旧公司（§175 SGB V）。需满足12个月绑定期，通知期为2个完整月。私立医保（PKV）或附加险才需要写解约信。",
      de: "Gesetzliche Krankenkasse: seit 01.01.2021 keine eigene Kündigung nötig – einfach der neuen Kasse beitreten, sie meldet den Wechsel elektronisch (§175 SGB V). 12 Monate Bindung, Frist 2 volle Monate. Nur bei PKV / Zusatzversicherung selbst kündigen."
    }
  },
  {
    id: "bank", icon: "🏦", form: "text", btn: true,
    name: { zh: "银行账户 / 信用卡", de: "Girokonto / Kreditkarte" },
    subject: "Girokonto",
    fields: ["iban", "customerNo"],
    options: ["payout"],
    notice: { value: 0, unit: "day" }, minTerm: 0, renewal: "none",
    reasons: ["custom"],
    tips: {
      zh: "消费者可随时解约活期账户（§675h BGB），最多可约定1个月通知期。先转移自动扣款和工资入账（可使用法定的账户转移服务 Kontowechselservice）。",
      de: "Verbraucher können ein Girokonto jederzeit kündigen (§675h BGB, höchstens 1 Monat Frist vereinbar). Vorher Daueraufträge/Lastschriften umziehen (gesetzliche Kontowechselhilfe)."
    }
  },
  {
    id: "verein", icon: "🎫", form: "satzung",
    name: { zh: "协会 / 会员（ADAC 等）", de: "Verein / Mitgliedschaft (ADAC …)" },
    subject: "Mitgliedschaft",
    fields: ["memberNo"],
    options: [],
    notice: { value: 3, unit: "month" }, minTerm: 12, renewal: "yearly",
    reasons: ["custom"],
    tips: {
      zh: "协会章程（Satzung）不属于格式条款，可以规定必须书面签名退会。请查看章程；不确定时寄签名信最稳妥。",
      de: "Eine Vereinssatzung ist keine AGB und darf Schriftform (Unterschrift) verlangen. Satzung prüfen; im Zweifel unterschriebenen Brief senden."
    }
  },
  {
    id: "miete", icon: "🏠", form: "schrift",
    name: { zh: "租房合同（租客解约）", de: "Mietvertrag Wohnung" },
    subject: "Mietverhältnis",
    fields: ["rentalAddress", "coTenants"],
    options: ["handover", "deposit"],
    notice: { value: 3, unit: "month", thirdWorkday: true }, minTerm: 0, renewal: "none",
    reasons: ["custom"],
    tips: {
      zh: "租客解约通知期为3个月（§573c BGB），必须在当月第3个工作日前送达才算当月。必须是所有租客亲笔签名的纸质原件（§568 BGB），Email/传真/PDF无效！合同中可能有放弃解约期（Kündigungsverzicht），请先检查。",
      de: "Mieter: 3 Monate Frist (§573c BGB), Zugang bis zum 3. Werktag des Monats. Schriftform mit eigenhändiger Unterschrift ALLER Mieter (§568 BGB) – E-Mail/Fax/PDF sind unwirksam! Auf Kündigungsverzicht im Vertrag achten."
    }
  },
  {
    id: "arbeit", icon: "💼", form: "schrift",
    name: { zh: "劳动合同（辞职）", de: "Arbeitsvertrag (Eigenkündigung)" },
    subject: "Arbeitsverhältnis",
    fields: ["personnelNo"],
    options: ["zeugnis"],
    notice: { value: 4, unit: "week", to15OrEnd: true }, minTerm: 0, renewal: "none",
    reasons: ["custom"],
    tips: {
      zh: "法定通知期：4周，至当月15日或月底（§622 BGB），试用期内2周；合同/劳资协议可能更长。必须亲笔签名纸质原件（§623 BGB），Email/WhatsApp无效。辞职后3天内需在劳动局登记求职（§38 SGB III），否则可能影响失业金。",
      de: "Gesetzliche Frist: 4 Wochen zum 15. oder Monatsende (§622 BGB), in der Probezeit 2 Wochen; Vertrag/Tarif kann länger sein. Schriftform mit Originalunterschrift (§623 BGB). Innerhalb von 3 Tagen arbeitsuchend melden (§38 SGB III)."
    }
  },
  {
    id: "rundfunk", icon: "📺", form: "special",
    name: { zh: "广播费注销（GEZ）", de: "Rundfunkbeitrag abmelden" },
    subject: "Abmeldung vom Rundfunkbeitrag",
    fields: ["beitragsNo"],
    options: [],
    notice: { value: 0, unit: "day" }, minTerm: 0, renewal: "none",
    reasons: ["rf_ausland", "rf_zusammenzug", "rf_tod", "custom"],
    tips: {
      zh: "广播费不是合同，只能在特定情况下注销：搬离德国、搬入已缴费的住所、死亡。可使用官方在线表格（免费！小心收费的假网站），或寄签名信件并附证明（如 Abmeldebescheinigung）。不能追溯注销。",
      de: "Kein Vertrag – Abmeldung nur bei Wegzug ins Ausland, Zusammenzug mit einem Beitragszahler oder Tod. Kostenloses Online-Formular auf rundfunkbeitrag.de (Vorsicht vor kostenpflichtigen Fake-Seiten) oder unterschriebener Brief mit Nachweis. Nicht rückwirkend."
    }
  },
  {
    id: "bahn", icon: "🚆", form: "text", btn: true,
    name: { zh: "BahnCard / 德国票 / 公交月票", de: "BahnCard / Deutschlandticket / ÖPNV-Abo" },
    subject: "Abonnement",
    fields: ["customerNo", "cardNo"],
    options: [],
    notice: { value: 6, unit: "week" }, minTerm: 12, renewal: "yearly",
    reasons: ["preis", "custom"],
    tips: {
      zh: "BahnCard 订阅需在到期前数周解约（请以 bahn.de 当前说明为准），可在 DB 账户中在线取消。德国票（Deutschlandticket）通常可按月取消，到当月10日前在售票方处办理。",
      de: "BahnCard-Abo einige Wochen vor Laufzeitende kündigen (aktuelle Frist auf bahn.de prüfen), online im DB-Konto. Deutschlandticket meist monatlich bis zum 10. beim Ausgeber kündbar."
    }
  },
  {
    id: "sonstiges", icon: "📄", form: "text", btn: true,
    name: { zh: "其他合同", de: "Sonstiger Vertrag" },
    subject: "Vertrag",
    fields: ["customerNo", "contractNo"],
    options: [],
    notice: { value: 1, unit: "month" }, minTerm: 12, renewal: "monthly",
    reasons: ["preis", "tod", "custom"],
    tips: {
      zh: "2016年10月1日后签订的消费者合同，格式条款不能要求比 Textform 更严格的形式（§309 Nr.13 BGB）——Email 解约有效。",
      de: "Bei Verbraucherverträgen ab 01.10.2016 darf AGB nicht mehr als Textform verlangen (§309 Nr. 13 BGB) – Kündigung per E-Mail genügt."
    }
  }
];

// Reasons for extraordinary termination (Sonderkündigung).
export const REASONS = {
  preis: {
    zh: "涨价 / 价格调整", de: "Preiserhöhung",
    text: "Mit Schreiben vom {reasonDate} haben Sie mir eine Preiserhöhung mitgeteilt. Ich mache von meinem daraus resultierenden Sonderkündigungsrecht Gebrauch."
  },
  aenderung: {
    zh: "单方面修改合同（§57 TKG）", de: "Einseitige Vertragsänderung (§57 TKG)",
    text: "Mit Schreiben vom {reasonDate} haben Sie mir eine einseitige Änderung der Vertragsbedingungen mitgeteilt. Ich kündige daher gemäß §57 Abs. 1 TKG außerordentlich."
  },
  umzug_tk: {
    zh: "搬家且新地址无法提供服务（§60 TKG）", de: "Umzug, Leistung am neuen Wohnsitz nicht verfügbar (§60 TKG)",
    text: "Ich ziehe zum {reasonDate} an folgende Anschrift um: {newAddress}. Sollten Sie die vertraglich vereinbarte Leistung dort nicht in gleicher Qualität erbringen können, kündige ich gemäß §60 Abs. 2 TKG mit einer Frist von einem Monat."
  },
  minderleistung: {
    zh: "网速严重低于合同（§57 Abs.4 TKG）", de: "Minderleistung Internet (§57 Abs. 4 TKG)",
    text: "Die tatsächliche Datenübertragungsrate weicht erheblich, kontinuierlich bzw. regelmäßig wiederkehrend von der vertraglich vereinbarten Leistung ab (Nachweis per Messprotokoll der Bundesnetzagentur, breitbandmessung.de). Ich kündige daher gemäß §57 Abs. 4 TKG außerordentlich."
  },
  umzug: {
    zh: "搬家", de: "Umzug",
    text: "Ich ziehe zum {reasonDate} aus der belieferten Wohnung aus. Meine neue Anschrift für die Schlussrechnung lautet: {newAddress}."
  },
  umzug_weit: {
    zh: "搬到很远的城市（附证明）", de: "Umzug in eine weit entfernte Stadt",
    text: "Ich ziehe zum {reasonDate} nach {newAddress} um. Dort betreiben Sie kein erreichbares Studio, sodass mir eine Fortsetzung der Mitgliedschaft nicht zumutbar ist."
  },
  krankheit: {
    zh: "长期疾病（附医生证明）", de: "Dauerhafte Erkrankung (Attest)",
    text: "Aus gesundheitlichen Gründen ist mir die Nutzung des Studios dauerhaft nicht mehr möglich. Ein ärztliches Attest liegt bei. Ich kündige daher aus wichtigem Grund gemäß §314 BGB."
  },
  beitrag: {
    zh: "保费上涨", de: "Beitragserhöhung",
    text: "Mit Schreiben vom {reasonDate} haben Sie mir eine Beitragserhöhung mitgeteilt. Ich mache von meinem Sonderkündigungsrecht gemäß §40 VVG Gebrauch."
  },
  schaden: {
    zh: "理赔后（Schadensfall）", de: "Nach Schadensfall",
    text: "Nach Abschluss der Regulierung des Schadensfalls vom {reasonDate} mache ich von meinem Sonderkündigungsrecht Gebrauch."
  },
  verkauf: {
    zh: "车辆出售 / 注销", de: "Fahrzeugverkauf / Abmeldung",
    text: "Das versicherte Fahrzeug wurde am {reasonDate} veräußert bzw. abgemeldet. Bitte beenden Sie den Vertrag zu diesem Datum und erstatten Sie zu viel gezahlte Beiträge."
  },
  tod: {
    zh: "合同人去世（继承人解约）", de: "Todesfall (Kündigung durch Erben)",
    text: "Der Vertragsinhaber ist am {reasonDate} verstorben. Als Erbe/Erbin kündige ich den Vertrag außerordentlich. Eine Kopie der Sterbeurkunde liegt bei."
  },
  rf_ausland: {
    zh: "搬离德国", de: "Wegzug ins Ausland",
    text: "Ich habe die Wohnung zum {reasonDate} aufgegeben und bin ins Ausland verzogen. Eine Abmeldebescheinigung liegt bei."
  },
  rf_zusammenzug: {
    zh: "搬入已缴费的住所", de: "Zusammenzug mit Beitragszahler",
    text: "Ich bin zum {reasonDate} in eine Wohnung gezogen, für die bereits Rundfunkbeitrag gezahlt wird (Beitragsnummer des Beitragszahlers: {otherBeitragsNo})."
  },
  rf_tod: {
    zh: "缴费人去世", de: "Tod des Beitragszahlers",
    text: "Der Beitragszahler ist am {reasonDate} verstorben. Eine Kopie der Sterbeurkunde liegt bei."
  },
  custom: { zh: "其他重要原因（自行填写）", de: "Anderer wichtiger Grund (eigener Text)", text: "{customReason}" }
};

// Built-in provider database. Addresses change – always compare with your latest invoice.
// conf: "official" = taken from the provider's own website/documents
//       "community" = consistent across several third-party guides, not confirmed officially
export const PROVIDERS = [
  { id: "telekom", name: "Telekom", aliases: ["Deutsche Telekom", "T-Mobile", "Magenta"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "Telekom Deutschland GmbH\nKundenservice", street: "", zip: "53171", city: "Bonn" },
    contactForm: "https://www.telekom.de/kontakt/e-mail-kontakt/festnetz/kuendigung",
    cancelUrl: "https://www.telekom.de/hilfe/vertrag-rechnung/kuendigung/schriftlich-kuendigen",
    conf: "official", verified: "2026-12",
    note: { zh: "Telekom 官网提供在线解约表单；邮寄地址为波恩客服中心。", de: "Online-Kündigungsformular auf telekom.de; Postanschrift Kundenservice Bonn." },
    sources: ["https://www.telekom.de/hilfe/vertrag-rechnung/kuendigung/schriftlich-kuendigen"] },
  { id: "vodafone", name: "Vodafone", aliases: ["Vodafone Kabel", "Unitymedia", "Kabel Deutschland"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "Vodafone GmbH\nKundenbetreuung", street: "", zip: "40875", city: "Ratingen" },
    conf: "community", verified: "2026-12",
    note: { zh: "前 Unitymedia 有线合同（NRW、黑森、巴符）寄往：Vodafone West GmbH, Postfach 10 13 30, 44713 Bochum。最可靠的地址印在你的账单上。官网页脚有 Kündigungsbutton。", de: "Ex-Unitymedia-Kabelverträge (NRW, Hessen, BW): Vodafone West GmbH, Postfach 10 13 30, 44713 Bochum. Maßgeblich ist die Anschrift auf deiner Rechnung. Kündigungsbutton im Footer von vodafone.de." },
    sources: ["https://forum.vodafone.de/t5/Archiv-DSL/K%C3%BCndigung-Anschrift/td-p/1955564"] },
  { id: "o2", name: "O2", aliases: ["Telefónica", "Telefonica", "o2 my Home", "Blau", "Ay Yildiz"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "Telefónica Germany GmbH & Co. OHG\nKundenbetreuung", street: "", zip: "90345", city: "Nürnberg" },
    conf: "community", verified: "2026-12",
    note: { zh: "O2 移动与 DSL 合同均使用纽伦堡统一地址。可在 Mein O2 中在线解约。", de: "Einheitliche Anschrift Nürnberg für Mobilfunk und DSL. Online-Kündigung über Mein O2." },
    sources: ["https://hilfe.o2online.de/o2-mobilfunk-vertrag-tarife-15/kuendigungsanschrift-und-faxnummer-169100"] },
  { id: "1und1", name: "1&1", aliases: ["1und1", "1 und 1"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "1&1 Telecom GmbH\nKundenservice", street: "Elgendorfer Straße 57", zip: "56410", city: "Montabaur" },
    conf: "community", verified: "2026-12",
    note: { zh: "传真号码各来源不一致，请勿依赖。可在 1&1 Control-Center 在线解约。", de: "Faxnummern widersprüchlich – nicht verwenden. Online-Kündigung im 1&1 Control-Center." },
    sources: ["https://www.volders.de/1und1-kuendigen"] },
  { id: "congstar", name: "congstar", aliases: [], cats: ["mobilfunk", "internet"],
    postal: { recipient: "congstar GmbH", street: "Postfach 1165", zip: "61466", city: "Kronberg" },
    conf: "official", verified: "2026-12",
    note: { zh: "地址取自 congstar 官方表格。也可在 meincongstar 在线解约。", de: "Anschrift aus einem offiziellen congstar-Formular. Online-Kündigung über meincongstar." },
    sources: ["https://www.congstar.de/fileadmin/files_congstar/documents/Formulare/Vertragsuebernahme_Mobilfunktarif.pdf"] },
  { id: "freenet", name: "freenet", aliases: ["mobilcom-debitel", "freenet Mobilfunk", "klarmobil"], cats: ["mobilfunk", "internet"],
    postal: { recipient: "freenet DLS GmbH", street: "Hollerstraße 126", zip: "24782", city: "Büdelsdorf" },
    conf: "official", verified: "2026-12",
    note: { zh: "地址来自 freenet 官方 Impressum；部分指南给出 99076 Erfurt 客服地址。App 中有 Kündigungsbutton。", de: "Anschrift laut Impressum; manche Ratgeber nennen Kundenservice 99076 Erfurt. Kündigungsbutton in der App." },
    sources: ["https://www.freenet.de/impressum/"] },
  { id: "pyur", name: "PŸUR", aliases: ["PYUR", "Tele Columbus", "primacom"], cats: ["internet"],
    postal: { recipient: "Tele Columbus AG\nKundenservice PŸUR", street: "Postfach 11 06 08", zip: "10836", city: "Berlin" },
    conf: "community", verified: "2026-12",
    note: { zh: "多个指南一致给出此邮政信箱。", de: "Mehrere Ratgeber nennen übereinstimmend dieses Postfach." },
    sources: ["https://www.dslweb.de/pyur-kuendigung.php"] },
  { id: "dglasfaser", name: "Deutsche Glasfaser", aliases: ["DG"], cats: ["internet"],
    postal: { recipient: "Deutsche Glasfaser\nKundenservice", street: "Am Kuhm 31", zip: "46325", city: "Borken" },
    email: "info@deutsche-glasfaser.de",
    conf: "official", verified: "2026-12",
    note: { zh: "地址与邮箱来自官方 AGB/隐私声明。部分指南给出 Ostlandstraße 5, 46325 Borken。", de: "Anschrift/E-Mail aus offiziellen AGB/Datenschutzhinweisen. Manche Ratgeber nennen Ostlandstraße 5." },
    sources: ["https://www.deutsche-glasfaser.de/fileadmin/content/pdf/downloads/vertragliche_unterlagen/Datenschutzhinweise.pdf"] },
  { id: "eon", name: "E.ON", aliases: ["EON", "E.ON Energie"], cats: ["strom", "gas"],
    postal: { recipient: "E.ON Energie Deutschland GmbH", street: "Arnulfstraße 203", zip: "80634", city: "München" },
    email: "kundenservice@eon.de",
    conf: "community", verified: "2026-12",
    note: { zh: "E.ON 有地区客服中心（汉堡、卡塞尔、兰茨胡特等），请以最近一张账单上的地址为准。", de: "E.ON hat regionale Kundencenter (Hamburg, Kassel, Landshut …) – Anschrift auf der letzten Rechnung prüfen." },
    sources: ["https://utopia.de/ratgeber/eon-kuendigen-so-beendest-du-den-vertrag-mit-dem-stromanbieter"] },
  { id: "vattenfall", name: "Vattenfall", aliases: [], cats: ["strom", "gas"],
    postal: { recipient: "Vattenfall Europe Sales GmbH", street: "Amerigo-Vespucci-Platz 2", zip: "20457", city: "Hamburg" },
    email: "onlineservice@vattenfall.de",
    cancelUrl: "https://www.vattenfall.de/kuendigen",
    conf: "official", verified: "2026-12",
    note: { zh: "地址来自 2025年1月版 AGB。旧地址 Überseering 12 已过时。", de: "Anschrift laut AGB (Stand Januar 2025). Die alte Adresse Überseering 12 ist veraltet." },
    sources: ["https://www.vattenfall.de/kuendigen", "https://www.vattenfall.de/geschaeftskunden-impressum"] },
  { id: "mcfit", name: "McFIT", aliases: ["RSG Group", "John Reed", "High5"], cats: ["fitness"],
    postal: { recipient: "RSG Group GmbH\nMcFIT Kündigungszentrale", street: "Tannenberg 4", zip: "96132", city: "Schlüsselfeld" },
    email: "info@rsggroup.com",
    conf: "community", verified: "2026-12",
    note: { zh: "邮箱各来源不一（info@rsggroup.com / info@mcfit.com）。McFIT 官网有在线解约（Kündigungsbutton）。", de: "E-Mail-Angaben widersprüchlich (info@rsggroup.com / info@mcfit.com). Online-Kündigung über den Kündigungsbutton auf mcfit.com." },
    sources: ["https://www.anwalt.org/kuendigung/mcfit/"] },
  { id: "fitx", name: "FitX", aliases: [], cats: ["fitness"],
    postal: { recipient: "FitX Deutschland GmbH\nZentrale Mitgliederverwaltung", street: "Stoppenberger Straße 61", zip: "45141", city: "Essen" },
    conf: "community", verified: "2026-12",
    note: { zh: "邮箱说法不一，建议使用 FitX 会员区或官网在线解约表单（自动确认）。", de: "E-Mail-Angaben widersprüchlich – besser Members Area / Online-Formular auf fitx.de (automatische Bestätigung)." },
    sources: ["https://www.volders.de/fitx-kuendigen"] },
  { id: "sky", name: "Sky", aliases: ["Sky Deutschland", "WOW", "Sky Q"], cats: ["streaming"],
    postal: { recipient: "Sky Deutschland Fernsehen GmbH & Co. KG\nKundenbetreuung", street: "", zip: "22033", city: "Hamburg" },
    conf: "community", verified: "2026-12",
    note: { zh: "以送达日期为准。智能卡/接收器需在2周内退回。Sky 与 RTL Deutschland 已于2026年合并，地址可能变化。", de: "Maßgeblich ist der Zugang bei Sky. Smartcard/Receiver binnen 2 Wochen zurücksenden. Seit 2026 gemeinsames Unternehmen mit RTL Deutschland – Adressänderungen möglich." },
    sources: ["https://www.anwalt.org/kuendigung/sky/"] },
  { id: "huk", name: "HUK-COBURG", aliases: ["HUK", "HUK24"], cats: ["kfz", "versicherung"],
    postal: { recipient: "HUK-COBURG", street: "Bahnhofsplatz", zip: "96444", city: "Coburg" },
    email: "info@huk-coburg.de",
    conf: "official", verified: "2026-12",
    note: { zh: "HUK 官方页面确认可通过 info@huk-coburg.de 邮件解约。", de: "Laut HUK ist die Kündigung per E-Mail an info@huk-coburg.de möglich." },
    sources: ["https://www.huk.de/fahrzeuge/ratgeber/kfz-versicherung-kuendigen.html"] },
  { id: "allianz", name: "Allianz", aliases: ["Allianz Versicherung"], cats: ["kfz", "versicherung"],
    postal: { recipient: "Allianz Versicherungs-AG", street: "", zip: "10900", city: "Berlin" },
    cancelUrl: "https://www.allianz.de/service/kuendigung/",
    conf: "community", verified: "2026-12",
    note: { zh: "人寿保险寄往 Allianz Lebensversicherungs-AG, 10850 Berlin。官网可在线解约。", de: "Lebensversicherung: Allianz Lebensversicherungs-AG, 10850 Berlin. Online-Kündigung auf allianz.de." },
    sources: ["https://www.allianz.de/service/kuendigung/"] },
  { id: "adac", name: "ADAC", aliases: ["ADAC Mitgliedschaft"], cats: ["verein"],
    postal: { recipient: "ADAC e.V.\nMitgliederservice", street: "Hansastraße 19", zip: "80686", city: "München" },
    email: "service@adac.de",
    cancelUrl: "https://www.adac.de/mitgliedschaft/kuendigung/",
    conf: "official", verified: "2026-12", formOverride: "text",
    note: { zh: "ADAC 官方接受 Textform（Email/信件/在线表单），会发送邮件确认。", de: "ADAC akzeptiert Textform (E-Mail, Brief, Online-Formular) und bestätigt per E-Mail." },
    sources: ["https://www.adac.de/mitgliedschaft/kuendigung/"] },
  { id: "rundfunk", name: "ARD ZDF Deutschlandradio Beitragsservice", aliases: ["GEZ", "Rundfunkbeitrag", "Beitragsservice"], cats: ["rundfunk"],
    postal: { recipient: "ARD ZDF Deutschlandradio\nBeitragsservice", street: "", zip: "50656", city: "Köln" },
    cancelUrl: "https://www.rundfunkbeitrag.de/",
    conf: "official", verified: "2026-12",
    note: { zh: "官方在线表格免费。邮寄时附上证明（如 Abmeldebescheinigung）并签名。", de: "Online-Formular kostenlos. Bei Post: Nachweis beilegen und unterschreiben." },
    sources: ["https://www.verbraucherzentrale-niedersachsen.de/wissen/digitale-welt/rundfunkbeitrag/vom-rundfunkbeitrag-abmelden-119933"] },
  { id: "bahncard", name: "BahnCard (Deutsche Bahn)", aliases: ["BahnCard", "DB", "Deutsche Bahn"], cats: ["bahn"],
    postal: { recipient: "DB Fernverkehr AG\nBahnCard-Service", street: "", zip: "60643", city: "Frankfurt am Main" },
    email: "bahncard-service@bahn.de",
    conf: "community", verified: "2026-12",
    note: { zh: "也可在 DB 账户 → 选项 →「BahnCard kündigen」在线取消。", de: "Auch online im DB-Konto → Optionen → „BahnCard kündigen“." },
    sources: ["https://www.biallo.de/verbraucherschutz/ratgeber/bahncard-kuendigen/"] },
  { id: "netflix", name: "Netflix", aliases: [], cats: ["streaming"], onlineOnly: true,
    cancelUrl: "https://www.netflix.com/cancelplan", conf: "official", verified: "2026-12",
    note: { zh: "登录后在账户中取消，到当前计费周期结束。", de: "Im Konto kündigen, endet zum Ende des Abrechnungszeitraums." }, sources: [] },
  { id: "spotify", name: "Spotify", aliases: [], cats: ["streaming"], onlineOnly: true,
    cancelUrl: "https://www.spotify.com/account/", conf: "official", verified: "2026-12",
    note: { zh: "账户 → 订阅 → 取消。通过 App Store 订阅的需在 Apple 处取消。", de: "Konto → Abo → kündigen. Über App Store abgeschlossen? Dann bei Apple kündigen." }, sources: [] },
  { id: "disney", name: "Disney+", aliases: ["Disney Plus"], cats: ["streaming"], onlineOnly: true,
    cancelUrl: "https://www.disneyplus.com/account", conf: "official", verified: "2026-12",
    note: { zh: "账户 → 订阅 → 取消订阅。", de: "Konto → Abonnement → kündigen." }, sources: [] },
  { id: "dazn", name: "DAZN", aliases: [], cats: ["streaming"], onlineOnly: true,
    cancelUrl: "https://www.dazn.com/myaccount", conf: "official", verified: "2026-12",
    note: { zh: "注意：年度订阅（按月付款）不能提前取消，只能到年底。", de: "Achtung: Jahresabo mit Monatszahlung ist erst zum Laufzeitende kündbar." }, sources: [] },
  { id: "prime", name: "Amazon Prime", aliases: ["Prime Video", "Amazon"], cats: ["streaming"], onlineOnly: true,
    cancelUrl: "https://www.amazon.de/gp/primecentral", conf: "official", verified: "2026-12",
    note: { zh: "Prime 会员中心 → 结束会员资格。未使用权益时可能退还部分费用。", de: "Prime-Mitgliedschaft verwalten → Mitgliedschaft beenden. Ggf. anteilige Erstattung bei Nichtnutzung." }, sources: [] },
  { id: "apple", name: "Apple (App Store-Abos)", aliases: ["iCloud", "Apple Music", "Apple TV+", "App Store"], cats: ["streaming"], onlineOnly: true,
    cancelUrl: "https://support.apple.com/de-de/118428", conf: "official", verified: "2026-12",
    note: { zh: "设置 → Apple ID → 订阅 → 取消。", de: "Einstellungen → Apple-ID → Abonnements → kündigen." }, sources: [] },
  { id: "googleplay", name: "Google Play-Abos", aliases: ["YouTube Premium", "Google One"], cats: ["streaming"], onlineOnly: true,
    cancelUrl: "https://play.google.com/store/account/subscriptions", conf: "official", verified: "2026-12",
    note: { zh: "Google Play → 付款和订阅 → 订阅 → 取消。", de: "Google Play → Zahlungen & Abos → Abos → kündigen." }, sources: [] }
];
