/* 🔓 DESIGN LOCK LIFTED (7 Dec 2026, owner instruction): the UI freeze is over — content may be merged, de-duplicated and arranged per syllabus for the single-layer study material. Keep the established visual language; restyle nothing for its own sake. */
"use client";

/**
 * Academy Exam Picker — Clean, syllabus-grounded exam selection.
 *
 * Two focused cards:
 * 1. MTS, Postman & MG: Syllabus + Study Materials
 * 2. PA / SA: Syllabus + Coming Soon (No study materials until series is released)
 *
 * YouTube video classes are kept inside the exam workspace where they align topic-by-topic.
 */

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  Clock,
  GraduationCap,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { academyBooks, bookStats, type ExamTrack } from "@/data/academyLibrary";

export default function AcademyExamPicker({
  examTracks,
  selectedTrackId,
  lastStudiedTrackId,
  onSelectExam,
  onOpenSyllabus,
}: {
  examTracks: ExamTrack[];
  selectedTrackId: string;
  lastStudiedTrackId: string | null;
  onSelectExam: (id: ExamTrack["id"]) => void;
  onOpenSyllabus?: (id: ExamTrack["id"]) => void;
}) {
  const totalChapters = academyBooks.reduce((sum, book) => sum + book.chapters.length, 0);
  const [expandedSyllabus, setExpandedSyllabus] = useState<Record<string, boolean>>({});

  const toggleSyllabus = (trackId: string) => {
    setExpandedSyllabus((prev) => ({
      ...prev,
      [trackId]: !prev[trackId],
    }));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg dak-gradient text-white shadow-xs">
            <GraduationCap className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <h1 className="text-base font-black tracking-tight">Choose your exam</h1>
            <p className="text-[11px] text-muted-foreground">
              Official syllabus and comprehensive study materials arranged by exam
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-muted/60 px-2 py-0.5 rounded">
          {examTracks.length} Exams · {totalChapters} Chapters
        </span>
      </div>

      {/* Two Exam Cards: MTS, Postman & MG and PA / SA */}
      <div className="grid gap-3">
        {examTracks.map((track) => {
          const isMts = track.id === "mts-pm-mg";
          const isPaSa = track.id === "pa-sa";
          const available = isMts;
          const displayTitle = isMts
            ? "MTS, Postman & MG"
            : isPaSa
            ? "PA / SA"
            : track.title;
          const displaySubtitle = isMts
            ? "Multi-Tasking Staff, Postman & Mail Guard"
            : isPaSa
            ? "Postal Assistant / Sorting Assistant"
            : track.tagline;

          const chapterCount = track.bookIds.reduce(
            (sum, id) => sum + bookStats(academyBooks.find((b) => b.id === id) ?? academyBooks[0]).chapters,
            0
          );
          const isLastStudied = track.id === lastStudiedTrackId || (!lastStudiedTrackId && track.id === selectedTrackId);
          const isSyllabusOpen = Boolean(expandedSyllabus[track.id]);

          return (
            <Card
              key={track.id}
              className={`overflow-hidden border p-3.5 sm:p-4 text-left transition-all ${
                available
                  ? "border-border bg-card shadow-2xs hover:border-primary/40"
                  : "border-amber-500/30 bg-gradient-to-br from-amber-50/50 via-card to-card dark:from-amber-950/20"
              }`}
            >
              {/* Card Top Row: Title, Badges & Subtitle */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base sm:text-lg font-black tracking-tight">
                      {displayTitle}
                    </h2>

                    {available ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-2.5 w-2.5" /> Ready
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-[9.5px] font-bold text-amber-800 dark:text-amber-300">
                        <Clock className="h-2.5 w-2.5" /> Coming soon
                      </span>
                    )}

                    {isLastStudied && available && (
                      <span className="rounded-full bg-primary/10 border border-primary/20 px-2 py-0.5 text-[9px] font-bold text-primary">
                        Active Track
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs font-medium text-foreground/90">
                    {displaySubtitle}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground line-clamp-1">
                    {isMts
                      ? "Complete recruitment track: Paper I (Postal Knowledge & GS/Maths), Paper II, III & IV."
                      : "Official Paper I syllabus available. Dedicated study materials will be added in future updates."}
                  </p>
                </div>

                {/* Right side quick count / status */}
                <div className="shrink-0 text-right sm:text-right">
                  <span className="text-[10px] font-semibold text-muted-foreground">
                    {track.papers.length} {track.papers.length === 1 ? "Paper" : "Papers"}
                    {available ? ` · ${chapterCount} Chapters` : ""}
                  </span>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2.5 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Syllabus Button (Available on both MTS and PA/SA) */}
                  <button
                    type="button"
                    onClick={() => toggleSyllabus(track.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-2xs ${
                      isSyllabusOpen
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    <ClipboardList className="h-3.5 w-3.5" />
                    <span>Syllabus</span>
                    {isSyllabusOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>

                  {/* Study Materials Button (ONLY on MTS, Postman & MG; completely removed for PA/SA) */}
                  {available ? (
                    <button
                      type="button"
                      onClick={() => onSelectExam(track.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow-2xs hover:bg-primary/90 transition-all"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Study Materials</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                </div>

                {/* Status indicator on right of action bar */}
                <div>
                  {isPaSa ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-700 dark:text-amber-400">
                        <Clock className="h-3 w-3" />
                        <span>Study materials coming soon</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectExam(track.id)}
                        className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-primary hover:underline"
                      >
                        <span>Open exam hub</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectExam(track.id)}
                      className="text-[11px] font-semibold text-primary hover:underline hidden sm:inline-flex items-center gap-0.5"
                    >
                      <span>Open Study Hub</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>

              {/* ── EXPANDABLE IN-CARD SECTION: SYLLABUS ── */}
              {isSyllabusOpen && (
                <div className="mt-3 rounded-xl border border-border bg-muted/30 p-3 space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black uppercase tracking-wider text-foreground">
                      Official Postal Exam Syllabus ({track.papers.length} {track.papers.length === 1 ? "Paper" : "Papers"})
                    </span>
                    {onOpenSyllabus && (
                      <button
                        type="button"
                        onClick={() => onOpenSyllabus(track.id)}
                        className="text-[11px] font-bold text-primary hover:underline flex items-center gap-1"
                      >
                        <span>Open Full Syllabus Sheet</span>
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  <div className="space-y-2">
                    {track.papers.map((p, pIdx) => (
                      <div key={p.code || pIdx} className="rounded-lg border border-border bg-card p-2.5">
                        <div className="flex items-center justify-between text-xs font-bold text-foreground">
                          <span className="text-primary">{p.code}: {p.title}</span>
                          <span className="text-[10px] text-muted-foreground">{p.duration} · {p.marks}</span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-muted-foreground">{p.audience}</p>

                        <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                          {p.groups.map((g, gIdx) => (
                            <div key={g.label || gIdx} className="rounded border border-border/60 bg-muted/20 p-2 text-[10px]">
                              <div className="font-bold text-foreground flex items-center justify-between">
                                <span>{g.label}</span>
                                {g.questions ? (
                                  <Badge variant="outline" className="text-[8px] py-0">{g.questions} Questions</Badge>
                                ) : (
                                  <Badge variant="outline" className="text-[8px] py-0">{g.source || "Official"}</Badge>
                                )}
                              </div>
                              <ul className="mt-1 space-y-0.5 text-muted-foreground">
                                {g.items.slice(0, 4).map((t, idx) => (
                                  <li key={idx} className="line-clamp-1 flex items-start gap-1">
                                    <span className="text-primary">•</span>
                                    <span>{t.label}</span>
                                  </li>
                                ))}
                                {g.items.length > 4 && (
                                  <li className="text-[9px] font-bold text-primary">
                                    + {g.items.length - 4} more official topics
                                  </li>
                                )}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <p className="px-1 text-[10px] leading-4 text-muted-foreground">
        Every topic in the Academy aligns strictly with official Post Office Guide Part I, Postal Manual Volumes V, VI (Part III), VII,
        and POSB scheme rules.
      </p>
    </div>
  );
}
