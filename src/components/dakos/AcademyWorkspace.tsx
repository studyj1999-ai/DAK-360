"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, Brain, BookOpen, HelpCircle, TrendingUp,
<<<<<<< HEAD
  ChevronRight, ArrowLeft,
=======
  Sparkles, ChevronRight, ArrowLeft,
>>>>>>> 683d5cd5d5aa62fcd768d368e17c752e17fc8955
} from "lucide-react";
import ExamIntelligence from "./ExamIntelligence";
import LearningEngine from "./LearningEngine";
import StudyMaterials from "./StudyMaterials";
import ExamTutor from "./ExamTutor";
import AnalyticsEngine from "./AnalyticsEngine";

<<<<<<< HEAD
type Feature = "home" | "exam" | "learning" | "materials" | "tutor" | "analytics";

interface Props { role: string; onXpEarn: (amount: number, reason?: string) => void; }

const FEATURES: Array<{ id: Feature; label: string; desc: string; icon: any; gradient: string }> = [
  { id: "exam", label: "Exams & Mock Tests", desc: "Exam catalog, syllabus, PYQs, mock tests, question intelligence", icon: GraduationCap, gradient: "from-red-500 to-orange-500" },
  { id: "learning", label: "Learning Engine", desc: "Study plans, flashcards, AI tutor recommendations", icon: Brain, gradient: "from-orange-500 to-amber-500" },
  { id: "materials", label: "Study Materials", desc: "24 chapters x 10 sections each - full educational reader", icon: BookOpen, gradient: "from-yellow-500 to-amber-500" },
  { id: "tutor", label: "PYQ Bank & Tutor", desc: "35+ verified 2025 PYQs + math formulas + IT 2.0 glossary", icon: HelpCircle, gradient: "from-amber-600 to-orange-600" },
  { id: "analytics", label: "Analytics", desc: "Performance tracking, topic insights, trends", icon: TrendingUp, gradient: "from-orange-600 to-red-600" },
];

export default function AcademyWorkspace({ role, onXpEarn }: Props) {
  const [feature, setFeature] = useState<Feature>("home");

  // HOME: Feature list - NO horizontal tabs, NO grid cards
  if (feature === "home") {
=======
type AcademyTab = "home" | "exam" | "learning" | "materials" | "tutor" | "analytics";

interface Props { role: string; onXpEarn: (amount: number, reason?: string) => void; }

const FEATURES = [
  { id: "exam" as AcademyTab, label: "Exams & Mock Tests", desc: "Exam catalog, syllabus, PYQs, mock tests, question intelligence", icon: GraduationCap, gradient: "from-red-500 to-orange-500" },
  { id: "learning" as AcademyTab, label: "Learning Engine", desc: "Study plans, flashcards, AI tutor recommendations", icon: Brain, gradient: "from-orange-500 to-amber-500" },
  { id: "materials" as AcademyTab, label: "Study Materials", desc: "24 chapters × 10 sections each — full educational reader", icon: BookOpen, gradient: "from-yellow-500 to-amber-500" },
  { id: "tutor" as AcademyTab, label: "PYQ Bank & Tutor", desc: "35+ verified 2025 PYQs + math formulas + IT 2.0 glossary", icon: HelpCircle, gradient: "from-amber-600 to-orange-600" },
  { id: "analytics" as AcademyTab, label: "Analytics", desc: "Performance tracking, topic insights, trends", icon: TrendingUp, gradient: "from-orange-600 to-red-600" },
];

export default function AcademyWorkspace({ role, onXpEarn }: Props) {
  const [tab, setTab] = useState<AcademyTab>("home");

  // ─── HOME: Feature list ───
  if (tab === "home") {
>>>>>>> 683d5cd5d5aa62fcd768d368e17c752e17fc8955
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md dak-glow">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Academy</h1>
            <p className="text-[11px] text-muted-foreground">Select a feature to start learning</p>
          </div>
        </div>

        <div className="dak-stagger space-y-1.5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
<<<<<<< HEAD
              <button key={f.id} onClick={() => setFeature(f.id)}
                className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left">
=======
              <button
                key={f.id}
                onClick={() => setTab(f.id)}
                className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left"
              >
>>>>>>> 683d5cd5d5aa62fcd768d368e17c752e17fc8955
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
  // FEATURE VIEW: Show selected feature with back button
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
          {feature === "exam" && <ExamIntelligence onXpEarn={onXpEarn} />}
          {feature === "learning" && <LearningEngine onXpEarn={onXpEarn} />}
          {feature === "materials" && <StudyMaterials />}
          {feature === "tutor" && <ExamTutor />}
          {feature === "analytics" && <AnalyticsEngine role={role as any} />}
=======
  // ─── FEATURE VIEW: Show selected feature with back button ───
  const currentFeature = FEATURES.find(f => f.id === tab);
  const Icon = currentFeature?.icon;

  return (
    <div className="space-y-2">
      {/* Back button + feature title */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setTab("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
        {Icon && (
          <div className={`h-6 w-6 rounded bg-gradient-to-br ${currentFeature?.gradient} flex items-center justify-center`}>
            <Icon className="h-3 w-3 text-white" />
          </div>
        )}
        <span className="text-sm font-bold">{currentFeature?.label}</span>
      </div>

      {/* Feature content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {tab === "exam" && <ExamIntelligence onXpEarn={onXpEarn} />}
          {tab === "learning" && <LearningEngine onXpEarn={onXpEarn} />}
          {tab === "materials" && <StudyMaterials />}
          {tab === "tutor" && <ExamTutor />}
          {tab === "analytics" && <AnalyticsEngine role={role as any} />}
>>>>>>> 683d5cd5d5aa62fcd768d368e17c752e17fc8955
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
