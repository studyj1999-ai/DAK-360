/* 🔒 DESIGN LOCK (4 Nov 2026, owner instruction): this UI is FROZEN — additions only, never restyle/reorder/rewrite existing elements. Landing page included. Read agent-ctx/DESIGN-LOCK.md before touching anything. */
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getStoredName } from "@/lib/nameGuard";
import {
  ArrowRight,
  Bell,
  Bot,
  BookOpen,
  Calculator,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Mail,
  ScanBarcode,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { roleProfiles, type UserRole } from "@/data/dakOSData";

export type BusinessFeatureId =
  | "advisory"
  | "savings"
  | "insurance"
  | "ippb";

type SectionId =
  | "dashboard"
  | "academy"
  | "circulars"
  | "bookings"
  | "business"
  | "pincode"
  | "barcode"
  | "notifications"
  | "calculators"
  | "assistant"
  | "settings"
  | "calendar"
  | "developer";

interface Props {
  role: UserRole;
  onNavigate: (section: SectionId) => void;
  onOpenBusinessFeature?: (feature: BusinessFeatureId) => void;
  /** Ask DAK AI a question straight from the home screen — opens the chat with the question already asked. */
  onAskAI?: (question: string) => void;
}

/* The four Business counter tools — full-width rows in a single list
 * right on the home screen, one tap from the front door, no sidebar
 * hunting. Bookings is its own top-level section in the sidebar; claims
 * and current rates live inside Savings & Claims; PLI/RPLI claims inside
 * Insurance; health content inside IPPB. */
const BUSINESS_FEATURES: Array<{
  id: BusinessFeatureId;
  label: string;
  desc: string;
  icon: typeof Sparkles;
  gradient: string;
  tint: string;
}> = [
  {
    id: "insurance",
    label: "PLI / RPLI Insurance",
    desc: "DOB check, premiums & claims",
    icon: ShieldCheck,
    gradient: "from-red-600 to-red-800",
    tint: "border-red-200/70 dark:border-red-400/20",
  },
  {
    id: "savings",
    label: "Savings & Claims",
    desc: "All schemes + IPPB & PMC — today's rates, claim steps",
    icon: TrendingUp,
    gradient: "from-teal-500 to-cyan-500",
    tint: "border-teal-200/70 dark:border-teal-400/20",
  },
  {
    id: "advisory",
    label: "Customer Advisor",
    desc: "DOB + amount → best schemes",
    icon: Sparkles,
    gradient: "from-emerald-500 to-teal-500",
    tint: "border-emerald-200/70 dark:border-emerald-400/20",
  },
  {
    id: "ippb",
    label: "IPPB Guide",
    desc: "Complete banking module",
    icon: HeartPulse,
    gradient: "from-rose-500 to-emerald-500",
    tint: "border-emerald-200/70 dark:border-emerald-400/20",
  },
];

/* ── Role edge ── what each workspace role actually gets on the home
 * screen. The four roles are a lens, not a lock — every tool stays open —
 * but the home page leads with the three advantages that matter most for
 * the selected role, plus DAK AI prompt chips tuned to the same role. */
const ROLE_HOME: Record<UserRole, {
  edgeDesc: string;
  cards: Array<{ icon: typeof GraduationCap; title: string; desc: string; to: SectionId; gradient: string }>;
  aiPrompts: string[];
}> = {
  ASPIRANT: {
    edgeDesc: "Exam preparation — Paper I & II syllabus, multi-circle solved PYQs, and statutory rules vault.",
    cards: [
      {
        icon: GraduationCap,
        title: "Postal Academy (Syllabus)",
        desc: "PO Guide Part I, Postal Manuals Vol V, VI & VII with visual diagrams",
        to: "academy",
        gradient: "from-blue-600 to-indigo-700",
      },
      {
        icon: BookOpen,
        title: "Rules & Circulars Feed",
        desc: "Official Directorate orders, acts, and statutory clause citations",
        to: "circulars",
        gradient: "from-amber-500 to-orange-600",
      },
      {
        icon: Calculator,
        title: "Postal Maths & Calculators",
        desc: "Tariff calculators and syllabus arithmetic reference",
        to: "calculators",
        gradient: "from-teal-500 to-emerald-600",
      },
      {
        icon: Bell,
        title: "Official Notifications",
        desc: "Live Directorate orders, exam schedules & OM releases",
        to: "notifications",
        gradient: "from-rose-500 to-red-600",
      },
    ],
    aiPrompts: [
      "Explain the 23 postal circles with their headquarters and exceptions",
      "What are the working hours and permitted business of Night Post Offices?",
      "What is the staff deputation ratio from Dept of Posts in Army Postal Service?",
      "Give me 5 high-yield PYQs on PO Guide Part I Clauses 1 to 4",
    ],
  },
  EMPLOYEE: {
    edgeDesc: "Daily operations — rules, the counter calculators and the business desks, one tap each.",
    cards: [
      { icon: BookOpen, title: "Rules & circulars", desc: "PO Guide, manuals and the live orders feed", to: "circulars", gradient: "from-orange-500 to-amber-500" },
      { icon: Calculator, title: "Counter calculators", desc: "Scheme calculators plus PLI/RPLI quotes", to: "calculators", gradient: "from-sky-500 to-blue-600" },
      { icon: Users, title: "Business desks", desc: "Advisory, savings, insurance and IPPB in one place", to: "business", gradient: "from-emerald-500 to-teal-500" },
    ],
    aiPrompts: [
      "What is the rule number for registered post compensation?",
      "What are the BNPL bulk-customer conditions?",
      "Steps for booking a value-payable article at the counter",
    ],
  },
  CUSTOMER: {
    edgeDesc: "Postal services — track, send, compare and claim, in plain language.",
    cards: [
      { icon: ScanBarcode, title: "Track an article", desc: "Scan or type — decode, then track officially", to: "barcode", gradient: "from-sky-500 to-blue-600" },
      { icon: Send, title: "Postage & booking rates", desc: "What it costs to send — today's tariff", to: "bookings", gradient: "from-violet-500 to-purple-600" },
      { icon: TrendingUp, title: "Compare savings schemes", desc: "Every scheme at today's declared rates", to: "business", gradient: "from-teal-500 to-cyan-500" },
    ],
    aiPrompts: [
      "How do I track my Speed Post article?",
      "What documents do I need to open a PPF account?",
      "Which small-savings scheme pays the highest rate today?",
    ],
  },
  ADMIN: {
    edgeDesc: "Office administration — the official feed, the rulebook and the console behind admin login.",
    cards: [
      { icon: Bell, title: "Official orders feed", desc: "Live directorate orders and notices", to: "notifications", gradient: "from-red-500 to-rose-600" },
      { icon: BookOpen, title: "Rules & acts library", desc: "Searchable guides, manuals and acts", to: "circulars", gradient: "from-orange-500 to-amber-500" },
      { icon: Wrench, title: "Diagnostics & console", desc: "System health behind the admin login", to: "settings", gradient: "from-violet-500 to-purple-600" },
    ],
    aiPrompts: [
      "Which rule governs premature closure of SCSS?",
      "What is the escalation path for a grievance?",
      "Summarise the Post Office Act 2023 in plain words",
    ],
  },
};

const cardAnim = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.05 + i * 0.045, duration: 0.3, ease: "easeOut" as const },
});

export default function DashboardHome({ role, onNavigate, onOpenBusinessFeature, onAskAI }: Props) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";
  /* The name from the Door Book — read after mount so SSR and the first
   * paint agree; it greets the person, falling back to the role label. */
  const [visitorName, setVisitorName] = useState<string | null>(null);
  useEffect(() => {
    queueMicrotask(() => setVisitorName(getStoredName()));
  }, []);
  const profile = roleProfiles.find((item) => item.id === role);
  const home = ROLE_HOME[role] ?? ROLE_HOME.ASPIRANT;
  const dateLine = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <main className="min-w-0 max-w-full">
      {/* soft light backdrop — earlier colours with a slight bluish tint */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-sky-50/90 dark:from-background via-white dark:via-background to-white dark:to-background" />
      <div className="pointer-events-none fixed -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-sky-100/70 dark:bg-slate-800/25 blur-3xl" />
      <div className="pointer-events-none fixed -right-32 top-40 -z-10 h-80 w-80 rounded-full bg-emerald-50/80 dark:bg-slate-800/20 blur-3xl" />

      <div className="mx-auto w-full max-w-5xl space-y-6">
        {/* ── greeting header ── */}
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-11 w-11 flex-none place-items-center rounded-xl dak-gradient text-white shadow-md dak-glow">
              <Mail className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-black tracking-tight">
                {greeting}
                {visitorName ? `, ${visitorName.split(" ")[0]}` : profile ? `, ${profile.label}` : ""}
              </h1>
              <p className="text-xs text-muted-foreground">{dateLine} · What would you like to do?</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate("assistant")}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-[11px] font-bold text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-300"
            >
              <Bot className="h-3.5 w-3.5" /> Ask DAK AI
            </button>
            <button
              onClick={() => onNavigate("settings")}
              className="grid h-8 w-8 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Settings"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </motion.header>

        {/* ── New from the Department — November 2026's official launches.
            Pure addition to the frozen layout: two sourced cards, IMS opens
            the Circular Intelligence entry that carries the full OM text,
            PostGPT opens the Department's own portal. ── */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.02, duration: 0.28 }}
            className="mb-2.5"
          >
            <h2 className="flex flex-wrap items-center gap-1.5 text-sm font-bold">
              <Zap className="h-4 w-4 text-red-600 dark:text-red-400" />
              New from the Department
              <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-red-600 dark:text-red-400">
                November 2026
              </span>
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Official India Post launches — read the full text inside Circular Intelligence.
            </p>
          </motion.div>
          <div className="grid gap-2 sm:grid-cols-2">
            <motion.button
              {...cardAnim(0)}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate("circulars")}
              className="group flex w-full min-w-0 items-start gap-3 rounded-xl border border-red-200/70 bg-card p-3 text-left shadow-sm transition-shadow hover:shadow-lg dark:border-red-400/20"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-red-600 to-rose-700 text-white shadow-md">
                <ShieldCheck className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">IMS — Pan-India from 25 Nov 2026</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                  All PLI/RPLI processing moves to the Insurance Management Solution. Agent &amp; Customer Portals, STP proposals — full OM 25-09/2026-LI inside.
                </span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 flex-none text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
            </motion.button>
            <motion.a
              {...cardAnim(1)}
              whileTap={{ scale: 0.98 }}
              href="https://app.indiapost.gov.in/postgpt/home"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full min-w-0 items-start gap-3 rounded-xl border border-emerald-200/70 bg-card p-3 text-left shadow-sm transition-shadow hover:shadow-lg dark:border-emerald-400/20"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md">
                <Sparkles className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">PostGPT — the Department&apos;s AI assistant</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                  Answers on rules, SOPs and manuals with document references — for India Post employees. Opens the official portal.
                </span>
              </span>
              <ExternalLink className="mt-1 h-4 w-4 flex-none text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
            </motion.a>
          </div>
        </section>

        {/* ── BUSINESS: serve customers — the six counter tools, front and centre ── */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04, duration: 0.28 }}
            className="mb-2.5 flex items-end justify-between gap-3"
          >
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold">
                <Users className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Serve customers
                <span className="text-[11px] font-semibold text-muted-foreground">— Business workspace</span>
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Every counter tool opens directly — one tap each.
              </p>
            </div>
            <button
              onClick={() => onNavigate("business")}
              className="hidden shrink-0 items-center gap-1 text-[11px] font-bold text-primary hover:underline sm:inline-flex"
            >
              All business tools <ArrowRight className="h-3 w-3" />
            </button>
          </motion.div>

          {/* Tool list — full-width rows in a single column, each named
              and explained on its own line. */}
          <div className="dak-stagger space-y-2">
            {BUSINESS_FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.button
                  key={f.id}
                  {...cardAnim(i)}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    onOpenBusinessFeature
                      ? onOpenBusinessFeature(f.id)
                      : onNavigate("business")
                  }
                  className={`group flex w-full min-w-0 items-center gap-3 rounded-xl border bg-card p-3 text-left shadow-sm transition-shadow hover:shadow-lg ${f.tint}`}
                >
                  <span
                    className={`grid h-9 w-9 flex-none place-items-center rounded-lg bg-gradient-to-br text-white shadow-md ${f.gradient}`}
                  >
                    <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{f.label}</span>
                    <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{f.desc}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 flex-none text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* ── your role's edge — the advantages that come with the selected workspace role.
            Rendered only when the role has cards that open their exact promised
            destination; a role with no honest shortcuts shows no section at all. ── */}
        {home.cards.length > 0 && (
        <section>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.28 }}
            className="mb-2.5"
          >
            <h2 className="flex flex-wrap items-center gap-1.5 text-sm font-bold">
              Your {profile ? profile.label : "Aspirant"} edge
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-primary">
                {profile ? profile.tagline : "Exam Preparation"}
              </span>
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">{home.edgeDesc}</p>
          </motion.div>
          {/* Advantage cards — a two-up grid on wider screens, one per line on phones */}
          <div className="grid gap-2 sm:grid-cols-2">
            {home.cards.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.button
                  key={`${c.title}-${i}`}
                  {...cardAnim(i + 4)}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate(c.to)}
                  className="group flex w-full min-w-0 items-start gap-3 rounded-xl border border-border bg-card p-3 text-left shadow-sm transition-shadow hover:shadow-lg"
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-white shadow-sm ${c.gradient}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{c.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">{c.desc}</span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 flex-none text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                </motion.button>
              );
            })}
          </div>
        </section>
        )}

        {/* ── DAK AI — the feature, not just a link. Role-tuned prompt chips open the chat with the question already asked ── */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.28 }}
            className="mb-2.5"
          >
            <h2 className="text-sm font-bold">DAK AI — your postal brain</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Answers tuned to {profile ? profile.label.toLowerCase() : "aspirant"} work. Tap a question — the chat opens with it already asked.
            </p>
          </motion.div>
          <div className="dak-stagger space-y-2">
            <motion.button
              {...cardAnim(8)}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate("assistant")}
              className="group flex w-full min-w-0 items-center gap-3 rounded-xl border border-violet-200/70 bg-gradient-to-br from-violet-50 to-white p-3 text-left shadow-sm transition-shadow hover:shadow-lg dark:border-violet-400/20 dark:from-slate-800/40 dark:to-card"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-md dak-glow">
                <Bot className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">Open the command chat</span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">Clear answers · assumptions visible · source route when needed</span>
              </span>
              <ArrowRight className="h-4 w-4 flex-none text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
            </motion.button>
            <div className="flex flex-wrap gap-1.5">
              {home.aiPrompts.map((prompt, i) => (
                <motion.button
                  key={prompt}
                  {...cardAnim(9 + i)}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => (onAskAI ? onAskAI(prompt) : onNavigate("assistant"))}
                  className="rounded-full border border-violet-200/70 bg-card px-3 py-1.5 text-left text-[11px] font-semibold text-foreground/85 transition-colors hover:border-violet-400/60 hover:bg-violet-50 hover:text-violet-800 dark:border-violet-900/60 dark:hover:bg-violet-950/30 dark:hover:text-violet-200"
                >
                  “{prompt}”
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ── quick help strip ── */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.3 }}
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card/70 px-3.5 py-2.5 text-[11px] text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <Search className="h-3.5 w-3.5 text-primary" />
            Press <kbd className="rounded border border-border bg-muted px-1 font-mono text-[9px]">Ctrl K</kbd> to search everything
          </span>
          <button
            onClick={() => onNavigate("calculators")}
            className="font-bold text-primary hover:underline"
          >
            Open postal calculators <ArrowRight className="inline h-3 w-3" />
          </button>
        </motion.footer>
      </div>
    </main>
  );
}
