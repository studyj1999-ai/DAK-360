"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Bell,
  Calculator,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  ScanBarcode,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
  Send,
  Sparkles,
  CalendarDays,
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
  | "bookings"
  | "business"
  | "pincode"
  | "barcode"
  | "notifications"
  | "calculators"
  | "assistant"
  | "settings"
  | "calendar";

interface Props {
  role: UserRole;
  onNavigate: (section: SectionId) => void;
  onOpenBusinessFeature?: (feature: BusinessFeatureId) => void;
}

/* The four Business counter tools — full-width rows in a single list
 * right on the home screen, one tap from the front door, no sidebar
 * hunting. Bookings is its own top-level section now (see WORKSPACES);
 * claims and current rates live inside Savings & Claims; PLI/RPLI
 * claims inside Insurance; health content inside IPPB. */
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
    gradient: "from-rose-500 to-orange-500",
    tint: "border-rose-200/70",
  },
  {
    id: "savings",
    label: "Savings & Claims",
    desc: "9 schemes, rates, claim steps",
    icon: TrendingUp,
    gradient: "from-teal-500 to-cyan-500",
    tint: "border-teal-200/70",
  },
  {
    id: "advisory",
    label: "Customer Advisor",
    desc: "DOB + amount → best schemes",
    icon: Sparkles,
    gradient: "from-emerald-500 to-teal-500",
    tint: "border-emerald-200/70",
  },
  {
    id: "ippb",
    label: "IPPB Health Cover",
    desc: "Health plans at the counter",
    icon: HeartPulse,
    gradient: "from-rose-500 to-emerald-500",
    tint: "border-emerald-200/70",
  },
];

const WORKSPACES: Array<{
  id: SectionId;
  label: string;
  desc: string;
  icon: typeof GraduationCap;
  gradient: string;
}> = [
  {
    id: "academy",
    label: "Academy",
    desc: "Exam prep & postal study",
    icon: GraduationCap,
    gradient: "from-orange-400 to-amber-500",
  },
  {
    id: "bookings",
    label: "Bookings",
    desc: "Post a letter or parcel — rates & rules",
    icon: Send,
    gradient: "from-sky-500 to-indigo-500",
  },
  {
    id: "pincode",
    label: "Find Post Office",
    desc: "Any post office — by PIN or name",
    icon: MapPin,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    id: "barcode",
    label: "Barcode Finder",
    desc: "Scan or type an article no.",
    icon: ScanBarcode,
    gradient: "from-sky-500 to-blue-600",
  },
  {
    id: "notifications",
    label: "Notifications",
    desc: "Official India Post notices",
    icon: Bell,
    gradient: "from-red-500 to-rose-600",
  },
  {
    id: "calculators",
    label: "Calculators",
    desc: "11 postal calculators",
    icon: Calculator,
    gradient: "from-sky-500 to-blue-600",
  },
  {
    id: "assistant",
    label: "DAK AI",
    desc: "Ask anything postal",
    icon: Bot,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "calendar",
    label: "Calendar",
    desc: "2026 holidays & key dates",
    icon: CalendarDays,
    gradient: "from-rose-400 to-pink-600",
  },
];

const cardAnim = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.05 + i * 0.045, duration: 0.3, ease: "easeOut" as const },
});

export default function DashboardHome({ role, onNavigate, onOpenBusinessFeature }: Props) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";
  const profile = roleProfiles.find((item) => item.id === role);
  const dateLine = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <main className="min-w-0 max-w-full">
      {/* soft light backdrop — earlier colours with a slight bluish tint */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-sky-50/90 via-white to-white" />
      <div className="pointer-events-none fixed -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />
      <div className="pointer-events-none fixed -right-32 top-40 -z-10 h-80 w-80 rounded-full bg-emerald-50/80 blur-3xl" />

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
                {profile ? `, ${profile.label}` : ""}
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
                <Users className="h-4 w-4 text-emerald-600" />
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

        {/* ── other workspaces ── */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.28 }}
            className="mb-2.5"
          >
            <h2 className="text-sm font-bold">More workspaces</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">Study, finders, official alerts, tools and answers.</p>
          </motion.div>
          {/* Tool list — full-width rows in a single column, each named
              and explained on its own line. */}
          <div className="dak-stagger space-y-2">
            {WORKSPACES.map((w, i) => {
              const Icon = w.icon;
              return (
                <motion.button
                  key={w.id}
                  {...cardAnim(i + 5)}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate(w.id)}
                  className="group flex w-full min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-3 text-left shadow-sm transition-shadow hover:shadow-lg"
                >
                  <span
                    className={`grid h-9 w-9 flex-none place-items-center rounded-lg bg-gradient-to-br text-white shadow-sm ${w.gradient}`}
                  >
                    <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{w.label}</span>
                    <span className="block truncate text-[11px] text-muted-foreground">{w.desc}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 flex-none text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                </motion.button>
              );
            })}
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
