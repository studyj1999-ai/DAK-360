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
import { roleProfiles, notifications, type UserRole } from "@/data/dakOSData";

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
    subtitle: "Study chapters, PYQs, mock tests",
    gradient: "from-orange-500 to-red-500",
    icon: GraduationCap,
  },
  {
    id: "office",
    emoji: "🏢",
    title: "Work & Operations",
    subtitle: "Office tools, circulars, duty lists",
    gradient: "from-blue-500 to-indigo-500",
    icon: Briefcase,
  },
  {
    id: "business",
    emoji: "💼",
    title: "Serve Customers",
    subtitle: "Schemes, advisory, PLI/RPLI",
    gradient: "from-emerald-500 to-teal-500",
    icon: Users,
  },
  {
    id: "citizen",
    emoji: "🌐",
    title: "Public Services",
    subtitle: "Track articles, FAQs, support",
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
    { label: "Continue Learning", description: "Pick up where you left off", icon: BookOpen, section: "academy" },
    { label: "My Exams", description: "MTS, Postman, PA/SA, IP, PS Gr B", icon: GraduationCap, section: "academy" },
    { label: "PYQs", description: "Previous year questions bank", icon: Trophy, section: "academy" },
    { label: "Mock Tests", description: "Practice tests with AI scoring", icon: FileCheck, section: "academy" },
    { label: "Calculus Lab", description: "Visualize derivatives, integrals, limits", icon: Spline, section: "calculus" },
    { label: "Notifications", description: "Recruitment & exam alerts", icon: Bell, section: "circulars" },
    { label: "Recent Activity", description: "Your study history", icon: Clock, section: "analytics" },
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
  // MODE SELECTION VIEW (default home) — cinematic dark glass
  // ============================================================
  if (mode === "select") {
    return (
      <div className="min-h-full flex flex-col">
        <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full px-4 py-6">
          {/* Greeting — futuristic with animated gradient name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"
                style={{ boxShadow: "0 0 8px rgba(52, 211, 153, 0.8)" }} />
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">System Online · v1.0.0</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              {greeting}{userName && <span className="dak-text-gradient-animated">, {userName}</span>}
            </h1>
            <p className="text-sm text-white/55 mt-1">
              What would you like to do today?
            </p>
          </motion.div>

          {/* Section label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-3"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">Choose your mission</span>
            <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(234,88,12,0.3), transparent)" }} />
          </motion.div>

          {/* Mission selection — cinematic dark glass cards with glow */}
          <div className="space-y-2">
            {MISSIONS.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.button
                  key={m.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  onClick={() => setMode(m.id)}
                  className="group w-full flex items-center gap-3 p-3 rounded-xl text-left relative overflow-hidden transition-all"
                  style={{
                    background: "rgba(75, 48, 36, 0.55)",
                    backdropFilter: "blur(12px) saturate(180%)",
                    WebkitBackdropFilter: "blur(12px) saturate(180%)",
                    border: "1px solid rgba(234, 88, 12, 0.22)",
                  }}
                >
                  {/* Hover gradient wash */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(90deg, rgba(234, 88, 12, 0.15) 0%, rgba(220, 38, 38, 0.08) 50%, transparent 100%)` }} />
                  {/* Glow border on hover */}
                  <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ boxShadow: "inset 0 0 0 1px rgba(234, 88, 12, 0.4), 0 0 24px -4px rgba(234, 88, 12, 0.3)" }} />

                  {/* Icon — gradient with pulsing glow */}
                  <motion.div
                    className={`h-10 w-10 rounded-lg bg-gradient-to-br ${m.gradient} flex items-center justify-center flex-shrink-0 relative z-10`}
                    style={{ boxShadow: "0 0 16px -2px rgba(234, 88, 12, 0.5)" }}
                    animate={{
                      boxShadow: [
                        "0 0 16px -2px rgba(234, 88, 12, 0.4)",
                        "0 0 24px -2px rgba(234, 88, 12, 0.7)",
                        "0 0 16px -2px rgba(234, 88, 12, 0.4)",
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </motion.div>

                  {/* Title + subtitle */}
                  <div className="flex-1 min-w-0 relative z-10">
                    <div className="font-semibold text-base text-white leading-tight">{m.title}</div>
                    <div className="text-xs text-white/55 leading-tight mt-0.5">{m.subtitle}</div>
                  </div>

                  {/* Arrow */}
                  <ArrowRight className="h-4 w-4 text-white/50 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all relative z-10" />
                </motion.button>
              );
            })}
          </div>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="my-4 flex items-center gap-3"
          >
            <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(234,88,12,0.3), transparent)" }} />
            <span className="text-[10px] text-white/50 uppercase tracking-widest">Always On</span>
            <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(234,88,12,0.3), transparent)" }} />
          </motion.div>

          {/* DAK AI — universal bar with glowing emblem */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            onClick={() => onNavigate("assistant")}
            className="group w-full flex items-center gap-3 p-3 rounded-xl text-left relative overflow-hidden transition-all"
            style={{
              background: "linear-gradient(90deg, rgba(234, 88, 12, 0.2) 0%, rgba(220, 38, 38, 0.12) 50%, rgba(15, 8, 8, 0.4) 100%)",
              backdropFilter: "blur(12px) saturate(180%)",
              WebkitBackdropFilter: "blur(12px) saturate(180%)",
              border: "1px solid rgba(234, 88, 12, 0.4)",
              boxShadow: "0 0 24px -4px rgba(234, 88, 12, 0.3)",
            }}
          >
            {/* Pulsing glow border */}
            <motion.span
              className="absolute inset-0 rounded-xl pointer-events-none"
              animate={{
                boxShadow: [
                  "inset 0 0 0 1px rgba(234, 88, 12, 0.3), 0 0 24px -4px rgba(234, 88, 12, 0.3)",
                  "inset 0 0 0 1px rgba(234, 88, 12, 0.6), 0 0 40px -4px rgba(234, 88, 12, 0.5)",
                  "inset 0 0 0 1px rgba(234, 88, 12, 0.3), 0 0 24px -4px rgba(234, 88, 12, 0.3)",
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="h-10 w-10 rounded-full dak-gradient flex items-center justify-center flex-shrink-0 relative z-10"
              style={{ boxShadow: "0 0 20px -2px rgba(234, 88, 12, 0.7)" }}>
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1 min-w-0 relative z-10">
              <div className="font-semibold text-base text-white leading-tight">Ask DAK AI Anything</div>
              <div className="text-xs text-white/65 leading-tight mt-0.5">Type your question — postal rules, exam prep, scheme advice</div>
            </div>
            <ChevronRight className="h-5 w-5 text-amber-300 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all relative z-10" />
          </motion.button>

          {/* Live notification ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-4 flex items-center gap-2 text-[10px] text-white/50 overflow-hidden"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"
              style={{ boxShadow: "0 0 6px rgba(52, 211, 153, 0.8)" }} />
            <motion.div
              animate={{ x: [0, -200, -400, -600, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-3 whitespace-nowrap"
            >
              {notifications.slice(0, 5).map((n, i) => (
                <span key={n.id} className="flex items-center gap-1">
                  <span className="text-amber-400 font-semibold">●</span>
                  {n.title}
                  {i < 4 && <span className="text-white/30">·</span>}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ============================================================
  // ACTIVE MODE VIEW (after selecting a mission) — cinematic
  // ============================================================
  const menu = MODE_MENUS[mode];
  const modeLabel = MODE_LABELS[mode];

  return (
    <div className="min-h-full max-w-3xl mx-auto px-4 py-4">
      {/* Mode header with back button */}
      <motion.div
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 mb-4"
      >
        <button
          onClick={() => setMode("select")}
          className="text-xs text-white/65 hover:text-white transition-colors flex items-center gap-1"
        >
          ← Back
        </button>
        <Badge className="text-[10px] py-0.5 border border-amber-500/40 bg-amber-500/10 text-amber-300">
          {modeLabel.emoji} {modeLabel.label}
        </Badge>
      </motion.div>

      {/* Mode menu — vertical rows with gradient icon tiles */}
      <div className="space-y-2">
        {menu.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              onClick={() => onNavigate(item.section)}
              className="group w-full flex items-center gap-3 p-3 rounded-lg text-left relative overflow-hidden transition-all"
              style={{
                background: "rgba(75, 48, 36, 0.55)",
                backdropFilter: "blur(12px) saturate(180%)",
                WebkitBackdropFilter: "blur(12px) saturate(180%)",
                border: "1px solid rgba(234, 88, 12, 0.2)",
              }}
            >
              {/* Hover gradient wash */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, rgba(234, 88, 12, 0.12) 0%, transparent 100%)" }} />
              <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "inset 0 0 0 1px rgba(234, 88, 12, 0.35)" }} />

              <div className="h-8 w-8 rounded-md flex items-center justify-center flex-shrink-0 relative z-10"
                style={{ background: "linear-gradient(135deg, rgba(234, 88, 12, 0.25), rgba(220, 38, 38, 0.15))", border: "1px solid rgba(234, 88, 12, 0.3)" }}>
                <Icon className="h-4 w-4 text-amber-300" />
              </div>
              <div className="flex-1 min-w-0 relative z-10">
                <div className="font-semibold text-sm text-white leading-tight">{item.label}</div>
                <div className="text-[11px] text-white/55 leading-tight mt-0.5">{item.description}</div>
              </div>
              <ChevronRight className="h-4 w-4 text-white/50 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all relative z-10" />
            </motion.button>
          );
        })}
      </div>

      {/* DAK AI still visible at bottom — universal */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        whileHover={{ y: -3, transition: { duration: 0.2 } }}
        onClick={() => onNavigate("assistant")}
        className="group mt-4 w-full flex items-center gap-3 p-3 rounded-xl text-left relative overflow-hidden transition-all"
        style={{
          background: "linear-gradient(90deg, rgba(234, 88, 12, 0.2) 0%, rgba(220, 38, 38, 0.12) 50%, rgba(15, 8, 8, 0.4) 100%)",
          backdropFilter: "blur(12px) saturate(180%)",
          WebkitBackdropFilter: "blur(12px) saturate(180%)",
          border: "1px solid rgba(234, 88, 12, 0.4)",
          boxShadow: "0 0 24px -4px rgba(234, 88, 12, 0.3)",
        }}
      >
        <motion.span
          className="absolute inset-0 rounded-xl pointer-events-none"
          animate={{
            boxShadow: [
              "inset 0 0 0 1px rgba(234, 88, 12, 0.3), 0 0 24px -4px rgba(234, 88, 12, 0.3)",
              "inset 0 0 0 1px rgba(234, 88, 12, 0.6), 0 0 40px -4px rgba(234, 88, 12, 0.5)",
              "inset 0 0 0 1px rgba(234, 88, 12, 0.3), 0 0 24px -4px rgba(234, 88, 12, 0.3)",
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="h-10 w-10 rounded-full dak-gradient flex items-center justify-center flex-shrink-0 relative z-10"
          style={{ boxShadow: "0 0 20px -2px rgba(234, 88, 12, 0.7)" }}>
          <Bot className="h-5 w-5 text-white" />
        </div>
        <div className="flex-1 min-w-0 relative z-10">
          <div className="font-semibold text-base text-white leading-tight">Ask DAK AI Anything</div>
          <div className="text-xs text-white/65 leading-tight mt-0.5">Available in all modes — ask anything, anytime</div>
        </div>
        <ChevronRight className="h-5 w-5 text-amber-300 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all relative z-10" />
      </motion.button>
    </div>
  );
}
