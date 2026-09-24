"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { LANGUAGES, t } from "@/lib/i18n";

function HouseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

// Show "98450 22113" style while typing
function formatPhone(digits) {
  return digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;
}

export default function LoginPage() {
  const [lang, setLang] = useState("en");
  const [digits, setDigits] = useState("");
  const [status, setStatus] = useState("idle"); // idle | invalid | soon
  const text = t(lang);

  function onPhoneChange(e) {
    setDigits(e.target.value.replace(/\D/g, "").slice(0, 10));
    setStatus("idle");
  }

  function onSend(e) {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setStatus("invalid");
      return;
    }
    // Real OTP login is added in Phase 2. Nothing is sent yet.
    setStatus("soon");
  }

  return (
    <main className="screen" lang={lang}>
      <div className="brand">
        <span className="brand-mark"><HouseIcon /></span>
        {BRAND.name}
      </div>

      <div className="hero">
        <h1>{text.title[0]}<br />{text.title[1]}</h1>
        <p>{text.intro}</p>
      </div>

      <div className="stack">
        <span className="field-label" id="lang-label">{text.language}</span>
        <div className="chips" role="group" aria-labelledby="lang-label">
          {LANGUAGES.map((l) => (
            <button key={l.id} type="button" className="chip" aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
        {text.fallback && <p className="note note-warn" style={{ margin: 0 }}>{text.fallback}</p>}
      </div>

      <form className="stack-lg" onSubmit={onSend} noValidate>
        <label className="stack field-label" htmlFor="phone">
          {text.mobile}
        </label>
        <div className="phone-row">
          <span className="cc">+91</span>
          <input
            id="phone"
            className="phone"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98450 22113"
            value={formatPhone(digits)}
            onChange={onPhoneChange}
            aria-invalid={status === "invalid"}
          />
        </div>
        <button type="submit" className="btn">{text.send}</button>
        {status === "invalid" && <p className="note note-error" role="alert" style={{ margin: 0 }}>{text.invalid}</p>}
        {status === "soon" && <p className="note note-info" role="status" style={{ margin: 0 }}>{text.soon}</p>}
      </form>

      <div className="stack">
        <Link href="/demo" className="btn btn-outline">{text.demo}</Link>
        <span className="fine">{text.demoHint}</span>
      </div>

      <span className="spacer" />
      <p className="fine"><LockIcon /> {text.privacy}</p>
    </main>
  );
}
