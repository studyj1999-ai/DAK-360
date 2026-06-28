"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Users,
  Brain,
  Bot,
  Target,
  Award,
  Activity,
  Zap,
  Globe,
  Mail,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar,
} from "recharts";
import { questions, exams, circulars, adminStats, type UserRole } from "@/data/dakOSData";

interface Props {
  role: UserRole;
}

const COLORS = ["#dc2626", "#ea580c", "#d97706", "#b91c1c", "#7c2d12", "#f59e0b", "#fbbf24", "#991b1b"];

export default function AnalyticsEngine({ role }: Props) {
  // Exam distribution
  const examDist = useMemo(() => {
    return exams.map((e) => ({
      name: e.shortName,
      questions: questions.filter((q) => q.examCodes.includes(e.code)).length,
      vacancies: parseInt(e.vacancies2026.replace(/\D/g, "")) || 0,
    }));
  }, []);

  // Difficulty distribution
  const diffDist = useMemo(() => {
    const easy = questions.filter((q) => q.difficulty === "easy").length;
    const medium = questions.filter((q) => q.difficulty === "medium").length;
    const hard = questions.filter((q) => q.difficulty === "hard").length;
    return [
      { name: "Easy", value: easy, color: "#16a34a" },
      { name: "Medium", value: medium, color: "#d97706" },
      { name: "Hard", value: hard, color: "#dc2626" },
    ];
  }, []);

  // AI usage trend — from real localStorage data
  const aiTrend = useMemo(() => {
    try {
      const stored = localStorage.getItem("dakos-activity-log");
      if (stored) {
        const logs = JSON.parse(stored);
        const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        return days.map((day, i) => {
          const dayLogs = logs.filter((l: any) => new Date(l.ts).getDay() === (i + 1) % 7);
          return {
            day,
            queries: dayLogs.filter((l: any) => l.type === "query").length,
            mocks: dayLogs.filter((l: any) => l.type === "mock").length,
          };
        });
      }
    } catch {}
    // No data yet — show zeros
    return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => ({ day, queries: 0, mocks: 0 }));
  }, []);

  // Subject distribution
  const subjectDist = useMemo(() => {
    const map = new Map<string, number>();
    questions.forEach((q) => {
      map.set(q.subject, (map.get(q.subject) || 0) + 1);
    });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, []);

  // Circle distribution (top 5)
  const circleDist = adminStats.topCircles.map((c) => ({
    name: c.code,
    users: c.users,
  }));

  const kpis = role === "ADMINISTRATOR" || role === "SUPER_ADMIN"
    ? [
        { label: "Total Users", value: adminStats.totalUsers.toLocaleString(), icon: Users, change: "+12%", color: "text-orange-600" },
        { label: "Active Today", value: adminStats.activeUsers.toLocaleString(), icon: Activity, change: "+5%", color: "text-red-600" },
        { label: "AI Queries Today", value: adminStats.aiQueriesToday.toLocaleString(), icon: Bot, change: "+23%", color: "text-amber-600" },
        { label: "Mock Attempts", value: adminStats.totalMockAttempts.toLocaleString(), icon: Brain, change: "+18%", color: "text-yellow-600" },
      ]
    : role === "ASPIRANT"
    ? [
        { label: "Mocks Taken", value: "12", icon: Brain, change: "+3", color: "text-orange-600" },
        { label: "Avg Score", value: "78%", icon: Award, change: "+5%", color: "text-red-600" },
        { label: "Strong Topics", value: "8", icon: Target, change: "+2", color: "text-amber-600" },
        { label: "Weak Topics", value: "3", icon: TrendingUp, change: "-1", color: "text-yellow-600" },
      ]
    : role === "EMPLOYEE"
    ? [
        { label: "Rules Searched", value: "47", icon: Target, change: "+8", color: "text-orange-600" },
        { label: "Circulars Read", value: "23", icon: Mail, change: "+5", color: "text-red-600" },
        { label: "Calculators Used", value: "18", icon: Zap, change: "+3", color: "text-amber-600" },
        { label: "Avg Response Time", value: "1.2s", icon: Activity, change: "-0.3s", color: "text-yellow-600" },
      ]
    : [
        { label: "Learners", value: "89", icon: Users, change: "+12", color: "text-orange-600" },
        { label: "Content Created", value: "156", icon: Brain, change: "+24", color: "text-red-600" },
        { label: "Avg Score", value: "72%", icon: Award, change: "+4%", color: "text-amber-600" },
        { label: "Engagement", value: "84%", icon: Activity, change: "+7%", color: "text-yellow-600" },
      ];

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <BarChart3 className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Analytics Engine</h1>
            <Badge variant="outline" className="text-[10px] py-0">SYSTEM 6</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Multi-dimensional insights · {role.toLowerCase()} view · trend detection
          </p>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-4 dak-card-hover">
                <div className="flex items-center justify-between mb-1">
                  <div className={`h-9 w-9 rounded-lg bg-muted/40 flex items-center justify-center ${kpi.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <Badge variant="outline" className="text-[9px] py-0 text-green-600 border-green-300">
                    {kpi.change}
                  </Badge>
                </div>
                <div className="text-2xl font-bold leading-tight">{kpi.value}</div>
                <div className="text-[10px] uppercase text-muted-foreground tracking-wide">{kpi.label}</div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* AI Usage Trend */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" /> 7-Day AI Usage Trend
            </h3>
            <Badge variant="outline" className="text-[10px]">live</Badge>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={aiTrend}>
              <defs>
                <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#dc2626" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMocks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 80% / 0.3)" />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="queries" stroke="#dc2626" fill="url(#colorQueries)" strokeWidth={2} name="AI Queries" />
              <Area type="monotone" dataKey="mocks" stroke="#f59e0b" fill="url(#colorMocks)" strokeWidth={2} name="Mock Tests" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Difficulty Distribution */}
        <Card className="p-4">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
            <Target className="h-4 w-4 text-primary" /> Question Difficulty Distribution
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={diffDist}
                cx="50%" cy="50%"
                innerRadius={45} outerRadius={75}
                paddingAngle={4}
                dataKey="value"
                label={(entry: any) => `${entry.name}: ${entry.value}`}
                labelLine={false}
              >
                {diffDist.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Exam Coverage */}
        <Card className="p-4">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" /> Questions per Exam
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={examDist} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 80% / 0.3)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={70} />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Bar dataKey="questions" radius={[0, 4, 4, 0]}>
                {examDist.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Subject Distribution */}
        <Card className="p-4">
          <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
            <Brain className="h-4 w-4 text-primary" /> Subject Coverage
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={subjectDist}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 80% / 0.3)" />
              <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-25} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {subjectDist.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Admin-only: Circle distribution + System health */}
      {(role === "ADMINISTRATOR" || role === "SUPER_ADMIN") && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="p-4 lg:col-span-2">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary" /> Top 5 Circles by Users
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={circleDist}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 80% / 0.3)" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ fontSize: 11 }} />
                <Bar dataKey="users" radius={[4, 4, 0, 0]} fill="#dc2626" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
          <Card className="p-4">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" /> System Health
            </h3>
            <div className="space-y-2">
              {[
                { label: "API Latency", value: adminStats.systemHealth.apiLatency, status: "good" },
                { label: "Uptime", value: adminStats.systemHealth.uptime, status: "good" },
                { label: "Error Rate", value: adminStats.systemHealth.errorRate, status: "good" },
                { label: "Active Sessions", value: adminStats.systemHealth.activeSessions.toString(), status: "good" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between p-2 rounded border border-border">
                  <span className="text-xs">{s.label}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold">{s.value}</span>
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Recent Circulars Heatmap-style */}
      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Mail className="h-4 w-4 text-primary" /> Recent Circular Activity
        </h3>
        <div className="space-y-1.5">
          {circulars.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-2 rounded border border-border hover:bg-muted/30"
            >
              <div className="text-[10px] font-mono text-muted-foreground w-20">{c.issueDate}</div>
              <Badge variant="outline" className="text-[9px] py-0 w-20 justify-center">{c.category}</Badge>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold truncate">{c.circularNo} — {c.title}</div>
              </div>
              <Badge variant="secondary" className="text-[9px] py-0">
                {c.impactAnalysis.affectedRules.length} rules · {c.impactAnalysis.keyChanges.length} changes
              </Badge>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}
