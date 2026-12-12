"use client";
import { useState } from "react";
import { careers } from "@/data/careers";
import { site } from "@/data/site";

const initial = { name: "", email: "", track: "", portfolio: "", message: "", website: "" };

export function CareerForm() {
  const [fields, setFields] = useState(initial);
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState("sending");
    try {
      const response = await fetch("/api/careers/applications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fields) });
      if (!response.ok) throw Error();
      setFields(initial); setState("success");
    } catch { setState("error"); }
  }

  const set = (key: keyof typeof initial, value: string) => setFields(current => ({ ...current, [key]: value }));
  return <form className="career-form" onSubmit={submit}>
    <div className="career-form-row"><label>{careers.form.fields.name}<input required minLength={2} maxLength={120} autoComplete="name" value={fields.name} onChange={event => set("name", event.target.value)} /></label><label>{careers.form.fields.email}<input required type="email" autoComplete="email" value={fields.email} onChange={event => set("email", event.target.value)} /></label></div>
    <div className="career-form-row"><label>{careers.form.fields.track}<select required value={fields.track} onChange={event => set("track", event.target.value)}><option value="" disabled>{careers.form.trackPlaceholder}</option>{careers.paths.items.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}</select></label><label>{careers.form.fields.portfolio}<input type="url" placeholder="https://" value={fields.portfolio} onChange={event => set("portfolio", event.target.value)} /></label></div>
    <label>{careers.form.fields.message}<textarea required minLength={20} maxLength={2000} rows={5} value={fields.message} onChange={event => set("message", event.target.value)} /></label>
    <label className="career-honeypot" aria-hidden="true">{careers.form.fields.website}<input tabIndex={-1} autoComplete="off" value={fields.website} onChange={event => set("website", event.target.value)} /></label>
    <p className="career-form-privacy">{careers.form.privacy}</p>
    <button type="submit" disabled={state === "sending"}>{state === "sending" ? careers.form.sending : careers.form.submit}<span aria-hidden="true">↗</span></button>
    {state === "success" && <p className="career-form-message" role="status">{careers.form.success}</p>}
    {state === "error" && <p className="career-form-message" role="alert">{careers.form.error} <a href={`mailto:${site.contact.email}?subject=Career%20introduction`}>{careers.form.fallback} {site.contact.email}</a></p>}
  </form>;
}
