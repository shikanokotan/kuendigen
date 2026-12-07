// DIN 5008 (Form B) letter as PDF via jsPDF (loaded globally from CDN).

export function makePdf(letter, { signature = null, fold = true } = {}) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const L = 25, R = 20, W = 210 - L - R;
  doc.setFont("helvetica", "normal");

  if (fold) {
    doc.setDrawColor(160); doc.setLineWidth(0.2);
    doc.line(3, 105, 8, 105); doc.line(3, 210, 8, 210); doc.line(3, 148.5, 6, 148.5);
  }

  // Sender (top right block) and return line above the address window
  doc.setFontSize(10);
  let y = 20;
  letter.sender.forEach((l) => { doc.text(l, 210 - R, y, { align: "right" }); y += 4.6; });

  doc.setFontSize(7);
  doc.text(letter.sender.slice(0, 3).join(" · "), L, 50, { maxWidth: 85 });

  // Address window: 45 mm from top, 20 mm left (Form B), 85 mm wide
  doc.setFontSize(11);
  y = 60;
  letter.recipient.forEach((l) => { doc.text(l, L, y); y += 5; });

  // Date
  doc.setFontSize(11);
  doc.text(letter.dateLine, 210 - R, 100, { align: "right" });

  // Subject + references
  y = 110;
  doc.setFont("helvetica", "bold"); doc.setFontSize(11.5);
  doc.splitTextToSize(letter.subject, W).forEach((l) => { doc.text(l, L, y); y += 5.5; });
  doc.setFont("helvetica", "normal"); doc.setFontSize(10.5);
  letter.refs.forEach((l) => { doc.text(l, L, y); y += 5; });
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
  const colW = Math.min(70, W / Math.max(1, letter.signNames.length));
  if (signature) {
    try { doc.addImage(signature, "PNG", L, y, 50, 18); } catch (e) { /* ignore */ }
  }
  y += 22;
  doc.setDrawColor(80); doc.setLineWidth(0.3);
  letter.signNames.forEach((n, i) => {
    const x = L + i * (colW + 5);
    doc.line(x, y, x + colW, y);
    doc.setFontSize(9); doc.text(n, x, y + 4.5);
  });

  return doc;
}

// Used when the user edited the preview text by hand: lays out the plain text as-is.
export function makePlainPdf(text, { signature = null } = {}) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const L = 25, W = 165, line = 5.2;
  doc.setFont("helvetica", "normal"); doc.setFontSize(11);
  let y = 25;
  const lines = text.split("\n");
  const closingIdx = lines.findIndex((l) => /^Mit freundlichen Grüßen/.test(l.trim()));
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
  return doc;
}
