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

type SettingsTab = "about" | "developer_info" | "tech" | "credits" | "admin";

interface SettingsProps {
  onReplayIntro?: () => void;
  onNavigate?: (s: any) => void;
}

export default function SettingsPage({ onReplayIntro, onNavigate }: SettingsProps = {}) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("about");
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: "about" as SettingsTab, label: "About DAK OS", icon: Info },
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

      {/* Replay Cinematic Intro button — visible if callback provided */}
      {onReplayIntro && (
        <Card className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-900">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="font-semibold text-sm">Cinematic Intro</div>
              <div className="text-[11px] text-muted-foreground">Replay the DAK OS launch animation (6 scenes, 7 seconds)</div>
            </div>
            <Button size="sm" variant="outline" onClick={onReplayIntro}>
            </Button>
          </div>
        </Card>
      )}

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
            <h2 className="text-2xl font-bold">DAK OS</h2>
            <p className="text-sm text-muted-foreground">Postal Intelligence & Learning Operating System</p>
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
          <Info className="h-4 w-4 text-primary" /> What is DAK OS?
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">DAK OS</strong> is a source-aware Postal Intelligence &
          Learning Operating System. It moves retained product knowledge from frontend copies into one Go and
          PostgreSQL Memory Brain, then presents that shared backend through focused Academy, Office, Business,
          Citizen, and DAK AI workspaces.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground mt-3">
          Built with Next.js, TypeScript, Go, Gin, and PostgreSQL, the application separates the visual shell from
          the backend catalog. Records retain source references, verification status, checksums, and version history;
          unsupported variable rates, calculations, claims, and eligibility decisions remain explicitly unavailable.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { label: "Go Memory Brain", desc: "Backend-owned text records with source, version, and verification fields" },
            { label: "Shared Search", desc: "One source-aware retrieval layer for the retained workspaces" },
            { label: "Source Boundary", desc: "Critical answers show evidence and verification status before use" },
            { label: "Academy Textbook", desc: "MTS, Mail Guard, and Postman topics with standalone study pages" },
            { label: "Business Library", desc: "Schemes, PLI/RPLI, claims, and services with source status" },
            { label: "Citizen Self-Service", desc: "PIN lookup, official tracking access, and domestic-letter postage" },
            { label: "Eligibility Boundary", desc: "DOB is processed on the server; missing verified rules stay unavailable" },
            { label: "Settings", desc: "Preserved configuration and controlled development access" },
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
            { label: "Memory Brain Records", value: "923", icon: Database },
            { label: "Seed Source Files", value: "12", icon: FileText },
            { label: "Visible Workspaces", value: "6", icon: Sparkles },
            { label: "Academy Scope", value: "3", icon: BookOpen },
            { label: "Source States", value: "3", icon: Shield },
            { label: "Backend Search", value: "Go", icon: Code },
            { label: "Eligibility Age", value: "DOB", icon: User },
            { label: "Postage Tool", value: "20g", icon: Activity },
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
    navigator.clipboard.writeText("Shankar Jadhav — Developer of DAK OS");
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
            <Sparkles className="h-3 w-3 mr-1" /> Creator of DAK OS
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
                To build the digital brain of India Post — a platform where every postal employee, aspirant, and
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
                material. DAK OS solves both by making knowledge searchable, explainable, and intelligent.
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
            <a href="https://github.com/studyj1999-ai/dak-os" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="flex-1 h-10">
              <Github className="h-3.5 w-3.5 mr-1.5" /> GitHub Repo
            </Button>
          </a>
            <a href="https://dak-os.vercel.app" target="_blank" rel="noopener noreferrer">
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
              "DAK OS is my ambitious attempt to bring modern AI-powered infrastructure to India Post's knowledge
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
        { name: "React Query 5", note: "Server state & async data management" },
        { name: "Zustand 5", note: "Client-side state management" },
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
        { name: "PostgreSQL", note: "Memory Brain documents, versions, relationships, and structured-rule tables" },
        { name: "Redis 7", note: "Optional caching layer (go-redis)" },
        { name: "Zap Logger", note: "Structured logging (error/warn/info)" },
        { name: "Viper", note: "Configuration management from env vars" },
        { name: "JWT (golang-jwt)", note: "HMAC-SHA256 token auth" },
        { name: "Docker Multi-stage", note: "Alpine-based, ~15MB final image" },
      ],
    },
    {
      category: "Memory Brain",
      icon: Sparkles,
      items: [
        { name: "Embedded Catalog", note: "Generated backend seed catalog loaded by Go at startup" },
        { name: "Source Traceability", note: "Record sources, dates, status, checksums, and version rows" },
        { name: "Shared Retrieval", note: "Academy, Office, Business, Citizen, DAK AI, and global search reuse one catalog" },
        { name: "Verification Boundary", note: "Unverified records remain labelled; current operational rules are not guessed" },
        { name: "Eligibility API", note: "Server-side DOB age calculation awaiting current verified structured rules" },
        { name: "Postage API", note: "Verified domestic-letter 20g slab logic; unsupported estimates are declined" },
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
        { name: "Render Docker", note: "Multi-stage Go build embeds the catalog seed for the backend" },
        { name: "Vercel Build", note: "Prisma client generation runs during install and production build" },
        { name: "Source Register", note: "Official-source ingestion rules govern tariffs, PLI/RPLI, and forms" },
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
                Sole creator of DAK OS — concept, architecture, code, data, UI/UX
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
          DAK OS records declared references and verification status for its migrated material. Source-backed policy,
          rate, and eligibility work is limited to current official material captured in the source register:
        </p>
        <div className="space-y-1.5">
          {[
            "Department of Posts domestic tariff information",
            "India Post PLI and RPLI overview and eligibility material",
            "India Post PLI/RPLI forms and servicing entry points",
            "India Post Savings and handbook entry points",
            "Department of Economic Affairs Small Savings notification index",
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
              DAK OS is an independent, personal project. It is not affiliated with, endorsed by, or officially
              connected to the Department of Posts, Government of India, or any of its subsidiaries.
            </p>
          </div>
          <div className="p-3 rounded-md bg-muted/30 border border-border">
            <div className="text-xs font-semibold mb-1">Educational Purpose</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Records can be declared, unverified, active, or superseded. Always verify operational, financial,
              insurance, and eligibility decisions against the linked official material and its effective date.
            </p>
          </div>
          <div className="p-3 rounded-md bg-muted/30 border border-border">
            <div className="text-xs font-semibold mb-1">Retrieval Boundary</div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              DAK AI and search use the shared Memory Brain to retrieve stored material with source metadata.
              The application does not infer missing current rules, rates, premiums, benefits, or eligibility.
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
              Controlled project area for GitHub sync, catalog and API inspection, deployment diagnostics,
              source-maintenance planning, and development utilities that are available in this environment.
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
            <strong className="text-amber-700 dark:text-amber-300">Admin access required.</strong> Available
            controls depend on the configured environment. Use the repository and deployment settings for sensitive
            credential, access-control, and session-management details.
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {[
          { label: "GitHub Sync", icon: Github, desc: "Push code to repository" },
          { label: "Catalog Status", icon: Database, desc: "Memory Brain record and seed visibility" },
          { label: "Source Register", icon: Upload, desc: "Official-source maintenance guidance" },
          { label: "Backend Health", icon: Activity, desc: "Go API service checks" },
          { label: "API Reference", icon: Settings, desc: "Current endpoint contracts" },
          { label: "Deployment Logs", icon: FileText, desc: "Server activity log" },
          { label: "System Diagnostics", icon: Wrench, desc: "Build & health checks" },
          { label: "Maintenance", icon: RefreshCw, desc: "Review safe catalog update procedures" },
          { label: "Feature Planning", icon: Sparkles, desc: "Review scoped implementation work" },
          { label: "DAK AI", icon: Bot, desc: "Shared Memory Brain retrieval workspace" },
          { label: "Catalog Versions", icon: Database, desc: "Review source and record history" },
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
