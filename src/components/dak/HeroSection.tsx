"use client";

import {
  Mail,
  Flame,
  Target,
  TrendingUp,
  BookOpen,
  Brain,
  Trophy,
  Bot,
  ArrowRight,
  Sparkles,
  Zap,
  Award,
  Calendar,
} from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { totalResources } from "@/data/postalData";

type SectionId =
  | "home"
  | "exams"
  | "manuals"
  | "mock-test"
  | "flashcards"
  | "pyq"
  | "videos"
  | "career"
  | "affairs"
  | "tips"
  | "assistant";

interface Props {
  onNavigate: (s: SectionId) => void;
  xp: number;
  level: number;
  xpToNext: number;
  streak: number;
}

export default function HeroSection({ onNavigate, xp, level, xpToNext, streak }: Props) {
  const quickActions = [
    {
      id: "exams" as SectionId,
      label: "Browse Exams",
      desc: "GDS→MTS, Postman, PA/SA, IP, ASP",
      icon: BookOpen,
      color: "from-red-500 to-orange-500",
    },
    {
      id: "mock-test" as SectionId,
      label: "Take Mock Test",
      desc: "20 MCQs across all sections",
      icon: Brain,
      color: "from-orange-500 to-amber-500",
    },
    {
      id: "assistant" as SectionId,
      label: "Ask AI DAK Mitra",
      desc: "Your 24×7 study buddy",
      icon: Bot,
      color: "from-amber-500 to-yellow-500",
    },
    {
      id: "pyq" as SectionId,
      label: "Solve PYQs",
      desc: "Real past-year questions",
      icon: Trophy,
      color: "from-rose-500 to-red-500",
    },
  ];

  const stats = [
    { label: "Exams Covered", value: totalResources.exams, icon: Award },
    { label: "Manuals", value: totalResources.manuals, icon: BookOpen },
    { label: "Mock MCQs", value: totalResources.mcqs, icon: Brain },
    { label: "PYQs", value: totalResources.pyqs, icon: Trophy },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl dak-gradient text-white shadow-2xl shadow-primary/30"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-yellow-300 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-red-700 blur-3xl" />
        </div>
        <div className="relative p-6 md:p-12 grid md:grid-cols-5 gap-6 items-center">
          <div className="md:col-span-3 space-y-4">
            <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
              <Sparkles className="h-3 w-3 mr-1" /> India Post · Departmental Exams
            </Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Your Complete Path to <br />
              <span className="text-yellow-300">Postal Service Success</span>
            </h1>
            <p className="text-white/90 text-base md:text-lg max-w-2xl leading-relaxed">
              One unified platform for all India Post internal exams —{" "}
              <strong>GDS to MTS, Postman/Mail Guard (combined), Postal Assistant, Inspector of Posts, and ASP</strong>.
              Manuals, mock tests, PYQs, flashcards, AI guidance — all in one place.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => onNavigate("exams")}
                className="bg-white text-red-600 hover:bg-yellow-50 font-bold shadow-lg"
              >
                Start Learning <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate("assistant")}
                className="bg-white/10 text-white border-white/40 hover:bg-white/20 backdrop-blur"
              >
                <Bot className="h-4 w-4 mr-2" /> Ask AI Mentor
              </Button>
            </div>
          </div>
          <div className="md:col-span-2 flex justify-center">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="h-48 w-48 md:h-56 md:w-56 rounded-full border-4 border-dashed border-white/40 flex items-center justify-center"
              >
                <div className="h-32 w-32 md:h-40 md:w-40 rounded-full bg-white/15 backdrop-blur flex items-center justify-center shadow-2xl">
                  <Mail className="h-16 w-16 md:h-20 md:w-20 text-white" />
                </div>
              </motion.div>
              <div className="absolute -top-3 -right-3 h-14 w-14 rounded-full bg-yellow-400 text-red-700 flex items-center justify-center font-bold text-xs shadow-xl">
                <div className="text-center">
                  <div className="text-[9px]">EST.</div>
                  <div className="text-sm leading-none">1854</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* User Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <Card className="p-4 dak-card-hover border-orange-200 dark:border-orange-900/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center">
              <Flame className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{streak}</div>
              <div className="text-xs text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </Card>
        <Card className="p-4 dak-card-hover border-red-200 dark:border-red-900/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-red-100 dark:bg-red-950/40 flex items-center justify-center">
              <Target className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{xp}</div>
              <div className="text-xs text-muted-foreground">XP Earned</div>
            </div>
          </div>
        </Card>
        <Card className="p-4 dak-card-hover border-amber-200 dark:border-amber-900/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center">
              <Zap className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">Lvl {level}</div>
              <div className="text-xs text-muted-foreground">Current Level</div>
            </div>
          </div>
        </Card>
        <Card className="p-4 dak-card-hover border-yellow-200 dark:border-yellow-900/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-yellow-100 dark:bg-yellow-950/40 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-yellow-700" />
            </div>
            <div>
              <div className="text-2xl font-bold">{xpToNext}</div>
              <div className="text-xs text-muted-foreground">XP to Next</div>
            </div>
          </div>
        </Card>
      </div>

      {/* XP Progress */}
      <Card className="p-5 border-2 border-primary/20 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            <span className="font-semibold">Level {level} Progress</span>
          </div>
          <span className="text-xs text-muted-foreground">
            {200 - xpToNext}/200 XP in current level
          </span>
        </div>
        <Progress value={(200 - xpToNext) / 200 * 100} className="h-3" />
        <p className="text-xs text-muted-foreground mt-2">
          Earn XP by taking mock tests, reviewing flashcards, and asking the AI assistant. Reach
          Level 10 to unlock the "Postal Champion" badge!
        </p>
      </Card>

      {/* Quick Action Cards */}
      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, i) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => onNavigate(action.id)}
                className="group text-left"
              >
                <Card className="p-5 h-full dak-card-hover border-border hover:border-primary/40 relative overflow-hidden">
                  <div
                    className={`absolute top-0 right-0 h-20 w-20 rounded-bl-full bg-gradient-to-br ${action.color} opacity-10 group-hover:opacity-20 transition-opacity`}
                  />
                  <div
                    className={`h-11 w-11 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 shadow-md`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-bold mb-1">{action.label}</h3>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                  <ArrowRight className="h-4 w-4 mt-3 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Card>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Resource Stats */}
      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          Knowledge Base at a Glance
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-5 text-center dak-card-hover">
                  <div className="h-12 w-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl font-extrabold text-primary">{stat.value}+</div>
                  <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">
                    {stat.label}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Daily Tip */}
      <Card className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-900/50">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center flex-shrink-0">
            <Calendar className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <Badge variant="outline" className="mb-2 border-amber-300 text-amber-700 dark:text-amber-300">
              Tip of the Day
            </Badge>
            <p className="text-sm leading-relaxed">
              <strong>Master PO Guide Part I first.</strong> It is the single most important resource
              across all postal exams — from GDS-MTS to ASP. Allocate 60% of your study time to
              postal manuals and 40% to general subjects. Hand-written notes improve retention by
              40%. Read each manual at least 3 times before the exam.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
