"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  Brain,
  Layers,
  Video,
  TrendingUp,
  Bot,
  Newspaper,
  Route,
  Lightbulb,
  Menu,
  X,
  Mail,
  Trophy,
  Flame,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { totalResources } from "@/data/postalData";
import { useToast } from "@/hooks/use-toast";
import HeroSection from "@/components/dak/HeroSection";
import ExamHub from "@/components/dak/ExamHub";
import ManualsLibrary from "@/components/dak/ManualsLibrary";
import MockTest from "@/components/dak/MockTest";
import Flashcards from "@/components/dak/Flashcards";
import PYQBank from "@/components/dak/PYQBank";
import VideoLibrary from "@/components/dak/VideoLibrary";
import CareerPath from "@/components/dak/CareerPath";
import CurrentAffairs from "@/components/dak/CurrentAffairs";
import StudyAssistant from "@/components/dak/StudyAssistant";
import StudyTipsSection from "@/components/dak/StudyTipsSection";

type SectionId =
  | "home"
  | "exams"
  | "manuals"
  | "mock-test"
  | "flashcards"
  | "pyq"
  | "videos"
  | "career"
  | "affairs"
  | "tips"
  | "assistant";

interface NavItem {
  id: SectionId;
  label: string;
  icon: React.ElementType;
  desc: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Dashboard", icon: LayoutDashboard, desc: "Your study overview" },
  { id: "exams", label: "Exam Hub", icon: GraduationCap, desc: "All 6 exams & syllabus" },
  { id: "manuals", label: "Manuals", icon: BookOpen, desc: "Postal knowledge base" },
  { id: "mock-test", label: "Mock Tests", icon: Brain, desc: "Practice MCQs" },
  { id: "flashcards", label: "Flashcards", icon: Layers, desc: "Spaced repetition" },
  { id: "pyq", label: "PYQ Bank", icon: Trophy, desc: "Previous year questions" },
  { id: "videos", label: "Videos", icon: Video, desc: "Curated lectures" },
  { id: "career", label: "Career Path", icon: Route, desc: "GDS → ASP journey" },
  { id: "affairs", label: "Current Affairs", icon: Newspaper, desc: "Latest updates" },
  { id: "tips", label: "Study Tips", icon: Lightbulb, desc: "Expert guidance" },
  { id: "assistant", label: "AI DAK Mitra", icon: Bot, desc: "Ask anything" },
];

interface SavedProgress {
  streak: number;
  xp: number;
  lastVisit?: string;
}

function loadProgress(): SavedProgress {
  if (typeof window === "undefined") return { streak: 1, xp: 50 };
  try {
    const saved = localStorage.getItem("dak-progress");
    if (saved) {
      const data = JSON.parse(saved) as SavedProgress;
      return { streak: data.streak || 1, xp: data.xp || 50 };
    }
    const initData: SavedProgress = {
      streak: 1,
      xp: 50,
      lastVisit: new Date().toDateString(),
    };
    localStorage.setItem("dak-progress", JSON.stringify(initData));
    return initData;
  } catch {
    return { streak: 1, xp: 50 };
  }
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const initial = useState(loadProgress)[0];
  const [streak, setStreak] = useState(initial.streak);
  const [xp, setXp] = useState(initial.xp);
  const { toast } = useToast();

  const addXp = useCallback(
    (amount: number, reason?: string) => {
      setXp((prev) => {
        const next = prev + amount;
        try {
          const saved = localStorage.getItem("dak-progress");
          const data = saved ? JSON.parse(saved) : {};
          localStorage.setItem(
            "dak-progress",
            JSON.stringify({ ...data, xp: next, streak: data.streak || 1 })
          );
        } catch {
          // ignore
        }
        if (reason) {
          toast({
            title: `+${amount} XP earned!`,
            description: reason,
          });
        }
        return next;
      });
    },
    [toast]
  );

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    setMobileNavOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const level = Math.floor(xp / 200) + 1;
  const xpInLevel = xp % 200;
  const xpToNext = 200 - xpInLevel;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
          {/* Logo */}
          <button
            onClick={() => navigateTo("home")}
            className="flex items-center gap-3 group"
          >
            <div className="relative h-10 w-10 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
              <Mail className="h-5 w-5 text-white" />
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-yellow-400 ring-2 ring-card" />
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-base font-bold leading-tight text-foreground">
                DAK Platform
              </div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                India Post Exam Hub
              </div>
            </div>
          </button>

          {/* Right: Stats + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900">
              <Flame className="h-4 w-4 text-orange-600" />
              <span className="text-xs font-semibold text-orange-700 dark:text-orange-300">
                {streak} day streak
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900">
              <Target className="h-4 w-4 text-red-600" />
              <span className="text-xs font-semibold text-red-700 dark:text-red-300">
                Lvl {level} · {xp} XP
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Desktop horizontal nav */}
        <nav className="hidden lg:flex border-t border-border bg-muted/30">
          <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 lg:px-6 overflow-x-auto dak-scroll">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary"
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
                <div className="font-bold text-sm">Navigation</div>
                <Button variant="ghost" size="icon" onClick={() => setMobileNavOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-2">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">{item.label}</div>
                        <div className="text-xs text-muted-foreground">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="p-4 border-t border-border">
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-lg bg-orange-50 dark:bg-orange-950/30 p-3">
                    <div className="text-2xl font-bold text-orange-600">{streak}</div>
                    <div className="text-[10px] uppercase text-muted-foreground">Day Streak</div>
                  </div>
                  <div className="rounded-lg bg-red-50 dark:bg-red-950/30 p-3">
                    <div className="text-2xl font-bold text-red-600">{xp}</div>
                    <div className="text-[10px] uppercase text-muted-foreground">Total XP</div>
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 lg:px-6 py-6 lg:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeSection === "home" && (
              <HeroSection
                onNavigate={navigateTo}
                xp={xp}
                level={level}
                xpToNext={xpToNext}
                streak={streak}
              />
            )}
            {activeSection === "exams" && <ExamHub onXpEarn={addXp} />}
            {activeSection === "manuals" && <ManualsLibrary />}
            {activeSection === "mock-test" && <MockTest onXpEarn={addXp} />}
            {activeSection === "flashcards" && <Flashcards onXpEarn={addXp} />}
            {activeSection === "pyq" && <PYQBank />}
            {activeSection === "videos" && <VideoLibrary />}
            {activeSection === "career" && <CareerPath />}
            {activeSection === "affairs" && <CurrentAffairs />}
            {activeSection === "tips" && <StudyTipsSection />}
            {activeSection === "assistant" && <StudyAssistant onXpEarn={addXp} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 lg:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="col-span-2 md:col-span-2">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center">
                  <Mail className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold">DAK Platform</span>
              </div>
              <p className="text-xs text-muted-foreground max-w-md leading-relaxed">
                An independent study companion for India Post employees preparing for departmental
                exams (GDS to MTS, Postman, Mail Guard, PA/SA, IP, ASP). Not affiliated with the
                Department of Posts. Verify all references with official manuals.
              </p>
            </div>
            <div>
              <div className="text-xs uppercase font-semibold text-muted-foreground mb-2">
                Resources
              </div>
              <ul className="space-y-1 text-xs">
                <li><Badge variant="secondary" className="mr-1">{totalResources.exams}</Badge> Exams</li>
                <li><Badge variant="secondary" className="mr-1">{totalResources.manuals}</Badge> Manuals</li>
                <li><Badge variant="secondary" className="mr-1">{totalResources.mcqs}</Badge> Mock MCQs</li>
                <li><Badge variant="secondary" className="mr-1">{totalResources.pyqs}</Badge> PYQs</li>
              </ul>
            </div>
            <div>
              <div className="text-xs uppercase font-semibold text-muted-foreground mb-2">
                More
              </div>
              <ul className="space-y-1 text-xs">
                <li><Badge variant="secondary" className="mr-1">{totalResources.flashcards}</Badge> Flashcards</li>
                <li><Badge variant="secondary" className="mr-1">{totalResources.videos}</Badge> Videos</li>
                <li><Badge variant="secondary" className="mr-1">{totalResources.currentAffairs}</Badge> Affairs</li>
                <li><Badge variant="secondary" className="mr-1">{totalResources.careerStages}</Badge> Career Stages</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-border text-center text-xs text-muted-foreground">
            Made for India Post aspirants · Stay focused, stay consistent · Jai Hind 🇮🇳
          </div>
        </div>
      </footer>
    </div>
  );
}
