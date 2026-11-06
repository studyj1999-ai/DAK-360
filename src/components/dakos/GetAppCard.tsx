"use client";

import { useEffect, useState } from "react";
import { CheckCheck, Copy, Download, ExternalLink, FileDown, Globe, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import DateStampLogo from "./DateStampLogo";

/* ─────────────────────────────────────────────────────────────────────
 * GetAppCard — the front door of Settings: the DAK 360 brand mark, the
 * PWA install link and the web app, before any tab. A visitor who opens
 * Settings for any reason sees first that this installs as a real app —
 * no store, no account — and where the web app lives.
 * ───────────────────────────────────────────────────────────────────── */

const WEB_APP_URL = "https://dak-360.vercel.app";

/** The APK route — PWABuilder packages the live PWA into a real, signed APK
 *  (free, no store account). The reportcard link lands on the DAK 360
 *  manifest, one tap from the Android package download. */
const APK_BUILDER_URL = "https://pwabuilder.com/reportcard?site=https%3A%2F%2Fdak-360.vercel.app";

/** Per-platform install path, computed on the device (never during SSR). */
function detectInstallHint(): string {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) {
    return "Android — Chrome menu ⋮ → “Install app” (or “Add to Home screen”).";
  }
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
    return "iPhone / iPad — Safari Share ↑ → “Add to Home Screen”.";
  }
  return "Desktop — the install icon ⊕ in the address bar, or browser menu → Install DAK 360.";
}

export default function GetAppCard({
  installPrompt,
  installed,
  onInstalled,
}: {
  installPrompt: unknown;
  installed: boolean;
  onInstalled: () => void;
}) {
  const [hint, setHint] = useState<string | null>(null);
  const [installing, setInstalling] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setHint(detectInstallHint());
  }, []);

  const install = async () => {
    const prompt = installPrompt as { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> } | null;
    if (!prompt) return;
    setInstalling(true);
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice?.outcome === "accepted") onInstalled();
    } finally {
      setInstalling(false);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(WEB_APP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable — the Open button still works */ }
  };

  return (
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      {/* brand block — the landing navy, the date-stamp mark, the promise */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#16337A] via-[#10295C] to-[#0A1F44] p-5">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-14 -top-16 h-48 w-48 rounded-full bg-white/5 blur-3xl"
        />
        <div className="relative flex items-center gap-4">
          <DateStampLogo size={84} className="ring-1 ring-white/15" />
          <div className="min-w-0">
            <h2 className="text-base font-bold tracking-tight text-white">Get DAK 360</h2>
            <p className="mt-1 text-[11px] leading-[1.6] text-white/70">
              The full app, on your device — no store, no account, works offline.
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/85">
                <Smartphone className="h-2.5 w-2.5" /> PWA
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-200">
                Free · no ads
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* actions */}
      <div className="space-y-2.5 p-4">
        {/* install row */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl dak-gradient text-white">
            <Download className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Install the app</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
              {installed
                ? "Installed — you are running the standalone app."
                : installPrompt
                  ? "One tap — DAK 360 gets its own icon and opens full-screen."
                  : (hint ?? "Add to Home screen from your browser menu — it opens full-screen and works offline.")}
            </p>
          </div>
          {installPrompt && !installed ? (
            <Button size="sm" className="shrink-0 h-8" onClick={install} disabled={installing}>
              {installing ? "Installing…" : "Install"}
            </Button>
          ) : installed ? (
            <CheckCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Badge variant="outline" className="shrink-0 py-0 text-[9px] font-bold uppercase tracking-wider">
              Free
            </Badge>
          )}
        </div>

        {/* web app row */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
            <Globe className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Web app</p>
            {/* domain on its own line so it never truncates mid-name on a
                narrow phone; the tagline can give way instead */}
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
              <span className="block truncate font-semibold text-foreground/80">dak-360.vercel.app</span>
              <span className="hidden truncate sm:block">opens anywhere, always the latest version</span>
            </p>
          </div>
          {/* compact on phones: icon-only copy beside a worded open —
              aria-labels carry the words, the domain keeps its room */}
          <Button
            size="sm"
            variant="outline"
            className="h-8 w-8 shrink-0 p-0"
            aria-label="Copy the web app link"
            title="Copy the web app link"
            onClick={copyLink}
          >
            {copied ? <CheckCheck className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          </Button>
          <a href={WEB_APP_URL} target="_blank" rel="noopener noreferrer" className="shrink-0">
            <Button size="sm" variant="outline" className="h-8">
              <ExternalLink className="h-3.5 w-3.5" /> Open
            </Button>
          </a>
        </div>
        {/* Android APK row — a real, signed APK built from the live PWA
            (PWABuilder, free). For any Android phone that wants a file, not
            a store — the same app, packaged. */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <FileDown className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Android APK</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
              <span className="block truncate font-semibold text-foreground/80">PWABuilder — free, signed</span>
              <span className="hidden truncate sm:block">the live app packaged as a real APK — no store account</span>
            </p>
          </div>
          <a href={APK_BUILDER_URL} target="_blank" rel="noopener noreferrer" className="shrink-0">
            <Button size="sm" variant="outline" className="h-8">
              <FileDown className="h-3.5 w-3.5" /> Get APK
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
