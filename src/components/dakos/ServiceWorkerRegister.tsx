"use client";

import { useEffect } from "react";

/**
 * Registers the minimal DAK 360 service worker (public/sw.js).
 * The SW cache-first's fingerprinted media/icons and network-first's CSS/JS
 * chunks (with a cache fallback, so offline still works) — it never
 * intercepts API routes, so data always comes from the network.
 */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Stash the PWA install prompt so the Settings page can offer "Install"
    // whenever the user gets there — the event only fires once per page load.
    const onInstallPrompt = (e: Event) => {
      e.preventDefault();
      (window as unknown as { __dakInstallPrompt?: Event }).__dakInstallPrompt = e;
    };
    window.addEventListener("beforeinstallprompt", onInstallPrompt);

    if (!("serviceWorker" in navigator)) return () => window.removeEventListener("beforeinstallprompt", onInstallPrompt);

    // Service workers require a secure context (https or localhost).
    if (window.location.protocol !== "https:" && window.location.hostname !== "localhost") return () => window.removeEventListener("beforeinstallprompt", onInstallPrompt);

    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Non-fatal: the app works fine without offline static caching.
      });
    };

    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register, { once: true });
    }

    return () => window.removeEventListener("beforeinstallprompt", onInstallPrompt);
  }, []);
  return null;
}
