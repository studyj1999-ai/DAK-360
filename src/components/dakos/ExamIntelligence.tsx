"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Trophy,
  Brain,
  TrendingUp,
  Target,
  Filter,
  ChevronDown,
  Award,
  Users,
  Sparkles,
  Hash,
  Calendar,
  Zap,
  Activity,
  BookOpen,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  exams,
  questions,
  type Exam,
  type Question,
} from "@/data/dakOSData";
import QuestionIntelligence from "./QuestionIntelligence";
import StudyMaterials from "./StudyMaterials";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

type View = "exams" | "pyq" | "mock" | "analytics" | "intelligence" | "materials";

export default function ExamIntelligence({ onXpEarn }: Props) {
  const [view, setView] = useState<View>("exams");
  const [activeExam, setActiveExam] = useState<string | null>(exams[0].id);
  const [expandedPaper, setExpandedPaper] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Exam Intelligence</h1>
            <Badge variant="outline" className="text-[10px] py-0">SYSTEM 3</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            9 exams · PYQ repository · topic weightage · AI mock generation
          </p>
        </div>
      </header>

      {/* Sub-nav */}
      <div className="flex items-center gap-1.5 border-b border-border overflow-x-auto dak-scroll">
        {[
          { id: "exams" as View, label: "Exam Catalog", icon: GraduationCap },
          { id: "pyq" as View, label: "PYQ Repository", icon: Trophy },
          { id: "mock" as View, label: "Mock Test", icon: Brain },
          { id: "analytics" as View, label: "Topic Analytics", icon: TrendingUp },
          { id: "intelligence" as View, label: "Question Intelligence", icon: Activity },
          { id: "materials" as View, label: "Study Materials", icon: BookOpen },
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
                <motion.div layoutId="exam-tab" className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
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
          transition={{ duration: 0.2 }}
        >
          {view === "exams" && (
            <ExamsCatalog
              activeExam={activeExam}
              setActiveExam={setActiveExam}
              expandedPaper={expandedPaper}
              setExpandedPaper={setExpandedPaper}
              onXpEarn={onXpEarn}
            />
          )}
          {view === "pyq" && <PYQRepository />}
          {view === "mock" && <MockTestRunner onXpEarn={onXpEarn} />}
          {view === "analytics" && <TopicAnalytics />}
          {view === "intelligence" && <QuestionIntelligence onXpEarn={onXpEarn} />}
          {view === "materials" && <StudyMaterials />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// EXAMS CATALOG
// ============================================================================

function ExamsCatalog({ activeExam, setActiveExam, expandedPaper, setExpandedPaper, onXpEarn }: {
  activeExam: string | null;
  setActiveExam: (s: string | null) => void;
  expandedPaper: string | null;
  setExpandedPaper: (s: string | null) => void;
  onXpEarn: (amount: number, reason?: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
        {exams.map((exam, i) => (
          <motion.button
            key={exam.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => {
              setActiveExam(exam.id);
              setExpandedPaper(null);
              onXpEarn(3, `Viewed ${exam.shortName} details`);
            }}
            className={`text-left transition-all ${activeExam === exam.id ? "ring-2 ring-primary/40" : ""}`}
          >
            <Card className="p-3 h-full dak-card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 h-12 w-12 rounded-bl-full opacity-15" style={{ backgroundColor: exam.color }} />
              <div className="text-xl mb-1">{exam.icon}</div>
              <div className="font-bold text-xs leading-tight">{exam.shortName}</div>
              <div className="text-[9px] text-muted-foreground mt-0.5 line-clamp-1">{exam.fullName.slice(0, 35)}...</div>
              <Badge variant="outline" className="text-[9px] mt-1 py-0">{exam.difficulty}</Badge>
            </Card>
          </motion.button>
        ))}
      </div>

      {activeExam && (() => {
        const exam = exams.find((e) => e.id === activeExam) as Exam;
        return (
          <Card className="overflow-hidden border-2 border-primary/30">
            <div className="p-5 text-white" style={{ background: `linear-gradient(135deg, ${exam.color}, ${exam.color}cc)` }}>
              <div className="flex items-start gap-3 flex-wrap">
                <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl">{exam.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Badge variant="outline" className="bg-white/20 text-white border-white/30">{exam.code}</Badge>
                    <Badge variant="outline" className="bg-white/20 text-white border-white/30">{exam.difficulty}</Badge>
                    <Badge variant="outline" className="bg-white/20 text-white border-white/30">Vacancies: {exam.vacancies2025}</Badge>
                  </div>
                  <h2 className="text-xl font-bold">{exam.fullName}</h2>
                  <p className="text-white/90 text-xs mt-1.5">{exam.description}</p>
                </div>
              </div>
            </div>
            <div className="p-5 space-y-4">
              {/* Exam Pattern */}
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5 text-primary" /> Exam Pattern
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {[
                    { label: "Papers", value: exam.examPattern.papers },
                    { label: "Questions", value: exam.examPattern.questions },
                    { label: "Duration", value: exam.examPattern.duration },
                    { label: "Max Marks", value: exam.examPattern.maxMarks },
                    { label: "Negative", value: exam.examPattern.negativeMarking },
                  ].map((p) => (
                    <div key={p.label} className="rounded-lg border border-border bg-muted/30 p-2.5">
                      <div className="text-[9px] uppercase tracking-wide text-muted-foreground">{p.label}</div>
                      <div className="text-xs font-bold mt-0.5">{p.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Eligibility & Salary */}
              <div className="grid sm:grid-cols-3 gap-2">
                <div className="rounded-lg border border-border p-3 sm:col-span-1">
                  <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-1">Eligibility</div>
                  <p className="text-xs leading-relaxed">{exam.eligibility}</p>
                </div>
                <div className="rounded-lg border-2 border-green-300 dark:border-green-900/50 bg-green-50/50 dark:bg-green-950/20 p-3">
                  <div className="text-[10px] uppercase font-semibold text-green-700 dark:text-green-300 mb-1">Salary</div>
                  <div className="font-bold text-sm text-green-900 dark:text-green-100">{exam.salary}</div>
                </div>
                <div className="rounded-lg border-2 border-blue-300 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/20 p-3">
                  <div className="text-[10px] uppercase font-semibold text-blue-700 dark:text-blue-300 mb-1">Next Career Step</div>
                  <div className="font-bold text-sm text-blue-900 dark:text-blue-100">{exam.careerNext}</div>
                </div>
              </div>

              {/* Syllabus */}
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-primary" /> Detailed Syllabus ({exam.syllabus.length} papers)
                </h3>
                <div className="space-y-2">
                  {exam.syllabus.map((paper, pIdx) => {
                    const id = `${exam.id}-${pIdx}`;
                    const isOpen = expandedPaper === id;
                    return (
                      <div key={pIdx} className="rounded-lg border border-border overflow-hidden">
                        <button
                          onClick={() => setExpandedPaper(isOpen ? null : id)}
                          className="w-full flex items-center justify-between p-3 hover:bg-muted/40 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary">{paper.weightage}</Badge>
                            <span className="font-semibold text-xs">{paper.paper}</span>
                          </div>
                          <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-3 pt-1 grid gap-2 sm:grid-cols-2">
                                {paper.topics.map((topic, tIdx) => (
                                  <div key={tIdx} className="rounded-lg bg-muted/40 p-2.5 border border-border/50">
                                    <div className="flex items-center justify-between mb-1.5">
                                      <div className="font-semibold text-xs flex items-center gap-1.5">
                                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: exam.color }} />
                                        {topic.name}
                                      </div>
                                      <Badge variant="outline" className="text-[9px] py-0">{topic.weightagePercent}%</Badge>
                                    </div>
                                    <ul className="space-y-0.5 text-[11px] text-muted-foreground">
                                      {topic.subtopics.map((sub, sIdx) => (
                                        <li key={sIdx} className="flex items-start gap-1">
                                          <span className="text-primary mt-0.5">›</span>
                                          <span>{sub}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Topic Weightage */}
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-primary" /> Topic Weightage & Trend Analysis
                </h3>
                <div className="space-y-1.5">
                  {exam.topicWeightage.map((t, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-32 text-xs font-medium text-right">{t.topic}</div>
                      <div className="flex-1">
                        <div className="h-5 rounded-full bg-muted/40 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${t.weightage}%` }}
                            transition={{ delay: i * 0.05, duration: 0.5 }}
                            className="h-full rounded-full flex items-center justify-end pr-2"
                            style={{ background: `linear-gradient(90deg, ${exam.color}, ${exam.color}cc)` }}
                          >
                            <span className="text-[10px] font-bold text-white">{t.weightage}%</span>
                          </motion.div>
                        </div>
                      </div>
                      <div className="w-12 text-[10px] flex items-center gap-0.5">
                        {t.trend === "up" && <span className="text-green-600">↗ Up</span>}
                        {t.trend === "down" && <span className="text-red-600">↘ Down</span>}
                        {t.trend === "stable" && <span className="text-muted-foreground">→ Stable</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        );
      })()}
    </div>
  );
}

// ============================================================================
// PYQ REPOSITORY
// ============================================================================

function PYQRepository() {
  const [examFilter, setExamFilter] = useState<string>("All");
  const [yearFilter, setYearFilter] = useState<number | "All">("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      const matchExam = examFilter === "All" || q.examCodes.includes(examFilter);
      const matchYear = yearFilter === "All" || q.year === yearFilter;
      return matchExam && matchYear;
    });
  }, [examFilter, yearFilter]);

  const years = Array.from(new Set(questions.map((q) => q.year))).sort((a, b) => b - a);

  return (
    <div className="space-y-3">
      {/* Stats */}
      <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
        {[
          { label: "Total PYQs", value: questions.length, icon: Trophy },
          { label: "Exams Covered", value: exams.length, icon: GraduationCap },
          { label: "Years", value: years.length, icon: Calendar },
          { label: "Avg Importance", value: `${Math.round(questions.reduce((s, q) => s + q.importanceScore, 0) / questions.length)}%`, icon: Sparkles },
          { label: "High-Freq", value: questions.filter((q) => q.frequencyScore > 80).length, icon: Zap },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-3 text-center">
              <Icon className="h-3.5 w-3.5 mx-auto mb-1 text-primary" />
              <div className="text-lg font-bold leading-tight">{s.value}</div>
              <div className="text-[9px] uppercase text-muted-foreground">{s.label}</div>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="p-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-semibold">Exam:</span>
            <Button variant={examFilter === "All" ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setExamFilter("All")}>All</Button>
            {exams.slice(0, 6).map((e) => (
              <Button key={e.code} variant={examFilter === e.code ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setExamFilter(e.code)}>
                {e.shortName}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-semibold">Year:</span>
            <Button variant={yearFilter === "All" ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setYearFilter("All")}>All</Button>
            {years.map((y) => (
              <Button key={y} variant={yearFilter === y ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setYearFilter(y)}>
                {y}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Question Cards */}
      <div className="space-y-2">
        {filtered.map((q, i) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <Card className="overflow-hidden">
              <button
                onClick={() => setExpanded(expanded === q.id ? null : q.id)}
                className="w-full text-left p-3 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge variant="secondary" className="text-[9px] py-0 font-mono">{q.id}</Badge>
                    {q.examCodes.slice(0, 3).map((e) => (
                      <Badge key={e} variant="outline" className="text-[9px] py-0">{e}</Badge>
                    ))}
                    <Badge variant="outline" className="text-[9px] py-0"><Calendar className="h-2.5 w-2.5 mr-0.5" />{q.year}</Badge>
                    <Badge variant="outline" className="text-[9px] py-0">{q.difficulty}</Badge>
                    <Badge variant="outline" className="text-[9px] py-0 text-primary">{q.subject}</Badge>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform flex-shrink-0 ${expanded === q.id ? "rotate-180" : ""}`} />
                </div>
                <p className="font-semibold text-sm leading-snug">{q.question}</p>
                <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1"><Hash className="h-2.5 w-2.5" /> {q.topic}</span>
                  <span className="flex items-center gap-1"><Sparkles className="h-2.5 w-2.5" /> {q.examProbability}% exam probability</span>
                  <span className="flex items-center gap-1"><TrendingUp className="h-2.5 w-2.5" /> {q.frequencyScore} freq</span>
                </div>
              </button>
              <AnimatePresence>
                {expanded === q.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-3 pt-1 border-t border-border space-y-2">
                      {q.questionType === "mcq" && (
                        <div className="grid grid-cols-2 gap-1.5">
                          {q.options.map((opt, idx) => (
                            <div
                              key={idx}
                              className={`flex items-center gap-2 p-2 rounded-md border text-xs ${
                                idx === q.correctAnswer
                                  ? "border-green-400 bg-green-50 dark:bg-green-950/30 text-green-800 dark:text-green-100"
                                  : "border-border"
                              }`}
                            >
                              <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                idx === q.correctAnswer ? "bg-green-500 text-white" : "bg-muted"
                              }`}>
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span>{opt}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="p-2.5 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                        <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1">Explanation</div>
                        <p className="text-xs leading-relaxed">{q.explanation}</p>
                      </div>
                      <div className="p-2 rounded-md bg-orange-50/50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900">
                        <div className="text-[10px] uppercase font-bold text-orange-700 dark:text-orange-300 mb-0.5">Source Citation</div>
                        <p className="text-[11px]">
                          <strong>{q.referenceSource}</strong>
                          {q.sourceRuleId && <> · Rule ID: <code className="bg-muted px-1 rounded">{q.sourceRuleId}</code></>}
                          {q.sourceManualCode && <> · Manual: <code className="bg-muted px-1 rounded">{q.sourceManualCode}</code></>}
                          {q.sourceCircularNo && (
                            <>
                              {" "}· <span className="text-primary">Source Circular: <code className="bg-primary/10 px-1 rounded text-primary">{q.sourceCircularNo}</code></span>
                            </>
                          )}
                        </p>
                      </div>
                      {/* NEW: Question Intelligence scores */}
                      <div className="p-2.5 rounded-md bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border border-orange-200 dark:border-orange-900">
                        <div className="text-[10px] uppercase font-bold text-orange-700 dark:text-orange-300 mb-1.5 flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> Question Intelligence
                          <span className="ml-auto text-[9px] font-normal text-muted-foreground">
                            AI: <code className="font-mono">{q.scoringModel || "glm-4-2026-06"}</code>
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { label: "Difficulty", val: q.difficultyScore || 50, color: "bg-amber-500" },
                            { label: "Frequency", val: q.frequencyScore, color: "bg-orange-500" },
                            { label: "Importance", val: q.importanceScore, color: "bg-red-500" },
                            { label: "Probability", val: q.examProbability, color: "bg-rose-500" },
                          ].map((s) => (
                            <div key={s.label}>
                              <div className="flex justify-between text-[9px] mb-0.5">
                                <span className="text-muted-foreground">{s.label}</span>
                                <span className="font-mono font-bold">{s.val}</span>
                              </div>
                              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${s.color}`}
                                  style={{ width: `${s.val}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                        {q.lastScoredAt && (
                          <div className="text-[9px] text-muted-foreground mt-1.5 flex items-center gap-1">
                            <Calendar className="h-2.5 w-2.5" />
                            Last scored: {q.lastScoredAt.slice(0, 10)}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {q.tags.map((t) => (
                          <Badge key={t} variant="outline" className="text-[9px] py-0">#{t}</Badge>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// MOCK TEST RUNNER
// ============================================================================

function MockTestRunner({ onXpEarn }: { onXpEarn: (amount: number, reason?: string) => void }) {
  const [phase, setPhase] = useState<"setup" | "active" | "result">("setup");
  const [selectedExam, setSelectedExam] = useState<string>("All");
  const [testQs, setTestQs] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const startTest = () => {
    const pool = selectedExam === "All" ? questions : questions.filter((q) => q.examCodes.includes(selectedExam));
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
    setTestQs(shuffled);
    setAnswers(new Array(shuffled.length).fill(null));
    setCurrentIdx(0);
    setShowExplanation(false);
    setPhase("active");
  };

  const selectAnswer = (idx: number) => {
    if (showExplanation) return;
    const next = [...answers];
    next[currentIdx] = idx;
    setAnswers(next);
    setShowExplanation(true);
  };

  const next = () => {
    if (currentIdx < testQs.length - 1) {
      setCurrentIdx((i) => i + 1);
      setShowExplanation(answers[currentIdx + 1] !== null);
    } else {
      const correct = answers.reduce((acc, a, i) => acc + (a === testQs[i]?.correctAnswer ? 1 : 0), 0);
      const xpEarned = correct * 15 + (correct === testQs.length ? 50 : 0);
      onXpEarn(xpEarned, `Mock test: ${correct}/${testQs.length} correct`);
      setPhase("result");
    }
  };

  if (phase === "setup") {
    return (
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-sm">Mock Test Generator</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-4">
          AI-curated MCQs from the PYQ repository. Choose an exam focus and start your test.
        </p>
        <div className="mb-4">
          <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-2">Exam Focus</div>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-1.5">
            <Button variant={selectedExam === "All" ? "default" : "outline"} size="sm" className="text-xs h-8" onClick={() => setSelectedExam("All")}>All</Button>
            {exams.slice(0, 8).map((e) => (
              <Button key={e.code} variant={selectedExam === e.code ? "default" : "outline"} size="sm" className="text-xs h-8" onClick={() => setSelectedExam(e.code)}>
                {e.shortName}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="rounded-md bg-muted/40 p-2 text-center">
            <div className="text-xl font-bold text-primary">{selectedExam === "All" ? questions.length : questions.filter((q) => q.examCodes.includes(selectedExam)).length}</div>
            <div className="text-[9px] uppercase text-muted-foreground">Available</div>
          </div>
          <div className="rounded-md bg-muted/40 p-2 text-center">
            <div className="text-xl font-bold text-primary">10</div>
            <div className="text-[9px] uppercase text-muted-foreground">Per Test</div>
          </div>
          <div className="rounded-md bg-muted/40 p-2 text-center">
            <div className="text-xl font-bold text-primary">+15 XP</div>
            <div className="text-[9px] uppercase text-muted-foreground">Per Correct</div>
          </div>
        </div>
        <Button onClick={startTest} className="w-full" size="lg">
          <Brain className="h-4 w-4 mr-2" /> Start Mock Test
        </Button>
      </Card>
    );
  }

  if (phase === "result") {
    const correct = answers.reduce((acc, a, i) => acc + (a === testQs[i]?.correctAnswer ? 1 : 0), 0);
    const pct = Math.round((correct / testQs.length) * 100);
    return (
      <Card className={`p-6 text-center border-2 ${pct >= 80 ? "border-green-400" : pct >= 50 ? "border-yellow-400" : "border-red-400"}`}>
        <Trophy className="h-12 w-12 mx-auto text-primary mb-2" />
        <h2 className="text-2xl font-bold">{pct >= 80 ? "Excellent!" : pct >= 50 ? "Good Effort!" : "Keep Practicing!"}</h2>
        <div className="text-5xl font-extrabold text-primary my-2">
          {correct}<span className="text-xl text-muted-foreground">/{testQs.length}</span>
        </div>
        <div className="text-lg font-bold mb-4">{pct}% accuracy</div>
        <Button onClick={() => setPhase("setup")}>
          <Brain className="h-4 w-4 mr-2" /> Take Another Test
        </Button>
      </Card>
    );
  }

  const q = testQs[currentIdx];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setPhase("setup")} className="h-7 text-xs">Exit</Button>
          <Badge variant="secondary" className="text-[10px]">
            <Brain className="h-2.5 w-2.5 mr-1" /> Q {currentIdx + 1} of {testQs.length}
          </Badge>
          <Badge variant="outline" className="text-[10px]">{q.subject}</Badge>
        </div>
        <Badge variant="outline" className="text-[10px]">{q.difficulty}</Badge>
      </div>

      <Progress value={((currentIdx + 1) / testQs.length) * 100} className="h-1.5" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
        >
          <Card className="p-5">
            <div className="flex items-center gap-1.5 mb-3 flex-wrap">
              <Badge variant="outline" className="text-[9px] py-0 font-mono">{q.id}</Badge>
              <Badge variant="outline" className="text-[9px] py-0">{q.topic}</Badge>
            </div>
            <h2 className="font-semibold text-sm md:text-base mb-4 leading-relaxed">{q.question}</h2>
            <div className="space-y-1.5">
              {q.options.map((opt, idx) => {
                const isCorrect = idx === q.correctAnswer;
                const isSelected = answers[currentIdx] === idx;
                let style = "border-border hover:border-primary/40 hover:bg-primary/5";
                if (showExplanation) {
                  if (isCorrect) style = "border-green-400 bg-green-50 dark:bg-green-950/30";
                  else if (isSelected) style = "border-red-400 bg-red-50 dark:bg-red-950/30";
                  else style = "border-border opacity-60";
                }
                return (
                  <button
                    key={idx}
                    onClick={() => selectAnswer(idx)}
                    disabled={showExplanation}
                    className={`w-full text-left p-3 rounded-lg border-2 transition-all flex items-center gap-2.5 ${style}`}
                  >
                    <span className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      showExplanation && isCorrect ? "bg-green-500 text-white" :
                      showExplanation && isSelected && !isCorrect ? "bg-red-500 text-white" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {showExplanation && isCorrect ? "✓" :
                       showExplanation && isSelected && !isCorrect ? "✗" :
                       String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm">{opt}</span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900"
                >
                  <div className="font-semibold text-[10px] uppercase text-blue-700 dark:text-blue-300 mb-1">Explanation</div>
                  <p className="text-xs leading-relaxed">{q.explanation}</p>
                  <div className="mt-2 text-[10px] text-orange-700 dark:text-orange-300">
                    <strong>Source:</strong> {q.referenceSource}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-end">
        <Button onClick={next} disabled={!showExplanation}>
          {currentIdx === testQs.length - 1 ? "Finish Test" : "Next Question"}
        </Button>
      </div>
    </div>
  );
}

// ============================================================================
// TOPIC ANALYTICS
// ============================================================================

function TopicAnalytics() {
  // Aggregate question frequency by topic across all exams
  const topicStats = useMemo(() => {
    const map = new Map<string, { count: number; avgImportance: number; avgProb: number }>();
    questions.forEach((q) => {
      const cur = map.get(q.topic) || { count: 0, avgImportance: 0, avgProb: 0 };
      cur.count += 1;
      cur.avgImportance += q.importanceScore;
      cur.avgProb += q.examProbability;
      map.set(q.topic, cur);
    });
    return Array.from(map.entries())
      .map(([topic, s]) => ({
        topic,
        count: s.count,
        avgImportance: Math.round(s.avgImportance / s.count),
        avgProb: Math.round(s.avgProb / s.count),
      }))
      .sort((a, b) => b.count - a.count);
  }, []);

  const maxCount = Math.max(...topicStats.map((t) => t.count));

  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">Topic Frequency Across Question Bank</h3>
        </div>
        <div className="space-y-1.5">
          {topicStats.map((t, i) => (
            <motion.div
              key={t.topic}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2"
            >
              <div className="w-28 text-xs font-medium text-right truncate">{t.topic}</div>
              <div className="flex-1">
                <div className="h-6 rounded bg-muted/40 overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(t.count / maxCount) * 100}%` }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    className="h-full rounded dak-gradient flex items-center justify-end pr-2"
                  >
                    <span className="text-[10px] font-bold text-white">{t.count}</span>
                  </motion.div>
                </div>
              </div>
              <div className="w-20 text-[10px] text-muted-foreground">
                Imp: <strong>{t.avgImportance}%</strong>
              </div>
              <div className="w-20 text-[10px] text-muted-foreground">
                Prob: <strong>{t.avgProb}%</strong>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="font-bold text-sm mb-2 flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" /> Exam-Topic Coverage Matrix
        </h3>
        <div className="overflow-x-auto dak-scroll">
          <table className="w-full text-[10px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-1.5 font-semibold">Exam</th>
                <th className="text-left p-1.5 font-semibold">Total Qs</th>
                <th className="text-left p-1.5 font-semibold">Avg Difficulty</th>
                <th className="text-left p-1.5 font-semibold">Avg Frequency</th>
                <th className="text-left p-1.5 font-semibold">Coverage</th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam) => {
                const eq = questions.filter((q) => q.examCodes.includes(exam.code));
                const avgDiff = eq.length > 0 ? eq.reduce((s, q) => s + (q.difficulty === "easy" ? 1 : q.difficulty === "medium" ? 2 : 3), 0) / eq.length : 0;
                const avgFreq = eq.length > 0 ? Math.round(eq.reduce((s, q) => s + q.frequencyScore, 0) / eq.length) : 0;
                const coverage = Math.min(100, Math.round((eq.length / 30) * 100));
                return (
                  <tr key={exam.code} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="p-1.5">
                      <div className="flex items-center gap-1">
                        <span>{exam.icon}</span>
                        <span className="font-semibold">{exam.shortName}</span>
                      </div>
                    </td>
                    <td className="p-1.5 font-mono">{eq.length}</td>
                    <td className="p-1.5">
                      <Badge variant="outline" className={`text-[9px] py-0 ${avgDiff < 1.5 ? "text-green-600 border-green-300" : avgDiff < 2.5 ? "text-yellow-600 border-yellow-300" : "text-red-600 border-red-300"}`}>
                        {avgDiff < 1.5 ? "Easy" : avgDiff < 2.5 ? "Medium" : "Hard"}
                      </Badge>
                    </td>
                    <td className="p-1.5 font-mono">{avgFreq}%</td>
                    <td className="p-1.5">
                      <div className="w-24 h-2 rounded-full bg-muted/40 overflow-hidden">
                        <div className="h-full rounded-full dak-gradient" style={{ width: `${coverage}%` }} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
