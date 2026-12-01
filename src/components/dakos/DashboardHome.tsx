"use client";

import { Component, useEffect, useMemo, useState, type ErrorInfo, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle, ArrowRight, Bell, BookOpen, Bot, Calculator, Calendar,
  ChevronRight, ExternalLink, GraduationCap, HeartPulse, Mail,
  MapPin, Moon, RotateCcw, ScanBarcode, Search, SearchX, Send, Settings,
  ShieldCheck, Sparkles, Sun, Sunrise, Sunset, TrendingUp, Users, Zap,
} from "lucide-react";
import { getStoredName } from "@/lib/nameGuard";
import { type UserRole } from "@/data/dakOSData";

export type BusinessFeatureId = "advisory" | "savings" | "insurance" | "ippb";
export type SectionId =
  | "dashboard" | "academy" | "circulars" | "bookings" | "business"
  | "pincode" | "barcode" | "notifications" | "calculators"
  | "assistant" | "settings" | "calendar" | "developer";

type IconType = typeof GraduationCap;

export type FeatureItem = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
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

// All primary features matching the sidebar menu list
const SIDEBAR_FEATURES: FeatureItem[] = [
  {
    id: "academy",
    title: "Postal Academy",
    subtitle: "Syllabus, Paper I & II modules and exam prep",
    badge: "Study",
    icon: GraduationCap,
    color: "from-blue-600 to-indigo-700",
    to: "academy",
  },
  {
    id: "bookings",
    title: "Bookings & Rates",
    subtitle: "Speed Post, Parcel, Letter & eMO tariffs",
    badge: "Tariffs",
    icon: Send,
    color: "from-violet-600 to-purple-700",
    to: "bookings",
  },
  {
    id: "business",
    title: "Business & POSB",
    subtitle: "Savings bank, IPPB banking & counter services",
    badge: "Counter",
    icon: Users,
    color: "from-emerald-600 to-teal-700",
    to: "business",
  },
  {
    id: "pincode",
    title: "Find Post Office",
    subtitle: "Directory of 1.5 Lakh+ PINs & delivery offices",
    badge: "Directory",
    icon: MapPin,
    color: "from-rose-500 to-red-600",
    to: "pincode",
  },
  {
    id: "barcode",
    title: "Barcode Finder",
    subtitle: "Consignment tracking & article lookup",
    badge: "Tracking",
    icon: ScanBarcode,
    color: "from-sky-500 to-blue-600",
    to: "barcode",
  },
  {
    id: "calculators",
    title: "Calculators Hub",
    subtitle: "10+ POSB schemes, maturity & PLI quotes",
    badge: "Calculators",
    icon: Calculator,
    color: "from-teal-500 to-emerald-600",
    to: "calculators",
  },
  {
    id: "notifications",
    title: "Official Orders",
    subtitle: "Latest gazettes, recruitment orders & circulars",
    badge: "Gazettes",
    icon: Bell,
    color: "from-amber-500 to-orange-600",
    to: "notifications",
  },
  {
    id: "calendar",
    title: "Postal Calendar",
    subtitle: "Operational schedule & central postal holidays",
    badge: "Schedule",
    icon: Calendar,
    color: "from-indigo-500 to-violet-600",
    to: "calendar",
  },
];

// Quick direct shortcuts
const QUICK_SHORTCUTS = [
  { id: "ippb", label: "IPPB Banking", icon: HeartPulse, feature: "ippb" as BusinessFeatureId },
  { id: "insurance", label: "PLI / RPLI", icon: ShieldCheck, feature: "insurance" as BusinessFeatureId },
  { id: "savings", label: "Savings Schemes", icon: TrendingUp, feature: "savings" as BusinessFeatureId },
  { id: "circulars", label: "PO Guide Rules", icon: BookOpen, section: "circulars" as SectionId },
  { id: "settings", label: "Settings", icon: Settings, section: "settings" as SectionId },
];

function FeatureCard({
  item,
  onClick,
}: {
  item: FeatureItem;
  onClick: () => void;
}) {
  const Icon = item.icon;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-border/80 bg-card p-3 sm:p-4 text-left shadow-xs transition-all hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div>
        <div className="flex items-center justify-between gap-1.5">
          <span className={`grid h-8 w-8 sm:h-9 sm:w-9 shrink-0 place-items-center rounded-lg sm:rounded-xl bg-gradient-to-br text-white shadow-xs ${item.color}`}>
            <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
          </span>
          <span className="rounded-md bg-muted/80 px-1.5 py-0.5 text-[9px] font-bold text-muted-foreground">
            {item.badge}
          </span>
        </div>
        <h3 className="mt-2.5 text-xs sm:text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
          {item.title}
        </h3>
        <p className="mt-1 text-[10px] sm:text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {item.subtitle}
        </p>
      </div>
      <div className="mt-2.5 flex items-center justify-end text-[10px] font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
        <span>Open</span>
        <ChevronRight className="h-3 w-3 ml-0.5" />
      </div>
    </motion.button>
  );
}

class DashboardErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error("Dashboard error:", error, info); }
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
  const [aiQuestion, setAiQuestion] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setName(getStoredName());
      setDateLine(new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Time-to-time greetings
  const now = new Date();
  const hour = now.getHours();
  
  let greetingTitle = "Good day";
  let GreetingIcon = Sun;
  let greetingGradient = "from-amber-500 to-orange-600";

  if (hour >= 5 && hour < 12) {
    greetingTitle = "Good morning";
    GreetingIcon = Sunrise;
    greetingGradient = "from-amber-400 to-orange-500";
  } else if (hour >= 12 && hour < 17) {
    greetingTitle = "Good afternoon";
    GreetingIcon = Sun;
    greetingGradient = "from-sky-500 to-blue-600";
  } else if (hour >= 17 && hour < 22) {
    greetingTitle = "Good evening";
    GreetingIcon = Sunset;
    greetingGradient = "from-indigo-500 to-purple-600";
  } else {
    greetingTitle = "Good night";
    GreetingIcon = Moon;
    greetingGradient = "from-slate-700 to-slate-900";
  }

  const query = queryText.trim().toLowerCase();

  const filteredFeatures = useMemo(() => {
    if (!query) return SIDEBAR_FEATURES;
    return SIDEBAR_FEATURES.filter((item) => {
      const text = `${item.title} ${item.subtitle} ${item.badge}`.toLowerCase();
      return text.includes(query);
    });
  }, [query]);

  const handleFeatureClick = (item: FeatureItem) => {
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

  return (
    <DashboardErrorBoundary>
      <main className="w-full min-w-0 max-w-full pb-8">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-sky-50/70 via-white to-white dark:from-background dark:via-background dark:to-background" />
        
        <div className="mx-auto w-full max-w-5xl space-y-3 sm:space-y-4">
          
          {/* ── Compact Header & Greeting ── */}
          <header className="flex items-center justify-between gap-3 rounded-xl sm:rounded-2xl border border-border/80 bg-card/90 px-3 py-2.5 sm:px-4 sm:py-3 shadow-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className={`grid h-8 w-8 sm:h-9 sm:w-9 shrink-0 place-items-center rounded-lg sm:rounded-xl bg-gradient-to-br ${greetingGradient} text-white shadow-xs`}>
                <GreetingIcon className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-xs sm:text-sm font-black text-foreground">
                  {greetingTitle}{name ? `, ${name.split(" ")[0]}` : ""}!
                </h1>
                <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
                  {dateLine} · India Post Workspace
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate("notifications")}
                aria-label="Official Orders & Notifications"
                className="grid h-8 w-8 place-items-center rounded-lg border border-border/80 bg-background text-muted-foreground hover:text-foreground transition-colors"
                title="Official Orders"
              >
                <Bell className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("settings")}
                aria-label="Settings"
                className="grid h-8 w-8 place-items-center rounded-lg border border-border/80 bg-background text-muted-foreground hover:text-foreground transition-colors"
                title="Settings"
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* ── Compact Small-Size DAK AI Quick Bar (takes ~42px, never covers the page) ── */}
          <section aria-label="DAK AI Assistant" className="rounded-xl border border-violet-500/30 bg-violet-50/60 p-1.5 sm:p-2 dark:border-violet-900/50 dark:bg-violet-950/25">
            <form onSubmit={handleAskAISubmit} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate("assistant")}
                className="flex items-center gap-1.5 pl-1 shrink-0 text-violet-700 dark:text-violet-300 hover:opacity-80 transition-opacity"
                title="Open DAK AI"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-xs">
                  <Bot className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold hidden sm:inline">DAK AI</span>
              </button>

              <div className="relative flex-1">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder="Ask DAK AI any postal rule, tariff or scheme..."
                  className="h-8 w-full rounded-lg border border-violet-200/80 bg-background/95 px-3 text-xs placeholder:text-muted-foreground shadow-2xs focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500/20 dark:border-violet-800"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-violet-600 px-3 text-xs font-bold text-white shadow-xs hover:bg-violet-700 transition-colors"
              >
                <Sparkles className="h-3 w-3" />
                <span className="hidden sm:inline">Ask</span>
              </button>
            </form>
          </section>

          {/* ── Quick Services Bar ── */}
          <section aria-label="Quick shortcuts" className="flex items-center gap-1.5 overflow-x-auto pb-0.5 dak-scroll text-[11px]">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider shrink-0 mr-1">
              Quick:
            </span>
            {QUICK_SHORTCUTS.map((qs) => {
              const Icon = qs.icon;
              return (
                <button
                  key={qs.id}
                  type="button"
                  onClick={() => {
                    if (qs.feature && onOpenBusinessFeature) {
                      onOpenBusinessFeature(qs.feature);
                    } else if (qs.section) {
                      onNavigate(qs.section);
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-card px-2.5 py-1 font-semibold text-foreground hover:border-primary/40 hover:bg-primary/5 transition-colors shrink-0 shadow-2xs"
                >
                  <Icon className="h-3 w-3 text-primary" />
                  <span>{qs.label}</span>
                </button>
              );
            })}
          </section>

          {/* ── Main Sidebar Features Grid ── */}
          <section aria-label="Postal Workspace Navigation" className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Sidebar Features &amp; Services ({filteredFeatures.length})
              </h2>
              {queryText && (
                <button
                  type="button"
                  onClick={() => setQueryText("")}
                  className="text-[10px] text-primary hover:underline font-semibold"
                >
                  Clear search
                </button>
              )}
            </div>

            {filteredFeatures.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
                {filteredFeatures.map((item) => (
                  <FeatureCard
                    key={item.id}
                    item={item}
                    onClick={() => handleFeatureClick(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border bg-card/60 p-6 text-center">
                <SearchX className="mx-auto h-7 w-7 text-muted-foreground" />
                <h3 className="mt-2 text-xs font-bold">No features match &ldquo;{queryText}&rdquo;</h3>
                <button
                  type="button"
                  onClick={() => setQueryText("")}
                  className="mt-2 text-xs font-bold text-primary hover:underline"
                >
                  Show all features
                </button>
              </div>
            )}
          </section>

        </div>
      </main>
    </DashboardErrorBoundary>
  );
}
