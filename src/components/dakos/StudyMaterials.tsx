"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Search,
  ChevronRight,
  ChevronLeft,
  Hash,
  GraduationCap,
  FileText,
  Target,
  HelpCircle,
  Lightbulb,
  Rocket,
  ListOrdered,
  Workflow,
  Sparkles,
  Clock,
  CheckCircle2,
  AlignLeft,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  academyChapters,
  type AcademyChapter,
  type ExamCode,
} from "@/data/academyChapters";

// =====================================================================
// TYPES
// =====================================================================

interface SectionMeta {
  id: string;
  label: string;
  icon: typeof BookOpen;
}

const SECTIONS: SectionMeta[] = [
  { id: "intro", label: "Beginner Introduction", icon: Sparkles },
  { id: "why", label: "Why This Topic Exists", icon: Lightbulb },
  { id: "example", label: "Real Postal Example", icon: FileText },
  { id: "workflow", label: "Visual Workflow", icon: Workflow },
  { id: "detailed", label: "Detailed Explanation", icon: AlignLeft },
  { id: "rules", label: "Important Rules", icon: Hash },
  { id: "focus", label: "Exam Focus", icon: Target },
  { id: "pyqs", label: "Previous Year Questions", icon: HelpCircle },
  { id: "tricks", label: "Memory Tricks", icon: GraduationCap },
  { id: "revision", label: "One-Minute Revision", icon: Rocket },
];

const EXAM_FILTERS: Array<"All" | ExamCode> = [
  "All",
  "MTS",
  "POSTMAN_MG",
  "PA",
  "SA",
  "IP",
  "PS_GROUP_B",
];

const PAPER_COLORS: Record<string, string> = {
  "Paper I": "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300",
  "Paper II":
    "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300",
};

// =====================================================================
// MAIN COMPONENT
// =====================================================================

export default function StudyMaterials() {
  const [search, setSearch] = useState("");
  const [filterExam, setFilterExam] = useState<"All" | ExamCode>("All");
  const [filterSubject, setFilterSubject] = useState<string>("All");
  const [selectedId, setSelectedId] = useState<string>(academyChapters[0].id);
  const [activeSection, setActiveSection] = useState<string>("intro");
  const readerRef = useRef<HTMLDivElement | null>(null);

  // ─── Progress tracking (localStorage) ───
  const [readChapters, setReadChapters] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem("dakos-read-chapters");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch { return new Set(); }
  });

  const markAsRead = (chapterId: string) => {
    const next = new Set(readChapters);
    next.add(chapterId);
    setReadChapters(next);
    try { localStorage.setItem("dakos-read-chapters", JSON.stringify([...next])); } catch {}
  };

  const markAllRead = () => {
    const all = new Set(academyChapters.map(c => c.id));
    setReadChapters(all);
    try { localStorage.setItem("dakos-read-chapters", JSON.stringify([...all])); } catch {}
  };

  const progressPct = Math.round((readChapters.size / academyChapters.length) * 100);

  // ---------------------------------------------------------------
  // Derived data
  // ---------------------------------------------------------------
  const subjects = useMemo(() => {
    const set = new Set<string>();
    academyChapters.forEach((c) => set.add(c.subject));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    let list = academyChapters;
    if (filterExam !== "All") list = list.filter((c) => c.examCode === filterExam);
    if (filterSubject !== "All")
      list = list.filter((c) => c.subject === filterSubject);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.syllabusTopic.toLowerCase().includes(q) ||
          c.beginnerExplanation.toLowerCase().includes(q) ||
          c.detailedExplanation.toLowerCase().includes(q) ||
          c.memoryTricks.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [search, filterExam, filterSubject]);

  const selected: AcademyChapter | undefined = useMemo(
    () =>
      academyChapters.find((c) => c.id === selectedId) ?? academyChapters[0],
    [selectedId]
  );

  // Stats
  const stats = useMemo(() => {
    const totalWords = academyChapters.reduce((sum, c) => {
      const allText =
        c.beginnerExplanation +
        c.whyThisTopicExists +
        c.realPostalExample +
        c.detailedExplanation +
        c.oneMinuteRevision +
        c.importantRules.reduce((s, r) => s + r.ruleText + r.plainExplanation, "") +
        c.pyqs.reduce((s, p) => s + p.question + p.answer + p.explanation, "") +
        c.visualWorkflow.join(" ") +
        c.examFocus.join(" ") +
        c.memoryTricks.join(" ");
      return sum + allText.split(/\s+/).length;
    }, 0);
    return {
      totalChapters: academyChapters.length,
      totalRules: academyChapters.reduce(
        (s, c) => s + c.importantRules.length,
        0
      ),
      totalPyqs: academyChapters.reduce((s, c) => s + c.pyqs.length, 0),
      totalWords,
    };
  }, []);

  // ---------------------------------------------------------------
  // Scroll spy for active section in TOC
  // ---------------------------------------------------------------
  useEffect(() => {
    const el = readerRef.current;
    if (!el) return;
    const sectionEls = SECTIONS.map((s) => document.getElementById(`sec-${s.id}`))
      .filter(Boolean) as HTMLElement[];
    if (sectionEls.length === 0) return;

    const handle = () => {
      const scrollTop = el.scrollTop;
      let current = SECTIONS[0].id;
      for (const secEl of sectionEls) {
        if (secEl.offsetTop - 80 <= scrollTop) current = secEl.id.replace("sec-", "");
      }
      setActiveSection(current);
    };
    el.addEventListener("scroll", handle);
    handle();
    return () => el.removeEventListener("scroll", handle);
  }, [selectedId]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(`sec-${sectionId}`);
    const container = readerRef.current;
    if (el && container) {
      container.scrollTo({
        top: el.offsetTop - 16,
        behavior: "smooth",
      });
    }
  };

  const navigateChapter = (direction: "prev" | "next") => {
    const idx = academyChapters.findIndex((c) => c.id === selectedId);
    if (idx === -1) return;
    const newIdx =
      direction === "prev"
        ? Math.max(0, idx - 1)
        : Math.min(academyChapters.length - 1, idx + 1);
    setSelectedId(academyChapters[newIdx].id);
    setActiveSection("intro");
    if (readerRef.current) readerRef.current.scrollTo({ top: 0 });
  };

  // ---------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------
  return (
    <div className="space-y-3">
      {/* ===== Stats banner ===== */}
      <div className="grid grid-cols-4 gap-2">
        <Card className="p-2 text-center">
          <BookOpen className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{stats.totalChapters}</div>
          <div className="text-[8px] uppercase text-muted-foreground">Chapters</div>
        </Card>
        <Card className="p-2 text-center">
          <Hash className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{stats.totalRules}</div>
          <div className="text-[8px] uppercase text-muted-foreground">Rules</div>
        </Card>
        <Card className="p-2 text-center">
          <HelpCircle className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{stats.totalPyqs}</div>
          <div className="text-[8px] uppercase text-muted-foreground">PYQs</div>
        </Card>
        <Card className="p-2 text-center">
          <FileText className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">
            {Math.round(stats.totalWords / 1000)}K
          </div>
          <div className="text-[8px] uppercase text-muted-foreground">Words</div>
        </Card>
      </div>

      {/* ===== Progress Bar ===== */}
      <Card className="p-2.5 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-900">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
            <span className="text-xs font-semibold">Your Progress: {readChapters.size}/{academyChapters.length} chapters read</span>
          </div>
          <span className="text-xs font-bold text-green-700 dark:text-green-300">{progressPct}%</span>
        </div>
        <div className="h-2 rounded-full bg-muted/40 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.5 }}
            className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
          />
        </div>
      </Card>

      {/* ===== Search & Filters ===== */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search chapters by topic, content, or memory trick..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {EXAM_FILTERS.map((e) => (
            <button
              key={e}
              onClick={() => setFilterExam(e)}
              className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors ${
                filterExam === e
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-semibold text-muted-foreground">
            Subject:
          </span>
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => setFilterSubject(s)}
              className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors ${
                filterSubject === s
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* ===== Two-column layout: chapter list | reader ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-3">
        {/* ----- LEFT: Chapter list ----- */}
        <Card className="p-2 max-h-[600px] overflow-y-auto dak-scroll">
          <div className="text-[10px] font-bold text-muted-foreground uppercase px-1 mb-2 sticky top-0 bg-card">
            Chapters ({filtered.length})
          </div>
          <div className="space-y-1">
            {filtered.map((c) => {
              const isActive = c.id === selectedId;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedId(c.id);
                    setActiveSection("intro");
                    if (readerRef.current)
                      readerRef.current.scrollTo({ top: 0 });
                  }}
                  className={`w-full text-left p-2 rounded-md transition-colors border ${
                    isActive
                      ? "bg-primary/10 border-primary/30"
                      : "bg-card border-transparent hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-start gap-1.5">
                    <div
                      className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {c.chapterNumber}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-[11px] font-semibold leading-tight ${
                          isActive ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {c.syllabusTopic}
                      </div>
                      <div className="flex items-center gap-1 mt-1 flex-wrap">
                        <Badge
                          variant="outline"
                          className={`text-[8px] py-0 px-1 ${PAPER_COLORS[c.paper] || ""}`}
                        >
                          {c.paper}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="text-[8px] py-0 px-1"
                        >
                          {c.examCode}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="text-center text-[11px] text-muted-foreground py-6">
                No chapters match your search.
              </div>
            )}
          </div>
        </Card>

        {/* ----- RIGHT: Reader with sticky TOC ----- */}
        {selected && (
          <div className="grid grid-cols-1 xl:grid-cols-[180px_1fr] gap-3">
            {/* Sticky TOC */}
            <Card className="p-2 h-fit xl:sticky xl:top-2 hidden xl:block">
              <div className="text-[10px] font-bold text-muted-foreground uppercase px-1 mb-2">
                On this page
              </div>
              <nav className="space-y-0.5">
                {SECTIONS.map((s) => {
                  const Icon = s.icon;
                  const isActive = activeSection === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => scrollToSection(s.id)}
                      className={`w-full text-left flex items-center gap-1.5 p-1.5 rounded-md text-[10px] transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      <Icon className="h-3 w-3 flex-shrink-0" />
                      <span className="leading-tight">{s.label}</span>
                    </button>
                  );
                })}
              </nav>
            </Card>

            {/* Reader content */}
            <Card className="overflow-hidden">
              {/* Chapter header */}
              <div className="border-b border-border p-4 bg-gradient-to-r from-primary/5 to-secondary/5">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <Badge
                    variant="outline"
                    className={`text-[10px] py-0 ${PAPER_COLORS[selected.paper] || ""}`}
                  >
                    {selected.paper}
                  </Badge>
                  <Badge variant="secondary" className="text-[10px] py-0">
                    {selected.examCode}
                  </Badge>
                  <Badge variant="outline" className="text-[10px] py-0">
                    {selected.subject}
                  </Badge>
                  <Badge variant="outline" className="text-[10px] py-0">
                    Chapter {selected.chapterNumber}
                  </Badge>
                </div>
                <h1 className="text-xl font-bold leading-tight mb-1">
                  {selected.syllabusTopic}
                </h1>
                <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" />
                    {selected.importantRules.length} Rules
                  </span>
                  <span className="flex items-center gap-1">
                    <HelpCircle className="h-3 w-3" />
                    {selected.pyqs.length} PYQs
                  </span>
                  <span className="flex items-center gap-1">
                    <ListOrdered className="h-3 w-3" />
                    {selected.visualWorkflow.length} Workflow Steps
                  </span>
                </div>
              </div>

              {/* Scrollable reader */}
              <div
                ref={readerRef}
                className="max-h-[700px] overflow-y-auto dak-scroll"
              >
                <article className="p-5 space-y-6">
                  {/* ===== 1. Beginner Explanation ===== */}
                  <section id="sec-intro" className="scroll-mt-4">
                    <SectionHeading
                      icon={Sparkles}
                      number={1}
                      title="Beginner Introduction"
                    />
                    <p className="text-sm leading-relaxed text-foreground/90">
                      {selected.beginnerExplanation}
                    </p>
                  </section>

                  {/* ===== 2. Why This Topic Exists ===== */}
                  <section id="sec-why" className="scroll-mt-4">
                    <SectionHeading
                      icon={Lightbulb}
                      number={2}
                      title="Why This Topic Exists"
                    />
                    <p className="text-sm leading-relaxed text-foreground/90">
                      {selected.whyThisTopicExists}
                    </p>
                  </section>

                  {/* ===== 3. Real Postal Example ===== */}
                  <section id="sec-example" className="scroll-mt-4">
                    <SectionHeading
                      icon={FileText}
                      number={3}
                      title="Real Postal Example"
                    />
                    <div className="rounded-md border-l-4 border-primary/40 bg-primary/5 p-3">
                      <p className="text-sm leading-relaxed italic text-foreground/90">
                        {selected.realPostalExample}
                      </p>
                    </div>
                  </section>

                  {/* ===== 4. Visual Workflow ===== */}
                  <section id="sec-workflow" className="scroll-mt-4">
                    <SectionHeading
                      icon={Workflow}
                      number={4}
                      title="Visual Workflow"
                    />
                    <ol className="space-y-2">
                      {selected.visualWorkflow.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center mt-0.5">
                            {idx + 1}
                          </div>
                          <div className="flex-1">
                            <span className="text-foreground/90 leading-relaxed">
                              {step}
                            </span>
                            {idx < selected.visualWorkflow.length - 1 && (
                              <div className="ml-3 mt-1 h-3 border-l border-dashed border-muted-foreground/30" />
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>

                  {/* ===== 5. Detailed Explanation ===== */}
                  <section id="sec-detailed" className="scroll-mt-4">
                    <SectionHeading
                      icon={AlignLeft}
                      number={5}
                      title="Detailed Explanation"
                    />
                    <div className="space-y-3">
                      {selected.detailedExplanation
                        .split("\n\n")
                        .map((para, idx) => (
                          <p
                            key={idx}
                            className="text-sm leading-relaxed text-foreground/90"
                          >
                            {para}
                          </p>
                        ))}
                    </div>
                  </section>

                  {/* ===== 6. Important Rules ===== */}
                  <section id="sec-rules" className="scroll-mt-4">
                    <SectionHeading
                      icon={Hash}
                      number={6}
                      title="Important Rules"
                    />
                    <div className="space-y-3">
                      {selected.importantRules.map((rule, idx) => (
                        <div
                          key={idx}
                          className="rounded-md border border-border bg-card p-3"
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <Badge
                              variant="outline"
                              className="text-[9px] py-0 font-mono"
                            >
                              {rule.ruleNumber}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground">
                              {rule.source}
                            </span>
                          </div>
                          <p className="text-[12px] italic text-foreground/80 mb-2 border-l-2 border-muted-foreground/30 pl-2">
                            {rule.ruleText}
                          </p>
                          <p className="text-sm leading-relaxed text-foreground/90">
                            <span className="font-semibold text-primary">
                              Plain English:{" "}
                            </span>
                            {rule.plainExplanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ===== 7. Exam Focus ===== */}
                  <section id="sec-focus" className="scroll-mt-4">
                    <SectionHeading
                      icon={Target}
                      number={7}
                      title="Exam Focus"
                    />
                    <ul className="space-y-1.5">
                      {selected.examFocus.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm"
                        >
                          <Target className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-foreground/90 leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* ===== 8. PYQs ===== */}
                  <section id="sec-pyqs" className="scroll-mt-4">
                    <SectionHeading
                      icon={HelpCircle}
                      number={8}
                      title="Previous Year Questions"
                    />
                    <div className="space-y-3">
                      {selected.pyqs.map((pyq, idx) => (
                        <div
                          key={idx}
                          className="rounded-md border border-border bg-card p-3"
                        >
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge
                              variant="secondary"
                              className="text-[9px] py-0"
                            >
                              {pyq.year}
                            </Badge>
                            <Badge
                              variant="outline"
                              className="text-[9px] py-0"
                            >
                              {pyq.examCode}
                            </Badge>
                          </div>
                          <p className="text-sm font-semibold mb-2 text-foreground">
                            Q: {pyq.question}
                          </p>
                          <p className="text-sm mb-2 text-green-700 dark:text-green-400">
                            <span className="font-semibold">Answer: </span>
                            {pyq.answer}
                          </p>
                          <p className="text-[12px] text-muted-foreground leading-relaxed">
                            <span className="font-semibold">Explanation: </span>
                            {pyq.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ===== 9. Memory Tricks ===== */}
                  <section id="sec-tricks" className="scroll-mt-4">
                    <SectionHeading
                      icon={GraduationCap}
                      number={9}
                      title="Memory Tricks"
                    />
                    <div className="space-y-2">
                      {selected.memoryTricks.map((trick, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 rounded-md bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 p-2.5"
                        >
                          <GraduationCap className="h-3.5 w-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground/90 leading-relaxed">
                            {trick}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ===== 10. One-Minute Revision ===== */}
                  <section id="sec-revision" className="scroll-mt-4">
                    <SectionHeading
                      icon={Rocket}
                      number={10}
                      title="One-Minute Revision"
                    />
                    <div className="rounded-md border-2 border-primary/30 bg-primary/5 p-4">
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {selected.oneMinuteRevision}
                      </p>
                    </div>
                  </section>
                </article>
              </div>

              {/* Footer navigation */}
              <div className="border-t border-border p-3 flex items-center justify-between gap-2 bg-card">
                <Button
                  variant={readChapters.has(selected.id) ? "default" : "outline"}
                  size="sm"
                  onClick={() => markAsRead(selected.id)}
                  className="h-8 text-[11px]"
                >
                  {readChapters.has(selected.id) ? (
                    <><CheckCircle2 className="h-3 w-3 mr-1" /> Read</>
                  ) : (
                    <>Mark as Read</>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigateChapter("prev")}
                  disabled={
                    academyChapters.findIndex((c) => c.id === selectedId) === 0
                  }
                  className="h-8 text-[11px]"
                >
                  <ChevronLeft className="h-3 w-3 mr-1" />
                  Previous
                </Button>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  Chapter {selected.chapterNumber} of{" "}
                  {academyChapters.length}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigateChapter("next")}
                  disabled={
                    academyChapters.findIndex((c) => c.id === selectedId) ===
                    academyChapters.length - 1
                  }
                  className="h-8 text-[11px]"
                >
                  Next
                  <ChevronRight className="h-3 w-3 ml-1" />
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

// =====================================================================
// SECTION HEADING HELPER COMPONENT
// =====================================================================

interface SectionHeadingProps {
  icon: typeof BookOpen;
  number: number;
  title: string;
}

function SectionHeading({ icon: Icon, number, title }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
      <div className="flex items-center gap-1.5">
        <div className="w-6 h-6 rounded bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center">
          {number}
        </div>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <h2 className="text-base font-bold text-foreground">{title}</h2>
    </div>
  );
}
