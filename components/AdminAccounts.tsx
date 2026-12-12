"use client";
import { useEffect, useState } from "react";

type Account = { id: string; email: string; role: "owner" | "superadmin"; slot: 1 | 2; createdAt: string };

async function request(url: string, options?: RequestInit) {
  const response = await fetch(url, { credentials: "same-origin", ...options });
  const result = await response.json();
  if (!response.ok) throw Error(result.error?.message || "Request failed");
  return result.data;
}

export function AdminAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [email, setEmail] = useState("");
  const [temporaryPassword, setTemporaryPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function refresh() { setAccounts(await request("/api/admin/users")); }
  useEffect(() => {
    request("/api/admin/users").then(setAccounts).catch(error => setMessage(error.message));
  }, []);

  async function create(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      await request("/api/admin/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, temporaryPassword }) });
      setEmail(""); setTemporaryPassword(""); await refresh();
      setMessage("Second superadmin created. Share the temporary password privately; they can change it after signing in.");
    } catch (error) { setMessage((error as Error).message); }
    finally { setBusy(false); }
  }

  async function remove(account: Account) {
    if (!window.confirm(`Delete ${account.email}? Their current sessions will stop working immediately.`)) return;
    setBusy(true); setMessage("");
    try { await request(`/api/admin/users/${account.id}`, { method: "DELETE" }); await refresh(); setMessage("Superadmin account deleted."); }
    catch (error) { setMessage((error as Error).message); }
    finally { setBusy(false); }
  }

  return <section className="admin-card admin-accounts-card"><div><p className="admin-eyebrow">ACCESS CONTROL</p><h2>Superadmins <small>{accounts.length} / 2</small></h2><p className="admin-hint">Both accounts can manage the studio workspace and admin access. The primary account is protected from deletion.</p><div className="admin-account-list">{accounts.map(account => <div className="admin-account" key={account.id}><div><strong>{account.email}</strong><span>{account.role === "owner" ? "Primary superadmin · protected" : "Superadmin"}</span></div>{account.slot === 2 && <button type="button" disabled={busy} onClick={() => remove(account)}>Delete</button>}</div>)}</div></div>{accounts.length < 2 && <form onSubmit={create} className="admin-password-form"><h3>Add second superadmin</h3><label>Email<input type="email" autoComplete="off" required value={email} onChange={event => setEmail(event.target.value)} /></label><label>Temporary password<input type="password" autoComplete="new-password" minLength={12} maxLength={200} required value={temporaryPassword} onChange={event => setTemporaryPassword(event.target.value)} /></label><button disabled={busy}>{busy ? "Creating…" : "Create superadmin ↗"}</button></form>}{message && <p className="admin-account-message" role="status">{message}</p>}</section>;
}
