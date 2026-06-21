"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  ChevronDown,
  Users,
  Clock,
  Award,
  TrendingUp,
  BookOpen,
  CheckCircle2,
  Briefcase,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { postalExams, type PostalExam } from "@/data/postalData";
import { useToast } from "@/hooks/use-toast";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

const difficultyColors: Record<PostalExam["difficulty"], string> = {
  Beginner: "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300",
  Intermediate: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300",
  Advanced: "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
  "Highly Competitive": "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
};

export default function ExamHub({ onXpEarn }: Props) {
  const [expandedExam, setExpandedExam] = useState<string | null>(postalExams[0].id);
  const { toast } = useToast();

  const toggle = (id: string) => {
    setExpandedQuiz(null);
    if (expandedExam === id) {
      setExpandedExam(null);
    } else {
      setExpandedExam(id);
      onXpEarn(5, "Exploring exam syllabus");
    }
  };

  const [expandedQuiz, setExpandedQuiz] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Exam Hub</h1>
            <p className="text-sm text-muted-foreground">
              Complete details for all 6 India Post departmental exams — syllabus, pattern,
              eligibility, and salary.
            </p>
          </div>
        </div>
      </header>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {postalExams.map((exam, i) => (
          <motion.button
            key={exam.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => toggle(exam.id)}
            className={`text-left transition-all ${
              expandedExam === exam.id ? "ring-2 ring-primary/40" : ""
            }`}
          >
            <Card className="p-5 h-full dak-card-hover relative overflow-hidden">
              <div
                className="absolute top-0 right-0 h-20 w-20 rounded-bl-full opacity-15"
                style={{ backgroundColor: exam.color }}
              />
              <div className="flex items-start justify-between mb-3 relative">
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center text-2xl shadow-md"
                  style={{ backgroundColor: `${exam.color}20` }}
                >
                  {exam.icon}
                </div>
                <Badge className={difficultyColors[exam.difficulty]} variant="secondary">
                  {exam.difficulty}
                </Badge>
              </div>
              <h3 className="font-bold text-base mb-1">{exam.name}</h3>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                {exam.fullName}
              </p>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-1.5">
                  <Briefcase className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">Salary:</span>
                  <span className="font-semibold">{exam.salary.split("(")[0]}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">Vacancies:</span>
                  <span className="font-semibold">{exam.vacancies2024}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">Next:</span>
                  <span className="font-semibold">{exam.careerNext}</span>
                </div>
              </div>
            </Card>
          </motion.button>
        ))}
      </div>

      {/* Expanded Exam Detail */}
      <AnimatePresence mode="wait">
        {expandedExam && (
          <motion.div
            key={expandedExam}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {(() => {
              const exam = postalExams.find((e) => e.id === expandedExam);
              if (!exam) return null;
              return (
                <Card className="overflow-hidden border-2 border-primary/30">
                  {/* Header strip */}
                  <div
                    className="p-6 text-white"
                    style={{
                      background: `linear-gradient(135deg, ${exam.color}, ${exam.color}cc)`,
                    }}
                  >
                    <div className="flex items-start gap-4 flex-wrap">
                      <div className="h-16 w-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-4xl">
                        {exam.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                            {exam.code}
                          </Badge>
                          <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                            {exam.difficulty}
                          </Badge>
                        </div>
                        <h2 className="text-2xl font-bold">{exam.fullName}</h2>
                        <p className="text-white/90 text-sm mt-2 leading-relaxed">
                          {exam.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-6">
                    {/* Exam Pattern */}
                    <div>
                      <h3 className="font-bold mb-3 flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        Exam Pattern
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {[
                          { label: "Papers", value: exam.examPattern.papers, icon: BookOpen },
                          { label: "Questions", value: exam.examPattern.questions, icon: Award },
                          { label: "Duration", value: exam.examPattern.duration, icon: Clock },
                          { label: "Max Marks", value: exam.examPattern.maxMarks, icon: TrendingUp },
                          { label: "Qualifying", value: exam.examPattern.qualifying, icon: CheckCircle2 },
                        ].map((p) => {
                          const Icon = p.icon;
                          return (
                            <div
                              key={p.label}
                              className="rounded-lg border border-border bg-muted/30 p-3"
                            >
                              <Icon className="h-4 w-4 text-primary mb-1" />
                              <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                                {p.label}
                              </div>
                              <div className="text-xs font-bold mt-0.5">{p.value}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Eligibility */}
                    <div>
                      <h3 className="font-bold mb-2 flex items-center gap-2">
                        <Users className="h-4 w-4 text-primary" />
                        Eligibility Criteria
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed bg-muted/30 p-4 rounded-lg border border-border">
                        {exam.eligibility}
                      </p>
                    </div>

                    {/* Syllabus */}
                    <div>
                      <h3 className="font-bold mb-3 flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-primary" />
                        Detailed Syllabus
                      </h3>
                      <div className="space-y-3">
                        {exam.syllabus.map((paper, pIdx) => (
                          <div
                            key={pIdx}
                            className="rounded-lg border border-border overflow-hidden"
                          >
                            <div
                              className="flex items-center justify-between p-3 cursor-pointer hover:bg-muted/40 transition-colors"
                              onClick={() =>
                                setExpandedQuiz(
                                  expandedQuiz === `${exam.id}-${pIdx}` ? null : `${exam.id}-${pIdx}`
                                )
                              }
                            >
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="bg-primary/10 text-primary">
                                  {paper.weightage}
                                </Badge>
                                <span className="font-semibold text-sm">{paper.paper}</span>
                              </div>
                              <ChevronDown
                                className={`h-4 w-4 transition-transform ${
                                  expandedQuiz === `${exam.id}-${pIdx}` ? "rotate-180" : ""
                                }`}
                              />
                            </div>
                            <AnimatePresence>
                              {expandedQuiz === `${exam.id}-${pIdx}` && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="p-4 pt-2 grid gap-3 sm:grid-cols-2">
                                    {paper.topics.map((topic, tIdx) => (
                                      <div
                                        key={tIdx}
                                        className="rounded-lg bg-muted/40 p-3 border border-border/50"
                                      >
                                        <div className="font-semibold text-sm mb-2 flex items-center gap-2">
                                          <span
                                            className="h-2 w-2 rounded-full"
                                            style={{ backgroundColor: exam.color }}
                                          />
                                          {topic.name}
                                        </div>
                                        <ul className="space-y-1 text-xs text-muted-foreground">
                                          {topic.subtopics.map((sub, sIdx) => (
                                            <li key={sIdx} className="flex items-start gap-1.5">
                                              <CheckCircle2 className="h-3 w-3 mt-0.5 text-primary flex-shrink-0" />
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
                        ))}
                      </div>
                    </div>

                    {/* Salary & Career */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="rounded-lg border-2 border-green-200 dark:border-green-900/50 bg-green-50/50 dark:bg-green-950/20 p-4">
                        <div className="text-xs uppercase font-semibold text-green-700 dark:text-green-300 mb-1">
                          Pay & Salary
                        </div>
                        <div className="text-lg font-bold text-green-900 dark:text-green-100">
                          {exam.salary}
                        </div>
                      </div>
                      <div className="rounded-lg border-2 border-blue-200 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/20 p-4">
                        <div className="text-xs uppercase font-semibold text-blue-700 dark:text-blue-300 mb-1">
                          Career Progression
                        </div>
                        <div className="text-sm font-semibold text-blue-900 dark:text-blue-100">
                          Next: {exam.careerNext}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        onClick={() => {
                          toast({
                            title: "Syllabus saved!",
                            description: `${exam.name} syllabus added to your study plan.`,
                          });
                          onXpEarn(10, `Saved ${exam.name} study plan`);
                        }}
                      >
                        <CheckCircle2 className="h-4 w-4 mr-2" /> Save to Study Plan
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
