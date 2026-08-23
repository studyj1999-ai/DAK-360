"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Clock,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Filter,
  Award,
  Target,
  TrendingUp,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { mockTestQuestions, type MCQ } from "@/data/postalData";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

type TestPhase = "setup" | "active" | "result";

const examFilters = ["All", "GDS-MTS", "Postman / Mail Guard", "PA-SA", "IP", "ASP"];

export default function MockTest({ onXpEarn }: Props) {
  const [phase, setPhase] = useState<TestPhase>("setup");
  const [selectedExam, setSelectedExam] = useState<string>("All");
  const [questions, setQuestions] = useState<MCQ[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  // Setup test
  const startTest = () => {
    let pool = mockTestQuestions;
    if (selectedExam !== "All") {
      pool = mockTestQuestions.filter((q) => q.exam === selectedExam);
    }
    // Shuffle and pick up to 10
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
    setQuestions(shuffled);
    setAnswers(new Array(shuffled.length).fill(null));
    setCurrentIdx(0);
    setTimeLeft(shuffled.length * 60); // 60s per question
    setShowExplanation(false);
    setPhase("active");
  };

  // Timer — uses functional callback so we never call setState synchronously in effect body
  useEffect(() => {
    if (phase !== "active") return;
    if (timeLeft <= 0) return;
    const t = setTimeout(() => {
      setTimeLeft((s) => {
        if (s <= 1) {
          // Time's up — defer state updates to a microtask so we're not in effect body
          queueMicrotask(() => {
            const correct = answers.reduce<number>(
              (acc: number, ans, i) => acc + (ans === questions[i]?.correct ? 1 : 0),
              0
            );
            const xpEarned = correct * 15 + (correct === questions.length ? 50 : 0);
            onXpEarn(xpEarned, `Time up! Submitted: ${correct}/${questions.length} correct`);
            setPhase("result");
          });
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft, answers, questions, onXpEarn]);

  const selectAnswer = (idx: number) => {
    if (showExplanation) return;
    const newAnswers = [...answers];
    newAnswers[currentIdx] = idx;
    setAnswers(newAnswers);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setShowExplanation(false);
    } else {
      // Calculate score & earn XP
      const correct = answers.reduce<number>(
        (acc: number, ans, i) => acc + (ans === questions[i].correct ? 1 : 0),
        0
      );
      const xpEarned = correct * 15 + (correct === questions.length ? 50 : 0);
      onXpEarn(xpEarned, `Completed mock test: ${correct}/${questions.length} correct`);
      setPhase("result");
    }
  };

  const prevQuestion = () => {
    if (currentIdx > 0) {
      setCurrentIdx((i) => i - 1);
      setShowExplanation(answers[currentIdx - 1] !== null);
    }
  };

  const score = useMemo(() => {
    if (phase !== "result") return 0;
    return answers.reduce<number>(
      (acc: number, ans, i) => acc + (ans === questions[i]?.correct ? 1 : 0),
      0
    );
  }, [phase, answers, questions]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const progressPct = phase === "active" ? ((currentIdx + 1) / questions.length) * 100 : 0;

  // ---- SETUP PHASE ----
  if (phase === "setup") {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Mock Test Arena</h1>
              <p className="text-sm text-muted-foreground">
                Practice with curated MCQs from past papers. Earn XP for every correct answer.
              </p>
            </div>
          </div>
        </header>

        <Card className="p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Filter className="h-4 w-4 text-primary" />
            Choose Exam Category
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
            {examFilters.map((ex) => (
              <Button
                key={ex}
                variant={selectedExam === ex ? "default" : "outline"}
                onClick={() => setSelectedExam(ex)}
                className="text-sm"
              >
                {ex}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="rounded-lg bg-muted/40 p-3 text-center">
              <div className="text-2xl font-bold text-primary">
                {selectedExam === "All"
                  ? mockTestQuestions.length
                  : mockTestQuestions.filter((q) => q.exam === selectedExam).length}
              </div>
              <div className="text-[10px] uppercase text-muted-foreground">Available</div>
            </div>
            <div className="rounded-lg bg-muted/40 p-3 text-center">
              <div className="text-2xl font-bold text-primary">10</div>
              <div className="text-[10px] uppercase text-muted-foreground">Per Test</div>
            </div>
            <div className="rounded-lg bg-muted/40 p-3 text-center">
              <div className="text-2xl font-bold text-primary">10min</div>
              <div className="text-[10px] uppercase text-muted-foreground">Duration</div>
            </div>
          </div>

          <div className="rounded-lg border-2 border-dashed border-primary/30 p-4 bg-primary/5 mb-6">
            <h4 className="font-semibold text-sm mb-2">Test Rules</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Each question carries 1 mark. No negative marking.</li>
              <li>• You'll see the correct answer & explanation immediately after attempting.</li>
              <li>• Earn <strong>15 XP</strong> per correct answer; <strong>+50 bonus XP</strong> for a perfect score.</li>
              <li>• Test auto-submits when the timer ends.</li>
            </ul>
          </div>

          <Button size="lg" className="w-full" onClick={startTest}>
            <Brain className="h-5 w-5 mr-2" /> Start Mock Test
          </Button>
        </Card>
      </div>
    );
  }

  // ---- RESULT PHASE ----
  if (phase === "result") {
    const pct = Math.round((score / questions.length) * 100);
    const isExcellent = pct >= 80;
    const isGood = pct >= 50 && pct < 80;
    return (
      <div className="space-y-6">
        <Card className={`p-8 text-center border-2 ${isExcellent ? "border-green-300 bg-green-50/50 dark:bg-green-950/20" : isGood ? "border-yellow-300 bg-yellow-50/50 dark:bg-yellow-950/20" : "border-red-300 bg-red-50/50 dark:bg-red-950/20"}`}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-flex"
          >
            <div className={`h-20 w-20 rounded-full flex items-center justify-center ${isExcellent ? "bg-green-500" : isGood ? "bg-yellow-500" : "bg-red-500"}`}>
              <Trophy className="h-10 w-10 text-white" />
            </div>
          </motion.div>
          <h2 className="text-3xl font-bold mt-4">
            {isExcellent ? "Excellent!" : isGood ? "Good Effort!" : "Keep Practicing!"}
          </h2>
          <p className="text-muted-foreground mt-1">You scored</p>
          <div className="text-6xl font-extrabold text-primary my-3">
            {score}<span className="text-2xl text-muted-foreground">/{questions.length}</span>
          </div>
          <div className="text-2xl font-bold mb-4">{pct}%</div>
          <div className="flex justify-center gap-2 flex-wrap mb-6">
            <Badge variant="secondary" className="text-sm">
              <Target className="h-3 w-3 mr-1" /> Accuracy: {pct}%
            </Badge>
            <Badge variant="secondary" className="text-sm">
              <Award className="h-3 w-3 mr-1" /> XP Earned: {score * 15 + (score === questions.length ? 50 : 0)}
            </Badge>
            <Badge variant="secondary" className="text-sm">
              <TrendingUp className="h-3 w-3 mr-1" /> Level Up!
            </Badge>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button onClick={() => setPhase("setup")}>
              <RotateCcw className="h-4 w-4 mr-2" /> Take Another Test
            </Button>
          </div>
        </Card>

        {/* Review Answers */}
        <Card className="p-6">
          <h3 className="font-bold mb-4">Review Your Answers</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto dak-scroll pr-2">
            {questions.map((q, i) => {
              const userAns = answers[i];
              const isCorrect = userAns === q.correct;
              return (
                <div
                  key={q.id}
                  className={`p-3 rounded-lg border ${
                    isCorrect ? "border-green-200 bg-green-50/50 dark:bg-green-950/20" : "border-red-200 bg-red-50/50 dark:bg-red-950/20"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm mb-2">
                        Q{i + 1}. {q.question}
                      </div>
                      <div className="text-xs space-y-1">
                        <div className="text-green-700 dark:text-green-300">
                          ✓ Correct: {q.options[q.correct]}
                        </div>
                        {!isCorrect && userAns !== null && (
                          <div className="text-red-700 dark:text-red-300">
                            ✗ Your answer: {q.options[userAns]}
                          </div>
                        )}
                        {userAns === null && (
                          <div className="text-muted-foreground">⊘ Not answered</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    );
  }

  // ---- ACTIVE PHASE ----
  const currentQ = questions[currentIdx];
  const userAns = answers[currentIdx];

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setPhase("setup")}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Exit
          </Button>
          <Badge variant="secondary" className="text-sm">
            <Brain className="h-3 w-3 mr-1" /> {currentQ.exam}
          </Badge>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border-2 ${timeLeft < 60 ? "border-red-400 bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-300" : "border-border bg-muted"}`}>
          <Clock className={`h-4 w-4 ${timeLeft < 60 ? "text-red-500 animate-pulse" : ""}`} />
          <span className="font-mono font-bold text-sm">
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Question {currentIdx + 1} of {questions.length}</span>
          <span>{Math.round(progressPct)}%</span>
        </div>
        <Progress value={progressPct} className="h-2" />
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <Badge variant="outline">{currentQ.section}</Badge>
              <Badge variant="outline" className={
                currentQ.difficulty === "Easy" ? "text-green-600 border-green-300" :
                currentQ.difficulty === "Medium" ? "text-yellow-600 border-yellow-300" :
                "text-red-600 border-red-300"
              }>
                {currentQ.difficulty}
              </Badge>
            </div>
            <h2 className="text-lg font-semibold mb-5 leading-relaxed">
              {currentQ.question}
            </h2>
            <div className="space-y-2">
              {currentQ.options.map((opt, idx) => {
                const isThisSelected = userAns === idx;
                const isThisCorrect = idx === currentQ.correct;
                let style = "border-border hover:border-primary/50 hover:bg-primary/5";
                if (showExplanation) {
                  if (isThisCorrect) {
                    style = "border-green-400 bg-green-50 dark:bg-green-950/30 text-green-900 dark:text-green-100";
                  } else if (isThisSelected && !isThisCorrect) {
                    style = "border-red-400 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-100";
                  } else {
                    style = "border-border opacity-60";
                  }
                }
                return (
                  <button
                    key={idx}
                    onClick={() => selectAnswer(idx)}
                    disabled={showExplanation}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${style}`}
                  >
                    <span className={`h-7 w-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                      showExplanation && isThisCorrect ? "bg-green-500 text-white" :
                      showExplanation && isThisSelected && !isThisCorrect ? "bg-red-500 text-white" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      {showExplanation && isThisCorrect ? "✓" :
                       showExplanation && isThisSelected && !isThisCorrect ? "✗" :
                       String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900"
                >
                  <div className="font-semibold text-sm mb-1 text-blue-700 dark:text-blue-300 flex items-center gap-2">
                    <Brain className="h-4 w-4" /> Explanation
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed">{currentQ.explanation}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={prevQuestion} disabled={currentIdx === 0}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Prev
        </Button>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentIdx(i);
                setShowExplanation(answers[i] !== null);
              }}
              className={`h-2 rounded-full transition-all ${
                i === currentIdx ? "bg-primary w-6" :
                answers[i] !== null ? "bg-primary/40 w-2" : "bg-muted-foreground/30 w-2"
              }`}
            />
          ))}
        </div>
        <Button onClick={nextQuestion} disabled={!showExplanation}>
          {currentIdx === questions.length - 1 ? "Finish" : "Next"}
          <ArrowRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
