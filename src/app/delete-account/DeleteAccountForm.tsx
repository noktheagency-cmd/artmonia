"use client";

import { useMemo, useState, type FormEvent } from "react";
import { createClient, type Session } from "@supabase/supabase-js";
import styles from "./delete.module.css";

// The mobile app uses its own Supabase project, separate from the website's. These values are public.
const MOBILE_SUPABASE_URL = process.env.NEXT_PUBLIC_MOBILE_SUPABASE_URL || "https://azhriwieowdeuvbqjqvl.supabase.co";
const MOBILE_SUPABASE_KEY = process.env.NEXT_PUBLIC_MOBILE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_zZFB8fSOGRhO1rymhETwKQ_xJhlWE00";
const CONFIRM_WORD = "SİL";

type Step = "login" | "confirm" | "done";

export default function DeleteAccountForm() {
  const db = useMemo(() => createClient(MOBILE_SUPABASE_URL, MOBILE_SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  }), []);
  const [step, setStep] = useState<Step>("login");
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function signIn(event: FormEvent) {
    event.preventDefault();
    setError(""); setBusy(true);
    const { data, error: signInError } = await db.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    setBusy(false);
    if (signInError || !data.session) {
      setError(signInError?.message.toLowerCase().includes("email not confirmed")
        ? "E-poçt ünvanı təsdiqlənməyib. Silmə üçün bizə e-poçtla yazın."
        : "E-poçt və ya şifrə yanlışdır.");
      return;
    }
    setPassword("");
    setSession(data.session);
    setStep("confirm");
  }

  async function deleteAccount(event: FormEvent) {
    event.preventDefault();
    if (!session || confirmText.trim().toLocaleUpperCase("az") !== CONFIRM_WORD) return;
    setError(""); setBusy(true);
    try {
      const response = await fetch(`${MOBILE_SUPABASE_URL}/functions/v1/delete-account`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}`, apikey: MOBILE_SUPABASE_KEY },
        body: JSON.stringify({ confirm: "DELETE" }),
      });
      if (!response.ok) throw new Error(String(response.status));
      await db.auth.signOut({ scope: "local" }).catch(() => undefined);
      setSession(null);
      setStep("done");
    } catch {
      setError("Hesabı silmək alınmadı. Bir az sonra yenidən cəhd edin və ya artmoniaacademy@gmail.com ünvanına yazın.");
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    await db.auth.signOut({ scope: "local" }).catch(() => undefined);
    setSession(null); setConfirmText(""); setError(""); setStep("login");
  }

  if (step === "done") {
    return <div className={styles.panel} role="status"><h2>Hesabınız silindi</h2><p>Artmonia Mobile hesabınız və əlaqəli məlumatlarınız silindi. Tətbiqi cihazınızdan da silə bilərsiniz.</p></div>;
  }

  if (step === "confirm") {
    return (
      <form className={styles.panel} onSubmit={deleteAccount}>
        <h2>Silməni təsdiqləyin</h2>
        <p>Daxil olduğunuz hesab: <strong>{session?.user.email}</strong></p>
        <p className={styles.warning}>Bu əməliyyat geri qaytarılmır. Hesabınız və yuxarıda sadalanan məlumatlar dərhal silinəcək.</p>
        <label htmlFor="confirm-text">Təsdiq üçün <strong>{CONFIRM_WORD}</strong> yazın</label>
        <input id="confirm-text" value={confirmText} onChange={(e) => setConfirmText(e.target.value)} autoComplete="off" disabled={busy} />
        {error ? <p className={styles.error} role="alert">{error}</p> : null}
        <div className={styles.actions}>
          <button type="submit" className={styles.danger} disabled={busy || confirmText.trim().toLocaleUpperCase("az") !== CONFIRM_WORD}>{busy ? "Silinir…" : "Hesabımı həmişəlik sil"}</button>
          <button type="button" className={styles.secondary} onClick={() => void cancel()} disabled={busy}>Ləğv et</button>
        </div>
      </form>
    );
  }

  return (
    <form className={styles.panel} onSubmit={signIn}>
      <h2>Hesabınıza daxil olun</h2>
      <label htmlFor="email">E-poçt</label>
      <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={busy} />
      <label htmlFor="password">Şifrə</label>
      <input id="password" type="password" autoComplete="current-password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} disabled={busy} />
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      <div className={styles.actions}>
        <button type="submit" className={styles.primary} disabled={busy}>{busy ? "Yoxlanılır…" : "Daxil ol"}</button>
      </div>
    </form>
  );
}
