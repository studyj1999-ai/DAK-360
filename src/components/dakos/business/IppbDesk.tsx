"use client";

import { HeartPulse } from "lucide-react";
import HealthCoverGuide from "../HealthCoverGuide";

/* ─────────────────────────────────────────────────────────────────────
 * Business · IPPB — India Post Payments Bank. All health content in
 * the app lives in this one file inside Business: the health-cover
 * shelf IPPB actually offers at the postal counter, arranged as
 * expandable scheme rows with inline calculators. Facts anchored to
 * IPPB's public material; the postal counter is the bridge, never the
 * promise — IPPB distributes, it never writes insurance.
 * ───────────────────────────────────────────────────────────────────── */

export default function IppbDesk() {
  return (
    <div className="min-w-0 max-w-full space-y-2">
      {/* Back lives in the workspace's sticky BackBar above — no duplicate
          static back row here (it used to scroll out of sight anyway). */}

      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-rose-500 to-emerald-500 flex items-center justify-center shadow-md dak-glow">
          <HeartPulse className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold">IPPB · Health Cover</h1>
          <p className="text-[11px] text-muted-foreground">India Post Payments Bank — health protection at the counter</p>
        </div>
      </div>

      <HealthCoverGuide />
    </div>
  );
}
