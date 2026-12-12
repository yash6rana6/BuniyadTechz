import path from "node:path";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import { verificationUrl } from "@/data/verification";

type Letter = { salutation?: unknown; fullName: unknown; kind: unknown; roleTitle: unknown; department: unknown; offerDate: unknown; joiningDate: unknown; endDate: unknown; workplace: unknown; compensation: unknown; responsibilities: unknown; reference: unknown; verificationToken: unknown };
type Run = [text: string, bold?: boolean];

const value = (input: unknown) => String(input || "").trim();
const date = (input: unknown) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value(input)}T00:00:00Z`));
const asset = (file: string) => path.join(process.cwd(), "modules", "people", "assets", file);

// "**bold** text" -> runs, so admins can bold words inside the responsibilities paragraph.
function markup(text: string): Run[] {
  return text.split("**").map((part, index): Run => [part, index % 2 === 1]).filter(([part]) => part);
}

const BLUE = "#1b4f72", GREY = "#555555", INK = "#000000";
const LEFT = 50, WIDTH = 512, PAGE_BOTTOM = 700;
const COMPANY = "Buniyad Techz";
const CONTACT = "info@buniyadtechz.co.in   |   +91 9193198370   |   Moradabad, Uttar Pradesh, India   |";

export async function makeOfferLetter(record: Letter) {
  const intern = record.kind === "intern";
  const role = value(record.roleTitle);
  const url = verificationUrl(value(record.verificationToken));
  const qr = await QRCode.toBuffer(url, { width: 280, margin: 1, color: { dark: "#1B4F72FF", light: "#FFFFFFFF" } });

  const doc = new PDFDocument({ size: "LETTER", margin: LEFT, bufferPages: true, info: { Title: `Offer letter ${value(record.reference)}`, Author: COMPANY } });
  doc.registerFont("Regular", asset("Carlito-Regular.ttf"));
  doc.registerFont("Bold", asset("Carlito-Bold.ttf"));
  doc.registerFont("Italic", asset("Carlito-Italic.ttf"));
  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const done = new Promise<Buffer>((resolve, reject) => { doc.on("end", () => resolve(Buffer.concat(chunks))); doc.on("error", reject); });

  const rule = (y: number, width = 1.5) => doc.moveTo(48.6, y).lineTo(563.4, y).strokeColor(BLUE).lineWidth(width).stroke();
  const paragraph = (runs: Run[], gapAfter = 13.5) => {
    if (doc.y > PAGE_BOTTOM - 40) doc.addPage();
    const y = doc.y;
    runs.forEach(([text, bold], index) => {
      doc.font(bold ? "Bold" : "Regular").fontSize(11).fillColor(INK);
      const last = index === runs.length - 1;
      if (index === 0) doc.text(text, LEFT, y, { width: WIDTH, continued: !last, lineGap: 0.5 });
      else doc.text(text, { continued: !last, lineGap: 0.5 });
    });
    doc.y += gapAfter;
  };

  // Letterhead
  doc.rect(50, 36, 110, 73.6).fill("#eaf2f8");
  doc.rect(53.6, 41, 102.8, 63.6).fill("#ffffff");
  doc.image(asset("logo.png"), 73.2, 41, { width: 63.6, height: 63.6 });
  doc.font("Bold").fontSize(16).fillColor(BLUE).text("BUNIYAD TECHZ", 170, 34, { lineBreak: false });
  doc.font("Italic").fontSize(9).fillColor(GREY).text("Innovative Web & Software Solutions", 170, 56, { lineBreak: false });
  doc.font("Regular").fontSize(8).text(CONTACT, 170, 68, { lineBreak: false });
  doc.text("www.buniyadtechz.co.in", 170, 78, { lineBreak: false });
  rule(127.8);

  // Reference and date
  doc.font("Bold").fontSize(10).fillColor(INK).text("Ref No.:", LEFT, 148, { continued: true }).font("Regular").text(` ${value(record.reference)}`);
  doc.font("Bold").text("Date:", 413, 148, { continued: true }).font("Regular").text(` ${date(record.offerDate)}`);

  // Title
  const title = intern ? "INTERNSHIP OFFER LETTER" : "EMPLOYMENT OFFER LETTER";
  doc.font("Bold").fontSize(15).fillColor(BLUE);
  const titleWidth = doc.widthOfString(title);
  doc.text(title, LEFT, 184, { width: WIDTH, align: "center" });
  const underlineX = LEFT + (WIDTH - titleWidth) / 2;
  doc.moveTo(underlineX, 204).lineTo(underlineX + titleWidth, 204).strokeColor(BLUE).lineWidth(0.8).stroke();

  // Body
  const name = [value(record.salutation), value(record.fullName)].filter(Boolean).join(" ");
  doc.font("Bold").fontSize(11).fillColor(INK).text(`Dear ${name},`, LEFT, 230);
  doc.y = 256;

  paragraph([["We are pleased to offer you the position of "], [role, true], [" at "], [COMPANY, true], [", effective "], [date(record.joiningDate), true], ["."]], 0);

  const department = value(record.department);
  const during: Run[] = department
    ? [[`During your ${intern ? "internship" : "employment"}, you will be a part of our `], [department, true], [", where you will work closely with the team on real-world projects"]]
    : [[`During your ${intern ? "internship" : "employment"}, you will work closely with our team on real-world projects`]];
  during.push([intern ? " and gain practical industry experience." : " and contribute to the growth of the company."]);
  if (record.endDate) during.push([intern ? " Your internship will continue until " : " This engagement is planned until "], [date(record.endDate), true], ["."]);
  paragraph(during);

  const compensation = value(record.compensation);
  if (compensation) {
    paragraph(intern
      ? [["You will receive a monthly stipend of "], [compensation, true], [" during the internship period, payable at the end of each calendar month, subject to applicable company policies."]]
      : [["You will receive a monthly salary of "], [compensation, true], [", payable at the end of each calendar month, subject to applicable company policies."]]);
  }

  const responsibilities = value(record.responsibilities);
  paragraph(responsibilities
    ? markup(responsibilities)
    : [["As a "], [role, true], [", you will collaborate with team members, participate in project activities, and contribute to client and internal projects while following the company's standards and best practices."]]);

  if (intern) paragraph([["This internship is intended to provide you with practical experience and professional growth. Based on your performance, dedication, and the organization's requirements, you may be considered for a full-time role upon successful completion of the internship."]]);

  paragraph([["We are excited to have you join "], [COMPANY, true], [` and look forward to your contributions. We wish you a successful and rewarding ${intern ? "internship" : "journey"} with us.`]]);

  // Signature block is ~135pt tall and must end above the footer rule.
  let signY = Math.max(doc.y + 14, 552);
  if (signY + 135 > PAGE_BOTTOM + 8) { doc.addPage(); signY = 80; }
  doc.font("Regular").fontSize(11).fillColor(INK).text("For ", LEFT, signY, { continued: true }).font("Bold").text(COMPANY);
  doc.image(asset("signature.png"), LEFT + 2, signY + 22, { width: 112 });
  doc.font("Regular").fontSize(11).fillColor(INK);
  doc.text("Authorized Signatory", LEFT, signY + 92);
  doc.text(COMPANY, LEFT, signY + 106);
  doc.text("info@buniyadtechz.co.in | +91 9193198370", LEFT, signY + 119);
  doc.image(qr, 482, signY + 40, { width: 72 });
  doc.font("Regular").fontSize(7).fillColor(GREY).text("Scan to verify", 470, signY + 115, { width: 96, align: "center" });

  // Footer on every page
  const range = doc.bufferedPageRange();
  for (let index = range.start; index < range.start + range.count; index++) {
    doc.switchToPage(index);
    rule(711.4);
    doc.font("Italic").fontSize(8).fillColor(GREY).text("Buniyad Techz | Moradabad, Uttar Pradesh, India | www.buniyadtechz.co.in", LEFT, 718, { width: WIDTH, align: "center", lineBreak: false });
  }
  doc.end();
  return done;
}
