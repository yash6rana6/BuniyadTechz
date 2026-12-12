"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import "@/app/admin/admin.css";
import { PasswordChange } from "./PasswordChange";
import { AdminAccounts } from "./AdminAccounts";
import { CareerApplications } from "./CareerApplications";

type RecordItem = { id: string; reference: string; fullName: string; kind: string; roleTitle: string; joiningDate: string; endDate?: string; status: string };
const empty = { salutation: "", fullName: "", kind: "intern", roleTitle: "", department: "", offerDate: new Date().toISOString().slice(0, 10), joiningDate: "", endDate: "", workplace: "Moradabad, Uttar Pradesh, India", compensation: "", responsibilities: "", publicNote: "", status: "offered" };
async function api(url: string, options?: RequestInit) {
  const response = await fetch(url, { credentials: "same-origin", ...options });
  const json = await response.json();
  if (!response.ok) throw Error(json.error?.message || "Request failed");
  return json.data;
}
export function AdminWorkspace() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  async function refresh() { setRecords(await api("/api/admin/people")); }
  useEffect(() => { api("/api/admin/session").then(() => { setAuthenticated(true); return api("/api/admin/people"); }).then(setRecords).catch(() => {}).finally(() => setLoading(false)); }, []);
  async function signIn(event: React.FormEvent) { event.preventDefault(); setError(""); try { await api("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) }); setAuthenticated(true); setPassword(""); await refresh(); } catch (e) { setError((e as Error).message); } }
  async function create(event: React.FormEvent) { event.preventDefault(); setSaving(true); setError(""); try { await api("/api/admin/people", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, endDate: form.endDate || null }) }); setForm(empty); await refresh(); } catch (e) { setError((e as Error).message); } finally { setSaving(false); } }
  async function changeStatus(id: string, status: string) { setError(""); try { await api(`/api/admin/people/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) }); await refresh(); } catch (e) { setError((e as Error).message); } }
  async function signOut() { await api("/api/admin/logout", { method: "POST" }); setAuthenticated(false); setRecords([]); }
  const input = (name: keyof typeof empty, label: string, type = "text", required = false) => <label>{label}<input type={type} required={required} value={form[name]} onChange={e => setForm({ ...form, [name]: e.target.value })} /></label>;
  return <main className="admin-page"><div className="admin-top"><Link href="/" className="admin-wordmark">BUNIYAD <span>TECHZ</span></Link><span>People & letters</span>{authenticated && <button type="button" onClick={signOut}>Sign out</button>}</div><div className="admin-shell">{loading ? <p>Loading…</p> : !authenticated ? <section className="admin-login"><p className="admin-eyebrow">PRIVATE WORKSPACE</p><h1>Welcome back.</h1><p>Sign in to issue offer letters and manage verification records.</p><form onSubmit={signIn}><label>Email<input type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} /></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} /></label><button>Sign in ↗</button></form>{error && <p className="admin-error" role="alert">{error}</p>}</section> : <><div className="admin-heading"><p className="admin-eyebrow">BUNIYAD TECHZ / INTERNAL</p><h1>People & offer letters.</h1><p>Create a record, issue its PDF, and manage what the QR verification page reports.</p></div>{error && <p className="admin-error" role="alert">{error}</p>}<div className="admin-grid"><section className="admin-card"><h2>New offer</h2><form onSubmit={create} className="admin-form"><label>Salutation<select value={form.salutation} onChange={e => setForm({ ...form, salutation: e.target.value })}><option value="">None</option><option value="Mr.">Mr.</option><option value="Ms.">Ms.</option><option value="Mrs.">Mrs.</option><option value="Dr.">Dr.</option></select></label>{input("fullName", "Full name", "text", true)}<label>Engagement<select value={form.kind} onChange={e => setForm({ ...form, kind: e.target.value })}><option value="intern">Intern</option><option value="employee">Employee</option></select></label>{input("roleTitle", "Role title", "text", true)}{input("department", "Department")}{input("offerDate", "Offer date", "date", true)}{input("joiningDate", "Joining date", "date", true)}{input("endDate", "Planned end / last working day", "date")}{input("workplace", "Workplace")}{input("compensation", "Monthly stipend / salary, e.g. ₹10,000 (letter only)")}<label>Responsibilities paragraph (letter only, wrap words in **double stars** to make them bold)<textarea value={form.responsibilities} onChange={e => setForm({ ...form, responsibilities: e.target.value })} /></label><label>Public note (verification page)<textarea value={form.publicNote} onChange={e => setForm({ ...form, publicNote: e.target.value })} /></label><button disabled={saving}>{saving ? "Creating…" : "Create offer ↗"}</button></form></section><section className="admin-card"><h2>Issued records <small>{records.length}</small></h2><p className="admin-hint">An offer starts as “Offered”. Mark it active only when the person actually joins.</p><div className="admin-records">{records.length ? records.map(r => <article key={r.id} className="admin-record"><div><strong>{r.fullName}</strong><span>{r.reference} · {r.roleTitle}</span><span>{r.joiningDate}{r.endDate ? ` — ${r.endDate}` : ""}</span></div><div className="admin-actions"><select aria-label={`Status for ${r.fullName}`} value={r.status} onChange={e => changeStatus(r.id, e.target.value)}><option value="offered">Offered</option><option value="active">Active</option><option value="ended">Ended</option><option value="revoked">Revoked</option></select><a href={`/api/admin/people/${r.id}/offer-letter`}>Download PDF ↗</a></div></article>) : <p>No offers yet. Create the first one.</p>}</div></section></div><CareerApplications /><AdminAccounts /><PasswordChange onChanged={() => { setAuthenticated(false); setRecords([]); setError("Password changed. Sign in again."); }} /></>}</div></main>;
}

