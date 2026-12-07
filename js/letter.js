// Builds the German cancellation letter (plain text + structured parts for the PDF).
import { REASONS } from "./data.js?v=202612071143";
import { fmtDE, parseDate } from "./rules.js?v=202612071143";

const FIELD_LABELS = {
  customerNo: "Kundennummer", contractNo: "Vertragsnummer", phoneNo: "Rufnummer", meterNo: "Zählernummer",
  supplyAddress: "Lieferanschrift", memberNo: "Mitgliedsnummer", policyNo: "Versicherungsnummer",
  plate: "Kennzeichen", iban: "IBAN", beitragsNo: "Beitragsnummer", personnelNo: "Personalnummer",
  cardNo: "Kartennummer", accountEmail: "Konto-E-Mail", rentalAddress: "Mietobjekt"
};
export { FIELD_LABELS };

function fill(tpl, v) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => {
    if (k === "reasonDate") return v.reasonDate ? fmtDE(parseDate(v.reasonDate)) : "[Datum]";
    return v[k] || `[${k}]`;
  });
}

export function buildLetter(cat, v) {
  const cc = v.country || "de";
  const fee = cc === "at" ? "ORF-Beitrag" : cc === "ch" ? "Serafe-Abgabe (Radio-/TV-Abgabe)" : "Rundfunkbeitrag";
  const tenants = cat.id === "miete" && v.coTenants ? v.coTenants.split(/\n|,/).map((s) => s.trim()).filter(Boolean) : [];
  const allNames = [v.name, ...tenants].filter(Boolean);
  const we = allNames.length > 1;
  const ich = we ? "wir" : "ich";
  const Ich = we ? "Wir" : "Ich";
  const mein = we ? "unser" : "mein";
  const mir = we ? "uns" : "mir";

  const sender = [allNames.join(", ") || "[Name]", v.street || "[Straße Nr.]", `${v.zip || "[PLZ]"} ${v.city || "[Ort]"}`.trim()];
  if (v.email) sender.push(v.email);

  const recipient = [];
  (v.recName || "[Empfänger]").split("\n").forEach((l) => l.trim() && recipient.push(l.trim()));
  if (v.recStreet) recipient.push(v.recStreet);
  recipient.push(`${v.recZip || ""} ${v.recCity || ""}`.trim() || "[PLZ Ort]");

  const place = v.city || "";
  const dateLine = `${place ? place + ", " : ""}${fmtDE(new Date())}`;

  // Subject
  let subject;
  const what = v.subjectOverride || cat.subject;
  if (cat.id === "rundfunk") subject = `Abmeldung – ${fee}`;
  else if (cc === "ch" && ["strom", "gas"].includes(cat.id)) subject = `Abmeldung – ${cat.subject}${v.providerName ? " bei " + v.providerName : ""}`;
  else if (cc === "ch" && cat.id === "krankenkasse") subject = "Kündigung der obligatorischen Krankenpflegeversicherung (KVG)";
  else if (v.type === "widerruf" && cc === "at") subject = "Rücktritt vom Vertrag";
  else if (cat.id === "verein") subject = `Austritt / Kündigung der Mitgliedschaft`;
  else if (v.type === "widerruf") subject = `Widerruf ${what === "Vertrag" ? "meines Vertrags" : "– " + what}`;
  else if (v.type === "ausserordentlich") subject = `Außerordentliche Kündigung – ${what}`;
  else subject = `Kündigung – ${what}`;
  if (v.providerName && cat.id !== "rundfunk" && cat.id !== "miete" && cat.id !== "arbeit") subject += ` bei ${v.providerName}`;

  const refs = [];
  (cat.fields || []).forEach((f) => {
    if (f === "coTenants") return;
    if (v[f]) refs.push(`${FIELD_LABELS[f]}: ${v[f]}`);
  });

  const endTxt = v.endDate ? fmtDE(parseDate(v.endDate)) : null;
  const P = [];

  // Main declaration
  if (cat.id === "rundfunk") {
    const r = REASONS[v.reason] || REASONS.custom;
    P.push(`hiermit melde ${ich} ${we ? "uns" : "mich"} zum ${v.reasonDate ? fmtDE(parseDate(v.reasonDate)) : "[Datum]"} ${cc === "ch" ? "von der" : "vom"} ${fee} ab.`);
    P.push(fill(r.text, v));
  } else if (cat.id === "miete") {
    const obj = v.rentalAddress || "[Anschrift, Etage, Lage der Wohnung]";
    P.push(`hiermit kündige${we ? "n" : ""} ${ich} das Mietverhältnis über die Wohnung ${obj} ordentlich und fristgerecht zum ${endTxt || "[Datum]"}, hilfsweise zum nächstmöglichen Zeitpunkt.`);
  } else if (cat.id === "arbeit") {
    P.push(`hiermit kündige ${ich} das mit Ihnen bestehende Arbeitsverhältnis ordentlich und fristgerecht zum ${endTxt || "[Datum]"}, hilfsweise zum nächstmöglichen Zeitpunkt.`);
  } else if (cat.id === "verein") {
    P.push(`hiermit erkläre${we ? "n" : ""} ${ich} ${we ? "unseren" : "meinen"} Austritt und kündige${we ? "n" : ""} ${we ? "unsere" : "meine"} Mitgliedschaft fristgerecht ${endTxt ? `zum ${endTxt}, hilfsweise ` : ""}zum nächstmöglichen Zeitpunkt.`);
  } else if (cat.id === "bank") {
    P.push(`hiermit kündige${we ? "n" : ""} ${ich} ${mein} Girokonto${v.iban ? ` (IBAN ${v.iban})` : ""} einschließlich aller zugehörigen Karten, Unterkonten und Zusatzleistungen ${endTxt ? `zum ${endTxt}, hilfsweise ` : ""}zum nächstmöglichen Zeitpunkt.`);
  } else if (cc === "ch" && ["strom", "gas"].includes(cat.id)) {
    P.push(`hiermit melde${we ? "n" : ""} ${ich} den Bezug an der Lieferadresse ${v.supplyAddress || "[Adresse]"} wegen Auszugs per ${endTxt || (v.reasonDate ? fmtDE(parseDate(v.reasonDate)) : "[Datum]")} ab. Den Zählerstand am Auszugstag teile${we ? "n" : ""} ${ich} Ihnen mit.`);
  } else if (cc === "ch" && cat.id === "krankenkasse") {
    P.push(`hiermit kündige${we ? "n" : ""} ${ich} ${we ? "unsere" : "meine"} obligatorische Krankenpflegeversicherung (Grundversicherung nach KVG) fristgerecht per ${endTxt || "31.12.[Jahr]"}. Die Bestätigung des neuen Versicherers über die lückenlose Weiterversicherung wird Ihnen direkt zugestellt bzw. liegt bei.`);
    P.push(`Allfällige Zusatzversicherungen (VVG) sind von dieser Kündigung nicht betroffen.`);
  } else if (v.type === "widerruf" && cc === "at") {
    P.push(`hiermit trete${we ? "n" : ""} ${ich} gemäß § 11 FAGG von dem ${v.reasonDate ? "am " + fmtDE(parseDate(v.reasonDate)) + " " : ""}abgeschlossenen Vertrag zurück.`);
  } else if (v.type === "widerruf") {
    P.push(`hiermit widerrufe${we ? "n" : ""} ${ich} den von ${mir} ${v.reasonDate ? "am " + fmtDE(parseDate(v.reasonDate)) + " " : ""}abgeschlossenen Vertrag gemäß §355 BGB.`);
  } else if (v.type === "ausserordentlich") {
    const r = REASONS[v.reason] || REASONS.custom;
    P.push(`hiermit kündige${we ? "n" : ""} ${ich} den oben genannten Vertrag außerordentlich ${endTxt ? `zum ${endTxt}` : "zum frühestmöglichen Zeitpunkt"}.`);
    P.push(fill(r.text, v));
    P.push(`Hilfsweise kündige${we ? "n" : ""} ${ich} ordentlich zum nächstmöglichen Zeitpunkt.`);
  } else {
    P.push(`hiermit kündige${we ? "n" : ""} ${ich} den oben genannten Vertrag fristgerecht ${endTxt ? `zum ${endTxt}, hilfsweise ` : ""}zum nächstmöglichen Zeitpunkt.`);
  }

  // Category specific / options
  const o = v.opts || {};
  if (o.porting && v.phoneNo) P.push(`${Ich} beabsichtige${we ? "n" : ""}, die Rufnummer ${v.phoneNo} zu einem anderen Anbieter mitzunehmen. Bitte halten Sie die Rufnummer für die Portierung bereit.`);
  if (o.hardware) P.push(`Bitte teilen Sie ${mir} mit, ob und wie überlassene Leihgeräte (z. B. Router, Receiver, Smartcard) zurückzusenden sind.`);
  if (o.meter) P.push(`Den Zählerstand zum Vertragsende teile${we ? "n" : ""} ${ich} Ihnen gesondert mit. Bitte senden Sie die Schlussrechnung an ${v.newAddress ? "folgende Anschrift: " + v.newAddress : "die oben genannte Anschrift"}.`);
  if (o.payout) P.push(`Bitte überweisen Sie ein etwaiges Restguthaben auf folgendes Konto: ${v.payoutIban || "[IBAN]"}.`);
  if (o.handover) P.push(`Bitte nennen Sie ${mir} zeitnah Terminvorschläge für eine Vorabbesichtigung sowie für die Wohnungsübergabe.`);
  if (o.deposit) P.push(`Die Mietkaution bitte nach Abrechnung auf folgendes Konto überweisen: ${v.payoutIban || "[IBAN]"}.`);
  if (o.zeugnis) P.push(`Ich bitte um die Ausstellung eines qualifizierten Arbeitszeugnisses sowie um Mitteilung, wie mit verbleibenden Urlaubstagen und Überstunden verfahren wird.`);
  if (o.sepa && cc === "ch") P.push(`Die erteilte Lastschriftermächtigung (LSV+/Debit Direct) widerrufe${we ? "n" : ""} ${ich} mit Wirkung zum Vertragsende.`);
  else if (o.sepa) P.push(`Das erteilte SEPA-Lastschriftmandat widerrufe${we ? "n" : ""} ${ich} mit Wirkung zum Vertragsende. Bis dahin fällige Beträge dürfen weiterhin eingezogen werden.`);
  if (o.noads) P.push(`Einer Kontaktaufnahme zum Zwecke der Kundenrückgewinnung oder zu Werbezwecken – gleich auf welchem Weg – widerspreche${we ? "n" : ""} ${ich} ausdrücklich.`);
  if (o.gdpr) P.push(`Nach Vertragsende fordere${we ? "n" : ""} ${ich} Sie ${cc === "ch" ? "gestützt auf das Datenschutzgesetz (DSG)" : "gemäß Art. 17 DSGVO"} auf, ${we ? "unsere" : "meine"} personenbezogenen Daten zu löschen, soweit keine gesetzlichen Aufbewahrungspflichten entgegenstehen.`);
  if (o.confirm !== false) P.push(`Bitte bestätigen Sie ${mir} den Eingang dieser ${cat.id === "rundfunk" ? "Abmeldung" : v.type === "widerruf" ? "Widerrufserklärung" : "Kündigung"}${cat.id === "rundfunk" || v.type === "widerruf" ? "" : " sowie das genaue Vertragsende"} schriftlich innerhalb von 14 Tagen.`);
  if (v.extra) P.push(v.extra);

  const closing = "Mit freundlichen Grüßen";
  // Swiss Standard German has no ß.
  const sw = (x) => (cc === "ch" ? x.replace(/ß/g, "ss") : x);
  const signNames = allNames.length ? allNames : ["[Name]"];

  const text = [
    sender.join("\n"), "", recipient.join("\n"), "", dateLine, "", subject, refs.join("\n"), "",
    "Sehr geehrte Damen und Herren,", "", P.join("\n\n"), "", closing, "", "", signNames.join("            ")
  ].join("\n").replace(/\n{3,}/g, "\n\n\n");

  return { sender: sender.map(sw), recipient, dateLine, subject: sw(subject), refs: refs.map(sw), salutation: "Sehr geehrte Damen und Herren,", paragraphs: P.map(sw), closing: sw(closing), signNames, text: sw(text),
    emailBody: sw([...refs, ...(refs.length ? [""] : []), "Sehr geehrte Damen und Herren,", "", P.join("\n\n"), "", closing, allNames.join(", "), sender.slice(1).join("\n")].join("\n")) };
}
