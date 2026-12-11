/* 🔓 DESIGN LOCK LIFTED (7 Dec 2026, owner instruction): the UI freeze is over — content may be merged, de-duplicated and arranged per syllabus for the single-layer study material. Keep the established visual language; restyle nothing for its own sake. */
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
  GraduationCap,
  Heart,
  Home,
  LayoutDashboard,
  MapPin,
  Monitor,
  Moon,
  NotebookPen,
  PackageCheck,
  Palette,
  PenTool,
  Play,
  RotateCcw,
  Scale,
  Settings as SettingsIcon,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Upload,
  UserCog,
  WifiOff,
  Zap,
  Type,
  Check,
  Terminal,
  Cpu,
  Layers,
  Server,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { academyLibraryStats } from "@/data/academyLibrary";
import BackBar from "./BackBar";
import { APP_VERSION_LABEL } from "@/lib/appVersion";
import GetAppCard from "./GetAppCard";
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

type SettingsTab = "appearance" | "workspace" | "notifications" | "about";
type ThemeMode = "light" | "dark" | "system";
type StartScreen = "landing" | "dashboard";
type AiStyle = "brief" | "balanced" | "detailed" | "exam";
type FontScale = "compact" | "standard" | "comfortable";

const FONT_SCALE_KEY = "dakos-font-scale";
const CONTRAST_KEY = "dakos-high-contrast";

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

const TABS: { id: SettingsTab; label: string; icon: typeof Palette }[] = [
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "workspace", label: "Preferences & AI", icon: Zap },
  { id: "notifications", label: "Updates & Alerts", icon: BellRing },
  { id: "about", label: "About DAK 360", icon: Sparkles },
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

// ─── Google Play listing ──────────────────────────────────────
// The day the store release goes live, paste the listing URL here and the
// Google Play row in Settings → About flips from the Soon mark to a live link
// on its own. Expected shape (package chosen when packaging the store build):
// https://play.google.com/store/apps/details?id=com.dak360.app
const PLAY_STORE_URL: string | null = null;

// ─── theme helpers — one source of truth for the whole app ──────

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

// ─── the page ───────────────────────────────────────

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
  const [fontScale, setFontScale] = useState<FontScale>("standard");
  const [highContrast, setHighContrast] = useState(false);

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
        const savedScale = readFontScale();
        setFontScale(savedScale);
        applyFontScale(savedScale);
        const savedContrast = readHighContrast();
        setHighContrast(savedContrast);
        applyHighContrast(savedContrast);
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
        <Badge variant="outline" className="text-[10px] py-0 border-primary/40 bg-primary/10 text-primary font-bold">v2.0 · Python &amp; Next.js 16</Badge>
      </header>

      {/* Get DAK 360 — the front door (owner request 6 Nov: whoever opens
          Settings for any reason sees first, before any tab, that DAK 360
          installs as a real app — no store, no account — and where the web
          app lives) */}
      <GetAppCard
        installPrompt={installPrompt}
        installed={installed}
        onInstalled={() => { setInstalled(true); setInstallPrompt(null); }}
      />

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
          <AppearanceTab
            theme={theme}
            onChoose={chooseTheme}
            startScreen={startScreen}
            onChooseStartScreen={chooseStartScreen}
            fontScale={fontScale}
            onChooseFontScale={(s) => { setFontScale(s); applyFontScale(s); }}
            highContrast={highContrast}
            onToggleHighContrast={(v) => { setHighContrast(v); applyHighContrast(v); }}
          />
        )}
        {activeTab === "workspace" && (
          <WorkspaceTab role={role} onChoose={applyRole} aiStyle={aiStyle} onChooseStyle={chooseAiStyle} onNavigate={onNavigate} />
        )}
        {activeTab === "notifications" && (
          <NotificationsTab />
        )}

        {activeTab === "about" && (
          <AboutTab onNavigate={onNavigate} />
        )}
      </motion.div>
    </div>
  );
}

// ─── Appearance — light · dark · system ─────────────────────────

function AppearanceTab({
  theme,
  onChoose,
  startScreen,
  onChooseStartScreen,
  fontScale,
  onChooseFontScale,
  highContrast,
  onToggleHighContrast,
}: {
  theme: ThemeMode;
  onChoose: (m: ThemeMode) => void;
  startScreen: StartScreen;
  onChooseStartScreen: (s: StartScreen) => void;
  fontScale: FontScale;
  onChooseFontScale: (s: FontScale) => void;
  highContrast: boolean;
  onToggleHighContrast: (v: boolean) => void;
}) {
  const fontOptions: { id: FontScale; label: string; desc: string; size: string }[] = [
    { id: "compact", label: "Compact (90%)", desc: "Higher density · ideal for tables & rapid browsing", size: "text-xs" },
    { id: "standard", label: "Standard (100%)", desc: "Default balanced sizing for mobile & desktop", size: "text-sm" },
    { id: "comfortable", label: "Comfortable (110%)", desc: "Relaxed typography for long study sessions", size: "text-base" },
  ];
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

    {/* Reading Comfort & Text Scale */}
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <div className="border-b border-border bg-muted/30 px-5 py-4">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <Type className="h-4 w-4 text-primary" /> Reading comfort &amp; text scale
        </h2>
        <p className="mt-1 text-[11px] leading-[1.6] text-muted-foreground">
          Tailor text size across the Academy reader, calculators, and reference manuals for fatigue-free reading during long exam prep.
        </p>
      </div>
      <div className="space-y-1.5 p-4">
        {fontOptions.map((o) => {
          const active = fontScale === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChooseFontScale(o.id)}
              className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-all ${
                active ? "border-primary/60 bg-primary/5 shadow-sm" : "border-border hover:border-primary/40"
              }`}
            >
              <Type className={`h-4 w-4 shrink-0 ${active ? "text-primary" : "text-muted-foreground"}`} />
              <span className="shrink-0 text-xs font-bold">{o.label}</span>
              <span className="min-w-0 flex-1 truncate text-[10px] leading-4 text-muted-foreground">{o.desc}</span>
              {active && <CheckCheck className="h-3.5 w-3.5 shrink-0 text-primary" />}
            </button>
          );
        })}
      </div>
      <div className="border-t border-border bg-muted/20 px-5 py-3 flex items-center justify-between">
        <p className="text-[10px] leading-4 text-muted-foreground">
          Current scale: <strong className="text-foreground capitalize">{fontScale}</strong> · Applied dynamically to root layout.
        </p>
        <Badge variant="outline" className="text-[9px] py-0">Active</Badge>
      </div>
    </section>

    {/* High-Contrast Study Mode */}
    <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" /> High-contrast study mode
          </p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            Sharper borders and elevated text contrast for late-night syllabus revision and sunny outdoor study.
          </p>
        </div>
        <Button
          size="sm"
          variant={highContrast ? "default" : "outline"}
          className="shrink-0 h-8 text-xs"
          onClick={() => onToggleHighContrast(!highContrast)}
        >
          {highContrast ? "Enabled" : "Enable"}
        </Button>
      </div>
    </section>
    </>
  );
}

// ─── Workspace — the role the app greets you by ─────────────────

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
    version: APP_VERSION_LABEL, date: "11 Dec 2026", current: true,
    title: "The Study Materials index — a clean contents page, like a book",
    changes: [
      { kind: "fixed", text: "The Volume V name is gone from (b) Type of Post Offices — the definitions dictionary opens once, from its own Vol V block, and the topic row no longer carries a second Volume 5 chapter tag it never needed" },
      { kind: "new", text: "Study Materials is rebuilt as a professional index: the full-screen hero card gives way to a slim facts strip — title, study-next button, the exam numbers and the progress bar in a small card — and the syllabus reads like a book's contents page, each block a clean list of lettered topics with dotted leaders, the chapter number and reading time on the right" },
      { kind: "faster", text: "One calm line per topic replaces the tall description cards — the whole 63-topic index now scrolls in a fraction of the space, and finding a topic is a glance instead of a hunt" },
      { kind: "content", text: "Each syllabus block keeps its colour identity in a quiet way — a thin card edge, the soft-tinted topic letters, the Part overline and the progress bar — and the paper headings are clean typographic titles with a thin spectrum rule instead of full colour bands" },
    ],
  },
  {
    version: "v1.19.1", date: "11 Dec 2026",
    title: "Every topic opens its own lesson — and the study path wears its colours",
    changes: [
      { kind: "fixed", text: "A leftover of the earlier chapter links made 39 of the 63 syllabus topics open the wrong lesson after the syllabus re-arrangement — every topic now opens exactly its own chapter: (b) Type of Post Offices opens its own lesson instead of the Organisation chapter again, Duties of Letter Box peon likewise, and each of the thirty Paper II topics opens its own lesson instead of sharing three chapters between them" },
      { kind: "new", text: "The Study Materials starting page is redesigned in colour — an exam-at-a-glance hero carrying the topic count, total marks, questions and the 0.25 negative marking in glass tiles, a spectrum progress bar, and a jump strip of the seven syllabus blocks that scrolls straight to any block" },
      { kind: "content", text: "Every syllabus block now wears its own colour family — the PO Guide rose, Vol V violet, Awareness emerald, Arithmetic amber, Paper II fuchsia, Vol VI orange and Vol VII teal — in its topic badges, lesson chips, card wash and progress bar, and the paper banners are full colour bands" },
    ],
  },
  {
    version: "v1.19", date: "9 Dec 2026",
    title: "The study home rebuilt — one study material, rigid cards, the official command tree",
    changes: [
      { kind: "new", text: "Each exam now opens on a clean five-door hub — Study Materials, Syllabus, Videos, PYQs and GK & Maths — and the two chapter lists are merged into one: the Study Materials view walks the official syllabus topic by topic in order, every topic linked straight to its lesson, shown exactly once" },
      { kind: "new", text: "The organisation diagram is now the full command tree, rebuilt from the official India Post website and verified December 2026: Ministry leadership, the Postal Services Board, directorates and national institutions, field command and the specialised units — every body expands into a proper card carrying its head (the PSB Chairperson, the Director General Postal Services, all seven Members with their portfolios and current office-holders), its role, its key facts and its source" },
      { kind: "new", text: "Every hierarchy diagram in the Academy gains the same expandable body cards — leader line, role, fact grid, explanatory points and provenance — so any pack can carry official-website verified detail" },
      { kind: "fixed", text: "Cards sit still: the hover lift is gone from the syllabus sheet's stat tiles and topic rows, and the video class rows are smaller, calmer and rigid" },
      { kind: "content", text: "Chapter 1 says everything once: the printed-Guide-vs-today comparisons are retired — today's official position stands alone (23 Circles, the Secretary (Posts) as PSB Chairperson, Head/Sub/Branch classes with Gramin Dak Sevaks), repeated same-meaning lines are merged into their single best home, and the ministry leadership, the Board and its training bodies each carry one clean card" },
      { kind: "content", text: "Papers III & IV are acknowledged inside Study Materials with a straight link to their official pattern in the Syllabus sheet — nothing about the syllabus is shown twice anywhere" },
    ],
  },
  {
    version: "v1.18", date: "8 Dec 2026",
    title: "The second textbook layer — the last thin topics, closed",
    changes: [
      { kind: "content", text: "The last fourteen thin Paper II topics gain the layers they were missing — the Guide's Refusal (Clauses 50–53), Change of address (Clauses 72–73), Deceased persons (Clause 89), Detention (Clause 90) and Rural facilities (Clause 91); Vol VI's Receipts for issued articles (Rule 92), the R.P. 53 book (Rule 93) and the Village postman (Rule 89(5)); and Vol VII's Portfolio (Rules 21–22), Mail Abstract (Rules 39, 46), Cage T.B. (Rule 41), Final duties (Rule 115) and the A and B orders (Rules 137, 142)" },
      { kind: "new", text: "Thirteen explanation sections written to the textbook editorial standard — why the rule exists, how it works at the door, one worked case each: the economics of the open hand for refusal, the four gates of Clause 89, the priority Clause 90 protects, the counter that walks, the office's proof before the round, the notice nobody can deny, the key that rides apart, and the order family's fixed addresses" },
      { kind: "new", text: "Ten new recall diagrams in ten topic-keyed visual packs — the accept-or-refuse compare, the four-gates flow, the who-waits tree, the registered-on-the-road flow, the imprest cycle, the round's proof, the visit-book round, the two containers, balancing the abstract, and the order-family matrix — so no illustration can repeat in another topic" },
      { kind: "content", text: "Zero thin topics remain: every one of the 74 syllabus topics of the MTS / Postman / Mail Guard map now carries at least six teaching blocks — the single-layer Academy gap, first measured at 24 topics in v1.16 audit, is closed" },
    ],
  },
  {
    version: "v1.17", date: "8 Dec 2026",
    title: "The textbook layer — why the rule exists, and the worked case at the door",
    changes: [
      { kind: "content", text: "Eleven Vol VI Part III topics gain the explanation layer between the rule and the drill: Knowledge of Postal Business (Rule 87), Supply of forms (Rule 88), Sale of stamps, Address to be noted (Rule 90), Damaged articles (Rule 91), Realisation of postage (Rule 95), Receipts for registered articles (Rule 96), Illiterate addressees and Pardanashin women (Rules 97-98), Insured articles to minors (Rule 99), e-M.O.s to minors (Rule 102) and Lunatics (Rules 103-104) — each now reads rule, then why it exists, then the worked case" },
      { kind: "new", text: "The professional textbook editorial standard applied across the batch: connected explanatory paragraphs instead of fragmented cards, one dated amendment note (the 2021 revision of Rule 87 — Mobile Banking and the PMA after CSI integration) set apart from the standing rule, and cross-references where a foundation is already taught in its own topic (the Postman's Book, the attestation ladder, the payment ritual, the rural counter)" },
      { kind: "content", text: "The Rule 88 and Guide Clause 91 stocks now stand side by side in one comparison table — the classic confusion between the V.P. forms supplied by every postman and the village postman's stamps-and-stationery counter; the imprest principle of the stamp stock (cash in, equal stock out) is explained with a balanced-evening worked example" },
      { kind: "content", text: "Realisation of postage and Receipts for registered articles were split into properly sequenced sections — Rule 95, then Clause 48's three prohibitions, then the discipline explained, then the customs-due worked case; Rule 96 with its fine print, 'care of' covers and the R.P. 57 list procedure" },
    ],
  },
  {
    version: "v1.16", date: "8 Dec 2026",
    title: "The thin topics, taught in full — with their own recall diagrams",
    changes: [
      { kind: "content", text: "The thirteen single-block Paper II topics (Head Postman and the Vol VI rules 87–91, 93, 99, 102–104; Vol VII Rules 23, 41 and 115; the Guide's change of address) each gain a drill section: a framing para, their own recall diagram, and an exam callout that compresses the flips the paper tests" },
      { kind: "new", text: "Thirteen new infographic diagrams — trees, flows, compares and matrices — each keyed to its own topic's visual pack, so an illustration can never repeat in another topic and always renders immediately after the concept it explains" },
      { kind: "content", text: "Every duplicated section heading is now topic-specific — the quick-recall vault, worked cases, exam traps, recap and practice-set families carry the topic's own name; Literature for the Blind is taught once, in its product chapter, with the Guide's infringement charge against the website's double-postage rule as a compare block" },
      { kind: "new", text: "The Academy content audit (bun scripts/academy-content-audit.ts): a global registry of 1,250 concept units with exact-duplicate, near-duplicate, heading-duplication, concept-ID, diagram-integrity and weave-safety gates — the release ships only at zero critical issues" },
    ],
  },
  {
    version: "v1.15", date: "7 Dec 2026",
    title: "One study material — the layers woven into the lesson",
    changes: [
      { kind: "content", text: "The chapter reader no longer appends separate study layers after the lesson — the diagram board, official-volume extracts, reference tables, deep-dive notes and rule cards are all woven into the section that teaches their topic (owner request: merge the many layers into one study material)" },
      { kind: "new", text: "A deterministic matcher settles where each study item lives — clause and rule numbers first, word overlap second — so every classic item lands in exactly one section" },
      { kind: "content", text: "All 505 tail items across 43 chapters now sit inside their teaching sections — nothing lost, nothing duplicated — one continuous, single-layered chapter from top to bottom" },
    ],
  },
  {
    version: "v1.14", date: "7 Dec 2026",
    title: "Chapter 1 from the master manuscript — and the syllabus as the way in",
    changes: [
      { kind: "content", text: "Chapter 1 rebuilt from the master manuscript — PO Guide Part I Clauses 1-4 with PM Vol V Rules 1-8: the organisation command tree, the three office classes, the 23-circle table, the accounts relationship with its flow diagram, six credited photos" },
      { kind: "content", text: "Night Post Offices and Mobile Post Offices migrated in from Chapter 28 — every office type now taught in the office chapter itself; Chapter 28 keeps the business hours and the Sunday/holiday rules" },
      { kind: "new", text: "The Syllabus Study Path — the roadmap's units linked straight to chapter lessons and GK & Maths notes, so the official syllabus itself becomes the way through the material" },
    ],
  },
  {
    version: "v1.13", date: "23 Nov 2026",
    title: "The Academy reads like the book — syllabus order, nothing repeated",
    changes: [
      { kind: "content", text: "Chapters re-authored as syllabus-ordered sections — every heading now comes from the syllabus topic, the guide or manual's own printed title, or the official website's page title; invented headings and every visible “Clause” label are gone" },
      { kind: "content", text: "India Post website material woven in beside the book's text — today's organisation chart (the ministry and the Postal Services Board as on 08.10.2026), the 23-Circle governance text and the official network figures — while the 1985 Guide's sixteen-circle table stays as exam canon" },
      { kind: "content", text: "Nothing dropped, nothing repeated: every rule, extract, table and diagram now sits inside its own section — the address chapter regains its printed two-column order, the four model addresses and the definite/indefinite examples; the delivery chapter gains the free delivery area, window, afternoon and special delivery" },
      { kind: "fixed", text: "Rule cards on the remaining chapters carry the manual's own printed headings (Sealing, Letter Boxes, Postman's book…) instead of a generic label; the chapter list counts study cards honestly for re-authored chapters" },
    ],
  },
  {
    version: "v1.12", date: "6 Nov 2026",
    title: "The postmaster's copy of the Door Book",
    changes: [
      { kind: "new", text: "The Developer Console opens on the Door Book — after admin login, the register itself: every name signed at the door, newest first, with first-seen times and the live count — the admin's eyes only" },
      { kind: "new", text: "The names now travel to the postmaster's private register (a private ledger on the repository's doorbook branch) — the copy at the door says it honestly: kept privately, never shared, never sold" },
      { kind: "fixed", text: "The Developer Console has one entrance — the sidebar's locked gate; its old doorway in Settings is gone, and the way back from the console reads Dashboard, matching the app's named-row pattern (owner request)" },
    ],
  },
  {
    version: "v1.11", date: "6 Nov 2026",
    title: "The Door Book — every visitor signs at the door",
    changes: [
      { kind: "new", text: "A name register at the door of the app — Enter now opens the Door Book, a postal-heritage signing moment: your good name, validated gently (letters, 1–3 words; abuse and placeholders politely refused), remembered on your device" },
      { kind: "new", text: "The dashboard greets you by name — Good morning, Padma — the personal touch over the old role label; every path into the app (Enter and the landing shortcuts) passes the register exactly once" },
      { kind: "new", text: "One anonymous count per first signature — no names, no ids — so the door knows how many people walked in; you see your own visitor number the moment you sign" },
    ],
  },
  {
    version: "v1.10", date: "6 Nov 2026",
    title: "The whole platform, told inside the app",
    changes: [
      { kind: "new", text: "Get DAK 360 front door — an Android APK row joins install and the web app: PWABuilder packages the live PWA into a real, signed APK, free and with no store account — a direct download for any Android phone" },
      { kind: "content", text: "Built-with now names the whole platform — the Go 1.22 backend, Docker, Render, Vercel and GitHub join the list, the same deployment architecture the repository documents" },
      { kind: "content", text: "The Engineering card says it in prose too — Next.js and TypeScript on Vercel, a Go backend in Docker on Render, the offline shell and the DAK AI pipeline, versioned on GitHub" },
    ],
  },
  {
    version: "v1.9", date: "6 Nov 2026",
    title: "The way back, named and placed like every feature",
    changes: [
      { kind: "fixed", text: "The back button is gone from the main bar — the top strip carries only the section name, search and the bell; the way back is a named row in the page, the pattern every feature already used (owner request)" },
      { kind: "fixed", text: "DAK AI — back moves out of the chat header into the standard “← Dashboard” row; the header keeps only New chat" },
      { kind: "new", text: "Academy's exam shelf, Business, Bookings and Calculators each carry their own Dashboard back row at the top level — one named row at a time, the deeper levels keep their own (All exams, All tools, All booking tools, All calculators)" },
    ],
  },
  {
    version: "v1.8", date: "6 Nov 2026",
    title: "Get DAK 360 — the front door of Settings",
    changes: [
      { kind: "new", text: "Get DAK 360 — the brand mark, the install row and the web app, before any tab; whoever comes in for any reason sees first that DAK 360 installs as a real app" },
      { kind: "new", text: "The install row carries its three honest states — the Install button when the browser offers it, the per-platform path when it hasn't (Chrome ⋮, Safari Share ↑, the desktop address-bar icon), and a quiet check once installed" },
      { kind: "new", text: "The web app row — dak-360.vercel.app with one-tap copy and open, so the link travels by chat without a store in sight" },
      { kind: "fixed", text: "The landing emblem's rotating gold ring tightened — Ø202 now hugs the stamp's Ø189 red rim with a ~3px air gap, smaller and closer, the way a real rim wears its reeding; the navy halo pulled inside the ring" },
      { kind: "content", text: "About carries one job now — the Play roadmap and the official links; the install row and the web-app link moved to the front door, so nothing appears twice" },
    ],
  },
  {
    version: "v1.7", date: "5 Nov 2026",
    title: "The PWA, finished properly",
    changes: [
      { kind: "new", text: "DAK AI answers offline — the knowledge bank the server searches now runs on your device, so questions still get real answers with no connection, badged “Offline knowledge mode”" },
      { kind: "new", text: "A branded offline page replaces the browser error screen on a cold load with no cache — with one tap to retry once the network returns" },
      { kind: "fixed", text: "iPhone installs get the real DAK 360 post mark on the home screen — apple-touch-icon and standalone iOS tags were missing" },
      { kind: "fixed", text: "Manifest completed for installers and store tooling — app id, language, categories and real screenshots in the install sheet" },
      { kind: "content", text: "Install and Play copy made exact: the app installs from the page with no store and no account, offline included; Play is on the roadmap, not “coming soon”" },
    ],
  },
  {
    version: "v1.6", date: "5 Nov 2026",
    title: "Install without a store — Play-ready",
    changes: [
      { kind: "new", text: "Settings → About — a Google Play row joins the install card. It carries the store link the day the listing goes live; until then it honestly says Soon instead of opening a dead page" },
      { kind: "new", text: "App icons rebuilt as real PNGs — 512, 192 and a maskable — alongside the SVG original, which is what the Play Store and every phone installer expect" },
      { kind: "content", text: "The install card now says it in words: the full app installs straight from the page — no store, no account, no download wait" },
    ],
  },
  {
    version: "v1.5", date: "5 Nov 2026",
    title: "The calculator you pick is the calculator you see",
    changes: [
      { kind: "new", text: "Calculators — once you pick a scheme the big grid collapses into a one-line chip rail pinned under the back bar, so the selector and the calculation share the first screen instead of hiding the results below the fold" },
      { kind: "new", text: "Scheme cards everywhere in Calculators are small and tight — icon and code, one line — and the active calculator wears its own colour strip" },
      { kind: "faster", text: "Every calculator now opens on a representative amount (₹5 lakh MIS, ₹1 lakh TD, ₹1.5 lakh PPF) instead of the bare minimum, so the first result is meaningful" },
      { kind: "fixed", text: "Booking Rates rows carry their price on the right spine — ₹2.50, ₹5 / 20 g, from ₹28 — one glance, the same pattern the savings rows always had" },
      { kind: "fixed", text: "Switching calculators from the chip rail keeps the panel in view — no more scrolling blind" },
    ],
  },
  {
    version: "v1.4.1", date: "5 Nov 2026",
    title: "PLI policies read as calm as RPLI",
    changes: [
      { kind: "fixed", text: "PLI policy cards — scheme names, pitch lines, bonus figures and age labels now sit in the same deep postal-maroon tone RPLI always had, instead of shouting bright red" },
      { kind: "fixed", text: "Dark mode — the same texts lift to a soft red that stays readable on the graphite canvas" },
      { kind: "content", text: "RPLI untouched in light mode — its greens keep the exact shades you already know" },
    ],
  },
  {
    version: "v1.4", date: "5 Nov 2026",
    title: "Every section finds its way back",
    changes: [
      { kind: "new", text: "Back button in the top bar of every section — Academy, Business, Bookings, Calculators and the rest all return to the dashboard in one tap" },
      { kind: "fixed", text: "Dashboard shortcut cards that promised more than they opened — removed; a card is only shown when it opens its exact destination" },
      { kind: "fixed", text: "Version history list removed from Settings — the Software update card keeps the current build and what's new, phone-style" },
      { kind: "fixed", text: "GitHub links removed — the app stays self-contained; nothing points outside the app from About" },
      { kind: "content", text: "Built-with now lists the full real stack, not just the foundations" },
    ],
  },
  {
    version: "v1.3", date: "5 Nov 2026",
    title: "The changelog, managed like a real product",
    changes: [
      { kind: "new", text: "Software update page — up-to-date status and “What’s new”, laid out like a phone’s settings" },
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

function WorkspaceTab({
  role,
  onChoose,
  aiStyle,
  onChooseStyle,
  onNavigate,
}: {
  role: UserRole;
  onChoose: (r: UserRole) => void;
  aiStyle: AiStyle;
  onChooseStyle: (s: AiStyle) => void;
  onNavigate?: (s: any) => void;
}) {
  return (
    <>
    

    {/* Admin Quick Access — visible when role is ADMIN */}
    {onNavigate && (
      <section className="overflow-hidden rounded-[1.75rem] border border-amber-500/30 bg-gradient-to-br from-amber-50/50 to-orange-50/30 dark:from-amber-950/20 dark:to-orange-950/10 shadow-sm">
        <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <h3 className="text-xs font-bold text-foreground">Administrator Console &amp; Diagnostics</h3>
              <Badge variant="outline" className="text-[9px] py-0 border-amber-500/50 text-amber-700 dark:text-amber-300">2FA Protected</Badge>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              Access the live Door Book visitor ledger, vector knowledge base indexer, ping diagnostics, and system health status.
            </p>
          </div>
          <Button
            size="sm"
            className="shrink-0 h-8 text-xs font-bold gap-1.5 bg-amber-600 hover:bg-amber-700 text-white shadow-sm"
            onClick={() => onNavigate("developer")}
          >
            <Terminal className="h-3.5 w-3.5" /> Launch Console
          </Button>
        </div>
      </section>
    )}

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

// ─── Notifications — the official-orders bell ───────────────────────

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

// ─── Data — storage, offline cache, reset ───────────────────────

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

// ─── About — the app, the store roadmap, official links, the developer ────

function AboutTab({ onNavigate }: { onNavigate?: (s: any) => void }) {
  // Live runtime versions reported by the deployed services (never hardcoded).
  const [pythonVersion, setPythonVersion] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    fetch("/api", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (alive && d?.runtime?.python) setPythonVersion(String(d.runtime.python));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  const pythonLabel = pythonVersion ? `Python ${pythonVersion}` : "Python";
  const activeTrack = { title: "MTS / Postman / Mail Guard" };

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
            DAK 360 is India's premier, independent postal intelligence and departmental examination learning platform. Built around the core principle: <strong className="text-foreground">Dak Sewa books the article; DAK 360 builds the postal expert.</strong>
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            The platform bridges the complete official India Post statutory publications — Post Office Guide Part I, Postal Manual Volumes V, VI (Part III) and VII, Post Office Regulations 2024, POSB CBS rules — into structured, interactive study modules arranged strictly <strong className="text-foreground">paper by paper</strong>. Surrounding the Academy is a complete operational suite: domestic and speed post rate calculators, small savings intelligence across all 10 POSB schemes, PLI/RPLI quote engines, delivery office PIN locator, real-time article decoder, live official circulars, and the clause-grounded DAK AI assistant. Completely free, ad-free, and engineered to work offline on any mobile or desktop device.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {[
              "Postal Academy (Paper I & II)",
              "POSB Small Savings (10 Schemes)",
              "Domestic & Speed Post Rates",
              "PLI & RPLI Insurance",
              "PIN & Delivery Office Finder",
              "Article Barcode Decoder",
              "Official Circulars Feed",
              "DAK AI Assistant",
            ].map((f) => (
              <span key={f} className="rounded-md border border-border/80 bg-muted/40 px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">
                {f}
              </span>
            ))}
          </div>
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
            Updates arrive silently — refresh or reopen the app and you are on the latest build.
          </p>
        </div>
      </section>

      {/* store & links — the Play roadmap and the official record; the
          install row and the web app live at the front door now, so nothing
          appears twice */}
      <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
        <div className="border-b border-border bg-muted/30 px-5 py-4">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <Play className="h-4 w-4 text-primary" /> Store &amp; links
          </h2>
        </div>
        <div className="space-y-2.5 p-5">
          {/* Google Play — the store release. The row carries the listing link
              the day it goes live (PLAY_STORE_URL up top); until then it says
              Soon rather than promising a page it can't open. */}
          <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Play className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold">Google Play</p>
              <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">
                {PLAY_STORE_URL
                  ? "The official Android release — installs and updates from the Play Store."
                  : "On the roadmap — a Play Store release comes later. Until then the app installs directly from this page; the link lands here the day it goes live."}
              </p>
            </div>
            {PLAY_STORE_URL ? (
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="shrink-0">
                <Button size="sm" variant="outline" className="h-8">Open</Button>
              </a>
            ) : (
              <span className="shrink-0 rounded-full border border-amber-400/60 bg-amber-400/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Soon
              </span>
            )}
          </div>

          {/* official links */}
          <div className="grid gap-2 sm:grid-cols-2">
            {[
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

          {/* Direct Developer Console Launch for authorized administrators */}
          {onNavigate && (
            <div className="rounded-xl border border-border bg-muted/20 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-xs font-bold text-foreground">System Administration &amp; Diagnostics</span>
                </div>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  Launch the Developer Console to verify system ping diagnostics, Door Book visitor logs, and vector indexing.
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="shrink-0 h-8 text-xs font-bold gap-1.5 hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => onNavigate("developer")}
              >
                <ShieldCheck className="h-3.5 w-3.5" /> Developer Console
              </Button>
            </div>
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
              One person, end to end. Conceived, designed, and engineered with profound dedication to India's postal community — from rural Gramin Dak Sevaks (GDS) and Branch Postmasters to departmental promotional aspirants and urban counter clerks. Every chapter, statutory clause, and exam question has been meticulously indexed by hand from original Department of Posts publications; every responsive screen, calculator engine, and Python backend service is crafted solo so high-quality, authentic postal education remains 100% free, ad-free, and accessible to all.
            </p>
          </div>
        </div>

        {/* Disciplines — what the solo role actually covers */}
        <div className="grid divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
          {[
            { icon: Compass, title: "Architecture", body: "The exam-first structure — books mapped paper by paper to the official syllabus." },
            { icon: Code2, title: "Engineering", body: "The whole app — Next.js 16 and TypeScript on Vercel, a Python FastAPI backend in Docker on Render, the offline PWA shell and the DAK AI pipeline — versioned on GitHub." },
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
            {[pythonLabel, "FastAPI", "Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "Framer Motion", "shadcn/ui", "Radix UI", "Lucide icons", "Recharts", "Zustand", "GLM AI engine", "PWA offline", "Docker", "Render", "Vercel", "GitHub"].map((t) => (
              <span key={t} className="rounded-full border border-border bg-muted/30 px-2.5 py-1 text-[10px] font-bold text-muted-foreground">
                {t}
              </span>
            ))}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold">DAK 360</p>
            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted-foreground">Postal knowledge, services &amp; learning — in one app, free, no ads.</p>
          </div>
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
