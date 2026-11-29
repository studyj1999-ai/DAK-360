"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Palette,
  BellRing,
  Sparkles,
  Sun,
  Moon,
  Monitor,
  Check,
  CheckCheck,
  ExternalLink,
  RotateCcw,
  Terminal,
  Database,
  Cpu,
  Server,
  Layers,
  Home,
  LayoutDashboard,
  ShieldCheck,
  Download,
  WifiOff,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import BackBar from "./BackBar";
import { useOfficialOrders } from "@/lib/useOfficialOrders";
import { orderToNotification, recentOrdersForBell } from "@/lib/officialOrders";
import { markAllNotificationsRead, resetNotificationState } from "@/lib/notificationStore";

type SettingsTab = "appearance" | "notifications" | "developer" | "about";
type ThemeMode = "light" | "dark" | "system";
type StartScreen = "landing" | "dashboard";
type FontScale = "compact" | "standard" | "comfortable";

const FONT_SCALE_KEY = "dakos-font-scale";
const CONTRAST_KEY = "dakos-high-contrast";
const THEME_KEY = "dakos-theme";
const START_SCREEN_KEY = "dakos-start-screen";

function readFontScale(): FontScale {
  if (typeof window === "undefined") return "standard";
  try {
    const s = localStorage.getItem(FONT_SCALE_KEY);
    if (s === "compact" || s === "comfortable") return s;
  } catch { /* private mode */ }
  return "standard";
}

function applyFontScale(scale: FontScale) {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  if (scale === "compact") {
    root.style.fontSize = "15px";
  } else if (scale === "comfortable") {
    root.style.fontSize = "17.5px";
  } else {
    root.style.fontSize = "16px";
  }
  try {
    localStorage.setItem(FONT_SCALE_KEY, scale);
  } catch { /* private mode */ }
}

function readHighContrast(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(CONTRAST_KEY) === "true";
  } catch { /* private mode */ }
  return false;
}

function applyHighContrast(enabled: boolean) {
  if (typeof window === "undefined") return;
  document.documentElement.classList.toggle("dak-contrast", enabled);
  try {
    localStorage.setItem(CONTRAST_KEY, enabled ? "true" : "false");
  } catch { /* private mode */ }
}

function readTheme(): ThemeMode {
  if (typeof window === "undefined") return "system";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark" || saved === "system") return saved;
  } catch { /* private mode */ }
  return "system";
}

function applyTheme(mode: ThemeMode) {
  if (typeof window === "undefined") return;
  const dark = mode === "dark" || (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch { /* private mode */ }
}

const TABS: { id: SettingsTab; label: string; icon: typeof Palette }[] = [
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Updates & Alerts", icon: BellRing },
  { id: "developer", label: "Developer & System", icon: Terminal },
  { id: "about", label: "About DAK 360", icon: Sparkles },
];

interface SettingsProps {
  onNavigate?: (s: any) => void;
}

export default function SettingsPage({ onNavigate }: SettingsProps = {}) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("appearance");
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [startScreen, setStartScreen] = useState<StartScreen>("dashboard");
  const [fontScale, setFontScale] = useState<FontScale>("standard");
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      setTheme(readTheme());
      const savedStart = localStorage.getItem(START_SCREEN_KEY);
      if (savedStart === "landing") setStartScreen("landing");
      else setStartScreen("dashboard");
      setFontScale(readFontScale());
      setHighContrast(readHighContrast());
    });
  }, []);

  const chooseTheme = (t: ThemeMode) => {
    setTheme(t);
    applyTheme(t);
  };

  const chooseStartScreen = (s: StartScreen) => {
    setStartScreen(s);
    try {
      localStorage.setItem(START_SCREEN_KEY, s);
    } catch { /* private mode */ }
  };

  const chooseFontScale = (s: FontScale) => {
    setFontScale(s);
    applyFontScale(s);
  };

  const toggleContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    applyHighContrast(next);
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 pb-12">
      {onNavigate && <BackBar onBack={() => onNavigate("dashboard")} label="Dashboard" />}

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Display preferences, system status, and application configuration.
        </p>
      </div>

      {/* Responsive Horizontal Tab Rail */}
      <nav aria-label="Settings navigation" className="flex gap-1.5 overflow-x-auto pb-1 dak-scroll">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Active Tab Panel */}
      <div className="space-y-4">
        {activeTab === "appearance" && (
          <AppearanceSection
            theme={theme}
            onSelectTheme={chooseTheme}
            startScreen={startScreen}
            onSelectStart={chooseStartScreen}
            fontScale={fontScale}
            onSelectFont={chooseFontScale}
            highContrast={highContrast}
            onToggleContrast={toggleContrast}
          />
        )}

        {activeTab === "notifications" && (
          <NotificationsSection onNavigate={onNavigate} />
        )}

        {activeTab === "developer" && (
          <DeveloperSection onNavigate={onNavigate} />
        )}

        {activeTab === "about" && (
          <AboutSection onNavigate={onNavigate} />
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. APPEARANCE SECTION
 * ───────────────────────────────────────────────────────────────────────────── */
function AppearanceSection({
  theme,
  onSelectTheme,
  startScreen,
  onSelectStart,
  fontScale,
  onSelectFont,
  highContrast,
  onToggleContrast,
}: {
  theme: ThemeMode;
  onSelectTheme: (t: ThemeMode) => void;
  startScreen: StartScreen;
  onSelectStart: (s: StartScreen) => void;
  fontScale: FontScale;
  onSelectFont: (s: FontScale) => void;
  highContrast: boolean;
  onToggleContrast: () => void;
}) {
  const themes: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "System", icon: Monitor },
  ];

  const fontOptions: { id: FontScale; label: string; desc: string }[] = [
    { id: "compact", label: "Compact", desc: "90% · High density" },
    { id: "standard", label: "Standard", desc: "100% · Default balanced" },
    { id: "comfortable", label: "Comfortable", desc: "110% · Relaxed reading" },
  ];

  return (
    <div className="space-y-4">
      {/* Theme Card */}
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-3">
        <div>
          <h2 className="text-sm font-bold">Theme</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Select interface appearance.</p>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {themes.map((t) => {
            const Icon = t.icon;
            const isSelected = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTheme(t.id)}
                className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-3 text-xs font-semibold transition-all ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Font Size Card */}
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-3">
        <div>
          <h2 className="text-sm font-bold">Reading Scale</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Adjust text sizing across the application.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {fontOptions.map((f) => {
            const isSelected = fontScale === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onSelectFont(f.id)}
                className={`flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition-all ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span className="text-xs font-bold text-foreground">{f.label}</span>
                <span className="text-[10px] text-muted-foreground">{f.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Start Screen Card */}
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-3">
        <div>
          <h2 className="text-sm font-bold">Initial Screen</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Where the app opens when first loaded.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSelectStart("dashboard")}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
              startScreen === "dashboard"
                ? "border-primary bg-primary/10 text-primary shadow-sm"
                : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            <LayoutDashboard className="h-5 w-5 shrink-0" />
            <div>
              <div className="text-xs font-bold text-foreground">Dashboard (Direct)</div>
              <div className="text-[10px] text-muted-foreground">Jump directly to your tools and academy</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onSelectStart("landing")}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
              startScreen === "landing"
                ? "border-primary bg-primary/10 text-primary shadow-sm"
                : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            <Home className="h-5 w-5 shrink-0" />
            <div>
              <div className="text-xs font-bold text-foreground">Welcome Screen</div>
              <div className="text-[10px] text-muted-foreground">Classic portal welcome tour</div>
            </div>
          </button>
        </div>
      </section>

      {/* High Contrast Toggle */}
      <section className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm">
        <div>
          <h2 className="text-sm font-bold">High Contrast</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Enhanced borders and contrast for bright outdoor light.</p>
        </div>
        <Button
          type="button"
          variant={highContrast ? "default" : "outline"}
          size="sm"
          onClick={onToggleContrast}
          className="h-9 px-4 text-xs"
        >
          {highContrast ? "Enabled" : "Disabled"}
        </Button>
      </section>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. NOTIFICATIONS SECTION
 * ───────────────────────────────────────────────────────────────────────────── */
function NotificationsSection({ onNavigate }: { onNavigate?: (s: string) => void }) {
  const orders = useOfficialOrders();
  const [marked, setMarked] = useState(false);

  const bellItems = useMemo(
    () => recentOrdersForBell(orders.orders).map((o) => orderToNotification(o)),
    [orders.orders]
  );

  const handleMarkAllRead = () => {
    markAllNotificationsRead(bellItems.map((n) => n.id));
    setMarked(true);
    setTimeout(() => setMarked(false), 3000);
  };

  const handleResetHistory = () => {
    resetNotificationState();
    setMarked(true);
    setTimeout(() => setMarked(false), 3000);
  };

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-sm font-bold flex items-center gap-2">
              <BellRing className="h-4 w-4 text-primary" /> Official Department Orders & Circulars
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Live updates synchronized from indiapost.gov.in.
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            {bellItems.length} Recent Orders
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleMarkAllRead}
            className="h-9 gap-1.5 text-xs"
          >
            {marked ? <Check className="h-4 w-4 text-emerald-600" /> : <CheckCheck className="h-4 w-4" />}
            {marked ? "Marked as read" : "Mark all as read"}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleResetHistory}
            className="h-9 gap-1.5 text-xs text-muted-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset read status
          </Button>

          {onNavigate && (
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => onNavigate("notifications")}
              className="ml-auto h-9 gap-1.5 text-xs"
            >
              Open Notifications Feed <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. DEVELOPER & SYSTEM STATUS SECTION
 * ───────────────────────────────────────────────────────────────────────────── */
function DeveloperSection({ onNavigate }: { onNavigate?: (s: string) => void }) {
  const [cacheCleared, setCacheCleared] = useState(false);
  const [diagData, setDiagData] = useState<{
    status?: string;
    services?: Record<string, string>;
    environment?: string;
    version?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api")
      .then((res) => res.json())
      .then((data) => {
        setDiagData(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const clearAppCache = async () => {
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      setCacheCleared(true);
      setTimeout(() => setCacheCleared(false), 3000);
    } catch {
      setCacheCleared(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Database & Backend Status Card */}
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold flex items-center gap-2">
              <Database className="h-4 w-4 text-emerald-600" /> Database & Storage
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Production PostgreSQL database hosted on Supabase.
            </p>
          </div>
          <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px]">
            Active
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
          <div className="rounded-xl border border-border/70 bg-muted/20 p-3">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">Provider</div>
            <div className="text-xs font-bold text-foreground mt-0.5">PostgreSQL (Supabase)</div>
          </div>
          <div className="rounded-xl border border-border/70 bg-muted/20 p-3">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">ORM Layer</div>
            <div className="text-xs font-bold text-foreground mt-0.5">Prisma 6.19.2</div>
          </div>
          <div className="rounded-xl border border-border/70 bg-muted/20 p-3">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">Connection</div>
            <div className="text-xs font-bold text-foreground mt-0.5">Transaction Pooler (:6543)</div>
          </div>
        </div>
      </section>

      {/* Architecture & Services Card */}
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-3">
        <div>
          <h2 className="text-sm font-bold flex items-center gap-2">
            <Server className="h-4 w-4 text-violet-600" /> System Architecture & Runtime
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Full-stack Next.js 16 (Turbopack) & FastAPI on Render.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-xl border border-border/70 bg-muted/20 p-3">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">Frontend</div>
            <div className="text-xs font-bold text-foreground mt-0.5">Next.js 16.1.3</div>
          </div>
          <div className="rounded-xl border border-border/70 bg-muted/20 p-3">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">Backend</div>
            <div className="text-xs font-bold text-foreground mt-0.5">FastAPI (Python)</div>
          </div>
          <div className="rounded-xl border border-border/70 bg-muted/20 p-3">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">UI Tokens</div>
            <div className="text-xs font-bold text-foreground mt-0.5">Tailwind CSS 4</div>
          </div>
          <div className="rounded-xl border border-border/70 bg-muted/20 p-3">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">Package Mgr</div>
            <div className="text-xs font-bold text-foreground mt-0.5">Bun 1.4</div>
          </div>
        </div>

        {diagData && diagData.services && (
          <div className="pt-2">
            <div className="text-[11px] font-bold text-muted-foreground mb-1.5">Microservice Health</div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(diagData.services).map(([key, val]) => (
                <Badge key={key} variant="outline" className="text-[10px] font-mono py-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5" />
                  {key}: {val}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Cache Management & Developer Console Access */}
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold flex items-center gap-2">
            <Terminal className="h-4 w-4 text-primary" /> Developer Console
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Restricted access portal with audit logs, AI telemetry, and security vault.
          </p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={clearAppCache}
            className="h-9 text-xs"
          >
            {cacheCleared ? <Check className="h-3.5 w-3.5 text-emerald-600 mr-1" /> : null}
            {cacheCleared ? "Cache Cleared" : "Clear Browser Cache"}
          </Button>
          {onNavigate && (
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => onNavigate("developer")}
              className="h-9 text-xs"
            >
              Open Console
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. ABOUT SECTION
 * ───────────────────────────────────────────────────────────────────────────── */
function AboutSection({ onNavigate }: { onNavigate?: (s: string) => void }) {
  return (
    <div className="space-y-4">
      {/* App Branding Card */}
      <section className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl dak-gradient grid place-items-center shadow-md text-white font-black text-lg shrink-0">
            DAK
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base font-bold">DAK 360</h2>
              <Badge variant="outline" className="text-[10px] py-0 font-mono">v2.0.0</Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              India Post Knowledge, Operations & Exam Platform
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Badge variant="secondary" className="text-[10px]">
                <WifiOff className="h-2.5 w-2.5 mr-1" /> Offline PWA Capable
              </Badge>
              <Badge variant="secondary" className="text-[10px]">
                <ShieldCheck className="h-2.5 w-2.5 mr-1" /> Statutory Syllabus Mapped
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Official Links */}
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Official Government Sources</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <a
            href="https://www.indiapost.gov.in"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl border border-border/70 bg-background p-3 hover:border-primary/50 transition-colors"
          >
            <span className="font-semibold">India Post Official Portal</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
          </a>
          <a
            href="https://pli.indiapost.gov.in"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl border border-border/70 bg-background p-3 hover:border-primary/50 transition-colors"
          >
            <span className="font-semibold">Postal Life Insurance Portal</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
          </a>
        </div>
      </section>

      {/* Developer Credits */}
      <section className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm text-xs text-muted-foreground">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="font-semibold text-foreground">DAK 360 Platform</span> · Created &amp; Maintained by Shankar
          </div>
          <div className="text-[11px] font-mono text-muted-foreground">
            study.j1999@gmail.com
          </div>
        </div>
      </section>
    </div>
  );
}
