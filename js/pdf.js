// DIN 5008 (Form B) letter as PDF via jsPDF (loaded globally from CDN).

// jsPDF's standard fonts only cover WinAnsi (cp1252). Anything else (CJK, emoji, arrows) turns the
// whole line into garbage, so map common symbols and replace the rest with "?".
const CP1252_EXTRA = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
const MAP = { "→": "->", "←": "<-", "⇒": "=>", "≥": ">=", "≤": "<=", "≠": "!=", "✓": "", "✔": "", "\u2009": " ", "\u202f": " ", "\u00a0": " " };
function cleaner() {
  const st = { lossy: false };
  st.fn = (txt) => String(txt ?? "").replace(/[\s\S]/gu, (ch) => {
    if (ch === "\n" || ch === "\t") return ch;
    if (MAP[ch] !== undefined) return MAP[ch];
    const c = ch.codePointAt(0);
    if ((c >= 0x20 && c <= 0x7e) || (c >= 0xa0 && c <= 0xff) || CP1252_EXTRA.includes(ch)) return ch;
    if (/\p{M}|[\u200b-\u200d\ufe0f]/u.test(ch)) return "";
    st.lossy = true; return "?";
  });
  return st;
}

export function makePdf(letter, { signature = null, fold = true } = {}) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const L = 25, R = 20, W = 210 - L - R;
  const st = cleaner(), c = st.fn;
  letter = { ...letter, sender: letter.sender.map(c), recipient: letter.recipient.map(c), dateLine: c(letter.dateLine), subject: c(letter.subject),
    refs: letter.refs.map(c), salutation: c(letter.salutation), paragraphs: letter.paragraphs.map(c), closing: c(letter.closing), signNames: letter.signNames.map(c) };
  doc.setFont("helvetica", "normal");

  if (fold) {
    doc.setDrawColor(160); doc.setLineWidth(0.2);
    doc.line(3, 105, 8, 105); doc.line(3, 210, 8, 210); doc.line(3, 148.5, 6, 148.5);
  }

  // Sender (top right block) and return line above the address window
  doc.setFontSize(10);
  let y = 20;
  letter.sender.forEach((l) => { doc.splitTextToSize(l, 90).forEach((part) => { doc.text(part, 210 - R, y, { align: "right" }); y += 4.6; }); });

  doc.setFontSize(7);
  doc.text(letter.sender.slice(0, 3).join(" · "), L, 50, { maxWidth: 85 });

  // Address window: 45 mm from top, 20 mm left (Form B), 85 mm wide
  doc.setFontSize(11);
  y = 60;
  // Address window is 85 mm wide and ends ~45 mm below its top; wrap and stop before the date line.
  let rec = letter.recipient.flatMap((l) => doc.splitTextToSize(l, 85));
  if (rec.length > 7) rec = [...rec.slice(0, 4), ...rec.slice(-3)]; // keep street + PLZ/Ort, which come last
  rec.forEach((part) => { doc.text(part, L, y); y += 5; });

  // Date
  doc.setFontSize(11);
  doc.text(letter.dateLine, 210 - R, 100, { align: "right" });

  // Subject + references
  y = 110;
  doc.setFont("helvetica", "bold"); doc.setFontSize(11.5);
  doc.splitTextToSize(letter.subject, W).forEach((l) => { doc.text(l, L, y); y += 5.5; });
  doc.setFont("helvetica", "normal"); doc.setFontSize(10.5);
  letter.refs.forEach((l) => { doc.splitTextToSize(l, W).forEach((part) => { doc.text(part, L, y); y += 5; }); });
  y += 6;

  const line = 5.2;
  const ensure = (h) => { if (y + h > 280) { doc.addPage(); y = 25; } };
  const para = (txt) => {
    const lines = doc.splitTextToSize(txt, W);
    lines.forEach((l) => { ensure(line); doc.text(l, L, y); y += line; });
    y += line * 0.6;
  };
  doc.setFontSize(11);
  para(letter.salutation);
  letter.paragraphs.forEach(para);
  y += 2;
  ensure(40);
  doc.text(letter.closing, L, y);
  y += 4;

  // Signature area
  const nSign = Math.max(1, letter.signNames.length);
  const colW = Math.min(70, (W - 5 * (nSign - 1)) / nSign);
  if (signature) {
    try { doc.addImage(signature, "PNG", L, y, 50, 18); } catch (e) { /* ignore */ }
  }
  y += 22;
  doc.setDrawColor(80); doc.setLineWidth(0.3);
  letter.signNames.forEach((n, i) => {
    const x = L + i * (colW + 5);
    doc.line(x, y, x + colW, y);
    doc.setFontSize(9); doc.splitTextToSize(n, colW).forEach((part, j) => doc.text(part, x, y + 4.5 + j * 4));
  });

  doc.lossy = st.lossy;
  return doc;
}

// Used when the user edited the preview text by hand: lays out the plain text as-is.
export function makePlainPdf(text, { signature = null } = {}) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const L = 25, W = 165, line = 5.2;
  doc.setFont("helvetica", "normal"); doc.setFontSize(11);
  let y = 25;
  const st = cleaner();
  const lines = st.fn(text).split("\n");
  const closingIdx = lines.findIndex((l) => /^Mit freundlichen Gr(ü|ue)(ß|ss)en/.test(l.trim()));
  lines.forEach((raw, i) => {
    const parts = raw.trim() === "" ? [""] : doc.splitTextToSize(raw, W);
    parts.forEach((p) => {
      if (y > 280) { doc.addPage(); y = 25; }
      doc.text(p, L, y); y += line;
    });
    if (i === closingIdx && signature) {
      try { doc.addImage(signature, "PNG", L, y - 1, 50, 18); } catch (e) { /* ignore */ }
    }
  });
  doc.lossy = st.lossy;
  return doc;
}
