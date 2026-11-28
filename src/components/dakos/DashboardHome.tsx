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
import { roleProfiles, type UserRole } from "@/data/dakOSData";

export type BusinessFeatureId = "advisory" | "savings" | "insurance" | "ippb";
export type SectionId =
  | "dashboard" | "academy" | "circulars" | "bookings" | "business"
  | "pincode" | "barcode" | "notifications" | "calculators"
  | "assistant" | "settings" | "calendar" | "developer";

type Category = "study" | "tools" | "counter";
type IconType = typeof GraduationCap;
type Shortcut = {
  title: string;
  description: string;
  tag: string;
  category: Category;
  icon: IconType;
  color: string;
  to: SectionId;
};

type Props = {
  role: UserRole;
  onNavigate: (section: SectionId) => void;
  onOpenBusinessFeature?: (feature: BusinessFeatureId) => void;
  onAskAI?: (question: string) => void;
};

const ROLE_HOME: Record<UserRole, { description: string; cards: Shortcut[]; prompts: string[] }> = {
  ASPIRANT: {
    description: "Your syllabus, official rules and exam tools, organized for postal departmental exams.",
    cards: [
      { title: "Postal Academy", description: "Paper-wise lessons mapped to the prescribed guides and manuals.", tag: "Study", category: "study", icon: GraduationCap, color: "from-blue-600 to-indigo-700", to: "academy" },
      { title: "Rules & Circulars", description: "Department orders, acts and statutory references.", tag: "Official sources", category: "study", icon: BookOpen, color: "from-amber-500 to-orange-600", to: "circulars" },
      { title: "Postal Maths & Calculators", description: "Tariff tools and arithmetic references for exam practice.", tag: "Exam tools", category: "tools", icon: Calculator, color: "from-teal-500 to-emerald-600", to: "calculators" },
      { title: "Official Notifications", description: "Department notices, exam schedules and circular updates.", tag: "Updates", category: "study", icon: Bell, color: "from-rose-500 to-red-600", to: "notifications" },
    ],
    prompts: [
      "Explain the organization of the Department of Posts",
      "What are the permitted services of a Night Post Office?",
      "Give me practice questions on PO Guide Part I Clauses 1 to 4",
    ],
  },
  EMPLOYEE: {
    description: "Quick access to operating rules, counter references and office lookups.",
    cards: [
      { title: "Rules & Circulars", description: "PO Guide, manuals and the current orders feed.", tag: "References", category: "study", icon: BookOpen, color: "from-orange-500 to-amber-600", to: "circulars" },
      { title: "Counter Calculators", description: "Scheme, tariff and insurance calculation tools.", tag: "Counter tools", category: "tools", icon: Calculator, color: "from-sky-500 to-blue-600", to: "calculators" },
      { title: "Find a Post Office", description: "Look up a PIN code, office and delivery details.", tag: "Directory", category: "tools", icon: MapPin, color: "from-violet-500 to-purple-600", to: "pincode" },
    ],
    prompts: [
      "What is the rule for registered article compensation?",
      "What are the BNPL bulk-customer conditions?",
      "Explain the steps for booking a value-payable article",
    ],
  },
  CUSTOMER: {
    description: "Find a service, check a rate or track an article without hunting through menus.",
    cards: [
      { title: "Track an Article", description: "Enter a barcode and continue to official tracking.", tag: "Tracking", category: "tools", icon: ScanBarcode, color: "from-sky-500 to-blue-600", to: "barcode" },
      { title: "Postage & Booking Rates", description: "Check the cost of sending letters, parcels and Speed Post.", tag: "Rates", category: "tools", icon: Send, color: "from-violet-500 to-purple-600", to: "bookings" },
      { title: "Find a Post Office", description: "Look up PIN codes, delivery offices and location details.", tag: "Directory", category: "tools", icon: MapPin, color: "from-amber-500 to-orange-600", to: "pincode" },
    ],
    prompts: [
      "How do I track my Speed Post article?",
      "What documents do I need to open a PPF account?",
      "Which small-savings scheme should I compare?",
    ],
  },
  ADMIN: {
    description: "Department notices, rule references and workspace administration.",
    cards: [
      { title: "Official Orders", description: "Department directives and policy notices.", tag: "Updates", category: "study", icon: Bell, color: "from-red-500 to-rose-600", to: "notifications" },
      { title: "Rules & Acts Library", description: "Searchable guides, manuals and statutory references.", tag: "References", category: "study", icon: BookOpen, color: "from-orange-500 to-amber-600", to: "circulars" },
      { title: "System Settings", description: "Workspace preferences and administration tools.", tag: "Workspace", category: "tools", icon: Wrench, color: "from-violet-500 to-purple-600", to: "settings" },
      { title: "Developer Console", description: "System diagnostics, Door Book ledger and API tools.", tag: "Admin", category: "tools", icon: ShieldCheck, color: "from-slate-700 to-slate-900", to: "developer" },
      { title: "Postal Calendar", description: "Operational dates and postal holidays.", tag: "Calendar", category: "tools", icon: Calendar, color: "from-emerald-500 to-teal-600", to: "calendar" },
    ],
    prompts: [
      "Which rule governs premature closure of SCSS?",
      "What is the escalation path for a postal grievance?",
      "Summarise the Post Office Act 2023 in plain language",
    ],
  },
};

const BUSINESS_FEATURES: Array<Shortcut & { id: BusinessFeatureId }> = [
  { id: "insurance", title: "PLI / RPLI Insurance", description: "Policy information, premium estimates and claims.", tag: "Insurance", category: "counter", icon: ShieldCheck, color: "from-red-600 to-rose-700", to: "business" },
  { id: "savings", title: "Savings & Claims", description: "POSB schemes, current rates and claim procedures.", tag: "Savings", category: "counter", icon: TrendingUp, color: "from-teal-500 to-cyan-600", to: "business" },
  { id: "advisory", title: "Customer Advisor", description: "Compare savings options using age and investment amount.", tag: "Advisory", category: "counter", icon: Sparkles, color: "from-emerald-500 to-teal-600", to: "business" },
  { id: "ippb", title: "IPPB Guide", description: "Doorstep banking services and reference information.", tag: "IPPB", category: "counter", icon: HeartPulse, color: "from-rose-500 to-emerald-600", to: "business" },
];

const FILTERS: Array<{ id: "all" | Category; label: string }> = [
  { id: "all", label: "All" },
  { id: "study", label: "Study & rules" },
  { id: "tools", label: "Tools & lookup" },
  { id: "counter", label: "Counter services" },
];

function matches(item: Shortcut, query: string, category: "all" | Category) {
  const categoryMatch = category === "all" || item.category === category;
  const text = `${item.title} ${item.description} ${item.tag}`.toLowerCase();
  return categoryMatch && (!query || text.includes(query));
}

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

function NoticeCard({
  title,
  description,
  color,
  icon: Icon,
  href,
  onClick,
}: {
  title: string;
  description: string;
  color: string;
  icon: IconType;
  href?: string;
  onClick?: () => void;
}) {
  const Body = (
    <>
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-sm ${color}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-bold leading-5 text-foreground">{title}</span>
        <span className="mt-1 block text-xs leading-5 text-muted-foreground">{description}</span>
      </span>
      {href ? <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" /> : <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />}
    </>
  );
  const classes = "group flex min-w-0 w-full items-start gap-3 rounded-2xl border border-border/80 bg-card p-3.5 text-left shadow-sm transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-4";
  return href ? (
    <motion.a href={href} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.985 }} className={classes}>{Body}</motion.a>
  ) : (
    <motion.button type="button" onClick={onClick} whileTap={{ scale: 0.985 }} className={classes}>{Body}</motion.button>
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
  const profile = roleProfiles.find((item) => item.id === role);
  const home = ROLE_HOME[role] ?? ROLE_HOME.ASPIRANT;
  const query = queryText.trim().toLowerCase();

  const roleCards = home.cards.filter((item) => matches(item, query, filter));
  const showCounterSection = role !== "ASPIRANT";
  const businessCards = showCounterSection
    ? BUSINESS_FEATURES.filter((item) => matches(item, query, filter))
    : [];
  const noResults = roleCards.length === 0 && businessCards.length === 0;
  const noFilterResults = !query && filter !== "all" && noResults;
  const noSearchResults = Boolean(query) && noResults;

  return (
    <DashboardErrorBoundary>
      <main className="w-full min-w-0 max-w-full">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-sky-50/70 via-white to-white dark:from-background dark:via-background dark:to-background" />
        <div className="mx-auto w-full max-w-5xl space-y-5 sm:space-y-6">
          {/* Greeting and the two most-used global actions */}
          <header className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border/70 bg-card/90 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 flex items-center justify-center">
                <img
                  src="/logo.png"
                  alt="DAK 360 Seal Logo"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-xl object-contain drop-shadow-md ring-1 ring-border/50"
                />
              </div>
              <div className="min-w-0">
                <h1 className="break-words text-lg font-black tracking-tight">{greeting}{name ? `, ${name.split(" ")[0]}` : profile ? `, ${profile.label}` : ""}</h1>
                <p className="mt-0.5 text-xs text-muted-foreground">{dateLine || "Your India Post workspace"} · {profile?.tagline ?? "Postal workspace"}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" onClick={() => onNavigate("assistant")} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3.5 text-xs font-bold text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-300">
                <Bot className="h-4 w-4" /> Ask DAK AI
              </button>
              <button type="button" onClick={() => onNavigate("settings")} aria-label="Settings" className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-background text-muted-foreground hover:text-foreground"><Settings className="h-4 w-4" /></button>
            </div>
          </header>

          {/* Search and navigation filters stay usable at phone width */}
          <section aria-label="Find dashboard tools" className="space-y-2.5">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input type="search" value={queryText} onChange={(event) => setQueryText(event.target.value)} placeholder="Find a study topic, service or tool" className="min-h-11 w-full rounded-xl border border-border bg-card pl-10 pr-10 text-sm shadow-sm outline-none placeholder:text-muted-foreground/75 focus:border-primary focus:ring-2 focus:ring-primary/20" />
              {queryText && <button type="button" onClick={() => setQueryText("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground hover:text-foreground">Clear</button>}
            </label>
            <div role="group" aria-label="Filter dashboard shortcuts" className="flex gap-2 overflow-x-auto pb-1">
              {FILTERS.map((item) => (
                <button key={item.id} type="button" onClick={() => setFilter(item.id)} aria-pressed={filter === item.id} className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors ${filter === item.id ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground hover:text-foreground"}`}>
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          {/* Role-specific navigation: one card per destination, same behavior everywhere */}
          {roleCards.length > 0 && (
            <section aria-labelledby="workspace-shortcuts">
              <div className="mb-3">
                <h2 id="workspace-shortcuts" className="text-sm font-bold">Your {profile?.label ?? "Postal"} workspace</h2>
                <p className="mt-1 text-xs text-muted-foreground">{home.description}</p>
              </div>
              <div className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {roleCards.map((item) => <DashboardCard key={item.title} item={item} onClick={() => onNavigate(item.to)} />)}
              </div>
            </section>
          )}

          {/* Official announcements; concise and consistent with the other cards */}
          {(!query || /department|ims|insurance|postgpt|order|notice/i.test(query)) && (filter === "all" || filter === "study") && (
            <section aria-labelledby="department-updates">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <h2 id="department-updates" className="flex flex-wrap items-center gap-1.5 text-sm font-bold"><Zap className="h-4 w-4 text-amber-600" /> Department updates <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-bold text-muted-foreground">Nov 2026</span></h2>
                  <p className="mt-1 text-xs text-muted-foreground">Open an official update or visit the Department portal.</p>
                </div>
                <button type="button" onClick={() => onNavigate("notifications")} className="shrink-0 text-xs font-bold text-primary hover:underline">All notices</button>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <NoticeCard title="Insurance Management Solution" description="Read the PLI/RPLI rollout notice and related orders in Circular Intelligence." color="from-red-600 to-rose-700" icon={ShieldCheck} onClick={() => onNavigate("circulars")} />
                <NoticeCard title="PostGPT — Department AI" description="Open the official employee portal for answers about rules, SOPs and manuals." color="from-emerald-600 to-teal-700" icon={Sparkles} href="https://app.indiapost.gov.in/postgpt/home" />
              </div>
            </section>
          )}

          {/* Counter desks are hidden for aspirants so study tasks stay primary */}
          {businessCards.length > 0 && (
            <section aria-labelledby="counter-services">
              <div className="mb-3 flex items-end justify-between gap-3">
                <div>
                  <h2 id="counter-services" className="flex items-center gap-2 text-sm font-bold"><Users className="h-4 w-4 text-emerald-600" /> Counter services</h2>
                  <p className="mt-1 text-xs text-muted-foreground">Insurance, savings and customer guidance desks.</p>
                </div>
                <button type="button" onClick={() => onNavigate("business")} className="shrink-0 text-xs font-bold text-primary hover:underline">All services <ArrowRight className="inline h-3 w-3" /></button>
              </div>
              <div className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {businessCards.map((item) => (
                  <DashboardCard key={item.id} item={item} onClick={() => onOpenBusinessFeature ? onOpenBusinessFeature(item.id) : onNavigate("business")} />
                ))}
              </div>
            </section>
          )}

          {/* Useful empty and no-match states */}
          {(noSearchResults || noFilterResults) && (
            <section role="status" className="rounded-2xl border border-dashed border-border bg-card/70 p-6 text-center sm:p-8">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-muted text-muted-foreground"><SearchX className="h-5 w-5" /></span>
              <h2 className="mt-3 text-sm font-bold">{noSearchResults ? `No matches for “${queryText.trim()}”` : `No ${FILTERS.find((item) => item.id === filter)?.label.toLowerCase()} shortcuts for this role`}</h2>
              <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-muted-foreground">{noSearchResults ? "Try another phrase, clear the search, or ask DAK AI." : "Choose another category or view all shortcuts. Your other tools remain available in the main navigation."}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button type="button" onClick={() => { setQueryText(""); setFilter("all"); }} className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold hover:bg-muted"><RotateCcw className="h-3.5 w-3.5" /> Show all shortcuts</button>
                {noSearchResults && <button type="button" onClick={() => onAskAI ? onAskAI(queryText.trim()) : onNavigate("assistant")} className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-violet-600 px-3 text-xs font-semibold text-white hover:bg-violet-700"><Bot className="h-3.5 w-3.5" /> Ask DAK AI</button>}
              </div>
            </section>
          )}

          {/* AI prompt chips provide examples, rather than a second navigation grid */}
          {(!query || filter === "all" || filter === "study") && (
            <section aria-labelledby="dak-ai-shortcuts">
              <div className="mb-3">
                <h2 id="dak-ai-shortcuts" className="flex items-center gap-1.5 text-sm font-bold"><Bot className="h-4 w-4 text-violet-600" /> Ask DAK AI</h2>
                <p className="mt-1 text-xs text-muted-foreground">Choose a suggested question or open a blank chat.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {home.prompts.map((prompt) => (
                  <button key={prompt} type="button" onClick={() => onAskAI ? onAskAI(prompt) : onNavigate("assistant")} className="min-h-9 max-w-full rounded-full border border-violet-200/80 bg-card px-3.5 py-2 text-left text-xs font-semibold leading-5 text-foreground/85 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:border-violet-900/60 dark:hover:bg-violet-950/30 dark:hover:text-violet-200">{prompt}</button>
                ))}
              </div>
            </section>
          )}

          <footer className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card/70 px-3.5 py-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Search className="h-3.5 w-3.5 text-primary" /> Search chapters, tools and services from the top bar.</span>
            <button type="button" onClick={() => onNavigate("calculators")} className="font-bold text-primary hover:underline">Open postal calculators <ArrowRight className="inline h-3 w-3" /></button>
          </footer>
        </div>
      </main>
    </DashboardErrorBoundary>
  );
}
