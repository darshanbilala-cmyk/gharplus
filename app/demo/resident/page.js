"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import DemoBanner from "@/components/DemoBanner";
import { DEMO, rupees } from "@/lib/demo-data";

const SHORTCUTS = [
  { label: "Pre-approve", icon: "userPlus" },
  { label: "Daily help", icon: "broom" },
  { label: "Complaints", icon: "wrench" },
  { label: "Amenities", icon: "calendar" },
  { label: "Parking", icon: "car" },
  { label: "Community", icon: "chat" },
  { label: "Election", icon: "ballot" },
  { label: "SOS", icon: "siren", danger: true },
];

export default function DemoResidentHome() {
  const [gate, setGate] = useState({ ...DEMO.gate, waiting: 1 });
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState("");

  function say(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  }

  function decide(choice) {
    setSheet(false);
    setGate((g) => ({
      ...g,
      waiting: 0,
      inside: choice === "allow" ? g.inside + 1 : g.inside,
      expected: Math.max(0, g.expected - 1),
    }));
    say(
      choice === "allow" ? `${DEMO.atGate.name} allowed in. The guard sees it instantly.`
      : choice === "leave" ? "Guard will keep the parcel at the gate."
      : `${DEMO.atGate.name} was not allowed in.`
    );
  }

  return (
    <div className="app-shell">
      <DemoBanner />
      <main className="app-body">
        <header className="topbar">
          <span className="avatar" aria-hidden="true">A</span>
          <span className="topbar-title">
            <span className="muted-sm">{DEMO.society.replace(" CHS", "")}, {DEMO.role}</span>
            <strong>{DEMO.flat}</strong>
          </span>
          <button className="icon-btn" aria-label="Notifications" onClick={() => say("Notifications open here in the real app.")}>
            <Icon name="bell" size={20} />
          </button>
        </header>

        <section className="gate-card" aria-label="Your gate today">
          <div className="row"><span className="gate-label">Your gate today</span><span className="live"><span className="live-dot" />Live</span></div>
          <div className="gate-stats">
            <div><span className="big">{gate.expected}</span><span className="gate-label">expected</span></div>
            <div><span className="big">{gate.inside}</span><span className="gate-label">inside now</span></div>
          </div>
          <div className="gate-actions">
            <button className="btn btn-white" onClick={() => say("In the real app you add a guest and they get a QR pass on WhatsApp.")}>
              <Icon name="userPlus" size={18} /> Pre-approve
            </button>
            {gate.waiting > 0 ? (
              <button className="btn btn-glass" onClick={() => setSheet(true)}>{gate.waiting} at gate now</button>
            ) : (
              <span className="btn btn-glass" aria-live="polite">No one waiting</span>
            )}
          </div>
        </section>

        <div className="two-col">
          <button className="card tile" onClick={() => say("In the real app this opens your UPI app. The money goes straight to the society, ₹0 fee.")}>
            <span className="muted-sm">Dues, {DEMO.dues.daysLeft} days left</span>
            <span className="tile-big">{rupees(DEMO.dues.amount)}</span>
            <span className="ok-sm">Pay, ₹0 fee</span>
          </button>
          <div className="card tile">
            <span className="row muted-sm">Water tank <Icon name="drop" size={16} /></span>
            <span className="tile-big">{DEMO.waterTank}%</span>
            <span className="bar"><span style={{ width: `${DEMO.waterTank}%` }} /></span>
          </div>
        </div>

        <nav className="card shortcuts" aria-label="Shortcuts">
          {SHORTCUTS.map((s) => (
            <button key={s.label} className="shortcut" onClick={() => say(`${s.label} comes to the demo in a later update.`)}>
              <span className={s.danger ? "sc-icon sc-danger" : "sc-icon"}><Icon name={s.icon} /></span>
              {s.label}
            </button>
          ))}
        </nav>

        <div className="card">
          {DEMO.notices.map((n) => (
            <div key={n.title} className="notice-row">
              <span className="sc-icon sc-small"><Icon name={n.tag === "Notice" ? "megaphone" : "calendar"} size={18} /></span>
              <span className="notice-text"><strong>{n.title}</strong><span className="muted-sm">{n.detail}</span></span>
              <span className="pill pill-wait">{n.tag}</span>
            </div>
          ))}
        </div>
      </main>

      <nav className="tabbar" aria-label="Main">
        <Link href="/demo/resident" aria-current="page" className="tab tab-on"><Icon name="home" />Home</Link>
        <button className="tab" onClick={() => say("Security tab comes to the demo soon.")}><Icon name="shield" />Security</button>
        <button className="tab-centre" aria-label="Invite or approve visitors" onClick={() => (gate.waiting > 0 ? setSheet(true) : say("No visitors waiting right now."))}><Icon name="scan" size={26} /></button>
        <button className="tab" onClick={() => say("Pay tab comes to the demo soon.")}><Icon name="wallet" />Pay</button>
        <button className="tab" onClick={() => say("Community tab comes to the demo soon.")}><Icon name="people" />Community</button>
      </nav>

      {sheet && (
        <div className="sheet-backdrop" onClick={() => setSheet(false)}>
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Visitor at gate" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-photo" aria-hidden="true"><Icon name="people" size={48} stroke={1.5} /><span>Photo by guard</span></div>
            <div>
              <h2 className="sheet-title">{DEMO.atGate.name}</h2>
              <p className="muted-sm" style={{ margin: 0 }}>{DEMO.atGate.company}, {DEMO.atGate.purpose.toLowerCase()}, for {DEMO.flat}</p>
              <p className="ok-sm" style={{ margin: "6px 0 0" }}>{DEMO.atGate.visits}</p>
            </div>
            <button className="btn" onClick={() => decide("allow")}><Icon name="check" size={18} /> Allow entry</button>
            <div className="sheet-row">
              <button className="btn btn-outline" onClick={() => decide("leave")}><Icon name="box" size={18} /> Leave at gate</button>
              <button className="btn btn-outline" onClick={() => say("In the real app this calls the guard's phone.")}><Icon name="phone" size={18} /> Call guard</button>
              <button className="btn btn-outline btn-danger" onClick={() => decide("deny")}><Icon name="x" size={18} /> Deny</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
