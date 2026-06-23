"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Search,
  FileStack,
  Network,
  BookOpen,
  BarChart3,
  Wrench,
  ChevronRight,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import KnowledgeEngine from "./KnowledgeEngine";
import CircularIntelligence from "./CircularIntelligence";
import KnowledgeGraphExplorer from "./KnowledgeGraphExplorer";
import CalculatorsHub from "./CalculatorsHub";
import AnalyticsEngine from "./AnalyticsEngine";

type OfficeTab =
  | "overview"
  | "knowledge"
  | "circulars"
  | "graph"
  | "reference"
  | "tools"
  | "analytics"
  | "assistant";

interface Props {
  role: string;
  onXpEarn: (amount: number, reason?: string) => void;
  onNavigate?: (s: any) => void;
}

const TABS: Array<{ id: OfficeTab; label: string; icon: any }> = [
  { id: "overview", label: "Overview", icon: Sparkles },
  { id: "knowledge", label: "Rule Search", icon: Search },
  { id: "circulars", label: "Circular Lookup", icon: FileStack },
  { id: "graph", label: "Knowledge Graph", icon: Network },
  { id: "reference", label: "Reference Library", icon: BookOpen },
  { id: "tools", label: "Office Tools", icon: Wrench },
  { id: "analytics", label: "Office Analytics", icon: BarChart3 },
  { id: "assistant", label: "Procedure Assistant", icon: HelpCircle },
];

export default function OfficeWorkspace({ role, onXpEarn, onNavigate }: Props) {
  const [tab, setTab] = useState<OfficeTab>("overview");

  return (
    <div className="space-y-3">
      {/* Mode header */}
      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-md">
          <Briefcase className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">Office Mode</h1>
          <p className="text-[10px] text-muted-foreground">
            Rule search, circulars, knowledge graph, references — operational workspace
          </p>
        </div>
      </div>

      {/* Tab nav */}
      <div className="flex items-center gap-1 border-b border-border overflow-x-auto dak-scroll">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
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
          {tab === "overview" && <OfficeOverview onNavigate={setTab} />}
          {tab === "knowledge" && <KnowledgeEngine onXpEarn={onXpEarn} />}
          {tab === "circulars" && <CircularIntelligence onXpEarn={onXpEarn} />}
          {tab === "graph" && <KnowledgeGraphExplorer />}
          {tab === "reference" && <ReferenceLibrary />}
          {tab === "tools" && <CalculatorsHub />}
          {tab === "analytics" && <AnalyticsEngine role={role as any} />}
          {tab === "assistant" && onNavigate && (
            <div className="p-6 text-center">
              <HelpCircle className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm font-semibold mb-1">Procedure Assistant</p>
              <p className="text-xs text-muted-foreground mb-3">
                Ask DAK AI for step-by-step procedures — RD closure, claim processing, EMO payment, etc.
              </p>
              <button
                onClick={() => onNavigate("assistant")}
                className="text-xs text-primary hover:underline"
              >
                Open DAK AI →
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================

function OfficeOverview({ onNavigate }: { onNavigate: (t: OfficeTab) => void }) {
  const cards: Array<{ id: OfficeTab; label: string; desc: string; icon: any; gradient: string }> = [
    { id: "knowledge", label: "Rule Search", desc: "Search 12 manuals + 10 rules with semantic search", icon: Search, gradient: "from-blue-500 to-cyan-500" },
    { id: "circulars", label: "Circular Lookup", desc: "Latest circulars with AI impact analysis", icon: FileStack, gradient: "from-indigo-500 to-blue-500" },
    { id: "graph", label: "Knowledge Graph", desc: "58 nodes, 55 edges — visualize connections", icon: Network, gradient: "from-cyan-500 to-teal-500" },
    { id: "reference", label: "Reference Library", desc: "PO Guide, Postal Manuals, SB Manual, PLI Rules", icon: BookOpen, gradient: "from-blue-600 to-indigo-600" },
    { id: "tools", label: "Office Tools", desc: "11 calculators + premium estimators", icon: Wrench, gradient: "from-indigo-600 to-purple-600" },
    { id: "analytics", label: "Office Analytics", desc: "Operational performance metrics", icon: BarChart3, gradient: "from-blue-700 to-indigo-700" },
    { id: "assistant", label: "Procedure Assistant", desc: "AI-guided step-by-step procedures", icon: HelpCircle, gradient: "from-cyan-600 to-blue-600" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <button key={c.id} onClick={() => onNavigate(c.id)} className="group text-left">
            <div className="p-3 rounded-lg border border-border bg-card hover:border-primary/40 hover:bg-muted/40 transition-all h-full">
              <div className="flex items-center gap-2 mb-1.5">
                <div className={`h-7 w-7 rounded-md bg-gradient-to-br ${c.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-3.5 w-3.5 text-white" />
                </div>
                <h3 className="font-bold text-xs leading-tight">{c.label}</h3>
                <ChevronRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
              </div>
              <p className="text-[10px] text-muted-foreground line-clamp-2">{c.desc}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ============================================================================

function ReferenceLibrary() {
  const refs = [
    { name: "Post Office Guide Part I", desc: "Inland Post rules — postage, registration, delivery, parcels", size: "380 KB · 200+ rules" },
    { name: "Post Office Guide Part II", desc: "Foreign Post, UPU, international mail", size: "425 KB" },
    { name: "Postal Manual Volume V", desc: "General regulations — RMS, Mail Offices, Record Offices", size: "432 KB" },
    { name: "Postal Manual Volume VI Part III", desc: "Postman duties, delivery procedures, Ms-27, RP-53", size: "1.7 MB" },
    { name: "Postal Manual Volume VII", desc: "RMS operations, transit bags, mail guards, A/B orders", size: "373 KB" },
    { name: "SB Manual", desc: "Savings Bank operations — account opening, closure, transfers", size: "Part of POSB Manual" },
    { name: "PLI Rules", desc: "Postal Life Insurance — policy types, premiums, claims", size: "Established 1884" },
    { name: "FR-SR", desc: "Fundamental & Supplementary Rules — service conditions", size: "Central Govt Rules" },
    { name: "Mail Operations Manual", desc: "Mail exchange, dispatch, reception procedures", size: "Supplementary" },
    { name: "Parcel Operations Manual", desc: "Inland & foreign parcel handling", size: "Supplementary" },
    { name: "IT Modernization 2.0", desc: "CSI, DARPAN, IPPB, Track & Trace, Post Bot, UI/AI/MI", size: "DoP IT Docs" },
    { name: "Recruitment Rules", desc: "MTS, Postman, PA/SA, IP, PS Group B — eligibility & syllabus", size: "Directorate" },
  ];

  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold mb-1">
        Official Reference Library · 12 manuals indexed
      </div>
      {refs.map((r, i) => (
        <div key={i} className="p-3 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-md bg-muted/40 flex items-center justify-center flex-shrink-0">
              <BookOpen className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-xs">{r.name}</div>
              <p className="text-[10px] text-muted-foreground mt-0.5">{r.desc}</p>
              <div className="text-[9px] text-muted-foreground mt-1">{r.size}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
