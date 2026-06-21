"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Calendar,
  Target,
  TrendingUp,
  Layers,
  RotateCw,
  CheckCircle2,
  XCircle,
  Sparkles,
  Clock,
  Award,
  ChevronRight,
  Lightbulb,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { flashcards, studyTips, exams, type Flashcard } from "@/data/dakOSData";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

type View = "planner" | "flashcards" | "tutor" | "tips";

export default function LearningEngine({ onXpEarn }: Props) {
  const [view, setView] = useState<View>("planner");

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <Brain className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Learning Engine</h1>
            <Badge variant="outline" className="text-[10px] py-0">SYSTEM 4</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Personalized learning · study planner · AI tutor · flashcards · weak topic detection
          </p>
        </div>
      </header>

      <div className="flex items-center gap-1.5 border-b border-border overflow-x-auto dak-scroll">
        {[
          { id: "planner" as View, label: "Study Planner", icon: Calendar },
          { id: "flashcards" as View, label: "Flashcards", icon: Layers },
          { id: "tutor" as View, label: "AI Tutor", icon: Sparkles },
          { id: "tips" as View, label: "Study Tips", icon: Lightbulb },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setView(t.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                view === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              {view === t.id && (
                <motion.div layoutId="learn-tab" className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
        >
          {view === "planner" && <StudyPlanner onXpEarn={onXpEarn} />}
          {view === "flashcards" && <FlashcardsView onXpEarn={onXpEarn} />}
          {view === "tutor" && <AITutor />}
          {view === "tips" && <StudyTipsView />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function StudyPlanner({ onXpEarn }: { onXpEarn: (amount: number, reason?: string) => void }) {
  const [targetExam, setTargetExam] = useState(exams[0].code);
  const [weeks, setWeeks] = useState(8);
  const [hoursPerDay, setHoursPerDay] = useState(3);
  const [generatedPlan, setGeneratedPlan] = useState<Array<{ week: number; focus: string; topics: string[]; hours: number }>>([]);

  const generate = () => {
    const exam = exams.find((e) => e.code === targetExam);
    if (!exam) return;
    // Build a simple weighted plan
    const topics = exam.topicWeightage;
    const plan: { week: number; focus: string; topics: string[]; hours: number }[] = [];
    const totalHours = weeks * 7 * hoursPerDay;
    const sortedTopics = [...topics].sort((a, b) => b.weightage - a.weightage);
    sortedTopics.forEach((t, i) => {
      const weekNum = i + 1;
      if (weekNum <= weeks) {
        plan.push({
          week: weekNum,
          focus: t.topic,
          topics: exam.syllabus[0].topics.flatMap((top) => top.subtopics).slice(0, 3),
          hours: Math.round((t.weightage / 100) * totalHours),
        });
      }
    });
    // Last week = revision
    if (weeks > 4) {
      plan[plan.length - 1] = {
        week: weeks,
        focus: "Full Revision + Mock Tests",
        topics: ["Review all notes", "Take 1 mock test daily", "Current affairs final pass"],
        hours: 7 * hoursPerDay,
      };
    }
    setGeneratedPlan(plan);
    onXpEarn(25, `Generated ${weeks}-week ${exam.shortName} study plan`);
  };

  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Target className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">AI Study Plan Generator</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
          <div>
            <label className="text-[10px] uppercase font-semibold text-muted-foreground">Target Exam</label>
            <select
              value={targetExam}
              onChange={(e) => setTargetExam(e.target.value)}
              className="w-full mt-1 px-2 py-1.5 rounded-md border border-border bg-background text-sm"
            >
              {exams.map((e) => (
                <option key={e.code} value={e.code}>{e.fullName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[10px] uppercase font-semibold text-muted-foreground">Duration (weeks): {weeks}</label>
            <input
              type="range" min={4} max={16} value={weeks}
              onChange={(e) => setWeeks(parseInt(e.target.value))}
              className="w-full mt-2"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase font-semibold text-muted-foreground">Hours/day: {hoursPerDay}</label>
            <input
              type="range" min={1} max={8} value={hoursPerDay}
              onChange={(e) => setHoursPerDay(parseInt(e.target.value))}
              className="w-full mt-2"
            />
          </div>
        </div>
        <Button onClick={generate} className="w-full">
          <Sparkles className="h-4 w-4 mr-2" /> Generate {weeks}-Week Plan
        </Button>
      </Card>

      {generatedPlan.length > 0 && (
        <Card className="p-4">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            Your {weeks}-Week Study Plan · {hoursPerDay * 7 * weeks} hours total
          </h3>
          <div className="space-y-2">
            {generatedPlan.map((w, i) => (
              <motion.div
                key={w.week}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/30"
              >
                <div className="h-8 w-8 rounded-full dak-gradient flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                  W{w.week}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="font-semibold text-sm">{w.focus}</div>
                    <Badge variant="secondary" className="text-[10px] py-0">
                      <Clock className="h-2.5 w-2.5 mr-1" /> {w.hours}h
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {w.topics.map((t, idx) => (
                      <Badge key={idx} variant="outline" className="text-[10px] py-0">{t}</Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function FlashcardsView({ onXpEarn }: { onXpEarn: (amount: number, reason?: string) => void }) {
  const [category, setCategory] = useState("All");
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);
  const [known, setKnown] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => category === "All" ? flashcards : flashcards.filter((f) => f.category === category), [category]);
  const current = filtered[idx];
  const categories = ["All", ...Array.from(new Set(flashcards.map((f) => f.category)))];

  const markKnown = () => {
    if (!current) return;
    const next = new Set(known);
    if (!next.has(current.id)) {
      next.add(current.id);
      onXpEarn(5, "Mastered a flashcard!");
    }
    setKnown(next);
    setFlipped(false);
    setTimeout(() => setIdx((i) => (i + 1) % filtered.length), 150);
  };

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-muted-foreground">Category:</span>
        {categories.map((c) => (
          <Button key={c} variant={category === c ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => { setCategory(c); setIdx(0); setFlipped(false); }}>
            {c}
          </Button>
        ))}
      </div>

      <Card className="p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-primary" /> Mastery: {known.size}/{filtered.length}
          </span>
          <span className="text-xs text-muted-foreground">Card {idx + 1} of {filtered.length}</span>
        </div>
        <Progress value={(known.size / filtered.length) * 100} className="h-1.5" />
      </Card>

      <div className="[perspective:1000px] h-72">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id + (flipped ? "-b" : "-f")}
            initial={{ rotateY: flipped ? -180 : 0, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setFlipped((v) => !v)}
            className="cursor-pointer w-full h-full"
          >
            {!flipped ? (
              <Card className="w-full h-full p-6 flex flex-col items-center justify-center text-center border-2 border-primary/30 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 relative">
                <Badge className={`absolute top-3 left-3 text-[9px] py-0 ${
                  current.difficulty === "Easy" ? "bg-green-100 text-green-700" :
                  current.difficulty === "Medium" ? "bg-yellow-100 text-yellow-700" :
                  "bg-red-100 text-red-700"
                }`} variant="secondary">
                  {current.difficulty}
                </Badge>
                <Badge variant="outline" className="absolute top-3 right-3 text-[10px] py-0">{current.category}</Badge>
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <span className="text-xl">?</span>
                </div>
                <p className="text-base font-semibold leading-relaxed">{current.front}</p>
                <div className="absolute bottom-3 right-3 text-[10px] text-muted-foreground flex items-center gap-1">
                  <RotateCw className="h-3 w-3" /> Tap to reveal
                </div>
              </Card>
            ) : (
              <Card className="w-full h-full p-6 flex flex-col items-center justify-center text-center border-2 border-primary dak-gradient text-white relative">
                <Badge className="absolute top-3 left-3 bg-white/20 text-white border-white/30" variant="secondary">Answer</Badge>
                <Sparkles className="h-6 w-6 mb-3 text-yellow-300" />
                <p className="text-sm leading-relaxed">{current.back}</p>
                <div className="absolute bottom-3 left-3 text-[10px] text-white/70 flex items-center gap-1">
                  Source: {current.source}
                </div>
              </Card>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2 justify-center flex-wrap">
        <Button variant="outline" size="sm" onClick={() => { setFlipped(false); setIdx((i) => (i - 1 + filtered.length) % filtered.length); }}>
          Prev
        </Button>
        <Button variant="outline" size="sm" onClick={() => setFlipped((v) => !v)}>
          <RotateCw className="h-3.5 w-3.5 mr-1" /> Flip
        </Button>
        <Button variant="default" size="sm" onClick={markKnown} className="bg-green-600 hover:bg-green-700">
          <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Got It
        </Button>
        <Button variant="outline" size="sm" onClick={() => { setFlipped(false); setIdx((i) => (i + 1) % filtered.length); }}>
          Next
        </Button>
      </div>
    </div>
  );
}

function AITutor() {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="h-5 w-5 text-primary" />
        <h3 className="font-bold text-sm">AI Tutor — Weak Topic Detection</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Based on your recent mock test performance, the AI Tutor has identified these weak topics requiring focused revision:
      </p>
      <div className="space-y-2">
        {[
          { topic: "Postal Manual Volume VII — RMS Working", accuracy: 42, recommendation: "Read Manual Vol VII sections 1-3, then take 10 targeted MCQs", urgency: "high" },
          { topic: "PLI Policy Types & Bonus Calculation", accuracy: 56, recommendation: "Review PLI Rules + practice 5 numerical problems", urgency: "medium" },
          { topic: "FR-SR Pay Fixation Rules", accuracy: 38, recommendation: "Study FR 22, 23, 27. Watch CEPT training video.", urgency: "high" },
        ].map((w, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`p-3 rounded-lg border-2 ${
              w.urgency === "high" ? "border-red-300 bg-red-50/50 dark:bg-red-950/20" : "border-yellow-300 bg-yellow-50/50 dark:bg-yellow-950/20"
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="font-semibold text-sm">{w.topic}</div>
              <Badge variant="outline" className={`text-[9px] py-0 ${w.urgency === "high" ? "border-red-400 text-red-600" : "border-yellow-400 text-yellow-600"}`}>
                {w.urgency === "high" ? "URGENT" : "MEDIUM"}
              </Badge>
            </div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="flex-1 h-1.5 rounded-full bg-muted/40 overflow-hidden">
                <div className={`h-full rounded-full ${w.accuracy < 50 ? "bg-red-500" : "bg-yellow-500"}`} style={{ width: `${w.accuracy}%` }} />
              </div>
              <span className="text-xs font-mono">{w.accuracy}% accuracy</span>
            </div>
            <p className="text-xs text-muted-foreground flex items-start gap-1">
              <ChevronRight className="h-3 w-3 mt-0.5 text-primary flex-shrink-0" />
              {w.recommendation}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
        <div className="flex items-start gap-2">
          <Award className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs leading-relaxed">
            <strong>AI Tutor Recommendation:</strong> Spend the next 7 days on the urgent topics above. After revision, take a 15-question diagnostic test to verify improvement. Expected score gain: <strong>+18%</strong>.
          </p>
        </div>
      </div>
    </Card>
  );
}

function StudyTipsView() {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", "Preparation Strategy", "Time Management", "Subject Mastery", "Exam Day Tips"];
  const filtered = filter === "All" ? studyTips : studyTips.filter((t) => t.category === filter);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        {categories.map((c) => (
          <Button key={c} variant={filter === c ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setFilter(c)}>
            {c}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {filtered.map((tip, i) => (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Card className="p-4 dak-card-hover">
              <div className="flex items-start gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                    <Badge variant="outline" className="text-[9px] py-0">{tip.category}</Badge>
                    <Badge variant="secondary" className="text-[9px] py-0">{tip.exam === "All" ? "All Exams" : tip.exam}</Badge>
                  </div>
                  <p className="text-xs leading-relaxed">{tip.tip}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
