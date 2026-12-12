import Link from "next/link";
import { notFound } from "next/navigation";
import { peopleService } from "@/modules/people/service";
import { AppError } from "@/errors/AppError";
import "./verify.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Record verification | Buniyad Techz", robots: { index: false, follow: false } };
const labels: Record<string, string> = { offered: "Offer issued", active: "Employment active", ended: "Engagement ended", revoked: "Record revoked" };
const date = (value: unknown) => value ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`)) : "—";

export default async function VerifyPage({ params }: { params: Promise<{ token: string }> }) {
  let record;
  const { token } = await params;
  try { record = await peopleService.verify(token); }
  catch (error) { if (error instanceof AppError && error.statusCode === 404) notFound(); throw error; }
  const status = String(record.status);
  const revoked = status === "revoked";
  return <main className="verify-page"><header><Link href="/" className="verify-brand">BUNIYAD <span>TECHZ</span></Link><Link href="/">Back to site ↗</Link></header><div className="verify-wrap"><p className="verify-kicker">BUNIYAD TECHZ / OFFICIAL VERIFICATION</p><h1>Record<br />verification.</h1><p className="verify-intro">This page is the live status of an offer or engagement issued by Buniyad Techz. Details may change if the record is updated.</p><section className="verify-card"><div className="verify-card-top"><span>REFERENCE {String(record.reference)}</span><strong className={`verify-status ${status}`}>{labels[status] || status}</strong></div>{revoked ? <p className="verify-revoked">This record has been revoked. Please contact Buniyad Techz before relying on any copy of the letter.</p> : <><h2>{String(record.fullName)}</h2><p className="verify-role">{String(record.roleTitle)} · {record.kind === "intern" ? "Internship" : "Employment"}</p><dl><div><dt>Offer date</dt><dd>{date(record.offerDate)}</dd></div><div><dt>Joining date</dt><dd>{date(record.joiningDate)}</dd></div><div><dt>Last working day / planned end</dt><dd>{date(record.endDate)}</dd></div>{Boolean(record.department) && <div><dt>Department</dt><dd>{String(record.department)}</dd></div>}{Boolean(record.workplace) && <div><dt>Workplace</dt><dd>{String(record.workplace)}</dd></div>}</dl>{Boolean(record.publicNote) && <p className="verify-note">{String(record.publicNote)}</p>}{record.certificateAvailable && <div className="verify-certificate"><div><strong>Internship completed</strong><span>The completion certificate for this internship is available.</span></div><a href={`/api/verify/${encodeURIComponent(token)}/certificate`} download>Download certificate ↓</a></div>}</>}</section><p className="verify-disclaimer">“Offer issued” confirms the document was created. It does not confirm that employment began. “Employment active” is set by the Buniyad Techz team after joining.</p><p className="verify-contact">Questions about this record? <a href="mailto:info@buniyadtechz.co.in">info@buniyadtechz.co.in ↗</a></p></div></main>;
}

