"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Calculator,
  Compass,
  FileSearch,
  Mail,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { roleProfiles, type UserRole } from "@/data/dakOSData";

type SectionId =
  | "dashboard" | "assistant" | "knowledge" | "exam" | "learning"
  | "circulars" | "analytics" | "calculators" | "graph"
  | "products" | "advisory" | "claims"
  | "calendar" | "settings" | "github" | "admin"
  | "academy" | "business" | "citizen" | "developer"
  | "calculus" | "boutique";

interface Props {
  role: UserRole;
  onNavigate: (section: SectionId) => void;
  xp?: number;
  level?: number;
  xpToNext?: number;
  streak?: number;
}

const AI_PATHS: Array<{
  title: string;
  description: string;
  icon: typeof Bot;
  gradient: string;
}> = [
  {
    title: "Ask & explain",
    description: "Get a direct answer, reasoning and a clear next step.",
    icon: MessageSquareText,
    gradient: "from-cyan-400 to-blue-600",
  },
  {
    title: "Find a source",
    description: "Ask DAK AI to locate the relevant official route or record.",
    icon: FileSearch,
    gradient: "from-violet-400 to-fuchsia-600",
  },
  {
    title: "Calculate with context",
    description: "Turn customer details into a transparent planning summary.",
    icon: Calculator,
    gradient: "from-amber-300 to-orange-600",
  },
];

export default function DashboardHome({ role, onNavigate }: Props) {
  const hour = typeof window === "undefined" ? 8 : new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";
  const profile = roleProfiles.find((item) => item.id === role);

  return (
    <main className="min-h-full overflow-hidden rounded-2xl bg-[#060d18] text-slate-100 shadow-2xl shadow-slate-950/15">
      <div className="relative isolate mx-auto flex min-h-full w-full max-w-6xl flex-col gap-5 overflow-hidden px-4 py-5 sm:px-6 sm:py-7">
        <div className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />

        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="relative flex items-center justify-between gap-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 shadow-lg shadow-cyan-950/50">
              <Mail className="h-6 w-6 text-white" strokeWidth={2.2} />
              <span className="absolute -bottom-1 -right-1 rounded-full border-2 border-[#060d18] bg-amber-300 px-1.5 py-0.5 text-[8px] font-black leading-none text-slate-950">360</span>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2"><h1 className="text-lg font-black tracking-tight text-white">DAK 360</h1><span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.16em] text-cyan-200">AI command centre</span></div>
              <p className="mt-0.5 truncate text-xs text-slate-400">{greeting}{profile ? `, ${profile.label}` : ""}. Start with a question.</p>
            </div>
          </div>
          <div className="hidden items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[9px] font-bold text-emerald-200 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />Assistant ready</div>
        </motion.header>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06, duration: 0.32 }}
          onClick={() => onNavigate("assistant")}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0d2140] via-[#102f55] to-[#331664] p-5 text-left shadow-2xl shadow-black/30 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 md:p-7"
        >
          <div className="absolute -right-14 -top-16 h-60 w-60 rounded-full border border-white/10 bg-cyan-300/10" />
          <div className="absolute bottom-0 right-8 h-40 w-40 rounded-full bg-fuchsia-400/15 blur-3xl" />
          <div className="relative grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-cyan-200"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-300/15"><Bot className="h-4 w-4" /></span>DAK AI</div>
              <h2 className="mt-4 max-w-2xl text-2xl font-black tracking-tight text-white sm:text-3xl">One question. A clear answer.</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200/80">Use DAK AI to understand a postal task, prepare a customer discussion, find an official route or work through a calculation with its assumptions visible.</p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm font-bold text-white backdrop-blur-sm lg:self-end">Open DAK AI <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" /></span>
          </div>
        </motion.button>

        <section aria-labelledby="ai-paths-heading" className="relative">
          <div className="mb-2.5 flex items-end justify-between gap-3"><div><h2 id="ai-paths-heading" className="text-sm font-bold text-white">Start with DAK AI</h2><p className="mt-0.5 text-xs text-slate-400">Choose a conversation path; you can switch to any workspace from the sidebar.</p></div><ShieldCheck className="h-4 w-4 flex-none text-emerald-300" aria-label="Source-aware answers" /></div>
          <div className="grid gap-2.5 md:grid-cols-3">{AI_PATHS.map((path, index) => { const Icon = path.icon; return <motion.button key={path.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + index * 0.05, duration: 0.24 }} onClick={() => onNavigate("assistant")} className="group rounded-2xl border border-white/10 bg-white/[0.045] p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-cyan-300/35 hover:bg-white/[0.075] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"><span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${path.gradient} shadow-lg shadow-slate-950/30`}><Icon className="h-4 w-4 text-white" /></span><h3 className="mt-3 text-sm font-bold text-white">{path.title}</h3><p className="mt-1 text-xs leading-relaxed text-slate-400">{path.description}</p><span className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold text-cyan-200">Ask DAK AI <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" /></span></motion.button>; })}</div>
        </section>

        <div className="relative flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-950/35 px-3 py-2.5 text-[10px] text-slate-400"><span className="inline-flex items-center gap-1.5"><Compass className="h-3.5 w-3.5 text-cyan-200" />Ask in your own words—DAK AI will ask a clarifying question when details are missing.</span><button type="button" onClick={() => onNavigate("calculators")} className="font-bold text-cyan-200 transition-colors hover:text-white">Open postal calculators <ArrowRight className="ml-0.5 inline h-3 w-3" /></button></div>
      </div>
    </main>
  );
}
