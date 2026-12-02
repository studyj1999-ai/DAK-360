"use client";

/**
 * Academy Exam Picker — Compact, interactive exam selection.
 *
 * Provides compact cards for MTS/Postman/Mail Guard and PA/SA with
 * direct controls in each card:
 * 1. "Study Materials" to jump into the full reading workspace
 * 2. "Syllabus" to view papers, marks & topics inline
 * 3. "YouTube Classes" to view video lessons properly arranged by syllabus topics
 */

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  Clock,
  ExternalLink,
  GraduationCap,
  Layers,
  NotebookPen,
  Play,
  Youtube,
  BookOpen,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { academyBooks, bookStats, type ExamTrack } from "@/data/academyLibrary";
import { videoUnits, videoClasses } from "@/data/academyVideoClasses";

export default function AcademyExamPicker({
  examTracks,
  selectedTrackId,
  lastStudiedTrackId,
  onSelectExam,
}: {
  examTracks: ExamTrack[];
  selectedTrackId: string;
  lastStudiedTrackId: string | null;
  onSelectExam: (id: ExamTrack["id"]) => void;
}) {
  const totalChapters = academyBooks.reduce((sum, book) => sum + book.chapters.length, 0);
  const [expandedSection, setExpandedSection] = useState<Record<string, "none" | "syllabus" | "videos">>({});

  const toggleSection = (trackId: string, section: "syllabus" | "videos") => {
    setExpandedSection((prev) => ({
      ...prev,
      [trackId]: prev[trackId] === section ? "none" : section,
    }));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {/* Compact Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg dak-gradient text-white shadow-xs">
            <GraduationCap className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <h1 className="text-base font-black tracking-tight">Choose your exam</h1>
            <p className="text-[11px] text-muted-foreground">Study materials, syllabus &amp; YouTube classes mapped per topic</p>
          </div>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-muted/60 px-2 py-0.5 rounded">
          {examTracks.length} Exams · {totalChapters} Chapters
        </span>
      </div>

      {/* Compact Exam Cards with In-Card Syllabus & YouTube Tabs */}
      <div className="grid gap-3">
        {examTracks.map((track) => {
          const available = track.status === "active";
          const chapterCount = track.bookIds.reduce(
            (sum, id) => sum + bookStats(academyBooks.find((b) => b.id === id) ?? academyBooks[0]).chapters,
            0
          );
          const isLastStudied = track.id === lastStudiedTrackId || (!lastStudiedTrackId && track.id === selectedTrackId);
          const currentTab = expandedSection[track.id] || "none";

          return (
            <Card
              key={track.id}
              className={`overflow-hidden border p-3.5 sm:p-4 text-left transition-all ${
                available
                  ? "border-border bg-card shadow-2xs"
                  : "border-amber-500/30 bg-gradient-to-br from-amber-50/50 via-card to-card dark:from-amber-950/20"
              }`}
            >
              {/* Card Top Row: Title, Status & Study Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base sm:text-lg font-black tracking-tight">{track.title}</h2>
                    {available ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-2.5 w-2.5" /> Ready
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[9px] font-bold text-amber-700 dark:text-amber-300">
                        <Clock className="h-2.5 w-2.5" /> Series in progress
                      </span>
                    )}
                    {isLastStudied && available && (
                      <span className="rounded-full bg-primary/10 border border-primary/20 px-2 py-0.5 text-[9px] font-bold text-primary">
                        Active Track
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                    {track.tagline}
                  </p>
                </div>

                {/* Primary Action Button */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectExam(track.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground shadow-2xs hover:bg-primary/90 transition-all"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{available ? "Study Chapters" : "View Track"}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Action Bar inside the same card: Quick Toggles */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-2.5 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  {/* Toggle Syllabus */}
                  <button
                    type="button"
                    onClick={() => toggleSection(track.id, "syllabus")}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                      currentTab === "syllabus"
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <ClipboardList className="h-3 w-3" />
                    <span>Syllabus ({track.papers.length} Papers)</span>
                    {currentTab === "syllabus" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </button>

                  {/* Toggle YouTube Classes */}
                  <button
                    type="button"
                    onClick={() => toggleSection(track.id, "videos")}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                      currentTab === "videos"
                        ? "bg-red-600 text-white shadow-2xs"
                        : "border border-red-200 bg-red-50/60 text-red-700 hover:bg-red-100 dark:border-red-950 dark:bg-red-950/30 dark:text-red-300"
                    }`}
                  >
                    <Youtube className="h-3.5 w-3.5" />
                    <span>YouTube Classes</span>
                    {currentTab === "videos" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </button>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span>{available ? `${chapterCount} Chapters` : "In Progress"}</span>
                  <span>•</span>
                  <span>{track.papers.length} Exam Papers</span>
                </div>
              </div>

              {/* ── EXPANDABLE IN-CARD SECTION: SYLLABUS ── */}
              {currentTab === "syllabus" && (
                <div className="mt-3 rounded-xl border border-border bg-muted/30 p-3 space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-foreground">
                      Official Postal Exam Syllabus Breakdown
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectExam(track.id)}
                      className="text-[11px] font-bold text-primary hover:underline"
                    >
                      Open Full Exam Home →
                    </button>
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

              {/* ── EXPANDABLE IN-CARD SECTION: YOUTUBE CLASSES ── */}
              {currentTab === "videos" && (
                <div className="mt-3 rounded-xl border border-red-200/80 bg-red-50/30 dark:border-red-950/60 dark:bg-red-950/20 p-3 space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Youtube className="h-4 w-4 text-red-600" />
                      <span className="text-xs font-black uppercase tracking-wider text-foreground">
                        YouTube Classes Mapped By Syllabus Topics
                      </span>
                    </div>
                    <a
                      href="https://www.youtube.com/@postofficecoaching"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 hover:underline"
                    >
                      Channel <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <p className="text-[10px] text-muted-foreground leading-normal">
                    Free classes from Postoffice Coaching channel, systematically organized unit-by-unit so every topic has a dedicated video class:
                  </p>

                  <div className="grid gap-2 sm:grid-cols-2 max-h-72 overflow-y-auto dak-scroll pr-1">
                    {videoUnits.slice(0, 6).map((unit) => {
                      const unitVideos = videoClasses.filter((v) => v.unitId === unit.id);
                      return (
                        <div key={unit.id} className="rounded-lg border border-border bg-card p-2 text-left">
                          <div className="flex items-center justify-between text-[11px] font-bold text-foreground">
                            <span className="truncate">{unit.label}</span>
                            <span className="shrink-0 text-[9px] text-muted-foreground">{unit.source}</span>
                          </div>

                          <div className="mt-1.5 space-y-1">
                            {unitVideos.slice(0, 2).map((vid) => (
                              <a
                                key={vid.videoId}
                                href={`https://www.youtube.com/watch?v=${vid.videoId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-between gap-1.5 rounded border border-border/50 bg-muted/20 p-1.5 text-[10px] hover:border-red-400 hover:bg-red-50/50 dark:hover:bg-red-950/30 transition-all"
                              >
                                <div className="min-w-0 flex-1 flex items-center gap-1.5">
                                  <Play className="h-2.5 w-2.5 shrink-0 text-red-600 group-hover:scale-110 transition-transform" />
                                  <span className="truncate font-medium text-foreground">
                                    Cl {vid.classNumber}: {vid.title}
                                  </span>
                                </div>
                                <span className="shrink-0 font-mono text-[9px] text-muted-foreground">
                                  {vid.duration}
                                </span>
                              </a>
                            ))}
                          </div>
                        </div>
                      );
                    })}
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
