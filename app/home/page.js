"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BRAND } from "@/lib/brand";
import { getSupabase } from "@/lib/supabase";
import Icon from "@/components/Icon";

// First signed-in screen. Joining a society is added in the next step.
export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) { router.replace("/"); return; }

    // Wait for Supabase to read the Google login from the page address.
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
      if (session) { setUser(session.user); setReady(true); }
    });
    sb.auth.getSession().then(({ data }) => {
      if (data.session) { setUser(data.session.user); setReady(true); }
      else setTimeout(() => {
        sb.auth.getSession().then(({ data: again }) => {
          if (again.session) { setUser(again.session.user); setReady(true); }
          else router.replace("/");
        });
      }, 1500);
    });
    return () => sub.subscription.unsubscribe();
  }, [router]);

  async function signOut() {
    await getSupabase().auth.signOut();
    router.replace("/");
  }

  if (!ready) {
    return <main className="screen"><p className="muted-sm" role="status">Signing you in…</p></main>;
  }

  const meta = user.user_metadata || {};
  const name = meta.full_name || meta.name || user.email;
  const first = String(name).split(" ")[0];
  const photo = meta.avatar_url || meta.picture;

  return (
    <main className="screen">
      <div className="brand">
        <span className="brand-mark"><Icon name="home" size={18} stroke={2.6} /></span>
        {BRAND.name}
      </div>

      <div className="profile-hello">
        {photo
          ? <img src={photo} alt="" className="hello-photo" referrerPolicy="no-referrer" />
          : <span className="hello-photo hello-initial" aria-hidden="true">{first.charAt(0)}</span>}
        <h1>Hi {first}</h1>
        <p className="muted-sm">{user.email}</p>
      </div>

      <div className="card">
        <div className="row"><strong>Join your society</strong><span className="pill pill-wait">Next step</span></div>
        <p className="muted-sm" style={{ margin: 0, lineHeight: 1.5 }}>
          Soon you will search your society, pick your tower and flat, and the committee will approve you.
        </p>
      </div>

      <span className="spacer" />
      <button type="button" className="btn btn-outline" onClick={signOut}>Sign out</button>
    </main>
  );
}
