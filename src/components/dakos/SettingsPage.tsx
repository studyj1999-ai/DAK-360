/* 🔒 DESIGN LOCK (4 Nov 2026, owner instruction): this UI is FROZEN — additions only, never restyle/reorder/rewrite existing elements. Landing page included. Read agent-ctx/DESIGN-LOCK.md before touching anything. */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BellRing,
  BookOpen,
  BookOpenText,
  CheckCheck,
  CloudDownload,
  Code2,
  Compass,
  Database,
  Download,
  Eraser,
  ExternalLink,
  Github,
  GraduationCap,
  Heart,
  History,
  Home,
  LayoutDashboard,
  MapPin,
  Monitor,
  Moon,
  NotebookPen,
  PackageCheck,
  Palette,
  PenTool,
  RotateCcw,
  Scale,
  Settings as SettingsIcon,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Target,
  Upload,
  UserCog,
  WifiOff,
  Wrench,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { academyLibraryStats } from "@/data/academyLibrary";
import BackBar from "./BackBar";
import { type UserRole } from "@/data/dakOSData";
import { useOfficialOrders } from "@/lib/useOfficialOrders";
import { orderToNotification, recentOrdersForBell } from "@/lib/officialOrders";
import { markAllNotificationsRead, resetNotificationState } from "@/lib/notificationStore";

/**
 * Settings — five tabs of things that actually do something.
 *
 * Appearance switches the whole app between light, dark and system (saved on
 * the device, applied before first paint) and picks the start screen —
 * welcome tour or straight into the dashboard. Workspace changes the role
 * the dashboard greets you by and the DAK AI answer style (brief ·
 * balanced · detailed · exam focus — sent with every question). Data adds
 * a real backup: export every progress and preference key as one JSON
 * file, restore it on any device. Notifications manages the read history
 * and the offline cache. About keeps the honest numbers, the official
 * links and the developer credit — with no source-code links.
 */

type SettingsTab = "appearance" | "workspace" | "notifications" | "data" | "about";
type ThemeMode = "light" | "dark" | "system";
type StartScreen = "landing" | "dashboard";
type AiStyle = "brief" | "balanced" | "detailed" | "exam";

const TABS: { id: SettingsTab; label: string; icon: typeof Palette }[] = [
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "workspace", label: "Workspace", icon: UserCog },
  { id: "notifications", label: "Notifications", icon: BellRing },
  { id: "data", label: "Data", icon: Database },
  { id: "about", label: "About", icon: Sparkles },
];

const ROLE_META: Record<UserRole, { label: string; desc: string; icon: typeof GraduationCap }> = {
  ASPIRANT: { label: "Aspirant", desc: "Exam candidate — MTS, Postman, Mail Guard study path", icon: GraduationCap },
  EMPLOYEE: { label: "Employee", desc: "Working postal staff — counter rules and operations", icon: BookOpen },
  CUSTOMER: { label: "Customer", desc: "Postal service user — tracking, rates, schemes and complaints in plain language", icon: PackageCheck },
  ADMIN: { label: "Admin", desc: "Office administrator — orders, audit and system health", icon: ShieldCheck },
};

const THEME_KEY = "dakos-theme";
const ROLE_KEY = "dakos-role";
const START_SCREEN_KEY = "dakos-start-screen";
const AI_STYLE_KEY = "dakos-ai-style";

// ─── theme helpers — one source of truth for the whole app ──────────────────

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

// ─── the page ───────────────────────────────────────────────────────────────

interface SettingsProps {
  onNavigate?: (s: any) => void;
}

export default function SettingsPage({ onNavigate }: SettingsProps = {}) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("appearance");
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [role, setRole] = useState<UserRole>("ASPIRANT");
  const [storageBytes, setStorageBytes] = useState<number | null>(null);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [installed, setInstalled] = useState(false);
  const [startScreen, setStartScreen] = useState<StartScreen>("landing");
  const [aiStyle, setAiStyle] = useState<AiStyle>("balanced");

  // hydrate persisted state on mount
  useEffect(() => {
    queueMicrotask(() => {
      setTheme(readTheme());
      try {
        const savedRole = localStorage.getItem(ROLE_KEY);
        if (savedRole && Object.prototype.hasOwnProperty.call(ROLE_META, savedRole)) {
          setRole(savedRole as UserRole);
        }
        const savedStart = localStorage.getItem(START_SCREEN_KEY);
        if (savedStart === "dashboard") setStartScreen("dashboard");
        const savedStyle = localStorage.getItem(AI_STYLE_KEY);
        if (savedStyle === "brief" || savedStyle === "detailed" || savedStyle === "exam") setAiStyle(savedStyle);
      } catch { /* private mode */ }
      setInstalled(
        window.matchMedia("(display-mode: standalone)").matches ||
          (window.navigator as any).standalone === true,
      );
      const stash = (window as any).__dakInstallPrompt;
      if (stash) setInstallPrompt(stash);
    });
    const onPrompt = (e: Event) => {
      e.preventDefault();
      (window as any).__dakInstallPrompt = e;
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    // stay in sync when the header sun/moon quick-toggle flips the theme
    const onThemeChange = () => setTheme(readTheme());
    window.addEventListener("dakos-theme-change", onThemeChange);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("dakos-theme-change", onThemeChange);
    };
  }, []);

  // keep "system" live when the device flips between light and dark
  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme]);

  /** Storage meter — measured when the Data tab opens (localStorage is client-only). */
  const measureStorage = () => {
    try {
      let total = 0;
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i) ?? "";
        total += (k.length + (localStorage.getItem(k)?.length ?? 0)) * 2;
      }
      setStorageBytes(total);
    } catch {
      setStorageBytes(null);
    }
  };

  const chooseTheme = (mode: ThemeMode) => {
    setTheme(mode);
    applyTheme(mode);
  };

  const applyRole = (next: UserRole) => {
    setRole(next);
    try {
      localStorage.setItem(ROLE_KEY, next);
    } catch { /* private mode */ }
    window.dispatchEvent(new CustomEvent("dakos-role-change", { detail: next }));
  };

  const chooseStartScreen = (next: StartScreen) => {
    setStartScreen(next);
    try {
      localStorage.setItem(START_SCREEN_KEY, next);
    } catch { /* private mode */ }
  };

  const chooseAiStyle = (next: AiStyle) => {
    setAiStyle(next);
    try {
      localStorage.setItem(AI_STYLE_KEY, next);
    } catch { /* private mode */ }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* The way back — pinned, one tap away */}
      {onNavigate && <BackBar onBack={() => onNavigate("dashboard")} label="Dashboard" />}

      {/* Header */}
      <header className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg dak-gradient grid place-items-center shadow-md">
            <SettingsIcon className="h-4.5 w-4.5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight">Settings</h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">Appearance · workspace · notifications · data · about</p>
          </div>
        </div>
        <Badge variant="outline" className="text-[10px] py-0">v1.3</Badge>
      </header>

      {/* Tab strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto dak-scroll border-b border-border pb-2" role="tablist" aria-label="Settings sections">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(t.id);
                if (t.id === "data") measureStorage();
              }}
              className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-4"
      >
        {activeTab === "appearance" && (
          <AppearanceTab theme={theme} onChoose={chooseTheme} startScreen={startScreen} onChooseStartScreen={chooseStartScreen} />
        )}
        {activeTab === "workspace" && (
          <WorkspaceTab role={role} onChoose={applyRole} aiStyle={aiStyle} onChooseStyle={chooseAiStyle} />
        )}
        {activeTab === "notifications" && (
          <NotificationsTab />
        )}
        {activeTab === "data" && (
          <DataTab storageBytes={storageBytes} />
        )}
        {activeTab === "about" && (
          <AboutTab onNavigate={onNavigate} installPrompt={installPrompt} installed={installed} onInstalled={() => { setInstalled(true); setInstallPrompt(null); }} />
        )}
      </motion.div>
    </div>
  );
}

// ─── Appearance — light · dark · system ─────────────────────────────────────

function AppearanceTab({ theme, onChoose, startScreen, onChooseStartScreen }: { theme: ThemeMode; onChoose: (m: ThemeMode) => void; startScreen: StartScreen; onChooseStartScreen: (s: StartScreen) => void }) {
  const options: { id: ThemeMode; label: string; desc: string; icon: typeof Sun }[] = [
    { id: "light", label: "Light", desc: "Bright paper — best in daylight", icon: Sun },
    { id: "dark", label: "Dark", desc: "Deep ink — kind to night-shift eyes", icon: Moon },
    { id: "system", label: "System", desc: "Follows your device setting", icon: Monitor },
  ];
  const activeDesc = options.find((o) => o.id === theme)?.desc ?? "Follows your device setting";
  return (
    <>
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <div className="border-b border-border bg-muted/30 px-5 py-4">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <Palette className="h-4 w-4 text-primary" /> Theme
        </h2>
        <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground">
          Saved on this device and applied before the app paints — pick once and every screen follows, instantly.
        </p>
      </div>
      {/* Compact one-line picker — the active mode fills with the accent and its
          icon (sun / moon / monitor) marks the choice. No big preview boxes. */}
      <div className="p-4">
        <div className="grid w-full max-w-sm grid-cols-3 gap-1 rounded-full border border-border bg-muted/30 p-1" role="radiogroup" aria-label="Theme mode">
          {options.map((o) => {
            const Icon = o.icon;
            const active = theme === o.id;
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChoose(o.id)}
                className={`flex items-center justify-center gap-1.5 rounded-full px-2 py-2 text-[11px] font-bold transition-all ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {o.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-[10px] leading-4 text-muted-foreground">
          {activeDesc}. Every screen re-inks instantly — cards, charts, calculators and the Academy reader — postal-red accent on a deep graphite ground.
        </p>
      </div>
    </section>

    {/* Start screen — what opens on launch */}
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <div className="border-b border-border bg-muted/30 px-5 py-4">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <LayoutDashboard className="h-4 w-4 text-primary" /> Start screen
        </h2>
        <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground">
          Choose what DAK 360 opens on — the welcome screen or straight into your workspace. Saved on this device and applied on every launch.
        </p>
      </div>
      <div className="space-y-1.5 p-4">
        {([
          { id: "landing", label: "Welcome screen", desc: "The DAK 360 landing — the tour, then you enter", icon: Home },
          { id: "dashboard", label: "Dashboard", desc: "Skip the tour — open straight into your workspace", icon: LayoutDashboard },
        ] as { id: StartScreen; label: string; desc: string; icon: typeof Home }[]).map((o) => {
          const Icon = o.icon;
          const active = startScreen === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChooseStartScreen(o.id)}
              className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-all ${
                active
                  ? "border-primary/60 bg-primary/5 shadow-sm"
                  : "border-border hover:border-primary/40"
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? "text-primary" : "text-muted-foreground"}`} />
              <span className="shrink-0 text-xs font-bold">{o.label}</span>
              <span className="min-w-0 flex-1 truncate text-[10px] leading-4 text-muted-foreground">{o.desc}</span>
              {active && <CheckCheck className="h-3.5 w-3.5 shrink-0 text-primary" />}
            </button>
          );
        })}
      </div>
      <div className="border-t border-border bg-muted/20 px-5 py-3">
        <p className="text-[10px] leading-4 text-muted-foreground">
          Opens on: <strong className="text-foreground">{startScreen === "dashboard" ? "Dashboard" : "Welcome screen"}</strong>. Change it any time — next launch follows.
        </p>
      </div>
    </section>
    </>
  );
}

// ─── Workspace — the role the app greets you by ─────────────────────────────

const AI_STYLE_META: { id: AiStyle; label: string; desc: string; icon: typeof Zap }[] = [
  { id: "brief", label: "Brief", desc: "The direct answer in a sentence or two — at most three bullets", icon: Zap },
  { id: "balanced", label: "Balanced", desc: "Direct answer first, then the key rules and steps — the default", icon: Scale },
  { id: "detailed", label: "Detailed", desc: "Full context — background, rules, worked example and common mistakes", icon: BookOpenText },
  { id: "exam", label: "Exam focus", desc: "Framed like a marked answer — rule, memory hook, PYQ angle, revision note", icon: Target },
];

/**
 * The changelog — managed like a real product. Every release is one entry,
 * every change is filed under exactly one of five kinds, and the same note
 * ships to three places at once: this card, the git tag, and the GitHub
 * release. Newest first; the current build carries the "This build" mark.
 */
type ChangeKind = "new" | "faster" | "fixed" | "rates" | "content";

const CHANGE_KIND_META: Record<ChangeKind, { label: string; chip: string }> = {
  new: { label: "New", chip: "border-primary/50 bg-primary/10 text-primary" },
  faster: { label: "Faster", chip: "border-amber-400/60 bg-amber-400/10 text-amber-700 dark:text-amber-300" },
  fixed: { label: "Fixed", chip: "border-red-400/60 bg-red-400/10 text-red-700 dark:text-red-300" },
  rates: { label: "Rates", chip: "border-emerald-400/60 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300" },
  content: { label: "Content", chip: "border-violet-400/60 bg-violet-400/10 text-violet-700 dark:text-violet-300" },
};

interface ReleaseEntry {
  version: string;
  date: string;
  title: string;
  current?: boolean;
  changes: { kind: ChangeKind; text: string }[];
}

const RELEASES: ReleaseEntry[] = [
  {
    version: "v1.3", date: "5 Nov 2026", current: true,
    title: "The changelog, managed like a real product",
    changes: [
      { kind: "new", text: "Software update page — up-to-date status and \u201cWhat\u2019s new\u201d, laid out like a phone\u2019s settings" },
      { kind: "new", text: "Every change now filed under one of five kinds — New, Faster, Fixed, Rates, Content" },
      { kind: "content", text: "v1.0–v1.2 histories rebuilt from the git record — real dates, real commits, no filler" },
    ],
  },
  {
    version: "v1.2", date: "5 Nov 2026",
    title: "Settings that actually do something",
    changes: [
      { kind: "new", text: "DAK AI answer style — brief, balanced, detailed or exam focus, saved on the device" },
      { kind: "new", text: "Start screen choice — the welcome tour or straight into the dashboard" },
      { kind: "new", text: "Backup export & restore — one JSON file carries progress to any device" },
      { kind: "new", text: "The developer card rebuilt — display typography and live library numbers" },
    ],
  },
  {
    version: "v1.1", date: "4–5 Nov 2026",
    title: "Match the official record",
    changes: [
      { kind: "new", text: "Full-app dark mode — deep graphite canvas, 290+ dark variants, sun/moon toggle" },
      { kind: "rates", text: "Speed Post rebuilt on the official 24/48-hour guaranteed D+1/D+2 tiers from indiapost.gov.in" },
      { kind: "content", text: "Franking solution in the payment chapter; PA/SA syllabus trimmed to postal topics" },
      { kind: "fixed", text: "Three PLI/RPLI misinformation items corrected from official portal PDFs — AEA money-back schedule, Sumangal entry window, Yugal Suraksha spouse rule" },
      { kind: "fixed", text: "Three-layer AI engine hardened for serverless — no more empty replies on cold starts" },
    ],
  },
  {
    version: "v1.0", date: "30 Oct 2026",
    title: "First release",
    changes: [
      { kind: "new", text: "The complete app in one build — Academy, Bookings, Business, every finder and calculator" },
      { kind: "new", text: "DAK AI with the three-layer engine and the knowledge bank" },
      { kind: "new", text: "Four workspace roles — Aspirant, Employee, Customer, Admin" },
      { kind: "new", text: "PWA — installable, works offline" },
      { kind: "fixed", text: "Barcode and Article Finder camera on real devices" },
      { kind: "content", text: "All POSB schemes brought to current rates; the colourful infographic chapter reader" },
    ],
  },
];

function WorkspaceTab({ role, onChoose, aiStyle, onChooseStyle }: { role: UserRole; onChoose: (r: UserRole) => void; aiStyle: AiStyle; onChooseStyle: (s: AiStyle) => void }) {
  return (
    <>
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <div className="border-b border-border bg-muted/30 px-5 py-4">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <UserCog className="h-4 w-4 text-primary" /> Workspace role
        </h2>
        <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground">
          Choose how you use DAK 360. The role is saved on this device, appears in the home greeting, and DAK AI tailors its answers to it — every workspace stays open to everyone.
        </p>
      </div>
      {/* Compact one-line-per-role list — icon, label, description and a
          check indicator on the active row. No tall boxes. */}
      <div className="space-y-1.5 p-4">
        {(Object.keys(ROLE_META) as UserRole[]).map((r) => {
          const meta = ROLE_META[r];
          const Icon = meta.icon;
          const active = role === r;
          return (
            <button
              key={r}
              type="button"
              aria-pressed={active}
              title={meta.desc}
              onClick={() => onChoose(r)}
              className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-all ${
                active
                  ? "border-primary/60 bg-primary/5 shadow-sm"
                  : "border-border hover:border-primary/40"
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? "text-primary" : "text-muted-foreground"}`} />
              <span className="shrink-0 text-xs font-bold">{meta.label}</span>
              <span className="min-w-0 flex-1 truncate text-[10px] leading-4 text-muted-foreground">{meta.desc}</span>
              {active && <CheckCheck className="h-3.5 w-3.5 shrink-0 text-primary" />}
            </button>
          );
        })}
      </div>
      <div className="border-t border-border bg-muted/20 px-5 py-3">
        <p className="text-[10px] leading-4 text-muted-foreground">
          Current role: <strong className="text-foreground">{ROLE_META[role].label}</strong>. Switching changes the greeting and how DAK AI answers — it never locks a tool away.
        </p>
      </div>
    </section>

    {/* DAK AI answer style — how the assistant writes back */}
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <div className="border-b border-border bg-muted/30 px-5 py-4">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary" /> DAK AI answer style
        </h2>
        <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground">
          How the assistant writes back — pick the depth once and every answer follows, from your next question. It works together with your role: the role sets <em>who</em> you are, the style sets <em>how much</em> you get.
        </p>
      </div>
      <div className="space-y-1.5 p-4">
        {AI_STYLE_META.map((s) => {
          const Icon = s.icon;
          const active = aiStyle === s.id;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={active}
              title={s.desc}
              onClick={() => onChooseStyle(s.id)}
              className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-all ${
                active
                  ? "border-primary/60 bg-primary/5 shadow-sm"
                  : "border-border hover:border-primary/40"
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? "text-primary" : "text-muted-foreground"}`} />
              <span className="shrink-0 text-xs font-bold">{s.label}</span>
              <span className="min-w-0 flex-1 truncate text-[10px] leading-4 text-muted-foreground">{s.desc}</span>
              {active && <CheckCheck className="h-3.5 w-3.5 shrink-0 text-primary" />}
            </button>
          );
        })}
      </div>
      <div className="border-t border-border bg-muted/20 px-5 py-3">
        <p className="text-[10px] leading-4 text-muted-foreground">
          Answer style: <strong className="text-foreground">{AI_STYLE_META.find((s) => s.id === aiStyle)?.label}</strong> — saved on this device, applied from your next question in DAK AI.
        </p>
      </div>
    </section>
    </>
  );
}

// ─── Notifications — the official-orders bell ───────────────────────────────

function NotificationsTab() {
  const orders = useOfficialOrders();
  const [done, setDone] = useState<"read" | "reset" | null>(null);
  const bellIds = useMemo(
    () => recentOrdersForBell(orders.orders).map((o) => orderToNotification(o).id),
    [orders.orders],
  );

  return (
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <div className="border-b border-border bg-muted/30 px-5 py-4">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <BellRing className="h-4 w-4 text-primary" /> Notifications
        </h2>
        <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground">
          The bell carries one feed only — the Department of Posts&apos; own orders and notices from indiapost.gov.in. {bellIds.length} recent orders are being tracked on this device right now.
        </p>
      </div>
      <div className="space-y-2.5 p-5">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCheck className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Mark every order as read</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">Clears the unread count on the bell — the orders stay in the list with their PDF links.</p>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="shrink-0 h-8"
            disabled={bellIds.length === 0 || done === "read"}
            onClick={() => { markAllNotificationsRead(bellIds); setDone("read"); }}
          >
            {done === "read" ? "Done" : "Mark read"}
          </Button>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <RotateCcw className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Reset read &amp; dismissed history</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">Everything you dismissed comes back and shows as unread — useful for a fresh drill of the latest orders.</p>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="shrink-0 h-8"
            disabled={done === "reset"}
            onClick={() => { resetNotificationState(); setDone("reset"); }}
          >
            {done === "reset" ? "Done" : "Reset"}
          </Button>
        </div>
      </div>
      <div className="border-t border-border bg-muted/20 px-5 py-3">
        <p className="text-[10px] leading-4 text-muted-foreground">
          Read and dismissed state lives only on this device — nothing about your reading is sent anywhere.
        </p>
      </div>
    </section>
  );
}

// ─── Data — storage, offline cache, reset ───────────────────────────────────

function DataTab({ storageBytes }: { storageBytes: number | null }) {
  const [cleared, setCleared] = useState(false);
  const [exported, setExported] = useState(false);
  const [importState, setImportState] = useState<null | "bad">(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const kb = storageBytes === null ? null : storageBytes / 1024;
  const meterPct = kb === null ? 0 : Math.min(100, (kb / 5120) * 100);

  const clearCache = async () => {
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      setCleared(true);
    } catch {
      setCleared(false);
    }
  };

  /** Download every dak360.* / dakos-* key as one JSON file — a real,
   *  restorable backup of progress, preferences and read state. */
  const exportData = () => {
    try {
      const payload: Record<string, string> = {};
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i) ?? "";
        if (k.startsWith("dak360.") || k.startsWith("dakos-")) {
          payload[k] = localStorage.getItem(k) ?? "";
        }
      }
      const blob = new Blob(
        [JSON.stringify({ app: "DAK 360", version: 1, exportedAt: new Date().toISOString(), data: payload }, null, 2)],
        { type: "application/json" },
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `dak360-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setExported(true);
    } catch {
      setExported(false);
    }
  };

  /** Restore keys from an exported backup file, then reload so every
   *  screen picks up the restored progress and preferences. */
  const importData = async (file: File) => {
    setImportState(null);
    try {
      const parsed = JSON.parse(await file.text());
      const entries: unknown = parsed?.data;
      if (!entries || typeof entries !== "object") throw new Error("not a DAK 360 backup");
      let count = 0;
      for (const [k, v] of Object.entries(entries as Record<string, unknown>)) {
        if ((k.startsWith("dak360.") || k.startsWith("dakos-")) && typeof v === "string") {
          localStorage.setItem(k, v);
          count += 1;
        }
      }
      if (count === 0) throw new Error("no DAK 360 keys in file");
      window.location.reload();
    } catch {
      setImportState("bad");
    }
  };

  const resetAll = () => {
    try {
      resetNotificationState();
      const keep: string[] = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i) ?? "";
        if (k.startsWith("dakos-")) keep.push(k);
      }
      keep.forEach((k) => localStorage.removeItem(k));
    } catch { /* private mode */ }
    window.location.reload();
  };

  return (
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <div className="border-b border-border bg-muted/30 px-5 py-4">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <Database className="h-4 w-4 text-primary" /> Data &amp; storage
        </h2>
        <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground">
          Everything DAK 360 saves — reading progress, preferences, read state — lives on this device. Nothing is uploaded.
        </p>
      </div>
      <div className="space-y-2.5 p-5">
        {/* storage meter */}
        <div className="rounded-xl border border-border bg-muted/20 p-3">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-xs font-bold">Local storage used</p>
            <p className="text-[11px] font-black tabular-nums text-primary">
              {kb === null ? "—" : kb < 1024 ? `${Math.round(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`}
            </p>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full border border-border bg-background">
            <div className="h-full rounded-full dak-gradient" style={{ width: `${Math.max(3, meterPct)}%` }} />
          </div>
          <p className="mt-1.5 text-[10px] leading-4 text-muted-foreground">
            Meter scaled against a 5 MB budget — the typical browser allowance. Study progress and preferences together usually stay well under 1 MB.
          </p>
        </div>

        {/* offline cache */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
            <Eraser className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Clear offline cache</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
              Drops the cached app shell and icons; they re-download fresh on the next visit. Your progress and settings stay untouched.
            </p>
          </div>
          <Button size="sm" variant="outline" className="shrink-0 h-8" onClick={clearCache}>
            {cleared ? "Cleared" : "Clear"}
          </Button>
        </div>

        {/* backup export */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Download className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Export my data</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
              Saves your study progress, read state and preferences as one small JSON file — move DAK 360 to a new phone or keep a backup.
            </p>
          </div>
          <Button size="sm" variant="outline" className="shrink-0 h-8" onClick={exportData}>
            {exported ? "Saved" : "Export"}
          </Button>
        </div>

        {/* backup import */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
            <Upload className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Restore a backup</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
              {importState === "bad"
                ? "That file is not a DAK 360 backup — pick the JSON you exported earlier."
                : "Pick an exported backup file — your progress and preferences come back exactly as they were."}
            </p>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) void importData(f); }}
          />
          <Button size="sm" variant="outline" className="shrink-0 h-8" onClick={() => fileRef.current?.click()}>
            Restore
          </Button>
        </div>

        {/* reset */}
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50/50 p-3 dark:border-red-900 dark:bg-red-950/20">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
            <RotateCcw className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">Reset app preferences</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
              Clears theme, role, notification history and other dakos keys — the app returns to its first-run state.
            </p>
          </div>
          <Button size="sm" variant="outline" className="shrink-0 h-8 border-red-300 text-red-700 hover:bg-red-100 dark:hover:bg-red-950/30 dark:border-red-800 dark:text-red-300" onClick={resetAll}>
            Reset
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── About — the app, install, links, the developer ─────────────────────────

function AboutTab({
  onNavigate, installPrompt, installed, onInstalled,
}: {
  onNavigate?: (s: any) => void;
  installPrompt: any;
  installed: boolean;
  onInstalled: () => void;
}) {
  const activeTrack = { title: "MTS / Postman / Mail Guard" };
  const [installing, setInstalling] = useState(false);

  const install = async () => {
    if (!installPrompt) return;
    setInstalling(true);
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice?.outcome === "accepted") onInstalled();
    } finally {
      setInstalling(false);
    }
  };

  return (
    <>
      {/* the app */}
      <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
        <div className="relative bg-gradient-to-br from-orange-50 to-red-50 p-5 dark:from-orange-950/30 dark:to-red-950/20 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl dak-gradient grid place-items-center shadow-lg shadow-primary/25 shrink-0">
              <span className="text-lg font-extrabold text-white">DAK</span>
            </div>
            <div className="min-w-0">
              <h2 className="text-xl font-bold tracking-tight">DAK 360</h2>
              <p className="text-xs text-muted-foreground">Postal knowledge, services &amp; learning — in one app</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Badge variant="outline" className="text-[10px] py-0">
                  <WifiOff className="h-2.5 w-2.5 mr-1" /> PWA · works offline
                </Badge>
                <Badge variant="outline" className="text-[10px] py-0 text-emerald-700 border-emerald-400 dark:border-emerald-700 dark:text-emerald-300">
                  Free · no ads
                </Badge>
                <Badge variant="outline" className="text-[10px] py-0">
                  <Sparkles className="h-2.5 w-2.5 mr-1" /> Active development
                </Badge>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            The official India Post manuals — Post Office Guide Part I, Postal Manual Volumes V, VI (Part III) and
            VII, and the POSB scheme rules — turned into complete lessons, arranged <strong className="text-foreground">exam by
            exam, paper by paper</strong>. Around the Academy: postal tools for business, pincode and barcode
            finders, official notifications and calculators, plus the DAK AI assistant. Everything opens instantly
            and your progress stays on your device.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { label: "Books", value: academyLibraryStats.books, icon: BookOpen },
              { label: "Chapters", value: academyLibraryStats.chapters, icon: GraduationCap },
              { label: "Key rules", value: academyLibraryStats.rules, icon: NotebookPen },
              { label: "PYQs", value: academyLibraryStats.pyqs, icon: Award },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="rounded-xl border bg-muted/20 p-3 text-center">
                  <Icon className="h-4 w-4 mx-auto mb-1 text-primary" />
                  <div className="text-lg font-bold leading-none">{s.value}</div>
                  <div className="text-[10px] uppercase tracking-wide text-muted-foreground mt-1">{s.label}</div>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
            <GraduationCap className="h-3 w-3 shrink-0" />
            Studying now: {activeTrack.title} · PA/SA track comes next
          </p>
        </div>
      </section>

      {/* software update — the phone-style status + what's new */}
      <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
        <div className="border-b border-border bg-muted/30 px-5 py-4">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <CloudDownload className="h-4 w-4 text-primary" /> Software update
          </h2>
        </div>
        <div className="p-5 space-y-4">
          {/* status row */}
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCheck className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">DAK 360 is up to date</p>
              <p className="text-[11px] text-muted-foreground">{RELEASES[0].version} · built {RELEASES[0].date}</p>
            </div>
            <span className="shrink-0 rounded-full border border-primary/60 bg-primary/10 px-2.5 py-1 text-[10px] font-black tabular-nums text-primary">
              {RELEASES[0].version}
            </span>
          </div>

          <div className="border-t border-border" />

          {/* what's new in this build */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
              What&apos;s new in {RELEASES[0].version}
            </p>
            <p className="mt-1 text-xs font-bold">{RELEASES[0].title}</p>
            <ul className="mt-2.5 space-y-2">
              {RELEASES[0].changes.map((c) => {
                const meta = CHANGE_KIND_META[c.kind];
                return (
                  <li key={c.text} className="flex items-start gap-2.5">
                    <span className={`mt-0.5 shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.12em] ${meta.chip}`}>
                      {meta.label}
                    </span>
                    <span className="min-w-0 flex-1 text-[11px] leading-[1.65] text-muted-foreground">{c.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="border-t border-border bg-muted/20 px-5 py-3">
          <p className="text-[10px] leading-4 text-muted-foreground">
            Updates arrive silently — refresh or reopen the app and you are on the latest build. Every release is preserved on GitHub the moment it ships.
          </p>
        </div>
      </section>

      {/* install + links */}
      <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
        <div className="border-b border-border bg-muted/30 px-5 py-4">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-primary" /> Install &amp; links
          </h2>
        </div>
        <div className="space-y-2.5 p-5">
          {/* install */}
          <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl dak-gradient text-white">
              <Download className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold">Install as an app</p>
              <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
                {installed
                  ? "Already installed — you are running the standalone app."
                  : installPrompt
                    ? "One tap here — DAK 360 gets its own icon and opens full-screen."
                    : "Use your browser menu → “Add to Home screen” — it opens full-screen, works offline."}
              </p>
            </div>
            {installPrompt && !installed && (
              <Button size="sm" className="shrink-0 h-8" onClick={install} disabled={installing}>
                {installing ? "Installing…" : "Install"}
              </Button>
            )}
            {installed && <CheckCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />}
          </div>

          {/* official links */}
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { label: "dak-360.vercel.app", note: "Live app — open or share", href: "https://dak-360.vercel.app" },
              { label: "Official India Post", note: "Department of Posts website", href: "https://www.indiapost.gov.in/" },
              { label: "PLI Customer Portal", note: "Policy service and premium payment", href: "https://pli.indiapost.gov.in/" },
              { label: "CPGRAMS Grievances", note: "Lodge and track complaints", href: "https://pgportal.gov.in/" },
            ].map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full h-11 justify-start">
                  <ExternalLink className="h-4 w-4 mr-3 shrink-0" />
                  <span className="text-left min-w-0">
                    <span className="block text-xs font-semibold truncate">{l.label}</span>
                    <span className="block text-[10px] text-muted-foreground truncate">{l.note}</span>
                  </span>
                </Button>
              </a>
            ))}
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate("developer")}
              className="flex w-full items-center gap-2.5 rounded-xl border border-dashed p-3 text-left text-xs font-semibold text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
            >
              <Wrench className="h-4 w-4 shrink-0 text-primary" />
              <span className="flex-1">Developer tools — knowledge upload, diagnostics</span>
              <span className="text-[10px] font-black uppercase tracking-wider text-primary">Open</span>
            </button>
          )}
        </div>
      </section>

      {/* the developer — editorial premium card */}
      <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
        {/* Masthead — quiet warm paper, display typography */}
        <div className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-[#fbf6f0] to-red-50/70 px-5 py-7 sm:px-8 sm:py-9 dark:from-orange-950/25 dark:via-background dark:to-red-950/15">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
          />
          <div className="relative">
            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-primary">
              The Developer
            </p>
            <div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-2">
              <h2 className="text-3xl font-black leading-none tracking-tight sm:text-4xl">
                Shankar&nbsp;Jadhav
              </h2>
              <span className="mb-0.5 inline-flex items-center gap-1 rounded-full border border-border bg-card/80 px-2.5 py-1 text-[10px] font-bold text-muted-foreground backdrop-blur-sm">
                <MapPin className="h-3 w-3 text-primary" aria-hidden /> India
              </span>
            </div>
            <p className="mt-2.5 max-w-xl text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Sole Developer · Architect · Designer — DAK 360
            </p>
            <p className="mt-4 max-w-2xl text-[13px] leading-[1.8] text-muted-foreground">
              One person, end to end. Every chapter, rule and PYQ entered by hand from the official
              manuals; every screen, component and line of code written solo — so every postal
              aspirant can study the real syllabus, free, forever.
            </p>
          </div>
        </div>

        {/* Disciplines — what the solo role actually covers */}
        <div className="grid divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
          {[
            { icon: Compass, title: "Architecture", body: "The exam-first structure — books mapped paper by paper to the official syllabus." },
            { icon: Code2, title: "Engineering", body: "The whole app — Next.js, TypeScript, the offline shell, the DAK AI pipeline." },
            { icon: PenTool, title: "Design", body: "Every screen and component — light and dark, from the landing page to the reader." },
            { icon: BookOpen, title: "Content", body: `Manuals turned into lessons — ${academyLibraryStats.chapters} chapters, ${academyLibraryStats.rules} key rules, ${academyLibraryStats.pyqs} PYQs.` },
          ].map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.title} className="flex items-start gap-3 px-5 py-4 sm:px-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/5 text-primary">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">{d.title}</p>
                  <p className="mt-1 text-[12px] leading-[1.65] text-muted-foreground">{d.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* By the numbers + built with + GitHub — the record strip */}
        <div className="space-y-5 px-5 py-5 sm:px-8">
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "Books", value: academyLibraryStats.books },
              { label: "Chapters", value: academyLibraryStats.chapters },
              { label: "Key rules", value: academyLibraryStats.rules },
              { label: "PYQs", value: academyLibraryStats.pyqs },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border bg-muted/20 px-2 py-3 text-center">
                <div className="text-xl font-black tabular-nums leading-none">{s.value}</div>
                <div className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
            <span className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">Built with</span>
            {["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma"].map((t) => (
              <span key={t} className="rounded-full border border-border bg-muted/30 px-2.5 py-1 text-[10px] font-bold text-muted-foreground">
                {t}
              </span>
            ))}
          </div>

          <a
            href="https://github.com/studyj1999-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-dashed p-3 transition hover:border-primary/40"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl dak-gradient text-white">
              <Github className="h-4 w-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold">github.com/studyj1999-ai</span>
              <span className="block text-[10px] text-muted-foreground">Where DAK 360 is built and published</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
          </a>
        </div>
      </section>

      {/* version history — what shipped, when; preserved on GitHub as releases */}
      <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
        <div className="border-b border-border bg-muted/30 px-5 py-4">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <History className="h-4 w-4 text-primary" /> Version history
          </h2>
          <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground">
            Every DAK 360 release, newest first — the same record is preserved on GitHub as tagged releases.
          </p>
        </div>
        <ol className="divide-y divide-border">
          {RELEASES.map((v) => (
            <li key={v.version} className={`px-5 py-4 ${v.current ? "bg-primary/[0.04]" : ""}`}>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-black tabular-nums ${v.current ? "border-primary/60 bg-primary/10 text-primary" : "border-border bg-muted/30 text-muted-foreground"}`}>
                  {v.version}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{v.date}</span>
                {v.current && (
                  <span className="ml-auto rounded-full border border-primary/60 bg-primary/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-primary">
                    This build
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs font-bold">{v.title}</p>
              <ul className="mt-2 space-y-2">
                {v.changes.map((c) => {
                  const meta = CHANGE_KIND_META[c.kind];
                  return (
                    <li key={c.text} className="flex items-start gap-2.5">
                      <span className={`mt-0.5 shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.12em] ${meta.chip}`}>
                        {meta.label}
                      </span>
                      <span className="min-w-0 flex-1 text-[11px] leading-[1.65] text-muted-foreground">{c.text}</span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
        <div className="border-t border-border bg-muted/20 px-5 py-3">
          <a
            href="https://github.com/studyj1999-ai/DAK-360/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground transition hover:text-primary"
          >
            <Github className="h-3 w-3" aria-hidden /> Every version preserved on GitHub — releases
          </a>
        </div>
      </section>

      {/* footnote */}
      <footer className="rounded-[1.75rem] border border-dashed bg-muted/20 p-4 text-[11px] leading-5 text-muted-foreground">
        <p>
          Sources: Post Office Guide Part I, Postal Manual Volumes V, VI (Part III) &amp; VII, POSB scheme rules, and
          the India Post website. DAK 360 is an independent educational project — not affiliated with the
          Department of Posts. Always verify critical rules in the official publications.
        </p>
        <p className="mt-2.5 flex items-center gap-1.5 font-semibold text-foreground">
          <Heart className="h-3 w-3 text-red-500" /> Built by Shankar Jadhav · 2026
        </p>
      </footer>
    </>
  );
}
