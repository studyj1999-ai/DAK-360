"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Newspaper, Filter, Calendar, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { currentAffairs } from "@/data/postalData";

const categoryFilters = ["All", "National", "International", "Sports", "Economy", "Schemes"];

const categoryColors: Record<string, string> = {
  National: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
  International: "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
  Sports: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  Economy: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
  Schemes: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300",
};

export default function CurrentAffairs() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () => (filter === "All" ? currentAffairs : currentAffairs.filter((a) => a.category === filter)),
    [filter]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <Newspaper className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Current Affairs</h1>
            <p className="text-sm text-muted-foreground">
              Latest updates on India Post, government schemes, and general knowledge for postal exams.
            </p>
          </div>
        </div>
      </header>

      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {categoryFilters.map((c) => (
          <Button
            key={c}
            variant={filter === c ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(c)}
            className="text-xs"
          >
            {c}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((affair, i) => (
          <motion.div
            key={affair.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-5 h-full dak-card-hover border-l-4" style={{ borderLeftColor: affair.category === "National" ? "#dc2626" : affair.category === "International" ? "#ea580c" : affair.category === "Sports" ? "#f59e0b" : affair.category === "Economy" ? "#b91c1c" : "#d97706" }}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <Badge className={categoryColors[affair.category]} variant="secondary">
                  {affair.category}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <Calendar className="h-3 w-3 mr-1" /> {affair.date}
                </Badge>
              </div>
              <h3 className="font-bold text-base mb-2 leading-snug">{affair.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{affair.summary}</p>
              <div className="mt-3 pt-3 border-t border-border text-xs text-primary font-semibold flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> Important for GK section
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="p-12 text-center">
          <Newspaper className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-muted-foreground">No current affairs in this category.</p>
        </Card>
      )}
    </div>
  );
}
