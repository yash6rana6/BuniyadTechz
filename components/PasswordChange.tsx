"use client";
import { useState } from "react";

export function PasswordChange({ onChanged }: { onChanged: () => void }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (newPassword !== confirmPassword) { setMessage("New passwords do not match."); return; }
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/change-password", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currentPassword, newPassword }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error?.message || "Password change failed");
      setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
      onChanged();
    } catch (error) { setMessage((error as Error).message); }
    finally { setBusy(false); }
  }
  return <section className="admin-card admin-password-card"><div><p className="admin-eyebrow">ACCOUNT SECURITY</p><h2>Change password</h2><p className="admin-hint">Use at least 12 characters. After changing it, sign in again with the new password.</p></div><form onSubmit={submit} className="admin-password-form"><label>Current password<input type="password" autoComplete="current-password" required value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} /></label><label>New password<input type="password" autoComplete="new-password" minLength={12} maxLength={200} required value={newPassword} onChange={event => setNewPassword(event.target.value)} /></label><label>Confirm new password<input type="password" autoComplete="new-password" minLength={12} maxLength={200} required value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} /></label><button disabled={busy}>{busy ? "Saving…" : "Update password ↗"}</button>{message && <p className="admin-error" role="alert">{message}</p>}</form></section>;
}
