"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/lib/brand";
import { SUPABASE_URL, SUPABASE_KEY, supabaseConfigured } from "@/lib/supabase";

// A simple health page so we can check the app is wired up correctly.
export default function StatusPage() {
  const [db, setDb] = useState(supabaseConfigured ? "checking" : "missing");

  useEffect(() => {
    if (!supabaseConfigured) return;
    fetch(`${SUPABASE_URL}/auth/v1/health`, { headers: { apikey: SUPABASE_KEY } })
      .then((r) => setDb(r.ok ? "ok" : `error ${r.status}`))
      .catch(() => setDb("unreachable"));
  }, []);

  const pill = (s) =>
    s === "ok" ? <span className="pill pill-ok">Connected</span>
    : s === "checking" ? <span className="pill pill-wait">Checking…</span>
    : <span className="pill pill-bad">{s === "missing" ? "Keys missing" : s}</span>;

  return (
    <main className="screen">
      <div className="hero">
        <h1 style={{ fontSize: 26 }}>{BRAND.name} status</h1>
        <p>Used during the build to check everything is connected.</p>
      </div>
      <div className="card">
        <div className="row"><span>App online (Vercel)</span><span className="pill pill-ok">Yes</span></div>
        <div className="row"><span>Database (Supabase)</span>{pill(db)}</div>
      </div>
      {db === "missing" && (
        <p className="note note-warn" style={{ margin: 0 }}>
          Add the two Supabase keys in Vercel, then redeploy.
        </p>
      )}
    </main>
  );
}
