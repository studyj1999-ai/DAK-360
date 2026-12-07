/* 🔓 DESIGN LOCK LIFTED (7 Dec 2026, owner instruction): the UI freeze is over — content may be merged, de-duplicated and arranged per syllabus for the single-layer study material. Keep the established visual language; restyle nothing for its own sake. */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Sparkles, ShieldCheck, TrendingUp, HeartPulse,
  ChevronRight,
} from "lucide-react";
import SavingsSchemeIntelligence from "./SavingsSchemeIntelligence";
import PostalInsuranceIntelligence from "./PostalInsuranceIntelligence";
import PostalAdvisoryIntelligence from "./PostalAdvisoryIntelligence";
import IppbDesk from "./business/IppbDesk";
import BackBar from "./BackBar";

export type Feature =
  | "home"
  | "advisory"
  | "savings"
  | "insurance"
  | "ippb";

interface Props {
  role: string;
  onXpEarn: (amount: number, reason?: string) => void;
  onNavigate?: (section: "calculators" | "dashboard") => void;
  initialFeature?: Feature;
}

/* Four counter tools — the money side of the counter. Bookings (rates,
 * send rules, customs, delivery) is its own top-level section now, so
 * Business keeps what it owns: PLI/RPLI insurance, the savings schemes
 * with their claims, the customer advisor and the IPPB health shelf. */
const FEATURES: Array<{ id: Feature; label: string; desc: string; icon: any; gradient: string }> = [
  { id: "insurance", label: "PLI / RPLI Insurance", desc: "DOB check, premiums, maturity & claims", icon: ShieldCheck, gradient: "from-red-600 to-red-800" },
  { id: "savings", label: "Savings & Claims", desc: "All schemes + IPPB & PMC, current rates, claim procedures", icon: TrendingUp, gradient: "from-teal-500 to-cyan-500" },
  { id: "advisory", label: "Customer Advisor", desc: "DOB + amount → suitable schemes", icon: Sparkles, gradient: "from-emerald-500 to-teal-500" },
  { id: "ippb", label: "IPPB Guide", desc: "Complete module — accounts, services & health cover", icon: HeartPulse, gradient: "from-rose-500 to-emerald-500" },
];

export default function BusinessWorkspace({ role, onXpEarn, onNavigate, initialFeature }: Props) {
  const [feature, setFeature] = useState<Feature>(initialFeature ?? "home");

  const openFeature = (f: Feature) => {
    setFeature(f);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (feature === "home") {
    return (
      <div className="min-w-0 max-w-full space-y-3">
        {/* Back to the dashboard — the named row every feature uses, in the
            content area (owner request 6 Nov); the tool page below carries
            its own "All tools" row, so exactly one back row shows at a time. */}
        {onNavigate && <BackBar onBack={() => onNavigate("dashboard")} label="Dashboard" />}
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md dak-glow">
            <Users className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Business</h1>
            <p className="text-[11px] text-muted-foreground">Four counter tools — one tap each</p>
          </div>
        </div>

        {/* Tool list — full-width rows in a single column, every tool
            named and explained on its own line. */}
        <div className="dak-stagger space-y-2">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.button
                key={f.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.25 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openFeature(f.id)}
                className="dak-lift group flex w-full min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-primary/40"
              >
                <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4.5 w-4.5 h-[18px] w-[18px] text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold leading-tight">{f.label}</div>
                  <div className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{f.desc}</div>
                </div>
                <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  const current = FEATURES.find(f => f.id === feature)!;
  const Icon = current.icon;

  return (
    <div className="min-w-0 max-w-full space-y-2">
      {/* Sticky back row — pinned to the top of the scroll area, so the
          way back to the tool list stays one tap away anywhere in a long
          tool page (the old static breadcrumb scrolled out of sight).
          Each tool's own colorful header card below carries the page
          identity. */}
      <BackBar onBack={() => setFeature("home")} label="All tools">
        <span className={`h-5 w-5 rounded bg-gradient-to-br ${current.gradient} inline-flex items-center justify-center`}>
          <Icon className="h-3 w-3 text-white" />
        </span>
        <span className="truncate text-xs font-bold">{current.label}</span>
      </BackBar>
      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {feature === "savings" && <SavingsSchemeIntelligence onOpenInsurance={() => setFeature("insurance")} />}
          {feature === "insurance" && <PostalInsuranceIntelligence />}
          {feature === "ippb" && <IppbDesk />}
          {feature === "advisory" && <PostalAdvisoryIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
