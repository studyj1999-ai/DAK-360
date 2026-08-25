"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
		Users, Package, FileText, MessageSquareText, ShieldCheck,
		ChevronRight, ArrowLeft,
} from "lucide-react";
import ProductsServicesHub from "./ProductsServicesHub";
import BusinessCustomerAdvisor from "./BusinessCustomerAdvisor";
import BusinessClaimGuide from "./BusinessClaimGuide";

type Feature = "home" | "advisor" | "products" | "claims";

const FEATURES: Array<{ id: Feature; label: string; desc: string; icon: any; gradient: string }> = [
	{ id: "advisor", label: "Customer Advisor", desc: "Route a customer need to the correct verified source", icon: MessageSquareText, gradient: "from-emerald-500 to-teal-500" },
	{ id: "products", label: "Products & Services", desc: "Current source-governed postal, banking and insurance records", icon: Package, gradient: "from-teal-500 to-cyan-500" },
	{ id: "claims", label: "Claim Procedure Guide", desc: "Start from the applicable official claim or grievance source", icon: ShieldCheck, gradient: "from-cyan-600 to-blue-600" },
];

export default function BusinessWorkspace() {
  const [feature, setFeature] = useState<Feature>("home");

  if (feature === "home") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md dak-glow">
            <Users className="h-5 w-5 text-white" />
          </div>
				<div>
					<h1 className="text-base font-bold">Business</h1>
					<p className="text-[11px] text-muted-foreground">Use source-bound records before giving customer guidance</p>
				</div>
			</div>
			<div className="flex gap-2 rounded-xl border border-amber-300/60 bg-amber-50/70 p-2.5 text-[11px] leading-4 text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/20 dark:text-amber-100">
				<FileText className="mt-0.5 h-4 w-4 shrink-0" />
				<p>Rates, eligibility, benefits and claim conditions can change. Open the shown source reference and verify the current first-party page before advising a customer.</p>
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

  const current = FEATURES.find(f => f.id === feature)!;
  const Icon = current.icon;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button onClick={() => setFeature("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
        <div className={`h-6 w-6 rounded bg-gradient-to-br ${current.gradient} flex items-center justify-center`}>
          <Icon className="h-3 w-3 text-white" />
        </div>
        <span className="text-sm font-bold">{current.label}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
				{feature === "advisor" && <BusinessCustomerAdvisor />}
				{feature === "products" && <ProductsServicesHub />}
				{feature === "claims" && <BusinessClaimGuide />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
