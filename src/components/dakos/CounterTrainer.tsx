"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Store, Play, RotateCcw, CheckCircle2, XCircle, ChevronRight,
  Award, Flame, Package, Calculator, BookOpen, User,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  buildSession, gradeFor, GRADE_LADDER, KIND_LABEL,
  type CounterQuestion, type CounterQuestionKind,
} from "@/lib/counterScenarios";

/* Virtual Counter — the citizen flagship trainer.
 * You sit behind the counter; simulated customers bring everyday
 * requests. Service choice, tariff quote, procedure — graded live
 * against the verified booking engine. Dak Sewa serves customers;
 * this builds the person at the counter. */

const KIND_ICON: Record<CounterQuestionKind, typeof Package> = {
  service: Package,
  tariff: Calculator,
  knowledge: BookOpen,
};

export default function CounterTrainer() {
  const [questions, setQuestions] = useState<CounterQuestion[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);

  const start = () => {
    setQuestions(buildSession());
    setIdx(0);
    setPicked(null);
    setScore(0);
    setStreak(0);
    setBest(0);
  };

  const pick = (i: number) => {
    if (picked !== null || !questions) return;
    setPicked(i);
    if (i === questions[idx].answerIndex) {
      setScore((s) => s + 1);
      setStreak((s) => {
        const next = s + 1;
        setBest((b) => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    if (!questions) return;
    if (idx === questions.length - 1) {
      setIdx(idx + 1); // idx === length signals the summary screen
    } else {
      setIdx(idx + 1);
      setPicked(null);
    }
  };

  /* ── Idle — the closed counter ── */
  if (!questions) {
    return (
      <Card className="p-4">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="h-9 w-9 rounded-xl dak-gradient flex items-center justify-center shadow-md">
            <Store className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-sm">Virtual Counter</h3>
              <Badge variant="outline" className="text-[8px] py-0">Trainer</Badge>
            </div>
            <p className="text-[11px] text-muted-foreground">You are at the counter — customers are coming.</p>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground mb-3">
          Serve five simulated customers with everyday postal needs. Pick the right service,
          quote the fee, answer the procedure question — every tariff answer is computed live
          from the <span className="text-foreground font-medium">verified booking engine</span>,
          the same rates shown in Booking Rates.
        </p>

        <div className="flex flex-wrap gap-1 mb-3">
          {(["service", "tariff", "knowledge"] as CounterQuestionKind[]).map((k) => {
            const Icon = KIND_ICON[k];
            return (
              <span key={k} className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5 text-[9px] font-medium text-muted-foreground">
                <Icon className="h-2.5 w-2.5" /> {KIND_LABEL[k]}
              </span>
            );
          })}
          <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5 text-[9px] font-medium text-muted-foreground">
            <Flame className="h-2.5 w-2.5" /> streaks
          </span>
        </div>

        <div className="mb-3 rounded-lg border border-border bg-muted/30 p-2">
          <div className="text-[9px] uppercase tracking-widest text-muted-foreground font-semibold mb-1.5">Counter grade ladder</div>
          <div className="flex flex-wrap items-center gap-x-1 gap-y-1 text-[9px] font-semibold">
            {GRADE_LADDER.map((g, i) => (
              <span key={g.title} className="inline-flex items-center gap-1">
                <span className="rounded-full bg-card border border-border px-1.5 py-0.5">{g.title}</span>
                {i < GRADE_LADDER.length - 1 && <ChevronRight className="h-2.5 w-2.5 text-muted-foreground" />}
              </span>
            ))}
          </div>
          <p className="mt-1.5 text-[9px] text-muted-foreground">Graded like the exam ladder itself — accuracy decides your rank.</p>
        </div>

        <Button onClick={start} className="w-full">
          <Play className="h-3.5 w-3.5 mr-1" /> Open the counter
        </Button>
      </Card>
    );
  }

  /* ── Done — session summary ── */
  if (idx >= questions.length) {
    const grade = gradeFor(score, questions.length);
    const total = questions.length;
    const acc = Math.round((score / total) * 100);
    return (
      <Card className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${grade?.gradient ?? "from-zinc-400 to-zinc-500"} flex items-center justify-center shadow-md`}>
            <Award className="h-6 w-6 text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-[9px] uppercase tracking-widest text-muted-foreground font-semibold">Counter grade</div>
            <div className="text-base font-bold leading-tight">{grade?.title ?? "Trainee"}</div>
            <p className="text-[10px] text-muted-foreground leading-4">{grade?.note}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="rounded-lg bg-muted/40 p-2 text-center">
            <div className="text-lg font-black leading-none">{score}/{total}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">served right</div>
          </div>
          <div className="rounded-lg bg-muted/40 p-2 text-center">
            <div className="text-lg font-black leading-none">{acc}%</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">accuracy</div>
          </div>
          <div className="rounded-lg bg-muted/40 p-2 text-center">
            <div className="text-lg font-black leading-none flex items-center justify-center gap-1"><Flame className="h-3.5 w-3.5 text-orange-500" />{best}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">best streak</div>
          </div>
        </div>

        <Button onClick={start} className="w-full">
          <RotateCcw className="h-3.5 w-3.5 mr-1" /> Serve a new queue
        </Button>
        <p className="mt-2 text-center text-[9px] text-muted-foreground">
          Every session is a fresh mix — tariffs re-computed from the verified engine each time.
        </p>
      </Card>
    );
  }

  /* ── Serving — one customer at a time ── */
  const q = questions[idx];
  const isLast = idx === questions.length - 1;
  const KindIcon = KIND_ICON[q.kind];
  const answered = picked !== null;
  const correct = answered && picked === q.answerIndex;

  return (
    <div className="space-y-2">
      {/* progress row */}
      <div className="flex items-center justify-between gap-2 text-[10px]">
        <span className="font-semibold">Customer {idx + 1} / {questions.length}</span>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-muted/60 px-2 py-0.5 font-medium">{score} served right</span>
          {streak > 1 && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-orange-500/10 border border-orange-500/30 px-2 py-0.5 font-semibold text-orange-600">
              <Flame className="h-2.5 w-2.5" /> {streak}
            </span>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {/* the customer */}
          <Card className="p-3 mb-2">
            <div className="flex items-start gap-2.5">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-bold">{q.persona} <span className="font-normal text-muted-foreground">· at the counter</span></div>
                <p className="mt-1 border-l-2 border-primary/40 pl-2 text-xs italic leading-relaxed text-foreground/90">“{q.customerLine}”</p>
              </div>
            </div>
          </Card>

          {/* the question */}
          <Card className="p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 border border-primary/25 px-2 py-0.5 text-[9px] font-semibold text-primary">
                <KindIcon className="h-2.5 w-2.5" /> {KIND_LABEL[q.kind]}
              </span>
            </div>
            <p className="text-xs font-semibold leading-relaxed mb-2.5">{q.prompt}</p>

            <div className="grid grid-cols-2 gap-2">
              {q.options.map((opt, i) => {
                const isAnswer = i === q.answerIndex;
                const isPicked = picked === i;
                let cls = "border-border bg-card hover:border-primary/40 hover:bg-muted/40 dak-lift";
                if (answered) {
                  if (isAnswer) cls = "border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400";
                  else if (isPicked) cls = "border-red-400/60 bg-red-500/10 text-red-600 dark:text-red-400";
                  else cls = "border-border bg-card opacity-50";
                }
                return (
                  <button key={i} onClick={() => pick(i)} disabled={answered}
                    className={`flex min-h-9 items-center justify-between gap-1.5 rounded-lg border p-2 text-xs font-medium transition-all text-left ${cls}`}>
                    <span className="min-w-0 break-words">{opt}</span>
                    {answered && isAnswer && <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-emerald-600" />}
                    {answered && isPicked && !isAnswer && <XCircle className="h-3.5 w-3.5 flex-shrink-0 text-red-500" />}
                  </button>
                );
              })}
            </div>

            {/* feedback */}
            {answered && (
              <motion.div initial={{ opacity: 0, y: 2 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }}
                className={`mt-2.5 rounded-lg border p-2.5 ${correct ? "border-emerald-500/40 bg-emerald-500/5" : "border-red-400/40 bg-red-500/5"}`}>
                <div className={`text-[10px] font-black uppercase tracking-widest ${correct ? "text-emerald-600" : "text-red-500"}`}>
                  {correct ? "Served right" : "Not this one"}
                </div>
                <p className="mt-1 text-[11px] leading-4 text-foreground/90">{q.explain}</p>
                <div className="mt-1.5 flex items-start gap-1.5 rounded bg-muted/50 p-1.5">
                  <BookOpen className="mt-0.5 h-3 w-3 flex-shrink-0 text-primary" />
                  <p className="text-[10px] leading-4 text-muted-foreground"><span className="font-semibold text-foreground">Exam tip:</span> {q.examTip}</p>
                </div>
              </motion.div>
            )}

            {answered && (
              <Button onClick={next} className="mt-2.5 w-full">
                {isLast ? "See your counter grade" : "Next customer"} <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
