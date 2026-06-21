"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  RotateCw,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Filter,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { flashcards, type Flashcard } from "@/data/postalData";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

const difficultyColors: Record<Flashcard["difficulty"], string> = {
  Easy: "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300",
  Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300",
  Hard: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
};

const categories = ["All", ...Array.from(new Set(flashcards.map((f) => f.category)))];

export default function Flashcards({ onXpEarn }: Props) {
  const [category, setCategory] = useState("All");
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);
  const [knownIds, setKnownIds] = useState<Set<string>>(new Set());
  const [reviewQueue, setReviewQueue] = useState<string[]>([]);

  const filtered = useMemo(
    () =>
      category === "All"
        ? flashcards
        : flashcards.filter((f) => f.category === category),
    [category]
  );

  const current = filtered[idx];

  const markKnown = () => {
    if (!current) return;
    const newKnown = new Set(knownIds);
    if (newKnown.has(current.id)) {
      newKnown.delete(current.id);
    } else {
      newKnown.add(current.id);
      onXpEarn(5, "Mastered a flashcard!");
    }
    setKnownIds(newKnown);
    setFlipped(false);
    setTimeout(() => goNext(), 200);
  };

  const markReview = () => {
    if (!current) return;
    if (!reviewQueue.includes(current.id)) {
      setReviewQueue((q) => [...q, current.id]);
    }
    setFlipped(false);
    setTimeout(() => goNext(), 200);
  };

  const goNext = () => {
    setFlipped(false);
    setTimeout(() => {
      setIdx((i) => (i + 1) % filtered.length);
    }, 100);
  };

  const goPrev = () => {
    setFlipped(false);
    setTimeout(() => {
      setIdx((i) => (i - 1 + filtered.length) % filtered.length);
    }, 100);
  };

  const masteryPct = filtered.length > 0 ? Math.round((knownIds.size / filtered.length) * 100) : 0;

  // Reset idx when category changes
  const changeCategory = (c: string) => {
    setCategory(c);
    setIdx(0);
    setFlipped(false);
  };

  if (!current) {
    return (
      <Card className="p-12 text-center">
        <Layers className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
        <p className="text-muted-foreground">No flashcards in this category.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <Layers className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Flashcards</h1>
            <p className="text-sm text-muted-foreground">
              Spaced-repetition learning. Master key postal concepts one card at a time.
            </p>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {categories.map((c) => (
          <Button
            key={c}
            variant={category === c ? "default" : "outline"}
            size="sm"
            onClick={() => changeCategory(c)}
            className="text-xs"
          >
            {c}
          </Button>
        ))}
      </div>

      {/* Mastery Progress */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Your Mastery
          </span>
          <span className="text-xs text-muted-foreground">
            {knownIds.size}/{filtered.length} mastered · {reviewQueue.length} to review
          </span>
        </div>
        <Progress value={masteryPct} className="h-2" />
      </Card>

      {/* Flashcard */}
      <div className="flex flex-col items-center">
        <div className="text-xs text-muted-foreground mb-2">
          Card {idx + 1} of {filtered.length} · Tap card to flip
        </div>

        <div className="[perspective:1000px] w-full max-w-2xl h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + (flipped ? "-back" : "-front")}
              initial={{ rotateY: flipped ? -180 : 0, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setFlipped((v) => !v)}
              className="cursor-pointer w-full h-full"
            >
              {!flipped ? (
                <Card className="w-full h-full p-8 flex flex-col items-center justify-center text-center border-2 border-primary/30 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 relative overflow-hidden">
                  <div className="absolute top-3 left-3">
                    <Badge className={difficultyColors[current.difficulty]} variant="secondary">
                      {current.difficulty}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge variant="outline" className="text-[10px]">{current.category}</Badge>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <span className="text-2xl">?</span>
                  </div>
                  <p className="text-lg font-semibold leading-relaxed">{current.front}</p>
                  <div className="absolute bottom-3 right-3 text-xs text-muted-foreground flex items-center gap-1">
                    <RotateCw className="h-3 w-3" /> Tap to reveal
                  </div>
                </Card>
              ) : (
                <Card className="w-full h-full p-8 flex flex-col items-center justify-center text-center border-2 border-primary dak-gradient text-white relative overflow-hidden">
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-white/20 text-white border-white/30" variant="secondary">
                      Answer
                    </Badge>
                  </div>
                  <Sparkles className="h-8 w-8 mb-3 text-yellow-300" />
                  <p className="text-base leading-relaxed font-medium">{current.back}</p>
                  <div className="absolute bottom-3 right-3 text-xs text-white/70 flex items-center gap-1">
                    <RotateCw className="h-3 w-3" /> Tap to flip back
                  </div>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 mt-6 flex-wrap justify-center">
          <Button variant="outline" onClick={goPrev}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Prev
          </Button>
          <Button
            variant="outline"
            onClick={() => setFlipped((v) => !v)}
            className="border-primary text-primary"
          >
            <RotateCw className="h-4 w-4 mr-1" /> Flip
          </Button>
          <Button variant="destructive" onClick={markReview}>
            <XCircle className="h-4 w-4 mr-1" /> Review Later
          </Button>
          <Button variant="default" onClick={markKnown} className="bg-green-600 hover:bg-green-700">
            <CheckCircle2 className="h-4 w-4 mr-1" /> Got It
          </Button>
          <Button variant="outline" onClick={goNext}>
            Next <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>

      {/* Mini-grid navigation */}
      <Card className="p-4">
        <div className="text-xs text-muted-foreground mb-2 uppercase font-semibold tracking-wide">
          All Cards in {category}
        </div>
        <div className="grid grid-cols-6 md:grid-cols-10 gap-1.5">
          {filtered.map((card, i) => (
            <button
              key={card.id}
              onClick={() => {
                setIdx(i);
                setFlipped(false);
              }}
              className={`h-9 rounded-md text-xs font-bold transition-all relative ${
                i === idx
                  ? "bg-primary text-white"
                  : knownIds.has(card.id)
                  ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300"
                  : reviewQueue.includes(card.id)
                  ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className="flex gap-3 mt-3 text-[10px] text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-primary" /> Current</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-green-400" /> Mastered</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-yellow-400" /> To Review</span>
        </div>
      </Card>
    </div>
  );
}
