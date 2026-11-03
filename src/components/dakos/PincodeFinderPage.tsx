"use client";

import { MapPin } from "lucide-react";
import { PostOfficeLookup } from "./PostOfficeLookup";
import BackBar from "./BackBar";

/* ─────────────────────────────────────────────────────────────────────
 * Independent feature — Find Post Office.
 * A top-level tool in its own right under its everyday name, alongside
 * Business and Academy: find any post office in India by PIN code or by name, with the
 * location map shown inline. Official verification stays one tap away.
 * ───────────────────────────────────────────────────────────────────── */

export default function PincodeFinderPage({ onBack }: { onBack?: () => void }) {
  return (
    <div className="min-w-0 max-w-full space-y-2">
      {onBack && <BackBar onBack={onBack} label="Dashboard" />}
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-md dak-glow">
          <MapPin className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold">Find Post Office</h1>
          <p className="text-[11px] text-muted-foreground">Any post office in India — by PIN code or by name</p>
        </div>
      </div>
      <PostOfficeLookup />
    </div>
  );
}
