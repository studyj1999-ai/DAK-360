"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Search,
  GraduationCap,
  Brain,
  FileStack,
  BarChart3,
  Network,
  Shield,
  ArrowRight,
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
import {
  roleProfiles,
  platformStats,
  notifications,
  type UserRole,
} from "@/data/dakOSData";

type SectionId =
  | "dashboard" | "assistant" | "knowledge" | "exam" | "learning"
  | "circulars" | "analytics" | "calculators" | "graph"
  | "products" | "financial" | "advisory" | "claims"
  | "settings" | "github" | "admin";

interface Props {
  role: UserRole;
  onNavigate: (s: SectionId) => void;
  xp: number;
  level: number;
  xpToNext: number;
  streak: number;
}

export default function DashboardHome({ role, onNavigate }: Props) {
  const profile = roleProfiles.find((r) => r.id === role)!;

  const roleCards: Record<UserRole, Array<{ id: SectionId; label: string; desc: string; icon: any; color: string }>> = {
    ASPIRANT: [
      { id: "exam", label: "Exam Intelligence", desc: "PYQs, mock tests, 8 exams, study materials", icon: GraduationCap, color: "from-red-500 to-orange-500" },
      { id: "learning", label: "Learning Engine", desc: "Study planner, flashcards, AI tutor", icon: Brain, color: "from-orange-500 to-amber-500" },
      { id: "assistant", label: "DAK Assistant", desc: "AI-powered exam queries", icon: Bot, color: "from-amber-500 to-yellow-500" },
      { id: "analytics", label: "Analytics", desc: "Performance tracking", icon: BarChart3, color: "from-rose-500 to-red-500" },
    ],
    EMPLOYEE: [
      { id: "knowledge", label: "Knowledge Engine", desc: "Search rules, manuals, SOPs", icon: Search, color: "from-orange-500 to-red-500" },
      { id: "circulars", label: "Circular Intelligence", desc: "Latest circulars & impact analysis", icon: FileStack, color: "from-red-500 to-rose-500" },
      { id: "products", label: "Products & Services", desc: "12 products with full details", icon: Package, color: "from-amber-500 to-orange-500" },
      { id: "claims", label: "Claim Intelligence", desc: "Claim procedures & validation", icon: ShieldCheck, color: "from-yellow-500 to-amber-500" },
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
      { id: "admin", label: "Super Admin", desc: "Full system control", icon: Shield, color: "from-red-700 to-rose-900" },
      { id: "analytics", label: "Master Analytics", desc: "All circles, system health", icon: BarChart3, color: "from-orange-700 to-red-700" },
      { id: "graph", label: "Knowledge Graph", desc: "Full institutional memory", icon: Network, color: "from-amber-600 to-orange-700" },
      { id: "knowledge", label: "Knowledge Engine", desc: "Full corpus search", icon: Search, color: "from-rose-700 to-red-800" },
    ],
  };

  const cards = roleCards[role];

  const heroStats: Record<UserRole, Array<{ label: string; value: string; icon: any; color: string }>> = {
    ASPIRANT: [
      { label: "Questions", value: "60", icon: Trophy, color: "text-orange-600" },
      { label: "Exams", value: "8", icon: GraduationCap, color: "text-red-600" },
      { label: "Flashcards", value: "30", icon: Brain, color: "text-amber-600" },
      { label: "Study Notes", value: "4", icon: BookOpen, color: "text-yellow-600" },
    ],
    EMPLOYEE: [
      { label: "Products", value: "12", icon: Package, color: "text-orange-600" },
      { label: "Manuals", value: "12", icon: BookOpen, color: "text-red-600" },
      { label: "Claim Procedures", value: "15", icon: ShieldCheck, color: "text-amber-600" },
      { label: "Circulars", value: "7", icon: FileStack, color: "text-yellow-600" },
    ],
    TRAINER: [
      { label: "Questions", value: "60", icon: Trophy, color: "text-orange-600" },
      { label: "Mock Tests", value: "Unlimited", icon: Brain, color: "text-red-600" },
      { label: "Study Materials", value: "4", icon: BookOpen, color: "text-amber-600" },
      { label: "Flashcards", value: "30", icon: Brain, color: "text-yellow-600" },
    ],
    ADMINISTRATOR: [
      { label: "Total Users", value: "12,450", icon: TrendingUp, color: "text-orange-600" },
      { label: "Active Today", value: "8,932", icon: TrendingUp, color: "text-red-600" },
      { label: "Content Items", value: "1,200+", icon: FileStack, color: "text-amber-600" },
      { label: "AI Queries", value: "3,421", icon: Bot, color: "text-yellow-600" },
    ],
    KNOWLEDGE_MANAGER: [
      { label: "Circulars", value: "127", icon: FileStack, color: "text-orange-600" },
      { label: "Manuals", value: "12", icon: BookOpen, color: "text-red-600" },
      { label: "Graph Nodes", value: "58", icon: Network, color: "text-amber-600" },
      { label: "Graph Edges", value: "55", icon: Network, color: "text-yellow-600" },
    ],
    SUPER_ADMIN: [
      { label: "Users", value: "12,450", icon: TrendingUp, color: "text-orange-600" },
      { label: "Uptime", value: "99.97%", icon: CheckCircle2, color: "text-green-600" },
      { label: "API Latency", value: "142ms", icon: TrendingUp, color: "text-amber-600" },
      { label: "Data Models", value: "21", icon: Network, color: "text-yellow-600" },
    ],
  };

  const stats = heroStats[role];

  return (
    <div className="space-y-3">
      {/* Professional Hero Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-xl dak-gradient text-white shadow-lg shadow-primary/30"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-yellow-300 blur-3xl" />
        </div>
        <div className="relative p-4 md:p-6">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge className="bg-white/20 text-white border-white/30 text-[10px] py-0">
              {profile.label} Mode
            </Badge>
            <Badge className="bg-white/20 text-white border-white/30 text-[10px] py-0">
              v1.0
            </Badge>
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold leading-tight mb-2">
            DAK OS — Postal Intelligence & Learning Operating System
          </h1>
          <p className="text-white/80 text-xs md:text-sm leading-relaxed max-w-3xl">
            An enterprise-grade platform that transforms India Post's scattered knowledge into searchable,
            explainable, intelligent digital infrastructure. Features AI-powered rule search, exam intelligence
            with question scoring, circular impact analysis, financial projections, customer advisory engine,
            and institutional knowledge graph — serving aspirants, employees, trainers, and administrators
            across 18 postal circles nationwide.
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {profile.capabilities.slice(0, 5).map((cap) => (
              <span key={cap} className="text-[10px] bg-white/15 backdrop-blur px-2 py-0.5 rounded-full border border-white/20">
                {cap}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Stats Row — compact */}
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

      {/* Quick Actions — compact */}
      <div>
        <h2 className="text-xs font-bold mb-2 uppercase tracking-wide text-muted-foreground">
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
        {/* Recent Notifications */}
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
                <div className={`h-1.5 w-1.5 rounded-full mt-1 flex-shrink-0 ${n.priority === "critical" ? "bg-red-500" : n.priority === "high" ? "bg-orange-500" : "bg-blue-500"}`} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[11px] leading-tight">{n.title}</div>
                  <div className="text-[10px] text-muted-foreground line-clamp-1 mt-0.5">{n.body}</div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">{n.publishedAt}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Platform Stats */}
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

      {/* Recommended Action */}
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
              {role === "ASPIRANT" && <><strong>Take a mock test</strong> — 10 MCQs on PO Guide Part I. Test your preparation level.</>}
              {role === "EMPLOYEE" && <><strong>Read SB Order 09/2026</strong> — Q1 FY27 interest rate revision. RD 6.8%, MIS 7.5%.</>}
              {role === "TRAINER" && <><strong>Review pending questions</strong> awaiting approval. Use AI to generate explanations.</>}
              {role === "ADMINISTRATOR" && <><strong>Audit log review</strong> — 5 critical actions logged today.</>}
              {role === "KNOWLEDGE_MANAGER" && <><strong>8 circulars pending</strong> metadata extraction & rule-linking.</>}
              {role === "SUPER_ADMIN" && <><strong>System health check</strong> — API latency 142ms. All systems operational.</>}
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
