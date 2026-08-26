"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Calculator,
  GraduationCap,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { roleProfiles, type UserRole } from "@/data/dakOSData";

type SectionId =
  | "dashboard" | "assistant" | "knowledge" | "exam" | "learning"
  | "circulars" | "analytics" | "calculators" | "graph"
  | "products" | "financial" | "advisory" | "claims"
  | "calendar" | "settings" | "github" | "admin"
  | "academy" | "office" | "business" | "citizen" | "developer"
  | "calculus" | "boutique";

interface Props {
  role: UserRole;
  onNavigate: (section: SectionId) => void;
  xp?: number;
  level?: number;
  xpToNext?: number;
  streak?: number;
}

const QUICK_ACTIONS: Array<{
  section: SectionId;
  title: string;
  description: string;
  icon: typeof GraduationCap;
  gradient: string;
}> = [
  {
    section: "academy",
    title: "Academy",
    description: "Study material for MTS, Postman and Mail Guard",
    icon: GraduationCap,
    gradient: "from-orange-500 to-rose-500",
  },
  {
    section: "calculators",
    title: "Postal Calculators",
    description: "Savings, insurance eligibility and postal calculations",
    icon: Calculator,
    gradient: "from-indigo-600 to-violet-600",
  },
];

export default function DashboardHome({ role, onNavigate }: Props) {
  const hour = typeof window === "undefined" ? 8 : new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";
  const profile = roleProfiles.find((item) => item.id === role);

  return (
    <main className="min-h-full dak-dot-bg">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 py-5 md:px-6 md:py-8">
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-3"
        >
          <div className="relative flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-primary to-violet-700 shadow-lg shadow-primary/20">
            <Mail className="h-7 w-7 text-white" strokeWidth={2.2} />
            <span className="absolute -bottom-1 -right-1 rounded-full border-2 border-background bg-amber-400 px-1.5 py-0.5 text-[9px] font-black leading-none text-slate-950">360</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight">DAK 360</h1>
              <span className="rounded-full border border-primary/25 bg-primary/5 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary">Dashboard</span>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {greeting}{profile ? `, ${profile.label}` : ""}. Your postal workspace starts here.
            </p>
          </div>
        </motion.header>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.35 }}
          onClick={() => onNavigate("assistant")}
          className="group relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary via-indigo-700 to-violet-800 p-5 text-left text-white shadow-xl shadow-primary/15 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-7"
        >
          <div className="absolute -right-14 -top-16 h-48 w-48 rounded-full border border-white/15 bg-white/5" />
          <div className="absolute bottom-0 right-8 h-28 w-28 rounded-full bg-fuchsia-400/15 blur-2xl" />
          <div className="relative flex min-h-36 flex-col justify-between gap-5 md:min-h-44">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                <Bot className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90">
                <Sparkles className="h-3 w-3" /> DAK AI
              </span>
            </div>
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold tracking-tight md:text-2xl">Ask DAK AI first</h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-white/80">
                Get help finding the right workspace, understanding available source-backed material, or starting a postal task.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold">
              Open DAK AI <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </div>
        </motion.button>

        <section aria-labelledby="quick-access-heading">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <h2 id="quick-access-heading" className="text-sm font-bold">Quick access</h2>
              <p className="text-xs text-muted-foreground">Two active journeys; the full workspace list remains in the sidebar.</p>
            </div>
            <ShieldCheck className="h-4 w-4 flex-none text-emerald-600" aria-label="Source-aware workspace" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {QUICK_ACTIONS.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.section}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 + index * 0.06, duration: 0.25 }}
                  onClick={() => onNavigate(action.section)}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-gradient-to-br ${action.gradient} shadow-sm`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold">{action.title}</div>
                    <div className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{action.description}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 flex-none text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                </motion.button>
              );
            })}
          </div>
        </section>

        <p className="text-center text-[11px] text-muted-foreground">
          Academy, Office, Business, Citizen, Calculators, DAK AI and Settings are always available from the sidebar.
        </p>
      </div>
    </main>
  );
}
