// English translation of the UI and of the built-in data.
// Letters stay in German: German companies expect a German cancellation letter.
import { CATEGORIES, REASONS, PROVIDERS } from "./data.js?v=202612071501";

export const EN_STRINGS = {
  title: "Kündigungshelfer – cancel German contracts fast",
  tagline: "Cancel contracts in Germany: cancellation letter · PDF / e-mail · find the address · do you need registered mail?",
  privacy: "All data is processed only in your browser and never uploaded.",
  s1: "① Choose contract type", s2: "② Provider / recipient", s3: "③ Your details & contract details", s4: "④ Notice period calculator", s5: "Result",
  searchPh: "Type a company name, e.g. Telekom, McFIT, Vattenfall …",
  noLocal: "Not in the built-in database. Click “Search online” to find the address automatically.",
  online: "🔎 Search cancellation address online", searching: "Searching …",
  recipient: "Recipient (editable)", recName: "Recipient name (multi-line)", recStreet: "Street / PO box (Postfach)", recZip: "Postcode", recCity: "City",
  recEmail: "Cancellation e-mail", recFax: "Fax", recUrl: "Online cancellation page",
  checkInvoice: "⚠️ Addresses change: always compare with your latest invoice / contract confirmation – that address takes priority.",
  conf_official: "Official source", conf_community: "Third-party sources (not officially confirmed)", verified: "checked",
  sources: "Sources", useThis: "Use this", openSite: "Open",
  you: "Your details", name: "Name", street: "Street & no.", zip: "Postcode", city: "City", email: "Your e-mail",
  contract: "Contract details", ctype: "Type of cancellation", t_ord: "Ordinary (with notice)", t_ao: "Extraordinary (special right)", t_wd: "Withdrawal (14 days)",
  reason: "Reason", reasonDate: "Date (letter / move / event)", newAddress: "New address", customReason: "Reason (in German)",
  otherBeitragsNo: "Contribution number of the person already paying", payoutIban: "IBAN for refund",
  options: "Add-ons", o_confirm: "Request written confirmation incl. end date", o_noads: "Forbid win-back calls / advertising", o_sepa: "Revoke SEPA direct debit mandate at contract end",
  o_gdpr: "Delete my data after contract end (Art. 17 GDPR)", o_porting: "Keep my phone number (porting)", o_hardware: "Ask how to return rented devices",
  o_meter: "Meter reading follows / final bill", o_payout: "Pay out remaining balance to another account", o_handover: "Appointment for handover / pre-inspection",
  o_deposit: "Account for deposit refund", o_zeugnis: "Request a qualified employment reference",
  extra: "Additional text (optional, in German)", remember: "Remember my details on this device",
  calcStart: "Contract start", calcMin: "Minimum term (months)", calcNotice: "Notice period", calcRenew: "Afterwards", r_monthly: "monthly", r_yearly: "yearly", r_none: "open-ended",
  u_day: "days", u_week: "weeks", u_month: "months", grund: "Basic supply (Grundversorgung)", probezeit: "During probation",
  calcResult: "Earliest end of contract", anytime: "any time", sendBy: "Must arrive by", daysLeft: "Days left", useDate: "Cancellation date (in the letter)", endManual: "or pick a date",
  calcEstimate: "(estimate – enter the contract start for an exact result)",
  v_red: "Signed paper original required", v_amber: "Signed letter / proof of delivery recommended", v_green: "E-mail / PDF is enough – no registered mail needed",
  v_gkv: "Public health insurance: no cancellation needed", v_rundfunk: "Online form or signed letter",
  ch_button: "Cancellation button / online account", ch_email: "E-mail", ch_fax: "Fax (keep transmission report)", ch_brief: "Normal letter",
  ch_einwurf: "Einwurf-Einschreiben (registered, dropped in mailbox)", ch_rueckschein: "Einschreiben mit Rückschein (registered, signed receipt)", ch_bote: "In person / by messenger with witness",
  st_best: "recommended", st_ok: "possible", st_no: "invalid",
  preview: "Letter preview (in German, editable)", pdf: "⬇️ Download PDF", mail: "📧 Send e-mail", copy: "📋 Copy text", print: "🖨️ Print", ics: "📅 Reminder",
  copied: "Copied!", mailNote: "“Send e-mail” opens your mail app with recipient, subject and the full cancellation text filled in – check it and hit send. The e-mail itself is the cancellation; no attachment needed.",
  sendTo: "To", gmail: "Send with Gmail", outlook: "Send with Outlook.com", sharePdf: "📤 Share PDF (as mail attachment)",
  mailLong: "The letter is too long for a mail link: it was copied to the clipboard – paste it into the e-mail (Ctrl/⌘+V).", mailLongCopy: "The letter is too long: click “Copy text” first, then paste it into the e-mail.",
  pdfLib: "PDF library not loaded (offline?) – please reload the page.", needName: "Enter your name under “Your details” first – a cancellation without a name is not valid.", pdfChars: "The PDF font cannot show Chinese characters/emoji – they were replaced by “?”. Please enter your name and address in Latin letters.",
  needEmail: "No cancellation e-mail is known for this provider. Enter one under “Recipient” above (see your invoice or contract confirmation), or send the PDF by post / use the online cancellation page.",
  fillEmail: "📧 Enter recipient e-mail first", pdfSign: "⬇️ PDF (print → sign → send)",
  redSend: "You cannot cancel this by e-mail: download the PDF, print it, sign it by hand and send it by registered mail (in Germany: Einwurf-Einschreiben) or hand it over in person.",
  amberSend: "An e-mail is fine as an advance notice, but it is safer to also send the signed letter by registered mail.",
  noMailSend: "E-mail is not accepted here: use the official online form or sign the PDF and send it by post.",
  signTitle: "Draw signature (optional, text-form only)", signClear: "Clear", signNote: "Where written form is required by law (rent, employment), print and sign with a pen – digital or scanned signatures are invalid.",
  after: "After sending", after1: "Keep proof: sent e-mail, fax transmission report, postal receipt and tracking.", after2: "No confirmation after 2 weeks? Send again by another channel before the deadline.", after3: "Check your bank statements: unauthorised SEPA direct debits can be reversed for 8 weeks.",
  settings: "Settings", close: "Close", proxy: "CORS proxy URL (empty = built-in proxy)",
  settingsNote: "Completely optional – PDF and e-mail work without it. The proxy reads providers’ Impressum / cancellation pages.",
  m_wikidata: "Wikidata: website", m_proxy: "Read official website (proxy)", m_links: "Search links",
  noProxy: "No proxy configured – add a Worker URL in settings to read addresses from websites automatically.",
  found: "Found", nothing: "No results", disclaimer: "Not legal advice. Legal status December 2026 – please double-check important deadlines.",
  pickCat: "Please choose a contract type first", stepHint: "The more you fill in, the better the letter. Leave unknown numbers empty.",
  coTenants: "Other tenants (one per line – all must sign)", supplyAddress: "Supply address", rentalAddress: "Rented flat (street, floor, position)",
  customerNo: "Customer number", contractNo: "Contract number", phoneNo: "Phone number", meterNo: "Meter number", memberNo: "Membership number", policyNo: "Policy number",
  plate: "Licence plate", iban: "IBAN", beitragsNo: "Contribution number (Beitragsnummer)", personnelNo: "Personnel number", cardNo: "Card number", accountEmail: "Account e-mail",
  subjectOverride: "Contract name (optional, e.g. “Tarif MagentaMobil M”)", onlineOnly: "This service can only be cancelled online – no letter needed.", goCancel: "Go to cancellation page →",
  germanLetter: "The letter is written in German, as companies in Germany, Austria and German-speaking Switzerland expect."
};

const CAT_EN = {
  mobilfunk: ["Mobile phone contract", "Since 1 Dec 2021 (TKG) you can cancel monthly with 1 month’s notice once the minimum term is over. Number porting is possible at any time – usually the new provider handles it."],
  internet: ["Internet / DSL / landline", "When switching provider, the new provider can cancel for you (no gap in service). Moving house: special cancellation with 1 month’s notice if the service is not available at the new address (§60 TKG)."],
  strom: ["Electricity", "When you switch supplier, the new supplier usually cancels for you. Basic supply (Grundversorgung): cancel any time with 2 weeks’ notice. Price increase: special right of cancellation."],
  gas: ["Gas", "Same as electricity: the new supplier can cancel; basic supply 2 weeks’ notice; special right of cancellation on price increases."],
  fitness: ["Gym membership", "Contracts from 1 Mar 2022: cancel monthly after the minimum term (1 month’s notice). Moving house alone is usually not a reason for special cancellation (BGH XII ZR 42/15); long-term illness with a doctor’s certificate is."],
  streaming: ["Streaming / digital subscription", "Most streaming services are cancelled in your account with one click, effective at the end of the billing period. Subscriptions bought via App Store / Google Play must be cancelled there."],
  zeitung: ["Newspaper / magazine", "Subscriptions from 1 Mar 2022 can be cancelled monthly after the minimum term."],
  versicherung: ["Insurance (liability, household …)", "Usually 3 months before the end of the insurance year (§11 VVG). Special cancellation up to 1 month after a premium increase or after a claim. Contracts longer than 3 years can be cancelled at the end of year 3."],
  kfz: ["Car insurance", "The insurance year is usually the calendar year → the cancellation must arrive by 30 Nov. Special cancellation within 1 month after a premium increase. If you sell the car the contract passes to the buyer; if you deregister it, the contract ends."],
  krankenkasse: ["Health insurance", "Public health insurance (GKV): since 1 Jan 2021 you don’t cancel yourself – just join the new fund, it notifies the old one electronically (§175 SGB V). 12-month commitment, notice 2 full months. Only private (PKV) or supplementary insurance needs a letter."],
  bank: ["Bank account / credit card", "Consumers can close a current account at any time (§675h BGB, at most 1 month’s notice may be agreed). Move standing orders and direct debits first (statutory account switching service)."],
  verein: ["Club / membership (ADAC …)", "Club statutes (Satzung) are not standard terms and may require a signed letter. Check the statutes; if in doubt, send a signed letter."],
  miete: ["Flat rental (tenant)", "Tenants: 3 months’ notice (§573c BGB), must arrive by the 3rd working day of the month. Written form with handwritten signatures of ALL tenants (§568 BGB) – e-mail/fax/PDF are invalid! Check for a waiver of termination (Kündigungsverzicht) in the contract."],
  arbeit: ["Employment (resignation)", "Statutory notice: 4 weeks to the 15th or end of month (§622 BGB), 2 weeks during probation; the contract or collective agreement may say longer. Written form with original signature (§623 BGB) – e-mail/WhatsApp are invalid. Register as job-seeking within 3 days (§38 SGB III) or your unemployment benefit may be affected."],
  rundfunk: ["Broadcasting fee (GEZ) deregistration", "Not a contract – deregistration only when moving abroad, moving in with someone who already pays, or death. Use the free official online form on rundfunkbeitrag.de (beware of paid fake sites) or a signed letter with proof (e.g. Abmeldebescheinigung). Not retroactive."],
  bahn: ["BahnCard / Deutschlandticket / transit pass", "Cancel the BahnCard subscription a few weeks before it ends (check the current deadline on bahn.de), online in your DB account. The Deutschlandticket can usually be cancelled monthly by the 10th with the issuer."],
  sonstiges: ["Other contract", "For consumer contracts from 1 Oct 2016, standard terms may not require more than text form (§309 Nr. 13 BGB) – cancelling by e-mail is valid."]
};

const REASON_EN = {
  preis: "Price increase", aenderung: "Unilateral contract change (§57 TKG)", umzug_tk: "Moving, service not available at new address (§60 TKG)",
  minderleistung: "Internet much slower than agreed (§57(4) TKG)", umzug: "Moving house", umzug_weit: "Moving to a distant city (with proof)",
  krankheit: "Long-term illness (doctor’s certificate)", beitrag: "Premium increase", schaden: "After an insurance claim", verkauf: "Vehicle sold / deregistered",
  tod: "Death of contract holder (cancellation by heir)", rf_ausland: "Moving abroad", rf_zusammenzug: "Moving in with someone who already pays",
  rf_tod: "Death of the person paying", custom: "Other important reason (your own text)"
};

const PROVIDER_EN = {
  telekom: "Online cancellation form on telekom.de; postal address: customer service Bonn.",
  vodafone: "Former Unitymedia cable contracts (NRW, Hesse, BW): Vodafone West GmbH, Postfach 10 13 30, 44713 Bochum. The address on your invoice is decisive. Cancellation button in the footer of vodafone.de.",
  o2: "Same address in Nuremberg for mobile and DSL. Cancel online via Mein O2.",
  "1und1": "Fax numbers are contradictory – don’t rely on them. Cancel online in the 1&1 Control-Center.",
  congstar: "Address taken from an official congstar form. You can also cancel online via meincongstar.",
  freenet: "Address from the official Impressum; some guides give customer service 99076 Erfurt. Cancellation button in the app.",
  pyur: "Several guides consistently give this PO box.",
  dglasfaser: "Address/e-mail from official terms / privacy notice. Some guides give Ostlandstraße 5.",
  eon: "E.ON has regional customer centres (Hamburg, Kassel, Landshut …) – check the address on your last bill.",
  vattenfall: "Address according to the terms (January 2025). The old address Überseering 12 is outdated.",
  mcfit: "E-mail addresses are contradictory (info@rsggroup.com / info@mcfit.com). Online cancellation via the button on mcfit.com.",
  fitx: "E-mail addresses are contradictory – better use the Members Area / online form on fitx.de (automatic confirmation).",
  sky: "What counts is when Sky receives it. Return smartcard/receiver within 2 weeks. Merged with RTL Deutschland in 2026 – addresses may change.",
  huk: "According to HUK you can cancel by e-mail to info@huk-coburg.de.",
  allianz: "Life insurance: Allianz Lebensversicherungs-AG, 10850 Berlin. Online cancellation on allianz.de.",
  adac: "ADAC accepts text form (e-mail, letter, online form) and confirms by e-mail.",
  rundfunk: "The online form is free. By post: enclose proof and sign.",
  bahncard: "Also online in your DB account → Options → “BahnCard kündigen”.",
  netflix: "Cancel in your account; it ends at the end of the billing period.",
  spotify: "Account → Subscription → Cancel. Subscribed via App Store? Then cancel with Apple.",
  disney: "Account → Subscription → Cancel.",
  dazn: "Note: an annual plan paid monthly can only be cancelled to the end of the term.",
  prime: "Manage Prime membership → End membership. Possibly a partial refund if unused.",
  apple: "Settings → Apple ID → Subscriptions → Cancel.",
  googleplay: "Google Play → Payments & subscriptions → Subscriptions → Cancel."
};

// Deadline rule labels from rules.js (German) → English.
export const EN_RULES = {
  "§573c BGB: 3 Monate, Zugang bis 3. Werktag": "§573c BGB: 3 months, must arrive by the 3rd working day",
  "§622 Abs. 3 BGB: Probezeit 2 Wochen": "§622(3) BGB: probation, 2 weeks",
  "§622 Abs. 1 BGB: 4 Wochen zum 15. oder Monatsende": "§622(1) BGB: 4 weeks to the 15th or end of month",
  "Vertragliche Frist zum Monatsende": "Contractual notice to end of month",
  "§175 SGB V: 2 volle Kalendermonate": "§175 SGB V: 2 full calendar months",
  "§20 StromGVV / GasGVV: 2 Wochen": "§20 StromGVV / GasGVV: 2 weeks",
  "Ohne Vertragsbeginn: heute + Kündigungsfrist": "No contract start: today + notice period",
  "Ende der Mindestlaufzeit": "End of minimum term",
  "Stillschweigend verlängert → jederzeit mit max. 1 Monat Frist (§309 Nr. 9 BGB / §56 TKG)": "Tacitly renewed → any time with at most 1 month’s notice (§309 Nr. 9 BGB / §56 TKG)",
  "Verlängerung um Laufzeitperiode": "Renewed for another term",
  "Altvertrag (vor 01.03.2022): Verlängerung um bis zu 12 Monate": "Old contract (before 1 Mar 2022): renewed for up to 12 months",
  "Unbefristet: heute + Kündigungsfrist": "Open-ended: today + notice period",
  "Monatlich kündbar laut Vertrag": "Cancellable monthly per contract",
  "Art. 266c OR: 3 Monate auf ortsüblichen Termin (Annahme: Monatsende ausser Dezember)": "Art. 266c OR: 3 months to a local termination date (assumed: any month end except December)",
  "Art. 335b OR: Probezeit 7 Tage": "Art. 335b OR: probation, 7 days",
  "Art. 335c OR: 1–3 Monate (je nach Dienstjahr) auf Monatsende": "Art. 335c OR: 1–3 months (by years of service) to month end",
  "KVG: Eingang bis 30.11. → Wechsel auf 31.12. (mit ordentlicher Franchise auch Eingang bis 31.03. → 30.06.)": "KVG: arrival by 30 Nov → switch on 31 Dec (with ordinary deductible also arrival by 31 Mar → 30 Jun)",
  "Abmeldung beim lokalen Werk auf das Auszugsdatum": "Deregister with the local utility for your move-out date",
  "Vertrag / §1116 ABGB: Frist zum Monatsletzten (befristet nach 1 Jahr: 3 Monate, §29 MRG)": "Contract / §1116 ABGB: notice to month end (fixed-term after 1 year: 3 months, §29 MRG)",
  "Probezeit: jederzeit ohne Frist": "Probation: any time, no notice",
  "§20 AngG / §1159 ABGB: 1 Monat zum Monatsletzten": "§20 AngG / §1159 ABGB: 1 month to month end"
};

// Attach English text to the shared data objects (read through L()).
CATEGORIES.forEach((c) => {
  const e = CAT_EN[c.id];
  if (e) { c.name.en = e[0]; c.tips.en = e[1]; }
});
Object.entries(REASON_EN).forEach(([k, v]) => { if (REASONS[k]) REASONS[k].en = v; });
PROVIDERS.forEach((p) => { if (PROVIDER_EN[p.id] && p.note) p.note.en = PROVIDER_EN[p.id]; });
