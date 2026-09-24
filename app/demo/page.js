import Link from "next/link";
import { BRAND } from "@/lib/brand";
import Icon from "@/components/Icon";

export const metadata = { title: `${BRAND.name} demo` };

const ROLES = [
  { id: "resident", title: "Resident", detail: "Approve visitors, pay dues, raise complaints.", icon: "home", ready: true },
  { id: "guard", title: "Security guard", detail: "Log visitors at the gate, in Hindi, even offline.", icon: "guard", ready: false },
  { id: "committee", title: "Committee", detail: "See dues, complaints and the gate from one dashboard.", icon: "building", ready: false },
];

export default function DemoPicker() {
  return (
    <main className="screen">
      <div className="brand">
        <span className="brand-mark"><Icon name="home" size={18} stroke={2.6} /></span>
        {BRAND.name}
      </div>
      <div className="hero">
        <h1 style={{ fontSize: 28 }}>Try the app as…</h1>
        <p>A sample society with sample people. Tap around freely; nothing you do is saved.</p>
      </div>

      <div className="stack-lg">
        {ROLES.map((r) =>
          r.ready ? (
            <Link key={r.id} href={`/demo/${r.id}`} className="role-card">
              <span className="role-icon"><Icon name={r.icon} /></span>
              <span className="role-text"><strong>{r.title}</strong><span>{r.detail}</span></span>
              <Icon name="chevron" size={18} />
            </Link>
          ) : (
            <div key={r.id} className="role-card role-card-off" aria-disabled="true">
              <span className="role-icon"><Icon name={r.icon} /></span>
              <span className="role-text"><strong>{r.title}</strong><span>{r.detail}</span></span>
              <span className="pill pill-wait">Soon</span>
            </div>
          )
        )}
      </div>

      <span className="spacer" />
      <Link href="/" className="btn btn-ghost">Back to log in</Link>
    </main>
  );
}
