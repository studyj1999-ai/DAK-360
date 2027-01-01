"use client";

import { Component, useEffect, useState, type ErrorInfo, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  Calculator,
  Calendar,
  ChevronRight,
  GraduationCap,
  MapPin,
  ScanBarcode,
  Send,
  Sparkles,
} from "lucide-react";
import { getStoredName } from "@/lib/nameGuard";
import { type UserRole } from "@/data/dakOSData";
import { useOfficialOrders } from "@/lib/useOfficialOrders";
import { recentOrdersForBell, orderNotificationId } from "@/lib/officialOrders";
import {
  loadNotificationState,
  subscribeNotificationState,
} from "@/lib/notificationStore";
import IndiaPostOfficialLogo from "./IndiaPostOfficialLogo";

export type BusinessFeatureId = "advisory" | "savings" | "insurance" | "ippb";
export type SectionId =
  | "dashboard"
  | "academy"
  | "circulars"
  | "bookings"
  | "business"
  | "pincode"
  | "barcode"
  | "notifications"
  | "calculators"
  | "assistant"
  | "settings"
  | "calendar"
  | "developer";

type Props = {
  role: UserRole;
  onNavigate: (section: SectionId) => void;
  onOpenBusinessFeature?: (feature: BusinessFeatureId) => void;
  onAskAI?: (question: string) => void;
  unreadCount?: number;
};

class DashboardErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Dashboard error:", error, info);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="rounded-2xl border border-red-500/30 bg-red-50/50 p-6 text-center dark:bg-red-950/20">
        <h2 className="text-sm font-bold text-red-600">
          Something went wrong loading dashboard
        </h2>
        <button
          onClick={() => this.setState({ error: null })}
          className="mt-3 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground"
        >
          Try again
        </button>
      </div>
    );
  }
}

export default function DashboardHome({
  onNavigate,
  unreadCount: propUnreadCount,
}: Props) {
  const [name, setName] = useState<string | null>(null);
  const [formattedDate, setFormattedDate] = useState("");
  const [greeting, setGreeting] = useState("Good afternoon");

  // Read unread notifications count for the Notifications card badge
  const official = useOfficialOrders();
  const [unreadCount, setUnreadCount] = useState<number>(() => propUnreadCount ?? 0);

  useEffect(() => {
    setName(getStoredName());
    const now = new Date();
    try {
      const dStr = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
      setFormattedDate(dStr);
    } catch {
      setFormattedDate(now.toDateString());
    }

    const hour = now.getHours();
    if (hour >= 5 && hour < 12) setGreeting("Good morning");
    else if (hour >= 12 && hour < 17) setGreeting("Good afternoon");
    else if (hour >= 17 && hour < 22) setGreeting("Good evening");
    else setGreeting("Good night");
  }, []);

  useEffect(() => {
    if (propUnreadCount !== undefined) {
      setUnreadCount(propUnreadCount);
      return;
    }
    const updateCount = () => {
      try {
        const state = loadNotificationState();
        const readSet = new Set(state.read);
        const dismissedSet = new Set(state.dismissed);
        // Same items and ids as the top-bar bell, so both badges agree and
        // reading an item in Notifications clears it here too.
        const count = recentOrdersForBell(official.orders)
          .map((o) => orderNotificationId(o))
          .filter((id) => !readSet.has(id) && !dismissedSet.has(id)).length;
        setUnreadCount(count);
      } catch {
        setUnreadCount(0);
      }
    };
    updateCount();
    return subscribeNotificationState(updateCount);
  }, [official.orders, propUnreadCount]);

  const userName = name ? name.split(" ")[0] : "";

  return (
    <DashboardErrorBoundary>
      <main className="w-full min-w-0 max-w-full pb-8">
        <div className="mx-auto w-full max-w-md space-y-3.5 sm:space-y-4">
          {/* ── 1. Hero Greeting Card ── */}
          <div className="relative overflow-hidden rounded-2xl border border-blue-900/40 bg-gradient-to-br from-[#0a1e3f] via-[#0d2956] to-[#0a1c38] p-4 text-white shadow-md sm:p-5">
            {/* Subtle background postal skyline watermark */}
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-0 h-24 w-44 opacity-10 bg-repeat-x"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40'%3E%3Cpath fill='%23ffffff' d='M0 40 L5 30 L10 40 L15 25 L20 40 L25 35 L30 40 L35 20 L40 40 L45 32 L50 40 L55 28 L60 40 L65 34 L70 40 L75 22 L80 40 L85 30 L90 40 L95 26 L100 40 Z'/%3E%3C/svg%3E")`,
                backgroundSize: "80px 32px",
              }}
            />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                {/* Date line with calendar icon */}
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-blue-200/90 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-blue-300 shrink-0" />
                  <span className="truncate">{formattedDate}</span>
                </div>

                {/* Main greeting — fully visible name with smooth wrap, avoiding ellipsis truncation */}
                <h1 className="mt-1 text-base sm:text-lg md:text-xl font-black tracking-tight text-white leading-tight break-words">
                  {userName ? `${greeting}, ${userName}` : greeting}
                </h1>

                {/* Subtitle */}
                <p className="mt-0.5 text-xs text-blue-200/80">
                  Your India Post workspace
                </p>
              </div>

              {/* Official India Post Vertical Lockup: Hindi word above logo, English below logo at the corner */}
              <div className="flex flex-col items-center shrink-0 pt-0.5 pl-2">
                <span className="text-[10px] sm:text-[11px] font-bold text-white tracking-tight leading-none text-center drop-shadow-xs select-none">
                  भारतीय डाक
                </span>
                <div className="my-1 drop-shadow-sm">
                  <IndiaPostOfficialLogo className="h-5.5 w-13 sm:h-6.5 sm:w-15 shrink-0" />
                </div>
                <span className="text-[8.5px] sm:text-[9.5px] font-black tracking-wider text-white uppercase leading-none text-center drop-shadow-xs select-none">
                  INDIA POST
                </span>
              </div>
            </div>
          </div>

          {/* ── 2. DAK AI Banner Card ── */}
          <motion.button
            type="button"
            onClick={() => onNavigate("assistant")}
            whileTap={{ scale: 0.985 }}
            className="group w-full flex items-center justify-between rounded-2xl border border-violet-200/90 bg-gradient-to-r from-violet-100/95 via-purple-100/80 to-indigo-100/95 p-3 sm:p-3.5 text-left shadow-2xs hover:shadow-xs transition-all dark:border-violet-800/60 dark:from-violet-950/40 dark:via-purple-950/30 dark:to-indigo-950/40"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-xs shrink-0">
                <Bot className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-sm font-black text-foreground">
                    DAK AI
                  </span>
                  <span className="rounded-full bg-violet-200/90 dark:bg-violet-900/60 px-2 py-0.5 text-[9px] font-bold text-violet-700 dark:text-violet-300">
                    AI Assistant
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground truncate">
                  Chat, get answers, explore...
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-violet-500 shrink-0">
              <Sparkles className="h-4 w-4 text-violet-400" />
              <ChevronRight className="h-5 w-5 text-violet-600 dark:text-violet-400 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </motion.button>

          {/* ── 3. Quick Access (2x2 Grid) ── */}
          <section aria-label="Quick Access" className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="h-4 w-1 rounded-full bg-orange-500 mr-2" />
                <h2 className="text-sm font-bold text-foreground">
                  Quick Access
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("academy")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span>View all</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {/* Academy */}
              <motion.button
                type="button"
                onClick={() => onNavigate("academy")}
                whileTap={{ scale: 0.98 }}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-3 sm:p-3.5 text-left shadow-2xs hover:border-primary/50 hover:shadow-xs transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-xs">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-muted/60 text-muted-foreground group-hover:text-primary transition-colors">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-3">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                    Academy
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground leading-tight">
                    Exam preparation
                  </p>
                </div>
              </motion.button>

              {/* Business */}
              <motion.button
                type="button"
                onClick={() => onNavigate("business")}
                whileTap={{ scale: 0.98 }}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-3 sm:p-3.5 text-left shadow-2xs hover:border-primary/50 hover:shadow-xs transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-600 text-white shadow-xs">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-muted/60 text-muted-foreground group-hover:text-primary transition-colors">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-3">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                    Business
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground leading-tight">
                    POSB &amp; IPPB
                  </p>
                </div>
              </motion.button>

              {/* Bookings */}
              <motion.button
                type="button"
                onClick={() => onNavigate("bookings")}
                whileTap={{ scale: 0.98 }}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-3 sm:p-3.5 text-left shadow-2xs hover:border-primary/50 hover:shadow-xs transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-500 text-white shadow-xs">
                    <Send className="h-4.5 w-4.5" />
                  </span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-muted/60 text-muted-foreground group-hover:text-primary transition-colors">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-3">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                    Bookings
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground leading-tight">
                    Rates &amp; tariffs
                  </p>
                </div>
              </motion.button>

              {/* Post Office */}
              <motion.button
                type="button"
                onClick={() => onNavigate("pincode")}
                whileTap={{ scale: 0.98 }}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-3 sm:p-3.5 text-left shadow-2xs hover:border-primary/50 hover:shadow-xs transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white shadow-xs">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-muted/60 text-muted-foreground group-hover:text-primary transition-colors">
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-3">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                    Post Office
                  </h3>
                  <p className="mt-0.5 text-[11px] text-muted-foreground leading-tight">
                    PIN &amp; office finder
                  </p>
                </div>
              </motion.button>
            </div>
          </section>

          {/* ── 4. Postal Utilities (List Rows) ── */}
          <section aria-label="Postal Utilities" className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="h-4 w-1 rounded-full bg-orange-500 mr-2" />
                <h2 className="text-sm font-bold text-foreground">
                  Postal Utilities
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("calculators")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span>All tools</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-2">
              {/* Barcode Finder */}
              <motion.button
                type="button"
                onClick={() => onNavigate("barcode")}
                whileTap={{ scale: 0.985 }}
                className="group w-full flex items-center justify-between rounded-xl sm:rounded-2xl border border-border/80 bg-card p-3 sm:p-3.5 text-left shadow-2xs hover:border-primary/50 hover:shadow-xs transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-xl bg-sky-50 dark:bg-sky-950/50 text-blue-600 dark:text-blue-400 border border-blue-200/50 shrink-0">
                    <ScanBarcode className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                      Barcode Finder
                    </h3>
                    <p className="mt-0.5 text-[11px] text-muted-foreground leading-tight">
                      Track &amp; identify articles
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </motion.button>

              {/* Calculators */}
              <motion.button
                type="button"
                onClick={() => onNavigate("calculators")}
                whileTap={{ scale: 0.985 }}
                className="group w-full flex items-center justify-between rounded-xl sm:rounded-2xl border border-border/80 bg-card p-3 sm:p-3.5 text-left shadow-2xs hover:border-primary/50 hover:shadow-xs transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 shrink-0">
                    <Calculator className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                      Calculators
                    </h3>
                    <p className="mt-0.5 text-[11px] text-muted-foreground leading-tight">
                      Schemes, maturity &amp; PLI
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </motion.button>

              {/* Notifications */}
              <motion.button
                type="button"
                onClick={() => onNavigate("notifications")}
                whileTap={{ scale: 0.985 }}
                className="group w-full flex items-center justify-between rounded-xl sm:rounded-2xl border border-border/80 bg-card p-3 sm:p-3.5 text-left shadow-2xs hover:border-primary/50 hover:shadow-xs transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200/50 shrink-0">
                    <Bell className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                      Notifications
                    </h3>
                    <p className="mt-0.5 text-[11px] text-muted-foreground leading-tight">
                      Updates &amp; alerts
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1.5 text-[10px] font-black text-white leading-none shadow-2xs">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </div>
              </motion.button>
            </div>
          </section>

          {/* ── 5. Postal Knowledge Card ── */}
          <motion.button
            type="button"
            onClick={() => onNavigate("circulars")}
            whileTap={{ scale: 0.985 }}
            className="group w-full flex items-center justify-between rounded-2xl border border-amber-200/90 bg-gradient-to-r from-amber-50/90 via-orange-50/70 to-amber-100/60 p-3.5 sm:p-4 text-left shadow-2xs hover:shadow-xs transition-all dark:border-amber-900/50 dark:from-amber-950/30 dark:via-orange-950/20 dark:to-amber-950/30"
          >
            <div className="flex items-center gap-3 min-w-0">
              <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 text-amber-700 dark:text-amber-400 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-200 leading-tight">
                  Postal Knowledge
                </h3>
                <p className="mt-0.5 text-[11px] text-amber-800/80 dark:text-amber-400/80 leading-tight truncate">
                  Access circulars, manuals and important references.
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 ml-2 group-hover:translate-x-0.5 transition-transform" />
          </motion.button>
        </div>
      </main>
    </DashboardErrorBoundary>
  );
}
