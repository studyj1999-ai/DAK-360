"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Bot,
  Search,
  GraduationCap,
  Brain,
  FileStack,
  BarChart3,
  Calculator,
  Network,
  Shield,
  Package,
  Sparkles,
  User,
  Settings,
  ShieldCheck,
  Mail,
  Menu,
  X,
  Flame,
  Target,
  Bell,
  ChevronDown,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  roleProfiles,
  notifications,
  type UserRole,
} from "@/data/dakOSData";

import RoleSwitcher from "@/components/dakos/RoleSwitcher";
import DashboardHome from "@/components/dakos/DashboardHome";
import DakAssistant from "@/components/dakos/DakAssistant";
import KnowledgeEngine from "@/components/dakos/KnowledgeEngine";
import ExamIntelligence from "@/components/dakos/ExamIntelligence";
import LearningEngine from "@/components/dakos/LearningEngine";
import CircularIntelligence from "@/components/dakos/CircularIntelligence";
import AnalyticsEngine from "@/components/dakos/AnalyticsEngine";
import CalculatorsHub from "@/components/dakos/CalculatorsHub";
import KnowledgeGraphExplorer from "@/components/dakos/KnowledgeGraphExplorer";
import AdminControlCenter from "@/components/dakos/AdminControlCenter";
import ProductsServicesHub from "@/components/dakos/ProductsServicesHub";
import FinancialIntelligence from "@/components/dakos/FinancialIntelligence";
import PostalAdvisoryIntelligence from "@/components/dakos/PostalAdvisoryIntelligence";
import SettingsPage from "@/components/dakos/SettingsPage";
import ClaimIntelligence from "@/components/dakos/ClaimIntelligence";

export type SectionId =
  | "dashboard"
  | "assistant"
  | "knowledge"
  | "exam"
  | "learning"
  | "circulars"
  | "analytics"
  | "calculators"
  | "graph"
  | "products"
  | "financial"
  | "advisory"
  | "claims"
  | "settings"
  | "admin";

interface NavItem {
  id: SectionId;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  desc: string;
  roles: UserRole[];
  systemName: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", shortLabel: "Home", icon: LayoutDashboard, desc: "Role-aware command center", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "KNOWLEDGE_MANAGER", "SUPER_ADMIN"], systemName: "OS Shell" },
  { id: "assistant", label: "DAK Assistant", shortLabel: "Assistant", icon: Bot, desc: "Unified AI command interface", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "KNOWLEDGE_MANAGER", "SUPER_ADMIN"], systemName: "System 1" },
  { id: "knowledge", label: "Knowledge Engine", shortLabel: "Knowledge", icon: Search, desc: "Semantic search & rule lookup", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "KNOWLEDGE_MANAGER", "SUPER_ADMIN"], systemName: "System 2" },
  { id: "exam", label: "Exam Intelligence", shortLabel: "Exams", icon: GraduationCap, desc: "PYQ, mock generation, 9 exams", roles: ["ASPIRANT", "TRAINER", "ADMINISTRATOR", "SUPER_ADMIN"], systemName: "System 3" },
  { id: "learning", label: "Learning Engine", shortLabel: "Learning", icon: Brain, desc: "Study planner, AI tutor, flashcards", roles: ["ASPIRANT", "TRAINER", "SUPER_ADMIN"], systemName: "System 4" },
  { id: "circulars", label: "Circular Intelligence", shortLabel: "Circulars", icon: FileStack, desc: "Upload, extract, impact analysis", roles: ["EMPLOYEE", "ADMINISTRATOR", "KNOWLEDGE_MANAGER", "SUPER_ADMIN"], systemName: "System 5" },
  { id: "analytics", label: "Analytics Engine", shortLabel: "Analytics", icon: BarChart3, desc: "Multi-dimensional insights", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "SUPER_ADMIN"], systemName: "System 6" },
  { id: "calculators", label: "Calculators", shortLabel: "Calc", icon: Calculator, desc: "9 postal savings & insurance calculators", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "SUPER_ADMIN"], systemName: "Productivity Hub" },
  { id: "products", label: "Products & Services", shortLabel: "Products", icon: Package, desc: "12 products with overview, eligibility, docs, rates, FAQs", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "KNOWLEDGE_MANAGER", "SUPER_ADMIN"], systemName: "Knowledge Universe" },
  { id: "financial", label: "Financial Intelligence", shortLabel: "Fin. Intel", icon: Sparkles, desc: "Advanced calculators, historical rates, growth charts, comparison", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "SUPER_ADMIN"], systemName: "Projection Engine" },
  { id: "advisory", label: "Advisory Intelligence", shortLabel: "Advisory", icon: User, desc: "Customer profiling, scheme recommendation, explainer mode", roles: ["EMPLOYEE", "TRAINER", "ADMINISTRATOR", "SUPER_ADMIN"], systemName: "Advisory Engine" },
  { id: "claims", label: "Claim Intelligence", shortLabel: "Claims", icon: ShieldCheck, desc: "8 products, eligibility validation, documents, process, forms, timelines", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "SUPER_ADMIN"], systemName: "Claim Engine" },
  { id: "graph", label: "Knowledge Graph", shortLabel: "Graph", icon: Network, desc: "Visual graph explorer with products, claims, manuals, rules, circulars", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "KNOWLEDGE_MANAGER", "SUPER_ADMIN"], systemName: "Knowledge Graph" },
  { id: "settings", label: "Settings", shortLabel: "Settings", icon: Settings, desc: "About, developer, tech stack, credits", roles: ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "KNOWLEDGE_MANAGER", "SUPER_ADMIN"], systemName: "Settings" },
  { id: "admin", label: "Admin Control", shortLabel: "Admin", icon: Shield, desc: "User, content & audit governance", roles: ["ADMINISTRATOR", "SUPER_ADMIN"], systemName: "Admin Center" },
];

interface SavedProgress {
  streak: number;
  xp: number;
  lastVisit?: string;
}

function loadProgress(): SavedProgress {
  if (typeof window === "undefined") return { streak: 1, xp: 50 };
  try {
    const saved = localStorage.getItem("dakos-progress");
    if (saved) return JSON.parse(saved) as SavedProgress;
    const init: SavedProgress = { streak: 1, xp: 50, lastVisit: new Date().toDateString() };
    localStorage.setItem("dakos-progress", JSON.stringify(init));
    return init;
  } catch {
    return { streak: 1, xp: 50 };
  }
}

function loadRole(): UserRole {
  if (typeof window === "undefined") return "ASPIRANT";
  try {
    const saved = localStorage.getItem("dakos-role");
    if (saved) return saved as UserRole;
    return "ASPIRANT";
  } catch {
    return "ASPIRANT";
  }
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  // Initialize with fixed defaults — MUST match between server and client
  // to prevent hydration mismatch. Load actual values from localStorage
  // in useEffect after hydration completes.
  const [streak, setStreak] = useState(1);
  const [xp, setXp] = useState(50);
  const [role, setRole] = useState<UserRole>("ASPIRANT");
  const [hydrated, setHydrated] = useState(false);
  const { toast } = useToast();

  // Load persisted state AFTER hydration to prevent SSR mismatch
  useEffect(() => {
    // Defer to microtask so setState doesn't fire synchronously in effect
    queueMicrotask(() => {
      const saved = loadProgress();
      setStreak(saved.streak);
      setXp(saved.xp);
      const savedRole = loadRole();
      setRole(savedRole);
      setHydrated(true);
    });
  }, []);

  const changeRole = useCallback(
    (newRole: UserRole) => {
      setRole(newRole);
      try {
        localStorage.setItem("dakos-role", newRole);
      } catch {}
      const profile = roleProfiles.find((r) => r.id === newRole);
      toast({
        title: `Role: ${profile?.label}`,
        description: profile?.tagline,
      });
      setRoleSwitcherOpen(false);
      // If current section is not accessible, go to dashboard
      const navItem = NAV_ITEMS.find((n) => n.id === activeSection);
      if (navItem && !navItem.roles.includes(newRole)) {
        setActiveSection("dashboard");
      }
    },
    [activeSection, toast]
  );

  const addXp = useCallback(
    (amount: number, reason?: string) => {
      // Update XP state (pure updater — no side effects inside)
      setXp((prev) => {
        const next = prev + amount;
        try {
          const saved = localStorage.getItem("dakos-progress");
          const data = saved ? JSON.parse(saved) : {};
          localStorage.setItem(
            "dakos-progress",
            JSON.stringify({ ...data, xp: next, streak: data.streak || 1 })
          );
        } catch {}
        return next;
      });
      // Defer toast to a microtask so it never fires during render.
      // This prevents "Cannot update a component (Toaster) while rendering
      // a different component (Home)" errors when addXp is called from
      // a child component's render body or effect.
      if (reason) {
        queueMicrotask(() => {
          toast({ title: `+${amount} XP earned`, description: reason });
        });
      }
    },
    [toast]
  );

  const navigateTo = (section: SectionId) => {
    const navItem = NAV_ITEMS.find((n) => n.id === section);
    if (navItem && !navItem.roles.includes(role)) {
      toast({
        title: "Access restricted",
        description: `${navItem.label} requires a different role.`,
        variant: "destructive",
      });
      return;
    }
    setActiveSection(section);
    setMobileNavOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const level = Math.floor(xp / 200) + 1;
  const xpInLevel = xp % 200;
  const xpToNext = 200 - xpInLevel;

  const visibleNav = useMemo(() => NAV_ITEMS.filter((n) => n.roles.includes(role)), [role]);
  const currentProfile = roleProfiles.find((r) => r.id === role)!;
  const currentNav = NAV_ITEMS.find((n) => n.id === activeSection);

  const unreadNotifs = notifications.length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-3 lg:px-6 gap-2">
          {/* Logo */}
          <button
            onClick={() => navigateTo("dashboard")}
            className="flex items-center gap-2.5 group flex-shrink-0"
          >
            <div className="relative h-9 w-9 rounded-lg dak-gradient flex items-center justify-center shadow-md shadow-primary/30">
              <Mail className="h-4 w-4 text-white" />
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-yellow-400 ring-2 ring-card" />
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-sm font-extrabold leading-tight tracking-tight">
                DAK <span className="text-primary">OS</span>
              </div>
              <div className="text-[9px] uppercase tracking-widest text-muted-foreground">
                Postal Intelligence OS
              </div>
            </div>
          </button>

          {/* Center: Section indicator (desktop) */}
          <div className="hidden md:flex items-center gap-2 text-xs">
            <Badge variant="outline" className="font-mono text-[10px] py-0">
              {currentNav?.systemName}
            </Badge>
            <span className="text-muted-foreground">/</span>
            <span className="font-semibold">{currentNav?.label}</span>
          </div>

          {/* Right: Stats, Notifications, Role, Mobile toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* XP/Streak */}
            <div className="hidden sm:flex items-center gap-1.5">
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900">
                <Flame className="h-3 w-3 text-orange-600" />
                <span className="text-[10px] font-bold text-orange-700 dark:text-orange-300">{streak}</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900">
                <Target className="h-3 w-3 text-red-600" />
                <span className="text-[10px] font-bold text-red-700 dark:text-red-300">L{level} · {xp}</span>
              </div>
            </div>

            {/* Notifications */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="relative h-9 w-9"
                onClick={() => setNotifOpen((v) => !v)}
              >
                <Bell className="h-4 w-4" />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-card" />
                )}
              </Button>
              <AnimatePresence>
                {notifOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setNotifOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 top-full mt-2 w-80 max-w-[calc(100vw-1rem)] bg-card border border-border rounded-xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-3 border-b border-border flex items-center justify-between">
                        <span className="font-bold text-sm">Notifications</span>
                        <Badge variant="secondary" className="text-xs">{unreadNotifs} new</Badge>
                      </div>
                      <div className="max-h-96 overflow-y-auto dak-scroll">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-3 border-b border-border/50 hover:bg-muted/40 ${
                              n.priority === "critical" ? "bg-red-50/50 dark:bg-red-950/20" :
                              n.priority === "high" ? "bg-orange-50/50 dark:bg-orange-950/20" : ""
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <div className={`h-2 w-2 rounded-full mt-1.5 flex-shrink-0 ${
                                n.priority === "critical" ? "bg-red-500" :
                                n.priority === "high" ? "bg-orange-500" :
                                n.priority === "normal" ? "bg-blue-500" : "bg-slate-400"
                              }`} />
                              <div className="flex-1 min-w-0">
                                <div className="font-semibold text-xs">{n.title}</div>
                                <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.body}</div>
                                <div className="text-[10px] text-muted-foreground mt-1">{n.publishedAt}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Role Switcher */}
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRoleSwitcherOpen((v) => !v)}
                className="h-9 gap-1.5 px-2"
              >
                <span className="text-base leading-none">{currentProfile.icon}</span>
                <span className="hidden sm:inline text-xs font-semibold">{currentProfile.label}</span>
                <ChevronDown className="h-3 w-3" />
              </Button>
              <RoleSwitcher
                open={roleSwitcherOpen}
                currentRole={role}
                onSelect={changeRole}
                onClose={() => setRoleSwitcherOpen(false)}
              />
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileNavOpen((v) => !v)}
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Desktop horizontal nav */}
        <nav className="hidden lg:flex border-t border-border bg-muted/20">
          <div className="mx-auto flex max-w-[1600px] items-center gap-0.5 px-4 lg:px-6 overflow-x-auto dak-scroll">
            {visibleNav.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`relative flex items-center gap-2 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Mobile Nav Sheet */}
      <AnimatePresence>
        {mobileNavOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed right-0 top-0 z-50 h-full w-72 bg-card border-l border-border overflow-y-auto dak-scroll"
            >
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="font-bold text-sm">DAK OS Navigation</div>
                <Button variant="ghost" size="icon" onClick={() => setMobileNavOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-2">
                {visibleNav.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors ${
                        isActive ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{item.label}</span>
                          <Badge variant="outline" className="text-[9px] py-0 px-1">{item.systemName}</Badge>
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="p-4 border-t border-border">
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-lg bg-orange-50 dark:bg-orange-950/30 p-3">
                    <div className="text-xl font-bold text-orange-600">{streak}</div>
                    <div className="text-[9px] uppercase text-muted-foreground">Day Streak</div>
                  </div>
                  <div className="rounded-lg bg-red-50 dark:bg-red-950/30 p-3">
                    <div className="text-xl font-bold text-red-600">{xp}</div>
                    <div className="text-[9px] uppercase text-muted-foreground">Total XP</div>
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-[1600px] px-3 lg:px-6 py-4 lg:py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection + role}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {activeSection === "dashboard" && (
              <DashboardHome
                role={role}
                onNavigate={navigateTo}
                xp={xp}
                level={level}
                xpToNext={xpToNext}
                streak={streak}
              />
            )}
            {activeSection === "assistant" && <DakAssistant role={role} onXpEarn={addXp} />}
            {activeSection === "knowledge" && <KnowledgeEngine onXpEarn={addXp} />}
            {activeSection === "exam" && <ExamIntelligence onXpEarn={addXp} />}
            {activeSection === "learning" && <LearningEngine onXpEarn={addXp} />}
            {activeSection === "circulars" && <CircularIntelligence onXpEarn={addXp} />}
            {activeSection === "analytics" && <AnalyticsEngine role={role} />}
            {activeSection === "calculators" && <CalculatorsHub />}
            {activeSection === "products" && (
              <ProductsServicesHub
                onNavigateCalculators={() => setActiveSection("financial")}
                onNavigateAdvisory={() => setActiveSection("advisory")}
              />
            )}
            {activeSection === "financial" && <FinancialIntelligence />}
            {activeSection === "advisory" && <PostalAdvisoryIntelligence />}
            {activeSection === "claims" && <ClaimIntelligence />}
            {activeSection === "graph" && <KnowledgeGraphExplorer />}
            {activeSection === "settings" && <SettingsPage />}
            {activeSection === "admin" && <AdminControlCenter />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-muted/20">
        <div className="mx-auto max-w-[1600px] px-4 lg:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded dak-gradient flex items-center justify-center">
              <Mail className="h-3 w-3 text-white" />
            </div>
            <span className="font-bold">DAK OS</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">Postal Intelligence & Learning Operating System</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <span className="flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> v1.0 MVP
            </span>
            <span>·</span>
            <span>Independent project · v1.0 MVP</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Check className="h-3 w-3 text-green-600" /> All systems operational
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
