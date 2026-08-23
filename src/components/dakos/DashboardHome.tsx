"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Users,
  Globe,
  Bot,
  ArrowRight,
  BookOpen,
  Trophy,
  FileStack,
  Bell,
  Clock,
  Mail,
  FileCheck,
  ListChecks,
  Wrench,
  User,
  PiggyBank,
  Shield,
  Scale,
  Search,
  HelpCircle,
  Headphones,
  ChevronRight,
  Spline,
  Leaf,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { roleProfiles, type UserRole } from "@/data/dakOSData";

type SectionId =
  | "dashboard" | "assistant" | "knowledge" | "exam" | "learning"
  | "circulars" | "analytics" | "calculators" | "graph"
  | "products" | "financial" | "advisory" | "claims"
  | "calendar" | "settings" | "github" | "admin"
  | "academy" | "office" | "business" | "citizen" | "developer"
  | "calculus" | "boutique";

interface Props {
  role: UserRole;
  onNavigate: (s: SectionId) => void;
  // Optional legacy props (ignored — kept for backward compatibility)
  xp?: number;
  level?: number;
  xpToNext?: number;
  streak?: number;
}

type Mode = "select" | "academy" | "office" | "business" | "citizen";

// ============================================================
// MISSION DEFINITIONS
// ============================================================

const MISSIONS: Array<{
  id: Mode;
  emoji: string;
  title: string;
  subtitle: string;
  gradient: string;
  icon: any;
}> = [
  {
    id: "academy",
    emoji: "📚",
    title: "Learn & Prepare",
    subtitle: "Official text, visual maps, Practice Questions",
    gradient: "from-orange-500 to-red-500",
    icon: GraduationCap,
  },
  {
    id: "office",
    emoji: "🏢",
    title: "Work & Operations",
    subtitle: "Source-governed workflows in progress",
    gradient: "from-blue-500 to-indigo-500",
    icon: Briefcase,
  },
  {
    id: "business",
    emoji: "💼",
    title: "Serve Customers",
    subtitle: "Current facts only after source review",
    gradient: "from-emerald-500 to-teal-500",
    icon: Users,
  },
  {
    id: "citizen",
    emoji: "🌐",
    title: "Public Services",
    subtitle: "Source-checked public-service journeys",
    gradient: "from-purple-500 to-pink-500",
    icon: Globe,
  },
];

// Mode sub-menus — what shows AFTER user taps a mission
const MODE_MENUS: Record<Exclude<Mode, "select">, Array<{
  label: string;
  description: string;
  icon: any;
  section: SectionId;
}>> = {
  academy: [
    { label: "Open Study Material", description: "Paper → Book/Volume → chapter", icon: BookOpen, section: "academy" },
    { label: "Active Exam", description: "MTS / Postman / Mail Guard", icon: GraduationCap, section: "academy" },
    { label: "Syllabus Copy", description: "Read-only Paper I–IV exam sheet", icon: FileCheck, section: "academy" },
    { label: "Practice Questions", description: "Source-linked practice, not PYQs", icon: Trophy, section: "academy" },
    { label: "Visual Study Maps", description: "Organisation, RMS and process diagrams", icon: Spline, section: "academy" },
    { label: "Source Status", description: "See historical, current and source-declared boundaries", icon: Bell, section: "academy" },
    { label: "Coming Next", description: "PA/SA and IPO follow after the active exam journey", icon: Clock, section: "academy" },
  ],
  office: [
    { label: "Generate Email", description: "AI-drafted official emails", icon: Mail, section: "office" },
    { label: "Duty Lists", description: "Generate duty rosters", icon: ListChecks, section: "office" },
    { label: "Circulars", description: "Latest circulars & orders", icon: FileStack, section: "office" },
    { label: "Orders", description: "Departmental orders", icon: FileCheck, section: "office" },
    { label: "Office Tools", description: "Calculators & references", icon: Wrench, section: "office" },
    { label: "Knowledge Base", description: "Search manuals & rules", icon: Search, section: "office" },
  ],
  business: [
    { label: "Customer Advisor", description: "Recommend schemes from DOB + amount", icon: User, section: "business" },
    { label: "Savings Schemes", description: "12 products with full details", icon: PiggyBank, section: "business" },
    { label: "PLI", description: "Postal Life Insurance plans", icon: Shield, section: "business" },
    { label: "RPLI", description: "Rural Postal Life Insurance", icon: Shield, section: "business" },
    { label: "Product Comparison", description: "Compare schemes side by side", icon: Scale, section: "business" },
    { label: "Calculators", description: "Maturity & premium calculators", icon: PiggyBank, section: "business" },
  ],
  citizen: [
    { label: "Track Article", description: "Track speed post & parcels", icon: Search, section: "citizen" },
    { label: "Services", description: "Browse all postal services", icon: Globe, section: "citizen" },
    { label: "Boutique Experience", description: "A calmer way to send — sanctuary reimagined", icon: Leaf, section: "boutique" },
    { label: "FAQs", description: "Common questions answered", icon: HelpCircle, section: "citizen" },
    { label: "Customer Support", description: "Ask DAK AI for help", icon: Headphones, section: "citizen" },
    { label: "Postal Calendar", description: "Holidays & events 2026", icon: FileStack, section: "calendar" },
    { label: "Claims", description: "Claim procedures & status", icon: FileCheck, section: "claims" },
  ],
};

const MODE_LABELS: Record<Exclude<Mode, "select">, { emoji: string; label: string }> = {
  academy: { emoji: "📚", label: "Academy Mode" },
  office: { emoji: "🏢", label: "Office Mode" },
  business: { emoji: "💼", label: "Business Mode" },
  citizen: { emoji: "🌐", label: "Citizen Mode" },
};

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function DashboardHome({ role, onNavigate }: Props) {
  const [mode, setMode] = useState<Mode>("select");

  // Compute greeting + username inline — no effects needed
  const hr = typeof window !== "undefined" ? new Date().getHours() : 8;
  const greeting = hr < 12 ? "Good Morning" : hr < 17 ? "Good Afternoon" : hr < 21 ? "Good Evening" : "Good Night";
  const profile = roleProfiles.find((r) => r.id === role);
  const userName = profile?.label || "";

  // ============================================================
  // MODE SELECTION VIEW (default home)
  // ============================================================
  if (mode === "select") {
    return (
      <div className="min-h-full flex flex-col dak-dot-bg">
        <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full px-4 py-6">
          {/* Greeting — futuristic */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5"
          >
            <h1 className="text-base font-bold tracking-tight">
              {greeting}{userName && <span className="dak-text-gradient">, {userName}</span>}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              What would you like to do today?
            </p>
          </motion.div>

          {/* Mission selection — premium cards with glow */}
          <div className="dak-stagger space-y-2">
            {MISSIONS.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left"
                >
                  {/* Icon — gradient with glow */}
                  <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${m.gradient} flex items-center justify-center flex-shrink-0 shadow-md dak-glow`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>

                  {/* Title + subtitle */}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm leading-tight">{m.title}</div>
                    <div className="text-[11px] text-muted-foreground leading-tight">{m.subtitle}</div>
                  </div>

                  {/* Arrow */}
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </motion.button>
              );
            })}
          </div>

          {/* Divider */}
          <div className="my-3 flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Always On</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* DAK AI — universal bar */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            onClick={() => onNavigate("assistant")}
            className="group w-full flex items-center gap-3 p-2.5 rounded-lg bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/30 hover:border-primary/60 transition-all text-left"
          >
            <div className="h-8 w-8 rounded-full dak-gradient flex items-center justify-center flex-shrink-0 shadow-md">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm leading-tight">Ask DAK AI</div>
              <div className="text-[11px] text-muted-foreground leading-tight">Ask a source-aware question; current rules need an available current source</div>
            </div>
            <ChevronRight className="h-4 w-4 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          {/* Live notification ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground overflow-hidden"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
            <motion.div
              animate={{ x: [0, -200, -400, -600, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-3 whitespace-nowrap"
            >
              {[
                "MTS / Postman / Mail Guard Academy: active",
                "Study flow: Syllabus → Book/Volume → chapter",
                "Practice Questions are not labelled as PYQs",
                "Current services require first-party source review",
              ].map((notice, i) => (
                <span key={notice} className="flex items-center gap-1">
                  <span className="text-primary font-semibold">●</span>
                  {notice}
                  {i < 3 && <span className="text-border">·</span>}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ============================================================
  // ACTIVE MODE VIEW (after selecting a mission)
  // ============================================================
  const menu = MODE_MENUS[mode];
  const modeLabel = MODE_LABELS[mode];

  return (
    <div className="min-h-full max-w-3xl mx-auto px-4 py-3">
      {/* Mode header with back button */}
      <motion.div
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-3"
      >
        <button
          onClick={() => setMode("select")}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
        >
          ← Back
        </button>
        <Badge variant="outline" className="text-[10px] py-0 border-primary/40 text-primary">
          {modeLabel.emoji} {modeLabel.label}
        </Badge>
      </motion.div>

      {/* Mode menu — vertical rows */}
      <div className="space-y-1.5">
        {menu.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => onNavigate(item.section)}
              className="group w-full flex items-center gap-2.5 p-2 rounded-md border border-border bg-card hover:border-primary/40 hover:bg-muted/40 transition-all text-left"
            >
              <div className="h-6 w-6 rounded bg-muted/60 flex items-center justify-center flex-shrink-0">
                <Icon className="h-3 w-3 text-foreground/70" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-xs leading-tight">{item.label}</div>
                <div className="text-[10px] text-muted-foreground leading-tight">{item.description}</div>
              </div>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </motion.button>
          );
        })}
      </div>

      {/* DAK AI still visible at bottom — universal */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        onClick={() => onNavigate("assistant")}
        className="group mt-4 w-full flex items-center gap-3 p-2.5 rounded-lg bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/30 hover:border-primary/60 transition-all text-left"
      >
        <div className="h-8 w-8 rounded-full dak-gradient flex items-center justify-center flex-shrink-0 shadow-md">
          <Bot className="h-4 w-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm leading-tight">Ask DAK AI Anything</div>
          <div className="text-[11px] text-muted-foreground leading-tight">Available in all modes — ask anything, anytime</div>
        </div>
        <ChevronRight className="h-4 w-4 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
      </motion.button>
    </div>
  );
}
