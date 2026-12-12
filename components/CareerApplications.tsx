"use client";
import { useEffect, useState } from "react";

type Application = { id: string; name: string; email: string; track: string; portfolio: string; message: string; status: "new" | "reviewed"; createdAt: string };

export function CareerApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  async function refresh() {
    const response = await fetch("/api/admin/careers", { credentials: "same-origin" });
    const result = await response.json();
    if (!response.ok) throw Error(result.error?.message || "Could not load applications");
    setApplications(result.data);
  }
  useEffect(() => {
    fetch("/api/admin/careers", { credentials: "same-origin" })
      .then(async response => { const result = await response.json(); if (!response.ok) throw Error(result.error?.message || "Could not load applications"); return result.data; })
      .then(setApplications).catch(error => setError(error.message));
  }, []);

  async function mark(id: string, status: "new" | "reviewed") {
    setBusyId(id); setError("");
    try {
      const response = await fetch(`/api/admin/careers/${id}`, { method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      const result = await response.json();
      if (!response.ok) throw Error(result.error?.message || "Could not update application");
      await refresh();
    } catch (error) { setError((error as Error).message); }
    finally { setBusyId(""); }
  }

  return <section className="admin-card admin-careers-card"><div className="admin-careers-head"><div><p className="admin-eyebrow">NEW PEOPLE</p><h2>Career introductions <small>{applications.filter(item => item.status === "new").length} new</small></h2></div><a href="/careers" target="_blank" rel="noreferrer">View page ↗</a></div>{error && <p className="admin-error" role="alert">{error}</p>}{applications.length ? <div className="admin-careers-list">{applications.map(item => <article key={item.id} className="admin-career-item"><div><span className="admin-career-meta">{item.track} · {new Date(item.createdAt).toLocaleDateString("en-IN")}</span><h3>{item.name}</h3><a href={`mailto:${item.email}`}>{item.email}</a>{item.portfolio && <a href={item.portfolio} target="_blank" rel="noreferrer">View work ↗</a>}</div><p>{item.message}</p><button disabled={busyId === item.id} onClick={() => mark(item.id, item.status === "new" ? "reviewed" : "new")}>{item.status === "new" ? "Mark reviewed" : "Mark new"}</button></article>)}</div> : <p className="admin-hint">No career introductions yet.</p>}</section>;
}
