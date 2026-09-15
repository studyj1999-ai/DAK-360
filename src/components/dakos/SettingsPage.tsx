"use client";

/**
 * Settings — small, honest, beautiful.
 *
 * Two cards and a footnote: a little about the app (with live library
 * numbers) and a little about the developer. Nothing to configure, no
 * roles, no admin gates — everyone can use everything in DAK 360, so
 * the page simply tells you what you are using and who made it.
 */

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Code,
  ExternalLink,
  Github,
  GraduationCap,
  Heart,
  MapPin,
  NotebookPen,
  Settings,
  Sparkles,
  Target,
  WifiOff,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { academyLibraryStats, examTracks } from "@/data/academyLibrary";

interface SettingsProps {
  onNavigate?: (s: any) => void;
}

export default function SettingsPage({ onNavigate }: SettingsProps = {}) {
  const activeTrack = examTracks.find((t) => t.status === "active");

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* Header — one line */}
      <header className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg dak-gradient grid place-items-center shadow-md">
            <Settings className="h-4.5 w-4.5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight">Settings</h1>
            <p className="text-[11px] text-muted-foreground mt-0.5">About the app · about the developer</p>
          </div>
        </div>
        <Badge variant="outline" className="text-[10px] py-0">v1.0</Badge>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-4"
      >
        {/* ── The app ─────────────────────────────────────────────────── */}
        <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
          <div className="relative bg-gradient-to-br from-orange-50 to-red-50 p-5 dark:from-orange-950/30 dark:to-red-950/20 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-2xl dak-gradient grid place-items-center shadow-lg shadow-primary/25 shrink-0">
                <span className="text-lg font-extrabold text-white">DAK</span>
              </div>
              <div className="min-w-0">
                <h2 className="text-xl font-bold tracking-tight">DAK 360</h2>
                <p className="text-xs text-muted-foreground">Postal knowledge, services & learning — in one app</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Badge variant="outline" className="text-[10px] py-0">
                    <WifiOff className="h-2.5 w-2.5 mr-1" /> PWA · works offline
                  </Badge>
                  <Badge variant="outline" className="text-[10px] py-0 text-emerald-700 border-emerald-400 dark:text-emerald-300">
                    Free · no ads
                  </Badge>
                  <Badge variant="outline" className="text-[10px] py-0">
                    <Sparkles className="h-2.5 w-2.5 mr-1" /> Active development
                  </Badge>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              The official India Post manuals — Post Office Guide Part I, Postal Manual Volumes V, VI (Part III) and
              VII, and the POSB scheme rules — turned into complete lessons, arranged <strong className="text-foreground">exam by
              exam, paper by paper</strong>. Around the Academy: postal tools for business, pincode and barcode
              finders, official notifications and calculators, plus the DAK AI assistant. Everything opens instantly
              and your progress stays on your device.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { label: "Books", value: academyLibraryStats.books, icon: BookOpen },
                { label: "Chapters", value: academyLibraryStats.chapters, icon: GraduationCap },
                { label: "Key rules", value: academyLibraryStats.rules, icon: NotebookPen },
                { label: "PYQs", value: academyLibraryStats.pyqs, icon: Award },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="rounded-xl border bg-muted/20 p-3 text-center">
                    <Icon className="h-4 w-4 mx-auto mb-1 text-primary" />
                    <div className="text-lg font-bold leading-none">{s.value}</div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground mt-1">{s.label}</div>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-muted-foreground flex items-center gap-1.5">
              <Target className="h-3 w-3 shrink-0" />
              Studying now: {activeTrack?.title ?? "MTS / Postman / Mail Guard"} · PA/SA track comes next
            </p>
          </div>
        </section>

        {/* ── The developer ───────────────────────────────────────────── */}
        <section className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
          <div className="relative bg-gradient-to-br from-rose-600 via-red-500 to-amber-500 p-5 text-white sm:p-6">
            <div className="absolute -right-12 -top-14 h-44 w-44 rounded-full bg-orange-400/25 blur-3xl" aria-hidden />
            <div className="relative flex items-center gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm shadow-xl">
                <span className="text-xl font-black tracking-tight" aria-hidden>SJ</span>
              </div>
              <div className="min-w-0">
                <h2 className="text-xl font-bold tracking-tight">Shankar Jadhav</h2>
                <p className="text-xs font-semibold text-white/85">Sole developer · architect · designer — creator of DAK 360</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                    <MapPin className="h-2.5 w-2.5" aria-hidden /> India
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                    <Code className="h-2.5 w-2.5" aria-hidden /> Full-stack · AI
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                    <GraduationCap className="h-2.5 w-2.5" aria-hidden /> {academyLibraryStats.chapters} chapters authored
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              One person, end to end: every chapter, rule and PYQ entered by hand from the official manuals; every
              screen, component and line of code written solo — so every postal aspirant can study the real
              syllabus, free, forever.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <a href="https://github.com/studyj1999-ai/DAK-360" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full h-11 justify-start">
                  <Github className="h-4 w-4 mr-3" />
                  <span className="text-left">
                    <span className="block text-xs font-semibold">github.com/studyj1999-ai/DAK-360</span>
                    <span className="block text-[10px] text-muted-foreground">Source code & releases</span>
                  </span>
                </Button>
              </a>
              <a href="https://dak-360.vercel.app" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full h-11 justify-start">
                  <ExternalLink className="h-4 w-4 mr-3" />
                  <span className="text-left">
                    <span className="block text-xs font-semibold">dak-360.vercel.app</span>
                    <span className="block text-[10px] text-muted-foreground">Live app — install as a PWA</span>
                  </span>
                </Button>
              </a>
            </div>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate("developer")}
                className="flex w-full items-center gap-2.5 rounded-xl border border-dashed p-3 text-left text-xs font-semibold text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
              >
                <Wrench className="h-4 w-4 shrink-0 text-primary" />
                <span className="flex-1">Developer tools — GitHub sync, knowledge upload, diagnostics</span>
                <span className="text-[10px] font-black uppercase tracking-wider text-primary">Open</span>
              </button>
            )}
          </div>
        </section>

        {/* ── Footnote — sources & honesty ────────────────────────────── */}
        <footer className="rounded-[1.75rem] border border-dashed bg-muted/20 p-4 text-[11px] leading-5 text-muted-foreground">
          <p>
            Sources: Post Office Guide Part I, Postal Manual Volumes V, VI (Part III) & VII, POSB scheme rules, and
            the India Post website. DAK 360 is an independent educational project — not affiliated with the
            Department of Posts. Always verify critical rules in the official publications.
          </p>
          <p className="mt-2.5 flex items-center gap-1.5 font-semibold text-foreground">
            <Heart className="h-3 w-3 text-red-500" /> Built by Shankar Jadhav · 2026
          </p>
        </footer>
      </motion.div>
    </div>
  );
}
