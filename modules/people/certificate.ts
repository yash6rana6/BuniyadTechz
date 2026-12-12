import path from "node:path";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import { verificationUrl } from "@/data/verification";

type Certificate = { salutation?: unknown; fullName: unknown; roleTitle: unknown; department: unknown; joiningDate: unknown; endDate: unknown; reference: unknown };
type Run = [text: string, bold?: boolean];

const value = (input: unknown) => String(input || "").trim();
const date = (input: unknown) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value(input)}T00:00:00Z`));
const asset = (file: string) => path.join(process.cwd(), "modules", "people", "assets", file);

const BLUE = "#1b4f72", GOLD = "#c69344", GREY = "#555555", INK = "#111111";
const W = 792, H = 612, LEFT = 90, WIDTH = W - LEFT * 2;

// Offer BT/OFFR/2026/007 -> certificate BT/CERT/2026/007; older references are used as they are.
export const certificateNumber = (reference: unknown) => value(reference).replace("/OFFR/", "/CERT/");

export async function makeCertificate(record: Certificate, token: string) {
  const qr = await QRCode.toBuffer(verificationUrl(token), { width: 280, margin: 1, color: { dark: "#1B4F72FF", light: "#FFFFFFFF" } });
  const doc = new PDFDocument({ size: "LETTER", layout: "landscape", margin: 0, info: { Title: `Internship certificate ${certificateNumber(record.reference)}`, Author: "Buniyad Techz" } });
  doc.registerFont("Regular", asset("Carlito-Regular.ttf"));
  doc.registerFont("Bold", asset("Carlito-Bold.ttf"));
  doc.registerFont("Italic", asset("Carlito-Italic.ttf"));
  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const done = new Promise<Buffer>((resolve, reject) => { doc.on("end", () => resolve(Buffer.concat(chunks))); doc.on("error", reject); });

  // pdfkit mis-places mixed fonts in centred continued text, so wrap and centre the words ourselves.
  const centered = (runs: Run[], y: number, size: number, lineHeight = size * 1.5) => {
    const words = runs.flatMap(([text, bold]) => text.split(/(?<= )/).filter(Boolean).map((word) => ({ word, font: bold ? "Bold" : "Regular" })));
    const measure = (word: string, font: string) => doc.font(font).fontSize(size).widthOfString(word);
    const lines: (typeof words)[] = [[]];
    let width = 0;
    for (const item of words) {
      const itemWidth = measure(item.word, item.font);
      if (width + measure(item.word.trimEnd(), item.font) > WIDTH && lines[lines.length - 1].length) { lines.push([]); width = 0; }
      lines[lines.length - 1].push(item);
      width += itemWidth;
    }
    lines.forEach((line, index) => {
      const last = line.length - 1;
      const lineWidth = line.reduce((sum, item, i) => sum + measure(i === last ? item.word.trimEnd() : item.word, item.font), 0);
      let x = LEFT + (WIDTH - lineWidth) / 2;
      for (const item of line) {
        doc.font(item.font).fontSize(size).fillColor(INK).text(item.word, x, y + index * lineHeight, { lineBreak: false });
        x += measure(item.word, item.font);
      }
    });
    doc.y = y + lines.length * lineHeight;
  };

  // Frame
  doc.rect(0, 0, W, H).fill("#fbfaf6");
  doc.rect(22, 22, W - 44, H - 44).lineWidth(3).strokeColor(BLUE).stroke();
  doc.rect(32, 32, W - 64, H - 64).lineWidth(0.8).strokeColor(GOLD).stroke();

  // Brand
  doc.image(asset("logo.png"), W / 2 - 26, 50, { width: 52, height: 52 });
  doc.font("Bold").fontSize(15).fillColor(BLUE).text("BUNIYAD TECHZ", 0, 108, { width: W, align: "center" });
  doc.font("Italic").fontSize(9).fillColor(GREY).text("Innovative Web & Software Solutions", 0, 126, { width: W, align: "center" });

  // Title
  doc.font("Bold").fontSize(38).fillColor(BLUE).text("CERTIFICATE", 0, 156, { width: W, align: "center", characterSpacing: 4 });
  doc.font("Bold").fontSize(13).fillColor(GOLD).text("OF INTERNSHIP COMPLETION", 0, 200, { width: W, align: "center", characterSpacing: 3 });

  // Recipient
  doc.font("Italic").fontSize(13).fillColor(GREY).text("This is to certify that", 0, 240, { width: W, align: "center" });
  const name = [value(record.salutation), value(record.fullName)].filter(Boolean).join(" ");
  doc.font("Bold").fontSize(30).fillColor(INK).text(name, 0, 262, { width: W, align: "center" });
  doc.moveTo(W / 2 - 170, 302).lineTo(W / 2 + 170, 302).lineWidth(0.8).strokeColor(GOLD).stroke();

  const department = value(record.department);
  centered([
    ["has successfully completed an internship as "], [value(record.roleTitle), true],
    ...(department ? [[" in the "], [department, true]] as Run[] : []),
    [" at "], ["Buniyad Techz", true], [" from "], [date(record.joiningDate), true], [" to "], [date(record.endDate), true], ["."],
  ], 318, 13);
  doc.font("Regular").fontSize(12).fillColor(GREY).text("We appreciate the dedication and contributions made during the internship and wish every success in future endeavours.", LEFT + 30, doc.y + 10, { width: WIDTH - 60, align: "center", lineGap: 3 });

  // Signature (left)
  const baseY = 470;
  doc.image(asset("signature.png"), 92, baseY - 50, { width: 120 });
  doc.moveTo(80, baseY + 12).lineTo(250, baseY + 12).lineWidth(0.8).strokeColor(INK).stroke();
  doc.font("Bold").fontSize(11).fillColor(INK).text("Authorized Signatory", 80, baseY + 18, { width: 170, align: "center" });
  doc.font("Regular").fontSize(10).fillColor(GREY).text("Buniyad Techz", 80, baseY + 33, { width: 170, align: "center" });

  // Certificate details (centre)
  doc.font("Bold").fontSize(9).fillColor(BLUE).text("CERTIFICATE NO.", 0, baseY - 2, { width: W, align: "center" });
  doc.font("Regular").fontSize(11).fillColor(INK).text(certificateNumber(record.reference), 0, baseY + 11, { width: W, align: "center" });
  doc.font("Bold").fontSize(9).fillColor(BLUE).text("DATE OF COMPLETION", 0, baseY + 32, { width: W, align: "center" });
  doc.font("Regular").fontSize(11).fillColor(INK).text(date(record.endDate), 0, baseY + 45, { width: W, align: "center" });

  // Verification QR (right)
  doc.image(qr, 610, baseY - 52, { width: 78 });
  doc.font("Regular").fontSize(8).fillColor(GREY).text("Scan to verify", 590, baseY + 30, { width: 118, align: "center" });

  doc.font("Italic").fontSize(8).fillColor(GREY).text("info@buniyadtechz.co.in  |  +91 9193198370  |  Moradabad, Uttar Pradesh, India  |  www.buniyadtechz.co.in", 0, 556, { width: W, align: "center" });
  doc.end();
  return done;
}
