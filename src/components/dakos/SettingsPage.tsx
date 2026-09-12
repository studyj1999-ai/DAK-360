"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  User,
  Info,
  Github,
  Mail,
  Code,
  Database,
  Sparkles,
  Shield,
  Heart,
  ExternalLink,
  Copy,
  CheckCheck,
  BookOpen,
  Award,
  Calendar,
  Lock,
  AlertCircle,
  Upload,
  Activity,
  Wrench,
  Bot,
  Cpu,
  Server,
  GraduationCap,
  MapPin,
  Zap,
  Globe,
  Users,
  NotebookPen,
  Target,
  WifiOff,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { academyLibraryStats, examTracks } from "@/data/academyLibrary";

type SettingsTab = "about" | "role" | "developer_info" | "tech" | "credits" | "admin";

type UserRole = "ASPIRANT" | "EMPLOYEE" | "TRAINER" | "ADMINISTRATOR" | "KNOWLEDGE_MANAGER" | "SUPER_ADMIN";

const ROLE_META: Record<UserRole, { label: string; desc: string }> = {
  ASPIRANT: { label: "Aspirant", desc: "Exam candidate — MTS, Postman, Mail Guard study path" },
  EMPLOYEE: { label: "Employee", desc: "Working postal staff — PA, Postman, Mail Guard, IPO" },
  TRAINER: { label: "Trainer", desc: "Content creator — faculty and assessor" },
  ADMINISTRATOR: { label: "Administrator", desc: "Governance console access" },
  KNOWLEDGE_MANAGER: { label: "Knowledge Manager", desc: "Source review and knowledge governance" },
  SUPER_ADMIN: { label: "Super Admin", desc: "Full platform governance" },
};

interface SettingsProps {
  onNavigate?: (s: any) => void;
}

export default function SettingsPage({ onNavigate }: SettingsProps = {}) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("about");
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: "about" as SettingsTab, label: "About", icon: Info },
    { id: "role" as SettingsTab, label: "Workspace Role", icon: User },
    { id: "developer_info" as SettingsTab, label: "Developer", icon: Code },
    { id: "tech" as SettingsTab, label: "Tech Stack", icon: Cpu },
    { id: "credits" as SettingsTab, label: "Credits & License", icon: Shield },
    { id: "admin" as SettingsTab, label: "Admin Login", icon: Lock },
  ];

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-md">
          <Settings className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Settings</h1>
            <Badge variant="outline" className="text-[10px] py-0">v1.0</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            About · Role · Developer · Technology · Credits · Admin
          </p>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 border-b border-border overflow-x-auto dak-scroll" role="tablist" aria-label="Settings sections">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(t.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                active ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              {active && (
                <motion.div layoutId="settings-tab" className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
        >
          {activeTab === "about" && <AboutTab />}
          {activeTab === "role" && <RoleTab />}
          {activeTab === "developer_info" && <DeveloperTab copied={copied} setCopied={setCopied} />}
          {activeTab === "tech" && <TechTab />}
          {activeTab === "credits" && <CreditsTab />}
          {activeTab === "admin" && <AdminTab onNavigate={onNavigate} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// ROLE TAB — switch the workspace role (persisted, takes effect immediately)
// ============================================================================

function RoleTab() {
  const [role, setRole] = useState<UserRole>(() => {
    if (typeof window === "undefined") return "ASPIRANT";
    try {
      const saved = localStorage.getItem("dakos-role") as UserRole | null;
      return saved && ROLE_META[saved] ? saved : "ASPIRANT";
    } catch {
      return "ASPIRANT";
    }
  });

  const applyRole = (next: UserRole) => {
    setRole(next);
    try {
      localStorage.setItem("dakos-role", next);
      // Notify the app shell so the sidebar and workspaces update without a reload.
      window.dispatchEvent(new CustomEvent("dakos-role-change", { detail: next }));
    } catch { /* storage unavailable */ }
  };

  return (
    <div className="space-y-4">
      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-1">
          <User className="h-4 w-4 text-primary" /> Workspace Role
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Choose how you use DAK 360. The role is saved on this device and applied immediately — every workspace stays available, and administrative areas still require their own login.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.keys(ROLE_META) as UserRole[]).map((r) => {
            const meta = ROLE_META[r];
            const active = role === r;
            return (
              <button
                key={r}
                onClick={() => applyRole(r)}
                className={`text-left p-3 rounded-lg border transition-all ${
                  active
                    ? "border-primary bg-primary/10 shadow-sm"
                    : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${active ? "bg-primary" : "bg-muted-foreground/40"}`} />
                  <span className="text-sm font-bold">{meta.label}</span>
                  {active && <Badge variant="outline" className="ml-auto text-[9px] py-0 text-primary border-primary/40">Active</Badge>}
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground leading-4">{meta.desc}</p>
              </button>
            );
          })}
        </div>
      </Card>
      <Card className="p-3 bg-muted/30">
        <div className="flex items-start gap-2 text-xs text-muted-foreground">
          <CheckCheck className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
          <p>Current role: <strong className="text-foreground">{ROLE_META[role].label}</strong>. Switching a role changes emphasis across the dashboard — it does not unlock administrative consoles, which require 2FA login.</p>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// ABOUT TAB — what the app really is, with live library numbers
// ============================================================================

function AboutTab() {
  const activeTrack = examTracks.find((t) => t.status === "active");

  return (
    <div className="space-y-4">
      <Card className="p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-900">
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 rounded-2xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30 flex-shrink-0">
            <span className="text-white font-extrabold text-xl">DAK</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold">DAK 360</h2>
            <p className="text-sm text-muted-foreground">Postal Knowledge, Services & Learning</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge variant="outline" className="text-[10px]">v1.0</Badge>
              <Badge variant="outline" className="text-[10px]">
                <Calendar className="h-2.5 w-2.5 mr-1" /> 2026
              </Badge>
              <Badge variant="outline" className="text-[10px] text-green-700 border-green-400">
                <Sparkles className="h-2.5 w-2.5 mr-1" /> Active Development
              </Badge>
              <Badge variant="outline" className="text-[10px] text-emerald-700 border-emerald-400">
                <WifiOff className="h-2.5 w-2.5 mr-1" /> PWA · works offline
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <Info className="h-4 w-4 text-primary" /> What is DAK 360?
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">DAK 360</strong> is a local-first postal intelligence workspace for
          India Post aspirants, employees and citizens. The Academy arranges the official manuals — Post Office
          Guide Part I, Postal Manual Volumes V, VI (Part III) and VII, and the POSB scheme rules — into complete
          colorful lessons, organised exam-wise: the <strong className="text-foreground">MTS · Postman · Mail Guard</strong>{" "}
          track is fully built today and the <strong className="text-foreground">PA · SA</strong> track is next in line.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground mt-3">
          Around the Academy sit day-to-day postal tools: a business workspace for counter work and insurance, a
          citizen workspace for tracking and finding services, calculators for schemes and postage, a circular
        feed, and the DAK AI assistant. All study content lives in the app itself — chapters open instantly with
          no backend, and reading progress is saved on your device.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { label: "Academy Library", desc: "Exam-wise tracks · 4 colorful books · complete lessons" },
            { label: "PYQ Bank", desc: `${academyLibraryStats.pyqs} past questions with explanations` },
            { label: "Business Tools", desc: "Customer advisor, savings, PLI/RPLI, articles & booking" },
            { label: "Citizen Tools", desc: "Track, find offices, services, complaints, FAQs" },
            { label: "Calculators", desc: "Postage, maturity, interest and premium calculators" },
            { label: "DAK AI", desc: "Study assistant with a built-in knowledge fallback" },
            { label: "Circular Intelligence", desc: "Orders, notifications and exam alerts by category" },
            { label: "Global Search", desc: "Ctrl+K across chapters, PYQs, products and FAQs" },
          ].map((item) => (
            <div key={item.label} className="p-2.5 rounded-md border border-border bg-muted/20">
              <div className="text-xs font-bold text-primary">{item.label}</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <BookOpen className="h-4 w-4 text-primary" /> Core Philosophy
        </h3>
        <div className="space-y-2">
          {[
            "Every document should become intelligence",
            "Every circular should become knowledge",
            "Every question should become learning",
            "Every rule should become searchable",
            "Every answer should be traceable to source",
          ].map((principle, i) => (
            <div key={i} className="flex items-start gap-2 p-2 rounded-md bg-muted/30 border border-border">
              <Sparkles className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-xs italic">{principle}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <Award className="h-4 w-4 text-primary" /> Platform Stats — live from the library
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Study Books", value: academyLibraryStats.books, icon: BookOpen },
            { label: "Chapters", value: academyLibraryStats.chapters, icon: GraduationCap },
            { label: "Key Rules", value: academyLibraryStats.rules, icon: NotebookPen },
            { label: "PYQs", value: academyLibraryStats.pyqs, icon: Award },
            { label: "Exam Tracks", value: examTracks.length, icon: Target },
            { label: "Syllabus Papers", value: activeTrack?.papers.length ?? 4, icon: NotebookPen },
            { label: "Workspace Roles", value: Object.keys(ROLE_META).length, icon: Users },
            { label: "Free APIs", value: 6, icon: Globe },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="rounded-lg border border-border p-3 text-center">
                <Icon className="h-4 w-4 mx-auto mb-1 text-primary" />
                <div className="text-xl font-bold">{s.value}</div>
                <div className="text-[10px] uppercase text-muted-foreground tracking-wide">{s.label}</div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[10px] text-muted-foreground leading-4">
          Counts update automatically as chapters are added — the numbers above are read from the library data at
          runtime, not typed in.
        </p>
      </Card>
    </div>
  );
}

// ============================================================================
// DEVELOPER TAB — the person behind DAK 360
// ============================================================================

function DeveloperTab({ copied, setCopied }: { copied: boolean; setCopied: (v: boolean) => void }) {
  const copyContact = () => {
    navigator.clipboard.writeText("Shankar Jadhav — Developer of DAK 360");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Profile hero */}
      <Card className="p-0 overflow-hidden border-0">
        <div className="relative bg-gradient-to-br from-rose-600 via-red-500 to-amber-500 p-6 text-white sm:p-8">
          <div className="absolute -right-14 -top-16 h-56 w-56 rounded-full bg-orange-400/25 blur-3xl" aria-hidden />
          <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" aria-hidden />
          <div className="relative flex flex-col items-center text-center">
            <div className="grid h-24 w-24 place-items-center rounded-full border-4 border-white/40 bg-white/15 backdrop-blur-sm shadow-2xl">
              <span className="text-3xl font-black tracking-tight" aria-hidden>SJ</span>
            </div>
            <h2 className="mt-4 text-3xl font-black tracking-tight">Shankar Jadhav</h2>
            <p className="mt-1 text-sm font-semibold text-white/85">Developer · Architect · Designer — Creator of DAK 360</p>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5 text-[10px] font-black">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-2.5 py-1 backdrop-blur-sm">
                <MapPin className="h-3 w-3" aria-hidden /> India
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-2.5 py-1 backdrop-blur-sm">
                <Code className="h-3 w-3" aria-hidden /> Full-stack · AI
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-2.5 py-1 backdrop-blur-sm">
                <GraduationCap className="h-3 w-3" aria-hidden /> {academyLibraryStats.chapters} chapters authored
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/85">
              An independent, ambitious project built to transform India Post&apos;s scattered knowledge into a
              unified, intelligent digital platform. Conceived, designed, and developed end-to-end by one person.
            </p>
          </div>
        </div>
        {/* Solo-builder stat strip */}
        <div className="grid grid-cols-2 divide-border border-t border-border bg-card sm:grid-cols-4 sm:divide-x">
          {[
            { label: "Developers", value: "1", hint: "everything by hand" },
            { label: "Code ownership", value: "100%", hint: "frontend to data" },
            { label: "Ads & trackers", value: "0", hint: "your data stays on-device" },
            { label: "Cost to aspirants", value: "₹0", hint: "free forever" },
          ].map((stat) => (
            <div key={stat.label} className="p-4 text-center">
              <div className="text-2xl font-black text-primary">{stat.value}</div>
              <div className="text-[10px] font-bold uppercase tracking-wide">{stat.label}</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">{stat.hint}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* About the developer */}
      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <User className="h-4 w-4 text-primary" /> About the Developer
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 rounded-md border border-border bg-card">
            <Code className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold">Role</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Sole developer — architecture, frontend, backend, data modeling, AI integration, and UI/UX design.
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-md border border-border bg-card">
            <Sparkles className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold">Vision</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                To build the postal knowledge, services and learning platform — a platform where every postal employee, aspirant, and
                administrator can find any rule, circular, or answer in seconds, with full source traceability.
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-md border border-border bg-card">
            <Heart className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold">Motivation</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Postal employees spend hours searching manuals for rules. Aspirants lack quality, source-cited study
                material. DAK 360 solves both by making knowledge searchable, explainable, and intelligent.
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Contact & links */}
      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <Mail className="h-4 w-4 text-primary" /> Contact & Links
        </h3>
        <div className="space-y-2">
          <div className="flex gap-2">
            <a href="https://github.com/studyj1999-ai/DAK-360" target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button variant="outline" className="w-full h-12 justify-start">
                <Github className="h-4 w-4 mr-3" />
                <div className="text-left">
                  <div className="text-xs font-semibold">github.com/studyj1999-ai/DAK-360</div>
                  <div className="text-[10px] text-muted-foreground">Source code & releases</div>
                </div>
              </Button>
            </a>
            <a href="https://dak-360.vercel.app" target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button variant="outline" className="w-full h-12 justify-start">
                <ExternalLink className="h-4 w-4 mr-3" />
                <div className="text-left">
                  <div className="text-xs font-semibold">dak-360.vercel.app</div>
                  <div className="text-[10px] text-muted-foreground">Live app — install as a PWA</div>
                </div>
              </Button>
            </a>
          </div>
          <Button
            variant="outline"
            className="w-full justify-start h-12"
            onClick={copyContact}
          >
            {copied ? (
              <CheckCheck className="h-4 w-4 mr-3 text-green-600" />
            ) : (
              <Copy className="h-4 w-4 mr-3" />
            )}
            <div className="text-left">
              <div className="text-xs font-semibold">Shankar Jadhav</div>
              <div className="text-[10px] text-muted-foreground">
                {copied ? "Copied to clipboard!" : "Click to copy attribution"}
              </div>
            </div>
          </Button>
        </div>
      </Card>

      {/* Note from the developer */}
      <Card className="p-5 bg-muted/30">
        <div className="flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-semibold mb-1">A Note from the Developer</div>
            <p className="text-xs text-muted-foreground leading-relaxed italic">
              &quot;DAK 360 is my ambitious attempt to bring modern AI-powered infrastructure to India Post&apos;s knowledge
              ecosystem. Every line of code, every data model, every UI component was built with the belief that
              postal employees and aspirants deserve better tools. This is just the beginning.&quot;
            </p>
            <div className="text-xs font-semibold mt-2 text-right">— Shankar Jadhav</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// TECH STACK TAB — what runs where, honestly
// ============================================================================

function TechTab() {
  const stack = [
    {
      category: "In the app today — runs in your browser",
      icon: Cpu,
      items: [
        { name: "Next.js 16 App Router", note: "Client-side workspace, standalone output" },
        { name: "React 19", note: "Concurrent rendering, useSyncExternalStore stores" },
        { name: "TypeScript 5 (strict)", note: "Bundler module resolution, zero tsc errors" },
        { name: "Tailwind CSS 4", note: "oklch color system, custom India Post theme" },
        { name: "shadcn/ui + Radix", note: "Accessible primitives (button, card, badge, toast…)" },
        { name: "Framer Motion 12", note: "AnimatePresence section & tab transitions" },
        { name: "Lucide React", note: "One consistent icon family across the app" },
        { name: "PWA — manifest + service worker", note: "Installable; the study library works offline" },
        { name: "Vitest", note: "Component & data test suite, run before every push" },
        { name: "Local-first data layer", note: "34 chapters compiled into the bundle — no fetch, no spinner" },
      ],
    },
    {
      category: "Server-side layer — optional, configures on demand",
      icon: Server,
      items: [
        { name: "Go 1.22 backend (Render)", note: "Citizen pincode/geocode lookups via /api/v1 rewrite" },
        { name: "PostgreSQL 16 (Supabase)", note: "Optional persistence when configured" },
        { name: "Redis 7", note: "Optional caching layer" },
        { name: "DAK AI routing", note: "Provider → fallback router → built-in knowledge bank" },
        { name: "Study assistant API", note: "Degrades gracefully to the local knowledge bank" },
        { name: "2FA admin auth", note: "Password → OTP (email/SMS when configured) → JWT, 1-hour sessions" },
        { name: "Knowledge ingest", note: "Local filesystem chunks; falls back to built-in bank" },
        { name: "Docker multi-stage", note: "Alpine Go image ~15MB for backend deploys" },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      {stack.map((section) => {
        const Icon = section.icon;
        return (
          <Card key={section.category} className="p-4">
            <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
              <Icon className="h-4 w-4 text-primary" /> {section.category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {section.items.map((item) => (
                <div key={item.name} className="flex items-start gap-2 p-2 rounded-md border border-border bg-card">
                  <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCheck className="h-3 w-3 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold">{item.name}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{item.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        );
      })}

      <Card className="p-4 bg-muted/30">
        <div className="flex items-start gap-3">
          <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-semibold mb-1">Local-first by design</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              The Academy, PYQ bank, calculators, business and citizen tools all run from data bundled inside the
              app — they open instantly and keep working even when the optional server layer is asleep or
              unconfigured. External services are only used for citizen pincode/geocode lookups and, when keys are
              present, AI answers.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// CREDITS & LICENSE TAB
// ============================================================================

function CreditsTab() {
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <User className="h-4 w-4 text-primary" /> Project Credits
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-md border border-border bg-gradient-to-r from-orange-50/50 to-red-50/50 dark:from-orange-950/10 dark:to-red-950/10">
            <div className="h-12 w-12 rounded-full dak-gradient grid place-items-center flex-shrink-0">
              <span className="text-sm font-black text-white" aria-hidden>SJ</span>
            </div>
            <div>
              <div className="font-bold text-sm">Shankar Jadhav</div>
              <div className="text-xs text-muted-foreground">Developer · Architect · Designer</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">
                Sole creator of DAK 360 — concept, architecture, code, data, UI/UX
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <BookOpen className="h-4 w-4 text-primary" /> Knowledge Sources
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3">
          DAK 360 references the following official India Post publications and portals for educational purposes.
          All content is publicly available from the Department of Posts:
        </p>
        <div className="space-y-1.5">
          {[
            "Post Office Guide Part I & Part II (Inland & Foreign Post Rules)",
            "Postal Manual Volumes V, VI (Part III), VII",
            "Savings Bank Manual (Small Savings Schemes)",
            "PLI & RPLI Rules",
            "India Post website — current Products & Services portfolio (indiapost.gov.in)",
            "CEPT / utilities.cept.gov.in — official exam notifications and syllabus",
            "Directorate Orders, Circulars, Notifications",
          ].map((source, i) => (
            <div key={i} className="flex items-start gap-2 text-xs">
              <BookOpen className="h-3 w-3 text-primary flex-shrink-0 mt-0.5" />
              <span>{source}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <Shield className="h-4 w-4 text-primary" /> License & Usage
        </h3>
        <div className="space-y-3">
          <div className="p-3 rounded-md bg-muted/30 border border-border">
            <div className="text-xs font-semibold mb-1">Project Status</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              DAK 360 is an independent, personal project. It is not affiliated with, endorsed by, or officially
              connected to the Department of Posts, Government of India, or any of its subsidiaries.
            </p>
          </div>
          <div className="p-3 rounded-md bg-muted/30 border border-border">
            <div className="text-xs font-semibold mb-1">Educational Purpose</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              All postal rules, manual references, circular numbers, and exam patterns cited in this platform are
              publicly available factual information, used here for educational and exam-preparation purposes.
              Always verify with official Department of Posts publications for operational decisions.
            </p>
          </div>
          <div className="p-3 rounded-md bg-muted/30 border border-border">
            <div className="text-xs font-semibold mb-1">AI-Generated Content</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Responses from DAK AI are generated by AI and may occasionally be approximate. Always cross-reference
              critical information with official sources — the Academy chapters cite the manual clause for every rule.
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-900">
        <div className="flex items-center justify-center gap-2 text-center">
          <Heart className="h-4 w-4 text-red-500" />
          <span className="text-xs font-semibold">
            Built with ambition by Shankar Jadhav · © 2026 · Jai Hind 🇮🇳
          </span>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// ADMIN TAB — honest entry point to the Developer Console
// ============================================================================

function AdminTab({ onNavigate }: { onNavigate?: (s: string) => void }) {
  // The nine tabs the Developer Console actually provides today.
  const consoleTabs = [
    { label: "GitHub Sync", icon: Github, desc: "Push the repository to GitHub" },
    { label: "Knowledge Upload", icon: Upload, desc: "PDF ingestion + OCR + chunking" },
    { label: "Vector DB Status", icon: Database, desc: "Document & chunk counts" },
    { label: "Provider Health", icon: Activity, desc: "AI provider availability" },
    { label: "API Configuration", icon: Settings, desc: "Endpoint documentation" },
    { label: "System Diagnostics", icon: Wrench, desc: "Build & health checks" },
    { label: "Feature Builder", icon: Sparkles, desc: "AI-assisted feature specs" },
    { label: "AI Discussion", icon: Bot, desc: "Direct DAK AI chat" },
    { label: "Knowledge Reindexing", icon: Database, desc: "Rebuild the search index" },
  ];

  return (
    <div className="space-y-3">
      <Card className="p-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-950/40 dark:to-slate-900/40 border-slate-300 dark:border-slate-700">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center flex-shrink-0">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-sm">Developer Console</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Admin-only area with nine tools: GitHub sync, knowledge upload (PDF ingestion), vector DB status,
              provider health, API configuration, system diagnostics, feature builder, AI discussion, and
              knowledge reindexing.
            </p>
            {onNavigate && (
              <Button
                size="sm"
                className="mt-3"
                onClick={() => onNavigate("developer")}
              >
                <Lock className="h-3.5 w-3.5 mr-1.5" /> Open Developer Console
              </Button>
            )}
          </div>
        </div>
      </Card>

      <Card className="p-3 bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
        <div className="flex items-start gap-2">
          <AlertCircle className="h-3.5 w-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-muted-foreground">
            <strong className="text-amber-700 dark:text-amber-300">Admin access required.</strong> The Developer Console uses end-to-end encrypted authentication. Password is verified server-side using SHA-256 hashing — it is never stored or transmitted in plaintext. OTP delivery needs email/SMS credentials to be configured; sessions expire automatically after 1 hour.
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {consoleTabs.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.label} className="p-2 rounded-md border border-border bg-card">
              <div className="flex items-center gap-1.5 mb-0.5">
                <Icon className="h-3 w-3 text-primary" />
                <span className="font-semibold text-[10px]">{f.label}</span>
              </div>
              <p className="text-[9px] text-muted-foreground">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
