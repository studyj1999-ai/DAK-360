"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
<<<<<<< HEAD
  Users, Package, Sparkles, ShieldCheck, Calculator,
=======
  Users, Package, Sparkles, ShieldCheck, Calculator, BarChart3,
>>>>>>> 683d5cd5d5aa62fcd768d368e17c752e17fc8955
  ChevronRight, ArrowLeft,
} from "lucide-react";
import ProductsServicesHub from "./ProductsServicesHub";
import FinancialIntelligence from "./FinancialIntelligence";
import ClaimIntelligence from "./ClaimIntelligence";
import CalculatorsHub from "./CalculatorsHub";
import PostalAdvisoryIntelligence from "./PostalAdvisoryIntelligence";

<<<<<<< HEAD
type Feature = "home" | "advisory" | "products" | "financial" | "claims" | "calculators";

interface Props { role: string; onXpEarn: (amount: number, reason?: string) => void; }

const FEATURES: Array<{ id: Feature; label: string; desc: string; icon: any; gradient: string }> = [
  { id: "advisory", label: "Customer Advisor", desc: "Enter DOB + amount to get best scheme match + customer pitch", icon: Sparkles, gradient: "from-emerald-500 to-teal-500" },
  { id: "products", label: "Products & Services", desc: "21 products - savings, insurance, postal services with full details", icon: Package, gradient: "from-teal-500 to-cyan-500" },
  { id: "financial", label: "Financial Intelligence", desc: "40 quarters of interest rates + projection + scheme comparison", icon: Sparkles, gradient: "from-green-500 to-emerald-500" },
  { id: "claims", label: "Claims Intelligence", desc: "8 products x 15 claim procedures with eligibility checks", icon: ShieldCheck, gradient: "from-emerald-600 to-green-600" },
  { id: "calculators", label: "Calculators", desc: "11 calculators - RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY, SB, PLI, RPLI", icon: Calculator, gradient: "from-teal-600 to-emerald-600" },
];

export default function BusinessWorkspace({ role, onXpEarn }: Props) {
  const [feature, setFeature] = useState<Feature>("home");
=======
type BizFeature = "home" | "advisory" | "products" | "financial" | "claims" | "calculators" | "analytics";

interface Props { role: string; onXpEarn: (amount: number, reason?: string) => void; }

const FEATURES = [
  { id: "advisory" as BizFeature, label: "Customer Advisor", desc: "Enter DOB + amount → get best scheme match + customer pitch", icon: Sparkles, gradient: "from-emerald-500 to-teal-500" },
  { id: "products" as BizFeature, label: "Products & Services", desc: "21 products — savings, insurance, postal services with full details", icon: Package, gradient: "from-teal-500 to-cyan-500" },
  { id: "financial" as BizFeature, label: "Financial Intelligence", desc: "40 quarters of interest rates + projection + scheme comparison", icon: Sparkles, gradient: "from-green-500 to-emerald-500" },
  { id: "claims" as BizFeature, label: "Claims Intelligence", desc: "8 products × 15 claim procedures with eligibility checks", icon: ShieldCheck, gradient: "from-emerald-600 to-green-600" },
  { id: "calculators" as BizFeature, label: "Calculators", desc: "11 calculators — RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY, SB, PLI, RPLI", icon: Calculator, gradient: "from-teal-600 to-emerald-600" },
];

export default function BusinessWorkspace({ role, onXpEarn }: Props) {
  const [feature, setFeature] = useState<BizFeature>("home");
>>>>>>> 683d5cd5d5aa62fcd768d368e17c752e17fc8955

  if (feature === "home") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md dak-glow">
            <Users className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Business</h1>
            <p className="text-[11px] text-muted-foreground">Select a feature to serve customers</p>
          </div>
        </div>

        <div className="dak-stagger space-y-1.5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} onClick={() => setFeature(f.id)}
                className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left">
                <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{f.label}</div>
                  <div className="text-[11px] text-muted-foreground line-clamp-1">{f.desc}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

<<<<<<< HEAD
  const current = FEATURES.find(f => f.id === feature)!;
  const Icon = current.icon;
=======
  const currentFeature = FEATURES.find(f => f.id === feature);
  const Icon = currentFeature?.icon;
>>>>>>> 683d5cd5d5aa62fcd768d368e17c752e17fc8955

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button onClick={() => setFeature("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
<<<<<<< HEAD
        <div className={`h-6 w-6 rounded bg-gradient-to-br ${current.gradient} flex items-center justify-center`}>
          <Icon className="h-3 w-3 text-white" />
        </div>
        <span className="text-sm font-bold">{current.label}</span>
=======
        {Icon && (
          <div className={`h-6 w-6 rounded bg-gradient-to-br ${currentFeature?.gradient} flex items-center justify-center`}>
            <Icon className="h-3 w-3 text-white" />
          </div>
        )}
        <span className="text-sm font-bold">{currentFeature?.label}</span>
>>>>>>> 683d5cd5d5aa62fcd768d368e17c752e17fc8955
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {feature === "advisory" && <PostalAdvisoryIntelligence />}
          {feature === "products" && <ProductsServicesHub onNavigateCalculators={() => setFeature("financial")} onNavigateAdvisory={() => setFeature("advisory")} />}
          {feature === "financial" && <FinancialIntelligence />}
          {feature === "claims" && <ClaimIntelligence />}
          {feature === "calculators" && <CalculatorsHub />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
