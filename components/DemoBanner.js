import Link from "next/link";

// Shown on every demo screen so nobody mistakes sample data for real data.
export default function DemoBanner({ backHref = "/demo", backLabel = "Change role" }) {
  return (
    <div className="demo-banner" role="note">
      <span><strong>Demo</strong>, sample data only. Nothing is saved.</span>
      <Link href={backHref}>{backLabel}</Link>
    </div>
  );
}
