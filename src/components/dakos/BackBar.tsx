"use client";

import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Sticky back row — the way out of any tool stays pinned at the top of
 * the scroll area, one tap away even deep inside a long page.
 *
 * Full-bleed: the negative margins and negative top offset cancel the
 * content padding of the app's scroll container (p-4 / lg:p-6), so the
 * bar spans edge to edge and sits flush under the app header — no
 * content sliver shows above it. Content scrolls cleanly underneath the
 * translucent backdrop-blur surface.
 *
 * Includes safe fallback: if onBack is omitted or undefined, falls back
 * to browser history.
 */
export default function BackBar({ onBack, label, children }: {
  onBack?: () => void;
  label: string;
  children?: ReactNode;
}) {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
    }
  };

  return (
    <div className="sticky z-30 -top-4 -mx-4 mb-2 flex min-h-9 items-center gap-1.5 border-b border-border bg-background/95 px-3 py-1.5 backdrop-blur-md lg:-top-6 lg:-mx-6 lg:px-5">
      <button
        type="button"
        onClick={handleBack}
        aria-label={`Back to ${label}`}
        className="flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground active:scale-95"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="truncate">{label}</span>
      </button>
      {children && (
        <div className="flex min-w-0 items-center gap-1.5 pl-0.5">
          {children}
        </div>
      )}
    </div>
  );
}
