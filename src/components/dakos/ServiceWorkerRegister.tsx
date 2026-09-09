"use client";

import { useEffect } from "react";

/**
 * Registers the minimal DAK 360 service worker (public/sw.js).
 * The SW only cache-first's fingerprinted /_next/static assets and /icons —
 * it never intercepts API routes, so data always comes from the network.
 */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    // Service workers require a secure context (https or localhost).
    if (window.location.protocol !== "https:" && window.location.hostname !== "localhost") return;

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
  }, []);
  return null;
}
