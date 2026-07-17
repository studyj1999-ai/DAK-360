"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Bot,
  Search,
  GraduationCap,
  Briefcase,
  Users,
  Globe,
  Settings,
  Mail,
  Menu,
  X,
  Bell,
  Check,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  notifications,
  sortedNotifications,
  type UserRole,
} from "@/data/dakOSData";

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
import GitHubPushPage from "@/components/dakos/GitHubPushPage";
import PostalCalendar from "@/components/dakos/PostalCalendar";
import AcademyWorkspace from "@/components/dakos/AcademyWorkspace";
import OfficeWorkspace from "@/components/dakos/OfficeWorkspace";
import BusinessWorkspace from "@/components/dakos/BusinessWorkspace";
import CitizenWorkspace from "@/components/dakos/CitizenWorkspace";
import DeveloperConsole from "@/components/dakos/DeveloperConsole";
import GlobalSearch from "@/components/dakos/GlobalSearch";
import CalculusLab from "@/components/dakos/CalculusLab";
import BoutiqueLanding from "@/components/dakos/BoutiqueLanding";
import DakOSLanding from "@/components/dakos/DakOSLanding";

export type SectionId =
  | "dashboard" | "assistant" | "knowledge" | "exam" | "learning"
  | "circulars" | "analytics" | "graph" | "calculators"
  | "products" | "financial" | "advisory" | "claims"
  | "calendar"
  | "settings" | "github" | "admin"
  | "academy" | "office" | "business" | "citizen" | "developer"
  | "calculus" | "boutique" | "landing";

interface NavItem {
  id: SectionId;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
}

// V2 Sidebar — Mode-driven architecture
// Dashboard → Academy → Office → Business → Citizen → DAK AI → Settings
// ALL 5 modes visible to ALL roles (per V2 spec — modes are universal)
// Push to GitHub + Developer Console moved under Settings (Admin Login)
const ALL_ROLES: UserRole[] = ["ASPIRANT", "EMPLOYEE", "TRAINER", "ADMINISTRATOR", "KNOWLEDGE_MANAGER", "SUPER_ADMIN"];
const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ALL_ROLES },
  { id: "academy", label: "Academy", icon: GraduationCap, roles: ALL_ROLES },
  { id: "office", label: "Office", icon: Briefcase, roles: ALL_ROLES },
  { id: "business", label: "Business", icon: Users, roles: ALL_ROLES },
  { id: "citizen", label: "Citizen", icon: Globe, roles: ALL_ROLES },
  { id: "assistant", label: "DAK AI", icon: Bot, roles: ALL_ROLES },
  { id: "settings", label: "Settings", icon: Settings, roles: ALL_ROLES },
];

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
  const [activeSection, setActiveSection] = useState<SectionId>("landing");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [role, setRole] = useState<UserRole>("ASPIRANT");
  const [hydrated, setHydrated] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    queueMicrotask(() => {
      setRole(loadRole());
      setHydrated(true);
    });
  }, []);

  // Global search keyboard shortcut (Ctrl+K / Cmd+K)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);


  const addXp = useCallback(
    (_amount: number, _reason?: string) => {
      // XP reward popup removed — no-op
    },
    []
  );

  const navigateTo = (section: SectionId) => {
    // Allow hidden sections (knowledge, learning, graph, calculators, financial, claims, calendar, analytics, github, admin)
    // to be navigated via dashboard quick links even though they're not in the sidebar
    const navItem = NAV_ITEMS.find((n) => n.id === section);
    if (navItem && !navItem.roles.includes(role)) {
      toast({ title: "Access restricted", description: `${navItem.label} requires a different role.`, variant: "destructive" });
      return;
    }
    setActiveSection(section);
    setMobileNavOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const visibleNav = useMemo(() => NAV_ITEMS.filter((n) => n.roles.includes(role)), [role]);
  const currentNav = NAV_ITEMS.find((n) => n.id === activeSection);

  // Friendly title for hidden sections (not in sidebar but accessible via dashboard)
  const HIDDEN_TITLES: Partial<Record<SectionId, string>> = {
    knowledge: "Knowledge Engine",
    learning: "Learning Engine",
    exam: "Exam Intelligence",
    graph: "Knowledge Graph",
    calculators: "Calculators",
    financial: "Financial Intelligence",
    claims: "Claim Intelligence",
    calendar: "Postal Calendar",
    analytics: "Analytics",
    github: "Push to GitHub",
    admin: "Admin Control",
    advisory: "Advisory Intelligence",
    products: "Products & Services",
    circulars: "Circular Intelligence",
    developer: "Developer Console",
    calculus: "Calculus Lab",
    boutique: "Boutique India Post",
  };
  const currentTitle = currentNav?.label || HIDDEN_TITLES[activeSection] || "DAK OS";

  // ── Full-page sections render without the sidebar/header chrome ──
  const isFullScreen = activeSection === "calculus" || activeSection === "boutique" || activeSection === "landing";
  if (isFullScreen) {
    return (
      <div className="h-screen overflow-y-auto dak-scroll">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeSection === "landing" && <DakOSLanding onNavigate={(s) => navigateTo(s as SectionId)} />}
            {activeSection === "calculus" && <CalculusLab onNavigate={(s) => navigateTo(s as SectionId)} />}
            {activeSection === "boutique" && <BoutiqueLanding onNavigate={(s) => navigateTo(s as SectionId)} />}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div
      className="flex h-screen overflow-hidden relative"
      style={{
        background:
          "radial-gradient(ellipse at 15% 20%, rgba(180, 90, 45, 0.4) 0%, transparent 50%), radial-gradient(ellipse at 85% 80%, rgba(200, 100, 50, 0.35) 0%, transparent 50%), linear-gradient(135deg, #4a2e22 0%, #5a3a2a 50%, #422a20 100%)",
      }}
    >
      {/* Ambient aurora sweep — slow rotating conic gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, rgba(220, 38, 38, 0.12), rgba(234, 88, 12, 0.12), rgba(245, 158, 11, 0.12), rgba(220, 38, 38, 0.12))",
          filter: "blur(80px)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating particles — sparse, brand-colored */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => {
          const hues = ["#dc2626", "#ea580c", "#f59e0b", "#fbbf24"];
          const hue = hues[i % 4];
          const left = (i * 8.3 + 5) % 100;
          const top = (i * 13.7 + 10) % 100;
          const size = 1 + (i % 3);
          return (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                background: hue,
                boxShadow: `0 0 ${size * 5}px ${hue}`,
              }}
              animate={{
                y: [0, -80, 0],
                opacity: [0, 0.7, 0],
                scale: [0.5, 1.3, 0.5],
              }}
              transition={{
                duration: 10 + (i % 5) * 2,
                repeat: Infinity,
                delay: i * 0.7,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      {/* LEFT SIDEBAR — dark glass with gradient accents */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col transition-transform duration-300 ${
        mobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
      style={{
        background: "rgba(90, 58, 42, 0.7)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderRight: "1px solid rgba(234, 88, 12, 0.22)",
        boxShadow: "inset -1px 0 0 rgba(234, 88, 12, 0.08), 4px 0 24px -8px rgba(0, 0, 0, 0.3)",
      }}
      >
        {/* Logo — with glowing gradient emblem */}
        <div className="p-4 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(234, 88, 12, 0.18)" }}>
          <button onClick={() => navigateTo("dashboard")} className="flex items-center gap-2.5 group">
            <motion.div
              className="h-9 w-9 rounded-lg dak-gradient flex items-center justify-center"
              style={{ boxShadow: "0 0 20px -2px rgba(234, 88, 12, 0.6), 0 0 40px -8px rgba(220, 38, 38, 0.3)" }}
              animate={{ boxShadow: [
                "0 0 20px -2px rgba(234, 88, 12, 0.6), 0 0 40px -8px rgba(220, 38, 38, 0.3)",
                "0 0 28px -2px rgba(234, 88, 12, 0.8), 0 0 56px -8px rgba(220, 38, 38, 0.5)",
                "0 0 20px -2px rgba(234, 88, 12, 0.6), 0 0 40px -8px rgba(220, 38, 38, 0.3)",
              ] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Mail className="h-4 w-4 text-white" />
            </motion.div>
            <div className="text-left">
              <div className="text-sm font-extrabold tracking-tight text-white">
                DAK <span className="dak-text-gradient-animated">OS</span>
              </div>
              <div className="text-[8px] uppercase tracking-widest text-amber-200/55">
                Postal Intelligence OS
              </div>
            </div>
          </button>
          <Button variant="ghost" size="icon" className="lg:hidden h-7 w-7 text-white/75 hover:text-white hover:bg-white/15" onClick={() => setMobileNavOpen(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto dak-scroll p-2 space-y-1">
          {visibleNav.filter((item) => item.id !== "settings").map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                onClick={() => navigateTo(item.id)}
                className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-[15px] font-medium transition-all text-left relative overflow-hidden ${
                  isActive
                    ? "text-white"
                    : "text-amber-100/70 hover:text-white"
                }`}
                style={isActive ? {
                  background: "linear-gradient(90deg, rgba(234, 88, 12, 0.32) 0%, rgba(220, 38, 38, 0.18) 50%, transparent 100%)",
                  boxShadow: "inset 0 0 0 1px rgba(234, 88, 12, 0.38)",
                } : {}}
              >
                {/* Active left border accent — glowing */}
                {isActive && (
                  <motion.span
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full"
                    style={{ background: "linear-gradient(180deg, #f59e0b, #ea580c, #dc2626)", boxShadow: "0 0 8px rgba(234, 88, 12, 0.8)" }}
                    layoutId="active-nav"
                  />
                )}
                {/* Hover gradient wash */}
                {!isActive && (
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "linear-gradient(90deg, rgba(234, 88, 12, 0.14) 0%, transparent 100%)" }}
                  />
                )}
                <Icon className={`h-[18px] w-[18px] flex-shrink-0 transition-transform relative z-10 ${isActive ? "scale-110" : "group-hover:scale-105"}`}
                  style={isActive ? { color: "#fbbf24" } : {}} />
                <span className="truncate relative z-10">{item.label}</span>
                {isActive && (
                  <ChevronRight className="ml-auto h-4 w-4 flex-shrink-0 relative z-10" style={{ color: "#fbbf24" }} />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Settings pinned at bottom */}
        <div className="p-2" style={{ borderTop: "1px solid rgba(234, 88, 12, 0.18)" }}>
          {(() => {
            const settingsItem = visibleNav.find((n) => n.id === "settings");
            if (!settingsItem) return null;
            const Icon = settingsItem.icon;
            const isActive = activeSection === "settings";
            return (
              <button
                onClick={() => navigateTo("settings")}
                className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-[15px] font-medium transition-all text-left relative overflow-hidden ${
                  isActive ? "text-white" : "text-amber-100/70 hover:text-white"
                }`}
                style={isActive ? {
                  background: "linear-gradient(90deg, rgba(234, 88, 12, 0.32) 0%, rgba(220, 38, 38, 0.18) 50%, transparent 100%)",
                  boxShadow: "inset 0 0 0 1px rgba(234, 88, 12, 0.38)",
                } : {}}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full"
                    style={{ background: "linear-gradient(180deg, #f59e0b, #ea580c, #dc2626)", boxShadow: "0 0 8px rgba(234, 88, 12, 0.8)" }} />
                )}
                <Icon className={`h-[18px] w-[18px] flex-shrink-0 transition-transform ${isActive ? "scale-110" : "group-hover:scale-105"}`}
                  style={isActive ? { color: "#fbbf24" } : {}} />
                <span className="truncate">{settingsItem.label}</span>
                {isActive && <ChevronRight className="ml-auto h-4 w-4 flex-shrink-0" style={{ color: "#fbbf24" }} />}
              </button>
            );
          })()}
          <div className="flex items-center justify-between gap-2 px-2 mt-1">
            <div className="text-[9px] text-amber-100/45 uppercase tracking-widest">v1.0.0</div>
            <div className="text-[9px] text-amber-100/45">DAK OS</div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setMobileNavOpen(false)} />
      )}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Top bar — glassmorphism with gradient accent */}
        <header
          className="h-12 flex items-center justify-between px-4 flex-shrink-0 relative"
          style={{
            background: "rgba(90, 58, 42, 0.65)",
            backdropFilter: "blur(16px) saturate(180%)",
            WebkitBackdropFilter: "blur(16px) saturate(180%)",
            borderBottom: "1px solid rgba(234, 88, 12, 0.22)",
          }}
        >
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="lg:hidden h-8 w-8 text-white/80 hover:text-white hover:bg-white/15" onClick={() => setMobileNavOpen(true)}>
              <Menu className="h-4 w-4" />
            </Button>
            <span className="text-sm font-semibold text-white">{currentTitle}</span>
            <span className="hidden sm:inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 ml-1"
              style={{ boxShadow: "0 0 6px rgba(52, 211, 153, 0.8)" }} title="System online" />
          </div>

          <div className="flex items-center gap-1.5">
            {/* Global Search button */}
            <Button variant="ghost" size="sm" className="h-8 text-xs text-white/80 hover:text-white hover:bg-white/15"
              onClick={() => setSearchOpen(true)}>
              <Search className="h-3.5 w-3.5 mr-1" />
              <span className="hidden sm:inline">Search</span>
              <Badge className="ml-1 text-[8px] py-0 bg-white/15 text-white/80 border-white/25">⌘K</Badge>
            </Button>
            {/* Notifications */}
            <div className="relative">
              <Button variant="ghost" size="icon" className="relative h-8 w-8 z-30 text-white/80 hover:text-white hover:bg-white/15" onClick={() => setNotifOpen((v) => !v)}>
                <Bell className="h-4 w-4" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-amber-900/40"
                    style={{ boxShadow: "0 0 6px rgba(239, 68, 68, 0.8)" }} />
                )}
              </Button>
              <AnimatePresence>
                {notifOpen && (
                  <>
                    <div className="fixed inset-0 z-[200]" onClick={() => setNotifOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="fixed right-2 left-2 top-14 md:left-auto md:right-4 md:w-96 max-w-[calc(100vw-1rem)] rounded-xl z-[201] overflow-hidden"
                      style={{
                        background: "rgba(90, 58, 42, 0.93)",
                        backdropFilter: "blur(20px) saturate(180%)",
                        WebkitBackdropFilter: "blur(20px) saturate(180%)",
                        border: "1px solid rgba(234, 88, 12, 0.35)",
                        boxShadow: "0 8px 32px -4px rgba(0, 0, 0, 0.4), 0 0 40px -8px rgba(234, 88, 12, 0.3)",
                      }}
                    >
                      <div className="p-3 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(234, 88, 12, 0.22)" }}>
                        <span className="font-bold text-sm text-white">Notifications</span>
                        <Badge className="text-xs bg-white/15 text-white/80 border-white/25">{sortedNotifications.length} total</Badge>
                      </div>
                      <div className="max-h-[70vh] overflow-y-auto dak-scroll">
                        {(() => {
                          const recent = sortedNotifications.slice(0, 8);
                          return recent.map((n) => (
                            <div key={n.id} className="p-3 hover:bg-white/10 transition-colors"
                              style={{ borderBottom: "1px solid rgba(234, 88, 12, 0.14)" }}>
                              <div className="flex items-start gap-2">
                                <div className={`h-2 w-2 rounded-full mt-1.5 flex-shrink-0 ${n.priority === "critical" ? "bg-red-500" : n.priority === "high" ? "bg-orange-500" : "bg-blue-500"}`}
                                  style={{ boxShadow: `0 0 6px ${n.priority === "critical" ? "rgba(239,68,68,0.8)" : n.priority === "high" ? "rgba(249,115,22,0.8)" : "rgba(59,130,246,0.8)"}` }} />
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5 mb-0.5">
                                    <Badge className="text-[8px] py-0 uppercase bg-white/15 text-white/75 border-white/25">{n.category.replace("_", " ")}</Badge>
                                    {n.circle && <Badge className="text-[8px] py-0 bg-white/15 text-white/75 border-white/25">{n.circle}</Badge>}
                                  </div>
                                  <div className="font-semibold text-xs text-white">{n.title}</div>
                                  <div className="text-xs text-amber-100/75 mt-0.5 line-clamp-2">{n.body}</div>
                                  <div className="text-[10px] text-amber-100/55 mt-1 flex items-center gap-1">
                                    <span>{new Date(n.publishedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
                                    {n.source && <span>· {n.source}</span>}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ));
                        })()}
                        <div className="p-2 text-center bg-white/10">
                          <button
                            onClick={() => {
                              setNotifOpen(false);
                              navigateTo("circulars");
                            }}
                            className="text-[11px] hover:underline font-medium"
                            style={{ color: "#fbbf24" }}
                          >
                            View all notifications by category →
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Content — dark cinematic with aurora */}
        <main className="flex-1 overflow-y-auto dak-scroll p-4 lg:p-6 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection + role}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              {activeSection === "dashboard" && (
                <DashboardHome
                  role={role}
                  onNavigate={navigateTo}
                  xp={0}
                  level={1}
                  xpToNext={200}
                  streak={1}
                />
              )}
              {activeSection === "academy" && <AcademyWorkspace role={role} onXpEarn={addXp} />}
              {activeSection === "office" && <OfficeWorkspace role={role} onXpEarn={addXp} onNavigate={navigateTo} />}
              {activeSection === "business" && <BusinessWorkspace role={role} onXpEarn={addXp} />}
              {activeSection === "citizen" && <CitizenWorkspace onNavigate={navigateTo} />}
              {activeSection === "developer" && <DeveloperConsole />}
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
              {activeSection === "settings" && <SettingsPage onNavigate={navigateTo} />}
              {activeSection === "github" && <GitHubPushPage />}
              {activeSection === "admin" && <AdminControlCenter />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* GLOBAL SEARCH OVERLAY — Ctrl+K / Cmd+K */}
      <GlobalSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateTo}
      />
    </div>
  );
}
