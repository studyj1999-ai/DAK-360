"use client";

import { ScanBarcode, Smartphone } from "lucide-react";
import ArticleDecoder from "./ArticleDecoder";
import BackBar from "./BackBar";

/* ─────────────────────────────────────────────────────────────────────
 * Independent feature — Barcode & Article Finder.
 * A top-level tool in its own right, alongside Business and Academy.
 * Live scanning uses the phone's on-device BarcodeDetector (nothing is
 * uploaded anywhere). iOS Safari does not support the BarcodeDetector
 * API — the page says so up front, and typing the number works on
 * every device: decode, the check digit and the official tracker link
 * are identical either way.
 * ───────────────────────────────────────────────────────────────────── */

export default function BarcodeFinderPage({ onBack }: { onBack?: () => void }) {
  return (
    <div className="min-w-0 max-w-full space-y-2">
      {onBack && <BackBar onBack={onBack} label="Dashboard" />}
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-md dak-glow">
          <ScanBarcode className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold">Barcode &amp; Article Finder</h1>
          <p className="text-[11px] text-muted-foreground">Scan or type an article number — decode, then track officially</p>
        </div>
      </div>

      {/* iOS note — said up front, not buried in an error message */}
      <div className="flex items-start gap-2 rounded-xl border border-amber-300/60 bg-amber-50/70 p-2.5 dark:border-amber-900 dark:bg-amber-950/20">
        <Smartphone className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
        <p className="text-[11px] leading-4 text-foreground/90">
          <span className="font-bold">iPhone / iPad note:</span> live camera scanning is not supported on iOS —
          type the article number instead. Decoding, the check digit and the official tracker link all work the same.
        </p>
      </div>

      <ArticleDecoder />
    </div>
  );
}
