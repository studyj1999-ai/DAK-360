"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Route, Briefcase, TrendingUp, ArrowRight, CheckCircle2, Award, Building } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { careerPath } from "@/data/postalData";

const cadreColors: Record<string, string> = {
  "Group C": "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300 border-orange-300",
  "Group B (Non-Gazetted)": "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-300",
  "Group B (Gazetted)": "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300 border-red-300",
  "Group A": "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border-rose-300",
};

export default function CareerPath() {
  const [activeStage, setActiveStage] = useState(1);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <Route className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Career Progression Path</h1>
            <p className="text-sm text-muted-foreground">
              From Gramin Dak Sevak to Superintendent of Posts — visualize your postal career journey.
            </p>
          </div>
        </div>
      </header>

      {/* Visual Timeline */}
      <Card className="p-6">
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-6 top-12 bottom-12 w-0.5 bg-gradient-to-b from-orange-400 via-red-500 to-rose-600 hidden md:block" />

          <div className="space-y-4">
            {careerPath.map((stage, i) => {
              const isActive = activeStage === stage.level;
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`relative flex items-start gap-4 md:gap-6 cursor-pointer transition-all ${
                    isActive ? "scale-[1.02]" : "opacity-70 hover:opacity-100"
                  }`}
                  onClick={() => setActiveStage(stage.level)}
                >
                  {/* Stage node */}
                  <div
                    className={`relative z-10 h-12 w-12 rounded-full flex items-center justify-center font-bold flex-shrink-0 transition-all ${
                      isActive
                        ? "dak-gradient text-white shadow-lg shadow-primary/40 scale-110"
                        : "bg-card border-2 border-border text-muted-foreground"
                    }`}
                  >
                    {stage.level}
                  </div>

                  {/* Stage card */}
                  <div
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      isActive
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                      <div>
                        <div className="font-bold text-base">{stage.title}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {stage.description}
                        </div>
                      </div>
                      <Badge variant="outline" className={`text-xs ${cadreColors[stage.cadre]}`}>
                        {stage.cadre}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs mt-3">
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Pay:</span>
                        <span className="font-semibold">{stage.payLevel}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Award className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Salary:</span>
                        <span className="font-semibold">{stage.salary}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Next:</span>
                        <span className="font-semibold">{stage.minServiceForNext}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Active Stage Details */}
      {(() => {
        const stage = careerPath.find((s) => s.level === activeStage);
        if (!stage) return null;
        return (
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="overflow-hidden border-2 border-primary/30">
              <div className="p-6 dak-gradient text-white">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl font-bold flex-shrink-0">
                    {stage.level}
                  </div>
                  <div>
                    <Badge variant="outline" className="bg-white/20 text-white border-white/30 mb-1">
                      Stage {stage.level} of {careerPath.length}
                    </Badge>
                    <h2 className="text-2xl font-bold">{stage.title}</h2>
                    <p className="text-white/90 text-sm mt-1">{stage.cadre}</p>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">Pay Level</div>
                    <div className="font-bold text-sm mt-1">{stage.payLevel}</div>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">Salary Range</div>
                    <div className="font-bold text-sm mt-1">{stage.salary}</div>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">Service for Next</div>
                    <div className="font-bold text-sm mt-1">{stage.minServiceForNext}</div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-sm mb-2 flex items-center gap-2">
                    <Building className="h-4 w-4 text-primary" />
                    Role Overview
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed bg-muted/30 p-4 rounded-lg border border-border">
                    {stage.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Key Responsibilities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {stage.responsibilities.map((r, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 p-2 rounded-lg border border-border bg-card"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {stage.nextStage && (
                  <div className="rounded-lg border-2 border-dashed border-primary/40 p-4 bg-primary/5">
                    <div className="text-xs uppercase font-semibold text-primary mb-1">
                      Next Promotion
                    </div>
                    <div className="font-semibold text-sm flex items-center gap-2">
                      <ArrowRight className="h-4 w-4" />
                      {careerPath.find((s) => s.id === stage.nextStage)?.title}
                      <span className="text-muted-foreground font-normal text-xs">
                        (after {stage.minServiceForNext})
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        );
      })()}
    </div>
  );
}
