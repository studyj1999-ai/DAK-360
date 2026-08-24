"use client";

import { useState, useEffect } from "react";
import { Download, Share, Check, Smartphone, Copy, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function isIOS() {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function isStandalone() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as any).standalone === true;
}

export default function InstallAppCard() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(() => isStandalone());
  const [copied, setCopied] = useState(false);
  const [appUrl, setAppUrl] = useState(() => {
    if (typeof window !== "undefined") return window.location.origin;
    return "";
  });

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setDeferredPrompt(null);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  if (installed) {
    return (
      <Card className="p-4 border-green-200 bg-green-50 dark:bg-green-950/20">
        <div className="flex items-center gap-2.5">
          <div className="dak-row-icon rounded-full bg-green-500 flex items-center justify-center">
            <Check className="h-4 w-4 text-white" />
          </div>
          <div>
            <div className="dak-row-title">DAK 360 is installed</div>
            <div className="dak-row-desc">You're running it as an app, not a browser tab.</div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="dak-tile-icon rounded-lg dak-gradient flex items-center justify-center">
          <Smartphone className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="dak-tile-title">Get the App</h3>
          <p className="dak-tile-desc">Install DAK 360 on your phone — works offline for static pages, opens like a real app, no app store needed.</p>
        </div>
      </div>

      {deferredPrompt && (
        <Button className="w-full" onClick={install}>
          <Download className="h-4 w-4 mr-2" /> Install DAK 360
        </Button>
      )}

      {!deferredPrompt && isIOS() && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">iOS doesn't allow one-tap install. Add it manually:</p>
          <ol className="text-xs space-y-1.5 text-foreground/80">
            <li className="flex items-center gap-1.5"><Share className="h-3.5 w-3.5 flex-shrink-0" /> 1. Tap the Share button in Safari</li>
            <li>2. Scroll down and tap "Add to Home Screen"</li>
            <li>3. Tap "Add" — DAK 360 now opens like any other app</li>
          </ol>
        </div>
      )}

      {!deferredPrompt && !isIOS() && (
        <p className="text-xs text-muted-foreground">
          Your browser will offer to install this automatically after a visit or two — or use the browser menu and look for "Install app" / "Add to Home screen".
        </p>
      )}

      <div className="mt-3 pt-3 border-t border-border flex items-center gap-2">
        <code className="flex-1 text-xs bg-muted/50 px-2 py-1.5 rounded truncate">{appUrl || "…"}</code>
        <Button variant="outline" size="sm" className="h-8 flex-shrink-0" onClick={copyLink}>
          {copied ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </Button>
      </div>
    </Card>
  );
}
