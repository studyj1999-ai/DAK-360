"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Filter, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { studyTips } from "@/data/postalData";

const categoryFilters = ["All", "Preparation Strategy", "Time Management", "Subject Mastery", "Exam Day Tips"];
const examFilters = ["All", "GDS-MTS", "Postman", "Mail Guard", "PA-SA", "IP", "ASP"];

const categoryColors: Record<string, string> = {
  "Preparation Strategy": "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
  "Time Management": "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
  "Subject Mastery": "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  "Exam Day Tips": "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
};

export default function StudyTipsSection() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [examFilter, setExamFilter] = useState("All");
  const [readTips, setReadTips] = useState<Set<string>>(new Set());

  const filtered = useMemo(
    () =>
      studyTips.filter((t) => {
        const matchCat = categoryFilter === "All" || t.category === categoryFilter;
        const matchExam = examFilter === "All" || t.exam === examFilter || t.exam === "All";
        return matchCat && matchExam;
      }),
    [categoryFilter, examFilter]
  );

  const toggleRead = (id: string) => {
    setReadTips((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <Lightbulb className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Expert Study Tips</h1>
            <p className="text-sm text-muted-foreground">
              Curated guidance from successful postal exam candidates. Mark tips as read to track your learning.
            </p>
          </div>
        </div>
      </header>

      <div className="space-y-3">
        <div>
          <div className="text-xs uppercase font-semibold text-muted-foreground mb-2">By Category</div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-4 w-4 text-muted-foreground" />
            {categoryFilters.map((c) => (
              <Button
                key={c}
                variant={categoryFilter === c ? "default" : "outline"}
                size="sm"
                onClick={() => setCategoryFilter(c)}
                className="text-xs"
              >
                {c}
              </Button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase font-semibold text-muted-foreground mb-2">By Exam</div>
          <div className="flex items-center gap-2 flex-wrap">
            {examFilters.map((ex) => (
              <Button
                key={ex}
                variant={examFilter === ex ? "default" : "outline"}
                size="sm"
                onClick={() => setExamFilter(ex)}
                className="text-xs"
              >
                {ex}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((tip, i) => {
          const isRead = readTips.has(tip.id);
          return (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card
                className={`p-5 h-full dak-card-hover cursor-pointer transition-all ${
                  isRead ? "border-green-300 bg-green-50/30 dark:bg-green-950/10" : ""
                }`}
                onClick={() => toggleRead(tip.id)}
              >
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge className={categoryColors[tip.category]} variant="secondary">
                        {tip.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {tip.exam === "All" ? "All Exams" : tip.exam}
                      </Badge>
                      {isRead && (
                        <Badge variant="outline" className="text-xs border-green-400 text-green-600">
                          <CheckCircle2 className="h-3 w-3 mr-1" /> Read
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed">{tip.tip}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="p-12 text-center">
          <Lightbulb className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-muted-foreground">No tips match your filters.</p>
        </Card>
      )}

      <Card className="p-5 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-900">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-orange-100 dark:bg-orange-950/50 flex items-center justify-center flex-shrink-0">
            <Lightbulb className="h-5 w-5 text-orange-600" />
          </div>
          <div>
            <h3 className="font-bold text-sm mb-1">Pro Tip from Toppers</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Consistency beats intensity. Study 2 hours daily for 90 days rather than cramming 10
              hours in the last week. Use active recall (close the book, write what you remember)
              and spaced repetition (revise after 1 day, 3 days, 7 days, 21 days) for long-term
              retention.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
