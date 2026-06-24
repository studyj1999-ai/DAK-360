"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Trophy,
  Brain,
  TrendingUp,
  Activity,
  BookOpen,
  HelpCircle,
  ListChecks,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import ExamIntelligence from "./ExamIntelligence";
import LearningEngine from "./LearningEngine";
import QuestionIntelligence from "./QuestionIntelligence";
import StudyMaterials from "./StudyMaterials";
import ExamTutor from "./ExamTutor";
import AnalyticsEngine from "./AnalyticsEngine";

type AcademyTab =
  | "overview"
  | "exam"
  | "learning"
  | "pyq"
  | "mock"
  | "intelligence"
  | "materials"
  | "tutor"
  | "analytics";

interface Props {
  role: string;
  onXpEarn: (amount: number, reason?: string) => void;
}

const TABS: Array<{ id: AcademyTab; label: string; icon: any }> = [
  { id: "overview", label: "Overview", icon: Sparkles },
  { id: "exam", label: "Exam Intelligence", icon: GraduationCap },
  { id: "learning", label: "Learning Engine", icon: Brain },
  { id: "pyq", label: "PYQ Repository", icon: Trophy },
  { id: "mock", label: "Mock Tests", icon: ListChecks },
  { id: "intelligence", label: "Question Intelligence", icon: Activity },
  { id: "materials", label: "Study Materials", icon: BookOpen },
  { id: "tutor", label: "Exam Tutor", icon: HelpCircle },
  { id: "analytics", label: "Analytics", icon: TrendingUp },
];

export default function AcademyWorkspace({ role, onXpEarn }: Props) {
  const [tab, setTab] = useState<AcademyTab>("overview");

  return (
    <div className="space-y-2">
      {/* Mode header */}
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-md bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
          <GraduationCap className="h-3.5 w-3.5 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight">Academy Mode</h1>
          <p className="text-[9px] text-muted-foreground">
            Exam prep, PYQs, mock tests, study materials, analytics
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

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {tab === "overview" && <AcademyOverview onNavigate={setTab} />}
          {tab === "exam" && <ExamIntelligence onXpEarn={onXpEarn} />}
          {tab === "learning" && <LearningEngine onXpEarn={onXpEarn} />}
          {tab === "pyq" && <ExamTutor />}
          {tab === "mock" && <ExamIntelligence onXpEarn={onXpEarn} />}
          {tab === "intelligence" && <QuestionIntelligence onXpEarn={onXpEarn} />}
          {tab === "materials" && <StudyMaterials />}
          {tab === "tutor" && <ExamTutor />}
          {tab === "analytics" && <AnalyticsEngine role={role as any} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// OVERVIEW — quick navigation grid for Academy
// ============================================================================

function AcademyOverview({ onNavigate }: { onNavigate: (t: AcademyTab) => void }) {
  const cards: Array<{ id: AcademyTab; label: string; desc: string; icon: any; gradient: string }> = [
    { id: "exam", label: "Exam Intelligence", desc: "9 exams with syllabus, weightage, trends", icon: GraduationCap, gradient: "from-red-500 to-orange-500" },
    { id: "learning", label: "Learning Engine", desc: "Study plans, flashcards, AI tutor", icon: Brain, gradient: "from-orange-500 to-amber-500" },
    { id: "pyq", label: "PYQ Repository", desc: "35+ verified 2025 PYQs from 6 circles", icon: Trophy, gradient: "from-amber-500 to-yellow-500" },
    { id: "mock", label: "Mock Tests", desc: "Practice tests with AI scoring", icon: ListChecks, gradient: "from-rose-500 to-red-500" },
    { id: "intelligence", label: "Question Intelligence", desc: "AI-scored difficulty & frequency", icon: Activity, gradient: "from-red-500 to-rose-500" },
    { id: "materials", label: "Study Materials", desc: "24 chapters × 10 sections each", icon: BookOpen, gradient: "from-yellow-500 to-amber-500" },
    { id: "tutor", label: "Exam Tutor", desc: "Verified PYQ bank + formulas + glossary", icon: HelpCircle, gradient: "from-amber-600 to-orange-600" },
    { id: "analytics", label: "Analytics", desc: "Performance tracking & insights", icon: TrendingUp, gradient: "from-orange-600 to-red-600" },
  ];

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-1">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <button
            key={c.id}
            onClick={() => onNavigate(c.id)}
            className="group text-left"
          >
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
    </div>
  );
}
