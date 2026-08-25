"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Briefcase, Search, FileStack, Wrench, Mail,
	BarChart3, ChevronRight, ArrowLeft, BookOpen,
} from "lucide-react";
import KnowledgeEngine from "./KnowledgeEngine";
import CircularIntelligence from "./CircularIntelligence";
import CalculatorsHub from "./CalculatorsHub";
import AnalyticsEngine from "./AnalyticsEngine";
import OfficeGenerator from "./OfficeGenerator";

type Feature = "home" | "knowledge" | "circulars" | "generator" | "tools" | "analytics";

interface Props { role: string; onXpEarn: (amount: number, reason?: string) => void; }

const FEATURES: Array<{ id: Feature; label: string; desc: string; icon: any; gradient: string }> = [
	{ id: "knowledge", label: "Manual & Rule Search", desc: "Search available manuals and rule records", icon: Search, gradient: "from-blue-500 to-cyan-500" },
	{ id: "circulars", label: "Circulars & Orders", desc: "Browse published circulars and departmental orders", icon: FileStack, gradient: "from-indigo-500 to-blue-500" },
	{ id: "generator", label: "Draft Email & Duty Lists", desc: "One workspace for official email drafts and duty rosters", icon: Mail, gradient: "from-cyan-600 to-blue-600" },
	{ id: "tools", label: "Office Tools & Calculators", desc: "Open working references and available calculators", icon: Wrench, gradient: "from-indigo-600 to-purple-600" },
	{ id: "analytics", label: "Operations Overview", desc: "View available operational indicators", icon: BarChart3, gradient: "from-blue-700 to-indigo-700" },
];

export default function OfficeWorkspace({ role, onXpEarn }: Props) {
  const [feature, setFeature] = useState<Feature>("home");

  if (feature === "home") {
    return (
      <div className="space-y-3">
			<div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-md dak-glow">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
				<div>
					<h1 className="text-base font-bold">Office</h1>
					<p className="text-[11px] text-muted-foreground">Choose one workspace to start working</p>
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
				{feature === "knowledge" && <KnowledgeEngine onXpEarn={onXpEarn} />}
				{feature === "circulars" && <CircularIntelligence onXpEarn={onXpEarn} />}
				{feature === "generator" && <OfficeGenerator />}
				{feature === "tools" && <CalculatorsHub />}
          {feature === "analytics" && <AnalyticsEngine role={role as any} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
