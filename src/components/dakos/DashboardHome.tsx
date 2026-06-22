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
  Package,
  User,
  ShieldCheck,
  Settings,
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
  | "circulars" | "analytics" | "calculators" | "graph"
  | "products" | "financial" | "advisory" | "claims"
  | "settings" | "admin";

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
      { id: "exam", label: "Exam Intelligence", desc: "PYQs, mock tests, weightage", icon: GraduationCap, color: "from-red-500 to-orange-500" },
      { id: "learning", label: "Learning Engine", desc: "Study planner, flashcards, AI tutor", icon: Brain, color: "from-orange-500 to-amber-500" },
      { id: "assistant", label: "DAK Assistant", desc: "Ask anything, generate mocks", icon: Bot, color: "from-amber-500 to-yellow-500" },
      { id: "analytics", label: "My Analytics", desc: "Performance, weak topics, trends", icon: BarChart3, color: "from-rose-500 to-red-500" },
    ],
    EMPLOYEE: [
      { id: "knowledge", label: "Knowledge Engine", desc: "Search rules, SOPs, manuals", icon: Search, color: "from-orange-500 to-red-500" },
      { id: "circulars", label: "Circular Intelligence", desc: "Latest circulars, impact analysis", icon: FileStack, color: "from-red-500 to-rose-500" },
      { id: "products", label: "Products & Services", desc: "12 products with full details", icon: Package, color: "from-amber-500 to-orange-500" },
      { id: "financial", label: "Financial Intelligence", desc: "Calculators, rates, projections", icon: Sparkles, color: "from-yellow-500 to-amber-500" },
    ],
    TRAINER: [
      { id: "exam", label: "Manage Questions", desc: "Create MCQs, mock tests", icon: GraduationCap, color: "from-orange-500 to-red-500" },
      { id: "learning", label: "Learning Content", desc: "Study plans, flashcards", icon: Brain, color: "from-red-500 to-rose-500" },
      { id: "analytics", label: "Learner Analytics", desc: "Track performance", icon: BarChart3, color: "from-amber-500 to-orange-500" },
      { id: "assistant", label: "Content Assistant", desc: "AI question generation", icon: Bot, color: "from-yellow-500 to-amber-500" },
    ],
    ADMINISTRATOR: [
      { id: "admin", label: "Control Center", desc: "Users, roles, audit logs", icon: Shield, color: "from-red-600 to-rose-700" },
      { id: "analytics", label: "Platform Analytics", desc: "Usage, trends, health", icon: BarChart3, color: "from-orange-600 to-red-600" },
      { id: "circulars", label: "Circular Governance", desc: "Approve, publish, track", icon: FileStack, color: "from-amber-600 to-orange-600" },
      { id: "knowledge", label: "Knowledge Oversight", desc: "Manuals, rules, citations", icon: Search, color: "from-rose-600 to-red-700" },
    ],
    KNOWLEDGE_MANAGER: [
      { id: "circulars", label: "Circular Intake", desc: "Upload PDFs, AI-extract", icon: FileStack, color: "from-red-500 to-orange-500" },
      { id: "knowledge", label: "Manual Curation", desc: "Manage manuals, sections", icon: Search, color: "from-orange-500 to-amber-500" },
      { id: "graph", label: "Knowledge Graph", desc: "Visualize connections", icon: Network, color: "from-amber-500 to-yellow-500" },
      { id: "assistant", label: "DAK Assistant", desc: "Summaries, change detection", icon: Bot, color: "from-rose-500 to-red-500" },
    ],
    SUPER_ADMIN: [
      { id: "admin", label: "Super Admin", desc: "Full system control, AI config", icon: Shield, color: "from-red-700 to-rose-900" },
      { id: "analytics", label: "Master Analytics", desc: "All circles, system health", icon: BarChart3, color: "from-orange-700 to-red-700" },
      { id: "graph", label: "Knowledge Graph", desc: "Full institutional memory", icon: Network, color: "from-amber-600 to-orange-700" },
      { id: "knowledge", label: "Knowledge Engine", desc: "Full corpus search", icon: Search, color: "from-rose-700 to-red-800" },
    ],
  };

  const cards = roleCards[role];

  const heroStats: Record<UserRole, Array<{ label: string; value: string; icon: any; color: string }>> = {
    ASPIRANT: [
      { label: "Mocks", value: "12", icon: Brain, color: "text-orange-600" },
      { label: "Avg Score", value: "78%", icon: Trophy, color: "text-red-600" },
      { label: "Weak Topics", value: "3", icon: Target, color: "text-amber-600" },
      { label: "Streak", value: `${streak}d`, icon: Flame, color: "text-yellow-600" },
    ],
    EMPLOYEE: [
      { label: "Rules Searched", value: "47", icon: Search, color: "text-orange-600" },
      { label: "Circulars Read", value: "23", icon: FileStack, color: "text-red-600" },
      { label: "Calculators", value: "18", icon: Calculator, color: "text-amber-600" },
      { label: "Bookmarks", value: "31", icon: BookOpen, color: "text-yellow-600" },
    ],
    TRAINER: [
      { label: "Questions", value: "156", icon: Trophy, color: "text-orange-600" },
      { label: "Mock Tests", value: "24", icon: Brain, color: "text-red-600" },
      { label: "Learners", value: "89", icon: TrendingUp, color: "text-amber-600" },
      { label: "Avg Score", value: "72%", icon: Target, color: "text-yellow-600" },
    ],
    ADMINISTRATOR: [
      { label: "Total Users", value: "12,450", icon: TrendingUp, color: "text-orange-600" },
      { label: "Active Today", value: "8,932", icon: Zap, color: "text-red-600" },
      { label: "Pending", value: "23", icon: FileStack, color: "text-amber-600" },
      { label: "AI Queries", value: "3,421", icon: Bot, color: "text-yellow-600" },
    ],
    KNOWLEDGE_MANAGER: [
      { label: "Circulars", value: "127", icon: FileStack, color: "text-orange-600" },
      { label: "Manuals", value: `${platformStats.manuals}`, icon: BookOpen, color: "text-red-600" },
      { label: "Graph Edges", value: `${platformStats.graphEdges}`, icon: Network, color: "text-amber-600" },
      { label: "Pending", value: "8", icon: Target, color: "text-yellow-600" },
    ],
    SUPER_ADMIN: [
      { label: "Users", value: "12,450", icon: TrendingUp, color: "text-orange-600" },
      { label: "Uptime", value: "99.97%", icon: CheckCircle2, color: "text-green-600" },
      { label: "Latency", value: "142ms", icon: Zap, color: "text-amber-600" },
      { label: "AI/Mo", value: "89,234", icon: Bot, color: "text-yellow-600" },
    ],
  };

  const stats = heroStats[role];

  return (
    <div className="space-y-3">
      {/* Compact Hero Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-xl dak-gradient text-white shadow-lg shadow-primary/30"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-yellow-300 blur-3xl" />
        </div>
        <div className="relative p-4 md:p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-lg bg-white/15 backdrop-blur flex items-center justify-center flex-shrink-0">
            <Mail className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
              <Badge className="bg-white/20 text-white border-white/30 text-[9px] py-0">
                {profile.label} Mode
              </Badge>
              <Badge className="bg-yellow-400/90 text-red-700 border-0 text-[9px] py-0">
                v1.0
              </Badge>
            </div>
            <h1 className="text-lg md:text-xl font-extrabold leading-tight">
              Welcome to <span className="text-yellow-300">DAK OS</span>
            </h1>
            <p className="text-white/80 text-[11px] leading-snug mt-0.5 line-clamp-2">
              {profile.description}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Compact Stats Row — smaller boxes */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Card className="p-2 dak-card-hover">
                <div className="flex items-center gap-1.5">
                  <div className={`h-6 w-6 rounded bg-muted/40 flex items-center justify-center ${stat.color} flex-shrink-0`}>
                    <Icon className="h-3 w-3" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold leading-tight">{stat.value}</div>
                    <div className="text-[8px] uppercase tracking-wide text-muted-foreground truncate">{stat.label}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* XP Progress — compact */}
      {(role === "ASPIRANT" || role === "TRAINER") && (
        <Card className="p-3 border border-primary/20 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Trophy className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold">Level {level} - {xp} XP</span>
            </div>
            <span className="text-[10px] text-muted-foreground">{xpToNext} XP to next</span>
          </div>
          <Progress value={(200 - xpToNext) / 200 * 100} className="h-1.5" />
        </Card>
      )}

      {/* Quick Actions — compact grid, smaller cards */}
      <div>
        <h2 className="text-xs font-bold mb-2 flex items-center gap-1.5 uppercase tracking-wide text-muted-foreground">
          {role === "ASPIRANT" && "Continue Learning"}
          {role === "EMPLOYEE" && "Daily Productivity"}
          {role === "TRAINER" && "Trainer Toolkit"}
          {role === "ADMINISTRATOR" && "Admin Actions"}
          {role === "KNOWLEDGE_MANAGER" && "Curator Workspace"}
          {role === "SUPER_ADMIN" && "Super Admin Tools"}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => onNavigate(card.id)}
                className="group text-left"
              >
                <Card className="p-2.5 h-full dak-card-hover border-border hover:border-primary/40 relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className={`h-7 w-7 rounded-md bg-gradient-to-br ${card.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="h-3.5 w-3.5 text-white" />
                    </div>
                    <h3 className="font-bold text-xs leading-tight">{card.label}</h3>
                  </div>
                  <p className="text-[10px] text-muted-foreground line-clamp-1">{card.desc}</p>
                </Card>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Two-column — compact */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
        {/* Recent Notifications — compact */}
        <Card className="p-3 lg:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-xs flex items-center gap-1.5">
              <Bell className="h-3.5 w-3.5 text-primary" /> Recent Updates
            </h3>
          </div>
          <div className="space-y-1.5 max-h-48 overflow-y-auto dak-scroll">
            {notifications.slice(0, 4).map((n) => (
              <div
                key={n.id}
                className={`flex items-start gap-2 p-2 rounded-md border ${
                  n.priority === "critical" ? "border-red-300 bg-red-50/50 dark:bg-red-950/20" :
                  n.priority === "high" ? "border-orange-300 bg-orange-50/50 dark:bg-orange-950/20" :
                  "border-border"
                }`}
              >
                <div className={`h-1.5 w-1.5 rounded-full mt-1 flex-shrink-0 ${
                  n.priority === "critical" ? "bg-red-500" :
                  n.priority === "high" ? "bg-orange-500" : "bg-blue-500"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[11px] leading-tight">{n.title}</div>
                  <div className="text-[10px] text-muted-foreground line-clamp-1 mt-0.5">{n.body}</div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">{n.publishedAt}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Platform Stats — compact */}
        <Card className="p-3">
          <h3 className="font-bold text-xs flex items-center gap-1.5 mb-2">
            <BarChart3 className="h-3.5 w-3.5 text-primary" /> Knowledge Base
          </h3>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: "Exams", value: platformStats.exams, icon: GraduationCap },
              { label: "Manuals", value: platformStats.manuals, icon: BookOpen },
              { label: "Rules", value: platformStats.rules, icon: Search },
              { label: "Circulars", value: platformStats.circulars, icon: FileStack },
              { label: "Questions", value: platformStats.questions, icon: Trophy },
              { label: "Graph", value: platformStats.graphNodes, icon: Network },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="rounded-md border border-border p-1.5 text-center">
                  <Icon className="h-3 w-3 mx-auto mb-0.5 text-primary" />
                  <div className="text-sm font-bold leading-tight">{s.value}</div>
                  <div className="text-[8px] uppercase text-muted-foreground">{s.label}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Recommended Action — compact */}
      <Card className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-900">
        <div className="flex items-start gap-2">
          <div className="h-8 w-8 rounded-md bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center flex-shrink-0">
            <Calendar className="h-4 w-4 text-amber-600" />
          </div>
          <div className="flex-1 min-w-0">
            <Badge variant="outline" className="mb-1 border-amber-300 text-amber-700 dark:text-amber-300 text-[9px] py-0">
              Recommended
            </Badge>
            <p className="text-xs leading-relaxed">
              {role === "ASPIRANT" && <><strong>Take today's mock test</strong> - 10 MCQs on PO Guide Part I. Earn up to 200 XP.</>}
              {role === "EMPLOYEE" && <><strong>Read SB Order 09/2026</strong> - Q1 FY27 interest rate revision. RD 6.8%, MIS 7.5%.</>}
              {role === "TRAINER" && <><strong>Review 5 pending questions</strong> awaiting approval. Use AI to generate explanations.</>}
              {role === "ADMINISTRATOR" && <><strong>Audit log review</strong> - 5 critical actions logged today.</>}
              {role === "KNOWLEDGE_MANAGER" && <><strong>8 circulars pending</strong> metadata extraction & rule-linking.</>}
              {role === "SUPER_ADMIN" && <><strong>System health check</strong> - API latency 142ms. All systems operational.</>}
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-1.5 h-6 text-[10px]"
              onClick={() => onNavigate(
                role === "ASPIRANT" ? "exam" :
                role === "EMPLOYEE" ? "circulars" :
                role === "TRAINER" ? "exam" :
                role === "ADMINISTRATOR" ? "admin" :
                role === "KNOWLEDGE_MANAGER" ? "circulars" : "analytics"
              )}
            >
              Go <ArrowRight className="h-2.5 w-2.5 ml-0.5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
