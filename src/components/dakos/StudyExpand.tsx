"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronDown, MousePointerClick } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/* StudyExpand — the expanded-study pattern every explaining feature offers.
 * The guide stays short by default; a tap opens the full study beneath it.
 * One shared component so the whole app teaches the same way: click,
 * expand, study. */

export interface StudyBlock {
  h: string;
  b: string;
}

export interface StudyTopic {
  title: string;
  blocks: StudyBlock[];
}

type Accent = "violet" | "sky" | "emerald" | "rose" | "amber" | "indigo";

const ACCENTS: Record<Accent, { wrap: string; chip: string; num: string; head: string }> = {
  violet: {
    wrap: "border-violet-300/60 dark:border-violet-900/60",
    chip: "bg-violet-500/10 text-violet-600 dark:text-violet-300 border-violet-400/40 dark:border-violet-700",
    num: "from-violet-500 to-purple-600",
    head: "text-violet-700 dark:text-violet-300",
  },
  sky: {
    wrap: "border-sky-300/60 dark:border-sky-900/60",
    chip: "bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-400/40 dark:border-sky-700",
    num: "from-sky-500 to-cyan-600",
    head: "text-sky-700 dark:text-sky-300",
  },
  emerald: {
    wrap: "border-emerald-300/60 dark:border-emerald-900/60",
    chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-400/40 dark:border-emerald-700",
    num: "from-emerald-500 to-teal-600",
    head: "text-emerald-700 dark:text-emerald-300",
  },
  rose: {
    wrap: "border-rose-300/60 dark:border-rose-900/60",
    chip: "bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-400/40 dark:border-rose-700",
    num: "from-rose-500 to-pink-600",
    head: "text-rose-700 dark:text-rose-300",
  },
  amber: {
    wrap: "border-amber-300/60 dark:border-amber-900/60",
    chip: "bg-amber-500/10 text-amber-600 dark:text-amber-300 border-amber-400/40 dark:border-amber-700",
    num: "from-amber-500 to-orange-600",
    head: "text-amber-700 dark:text-amber-300",
  },
  indigo: {
    wrap: "border-indigo-300/60 dark:border-indigo-900/60",
    chip: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-400/40 dark:border-indigo-700",
    num: "from-indigo-500 to-violet-600",
    head: "text-indigo-700 dark:text-indigo-300",
  },
};

interface Props {
  heading?: string;
  lead?: string;
  accent?: Accent;
  topics: StudyTopic[];
}

export default function StudyExpand({
  heading = "Expanded study — tap to go deeper",
  lead = "Short above, deep below: tap any topic and the full study unfolds in place.",
  accent = "violet",
  topics,
}: Props) {
  const [open, setOpen] = useState<number[]>([]);
  const a = ACCENTS[accent] ?? ACCENTS.violet;

  const toggle = (i: number) =>
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));

  return (
    <Card className={`p-3 ${a.wrap}`}>
      <div className="mb-1.5 flex items-center gap-1.5">
        <BookOpen className={`h-3.5 w-3.5 ${a.head}`} />
        <h3 className={`text-xs font-bold uppercase tracking-wider ${a.head}`}>{heading}</h3>
        <Badge variant="outline" className={`ml-auto h-3.5 px-1 text-[8px] py-0 ${a.chip}`}>
          {topics.length} topics
        </Badge>
      </div>
      <p className="mb-2 flex items-center gap-1 text-[9px] leading-3.5 text-muted-foreground">
        <MousePointerClick className="h-2.5 w-2.5 flex-shrink-0" />
        {lead}
      </p>

      <div className="space-y-1">
        {topics.map((t, i) => {
          const isOpen = open.includes(i);
          return (
            <div key={i} className="overflow-hidden rounded-lg border border-border bg-card">
              <button
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2 p-2 text-left transition-colors hover:bg-muted/50"
              >
                <span className={`grid h-4 w-4 flex-shrink-0 place-items-center rounded bg-gradient-to-br ${a.num} text-[8px] font-black text-white shadow-sm`}>
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1 text-[10px] font-bold leading-4">{t.title}</span>
                <ChevronDown className={`h-3.5 w-3.5 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="space-y-1.5 border-t border-border bg-muted/20 p-2">
                      {t.blocks.map((b, j) => (
                        <div key={j}>
                          <div className={`text-[9px] font-bold uppercase tracking-wide ${a.head}`}>{b.h}</div>
                          <p className="mt-0.5 text-[10px] leading-4 text-foreground/85">{b.b}</p>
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
    </Card>
  );
}
