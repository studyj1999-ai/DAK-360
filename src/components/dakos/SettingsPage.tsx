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
  FileText,
  Wrench,
  RefreshCw,
  Bot,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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
    { id: "about" as SettingsTab, label: "About DAK 360", icon: Info },
    { id: "role" as SettingsTab, label: "Workspace Role", icon: User },
    { id: "developer_info" as SettingsTab, label: "Developer", icon: User },
    { id: "tech" as SettingsTab, label: "Tech Stack", icon: Code },
    { id: "credits" as SettingsTab, label: "Credits & License", icon: Shield },
    { id: "admin" as SettingsTab, label: "Admin Login", icon: Shield },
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
            <Badge variant="outline" className="text-[10px] py-0">v1.0 MVP</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            About · Developer · Technology · Credits
          </p>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 border-b border-border overflow-x-auto dak-scroll">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              {activeTab === t.id && (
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
// ABOUT TAB
// ============================================================================

function AboutTab() {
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
              <Badge variant="outline" className="text-[10px]">v1.0.0 MVP</Badge>
              <Badge variant="outline" className="text-[10px]">
                <Calendar className="h-2.5 w-2.5 mr-1" /> 2026
              </Badge>
              <Badge variant="outline" className="text-[10px] text-green-700 border-green-400">
                <Sparkles className="h-2.5 w-2.5 mr-1" /> Active Development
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
          <strong className="text-foreground">DAK 360</strong> is an AI-first Postal Intelligence workspace that
          turns India Post information, customer discussions and operational questions into clear, source-aware
          conversations. The platform combines an assistant-led command centre with business, citizen,
          calculator and knowledge workflows for aspirants, employees, trainers and administrators.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground mt-3">
          DAK 360 combines an assistant-led interface, server-side model routing, source-aware retrieval and
          domain tools. Provider credentials remain server-side, and the assistant identifies when an official
          route or customer record must confirm a consequential result.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { label: "Neural Knowledge Brain", desc: "In-memory compiled Go knowledge store with 12 Academy endpoints" },
            { label: "DAK AI response path", desc: "Primary assistant → model router → source-backed continuity" },
            { label: "RAG Pipeline", desc: "PostgreSQL ILIKE → External APIs → Live Web Search → AI synthesis" },
            { label: "Question Bank", desc: "Source-referenced questions; PYQ labelling only after verification" },
            { label: "Learning Platform", desc: "Study materials and source readers; mock tests disabled pending verified sources" },
            { label: "Products Intelligence", desc: "12 savings products with live interest rates + calculators" },
            { label: "Advisory System", desc: "Customer profiling + AI scheme recommendation" },
            { label: "2FA Admin Auth", desc: "Password → OTP (Gmail SMTP + MSG91 SMS) → JWT" },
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
          <Award className="h-4 w-4 text-primary" /> Platform Stats
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "React Components", value: "45+", icon: Sparkles },
            { label: "Go API Endpoints", value: "29", icon: Code },
            { label: "PostgreSQL Tables", value: "6", icon: Database },
            { label: "Postal Products", value: "12", icon: BookOpen },
            { label: "User Roles", value: "6", icon: User },
            { label: "Next.js API Routes", value: "13", icon: Activity },
            { label: "Knowledge Chapters", value: "6+", icon: Shield },
            { label: "Free APIs Integrated", value: "6", icon: Calendar },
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
      </Card>
    </div>
  );
}

// ============================================================================
// DEVELOPER TAB
// ============================================================================

function DeveloperTab({ copied, setCopied }: { copied: boolean; setCopied: (v: boolean) => void }) {
  const copyContact = () => {
    navigator.clipboard.writeText("Shankar Jadhav — Developer of DAK 360");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <Card className="p-6 bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 dark:from-red-950/20 dark:via-orange-950/20 dark:to-amber-950/20 border-orange-200 dark:border-orange-900">
        <div className="flex flex-col items-center text-center">
          <div className="h-24 w-24 rounded-full dak-gradient flex items-center justify-center shadow-xl shadow-primary/30 mb-4">
            <User className="h-12 w-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold">Shankar Jadhav</h2>
          <p className="text-sm text-muted-foreground mt-1">Developer & Architect</p>
          <Badge className="mt-3 dak-gradient text-white border-0">
            <Sparkles className="h-3 w-3 mr-1" /> Creator of DAK 360
          </Badge>
          <p className="text-xs text-muted-foreground mt-4 max-w-md leading-relaxed">
            An independent, ambitious project built to transform India Post's scattered knowledge into a unified,
            intelligent digital platform. Conceived, designed, and developed by Shankar Jadhav.
          </p>
        </div>
      </Card>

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

      <Card className="p-5">
        <h3 className="font-bold text-sm flex items-center gap-2 mb-3">
          <Mail className="h-4 w-4 text-primary" /> Contact
        </h3>
        <div className="space-y-2">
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
          <div className="flex gap-2">
            <a href="https://github.com/studyj1999-ai/DAK-360" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="flex-1 h-10">
              <Github className="h-3.5 w-3.5 mr-1.5" /> GitHub Repo
            </Button>
          </a>
            <a href="https://dak-360.vercel.app" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="flex-1 h-10">
              <ExternalLink className="h-3.5 w-3.5 mr-1.5" /> Live App
            </Button>
          </a>
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-muted/30">
        <div className="flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-semibold mb-1">A Note from the Developer</div>
            <p className="text-xs text-muted-foreground leading-relaxed italic">
              "DAK 360 is my ambitious attempt to bring modern AI-powered infrastructure to India Post's knowledge
              ecosystem. Every line of code, every data model, every UI component was built with the belief that
              postal employees and aspirants deserve better tools. This is just the beginning."
            </p>
            <div className="text-xs font-semibold mt-2 text-right">— Shankar Jadhav</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// TECH STACK TAB
// ============================================================================

function TechTab() {
  const stack = [
    {
      category: "Frontend (Next.js 16)",
      icon: Code,
      items: [
        { name: "Next.js 16.1", note: "App Router, Standalone output, Rewrites proxy" },
        { name: "React 19", note: "Concurrent rendering, Server Components" },
        { name: "TypeScript 5", note: "Strict mode, bundler module resolution" },
        { name: "Tailwind CSS 4", note: "oklch color system, custom India Post theme" },
        { name: "shadcn/ui (44)", note: "new-york style, Radix UI primitives" },
        { name: "Framer Motion 12", note: "AnimatePresence, page transitions" },
        { name: "React Hook Form 7", note: "Form handling with Zod validation" },
        { name: "Recharts 2", note: "Charts & analytics dashboard" },
        { name: "Lucide React", note: "Consistent icon system (500+ icons)" },
        { name: "cmdk", note: "Ctrl+K command palette search" },
      ],
    },
    {
      category: "Backend (Go 1.22)",
      icon: Database,
      items: [
        { name: "Gin 1.10", note: "HTTP framework, middleware chain" },
        { name: "sqlx + lib/pq", note: "PostgreSQL driver with connection pooling" },
        { name: "PostgreSQL 16", note: "Supabase hosted, 6 tables, GIN indexes" },
        { name: "Redis 7", note: "Optional caching layer (go-redis)" },
        { name: "Zap Logger", note: "Structured logging (error/warn/info)" },
        { name: "Viper", note: "Configuration management from env vars" },
        { name: "JWT (golang-jwt)", note: "HMAC-SHA256 token auth" },
        { name: "Docker Multi-stage", note: "Alpine-based, ~15MB final image" },
      ],
    },
    {
      category: "AI & Intelligence",
      icon: Sparkles,
      items: [
        { name: "Primary assistant provider", note: "Secure server-side response provider" },
        { name: "OpenRouter model router", note: "Optional server-side fallback when configured" },
        { name: "Resilient response path", note: "Primary provider → model router → source-backed continuity" },
        { name: "RAG Pipeline (Go)", note: "Knowledge → External APIs → Web Search → AI" },
        { name: "Neural Knowledge Brain", note: "Postal exam data compiled in Go source code" },
        { name: "Question Intelligence API", note: "Scoring endpoints available; UI pending verified PYQ sources" },
        { name: "Action Routing", note: "Rule/Circular/Exam/Advisory/General detection" },
        { name: "Mock Test Engine", note: "Disabled pending verified PYQ sources" },
      ],
    },
    {
      category: "Deployment & Infra",
      icon: Shield,
      items: [
        { name: "Vercel (Free)", note: "Frontend hosting, auto-deploy on push" },
        { name: "Render (Free)", note: "Go backend Docker, Singapore region" },
        { name: "Supabase (Free)", note: "PostgreSQL 16, port 6543 connection pooler" },
        { name: "Next.js Rewrites", note: "/api/v1/* → Render backend (no CORS)" },
        { name: "PWA Manifest", note: "Installable app manifest (service worker not enabled)" },
        { name: "Docker Compose", note: "PostgreSQL + Redis + Backend local dev" },
        { name: "Gmail SMTP + MSG91", note: "2FA OTP delivery (email + SMS)" },
        { name: "6 Free APIs", note: "Pincode, Weather, Geocode, Holidays, IFSC, AI" },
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
            <div className="h-12 w-12 rounded-full dak-gradient flex items-center justify-center flex-shrink-0">
              <User className="h-6 w-6 text-white" />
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
          DAK 360 references the following official India Post publications for educational purposes. All content is
          publicly available from the Department of Posts:
        </p>
        <div className="space-y-1.5">
          {[
            "PO Guide Part I & Part II (Inland & Foreign Post Rules)",
            "Postal Manual Volumes V, VI, VII, VIII",
            "IT Modernization Project 2.0 (CSI, DARPAN, IPPB)",
            "FR-SR (Fundamental & Supplementary Rules)",
            "Savings Bank Manual (Small Savings Schemes)",
            "PLI & RPLI Rules",
            "Mail Operations & Parcel Operations Manuals",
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
              Responses from DAK Mitra (AI assistant) are generated by AI and may occasionally be approximate.
              Intelligence scores on questions are AI-computed estimates. Always cross-reference critical information
              with official sources.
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
// ADMIN TAB — entry point to Developer Console
// ============================================================================

function AdminTab({ onNavigate }: { onNavigate?: (s: string) => void }) {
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
              Admin-only area for GitHub sync, knowledge upload (PDF ingestion), vector DB status,
              provider health, API configuration, deployment logs, system diagnostics, self-repair tools,
              feature builder, AI discussion, and knowledge reindexing.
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
            <strong className="text-amber-700 dark:text-amber-300">Admin access required.</strong> The Developer Console uses end-to-end encrypted authentication. Password is verified server-side using SHA-256 hashing — it is never stored or transmitted in plaintext. Sessions expire automatically after 1 hour.
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {[
          { label: "GitHub Sync", icon: Github, desc: "Push code to repository" },
          { label: "Knowledge Upload", icon: Upload, desc: "PDF ingestion + OCR + chunking" },
          { label: "Vector DB Status", icon: Database, desc: "Document & chunk counts" },
          { label: "Provider Health", icon: Activity, desc: "AI provider availability" },
          { label: "API Configuration", icon: Settings, desc: "Endpoint documentation" },
          { label: "Deployment Logs", icon: FileText, desc: "Server activity log" },
          { label: "System Diagnostics", icon: Wrench, desc: "Build & health checks" },
          { label: "Self-Repair", icon: RefreshCw, desc: "Cache reset & reindex" },
          { label: "Feature Builder", icon: Sparkles, desc: "AI-assisted feature specs" },
          { label: "AI Discussion", icon: Bot, desc: "Direct DAK AI chat" },
          { label: "Reindex Knowledge", icon: Database, desc: "Rebuild search index" },
        ].map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={i} className="p-2 rounded-md border border-border bg-card">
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
