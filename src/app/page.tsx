/* 🔒 DESIGN LOCK (4 Nov 2026, owner instruction): this UI is FROZEN — additions only, never restyle/reorder/rewrite existing elements. Landing page included. Read agent-ctx/DESIGN-LOCK.md before touching anything. */
"use client";

import { useState, useEffect, useCallback, useMemo, useRef, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Bot,
  ArrowLeft,
  Search,
  GraduationCap,
  Users,
  MapPin,
  ScanBarcode,
  Send,
  Settings,
  Mail,
  Calculator,
  Menu,
  X,
  Bell,
  Check,
  CheckCheck,
  ChevronRight,
  ExternalLink,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  orderToNotification,
  recentOrdersForBell,
  relativeTimeLabel,
} from "@/lib/officialOrders";
import { useOfficialOrders } from "@/lib/useOfficialOrders";
import { APP_VERSION_LABEL } from "@/lib/appVersion";
import { type UserRole } from "@/data/dakOSData";
import {
  dismissNotification,
  getServerNotificationState,
  loadNotificationState,
  markAllNotificationsRead,
  markNotificationRead,
  resetNotificationState,
  subscribeNotificationState,
} from "@/lib/notificationStore";

import DashboardHome from "@/components/dakos/DashboardHome";
import DakAssistant from "@/components/dakos/DakAssistant";
import CircularIntelligence from "@/components/dakos/CircularIntelligence";
import CalculatorsHub from "@/components/dakos/CalculatorsHub";
import SettingsPage from "@/components/dakos/SettingsPage";
import PostalCalendar from "@/components/dakos/PostalCalendar";
import AcademyWorkspace from "@/components/dakos/AcademyWorkspace";
import BusinessWorkspace, { type Feature as BusinessFeature } from "@/components/dakos/BusinessWorkspace";
import BookingsDesk from "@/components/dakos/business/BookingsDesk";
import PincodeFinderPage from "@/components/dakos/PincodeFinderPage";
import BarcodeFinderPage from "@/components/dakos/BarcodeFinderPage";
import OfficialNotificationsPage from "@/components/dakos/OfficialNotificationsPage";
import DeveloperConsole from "@/components/dakos/DeveloperConsole";
import GlobalSearch from "@/components/dakos/GlobalSearch";
import DakOSLanding from "@/components/dakos/DakOSLanding";
import ThemeToggle from "@/components/dakos/ThemeToggle";

export type SectionId =
  | "dashboard" | "assistant" | "exam" | "learning"
  | "circulars" | "calculators" | "calendar"
  | "settings"
  | "academy" | "bookings" | "business" | "pincode" | "barcode" | "notifications" | "developer"
  | "landing";

export interface NavItem {
  id: SectionId;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
}

/** Deep link into the Academy — a specific chapter or a named view. */
export type AcademyDeepLinkTarget = {
  chapterId?: string;
  view?: "syllabus" | "pyqbank";
};

// V2 Sidebar — Mode-driven architecture
// Dashboard → Academy → Bookings → Business → Find Post Office →
// Barcode Finder → Notifications → Calculators → DAK AI → Settings
// Bookings is a top-level section under its everyday name — posting a
// letter or parcel: rates, send rules, customs and delivery sit one tap
// off the sidebar, not buried inside Business. Find Post Office,
// Barcode Finder and Notifications stay independent features.
// All retained modes are visible to every role.
// Push to GitHub + Developer Console moved under Settings (Admin Login)
const ALL_ROLES: UserRole[] = ["ASPIRANT", "EMPLOYEE", "CUSTOMER", "ADMIN"];
const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ALL_ROLES },
  { id: "academy", label: "Academy", icon: GraduationCap, roles: ALL_ROLES },
  { id: "bookings", label: "Bookings", icon: Send, roles: ALL_ROLES },
  { id: "business", label: "Business", icon: Users, roles: ALL_ROLES },
  { id: "pincode", label: "Find Post Office", icon: MapPin, roles: ALL_ROLES },
  { id: "barcode", label: "Barcode Finder", icon: ScanBarcode, roles: ALL_ROLES },
  { id: "notifications", label: "Notifications", icon: Bell, roles: ALL_ROLES },
  { id: "calculators", label: "Calculators", icon: Calculator, roles: ALL_ROLES },
  { id: "assistant", label: "DAK AI", icon: Bot, roles: ALL_ROLES },
  { id: "settings", label: "Settings", icon: Settings, roles: ALL_ROLES },
];

function loadRole(): UserRole {
  if (typeof window === "undefined") return "ASPIRANT";
  try {
    const saved = localStorage.getItem("dakos-role");
    if (saved && ALL_ROLES.includes(saved as UserRole)) return saved as UserRole;
    return "ASPIRANT";
  } catch {
    return "ASPIRANT";
  }
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("landing");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifFilter, setNotifFilter] = useState<"all" | "new">("all");
  const [role, setRole] = useState<UserRole>("ASPIRANT");
  const [hydrated, setHydrated] = useState(false);
          const [searchOpen, setSearchOpen] = useState(false);
  const [businessInitialFeature, setBusinessInitialFeature] = useState<BusinessFeature | undefined>();
  // The question a home-screen DAK AI chip sends along — asked automatically
  // the moment the assistant opens, then consumed on that mount.
  const [assistantSeed, setAssistantSeed] = useState<string | null>(null);
  const [academyDeepLink, setAcademyDeepLink] = useState<(AcademyDeepLinkTarget & { nonce: number }) | null>(null);
  const deepLinkNonce = useRef(0);
  const { toast } = useToast();
  const notifState = useSyncExternalStore(subscribeNotificationState, loadNotificationState, getServerNotificationState);

  // ── Official Orders & Notices — live from indiapost.gov.in ── the
  // bell is the department's own feed and nothing else: no app-update
  // notices, no upload pings, no generated digests. The freshest
  // orders arrive as unread items with a direct PDF link; read/dismiss
  // state persists by their stable ids and is shared with the
  // independent Notifications page.
  const officialOrders = useOfficialOrders();
  const bellNotifications = useMemo(
    () => recentOrdersForBell(officialOrders.orders).map((o) => orderToNotification(o)),
    [officialOrders.orders]
  );

  useEffect(() => {
    queueMicrotask(() => {
      setRole(loadRole());
      setHydrated(true);
      // Start-screen preference (Settings → Appearance): open straight into
      // the dashboard instead of the landing page when the user chose it.
      try {
        if (localStorage.getItem("dakos-start-screen") === "dashboard") {
          setActiveSection((current) => (current === "landing" ? "dashboard" : current));
        }
      } catch { /* private mode */ }
    });
  }, []);

  // Settings can switch the workspace role while the app is open — apply it live.
  useEffect(() => {
    const onRoleChange = (e: Event) => setRole((e as CustomEvent<UserRole>).detail);
    window.addEventListener("dakos-role-change", onRoleChange);
    return () => window.removeEventListener("dakos-role-change", onRoleChange);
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

  const navigateTo = (section: SectionId, businessFeature?: BusinessFeature, assistantSeedQuestion?: string) => {
    const resolvedSection = section === "exam" || section === "learning" ? "academy" : section;
    // Hidden sections (circulars, calendar, developer) are reachable via
    // notifications, dashboard cards and Settings even though they're not in the sidebar
    const navItem = NAV_ITEMS.find((n) => n.id === resolvedSection);
    if (navItem && !navItem.roles.includes(role)) {
      toast({ title: "Access restricted", description: `${navItem.label} requires a different role.`, variant: "destructive" });
      return;
    }
    // Deep-link a specific Business feature from the home screen.
    // Plain sidebar navigation (no explicit feature) always lands on the Business feature list.
    if (resolvedSection === "business") setBusinessInitialFeature(businessFeature);
    // Plain Academy navigation always lands on the library shelf — only
    // explicit deep links (GlobalSearch) open a chapter or the PYQ bank.
    if (resolvedSection === "academy") setAcademyDeepLink(null);
    // The assistant seed: a question from the home screen's DAK AI chips is
    // asked the moment the chat opens. Plain navigation clears any stale seed.
    if (resolvedSection === "assistant") setAssistantSeed(assistantSeedQuestion ?? null);
    setActiveSection(resolvedSection);
    setMobileNavOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  /** Open a specific Academy chapter / view straight from GlobalSearch results. */
  const openAcademyDeepLink = (target: AcademyDeepLinkTarget) => {
    deepLinkNonce.current += 1;
    setAcademyDeepLink({ ...target, nonce: deepLinkNonce.current });
    setActiveSection("academy");
    setMobileNavOpen(false);
    setSearchOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // ── Notification feed state (read / dismissed, persisted on this device) ──
  const visibleNotifications = useMemo(
    () => bellNotifications.filter((n) => !notifState.dismissed.includes(n.id)),
    [bellNotifications, notifState.dismissed]
  );
  const unreadNotifications = useMemo(
    () => visibleNotifications.filter((n) => !notifState.read.includes(n.id)),
    [visibleNotifications, notifState.read]
  );
  const shownNotifications = notifFilter === "new" ? unreadNotifications : visibleNotifications;

  const visibleNav = useMemo(() => NAV_ITEMS.filter((n) => n.roles.includes(role)), [role]);
  const currentNav = NAV_ITEMS.find((n) => n.id === activeSection);

  // Friendly title for hidden sections (not in sidebar but accessible via dashboard/notifications/settings)
  const HIDDEN_TITLES: Partial<Record<SectionId, string>> = {
    circulars: "Circular Intelligence",
    calendar: "Postal Calendar",
    developer: "Developer Console",
  };
  const currentTitle = currentNav?.label || HIDDEN_TITLES[activeSection] || "DAK 360";

  // ── Full-page sections render without the sidebar/header chrome ──
  const isFullScreen = activeSection === "landing";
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
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* LEFT SIDEBAR — fixed, like Claude */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 overflow-hidden border-r border-[#16337A]/70 bg-[linear-gradient(168deg,#0A1F44_0%,#0D2450_45%,#0B2A5B_100%)] text-slate-200 shadow-xl shadow-[#0A1F44]/40 flex flex-col transition-transform duration-300 ${
        mobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}>
        {/* Landing-matching navy glow + postal red ember */}
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 65% 45% at 80% 0%, rgba(22,51,122,0.65) 0%, transparent 60%), radial-gradient(ellipse 45% 35% at 0% 100%, rgba(200,16,46,0.18) 0%, transparent 65%)" }} />
        {/* Logo */}
        <div className="relative p-4 border-b border-white/10 flex items-center justify-between">
          <button onClick={() => navigateTo("dashboard")} className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg dak-gradient flex items-center justify-center shadow-md shadow-black/40 ring-1 ring-white/20">
              <Mail className="h-4 w-4 text-white" />
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold tracking-tight text-white">
                DAK <span className="text-[#F5C542]">360</span>
              </div>
              <div className="text-[8px] uppercase tracking-widest text-slate-400">
                Postal Knowledge & Learning
              </div>
            </div>
          </button>
          <Button variant="ghost" size="icon" className="lg:hidden h-7 w-7 text-slate-300 hover:bg-white/10 hover:text-white" onClick={() => setMobileNavOpen(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Nav items — Settings pushed to bottom via flex layout */}
        <nav className="relative flex-1 overflow-y-auto dak-scroll p-2 space-y-0.5">
          {visibleNav.filter((item) => item.id !== "settings").map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-[15px] font-medium transition-all text-left relative ${
                  isActive
                    ? "bg-white/10 text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {/* Active left border accent */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-[#F5C542]" />
                )}
                <Icon className={`h-[18px] w-[18px] flex-shrink-0 transition-transform ${isActive ? "scale-110 text-[#F5C542]" : "text-slate-400 group-hover:scale-105 group-hover:text-slate-100"}`} />
                <span className="truncate">{item.label}</span>
                {/* Active arrow indicator */}
                {isActive && (
                  <ChevronRight className="ml-auto h-4 w-4 text-primary flex-shrink-0" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Settings + Developer Access pinned at bottom of sidebar */}
        <div className="relative p-2 border-t border-white/10 space-y-1">
          {/* Developer Access — premium locked gate. Visible to everyone:
              users see the restricted entrance (it feels developer-only),
              but entry requires the admin password + OTP 2FA, which only
              the account owner passes. Wrong password → plain rejection. */}
          <button
            onClick={() => navigateTo("developer")}
            className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-[15px] font-semibold text-left relative overflow-hidden shadow-md transition-all ring-1 ${
              activeSection === "developer"
                ? "bg-[linear-gradient(90deg,#C8102E_0%,#8E1230_100%)] text-white ring-[#F5C542]/50"
                : "bg-black/40 text-slate-200 ring-white/15 hover:text-white hover:ring-[#F5C542]/45"
            }`}
            title="Developer Console — restricted admin access (password + OTP)"
          >
            <Lock className="h-[18px] w-[18px] flex-shrink-0 text-[#F5C542] transition-transform group-hover:scale-105" />
            <span className="truncate">Developer</span>
            <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/50 px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider text-slate-300 group-hover:text-white">
              <Lock className="h-2 w-2" aria-hidden /> Locked
            </span>
          </button>
          {(() => {
            const settingsItem = visibleNav.find((n) => n.id === "settings");
            if (!settingsItem) return null;
            const Icon = settingsItem.icon;
            const isActive = activeSection === "settings";
            return (
              <button
                onClick={() => navigateTo("settings")}
                className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-[15px] font-medium transition-all text-left relative ${
                  isActive
                    ? "bg-white/10 text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-[#F5C542]" />
                )}
                <Icon className={`h-[18px] w-[18px] flex-shrink-0 transition-transform ${isActive ? "scale-110 text-[#F5C542]" : "text-slate-400 group-hover:scale-105 group-hover:text-slate-100"}`} />
                <span className="truncate">{settingsItem.label}</span>
                {isActive && <ChevronRight className="ml-auto h-4 w-4 text-[#F5C542] flex-shrink-0" />}
              </button>
            );
          })()}
          {/* Version watermark below Settings */}
          <div className="flex items-center justify-between gap-2 px-2 mt-1">
            <div className="text-[9px] text-slate-400 uppercase tracking-widest">{APP_VERSION_LABEL}</div>
            <div className="text-[9px] text-slate-400">DAK 360</div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden" onClick={() => setMobileNavOpen(false)} />
      )}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar — same navy world as the sidebar, gold + tricolor inheritance */}
        <header className="relative h-12 border-b border-[#16337A]/70 bg-[linear-gradient(90deg,#0A1F44_0%,#0D2450_55%,#0B2A5B_100%)] flex items-center justify-between px-4 flex-shrink-0 shadow-sm shadow-[#0A1F44]/30">
          {/* Static tricolor hairline — India Post identity, no animation */}
          <div aria-hidden className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg, #FF9933 0%, #FF9933 30%, rgba(255,255,255,0.9) 30%, rgba(255,255,255,0.9) 65%, #138808 65%, #138808 100%)", opacity: 0.8 }} />
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden h-8 w-8 text-slate-200 hover:bg-white/10 hover:text-white" onClick={() => setMobileNavOpen(true)}>
              <Menu className="h-4 w-4" />
            </Button>
            {activeSection === "dashboard" ? (
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-xs">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="flex items-center text-sm font-black tracking-tight">
                  <span className="text-white">DAK</span>
                  <span className="ml-1 text-amber-400">360</span>
                </div>
              </div>
            ) : activeSection === "assistant" ? (
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-xs">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-black tracking-tight text-white leading-tight">DAK AI</span>
                  <span className="text-[10px] text-slate-300 leading-tight">Your Postal Assistant</span>
                </div>
              </div>
            ) : (
              <span className="text-sm font-bold tracking-tight text-white">{currentTitle}</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {/* Light/dark quick switch — sun on light, moon on dark, one tap flips */}
            <ThemeToggle />
            {/* Global Search button — Ctrl+K / Cmd+K shortcut */}
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-xs text-slate-300 hover:bg-white/10 hover:text-white hidden md:inline-flex"
              onClick={() => setSearchOpen(true)}
              title="Search everything — chapters, PYQs, products, FAQs (Ctrl+K)"
              aria-label="Search everything (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5 mr-1" />
              <span className="hidden sm:inline">Search</span>
              <Badge variant="outline" className="ml-1 hidden py-0 text-[8px] border-white/30 bg-white/5 text-slate-200 sm:inline-flex">⌘K</Badge>
            </Button>
            {/* Notifications bell — official India Post orders & notices only.
                Read/dismiss state is persisted, so the badge is an honest unread count. */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="relative h-8 w-8 z-30 text-slate-200 hover:bg-white/10 hover:text-white"
                onClick={() => setNotifOpen((v) => !v)}
                title="Notifications — official India Post orders & notices"
                aria-label={`Notifications — ${unreadNotifications.length} unread`}
              >
                <Bell className="h-4 w-4" />
                {unreadNotifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[9px] font-black leading-none text-white ring-2 ring-card">
                    {unreadNotifications.length > 9 ? "9+" : unreadNotifications.length}
                  </span>
                )}
              </Button>
            </div>
            {/* Close chat (X symbol) for DAK AI assistant */}
            {activeSection === "assistant" && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-slate-200 hover:bg-white/10 hover:text-white ml-0.5"
                onClick={() => navigateTo("dashboard")}
                title="Close chat"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto dak-scroll p-4 lg:p-6 dak-aurora bg-[linear-gradient(180deg,#EDF3FE_0%,#F5F8FF_55%,#FCFDFF_100%)] dark:bg-[linear-gradient(180deg,var(--card)_0%,var(--background)_55%,var(--background)_100%)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {activeSection === "dashboard" && (
                <DashboardHome
                  role={role}
                  onNavigate={navigateTo}
                  onOpenBusinessFeature={(f) => navigateTo("business", f)}
                  onAskAI={(q) => navigateTo("assistant", undefined, q)}
                />
              )}
              {activeSection === "academy" && (
                <AcademyWorkspace
                  key={academyDeepLink ? `academy-deep-${academyDeepLink.nonce}` : "academy"}
                  initialChapterId={academyDeepLink?.chapterId}
                  initialView={academyDeepLink?.view}
                  onBack={() => navigateTo("dashboard")}
                />
              )}
              {activeSection === "bookings" && <BookingsDesk onBack={() => navigateTo("dashboard")} />}
              {activeSection === "business" && <BusinessWorkspace key={businessInitialFeature ?? "home"} role={role} onXpEarn={addXp} onNavigate={navigateTo} initialFeature={businessInitialFeature} />}
              {activeSection === "pincode" && <PincodeFinderPage onBack={() => navigateTo("dashboard")} />}
              {activeSection === "barcode" && <BarcodeFinderPage onBack={() => navigateTo("dashboard")} />}
              {activeSection === "notifications" && <OfficialNotificationsPage onBack={() => navigateTo("dashboard")} />}
              {activeSection === "developer" && <DeveloperConsole onClose={() => navigateTo("dashboard")} />}
              {activeSection === "assistant" && <DakAssistant role={role} onXpEarn={addXp} onClose={() => navigateTo("dashboard")} initialQuestion={assistantSeed ?? undefined} />}
              {activeSection === "circulars" && <CircularIntelligence onXpEarn={addXp} onBack={() => navigateTo("dashboard")} />}
              {activeSection === "calculators" && <CalculatorsHub onNavigate={(s) => navigateTo(s as SectionId)} />}
              {activeSection === "calendar" && <PostalCalendar onBack={() => navigateTo("dashboard")} />}
              {activeSection === "settings" && <SettingsPage onNavigate={navigateTo} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* NOTIFICATION PANEL — rendered at root level (outside header's backdrop-filter
          containing block) so fixed positioning works relative to viewport, not header.
          Full-screen backdrop blocks all interaction until closed. */}
      <AnimatePresence>
        {notifOpen && (
          <>
            {/* Full-screen backdrop — blocks all interaction, closes on click */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 z-[200] bg-black/20 backdrop-blur-[2px]"
              onClick={() => setNotifOpen(false)}
            />
            {/* Notification panel — top-right dropdown, properly positioned relative to viewport */}
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed right-3 left-3 top-14 md:left-auto md:right-4 md:top-14 md:w-96 max-w-[calc(100vw-1.5rem)] bg-card border border-border rounded-xl shadow-2xl z-[201] overflow-hidden"
              style={{
                maxHeight: "calc(100vh - 4rem)",
                display: "flex",
                flexDirection: "column",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header bar */}
              <div className="p-3 border-b border-border flex items-center justify-between gap-2 flex-shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <Bell className="h-4 w-4 text-primary shrink-0" />
                  <span className="font-bold text-sm truncate">Notifications</span>
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {unreadNotifications.length > 0 ? `${unreadNotifications.length} new` : "all read"}
                  </Badge>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    Live
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {unreadNotifications.length > 0 && (
                    <button
                      onClick={() => markAllNotificationsRead(visibleNotifications.map((n) => n.id))}
                      className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-bold text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                      title="Mark every notification as read"
                    >
                      <CheckCheck className="h-3 w-3" /> Mark all read
                    </button>
                  )}
                  <button
                    onClick={() => setNotifOpen(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded hover:bg-muted"
                    aria-label="Close notifications"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Filter chips — what the bell is for, in plain words */}
              <div className="px-3 pt-2.5 pb-1.5 flex items-center justify-between gap-2 flex-shrink-0">
                <div className="flex items-center gap-1.5">
                  {(["all", "new"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setNotifFilter(f)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-black transition ${
                        notifFilter === f
                          ? "bg-foreground text-background"
                          : "border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {f === "all" ? `All · ${visibleNotifications.length}` : `New · ${unreadNotifications.length}`}
                    </button>
                  ))}
                </div>
                <span className="hidden sm:block text-[9px] text-muted-foreground">Fetched live from indiapost.gov.in — official orders &amp; notices only</span>
              </div>

              {/* Scrollable notification list */}
              <div className="overflow-y-auto dak-scroll flex-1">
                {shownNotifications.length === 0 ? (
                  <div className="p-8 text-center text-sm text-muted-foreground">
                    <CheckCheck className="h-8 w-8 mx-auto mb-2 text-emerald-500" />
                    <p className="font-semibold text-foreground">All caught up</p>
                    {visibleNotifications.length === 0 ? (
                      <>
                        <p className="mt-1 text-xs">You dismissed every notification.</p>
                        <button
                          onClick={resetNotificationState}
                          className="mt-3 inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold transition hover:bg-muted"
                        >
                          <Check className="h-3 w-3" /> Restore dismissed alerts
                        </button>
                      </>
                    ) : (
                      <p className="mt-1 text-xs">Nothing new — switch to All to revisit read alerts.</p>
                    )}
                  </div>
                ) : (
                  shownNotifications.map((n) => {
                    const unread = !notifState.read.includes(n.id);
                    return (
                      <div
                        key={n.id}
                        className={`group/item relative p-3 border-b border-border/50 hover:bg-muted/40 cursor-pointer transition-colors ${
                          unread
                            ? n.priority === "critical"
                              ? "bg-red-50/50 dark:bg-red-950/20"
                              : n.priority === "high"
                                ? "bg-orange-50/50 dark:bg-orange-950/20"
                                : ""
                            : "opacity-60"
                        }`}
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          if (n.url) {
                            // Official order — open the PDF on indiapost.gov.in.
                            window.open(n.url, "_blank", "noopener,noreferrer");
                          } else {
                            navigateTo("notifications");
                          }
                        }}
                      >
                        <div className="flex items-start gap-2 pr-6">
                          <div
                            className={`h-2 w-2 rounded-full mt-1.5 flex-shrink-0 ${
                              unread
                                ? n.priority === "critical"
                                  ? "bg-red-500"
                                  : n.priority === "high"
                                    ? "bg-orange-500"
                                    : "bg-blue-500"
                                : "bg-border"
                            }`}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                              <Badge variant="outline" className="text-[8px] py-0 uppercase">{n.category.replace("_", " ")}</Badge>
                              {unread && (
                                <Badge variant="outline" className="text-[8px] py-0 font-black text-primary border-primary/40">NEW</Badge>
                              )}
                              {n.circle && <Badge variant="outline" className="text-[8px] py-0">{n.circle}</Badge>}
                              {n.priority === "critical" && <Badge variant="outline" className="text-[8px] py-0 text-red-600 dark:text-red-400 border-red-500/40">Critical</Badge>}
                              {n.priority === "high" && <Badge variant="outline" className="text-[8px] py-0 text-orange-600 dark:text-orange-400 border-orange-500/40">High</Badge>}
                            </div>
                            <div className="font-semibold text-xs flex items-center gap-1">
                            {n.title}
                            {n.url && <ExternalLink className="h-3 w-3 text-muted-foreground shrink-0" aria-label="Opens the official PDF" />}
                          </div>
                            <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.body}</div>
                            <div className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                              <span>{relativeTimeLabel(n.publishedAt)}</span>
                              {n.source && <span>· {n.source}</span>}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            dismissNotification(n.id);
                          }}
                          className="absolute right-2 top-2 rounded p-1 text-muted-foreground/60 opacity-0 transition hover:bg-muted hover:text-foreground focus-visible:opacity-100 group-hover/item:opacity-100"
                          aria-label={`Dismiss: ${n.title}`}
                          title="Dismiss this notification"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer — view all */}
              <div className="p-2 text-center bg-muted/30 flex-shrink-0 border-t border-border">
                <button
                  onClick={() => {
                    setNotifOpen(false);
                    navigateTo("notifications");
                  }}
                  className="text-[11px] text-primary hover:underline font-medium"
                >
                  Open the full official notifications page →
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* GLOBAL SEARCH OVERLAY — Ctrl+K / Cmd+K. Chapter results deep-link
          straight into the Academy reader; PYQ results open the PYQ bank. */}
      <GlobalSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateTo}
        onOpenAcademyDeepLink={openAcademyDeepLink}
      />
    </div>
  );
}
