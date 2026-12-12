import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import { verificationUrl } from "@/data/verification";

type Letter = { fullName: unknown; kind: unknown; roleTitle: unknown; department: unknown; offerDate: unknown; joiningDate: unknown; endDate: unknown; workplace: unknown; compensation: unknown; responsibilities: unknown; reference: unknown; verificationToken: unknown };
const value = (input: unknown) => String(input || "").replaceAll("\u20B9", "INR ");
const date = (input: unknown) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value(input)}T00:00:00Z`));

export async function makeOfferLetter(record: Letter) {
  const url = verificationUrl(value(record.verificationToken));
  const qr = await QRCode.toBuffer(url, { width: 280, margin: 1, color: { dark: "#20271FFF", light: "#FFFFFFFF" } });
  const doc = new PDFDocument({ size: "A4", margin: 56, bufferPages: true, info: { Title: `Offer letter ${value(record.reference)}`, Author: "Buniyad Techz" } });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const done = new Promise<Buffer>((resolve, reject) => { doc.on("end", () => resolve(Buffer.concat(chunks))); doc.on("error", reject); });
  const ink = "#20271f", olive = "#6b7045", gold = "#c69344", grey = "#526057";
  doc.rect(0, 0, 595, 13).fill(ink);
  doc.fillColor(ink).font("Helvetica-Bold").fontSize(22).text("BUNIYAD", 56, 48, { continued: true }).fillColor(gold).text(" TECHZ");
  doc.fillColor(grey).font("Helvetica").fontSize(8.5).text("DIGITAL PRODUCT STUDIO", 57, 78);
  doc.moveTo(56, 108).lineTo(539, 108).strokeColor("#c8cabd").stroke();
  doc.fillColor(olive).font("Helvetica-Bold").fontSize(9).text(value(record.reference), 56, 126);
  doc.fillColor(grey).font("Helvetica").text(date(record.offerDate), 412, 126, { width: 127, align: "right" });
  doc.fillColor(ink).font("Helvetica-Bold").fontSize(25).text(record.kind === "intern" ? "Internship offer letter" : "Employment offer letter", 56, 163);
  doc.moveTo(56, 204).lineTo(539, 204).strokeColor(gold).lineWidth(2).stroke();
  doc.fillColor(ink).font("Helvetica").fontSize(10.5).text(`Dear ${value(record.fullName)},`, 56, 225);
  const intro = `We are pleased to offer you the position of ${value(record.roleTitle)} at Buniyad Techz${record.department ? ` in our ${value(record.department)} team` : ""}. Your proposed joining date is ${date(record.joiningDate)}${record.endDate ? `, and the planned ${record.kind === "intern" ? "internship" : "term"} ends on ${date(record.endDate)}` : ""}.`;
  doc.fillColor(grey).fontSize(10.5).text(intro, 56, 251, { width: 483, lineGap: 4 });
  const boxY = Math.max(doc.y + 18, 326);
  doc.roundedRect(56, boxY, 483, 100, 8).fill("#f2efe5");
  doc.fillColor(olive).font("Helvetica-Bold").fontSize(8).text("ROLE", 73, boxY + 17).text("JOINING", 299, boxY + 17);
  doc.fillColor(ink).font("Helvetica").fontSize(11).text(value(record.roleTitle), 73, boxY + 34, { width: 205 }).text(date(record.joiningDate), 299, boxY + 34);
  doc.fillColor(olive).font("Helvetica-Bold").fontSize(8).text("WORKPLACE", 73, boxY + 59).text(record.endDate ? "PLANNED END" : "ENGAGEMENT", 299, boxY + 59);
  doc.fillColor(ink).font("Helvetica").fontSize(9).text(value(record.workplace), 73, boxY + 75, { width: 205 }).text(record.endDate ? date(record.endDate) : "Ongoing", 299, boxY + 75);
  let y = boxY + 122;
  if (record.compensation) { doc.fillColor(grey).fontSize(10).text(`Compensation: ${value(record.compensation)}`, 56, y, { width: 483, lineGap: 3 }); y = doc.y + 14; }
  if (record.responsibilities) { doc.fillColor(grey).fontSize(10).text(value(record.responsibilities), 56, y, { width: 483, lineGap: 3 }); y = doc.y + 14; }
  doc.fillColor(grey).fontSize(10).text("We look forward to working with you. Please contact us if you have any questions about this offer.", 56, y, { width: 483, lineGap: 3 });
  const signY = Math.max(doc.y + 24, 560);
  doc.fillColor(ink).font("Helvetica-Bold").fontSize(10).text("For Buniyad Techz", 56, signY);
  doc.font("Helvetica").fontSize(9).fillColor(grey).text("Authorized signatory", 56, signY + 20);
  doc.image(qr, 443, 646, { width: 85 });
  doc.fillColor(ink).font("Helvetica-Bold").fontSize(8).text("VERIFY THIS LETTER", 56, 660);
  doc.fillColor(grey).font("Helvetica").fontSize(8).text("Scan the QR code to check this offer and its current status on our website.", 56, 678, { width: 355 });
  doc.fillColor(grey).fontSize(7).text("info@buniyadtechz.co.in  |  +91 9193198370  |  Moradabad, Uttar Pradesh, India", 56, 767);
  doc.moveTo(56, 754).lineTo(539, 754).strokeColor("#c8cabd").lineWidth(1).stroke();
  doc.end();
  return done;
}
