"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Trophy, Filter, ChevronDown, Calendar, BookOpen, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { pyqBank } from "@/data/postalData";

const examFilters = ["All", "GDS-MTS", "Postman", "Mail Guard", "PA-SA", "IP", "ASP"];

export default function PYQBank() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? pyqBank
        : pyqBank.filter((q) => q.exam === filter),
    [filter]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <Trophy className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Previous Year Questions</h1>
            <p className="text-sm text-muted-foreground">
              Real questions from past India Post departmental exams with model answers.
            </p>
          </div>
        </div>
      </header>

      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {examFilters.map((ex) => (
          <Button
            key={ex}
            variant={filter === ex ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(ex)}
            className="text-xs"
          >
            {ex}
          </Button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((q, i) => {
          const isOpen = expanded === q.id;
          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="overflow-hidden">
                <button
                  onClick={() => setExpanded(isOpen ? null : q.id)}
                  className="w-full text-left p-5 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {q.exam}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Calendar className="h-3 w-3 mr-1" /> {q.year}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Award className="h-3 w-3 mr-1" /> {q.marks} marks
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <BookOpen className="h-3 w-3 mr-1" /> {q.topic}
                      </Badge>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-muted-foreground transition-transform flex-shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                  <p className="font-semibold text-sm leading-relaxed">{q.question}</p>
                </button>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 pt-2 border-t border-border bg-gradient-to-br from-orange-50/50 to-red-50/50 dark:from-orange-950/10 dark:to-red-950/10">
                      <div className="text-xs uppercase font-semibold text-primary mb-2 flex items-center gap-1">
                        <BookOpen className="h-3 w-3" /> Model Answer
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-line">{q.answer}</p>
                    </div>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="p-12 text-center">
          <Trophy className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-muted-foreground">No PYQs available for this exam yet.</p>
        </Card>
      )}
    </div>
  );
}
