"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Search,
  Trophy,
  BookOpen,
  Calculator,
  Cpu,
  Clock,
  ChevronDown,
  Hash,
  Lightbulb,
  AlertTriangle,
  RefreshCw,
  Award,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  pyqBank,
  studyTopics,
  mathFormulas,
  itGlossary,
  timelineEvents,
  getPyqStats,
  searchPyqs,
  type PyqQuestion,
  type ExamCircle,
} from "@/data/examTutorData";

type Tab = "pyqs" | "topics" | "math" | "it" | "timeline";

const CIRCLES: Array<"All" | ExamCircle> = [
  "All",
  "Telangana",
  "West Bengal",
  "Delhi",
  "Maharashtra",
  "Kerala",
  "Odisha",
];

const CIRCLE_COLORS: Record<ExamCircle, string> = {
  Telangana: "bg-pink-100 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300",
  "West Bengal": "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300",
  Delhi: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
  Maharashtra: "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
  Kerala: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  Odisha: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
};

export default function ExamTutor() {
  const [tab, setTab] = useState<Tab>("pyqs");
  const [search, setSearch] = useState("");
  const [circleFilter, setCircleFilter] = useState<"All" | ExamCircle>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [mockTest, setMockTest] = useState<PyqQuestion[] | null>(null);
  const [showAnswers, setShowAnswers] = useState(false);

  const stats = useMemo(() => getPyqStats(), []);

  const filteredPyqs = useMemo(() => {
    let list = pyqBank;
    if (circleFilter !== "All") list = list.filter((q) => q.circle === circleFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.question.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q) ||
          p.source.toLowerCase().includes(q) ||
          p.explanation.toLowerCase().includes(q)
      );
    }
    return list;
  }, [search, circleFilter]);

  const generateMock = () => {
    const shuffled = [...pyqBank].sort(() => Math.random() - 0.5).slice(0, 10);
    setMockTest(shuffled);
    setShowAnswers(false);
  };

  return (
    <div className="space-y-3">
      {/* Header — compact */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="text-sm font-bold flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-primary" />
            Exam Tutor — Verified 2025 PYQ Bank
          </h2>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            {stats.total} PYQs · {stats.totalTopics} study topics · {stats.totalFormulas} math formulas · {stats.totalItTerms} IT 2.0 terms
          </p>
        </div>
        <Button size="sm" variant="outline" onClick={generateMock}>
          <Trophy className="h-3.5 w-3.5 mr-1" /> Quick Mock Test (10 Qs)
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-border overflow-x-auto dak-scroll">
        {[
          { id: "pyqs" as Tab, label: "PYQ Bank", icon: Trophy },
          { id: "topics" as Tab, label: "Study Topics", icon: BookOpen },
          { id: "math" as Tab, label: "Math Formulas", icon: Calculator },
          { id: "it" as Tab, label: "IT 2.0 Glossary", icon: Cpu },
          { id: "timeline" as Tab, label: "Timeline", icon: Clock },
        ].map((t) => {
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
          {/* ===== PYQ BANK TAB ===== */}
          {tab === "pyqs" && (
            <div className="space-y-3">
              {/* Search + filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Search PYQs by question, topic, source..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-8 h-8 text-xs"
                  />
                </div>
              </div>
              <div className="flex items-center gap-1 flex-wrap">
                {CIRCLES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCircleFilter(c)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-colors ${
                      circleFilter === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* PYQ list */}
              <div className="space-y-1.5">
                {filteredPyqs.map((pyq, i) => {
                  const isOpen = expandedId === pyq.id;
                  return (
                    <Card key={pyq.id} className="overflow-hidden">
                      <button
                        onClick={() => setExpandedId(isOpen ? null : pyq.id)}
                        className="w-full text-left p-2.5 hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                              <Badge variant="outline" className="text-[9px] py-0 font-mono">{pyq.id}</Badge>
                              <Badge className={`text-[9px] py-0 ${CIRCLE_COLORS[pyq.circle]}`}>{pyq.circle}</Badge>
                              <Badge variant="outline" className="text-[9px] py-0">{pyq.year}</Badge>
                              <Badge variant="outline" className="text-[9px] py-0">Paper {pyq.paper}</Badge>
                              <Badge variant="outline" className="text-[9px] py-0 text-primary">{pyq.topic}</Badge>
                              {pyq.hasDiscrepancy && (
                                <Badge variant="outline" className="text-[9px] py-0 border-red-400 text-red-600">
                                  <AlertTriangle className="h-2.5 w-2.5 mr-0.5" /> Disputed
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs font-semibold leading-snug">{pyq.question}</p>
                          </div>
                          <ChevronDown className={`h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-2.5 pt-1 border-t border-border space-y-2">
                              {/* Options */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                                {pyq.options.map((opt, idx) => {
                                  const letter = String.fromCharCode(65 + idx);
                                  const isCorrect = letter === pyq.correctAnswer;
                                  return (
                                    <div
                                      key={idx}
                                      className={`flex items-center gap-2 p-1.5 rounded border text-xs ${
                                        isCorrect
                                          ? "border-green-400 bg-green-50 dark:bg-green-950/30 text-green-800 dark:text-green-200"
                                          : "border-border"
                                      }`}
                                    >
                                      <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                        isCorrect ? "bg-green-500 text-white" : "bg-muted"
                                      }`}>
                                        {letter}
                                      </span>
                                      <span>{opt.replace(/^[A-D]\)\s*/, "")}</span>
                                    </div>
                                  );
                                })}
                              </div>
                              {/* Answer + Explanation + Source */}
                              <div className="p-2 rounded-md bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
                                <div className="text-[10px] uppercase font-bold text-green-700 dark:text-green-300 mb-0.5">Answer</div>
                                <div className="text-sm font-bold text-green-800 dark:text-green-200">{pyq.correctAnswer}</div>
                              </div>
                              <div className="p-2 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                                <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-0.5">Explanation</div>
                                <p className="text-xs leading-relaxed">{pyq.explanation}</p>
                              </div>
                              <div className="p-2 rounded-md bg-orange-50/50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900">
                                <div className="text-[10px] uppercase font-bold text-orange-700 dark:text-orange-300 mb-0.5">Source</div>
                                <p className="text-[11px]">
                                  <strong>{pyq.source}</strong>
                                  {pyq.hasDiscrepancy && (
                                    <span className="block mt-1 text-red-600 text-[10px]">
                                      ⚠ {pyq.discrepancyNote}
                                    </span>
                                  )}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Card>
                  );
                })}
              </div>
              {filteredPyqs.length === 0 && (
                <Card className="p-6 text-center">
                  <Search className="h-6 w-6 mx-auto text-muted-foreground opacity-50 mb-1.5" />
                  <p className="text-xs text-muted-foreground">No PYQs match your search.</p>
                </Card>
              )}
            </div>
          )}

          {/* ===== STUDY TOPICS TAB ===== */}
          {tab === "topics" && (
            <div className="space-y-2">
              {studyTopics.map((topic) => (
                <Card key={topic.id} className="p-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <Badge variant="outline" className="text-[9px] py-0">Paper {topic.paper}</Badge>
                        <Badge variant="outline" className="text-[9px] py-0">{topic.source}</Badge>
                      </div>
                      <h3 className="font-bold text-xs">{topic.topicName}</h3>
                    </div>
                    <Badge variant="secondary" className="text-[9px] py-0">{topic.pyqIds.length} PYQs</Badge>
                  </div>

                  {/* Key Points */}
                  <div className="mb-2">
                    <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Key Points</div>
                    <ul className="space-y-0.5">
                      {topic.keyPoints.map((kp, idx) => (
                        <li key={idx} className="text-[11px] flex items-start gap-1.5">
                          <span className="text-primary mt-0.5">›</span>
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Important Rules */}
                  {topic.importantRules.length > 0 && (
                    <div className="mb-2">
                      <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1 flex items-center gap-1">
                        <Hash className="h-2.5 w-2.5" /> Important Rules
                      </div>
                      <div className="space-y-1.5">
                        {topic.importantRules.map((rule, idx) => (
                          <div key={idx} className="p-2 rounded-md bg-muted/30 border border-border">
                            <div className="text-[10px] font-mono font-bold text-primary mb-0.5">{rule.ruleNumber}</div>
                            <p className="text-[11px] mb-1">{rule.ruleText}</p>
                            <p className="text-[10px] text-muted-foreground italic">{rule.plainExplanation}</p>
                            <p className="text-[9px] text-muted-foreground mt-0.5">Source: {rule.source}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}

          {/* ===== MATH FORMULAS TAB ===== */}
          {tab === "math" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {mathFormulas.map((f) => (
                <Card key={f.id} className="p-3">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Calculator className="h-3.5 w-3.5 text-primary" />
                    <h3 className="font-bold text-xs">{f.name}</h3>
                  </div>
                  <div className="p-2 rounded-md bg-muted/30 mb-1.5">
                    <code className="text-[11px] font-mono">{f.formula}</code>
                  </div>
                  <p className="text-[10px] text-muted-foreground">
                    <span className="font-semibold">Example:</span> {f.example}
                  </p>
                  {f.pyqReference && (
                    <p className="text-[10px] text-orange-700 dark:text-orange-300 mt-1">
                      <Lightbulb className="h-2.5 w-2.5 inline mr-0.5" /> PYQ: {f.pyqReference}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          )}

          {/* ===== IT 2.0 GLOSSARY TAB ===== */}
          {tab === "it" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {itGlossary.map((g) => (
                <Card key={g.term} className="p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className="text-[10px] py-0 font-mono">{g.term}</Badge>
                    <span className="text-[11px] font-semibold">{g.fullForm}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{g.description}</p>
                </Card>
              ))}
            </div>
          )}

          {/* ===== TIMELINE TAB ===== */}
          {tab === "timeline" && (
            <div className="space-y-2">
              {timelineEvents.map((e, i) => (
                <Card key={i} className="p-3 flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <Badge variant="outline" className="text-[10px] py-0 font-mono">{e.date}</Badge>
                      <span className="font-bold text-xs">{e.event}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">{e.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Mock Test Modal */}
      <AnimatePresence>
        {mockTest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={() => setMockTest(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-card border border-border rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto dak-scroll p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" /> Quick Mock Test — 10 Questions
                  </h3>
                  <p className="text-[10px] text-muted-foreground">Random selection from verified 2025 PYQ bank</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button size="sm" variant="outline" onClick={() => setShowAnswers((v) => !v)}>
                    {showAnswers ? "Hide Answers" : "Show Answers"}
                  </Button>
                  <Button size="sm" variant="outline" onClick={generateMock}>
                    <RefreshCw className="h-3 w-3 mr-1" /> New
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setMockTest(null)}>×</Button>
                </div>
              </div>

              <div className="space-y-3">
                {mockTest.map((q, idx) => (
                  <div key={q.id} className="p-3 rounded-md border border-border">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <Badge variant="secondary" className="text-[9px] py-0">Q{idx + 1}</Badge>
                      <Badge className={`text-[9px] py-0 ${CIRCLE_COLORS[q.circle]}`}>{q.circle}</Badge>
                      <Badge variant="outline" className="text-[9px] py-0">{q.year}</Badge>
                      <Badge variant="outline" className="text-[9px] py-0 text-primary">{q.topic}</Badge>
                    </div>
                    <p className="text-xs font-semibold mb-2">{q.question}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mb-2">
                      {q.options.map((opt, i) => {
                        const letter = String.fromCharCode(65 + i);
                        const isCorrect = letter === q.correctAnswer;
                        return (
                          <div
                            key={i}
                            className={`flex items-center gap-2 p-1.5 rounded border text-[11px] ${
                              showAnswers && isCorrect
                                ? "border-green-400 bg-green-50 dark:bg-green-950/30"
                                : "border-border"
                            }`}
                          >
                            <span className="h-4 w-4 rounded-full flex items-center justify-center text-[9px] font-bold bg-muted">
                              {letter}
                            </span>
                            <span>{opt.replace(/^[A-D]\)\s*/, "")}</span>
                          </div>
                        );
                      })}
                    </div>
                    {showAnswers && (
                      <div className="space-y-1.5 mt-2">
                        <div className="p-1.5 rounded bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 text-[11px]">
                          <strong className="text-green-700 dark:text-green-300">Answer: {q.correctAnswer}</strong>
                        </div>
                        <div className="p-1.5 rounded bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 text-[11px]">
                          {q.explanation}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          Source: {q.source}
                          {q.hasDiscrepancy && <span className="text-red-600 ml-1">⚠ {q.discrepancyNote}</span>}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
