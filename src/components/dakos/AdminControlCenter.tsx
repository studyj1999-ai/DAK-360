"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Users,
  FileText,
  Brain,
  Bot,
  Activity,
  ScrollText,
  Settings,
  Database,
  Server,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Search,
  Filter,
  ShieldCheck,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminStats, questions, roleProfiles, postalCircles } from "@/data/dakOSData";

type AdminTab = "overview" | "users" | "content" | "audit" | "ai" | "system";

export default function AdminControlCenter() {
  const [tab, setTab] = useState<AdminTab>("overview");

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <Shield className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Admin Control Center</h1>
            <Badge variant="outline" className="text-[10px] py-0">ADMIN</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            User management · Content governance · Audit logs · AI configuration · System monitoring
          </p>
        </div>
      </header>

      <div className="flex items-center gap-1.5 border-b border-border overflow-x-auto dak-scroll">
        {[
          { id: "overview" as AdminTab, label: "Overview", icon: Activity },
          { id: "users" as AdminTab, label: "Users & Roles", icon: Users },
          { id: "content" as AdminTab, label: "Content Governance", icon: FileText },
          { id: "audit" as AdminTab, label: "Audit Logs", icon: ScrollText },
          { id: "ai" as AdminTab, label: "AI Configuration", icon: Bot },
          { id: "system" as AdminTab, label: "System Health", icon: Server },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                tab === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              {tab === t.id && (
                <motion.div layoutId="admin-tab" className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      {tab === "overview" && <OverviewTab />}
      {tab === "users" && <UsersTab />}
      {tab === "content" && <ContentTab />}
      {tab === "audit" && <AuditTab />}
      {tab === "ai" && <AIConfigTab />}
      {tab === "system" && <SystemTab />}
    </div>
  );
}

function OverviewTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Users", value: adminStats.totalUsers.toLocaleString(), icon: Users, color: "text-orange-600" },
          { label: "Active Today", value: adminStats.activeUsers.toLocaleString(), icon: Activity, color: "text-red-600" },
          { label: "Questions", value: adminStats.totalQuestions.toLocaleString(), icon: Brain, color: "text-amber-600" },
          { label: "Pending Approval", value: adminStats.pendingQuestions.toString(), icon: AlertTriangle, color: "text-yellow-600" },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-4 dak-card-hover">
                <div className={`h-9 w-9 rounded-lg bg-muted/40 flex items-center justify-center mb-2 ${s.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-2xl font-bold leading-tight">{s.value}</div>
                <div className="text-[10px] uppercase text-muted-foreground tracking-wide">{s.label}</div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-4">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" /> Top Circles by User Base
          </h3>
          <div className="space-y-2">
            {adminStats.topCircles.map((c, i) => {
              const circle = postalCircles.find((pc) => pc.code === c.code);
              const max = Math.max(...adminStats.topCircles.map((cc) => cc.users));
              return (
                <div key={c.code} className="flex items-center gap-2">
                  <div className="w-32 text-xs font-medium truncate">{circle?.name || c.code}</div>
                  <div className="flex-1">
                    <div className="h-5 rounded-full bg-muted/40 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(c.users / max) * 100}%` }}
                        transition={{ delay: i * 0.05, duration: 0.5 }}
                        className="h-full rounded-full dak-gradient flex items-center justify-end pr-2"
                      >
                        <span className="text-[10px] font-bold text-white">{c.users}</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
            <Bot className="h-4 w-4 text-primary" /> AI Engine Stats
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 rounded border border-border">
              <span className="text-xs">AI Queries Today</span>
              <span className="font-mono text-sm font-bold">{adminStats.aiQueriesToday.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded border border-border">
              <span className="text-xs">AI Queries This Month</span>
              <span className="font-mono text-sm font-bold">{adminStats.aiQueriesThisMonth.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded border border-border">
              <span className="text-xs">Mock Attempts (all-time)</span>
              <span className="font-mono text-sm font-bold">{adminStats.totalMockAttempts.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded border border-border bg-green-50/50 dark:bg-green-950/20">
              <span className="text-xs flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-green-600" /> AI Backend Status
              </span>
              <Badge variant="outline" className="text-green-700 border-green-400 text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1 animate-pulse" /> Operational
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <ScrollText className="h-4 w-4 text-primary" /> Recent Audit Activity
        </h3>
        <div className="space-y-1.5">
          {adminStats.recentAuditLogs.map((log) => (
            <div key={log.id} className="flex items-center gap-2 p-2 rounded border border-border hover:bg-muted/30 text-xs">
              <span className="text-[10px] font-mono text-muted-foreground w-32">{log.ts}</span>
              <Badge variant="outline" className="text-[9px] py-0 w-32 justify-center font-mono">{log.action}</Badge>
              <span className="text-muted-foreground w-32 truncate">{log.user}</span>
              <span className="flex-1 truncate font-medium">{log.resource}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function UsersTab() {
  // Mock user list
  const mockUsers = [
    { id: "u1", name: "Rajesh Kumar", email: "rajesh.k@indiapost.gov.in", role: "EMPLOYEE", circle: "TN", cadre: "PA", xp: 1240, status: "active" },
    { id: "u2", name: "Sunita Devi", email: "sunita.d@indiapost.gov.in", role: "ASPIRANT", circle: "BR", cadre: "—", xp: 890, status: "active" },
    { id: "u3", name: "Anjali Menon", email: "anjali.m@cept.gov.in", role: "TRAINER", circle: "KL", cadre: "IP", xp: 2150, status: "active" },
    { id: "u4", name: "Vikram Singh", email: "vikram.s@indiapost.gov.in", role: "EMPLOYEE", circle: "RJ", cadre: "IP", xp: 1560, status: "active" },
    { id: "u5", name: "Meera Joshi", email: "meera.j@indiapost.gov.in", role: "KNOWLEDGE_MANAGER", circle: "MH", cadre: "ASP", xp: 3200, status: "active" },
    { id: "u6", name: "Arun Das", email: "arun.d@indiapost.gov.in", role: "ADMINISTRATOR", circle: "WB", cadre: "SP", xp: 5400, status: "active" },
    { id: "u7", name: "Priya Nair", email: "priya.n@gmail.com", role: "ASPIRANT", circle: "KA", cadre: "—", xp: 320, status: "pending" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Search users by name, email, circle..." className="pl-8 h-9 text-sm" />
        </div>
        <Button variant="outline" size="sm" className="h-9">
          <Filter className="h-3.5 w-3.5 mr-1" /> All Roles
        </Button>
        <Button variant="outline" size="sm" className="h-9">
          <Filter className="h-3.5 w-3.5 mr-1" /> All Circles
        </Button>
        <Button size="sm" className="h-9">
          <Plus className="h-3.5 w-3.5 mr-1" /> Add User
        </Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto dak-scroll">
          <table className="w-full text-xs">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-left p-2.5 font-semibold">User</th>
                <th className="text-left p-2.5 font-semibold">Role</th>
                <th className="text-left p-2.5 font-semibold">Circle</th>
                <th className="text-left p-2.5 font-semibold">Cadre</th>
                <th className="text-left p-2.5 font-semibold">XP</th>
                <th className="text-left p-2.5 font-semibold">Status</th>
                <th className="text-left p-2.5 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((u) => {
                const role = roleProfiles.find((r) => r.id === u.role);
                return (
                  <tr key={u.id} className="border-b border-border/50 hover:bg-muted/20">
                    <td className="p-2.5">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold">{u.name}</div>
                          <div className="text-[10px] text-muted-foreground">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-2.5">
                      <Badge variant="outline" className="text-[10px] py-0">
                        {role?.icon} {u.role}
                      </Badge>
                    </td>
                    <td className="p-2.5 font-mono">{u.circle}</td>
                    <td className="p-2.5">{u.cadre}</td>
                    <td className="p-2.5 font-mono font-bold">{u.xp}</td>
                    <td className="p-2.5">
                      <Badge variant="outline" className={`text-[10px] py-0 ${
                        u.status === "active" ? "text-green-600 border-green-400" : "text-yellow-600 border-yellow-400"
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full mr-1 ${
                          u.status === "active" ? "bg-green-500" : "bg-yellow-500"
                        }`} />
                        {u.status}
                      </Badge>
                    </td>
                    <td className="p-2.5">
                      <Button variant="ghost" size="sm" className="h-7 text-xs">Edit</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary" /> Role Distribution
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {roleProfiles.map((r) => {
            const count = mockUsers.filter((u) => u.role === r.id).length;
            return (
              <div key={r.id} className="rounded-lg border border-border p-3 text-center">
                <div className="text-2xl mb-1">{r.icon}</div>
                <div className="text-xl font-bold">{count}</div>
                <div className="text-[10px] uppercase text-muted-foreground">{r.label}</div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function ContentTab() {
  const pendingQs = questions.filter((q) => q.id.includes("0019") || q.id.includes("0020"));
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Questions", value: adminStats.totalQuestions, icon: Brain, color: "text-orange-600" },
          { label: "Approved", value: adminStats.approvedQuestions, icon: CheckCircle2, color: "text-green-600" },
          { label: "Pending Review", value: adminStats.pendingQuestions, icon: AlertTriangle, color: "text-yellow-600" },
          { label: "Manuals", value: adminStats.totalManuals, icon: FileText, color: "text-red-600" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-4 text-center">
              <Icon className={`h-5 w-5 mx-auto mb-1 ${s.color}`} />
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-[10px] uppercase text-muted-foreground">{s.label}</div>
            </Card>
          );
        })}
      </div>

      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-yellow-600" /> Questions Pending Approval
        </h3>
        <div className="space-y-2">
          {pendingQs.map((q) => (
            <div key={q.id} className="p-3 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-1 gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Badge variant="secondary" className="text-[9px] py-0 font-mono">{q.id}</Badge>
                  <Badge variant="outline" className="text-[9px] py-0">{q.subject}</Badge>
                  <Badge variant="outline" className="text-[9px] py-0">{q.difficulty}</Badge>
                </div>
                <div className="flex gap-1.5">
                  <Button size="sm" variant="outline" className="h-7 text-xs text-green-600 border-green-400">
                    <CheckCircle2 className="h-3 w-3 mr-1" /> Approve
                  </Button>
                  <Button size="sm" variant="outline" className="h-7 text-xs text-red-600 border-red-400">
                    Reject
                  </Button>
                </div>
              </div>
              <p className="text-xs">{q.question}</p>
              <p className="text-[10px] text-muted-foreground mt-1">
                Source: {q.referenceSource} · Contributor: anonymous
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function AuditTab() {
  return (
    <Card className="p-4">
      <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
        <ScrollText className="h-4 w-4 text-primary" /> Audit Trail (last 24 hours)
      </h3>
      <div className="space-y-1.5 max-h-96 overflow-y-auto dak-scroll">
        {[...adminStats.recentAuditLogs, ...adminStats.recentAuditLogs, ...adminStats.recentAuditLogs].map((log, i) => (
          <div key={i} className="flex items-center gap-2 p-2 rounded border border-border text-xs hover:bg-muted/30">
            <span className="text-[10px] font-mono text-muted-foreground w-32 flex-shrink-0">{log.ts}</span>
            <Badge variant="outline" className="text-[9px] py-0 w-32 justify-center font-mono flex-shrink-0">{log.action}</Badge>
            <span className="text-muted-foreground w-32 truncate flex-shrink-0">{log.user}</span>
            <span className="flex-1 truncate">{log.resource}</span>
            <Button variant="ghost" size="sm" className="h-6 text-[10px] flex-shrink-0">View</Button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AIConfigTab() {
  return (
    <div className="space-y-3">
      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Bot className="h-4 w-4 text-primary" /> AI Engine Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { label: "Model", value: "z-ai-glm-4", type: "text" },
            { label: "Temperature", value: "0.5", type: "text" },
            { label: "Max Tokens", value: "1000", type: "text" },
            { label: "RAG Enabled", value: "true", type: "text" },
            { label: "Embedding Model", value: "bge-small-indic", type: "text" },
            { label: "Vector DB", value: "Qdrant (planned)", type: "text" },
            { label: "Top-K Retrieval", value: "5", type: "text" },
            { label: "System Prompt Version", value: "v1.0", type: "text" },
          ].map((c) => (
            <div key={c.label} className="p-3 rounded-md border border-border">
              <Label className="text-[10px] uppercase font-semibold text-muted-foreground">{c.label}</Label>
              <div className="font-mono text-sm mt-1">{c.value}</div>
            </div>
          ))}
        </div>
        <Button variant="outline" size="sm" className="mt-3">
          <Settings className="h-3.5 w-3.5 mr-1" /> Edit Configuration
        </Button>
      </Card>

      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Database className="h-4 w-4 text-primary" /> Knowledge Base Stats
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { label: "Indexed Manuals", value: "12" },
            { label: "Indexed Rules", value: "127" },
            { label: "Vector Chunks", value: "8,432" },
            { label: "Embedding Dim", value: "384" },
            { label: "Avg Query Latency", value: "142ms" },
            { label: "Cache Hit Rate", value: "68%" },
            { label: "Daily Queries", value: "3,421" },
            { label: "Satisfaction Score", value: "4.6/5" },
          ].map((s) => (
            <div key={s.label} className="rounded-md border border-border p-2 text-center">
              <div className="text-lg font-bold">{s.value}</div>
              <div className="text-[10px] uppercase text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SystemTab() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "API Latency", value: adminStats.systemHealth.apiLatency, icon: Activity, status: "good" },
          { label: "Uptime (30d)", value: adminStats.systemHealth.uptime, icon: Server, status: "good" },
          { label: "Error Rate", value: adminStats.systemHealth.errorRate, icon: AlertTriangle, status: "good" },
          { label: "Active Sessions", value: adminStats.systemHealth.activeSessions.toString(), icon: Users, status: "good" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="p-4">
              <div className="flex items-center justify-between mb-1">
                <Icon className="h-4 w-4 text-primary" />
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div className="text-xl font-bold">{s.value}</div>
              <div className="text-[10px] uppercase text-muted-foreground">{s.label}</div>
            </Card>
          );
        })}
      </div>

      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Server className="h-4 w-4 text-primary" /> Infrastructure Components
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {[
            { name: "Next.js 16 Frontend", status: "operational", detail: "Vercel Edge / port 3000" },
            { name: "PostgreSQL Primary", status: "operational", detail: "Supabase · us-east-1" },
            { name: "Qdrant Vector DB", status: "planned", detail: "Pending deployment" },
            { name: "Neo4j Knowledge Graph", status: "planned", detail: "Pending deployment" },
            { name: "Elasticsearch", status: "planned", detail: "Pending deployment" },
            { name: "Redis Cache", status: "operational", detail: "Upstash · 128MB" },
            { name: "MinIO Object Storage", status: "planned", detail: "For circular PDFs" },
            { name: "Z.ai LLM Gateway", status: "operational", detail: "z-ai-web-dev-sdk" },
          ].map((c) => (
            <div key={c.name} className={`flex items-center justify-between p-2.5 rounded-md border ${
              c.status === "operational" ? "border-green-300 bg-green-50/50 dark:bg-green-950/20" : "border-yellow-300 bg-yellow-50/50 dark:bg-yellow-950/20"
            }`}>
              <div>
                <div className="text-xs font-semibold">{c.name}</div>
                <div className="text-[10px] text-muted-foreground">{c.detail}</div>
              </div>
              <Badge variant="outline" className={`text-[10px] py-0 ${
                c.status === "operational" ? "text-green-600 border-green-400" : "text-yellow-600 border-yellow-400"
              }`}>
                {c.status === "operational" ? (
                  <><CheckCircle2 className="h-2.5 w-2.5 mr-1" /> Live</>
                ) : (
                  "Planned"
                )}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

