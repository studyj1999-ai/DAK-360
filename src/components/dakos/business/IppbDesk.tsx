"use client";

import { ArrowLeft, HeartPulse } from "lucide-react";
import HealthCoverGuide from "../HealthCoverGuide";

/* ─────────────────────────────────────────────────────────────────────
 * Business · IPPB — India Post Payments Bank. All health content in
 * the app lives in this one file inside Business: the health-cover
 * shelf IPPB actually offers at the postal counter, arranged as
 * expandable scheme rows with inline calculators. Facts anchored to
 * IPPB's public material; the postal counter is the bridge, never the
 * promise — IPPB distributes, it never writes insurance.
 * ───────────────────────────────────────────────────────────────────── */

interface Props {
  onBack: () => void;
}

export default function IppbDesk({ onBack }: Props) {
  return (
    <div className="min-w-0 max-w-full space-y-2">
      <button onClick={onBack}
        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
        <ArrowLeft className="h-3.5 w-3.5" /> All business tools
      </button>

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
