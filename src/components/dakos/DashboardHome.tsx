"use client";

import { Component, useEffect, useState, type ErrorInfo, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle, ArrowRight, Bell, BookOpen, Bot, Calculator, Calendar,
  Check, ChevronDown, ExternalLink, GraduationCap, HeartPulse, Mail,
  MapPin, Moon, RotateCcw, ScanBarcode, Search, SearchX, Send, Settings,
  ShieldCheck, Sparkles, Sun, Sunrise, TrendingUp, Users, Wrench, Zap,
} from "lucide-react";
import { getStoredName } from "@/lib/nameGuard";

export type BusinessFeatureId = "advisory" | "savings" | "insurance" | "ippb";
export type SectionId =
  | "dashboard" | "academy" | "circulars" | "bookings" | "business"
  | "pincode" | "barcode" | "notifications" | "calculators"
  | "assistant" | "settings" | "calendar" | "developer";

type Category = "study" | "tools" | "counter";
type IconType = typeof GraduationCap;

type Shortcut = {
  id: string;
  title: string;
  description: string;
  tag: string;
  category: Category;
  icon: IconType;
  color: string;
  to?: SectionId;
  businessFeature?: BusinessFeatureId;
};

type Props = {
  role?: string;
  onNavigate: (section: SectionId) => void;
  onOpenBusinessFeature?: (feature: BusinessFeatureId) => void;
  onAskAI?: (question: string) => void;
};

const ALL_SHORTCUTS: Shortcut[] = [
  {
    id: "academy",
    title: "Postal Academy",
    description: "Syllabus, PO Guide Part I, Postal Manuals Vol V, VI, VII & exam lessons.",
    tag: "Exam Study",
    category: "study",
    icon: GraduationCap,
    color: "from-blue-600 to-indigo-700",
    to: "academy",
  },
  {
    id: "bookings",
    title: "Postage & Booking Rates",
    description: "Domestic tariffs for Letters, Speed Post, Parcels, Book Post & eMO transfers.",
    tag: "Tariffs",
    category: "tools",
    icon: Send,
    color: "from-violet-600 to-purple-700",
    to: "bookings",
  },
  {
    id: "calculators",
    title: "Postal Calculators",
    description: "10 Small Savings Schemes (PPF, SCSS, MIS, RD, TD, NSC, SSY) & PLI quotes.",
    tag: "Calculators",
    category: "tools",
    icon: Calculator,
    color: "from-teal-600 to-emerald-700",
    to: "calculators",
  },
  {
    id: "pincode",
    title: "Find Post Office",
    description: "Search 1,55,000+ PIN codes, delivery offices, subdivisions and circles.",
    tag: "Directory",
    category: "tools",
    icon: MapPin,
    color: "from-rose-500 to-red-600",
    to: "pincode",
  },
  {
    id: "barcode",
    title: "Track & Barcode Finder",
    description: "Quickly track Speed Post, Registered articles, and verify article numbers.",
    tag: "Tracking",
    category: "tools",
    icon: ScanBarcode,
    color: "from-sky-500 to-blue-600",
    to: "barcode",
  },
  {
    id: "circulars",
    title: "Rules & Official Circulars",
    description: "Department orders, gazette notifications, and statutory references.",
    tag: "Official Feed",
    category: "study",
    icon: BookOpen,
    color: "from-amber-500 to-orange-600",
    to: "circulars",
  },
  {
    id: "insurance",
    title: "Postal Life Insurance",
    description: "PLI and Rural PLI scheme rules, eligibility checker & bonus rates.",
    tag: "PLI / RPLI",
    category: "counter",
    icon: ShieldCheck,
    color: "from-emerald-600 to-teal-700",
    to: "business",
    businessFeature: "insurance",
  },
  {
    id: "savings",
    title: "Savings Bank Schemes",
    description: "POSB rules, account opening limits, interest payouts & tax benefits.",
    tag: "POSB",
    category: "counter",
    icon: TrendingUp,
    color: "from-orange-500 to-amber-600",
    to: "business",
    businessFeature: "savings",
  },
  {
    id: "ippb",
    title: "IPPB Services",
    description: "India Post Payments Bank doorstep banking, AePS, and digital services.",
    tag: "Banking",
    category: "counter",
    icon: Users,
    color: "from-indigo-500 to-blue-600",
    to: "business",
    businessFeature: "ippb",
  },
];

const FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "study", label: "Academy & Rules" },
  { id: "tools", label: "Tariffs & Tools" },
  { id: "counter", label: "Schemes & Counter" },
];

const PROMPTS = [
  "Explain the organisation of Department of Posts",
  "What are the permitted services of a Night Post Office?",
  "What is the difference between PLI and RPLI?",
  "Calculate Speed Post tariff for a 200g document",
];

class DashboardErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("DashboardHome error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section role="alert" className="rounded-2xl border border-destructive/40 bg-destructive/5 p-6 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-destructive" />
          <h2 className="mt-3 text-sm font-bold text-destructive">Dashboard could not be displayed</h2>
          <p className="mt-1 text-xs text-muted-foreground">Refresh the page or return to the main menu.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 inline-flex min-h-9 items-center rounded-xl bg-primary px-3 text-xs font-semibold text-primary-foreground"
          >
            Reload Dashboard
          </button>
        </section>
      );
    }
    return this.props.children;
  }
}

function DashboardCard({ item, onClick }: { item: Shortcut; onClick: () => void }) {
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

export default function DashboardHome({ onNavigate, onOpenBusinessFeature, onAskAI }: Props) {
  const [name, setName] = useState<string | null>(null);
  const [dateLine, setDateLine] = useState("");
  const [queryText, setQueryText] = useState("");
  const [filter, setFilter] = useState<"all" | Category>("all");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setName(getStoredName());
      setDateLine(new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";
  const GreetingIcon = hour < 12 ? Sunrise : hour < 17 ? Sun : Moon;

  const query = queryText.trim().toLowerCase();

  const filteredShortcuts = ALL_SHORTCUTS.filter((item) => {
    if (filter !== "all" && item.category !== filter) return false;
    if (!query) return true;
    return (
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tag.toLowerCase().includes(query)
    );
  });

  return (
    <DashboardErrorBoundary>
      <main className="w-full min-w-0 max-w-full">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-sky-50/70 via-white to-white dark:from-background dark:via-background dark:to-background" />
        <div className="mx-auto w-full max-w-5xl space-y-5 sm:space-y-6">
          
          {/* Header Greeting & Quick Actions */}
          <header className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border/70 bg-card/90 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl dak-gradient text-white shadow-md">
                <GreetingIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h1 className="break-words text-lg font-black tracking-tight">
                  {greeting}{name ? `, ${name.split(" ")[0]}` : ""}
                </h1>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {dateLine || "Today"} · India Post Knowledge & Operations Platform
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

          {/* Search and Navigation Filters */}
          <section aria-label="Find tools and services" className="space-y-2.5">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={queryText}
                onChange={(event) => setQueryText(event.target.value)}
                placeholder="Find a calculator, scheme, PIN code, or study topic..."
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
            <div role="group" aria-label="Filter shortcuts" className="flex gap-2 overflow-x-auto pb-1">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={filter === item.id}
                  className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                    filter === item.id
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          {/* Grid of All Services */}
          {filteredShortcuts.length > 0 ? (
            <section aria-labelledby="services-grid">
              <div className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredShortcuts.map((item) => (
                  <DashboardCard
                    key={item.id}
                    item={item}
                    onClick={() => {
                      if (item.businessFeature && onOpenBusinessFeature) {
                        onOpenBusinessFeature(item.businessFeature);
                      } else if (item.to) {
                        onNavigate(item.to);
                      }
                    }}
                  />
                ))}
              </div>
            </section>
          ) : (
            <section role="status" className="rounded-2xl border border-dashed border-border bg-card/70 p-6 text-center sm:p-8">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-muted text-muted-foreground">
                <SearchX className="h-5 w-5" />
              </span>
              <h2 className="mt-3 text-sm font-bold">No results found for “{queryText}”</h2>
              <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-muted-foreground">
                Try searching for another service, or ask DAK AI.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => { setQueryText(""); setFilter("all"); }}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold hover:bg-muted"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Show all services
                </button>
                <button
                  type="button"
                  onClick={() => onAskAI ? onAskAI(queryText) : onNavigate("assistant")}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-violet-600 px-3 text-xs font-semibold text-white hover:bg-violet-700"
                >
                  <Bot className="h-3.5 w-3.5" /> Ask DAK AI
                </button>
              </div>
            </section>
          )}

          {/* DAK AI Prompt Chips */}
          {(!query || filter === "all" || filter === "study") && (
            <section aria-labelledby="ai-prompts" className="rounded-2xl border border-violet-100 bg-violet-50/40 p-4 dark:border-violet-950 dark:bg-violet-950/20">
              <div className="mb-2.5 flex items-center gap-2">
                <Bot className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <h2 id="ai-prompts" className="text-xs font-bold text-violet-900 dark:text-violet-200">
                  Quick Postal Queries with DAK AI
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => onAskAI ? onAskAI(prompt) : onNavigate("assistant")}
                    className="min-h-8 max-w-full rounded-full border border-violet-200/80 bg-card px-3 py-1.5 text-left text-xs font-semibold text-foreground/85 transition-colors hover:bg-violet-100 hover:text-violet-900 dark:border-violet-900/60 dark:hover:bg-violet-950/50 dark:hover:text-violet-200"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Quick Footer Links */}
          <footer className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card/70 px-4 py-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> Verified rates for Q3 FY 2026–27
            </span>
            <button
              type="button"
              onClick={() => onNavigate("calculators")}
              className="font-bold text-primary hover:underline"
            >
              Open all calculators <ArrowRight className="inline h-3 w-3" />
            </button>
          </footer>
        </div>
      </main>
    </DashboardErrorBoundary>
  );
}
