"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    // Unregister any existing service workers to prevent stale cache issues
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      registrations.forEach((reg) => reg.unregister());
    }).catch(() => {});

    // SW registration disabled temporarily to fix cache issues
    // navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
