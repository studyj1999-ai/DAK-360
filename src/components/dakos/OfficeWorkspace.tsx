"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase, Search, FileStack, Network, BookOpen, Wrench, Mail,
  BarChart3, ChevronRight, ArrowLeft,
} from "lucide-react";
import KnowledgeEngine from "./KnowledgeEngine";
import CircularIntelligence from "./CircularIntelligence";
import KnowledgeGraphExplorer from "./KnowledgeGraphExplorer";
import CalculatorsHub from "./CalculatorsHub";
import AnalyticsEngine from "./AnalyticsEngine";
import OfficeGenerator from "./OfficeGenerator";

type OfficeFeature = "home" | "knowledge" | "circulars" | "graph" | "reference" | "tools" | "generator" | "analytics";

interface Props { role: string; onXpEarn: (amount: number, reason?: string) => void; onNavigate?: (s: any) => void; }

const FEATURES = [
  { id: "knowledge" as OfficeFeature, label: "Rule Search", desc: "Search 62 documents, 25,862 text chunks from postal manuals", icon: Search, gradient: "from-blue-500 to-cyan-500" },
  { id: "circulars" as OfficeFeature, label: "Circulars", desc: "Latest circulars, orders, AI impact analysis", icon: FileStack, gradient: "from-indigo-500 to-blue-500" },
  { id: "generator" as OfficeFeature, label: "Email & Duty Generator", desc: "AI-drafted official emails + weekly duty rosters", icon: Mail, gradient: "from-cyan-600 to-blue-600" },
  { id: "graph" as OfficeFeature, label: "Knowledge Graph", desc: "Visualize connections between rules, manuals, circulars", icon: Network, gradient: "from-cyan-500 to-teal-500" },
  { id: "tools" as OfficeFeature, label: "Office Tools", desc: "11 calculators — RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY, SB, PLI, RPLI", icon: Wrench, gradient: "from-indigo-600 to-purple-600" },
  { id: "analytics" as OfficeFeature, label: "Analytics", desc: "Operational performance metrics and trends", icon: BarChart3, gradient: "from-blue-700 to-indigo-700" },
];

function ReferenceLibrary() {
  const refs = [
    { name: "Post Office Guide Part I", desc: "Inland Post rules", size: "380 KB" },
    { name: "Post Office Guide Part II", desc: "Foreign Post, UPU", size: "425 KB" },
    { name: "Postal Manual Volume V", desc: "General regulations — RMS", size: "432 KB" },
    { name: "Postal Manual Volume VI Part III", desc: "Postman duties, Ms-27", size: "1.7 MB" },
    { name: "Postal Manual Volume VII", desc: "RMS operations, transit bags", size: "373 KB" },
    { name: "SB Manual", desc: "Savings Bank operations", size: "POSB Manual" },
    { name: "PLI Rules", desc: "Postal Life Insurance — since 1884", size: "PLI Directorate" },
    { name: "FR-SR", desc: "Fundamental & Supplementary Rules", size: "Central Govt" },
    { name: "IT Modernization 2.0", desc: "CSI, DARPAN, IPPB, Post Bot", size: "DoP IT Docs" },
    { name: "Recruitment Rules", desc: "MTS, Postman, PA/SA, IP syllabus", size: "Directorate" },
  ];
  return (
    <div className="space-y-0.5">
      <div className="text-[9px] uppercase tracking-wide text-muted-foreground font-semibold mb-0.5">Official Reference Library · 10 manuals indexed</div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-0.5">
        {refs.map((r, i) => (
          <div key={i} className="p-1 rounded border border-border bg-card hover:border-primary/30 transition-colors">
            <div className="flex items-start gap-1">
              <div className="h-4 w-4 rounded bg-muted/40 flex items-center justify-center flex-shrink-0">
                <BookOpen className="h-2 w-2 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-[10px] leading-tight">{r.name}</div>
                <p className="text-[8px] text-muted-foreground mt-0.5 line-clamp-1">{r.desc}</p>
                <div className="text-[8px] text-muted-foreground">{r.size}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OfficeWorkspace({ role, onXpEarn, onNavigate }: Props) {
  const [feature, setFeature] = useState<OfficeFeature>("home");

  if (feature === "home") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-md dak-glow">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Office</h1>
            <p className="text-[11px] text-muted-foreground">Select a feature to start working</p>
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

  const currentFeature = FEATURES.find(f => f.id === feature);
  const Icon = currentFeature?.icon;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button onClick={() => setFeature("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
        {Icon && (
          <div className={`h-6 w-6 rounded bg-gradient-to-br ${currentFeature?.gradient} flex items-center justify-center`}>
            <Icon className="h-3 w-3 text-white" />
          </div>
        )}
        <span className="text-sm font-bold">{currentFeature?.label}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {feature === "knowledge" && <KnowledgeEngine onXpEarn={onXpEarn} />}
          {feature === "circulars" && <CircularIntelligence onXpEarn={onXpEarn} />}
          {feature === "generator" && <OfficeGenerator />}
          {feature === "graph" && <KnowledgeGraphExplorer />}
          {feature === "reference" && <ReferenceLibrary />}
          {feature === "tools" && <CalculatorsHub />}
          {feature === "analytics" && <AnalyticsEngine role={role as any} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
