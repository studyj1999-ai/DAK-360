"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Search,
  GraduationCap,
  Brain,
  FileStack,
  BarChart3,
  Calculator,
  Network,
  Shield,
  ArrowRight,
  Flame,
  Target,
  Zap,
  TrendingUp,
  BookOpen,
  Trophy,
  Sparkles,
  Mail,
  Calendar,
  CheckCircle2,
  Bell,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  roleProfiles,
  exams,
  manuals,
  circulars,
  questions,
  platformStats,
  notifications,
  type UserRole,
} from "@/data/dakOSData";

type SectionId =
  | "dashboard" | "assistant" | "knowledge" | "exam" | "learning"
  | "circulars" | "analytics" | "calculators" | "graph" | "admin";

interface Props {
  role: UserRole;
  onNavigate: (s: SectionId) => void;
  xp: number;
  level: number;
  xpToNext: number;
  streak: number;
}

export default function DashboardHome({ role, onNavigate, xp, level, xpToNext, streak }: Props) {
  const profile = roleProfiles.find((r) => r.id === role)!;

  const roleCards: Record<UserRole, Array<{ id: SectionId; label: string; desc: string; icon: any; color: string }>> = {
    ASPIRANT: [
      { id: "exam", label: "Exam Intelligence", desc: "9 exams, PYQs, mock tests, weightage analysis", icon: GraduationCap, color: "from-red-500 to-orange-500" },
      { id: "learning", label: "Learning Engine", desc: "Study planner, AI tutor, flashcards, revision", icon: Brain, color: "from-orange-500 to-amber-500" },
      { id: "assistant", label: "DAK Assistant", desc: "Ask anything, generate mocks, study plans", icon: Bot, color: "from-amber-500 to-yellow-500" },
      { id: "analytics", label: "My Analytics", desc: "Performance, weak topics, progress trends", icon: BarChart3, color: "from-rose-500 to-red-500" },
    ],
    EMPLOYEE: [
      { id: "knowledge", label: "Knowledge Engine", desc: "Search rules, SOPs, manuals — with citations", icon: Search, color: "from-orange-500 to-red-500" },
      { id: "circulars", label: "Circular Intelligence", desc: "Latest circulars, impact analysis, changes", icon: FileStack, color: "from-red-500 to-rose-500" },
      { id: "calculators", label: "Calculators", desc: "RD, TD, MIS, SCSS, NSC, KVP, PLI, RPLI", icon: Calculator, color: "from-amber-500 to-orange-500" },
      { id: "assistant", label: "DAK Assistant", desc: "Procedure guidance, rule explanations", icon: Bot, color: "from-yellow-500 to-amber-500" },
    ],
    TRAINER: [
      { id: "exam", label: "Manage Questions", desc: "Create MCQs, mock tests, track learner progress", icon: GraduationCap, color: "from-orange-500 to-red-500" },
      { id: "learning", label: "Learning Content", desc: "Build study plans, flashcards, training material", icon: Brain, color: "from-red-500 to-rose-500" },
      { id: "analytics", label: "Learner Analytics", desc: "Track learner performance & engagement", icon: BarChart3, color: "from-amber-500 to-orange-500" },
      { id: "assistant", label: "Content Assistant", desc: "AI-help to generate questions & explanations", icon: Bot, color: "from-yellow-500 to-amber-500" },
    ],
    ADMINISTRATOR: [
      { id: "admin", label: "Control Center", desc: "Users, roles, content governance, audit logs", icon: Shield, color: "from-red-600 to-rose-700" },
      { id: "analytics", label: "Platform Analytics", desc: "Usage, trends, system health, circle-wise", icon: BarChart3, color: "from-orange-600 to-red-600" },
      { id: "circulars", label: "Circular Governance", desc: "Approve, publish, track circular dissemination", icon: FileStack, color: "from-amber-600 to-orange-600" },
      { id: "knowledge", label: "Knowledge Oversight", desc: "Manual updates, rule versions, citations", icon: Search, color: "from-rose-600 to-red-700" },
    ],
    KNOWLEDGE_MANAGER: [
      { id: "circulars", label: "Circular Intake", desc: "Upload PDFs, AI-extract, link to rules", icon: FileStack, color: "from-red-500 to-orange-500" },
      { id: "knowledge", label: "Manual Curation", desc: "Manage manuals, sections, source URLs", icon: Search, color: "from-orange-500 to-amber-500" },
      { id: "graph", label: "Knowledge Graph", desc: "Visualize links between manuals, rules, circulars", icon: Network, color: "from-amber-500 to-yellow-500" },
      { id: "assistant", label: "DAK Assistant", desc: "Generate summaries, detect changes", icon: Bot, color: "from-rose-500 to-red-500" },
    ],
    SUPER_ADMIN: [
      { id: "admin", label: "Super Admin", desc: "Full system control, AI config, all entities", icon: Shield, color: "from-red-700 to-rose-900" },
      { id: "analytics", label: "Master Analytics", desc: "Nationwide view, all circles, system health", icon: BarChart3, color: "from-orange-700 to-red-700" },
      { id: "graph", label: "Knowledge Graph", desc: "Inspect full institutional memory graph", icon: Network, color: "from-amber-600 to-orange-700" },
      { id: "knowledge", label: "Knowledge Engine", desc: "Full corpus search with admin tools", icon: Search, color: "from-rose-700 to-red-800" },
    ],
  };

  const cards = roleCards[role];

  const heroStats: Record<UserRole, Array<{ label: string; value: string; icon: any; color: string }>> = {
    ASPIRANT: [
      { label: "Mocks Taken", value: "12", icon: Brain, color: "text-orange-600" },
      { label: "Avg Score", value: "78%", icon: Trophy, color: "text-red-600" },
      { label: "Weak Topics", value: "3", icon: Target, color: "text-amber-600" },
      { label: "Day Streak", value: `${streak}`, icon: Flame, color: "text-yellow-600" },
    ],
    EMPLOYEE: [
      { label: "Rules Searched", value: "47", icon: Search, color: "text-orange-600" },
      { label: "Circulars Read", value: "23", icon: FileStack, color: "text-red-600" },
      { label: "Calculators Used", value: "18", icon: Calculator, color: "text-amber-600" },
      { label: "Bookmarks", value: "31", icon: BookOpen, color: "text-yellow-600" },
    ],
    TRAINER: [
      { label: "Questions Created", value: "156", icon: Trophy, color: "text-orange-600" },
      { label: "Mock Tests", value: "24", icon: Brain, color: "text-red-600" },
      { label: "Active Learners", value: "89", icon: TrendingUp, color: "text-amber-600" },
      { label: "Avg Score", value: "72%", icon: Target, color: "text-yellow-600" },
    ],
    ADMINISTRATOR: [
      { label: "Total Users", value: "12,450", icon: TrendingUp, color: "text-orange-600" },
      { label: "Active Today", value: "8,932", icon: Zap, color: "text-red-600" },
      { label: "Pending Approvals", value: "23", icon: FileStack, color: "text-amber-600" },
      { label: "AI Queries Today", value: "3,421", icon: Bot, color: "text-yellow-600" },
    ],
    KNOWLEDGE_MANAGER: [
      { label: "Circulars Curated", value: "127", icon: FileStack, color: "text-orange-600" },
      { label: "Manuals Managed", value: `${platformStats.manuals}`, icon: BookOpen, color: "text-red-600" },
      { label: "Graph Edges", value: `${platformStats.graphEdges}`, icon: Network, color: "text-amber-600" },
      { label: "Pending Review", value: "8", icon: Target, color: "text-yellow-600" },
    ],
    SUPER_ADMIN: [
      { label: "Total Users", value: "12,450", icon: TrendingUp, color: "text-orange-600" },
      { label: "System Uptime", value: "99.97%", icon: CheckCircle2, color: "text-green-600" },
      { label: "API Latency", value: "142ms", icon: Zap, color: "text-amber-600" },
      { label: "AI Queries/Mo", value: "89,234", icon: Bot, color: "text-yellow-600" },
    ],
  };

  const stats = heroStats[role];

  return (
    <div className="space-y-6">
      {/* Hero Banner — role-aware */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-2xl dak-gradient text-white shadow-2xl shadow-primary/30"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-yellow-300 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-red-700 blur-3xl" />
        </div>
        <div className="relative p-5 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                <Sparkles className="h-3 w-3 mr-1" /> {profile.label} Mode
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30">
                {profile.tagline}
              </Badge>
              <Badge className="bg-yellow-400 text-red-700 border-yellow-300 hover:bg-yellow-300">
                v1.0 · Production-Ready
              </Badge>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold leading-tight tracking-tight">
              Welcome to <span className="text-yellow-300">DAK OS</span>
            </h1>
            <p className="text-white/90 text-sm md:text-base max-w-2xl leading-relaxed">
              The Digital Brain of India Post. {profile.description}. Access {profile.capabilities.length} primary capabilities from this dashboard.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {profile.capabilities.slice(0, 4).map((cap) => (
                <span key={cap} className="text-xs bg-white/15 backdrop-blur px-2.5 py-1 rounded-full border border-white/20">
                  {cap}
                </span>
              ))}
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="h-32 w-32 md:h-40 md:w-40 rounded-full border-4 border-dashed border-white/40 flex items-center justify-center"
            >
              <div className="h-20 w-20 md:h-28 md:w-28 rounded-full bg-white/15 backdrop-blur flex items-center justify-center shadow-2xl">
                <Mail className="h-10 w-10 md:h-14 md:w-14 text-white" />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Role-specific Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-4 dak-card-hover">
                <div className="flex items-center gap-3">
                  <div className={`h-9 w-9 rounded-lg bg-muted/40 flex items-center justify-center ${stat.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xl font-bold leading-tight">{stat.value}</div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground truncate">{stat.label}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* XP Progress (Aspirant/Trainer only) */}
      {(role === "ASPIRANT" || role === "TRAINER") && (
        <Card className="p-5 border-2 border-primary/20 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              <span className="font-semibold text-sm">Level {level} · {xp} XP</span>
            </div>
            <span className="text-xs text-muted-foreground">{xpToNext} XP to next level</span>
          </div>
          <Progress value={(200 - xpToNext) / 200 * 100} className="h-2.5" />
        </Card>
      )}

      {/* Role-aware Quick Actions */}
      <div>
        <h2 className="text-base md:text-lg font-bold mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          {role === "ASPIRANT" && "Continue Learning"}
          {role === "EMPLOYEE" && "Daily Productivity"}
          {role === "TRAINER" && "Trainer Toolkit"}
          {role === "ADMINISTRATOR" && "Admin Actions"}
          {role === "KNOWLEDGE_MANAGER" && "Curator Workspace"}
          {role === "SUPER_ADMIN" && "Super Admin Tools"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => onNavigate(card.id)}
                className="group text-left"
              >
                <Card className="p-4 h-full dak-card-hover border-border hover:border-primary/40 relative overflow-hidden">
                  <div className={`absolute top-0 right-0 h-16 w-16 rounded-bl-full bg-gradient-to-br ${card.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                  <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-2.5 shadow-md`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-bold text-sm mb-1">{card.label}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{card.desc}</p>
                  <ArrowRight className="h-3 w-3 mt-2 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Card>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Two-column row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Notifications */}
        <Card className="p-4 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" /> Recent Updates
            </h3>
            <Button variant="ghost" size="sm" className="text-xs h-7">View all</Button>
          </div>
          <div className="space-y-2.5">
            {notifications.slice(0, 4).map((n) => (
              <div
                key={n.id}
                className={`flex items-start gap-3 p-2.5 rounded-lg border ${
                  n.priority === "critical" ? "border-red-300 bg-red-50/50 dark:bg-red-950/20" :
                  n.priority === "high" ? "border-orange-300 bg-orange-50/50 dark:bg-orange-950/20" :
                  "border-border"
                }`}
              >
                <div className={`h-2 w-2 rounded-full mt-1.5 flex-shrink-0 ${
                  n.priority === "critical" ? "bg-red-500" :
                  n.priority === "high" ? "bg-orange-500" :
                  "bg-blue-500"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-xs">{n.title}</div>
                  <div className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{n.body}</div>
                  <div className="text-[10px] text-muted-foreground mt-1">{n.publishedAt}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Platform Stats */}
        <Card className="p-4">
          <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
            <BarChart3 className="h-4 w-4 text-primary" /> Knowledge Universe
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Exams", value: platformStats.exams, icon: GraduationCap },
              { label: "Manuals", value: platformStats.manuals, icon: BookOpen },
              { label: "Rules", value: platformStats.rules, icon: Search },
              { label: "Circulars", value: platformStats.circulars, icon: FileStack },
              { label: "Questions", value: platformStats.questions, icon: Trophy },
              { label: "Circles", value: platformStats.circles, icon: Network },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="rounded-lg border border-border p-2.5 text-center">
                  <Icon className="h-3.5 w-3.5 mx-auto mb-1 text-primary" />
                  <div className="text-lg font-bold leading-tight">{s.value}</div>
                  <div className="text-[9px] uppercase text-muted-foreground">{s.label}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Quick Recommended Action */}
      <Card className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-900">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center flex-shrink-0">
            <Calendar className="h-5 w-5 text-amber-600" />
          </div>
          <div className="flex-1">
            <Badge variant="outline" className="mb-1.5 border-amber-300 text-amber-700 dark:text-amber-300 text-[10px]">
              Recommended Today
            </Badge>
            <p className="text-sm leading-relaxed">
              {role === "ASPIRANT" && <><strong>Take today's mock test</strong> — 10 MCQs on PO Guide Part I (high-weightage topic). Estimated time: 10 minutes. Earn up to 200 XP.</>}
              {role === "EMPLOYEE" && <><strong>Read SB Order 17/2025</strong> — Q2 FY26 interest rate revision effective 1 July. SSY revised to 8.3%. All CBS to be updated by 30 June EOD.</>}
              {role === "TRAINER" && <><strong>Review 5 pending questions</strong> in the Question Bank awaiting approval. Use AI Assistant to generate explanations for new submissions.</>}
              {role === "ADMINISTRATOR" && <><strong>Audit log review</strong> — 5 critical actions logged today. Verify circular.publish and user.role_change events match authorized workflows.</>}
              {role === "KNOWLEDGE_MANAGER" && <><strong>8 circulars pending</strong> metadata extraction & rule-linking. Use Circular Intelligence upload pipeline to process new PDFs.</>}
              {role === "SUPER_ADMIN" && <><strong>System health check</strong> — API latency at 142ms (target &lt; 200ms). AI backend healthy. Review Q2 FY26 deployment readiness checklist.</>}
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-3 h-7 text-xs"
              onClick={() => onNavigate(
                role === "ASPIRANT" ? "exam" :
                role === "EMPLOYEE" ? "circulars" :
                role === "TRAINER" ? "exam" :
                role === "ADMINISTRATOR" ? "admin" :
                role === "KNOWLEDGE_MANAGER" ? "circulars" : "analytics"
              )}
            >
              Take Action <ArrowRight className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
