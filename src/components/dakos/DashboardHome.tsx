"use client";

import { Component, useEffect, useMemo, useState, type ErrorInfo, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle, ArrowRight, Bell, BookOpen, Bot, Calculator, Calendar,
  ChevronDown, ExternalLink, GraduationCap, HeartPulse, Mail,
  MapPin, Moon, RotateCcw, ScanBarcode, Search, SearchX, Send, Settings,
  ShieldCheck, Sparkles, Sun, Sunrise, Sunset, TrendingUp, Users, Wrench, Zap,
} from "lucide-react";
import { getStoredName } from "@/lib/nameGuard";
import { roleProfiles, type UserRole } from "@/data/dakOSData";

export type BusinessFeatureId = "advisory" | "savings" | "insurance" | "ippb";
export type SectionId =
  | "dashboard" | "academy" | "circulars" | "bookings" | "business"
  | "pincode" | "barcode" | "notifications" | "calculators"
  | "assistant" | "settings" | "calendar" | "developer";

type Category = "all" | "study" | "tools" | "counter";
type IconType = typeof GraduationCap;

export type Shortcut = {
  id: string;
  title: string;
  description: string;
  tag: string;
  category: "study" | "tools" | "counter";
  icon: IconType;
  color: string;
  to: SectionId;
  businessFeature?: BusinessFeatureId;
};

type Props = {
  role: UserRole;
  onNavigate: (section: SectionId) => void;
  onOpenBusinessFeature?: (feature: BusinessFeatureId) => void;
  onAskAI?: (question: string) => void;
};

// All 12 sidebar items & core services directly available on the homepage
const ALL_MENU_SHORTCUTS: Shortcut[] = [
  {
    id: "academy",
    title: "Postal Academy",
    description: "Syllabus-aligned lessons, Paper I & II exam modules, and statutory guides.",
    tag: "Study & Exam",
    category: "study",
    icon: GraduationCap,
    color: "from-blue-600 to-indigo-700",
    to: "academy",
  },
  {
    id: "bookings",
    title: "Postage & Booking Rates",
    description: "Calculate domestic tariffs for Letters, Speed Post, Parcels and eMO transfers.",
    tag: "Counter Tariff",
    category: "tools",
    icon: Send,
    color: "from-violet-600 to-purple-700",
    to: "bookings",
  },
  {
    id: "calculators",
    title: "Postal Calculators Hub",
    description: "10 savings scheme maturity calculators, gender filters + PLI & RPLI quote tools.",
    tag: "Calculators",
    category: "tools",
    icon: Calculator,
    color: "from-teal-500 to-emerald-600",
    to: "calculators",
  },
  {
    id: "pincode",
    title: "Find Post Office",
    description: "Directory lookup for 1.5 lakh+ PIN codes, delivery status and circle offices.",
    tag: "Directory",
    category: "tools",
    icon: MapPin,
    color: "from-rose-500 to-red-600",
    to: "pincode",
  },
  {
    id: "barcode",
    title: "Track & Barcode Finder",
    description: "Enter consignment barcode to verify article movement and tracking details.",
    tag: "Tracking",
    category: "tools",
    icon: ScanBarcode,
    color: "from-sky-500 to-blue-600",
    to: "barcode",
  },
  {
    id: "circulars",
    title: "Rules & Official Circulars",
    description: "Department orders, PO Guide clauses, postal manuals and statutory references.",
    tag: "References",
    category: "study",
    icon: BookOpen,
    color: "from-amber-500 to-orange-600",
    to: "circulars",
  },
  {
    id: "notifications",
    title: "Official Notifications",
    description: "Latest recruitment orders, policy gazettes and official circular releases.",
    tag: "Gazette & Orders",
    category: "study",
    icon: Bell,
    color: "from-orange-500 to-red-600",
    to: "notifications",
  },
  {
    id: "savings",
    title: "Savings Bank Schemes",
    description: "POSB accounts, deposit rules, interest rates, SSY, MSSC & claim procedures.",
    tag: "POSB Services",
    category: "counter",
    icon: TrendingUp,
    color: "from-emerald-500 to-teal-600",
    to: "business",
    businessFeature: "savings",
  },
  {
    id: "ippb",
    title: "IPPB Complete Guide",
    description: "India Post Payments Bank accounts, Doorstep Banking (DSB), AePS & Two-Way Sweep.",
    tag: "IPPB Banking",
    category: "counter",
    icon: HeartPulse,
    color: "from-rose-500 to-emerald-600",
    to: "business",
    businessFeature: "ippb",
  },
  {
    id: "insurance",
    title: "PLI / RPLI Insurance",
    description: "Policy plans, surrender values, bonus rates, eligibility and claims guide.",
    tag: "Life Insurance",
    category: "counter",
    icon: ShieldCheck,
    color: "from-red-600 to-rose-700",
    to: "business",
    businessFeature: "insurance",
  },
  {
    id: "calendar",
    title: "Postal Calendar & Holidays",
    description: "Annual operational calendar and central government postal closed holidays.",
    tag: "Calendar",
    category: "tools",
    icon: Calendar,
    color: "from-indigo-500 to-violet-600",
    to: "calendar",
  },
  {
    id: "settings",
    title: "System Settings",
    description: "Workspace preferences, high-contrast, theme, alerts & developer details.",
    tag: "Settings",
    category: "tools",
    icon: Settings,
    color: "from-slate-600 to-slate-800",
    to: "settings",
  },
];

const FILTERS: Array<{ id: Category; label: string }> = [
  { id: "all", label: "All Features (12)" },
  { id: "study", label: "Study & Academy" },
  { id: "tools", label: "Calculators & Rates" },
  { id: "counter", label: "Counter & IPPB" },
];

const QUICK_AI_PROMPTS = [
  "Explain permitted services of a Night Post Office",
  "What is the compensation for loss of registered article?",
  "Calculate Speed Post charges for 250g across states",
  "What are the rules for premature closure of SCSS?",
  "How does the POSB to IPPB Two-Way Sweep work?",
];

function DashboardCard({
  item,
  onClick,
}: {
  item: Shortcut;
  onClick: () => void;
}) {
  const Icon = item.icon;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.985 }}
      className="group flex h-full min-w-0 w-full items-start gap-3 rounded-2xl border border-border/80 bg-card p-3.5 text-left shadow-sm transition-all hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:p-4"
    >
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-sm ${item.color}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          <span className="break-words text-sm font-bold leading-5 text-foreground group-hover:text-primary">{item.title}</span>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-bold text-muted-foreground">{item.tag}</span>
        </span>
        <span className="mt-1 block break-words text-xs leading-5 text-muted-foreground">{item.description}</span>
      </span>
      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
    </motion.button>
  );
}

class DashboardErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error("Dashboard rendering error:", error, info); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="mx-auto my-8 max-w-lg rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-destructive" />
        <h2 className="mt-3 text-base font-bold">Dashboard couldn’t load</h2>
        <p className="mt-1 text-xs text-muted-foreground">You can retry this screen. Your saved data hasn’t been changed.</p>
        <button type="button" onClick={() => this.setState({ error: null })} className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground">
          <RotateCcw className="h-3.5 w-3.5" /> Try again
        </button>
      </div>
    );
  }
}

export default function DashboardHome({ role, onNavigate, onOpenBusinessFeature, onAskAI }: Props) {
  const [name, setName] = useState<string | null>(null);
  const [dateLine, setDateLine] = useState("");
  const [queryText, setQueryText] = useState("");
  const [filter, setFilter] = useState<Category>("all");
  const [aiQuestion, setAiQuestion] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setName(getStoredName());
      setDateLine(new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Time-to-time dynamic greetings with contextual postal message
  const now = new Date();
  const hour = now.getHours();
  
  let greetingTitle = "Good day";
  let greetingSubtitle = "Welcome to your India Post workspace.";
  let GreetingIcon = Sun;
  let greetingGradient = "from-amber-500 to-orange-600";

  if (hour >= 5 && hour < 12) {
    greetingTitle = "Good morning";
    greetingSubtitle = "A fresh start for your postal operations, rate calculations, and exam preparation.";
    GreetingIcon = Sunrise;
    greetingGradient = "from-amber-400 to-orange-500";
  } else if (hour >= 12 && hour < 17) {
    greetingTitle = "Good afternoon";
    greetingSubtitle = "Stay on top of bookings, customer advisories, counter tariffs, and statutory rules.";
    GreetingIcon = Sun;
    greetingGradient = "from-sky-500 to-blue-600";
  } else if (hour >= 17 && hour < 22) {
    greetingTitle = "Good evening";
    greetingSubtitle = "Review today's dispatches, check latest circulars, or continue study modules.";
    GreetingIcon = Sunset;
    greetingGradient = "from-indigo-500 to-purple-600";
  } else {
    greetingTitle = "Good night";
    greetingSubtitle = "Quiet hours for focused study, rulebook reading, and knowledge revision.";
    GreetingIcon = Moon;
    greetingGradient = "from-slate-700 to-slate-900";
  }

  const query = queryText.trim().toLowerCase();

  const filteredShortcuts = useMemo(() => {
    return ALL_MENU_SHORTCUTS.filter((item) => {
      const categoryMatch = filter === "all" || item.category === filter;
      const text = `${item.title} ${item.description} ${item.tag}`.toLowerCase();
      const queryMatch = !query || text.includes(query);
      return categoryMatch && queryMatch;
    });
  }, [filter, query]);

  const handleShortcutClick = (item: Shortcut) => {
    if (item.businessFeature && onOpenBusinessFeature) {
      onOpenBusinessFeature(item.businessFeature);
    } else {
      onNavigate(item.to);
    }
  };

  const handleAskAISubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = aiQuestion.trim();
    if (q) {
      if (onAskAI) {
        onAskAI(q);
      } else {
        onNavigate("assistant");
      }
    } else {
      onNavigate("assistant");
    }
  };

  const handlePromptClick = (prompt: string) => {
    if (onAskAI) {
      onAskAI(prompt);
    } else {
      onNavigate("assistant");
    }
  };

  return (
    <DashboardErrorBoundary>
      <main className="w-full min-w-0 max-w-full">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-sky-50/70 via-white to-white dark:from-background dark:via-background dark:to-background" />
        <div className="mx-auto w-full max-w-5xl space-y-4 sm:space-y-5">
          {/* Greeting bar with time-to-time context */}
          <header className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border/70 bg-card/90 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${greetingGradient} text-white shadow-md`}>
                <GreetingIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h1 className="break-words text-lg font-black tracking-tight">
                  {greetingTitle}{name ? `, ${name.split(" ")[0]}` : ""}!
                </h1>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {dateLine ? `${dateLine} · ` : ""}{greetingSubtitle}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate("assistant")}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3.5 text-xs font-bold text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-300"
              >
                <Bot className="h-4 w-4" /> Ask DAK AI
              </button>
              <button
                type="button"
                onClick={() => onNavigate("settings")}
                aria-label="Settings"
                className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-background text-muted-foreground hover:text-foreground"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Prominent DAK AI Launcher Area on Homepage */}
          <section aria-label="DAK AI Assistant space" className="overflow-hidden rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/10 via-purple-500/5 to-indigo-500/10 p-4 shadow-sm sm:p-5 dark:border-violet-800/40">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-md">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-sm font-black text-foreground">DAK AI · Postal Knowledge Engine</h2>
                    <span className="rounded-full bg-violet-600/15 px-2 py-0.5 text-[9px] font-bold text-violet-700 dark:text-violet-300 border border-violet-500/20">
                      OFFICIAL CITATIONS
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Ask questions on PO Guide Part I, Postal Manuals, Tariffs, Savings Schemes or Act 2023.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("assistant")}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 transition"
              >
                <Sparkles className="h-3.5 w-3.5" /> Full AI Assistant
              </button>
            </div>

            {/* Instant question field */}
            <form onSubmit={handleAskAISubmit} className="mt-3.5 flex gap-2">
              <input
                type="text"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                placeholder="Ask any postal rule or calculation (e.g. What is the fee for SCSS premature closure?)"
                className="h-10 flex-1 rounded-xl border border-violet-200 bg-background/90 px-3.5 text-xs text-foreground placeholder:text-muted-foreground shadow-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-violet-800"
              />
              <button
                type="submit"
                className="h-10 rounded-xl bg-violet-600 px-4 text-xs font-bold text-white shadow-sm hover:bg-violet-700 transition"
              >
                Ask
              </button>
            </form>

            {/* Quick interactive prompts */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {QUICK_AI_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handlePromptClick(prompt)}
                  className="rounded-full border border-violet-200/80 bg-background/70 px-2.5 py-1 text-[10px] font-medium text-foreground/90 transition hover:border-violet-400 hover:bg-violet-50 dark:border-violet-800 dark:bg-card/70 dark:hover:bg-violet-950/40"
                >
                  💡 {prompt}
                </button>
              ))}
            </div>
          </section>

          {/* Search & Category Filter */}
          <section aria-label="Find dashboard tools" className="space-y-2.5">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={queryText}
                onChange={(event) => setQueryText(event.target.value)}
                placeholder="Search any postal service, calculation, PIN directory or exam topic..."
                className="min-h-11 w-full rounded-xl border border-border bg-card pl-10 pr-10 text-sm shadow-sm outline-none placeholder:text-muted-foreground/75 focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              {queryText && (
                <button
                  type="button"
                  onClick={() => setQueryText("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </label>
            <div role="group" aria-label="Filter dashboard shortcuts" className="flex gap-2 overflow-x-auto pb-1">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={filter === item.id}
                  className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                    filter === item.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          {/* ALL Menu Shortcuts Grid */}
          <section aria-label="Postal Workspace Navigation">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                All Postal Tools &amp; Services ({filteredShortcuts.length})
              </h2>
              <span className="text-[10px] text-muted-foreground">Tap any feature to launch</span>
            </div>

            {filteredShortcuts.length > 0 ? (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredShortcuts.map((item) => (
                  <DashboardCard
                    key={item.id}
                    item={item}
                    onClick={() => handleShortcutClick(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card/60 p-8 text-center">
                <SearchX className="mx-auto h-8 w-8 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-bold">No matching features found</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Try searching for another term or clear the filter.
                </p>
                <button
                  type="button"
                  onClick={() => { setQueryText(""); setFilter("all"); }}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground"
                >
                  Reset filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </DashboardErrorBoundary>
  );
}
