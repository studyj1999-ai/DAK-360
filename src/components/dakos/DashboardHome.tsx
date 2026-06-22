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
  BookOpen,
  Trophy,
  Package,
  ShieldCheck,
  Calculator,
  User,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleProfiles, type UserRole } from "@/data/dakOSData";

// Per-card gradient colors (cycled) — restored colored look on quick-nav cards
const navGradients = [
  "from-red-500 to-orange-500",
  "from-orange-500 to-amber-500",
  "from-amber-500 to-yellow-500",
  "from-rose-500 to-red-500",
  "from-red-500 to-rose-500",
  "from-yellow-500 to-amber-500",
  "from-amber-600 to-orange-600",
  "from-orange-600 to-red-600",
];

type SectionId =
  | "dashboard" | "assistant" | "knowledge" | "exam" | "learning"
  | "circulars" | "analytics" | "calculators" | "graph"
  | "products" | "financial" | "advisory" | "claims"
  | "calendar" | "settings" | "github" | "admin";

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

  // Compact role-specific navigation - no oversized cards
  const roleNav: Record<UserRole, Array<{ id: SectionId; label: string; desc: string; icon: any }>> = {
    ASPIRANT: [
      { id: "exam", label: "Digital Academy", desc: "Study chapters, PYQs, mock tests", icon: GraduationCap },
      { id: "learning", label: "Learning Engine", desc: "Plans, flashcards, AI tutor", icon: Brain },
      { id: "assistant", label: "DAK Assistant", desc: "Ask any postal question", icon: Bot },
      { id: "analytics", label: "Performance", desc: "Track your progress", icon: BarChart3 },
    ],
    EMPLOYEE: [
      { id: "knowledge", label: "Knowledge Engine", desc: "Search rules & manuals", icon: Search },
      { id: "products", label: "Products & Services", desc: "12 products, full details", icon: Package },
      { id: "advisory", label: "Smart Advisor", desc: "Recommend schemes to customers", icon: User },
      { id: "claims", label: "Claim Intelligence", desc: "Claim procedures & validation", icon: ShieldCheck },
    ],
    TRAINER: [
      { id: "exam", label: "Question Bank", desc: "Create MCQs, manage mock tests", icon: GraduationCap },
      { id: "learning", label: "Learning Content", desc: "Study plans & flashcards", icon: Brain },
      { id: "analytics", label: "Learner Analytics", desc: "Track student performance", icon: BarChart3 },
      { id: "assistant", label: "Content Assistant", desc: "AI question generation", icon: Bot },
    ],
    ADMINISTRATOR: [
      { id: "admin", label: "Control Center", desc: "Users, roles, audit logs", icon: Shield },
      { id: "analytics", label: "Platform Analytics", desc: "Usage & system health", icon: BarChart3 },
      { id: "circulars", label: "Circular Governance", desc: "Approve, publish, track", icon: FileStack },
      { id: "knowledge", label: "Knowledge Oversight", desc: "Manuals & citations", icon: Search },
    ],
    KNOWLEDGE_MANAGER: [
      { id: "circulars", label: "Circular Intake", desc: "Upload PDFs, AI-extract", icon: FileStack },
      { id: "knowledge", label: "Manual Curation", desc: "Manage manuals & sections", icon: Search },
      { id: "graph", label: "Knowledge Graph", desc: "Visualize connections", icon: Network },
      { id: "assistant", label: "DAK Assistant", desc: "Summaries & change detection", icon: Bot },
    ],
    SUPER_ADMIN: [
      { id: "admin", label: "Super Admin", desc: "Full system control", icon: Shield },
      { id: "analytics", label: "Master Analytics", desc: "All circles, system health", icon: BarChart3 },
      { id: "graph", label: "Knowledge Graph", desc: "Full institutional memory", icon: Network },
      { id: "knowledge", label: "Knowledge Engine", desc: "Full corpus search", icon: Search },
    ],
  };

  const nav = roleNav[role];

  return (
    <div className="space-y-4">
      {/* Hero banner — restored gradient (compact, no oversized hero) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-xl dak-gradient text-white shadow-lg shadow-primary/30"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-yellow-300 blur-3xl" />
        </div>
        <div className="relative p-4 md:p-5">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge className="bg-white/20 text-white border-white/30 text-[10px] py-0">
              {profile.label} Mode
            </Badge>
            <Badge className="bg-white/20 text-white border-white/30 text-[10px] py-0">
              v1.0
            </Badge>
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold leading-tight mb-1">
            The Digital Brain of India Post
          </h1>
          <p className="text-white/80 text-xs">
            Learn. Search. Prepare. Serve.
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

      {/* Quick Navigation - compact grid with per-card gradient icons */}
      <div>
        <h2 className="text-xs font-bold mb-2 uppercase tracking-wide text-muted-foreground">
          {role === "ASPIRANT" && "Start Learning"}
          {role === "EMPLOYEE" && "Daily Productivity"}
          {role === "TRAINER" && "Trainer Toolkit"}
          {role === "ADMINISTRATOR" && "Admin Actions"}
          {role === "KNOWLEDGE_MANAGER" && "Curator Workspace"}
          {role === "SUPER_ADMIN" && "Super Admin Tools"}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {nav.map((item, i) => {
            const Icon = item.icon;
            const gradient = navGradients[i % navGradients.length];
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => onNavigate(item.id)}
                className="group text-left"
              >
                <Card className="p-3 h-full dak-card-hover border-border hover:border-primary/40 relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className={`h-7 w-7 rounded-md bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <Icon className="h-3.5 w-3.5 text-white" />
                    </div>
                    <h3 className="font-bold text-xs leading-tight">{item.label}</h3>
                    <ArrowRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </div>
                  <p className="text-[10px] text-muted-foreground line-clamp-2">{item.desc}</p>
                </Card>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Secondary quick links */}
      <div>
        <h2 className="text-xs font-bold mb-2 uppercase tracking-wide text-muted-foreground">
          All Modules
        </h2>
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: "assistant" as SectionId, label: "DAK Assistant", icon: Bot },
            { id: "knowledge" as SectionId, label: "Knowledge", icon: Search },
            { id: "exam" as SectionId, label: "Academy", icon: GraduationCap },
            { id: "learning" as SectionId, label: "Learning", icon: Brain },
            { id: "circulars" as SectionId, label: "Circulars", icon: FileStack },
            { id: "products" as SectionId, label: "Products", icon: Package },
            { id: "advisory" as SectionId, label: "Advisor", icon: User },
            { id: "financial" as SectionId, label: "Financial", icon: Calculator },
            { id: "claims" as SectionId, label: "Claims", icon: ShieldCheck },
            { id: "graph" as SectionId, label: "Graph", icon: Network },
            { id: "analytics" as SectionId, label: "Analytics", icon: BarChart3 },
            { id: "admin" as SectionId, label: "Admin", icon: Shield },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => onNavigate(m.id)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-muted/50 hover:bg-primary/10 hover:text-primary text-xs font-medium transition-colors"
              >
                <Icon className="h-3 w-3" />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Recommended next action - single line */}
      <Card className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-900">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-amber-300 text-amber-700 dark:text-amber-300 text-[9px] py-0 flex-shrink-0">
            Recommended
          </Badge>
          <p className="text-xs flex-1">
            {role === "ASPIRANT" && <>Start with <strong>Digital Academy</strong> — read the first chapter on Organization of the Department</>}
            {role === "EMPLOYEE" && <>Use <strong>Smart Advisor</strong> to recommend schemes to walk-in customers — just enter DOB and amount</>}
            {role === "TRAINER" && <>Review <strong>pending questions</strong> awaiting approval</>}
            {role === "ADMINISTRATOR" && <>5 critical admin actions <strong>logged today</strong> — review audit trail</>}
            {role === "KNOWLEDGE_MANAGER" && <>8 circulars <strong>pending metadata extraction</strong></>}
            {role === "SUPER_ADMIN" && <>System health check — API latency 142ms, all systems operational</>}
          </p>
          <Button
            size="sm"
            variant="outline"
            className="h-6 text-[10px] flex-shrink-0"
            onClick={() => onNavigate(
              role === "ASPIRANT" ? "exam" :
              role === "EMPLOYEE" ? "advisory" :
              role === "TRAINER" ? "exam" :
              role === "ADMINISTRATOR" ? "admin" :
              role === "KNOWLEDGE_MANAGER" ? "circulars" : "analytics"
            )}
          >
            Go <ArrowRight className="h-2.5 w-2.5 ml-0.5" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
