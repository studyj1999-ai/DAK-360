"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Sparkles, ShieldCheck, Send, TrendingUp, ClipboardCheck,
  ChevronRight, ArrowLeft,
} from "lucide-react";
import SavingsSchemeIntelligence from "./SavingsSchemeIntelligence";
import PostalInsuranceIntelligence from "./PostalInsuranceIntelligence";
import BookingRateFinder from "./BookingRateFinder";
import PostalAdvisoryIntelligence from "./PostalAdvisoryIntelligence";
import FinancialIntelligence from "./FinancialIntelligence";
import ClaimIntelligence from "./ClaimIntelligence";

export type Feature =
  | "home"
  | "advisory"
  | "savings"
  | "insurance"
  | "articles"
  | "financial"
  | "claims";

interface Props {
  role: string;
  onXpEarn: (amount: number, reason?: string) => void;
  onNavigate?: (section: "calculators") => void;
  initialFeature?: Feature;
}

const FEATURES: Array<{ id: Feature; label: string; desc: string; icon: any; gradient: string }> = [
  { id: "advisory", label: "Customer Advisor", desc: "DOB + amount → suitable schemes to discuss", icon: Sparkles, gradient: "from-emerald-500 to-teal-500" },
  { id: "savings", label: "Savings Schemes", desc: "SB, RD, TD, MIS, SCSS, NSC, KVP, PPF and SSA", icon: TrendingUp, gradient: "from-teal-500 to-cyan-500" },
  { id: "insurance", label: "Postal Insurance Intelligence", desc: "PLI/RPLI policies, maturity, surrender, loan and claims", icon: ShieldCheck, gradient: "from-rose-500 to-orange-500" },
  { id: "articles", label: "Postal Articles & Booking", desc: "Mail, parcel and booking services with rates", icon: Send, gradient: "from-sky-500 to-indigo-500" },
  { id: "financial", label: "Financial Intelligence", desc: "Current small-savings rates and comparison", icon: TrendingUp, gradient: "from-green-500 to-emerald-500" },
  { id: "claims", label: "Claims Intelligence", desc: "8 products × 15 claim procedures with documents and steps", icon: ClipboardCheck, gradient: "from-amber-500 to-orange-600" },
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
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md dak-glow">
            <Users className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Business</h1>
            <p className="text-[11px] text-muted-foreground">Select a feature to serve customers</p>
          </div>
        </div>
        <div className="dak-stagger grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} onClick={() => openFeature(f.id)}
                className="dak-lift group flex items-center gap-3 rounded-xl border border-border bg-card p-3 hover:border-primary/40 transition-all text-left">
                <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{f.label}</div>
                  <div className="text-[11px] text-muted-foreground line-clamp-2">{f.desc}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </button>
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
      <div className="sticky top-0 z-20 -mx-1 flex items-center gap-2 bg-background/85 px-1 py-1.5 backdrop-blur">
        <button onClick={() => setFeature("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> All features
        </button>
        <div className={`h-6 w-6 rounded bg-gradient-to-br ${current.gradient} flex items-center justify-center`}>
          <Icon className="h-3 w-3 text-white" />
        </div>
        <span className="text-sm font-bold">{current.label}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {feature === "savings" && <SavingsSchemeIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />}
          {feature === "insurance" && <PostalInsuranceIntelligence />}
          {feature === "articles" && <BookingRateFinder />}
          {feature === "advisory" && <PostalAdvisoryIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />}
          {feature === "financial" && <FinancialIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />}
          {feature === "claims" && <ClaimIntelligence onOpenInsurance={() => setFeature("insurance")} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
