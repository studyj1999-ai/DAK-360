"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Package,
  Sparkles,
  ShieldCheck,
  Calculator,
  BarChart3,
  User,
  ChevronRight,
  Heart,
} from "lucide-react";
import ProductsServicesHub from "./ProductsServicesHub";
import FinancialIntelligence from "./FinancialIntelligence";
import ClaimIntelligence from "./ClaimIntelligence";
import CalculatorsHub from "./CalculatorsHub";
import PostalAdvisoryIntelligence from "./PostalAdvisoryIntelligence";
import AnalyticsEngine from "./AnalyticsEngine";

type BusinessTab =
  | "overview"
  | "advisory"
  | "products"
  | "financial"
  | "claims"
  | "calculators"
  | "analytics";

interface Props {
  role: string;
  onXpEarn: (amount: number, reason?: string) => void;
}

const TABS: Array<{ id: BusinessTab; label: string; icon: any }> = [
  { id: "overview", label: "Overview", icon: Sparkles },
  { id: "advisory", label: "Customer Advisor", icon: User },
  { id: "products", label: "Products & Services", icon: Package },
  { id: "financial", label: "Financial Intelligence", icon: Sparkles },
  { id: "claims", label: "Claims Intelligence", icon: ShieldCheck },
  { id: "calculators", label: "Business Calculator", icon: Calculator },
  { id: "analytics", label: "Revenue Analytics", icon: BarChart3 },
];

export default function BusinessWorkspace({ role, onXpEarn }: Props) {
  const [tab, setTab] = useState<BusinessTab>("overview");

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-md bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
          <Users className="h-3.5 w-3.5 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight">Business Mode</h1>
          <p className="text-[9px] text-muted-foreground">
            Customer advisory, products, financial, claims
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 border-b border-border overflow-x-auto dak-scroll">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1 px-2 py-1 text-[10px] font-medium whitespace-nowrap transition-colors ${
                tab === t.id ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {tab === "overview" && <BusinessOverview onNavigate={setTab} />}
          {tab === "advisory" && <PostalAdvisoryIntelligence />}
          {tab === "products" && (
            <ProductsServicesHub
              onNavigateCalculators={() => setTab("financial")}
              onNavigateAdvisory={() => setTab("advisory")}
            />
          )}
          {tab === "financial" && <FinancialIntelligence />}
          {tab === "claims" && <ClaimIntelligence />}
          {tab === "calculators" && <CalculatorsHub />}
          {tab === "analytics" && <AnalyticsEngine role={role as any} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================

function BusinessOverview({ onNavigate }: { onNavigate: (t: BusinessTab) => void }) {
  const cards: Array<{ id: BusinessTab; label: string; desc: string; icon: any; gradient: string }> = [
    { id: "advisory", label: "Customer Advisor", desc: "DOB + amount → best scheme match + customer pitch", icon: User, gradient: "from-emerald-500 to-teal-500" },
    { id: "products", label: "Products & Services", desc: "12 products × 7 detail tabs each", icon: Package, gradient: "from-teal-500 to-cyan-500" },
    { id: "financial", label: "Financial Intelligence", desc: "40 quarters of rates + projection + comparison", icon: Sparkles, gradient: "from-green-500 to-emerald-500" },
    { id: "claims", label: "Claims Intelligence", desc: "8 products × 15 claim procedures + eligibility", icon: ShieldCheck, gradient: "from-emerald-600 to-green-600" },
    { id: "calculators", label: "Business Calculator", desc: "11 calculators + PLI/RPLI premium estimator", icon: Calculator, gradient: "from-teal-600 to-emerald-600" },
    { id: "analytics", label: "Revenue Analytics", desc: "Business performance & customer insights", icon: BarChart3, gradient: "from-green-600 to-teal-600" },
  ];

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-1">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <button key={c.id} onClick={() => onNavigate(c.id)} className="group text-left">
            <div className="p-1 rounded border border-border bg-card hover:border-primary/40 hover:bg-muted/40 transition-all h-full">
              <div className="flex items-center gap-1 mb-0.5">
                <div className={`h-4 w-4 rounded bg-gradient-to-br ${c.gradient} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="h-2 w-2 text-white" />
                </div>
                <h3 className="font-bold text-[10px] leading-tight">{c.label}</h3>
              </div>
              <p className="text-[8px] text-muted-foreground line-clamp-1 leading-tight">{c.desc}</p>
            </div>
          </button>
        );
      })}

      {/* PLI/RPLI quick cards */}
      <div className="col-span-3 md:col-span-6 grid grid-cols-2 gap-0.5 mt-0.5">
        <button onClick={() => onNavigate("products")} className="p-1 rounded border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-950/20 hover:border-rose-400 transition-colors text-left">
          <div className="flex items-center gap-1 mb-0">
            <Heart className="h-2.5 w-2.5 text-rose-600" />
            <span className="font-semibold text-[10px]">Postal Life Insurance (PLI)</span>
          </div>
          <p className="text-[8px] text-muted-foreground">Since 1884 · 4 policy types · Bonus ₹75-85/1000 SA/year</p>
        </button>
        <button onClick={() => onNavigate("products")} className="p-1 rounded border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 hover:border-amber-400 transition-colors text-left">
          <div className="flex items-center gap-1 mb-0">
            <Heart className="h-2.5 w-2.5 text-amber-600" />
            <span className="font-semibold text-[10px]">Rural PLI (RPLI)</span>
          </div>
          <p className="text-[8px] text-muted-foreground">For rural residents · +5% loading · Bonus ₹70-80/1000 SA/year</p>
        </button>
      </div>
    </div>
  );
}
