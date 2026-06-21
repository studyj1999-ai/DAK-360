"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  TrendingUp,
  Target,
  Zap,
  Award,
  Activity,
  RefreshCw,
  ChevronDown,
  Sparkles,
  Hash,
  FileStack,
  AlertCircle,
  CheckCircle2,
  Clock,
  Flame,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  questions,
  intelligenceMatrix,
  circleIntelligence,
  topicIntelligence,
  intelligenceLogs,
  getTopQuestionsByIntelligence,
  type Question,
} from "@/data/dakOSData";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

type SortKey = "importance" | "frequency" | "difficulty" | "probability" | "combined";

export default function QuestionIntelligence({ onXpEarn }: Props) {
  const [activeView, setActiveView] = useState<"overview" | "matrix" | "top" | "logs">("overview");
  const [sortKey, setSortKey] = useState<SortKey>("combined");
  const [filterExam, setFilterExam] = useState<string>("All");
  const [filterCircle, setFilterCircle] = useState<string>("All");
  const [minImportance, setMinImportance] = useState<number>(0);
  const [expandedQ, setExpandedQ] = useState<string | null>(null);
  const [rescoring, setRescoring] = useState<string | null>(null);
  const [rescoreResult, setRescoreResult] = useState<Record<string, { success: boolean; message: string }>>({});

  const topQuestions = useMemo(() => getTopQuestionsByIntelligence(20), []);

  const filteredQuestions = useMemo(() => {
    return topQuestions
      .filter((q) => {
        if (filterExam !== "All" && !q.examCodes.includes(filterExam)) return false;
        if (filterCircle !== "All" && q.circle !== filterCircle && q.circle !== null) return false;
        if (q.importanceScore < minImportance) return false;
        return true;
      })
      .sort((a, b) => {
        const get = (q: Question) => {
          switch (sortKey) {
            case "importance": return q.importanceScore;
            case "frequency": return q.frequencyScore;
            case "difficulty": return q.difficultyScore || 50;
            case "probability": return q.examProbability;
            case "combined": return (q.importanceScore + q.frequencyScore + q.examProbability) / 3;
          }
        };
        return get(b) - get(a);
      });
  }, [topQuestions, filterExam, filterCircle, minImportance, sortKey]);

  const handleRescore = async (q: Question) => {
    setRescoring(q.id);
    try {
      const res = await fetch("/api/question-intelligence/rescore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: q.id,
          question: q.question,
          explanation: q.explanation,
          referenceSource: q.referenceSource,
          subject: q.subject,
          topic: q.topic,
          examCodes: q.examCodes,
          year: q.year,
          reason: "manual",
          note: "Manual rescore from Question Intelligence UI",
        }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setRescoreResult((prev) => ({
          ...prev,
          [q.id]: {
            success: true,
            message: `Rescored: D=${data.data.scores.difficultyScore} F=${data.data.scores.frequencyScore} I=${data.data.scores.importanceScore} P=${data.data.scores.examProbability}`,
          },
        }));
        onXpEarn(15, `Rescored ${q.id} via AI`);
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      setRescoreResult((prev) => ({
        ...prev,
        [q.id]: { success: false, message: "Rescore failed — try again" },
      }));
    } finally {
      setRescoring(null);
      setTimeout(() => {
        setRescoreResult((prev) => {
          const next = { ...prev };
          delete next[q.id];
          return next;
        });
      }, 5000);
    }
  };

  const scoreColor = (score: number) => {
    if (score >= 85) return "text-red-600 bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900";
    if (score >= 70) return "text-orange-600 bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900";
    if (score >= 50) return "text-amber-600 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900";
    return "text-slate-600 bg-slate-50 dark:bg-slate-950/30 border-slate-200 dark:border-slate-800";
  };

  const stats = useMemo(() => {
    const total = questions.length;
    return {
      total,
      avgImportance: Math.round(questions.reduce((s, q) => s + q.importanceScore, 0) / total),
      avgFrequency: Math.round(questions.reduce((s, q) => s + q.frequencyScore, 0) / total),
      avgProbability: Math.round(questions.reduce((s, q) => s + q.examProbability, 0) / total),
      avgDifficulty: Math.round(questions.reduce((s, q) => s + (q.difficultyScore || 50), 0) / total),
      highPriority: questions.filter((q) => q.importanceScore >= 85).length,
      withCircular: questions.filter((q) => q.sourceCircularId).length,
    };
  }, []);

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card className="p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-900">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg dak-gradient flex items-center justify-center flex-shrink-0">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-sm flex items-center gap-2">
              Question Intelligence Engine
              <Badge variant="outline" className="text-[9px] py-0">
                <Sparkles className="h-2.5 w-2.5 mr-1" /> AI-Powered
              </Badge>
            </h3>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Every question is scored on 4 dimensions (0-100): <strong>Difficulty</strong>, <strong>Frequency</strong>,{" "}
              <strong>Importance</strong>, <strong>Exam Probability</strong>. Scores are AI-computed and auto-updated
              when new circulars arrive. Each question links to its <strong>source rule</strong> and{" "}
              <strong>source circular</strong> for full traceability.
            </p>
          </div>
        </div>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Avg Difficulty", value: stats.avgDifficulty, icon: Activity, color: "text-amber-600" },
          { label: "Avg Frequency", value: stats.avgFrequency, icon: TrendingUp, color: "text-orange-600" },
          { label: "Avg Importance", value: stats.avgImportance, icon: Award, color: "text-red-600" },
          { label: "Avg Probability", value: stats.avgProbability, icon: Target, color: "text-rose-600" },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="p-3 dak-card-hover">
                <div className="flex items-center justify-between mb-1">
                  <Icon className={`h-4 w-4 ${s.color}`} />
                  <span className="text-[10px] font-mono text-muted-foreground">/100</span>
                </div>
                <div className="text-2xl font-bold leading-tight">{s.value}</div>
                <div className="text-[10px] uppercase text-muted-foreground tracking-wide">{s.label}</div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Sub-nav */}
      <div className="flex items-center gap-1.5 border-b border-border overflow-x-auto dak-scroll">
        {[
          { id: "overview" as const, label: "Overview", icon: Activity },
          { id: "matrix" as const, label: "Exam × Circle Matrix", icon: Hash },
          { id: "top" as const, label: "Top Questions", icon: Award },
          { id: "logs" as const, label: "Rescoring Audit", icon: FileStack },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveView(t.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                activeView === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              {activeView === t.id && (
                <motion.div layoutId="qi-tab" className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW VIEW */}
      {activeView === "overview" && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Topic Intelligence Heatmap */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Hash className="h-4 w-4 text-primary" /> Topic Intelligence Heatmap
              </h3>
              <Badge variant="outline" className="text-[10px]">
                {topicIntelligence.length} topics
              </Badge>
            </div>
            <div className="space-y-1.5 max-h-80 overflow-y-auto dak-scroll">
              {topicIntelligence.map((t, i) => (
                <motion.div
                  key={t.topic}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="grid grid-cols-12 gap-2 items-center p-2 rounded-md border border-border hover:bg-muted/30"
                >
                  <div className="col-span-3 text-xs font-semibold truncate">{t.topic}</div>
                  <div className="col-span-2 text-[10px] text-muted-foreground truncate">{t.subject}</div>
                  <div className="col-span-1 text-[10px] text-center font-mono">{t.questionCount}Q</div>
                  <div className="col-span-2">
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] text-muted-foreground w-8">Diff</span>
                      <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full bg-amber-500" style={{ width: `${t.avgDifficulty}%` }} />
                      </div>
                      <span className="text-[9px] font-mono w-6">{t.avgDifficulty}</span>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] text-muted-foreground w-8">Imp</span>
                      <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full bg-red-500" style={{ width: `${t.avgImportance}%` }} />
                      </div>
                      <span className="text-[9px] font-mono w-6">{t.avgImportance}</span>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] text-muted-foreground w-8">Prob</span>
                      <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full bg-orange-500" style={{ width: `${t.avgProbability}%` }} />
                      </div>
                      <span className="text-[9px] font-mono w-6">{t.avgProbability}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Two-column: Circle Intelligence + Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="p-4">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" /> Circle-wise Intelligence
              </h3>
              <div className="space-y-1.5">
                {circleIntelligence.slice(0, 8).map((c, i) => (
                  <motion.div
                    key={c.circleCode}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-center gap-2 p-2 rounded-md border border-border"
                  >
                    <Badge variant="outline" className="text-[10px] py-0 font-mono w-10 justify-center">
                      {c.circleCode}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium truncate">{c.circleName}</div>
                      <div className="text-[10px] text-muted-foreground">
                        {c.questionCount} questions · {c.highPriorityCount} high-priority
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-red-600">{c.avgImportance}</div>
                      <div className="text-[9px] text-muted-foreground">imp</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" /> Intelligence Coverage
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Questions with AI scores</span>
                    <span className="font-mono font-bold">{stats.total}/{stats.total}</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">High-priority (importance ≥ 85)</span>
                    <span className="font-mono font-bold">{stats.highPriority}/{stats.total}</span>
                  </div>
                  <Progress value={(stats.highPriority / stats.total) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Linked to source circular</span>
                    <span className="font-mono font-bold">{stats.withCircular}/{stats.total}</span>
                  </div>
                  <Progress value={(stats.withCircular / stats.total) * 100} className="h-2" />
                </div>
                <div className="pt-2 border-t border-border text-[10px] text-muted-foreground">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                    Scoring model: <code className="font-mono bg-muted px-1 rounded">glm-4-2026-06</code>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3 text-blue-600" />
                    Last bulk rescore: 2026-06-21
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      )}

      {/* MATRIX VIEW */}
      {activeView === "matrix" && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-4">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
              <Hash className="h-4 w-4 text-primary" /> Exam × Intelligence Matrix
            </h3>
            <div className="overflow-x-auto dak-scroll">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="text-left p-2 font-semibold">Exam</th>
                    <th className="text-center p-2 font-semibold">Qs</th>
                    <th className="text-center p-2 font-semibold">Avg Diff</th>
                    <th className="text-center p-2 font-semibold">Avg Freq</th>
                    <th className="text-center p-2 font-semibold">Avg Imp</th>
                    <th className="text-center p-2 font-semibold">Avg Prob</th>
                    <th className="text-left p-2 font-semibold">Top Question</th>
                  </tr>
                </thead>
                <tbody>
                  {intelligenceMatrix.map((cell, i) => (
                    <motion.tr
                      key={cell.examCode}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-border/50 hover:bg-muted/20"
                    >
                      <td className="p-2 font-semibold">{cell.examName}</td>
                      <td className="p-2 text-center font-mono">{cell.questionCount}</td>
                      <td className="p-2 text-center">
                        <Badge variant="outline" className={`text-[10px] py-0 ${scoreColor(cell.avgDifficulty)}`}>
                          {cell.avgDifficulty}
                        </Badge>
                      </td>
                      <td className="p-2 text-center">
                        <Badge variant="outline" className={`text-[10px] py-0 ${scoreColor(cell.avgFrequency)}`}>
                          {cell.avgFrequency}
                        </Badge>
                      </td>
                      <td className="p-2 text-center">
                        <Badge variant="outline" className={`text-[10px] py-0 ${scoreColor(cell.avgImportance)}`}>
                          {cell.avgImportance}
                        </Badge>
                      </td>
                      <td className="p-2 text-center">
                        <Badge variant="outline" className={`text-[10px] py-0 ${scoreColor(cell.avgProbability)}`}>
                          {cell.avgProbability}
                        </Badge>
                      </td>
                      <td className="p-2 text-[10px] text-muted-foreground">
                        {cell.topQuestionText ? (
                          <>
                            <span className="font-mono">{cell.topQuestionId}</span> · {cell.topQuestionText}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      )}

      {/* TOP QUESTIONS VIEW */}
      {activeView === "top" && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          {/* Filters */}
          <Card className="p-3">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="font-semibold text-muted-foreground">Sort by:</span>
              {([
                ["combined", "Combined"],
                ["importance", "Importance"],
                ["frequency", "Frequency"],
                ["difficulty", "Difficulty"],
                ["probability", "Probability"],
              ] as [SortKey, string][]).map(([key, label]) => (
                <Button
                  key={key}
                  variant={sortKey === key ? "default" : "outline"}
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => setSortKey(key)}
                >
                  {label}
                </Button>
              ))}
              <span className="ml-3 font-semibold text-muted-foreground">Min importance:</span>
              <input
                type="range"
                min={0}
                max={95}
                step={5}
                value={minImportance}
                onChange={(e) => setMinImportance(parseInt(e.target.value))}
                className="w-24"
              />
              <span className="font-mono w-8">{minImportance}</span>
            </div>
          </Card>

          {/* Question list */}
          <div className="space-y-2">
            {filteredQuestions.length === 0 && (
              <Card className="p-8 text-center">
                <AlertCircle className="h-8 w-8 mx-auto text-muted-foreground mb-2 opacity-50" />
                <p className="text-sm text-muted-foreground">No questions match your filters.</p>
              </Card>
            )}
            {filteredQuestions.map((q, i) => {
              const isOpen = expandedQ === q.id;
              const combined = Math.round((q.importanceScore + q.frequencyScore + q.examProbability) / 3);
              return (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <Card className="overflow-hidden">
                    <button
                      onClick={() => setExpandedQ(isOpen ? null : q.id)}
                      className="w-full text-left p-3 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Badge variant="secondary" className="text-[9px] py-0 font-mono">#{i + 1}</Badge>
                          <Badge variant="outline" className="text-[9px] py-0 font-mono">{q.id}</Badge>
                          <Badge variant="outline" className="text-[9px] py-0">{q.subject}</Badge>
                          {q.year && <Badge variant="outline" className="text-[9px] py-0">{q.year}</Badge>}
                          {q.sourceCircularNo && (
                            <Badge variant="outline" className="text-[9px] py-0 text-primary border-primary/40">
                              <FileStack className="h-2.5 w-2.5 mr-0.5" /> {q.sourceCircularNo}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <div className="flex items-center gap-1 text-[10px]">
                            <Flame className="h-3 w-3 text-orange-500" />
                            <span className="font-bold font-mono">{combined}</span>
                            <span className="text-muted-foreground">combined</span>
                          </div>
                          <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </div>
                      </div>
                      <p className="text-xs font-semibold leading-snug line-clamp-2">{q.question}</p>
                      {/* Score bars */}
                      <div className="grid grid-cols-4 gap-1.5 mt-2">
                        {[
                          { label: "Diff", val: q.difficultyScore || 50, color: "bg-amber-500" },
                          { label: "Freq", val: q.frequencyScore, color: "bg-orange-500" },
                          { label: "Imp", val: q.importanceScore, color: "bg-red-500" },
                          { label: "Prob", val: q.examProbability, color: "bg-rose-500" },
                        ].map((s) => (
                          <div key={s.label}>
                            <div className="flex justify-between text-[9px] mb-0.5">
                              <span className="text-muted-foreground">{s.label}</span>
                              <span className="font-mono font-bold">{s.val}</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                              <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.val}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </button>

                    {/* Expanded detail */}
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        className="overflow-hidden border-t border-border"
                      >
                        <div className="p-3 space-y-3 bg-muted/10">
                          {/* Source traceability */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                            <div className="p-2 rounded-md border border-border bg-card">
                              <div className="text-[9px] uppercase font-bold text-muted-foreground mb-0.5">Source Rule</div>
                              <div className="font-mono text-[11px]">{q.referenceSource}</div>
                              {q.sourceRuleId && (
                                <div className="text-[10px] text-muted-foreground mt-0.5">Rule ID: {q.sourceRuleId}</div>
                              )}
                            </div>
                            <div className="p-2 rounded-md border border-border bg-card">
                              <div className="text-[9px] uppercase font-bold text-muted-foreground mb-0.5">Source Circular</div>
                              {q.sourceCircularNo ? (
                                <div className="font-mono text-[11px] text-primary">{q.sourceCircularNo}</div>
                              ) : (
                                <div className="text-[10px] text-muted-foreground italic">No specific circular — derived from manual</div>
                              )}
                            </div>
                          </div>

                          {/* Explanation */}
                          <div className="p-2 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                            <div className="text-[9px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1">Explanation</div>
                            <p className="text-xs leading-relaxed">{q.explanation}</p>
                          </div>

                          {/* Scoring metadata */}
                          <div className="flex items-center gap-2 flex-wrap text-[10px] text-muted-foreground">
                            <Badge variant="outline" className="text-[9px] py-0">
                              <Clock className="h-2.5 w-2.5 mr-0.5" /> Scored: {q.lastScoredAt?.slice(0, 10)}
                            </Badge>
                            <Badge variant="outline" className="text-[9px] py-0">
                              Model: <code className="font-mono ml-1">{q.scoringModel}</code>
                            </Badge>
                            <Badge variant="outline" className="text-[9px] py-0">v{q.scoringVersion}</Badge>
                            <Badge variant="outline" className="text-[9px] py-0">
                              Exams: {q.examCodes.join(", ")}
                            </Badge>
                          </div>

                          {/* Rescore button */}
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleRescore(q)}
                              disabled={rescoring === q.id}
                              className="h-7 text-xs"
                            >
                              {rescoring === q.id ? (
                                <>
                                  <RefreshCw className="h-3 w-3 mr-1 animate-spin" /> Rescoring...
                                </>
                              ) : (
                                <>
                                  <RefreshCw className="h-3 w-3 mr-1" /> AI Rescore
                                </>
                              )}
                            </Button>
                            {rescoreResult[q.id] && (
                              <span
                                className={`text-[10px] flex items-center gap-1 ${
                                  rescoreResult[q.id].success ? "text-green-600" : "text-red-600"
                                }`}
                              >
                                {rescoreResult[q.id].success ? (
                                  <CheckCircle2 className="h-3 w-3" />
                                ) : (
                                  <AlertCircle className="h-3 w-3" />
                                )}
                                {rescoreResult[q.id].message}
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* LOGS VIEW */}
      {activeView === "logs" && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <FileStack className="h-4 w-4 text-primary" /> Rescoring Audit Trail
              </h3>
              <Badge variant="outline" className="text-[10px]">
                {intelligenceLogs.length} events
              </Badge>
            </div>
            <div className="space-y-2 max-h-[500px] overflow-y-auto dak-scroll">
              {intelligenceLogs.map((log, i) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={`p-3 rounded-md border ${
                    log.reason === "new_circular"
                      ? "border-orange-300 bg-orange-50/50 dark:bg-orange-950/20"
                      : log.reason === "manual"
                      ? "border-blue-300 bg-blue-50/50 dark:bg-blue-950/20"
                      : "border-border"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Badge variant="outline" className="text-[9px] py-0 font-mono">{log.questionId}</Badge>
                      <Badge
                        variant="secondary"
                        className={`text-[9px] py-0 ${
                          log.reason === "new_circular"
                            ? "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300"
                            : log.reason === "manual"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
                            : "bg-slate-100 text-slate-700 dark:bg-slate-900/40 dark:text-slate-300"
                        }`}
                      >
                        {log.reason.replace(/_/g, " ")}
                      </Badge>
                      {log.triggerCircularNo && (
                        <Badge variant="outline" className="text-[9px] py-0 text-primary border-primary/40">
                          <FileStack className="h-2.5 w-2.5 mr-0.5" /> {log.triggerCircularNo}
                        </Badge>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground flex-shrink-0">
                      {new Date(log.scoredAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  {/* Score snapshot */}
                  <div className="grid grid-cols-4 gap-1.5 mb-2">
                    {[
                      { label: "Diff", val: log.difficultyScore },
                      { label: "Freq", val: log.frequencyScore },
                      { label: "Imp", val: log.importanceScore },
                      { label: "Prob", val: log.examProbability },
                    ].map((s) => (
                      <div key={s.label} className="text-center p-1 rounded bg-muted/40">
                        <div className="text-[9px] text-muted-foreground">{s.label}</div>
                        <div className="text-xs font-bold font-mono">{s.val}</div>
                      </div>
                    ))}
                  </div>
                  {log.note && (
                    <p className="text-[11px] text-muted-foreground italic">{log.note}</p>
                  )}
                  <div className="text-[9px] text-muted-foreground mt-1 flex items-center gap-2">
                    <span>Model: <code className="font-mono">{log.scoringModel}</code></span>
                    <span>·</span>
                    <span>v{log.scoringVersion}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
