"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/**
 * ThemeToggle — the sun/moon quick switch for the top bar.
 *
 * One tap flips the whole app between light and dark (an explicit choice,
 * saved on the device exactly like picking it in Settings → Appearance).
 * The icon always shows the mode you are IN — sun on light, moon on dark —
 * and it re-syncs instantly if the theme is changed from Settings or by
 * the system, so the two controls never disagree.
 */

const THEME_KEY = "dakos-theme";

function applyTheme(mode: "light" | "dark") {
  document.documentElement.classList.toggle("dark", mode === "dark");
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch { /* private mode */ }
  // tell Settings (and any other listener) the choice changed
  window.dispatchEvent(new CustomEvent("dakos-theme-change", { detail: mode }));
}

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  // read the live state and keep watching it — the class on <html> is the
  // single source of truth, shared with the pre-paint bootstrap script
  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={() => applyTheme(isDark ? "light" : "dark")}
      className="grid h-8 w-8 place-items-center rounded-md text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {/* the icon shows the mode you will switch to — moon invites you into
          dark, sun brings you back to light — and it flips automatically */}
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
