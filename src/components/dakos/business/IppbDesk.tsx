"use client";

import { HeartPulse } from "lucide-react";
import HealthCoverGuide from "../HealthCoverGuide";
import IppbGuide from "./IppbGuide";

/* ─────────────────────────────────────────────────────────────────────
 * Business · IPPB — India Post Payments Bank. The complete module:
 * health cover first (the shelf IPPB actually offers at the postal
 * counter), then the full guide — accounts, services, limits, exam
 * facts. Facts anchored to IPPB's public material and the app's
 * verified product book; the postal counter is the bridge, never the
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
          <h1 className="text-base font-bold">IPPB · Complete Guide</h1>
          <p className="text-[11px] text-muted-foreground">India Post Payments Bank — accounts, services &amp; health cover</p>
        </div>
      </div>

      <HealthCoverGuide />

      {/* The complete IPPB module — accounts, services, limits, exam facts.
          Added below the health shelf; nothing above is altered. */}
      <IppbGuide />
    </div>
  );
}
