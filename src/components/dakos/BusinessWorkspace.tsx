"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Sparkles, ShieldCheck, TrendingUp, Send, HeartPulse,
  ChevronRight, ArrowLeft,
} from "lucide-react";
import SavingsSchemeIntelligence from "./SavingsSchemeIntelligence";
import PostalInsuranceIntelligence from "./PostalInsuranceIntelligence";
import PostalAdvisoryIntelligence from "./PostalAdvisoryIntelligence";
import BookingsDesk from "./business/BookingsDesk";
import IppbDesk from "./business/IppbDesk";

export type Feature =
  | "home"
  | "advisory"
  | "savings"
  | "insurance"
  | "bookings"
  | "ippb";

interface Props {
  role: string;
  onXpEarn: (amount: number, reason?: string) => void;
  onNavigate?: (section: "calculators") => void;
  initialFeature?: Feature;
}

/* Five counter tools — the minimum useful set. Claims and current rates
 * live inside Savings; PLI/RPLI claims live inside Insurance; article,
 * bookings and customs live inside the Article & Bookings desk; health
 * content lives inside IPPB. */
const FEATURES: Array<{ id: Feature; label: string; desc: string; icon: any; gradient: string }> = [
  { id: "insurance", label: "PLI / RPLI Insurance", desc: "DOB check, premiums, maturity & claims", icon: ShieldCheck, gradient: "from-rose-500 to-orange-500" },
  { id: "savings", label: "Savings & Claims", desc: "9 schemes, current rates, claim procedures", icon: TrendingUp, gradient: "from-teal-500 to-cyan-500" },
  { id: "advisory", label: "Customer Advisor", desc: "DOB + amount → suitable schemes", icon: Sparkles, gradient: "from-emerald-500 to-teal-500" },
  { id: "bookings", label: "Article & Bookings", desc: "Mail rates, send rules, customs & delivery", icon: Send, gradient: "from-sky-500 to-indigo-500" },
  { id: "ippb", label: "IPPB Health Cover", desc: "Health plans at the postal counter", icon: HeartPulse, gradient: "from-rose-500 to-emerald-500" },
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
            <p className="text-[11px] text-muted-foreground">Five counter tools — one tap each</p>
          </div>
        </div>

        {/* Small cards — compact tiles, everything visible at once */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.button
                key={f.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.25 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => openFeature(f.id)}
                className="dak-lift group flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-card p-2.5 text-left transition-all hover:border-primary/40"
              >
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">{f.label}</div>
                  <div className="mt-0.5 text-[10px] leading-3 text-muted-foreground line-clamp-2">{f.desc}</div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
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
      {/* Static breadcrumb — part of the page flow, scrolls away with the
          content. No sticky overlay: the heading must never float over the
          scrolled page. Each tool's own colorful header card below carries
          the page identity. */}
      <nav aria-label="Business tools" className="flex flex-wrap items-center gap-x-1 gap-y-1 text-xs">
        <button onClick={() => setFeature("home")}
          className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> All tools
        </button>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" aria-hidden />
        <span className={`h-5 w-5 rounded bg-gradient-to-br ${current.gradient} inline-flex items-center justify-center`}>
          <Icon className="h-3 w-3 text-white" />
        </span>
        <span className="font-bold">{current.label}</span>
      </nav>
      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {feature === "savings" && <SavingsSchemeIntelligence onOpenInsurance={() => setFeature("insurance")} />}
          {feature === "insurance" && <PostalInsuranceIntelligence />}
          {feature === "bookings" && <BookingsDesk onBack={() => setFeature("home")} />}
          {feature === "ippb" && <IppbDesk onBack={() => setFeature("home")} />}
          {feature === "advisory" && <PostalAdvisoryIntelligence onOpenCalculators={() => onNavigate?.("calculators")} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
