"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileText,
  Library,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { academyApi, type AcademyTopic, type TopicDetail } from "@/lib/academy";
import { postalManuals, type PostalManual } from "@/data/postalData";

/* ─────────────────────────────────────────────────────────────────────
 * Manuals & Guides — the second Academy lens on the same content.
 *
 *   · Study Material = syllabus-scoped only, exam-focused
 *   · Manuals & Guides = the complete official text, browsable as books,
 *     with an EXAM tag marking exactly which sections Study Material
 *     already covers
 * ───────────────────────────────────────────────────────────────────── */

export const academyManualsLensDescription =
  "The complete official text, browsable as books. The EXAM tag marks exactly which sections the syllabus-scoped Study Material already covers.";

/* Frontend manual catalog id → backend source document id */
const BACKEND_SOURCE_BY_MANUAL: Record<string, string> = {
  "po-guide-part-1": "po-guide-part-i",
  "postal-manual-vol-v": "postal-manual-v",
  "postal-manual-vol-vi": "postal-manual-vi-iii",
  "postal-manual-vol-vii": "postal-manual-vii",
};

const categoryColors: Record<PostalManual["category"], string> = {
  "PO Guide": "bg-red-500/10 text-red-700 dark:text-red-300",
  "Postal Manual": "bg-orange-500/10 text-orange-700 dark:text-orange-300",
  "IT & Modernization": "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "Rules & Acts": "bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

type ExtractState =
  | { status: "loading" }
  | { status: "ready"; text: string; sourceReference?: string }
  | { status: "error"; message: string };

export default function AcademyManualsLibrary({
  topics,
  onOpenTopic,
}: {
  topics: AcademyTopic[];
  onOpenTopic: (topic: AcademyTopic) => void;
}) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);
  const [extracts, setExtracts] = useState<Record<string, ExtractState>>({});
  const requestedRef = useRef<Set<string>>(new Set());

  /* Group the syllabus-mapped topics under their source manual, in
   * backend source order (paper, then topic sort). */
  const topicsBySource = useMemo(() => {
    const map = new Map<string, AcademyTopic[]>();
    for (const topic of topics) {
      const source = topic.sourceDocumentId;
      if (!source) continue;
      const list = map.get(source) ?? [];
      list.push(topic);
      map.set(source, list);
    }
    for (const list of map.values()) {
      list.sort((a, b) =>
        a.paperId === b.paperId ? a.sortOrder - b.sortOrder : a.paperId.localeCompare(b.paperId)
      );
    }
    return map;
  }, [topics]);

  const manuals = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return postalManuals;
    return postalManuals.filter(
      (m) =>
        m.title.toLowerCase().includes(query) ||
        m.description.toLowerCase().includes(query) ||
        m.shortTitle.toLowerCase().includes(query) ||
        m.sections.some(
          (s) =>
            s.name.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)
        )
    );
  }, [search]);

  const selected = selectedId ? postalManuals.find((m) => m.id === selectedId) ?? null : null;
  const selectedSource = selected ? BACKEND_SOURCE_BY_MANUAL[selected.id] : undefined;
  const selectedTopics = selectedSource ? topicsBySource.get(selectedSource) ?? [] : [];

  /* Lazy-load the official extract for one section when it is expanded.
   * A ref guards the in-flight request so the effect body runs once per
   * topic — the state updates themselves are idempotent. */
  useEffect(() => {
    if (!expandedTopicId || requestedRef.current.has(expandedTopicId)) return;
    const topicId = expandedTopicId;
    requestedRef.current.add(topicId);
    setExtracts((prev) => ({ ...prev, [topicId]: { status: "loading" } }));
    academyApi
      .getTopic(topicId)
      .then((detail: TopicDetail) => {
        setExtracts((prev) => ({
          ...prev,
          [topicId]: {
            status: "ready",
            text: detail.studyMaterial?.officialExtract ?? "",
            sourceReference: detail.studyMaterial?.extractSourceReference,
          },
        }));
      })
      .catch((cause: unknown) => {
        setExtracts((prev) => ({
          ...prev,
          [topicId]: {
            status: "error",
            message: cause instanceof Error ? cause.message : "Unable to load this section.",
          },
        }));
      });
  }, [expandedTopicId]);

  const examSectionsTotal = useMemo(
    () =>
      postalManuals.reduce(
        (sum, m) => sum + (topicsBySource.get(BACKEND_SOURCE_BY_MANUAL[m.id] ?? "")?.length ?? 0),
        0
      ),
    [topicsBySource]
  );
  const loadedBooks = postalManuals.filter(
    (m) => (topicsBySource.get(BACKEND_SOURCE_BY_MANUAL[m.id] ?? "")?.length ?? 0) > 0
  ).length;

  /* ── Library (bookshelf) view ─────────────────────────────────────── */

  if (!selected) {
    return (
      <div className="space-y-4">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]">
                <Library className="h-3.5 w-3.5" /> Official bookshelf
              </div>
              <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Manuals &amp; Guides</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-amber-50/90">{academyManualsLensDescription}</p>
              <p className="mt-2 max-w-2xl text-xs leading-5 text-amber-50/75">
                Study Material stays syllabus-scoped and exam-focused. This shelf shows each book as a whole —
                sections outside the current syllabus are listed without an EXAM tag.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:w-80">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-50/75">Books</p>
                <p className="mt-1 text-xl font-black">{postalManuals.length}</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-50/75">With text</p>
                <p className="mt-1 text-xl font-black">{loadedBooks}</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-50/75">EXAM sections</p>
                <p className="mt-1 text-xl font-black">{examSectionsTotal}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search manuals and sections — e.g. 'registration', 'definitions', 'RMS'"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-11 pl-10 text-sm"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {manuals.map((manual) => {
            const source = BACKEND_SOURCE_BY_MANUAL[manual.id];
            const covered = source ? topicsBySource.get(source) ?? [] : [];
            return (
              <button
                key={manual.id}
                type="button"
                onClick={() => setSelectedId(manual.id)}
                className="group rounded-3xl border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-amber-500 to-red-600 text-white shadow-md">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary" className={categoryColors[manual.category]}>
                    {manual.category}
                  </Badge>
                </div>
                <h2 className="mt-5 text-lg font-extrabold leading-6">{manual.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground">{manual.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                  <span className="rounded-lg border px-2 py-1">{manual.sections.length} sections</span>
                  <span className="rounded-lg border px-2 py-1">{manual.lastUpdated}</span>
                  {covered.length > 0 ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1 font-bold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="h-3 w-3" /> {covered.length} EXAM section{covered.length > 1 ? "s" : ""}
                    </span>
                  ) : (
                    <span className="rounded-lg border border-dashed px-2 py-1">Outline only</span>
                  )}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                  Browse book <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>

        {manuals.length === 0 && (
          <Card className="p-8 text-center text-sm text-muted-foreground">
            No manual matches this search.
          </Card>
        )}

        <p className="px-1 text-[10px] leading-4 text-muted-foreground">
          Outline-only books show their table of contents; the complete source text appears section by
          section only after it is reviewed against the first-party manual. Nothing is paraphrased or
          summarised here.
        </p>
      </div>
    );
  }

  /* ── One book: complete official text, EXAM-tagged sections ──────── */

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => {
          setSelectedId(null);
          setExpandedTopicId(null);
        }}
        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
      >
        <ChevronRight className="h-3.5 w-3.5 rotate-180" /> All manuals
      </button>

      <div className="overflow-hidden rounded-[2rem] border bg-card shadow-sm">
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-100">
                <BookOpen className="h-3.5 w-3.5" /> {selected.category}
              </div>
              <h1 className="mt-3 text-3xl font-black tracking-tight">{selected.title}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-200/85">{selected.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:w-64">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-50/75">Sections</p>
                <p className="mt-1 text-xl font-black">{selected.sections.length}</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-50/75">EXAM covered</p>
                <p className="mt-1 text-xl font-black">{selectedTopics.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedTopics.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <FileText className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-extrabold">Official text — sections in the exam syllabus</h2>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              {selectedTopics.length} EXAM
            </span>
          </div>
          {selectedTopics.map((topic) => {
            const expanded = expandedTopicId === topic.id;
            const extract = extracts[topic.id];
            return (
              <Card key={topic.id} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedTopicId(expanded ? null : topic.id)}
                  className="flex w-full items-start gap-3 p-4 text-left transition hover:bg-muted/30"
                >
                  <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-sm font-black text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        EXAM
                      </span>
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                        {topic.sourceSection ?? topic.sectionLabel}
                      </p>
                    </div>
                    <h3 className="mt-1 font-bold leading-5">{topic.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">{topic.syllabusText}</p>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`}
                  />
                </button>

                {expanded && (
                  <div className="border-t border-border bg-muted/20 p-4">
                    {extract?.status === "loading" && (
                      <p className="text-sm text-muted-foreground">Loading the official extract from the study backend…</p>
                    )}
                    {extract?.status === "error" && (
                      <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-900 dark:text-red-100">
                        {extract.message}
                      </p>
                    )}
                    {extract?.status === "ready" && (
                      <div className="space-y-3">
                        {extract.text ? (
                          <pre className="max-h-[420px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-amber-50/30 p-4 font-mono text-[12px] leading-6 text-slate-800 dark:border-slate-800 dark:from-slate-950 dark:via-slate-950 dark:to-amber-950/20 dark:text-slate-200">
                            {extract.text}
                          </pre>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            The official text for this section is not yet published. Nothing is substituted for it.
                          </p>
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-[10px] text-muted-foreground">
                            {extract.sourceReference ?? topic.sourceLabel}
                            {topic.sourcePageReference ? ` · ${topic.sourcePageReference}` : ""}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenTopic(topic)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-foreground px-3.5 py-2 text-xs font-bold text-background transition hover:opacity-90"
                          >
                            Open in Study Material <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                    {!extract && <p className="text-sm text-muted-foreground">Loading…</p>}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <BookOpen className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-extrabold text-muted-foreground">
            Rest of the book — not in the current exam syllabus
          </h2>
        </div>
        {selected.sections.map((section) => (
          <div
            key={section.name}
            className="flex items-start gap-3 rounded-2xl border border-dashed bg-card p-4"
          >
            <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-muted text-[10px] font-black text-muted-foreground">
              —
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-5">{section.name}</h3>
              <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{section.description}</p>
            </div>
          </div>
        ))}
        <p className="px-1 text-[10px] leading-4 text-muted-foreground">
          These outline rows come from the manual&apos;s own table of sections. Their full source text is not
          loaded for the current exam path, so no EXAM tag is shown — Study Material intentionally covers only
          the syllabus-scoped sections above.
        </p>
      </div>
    </div>
  );
}
