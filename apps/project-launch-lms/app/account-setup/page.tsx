"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { browserSupabase } from "@/lib/supabase-browser";

type SetupKind = "invite" | "recovery";

export default function AccountSetupPage() {
  const [kind, setKind] = useState<SetupKind>("invite");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [working, setWorking] = useState(false);
  const inFlight = useRef(false);

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const address = email.trim();
    const token = code.trim();
    if (!/^\d{6,10}$/.test(token)) {
      setError("Enter the numeric verification code from your latest email.");
      return;
    }
    inFlight.current = true;
    setWorking(true);
    setError("");
    try {
      // Verification only follows an explicit form submission. Opening this page
      // cannot consume a code. Supabase enforces expiration and single use.
      const { data, error: verificationError } = await browserSupabase().auth.verifyOtp({
        email: address,
        token,
        type: kind,
      });
      if (verificationError || !data.session) {
        setError("That code could not be verified. Check the email address, code and email type. If it has expired, request a fresh recovery email or contact your course administrator.");
        return;
      }
      setCode("");
      // The existing password page validates the authenticated session again.
      window.location.replace("/set-password");
    } catch {
      setError("Account verification could not be completed. Please try again or contact your course administrator.");
    } finally {
      inFlight.current = false;
      setWorking(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="setup-heading">
        <p className="eyebrow">Open World Learning Lab</p>
        <h1 id="setup-heading">Verify your account</h1>
        <p>Enter the one-time code from your invitation or password recovery email. Use the email address that received the message.</p>
        <p className="form-note">Continuing signs in the account associated with the code, replacing any current session. You will then choose your password. Do not share your verification code.</p>
        <form className="auth-form" onSubmit={verifyCode}>
          <label htmlFor="setup-kind">Email type</label>
          <select id="setup-kind" value={kind} disabled={working} onChange={event => {
            setKind(event.target.value === "recovery" ? "recovery" : "invite");
            setCode("");
            setError("");
          }}>
            <option value="invite">Course invitation</option>
            <option value="recovery">Password recovery</option>
          </select>
          <label htmlFor="setup-email">Email address</label>
          <input id="setup-email" type="email" autoComplete="email" required disabled={working} value={email} onChange={event => setEmail(event.target.value)} />
          <label htmlFor="setup-code">Verification code</label>
          <input id="setup-code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,10}" maxLength={10} required disabled={working} value={code} onChange={event => setCode(event.target.value)} />
          <button type="submit" className="feedback-button" disabled={working}>{working ? "Verifying…" : "Verify code and continue"}</button>
        </form>
        {error && <p role="alert" className="form-error">{error}</p>}
        <p>Need a fresh code? Open <Link href="/login">Sign in</Link>, select Forgot password, and request a recovery email. If you have not accepted your invitation yet, contact the course administrator for a new invitation.</p>
        <p className="form-note">Accounts remain invitation-only. This page does not register new users.</p>
      </section>
    </main>
  );
}
