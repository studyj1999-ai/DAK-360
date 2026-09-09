"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  FileText,
  GraduationCap,
  Library,
  LockKeyhole,
  Medal,
  NotebookPen,
  Sparkles,
  Target,
  Timer,
} from "lucide-react";
import { academyApi, type AcademyExam, type AcademyPaper, type AcademyTopic, type TopicDetail, type AcademyQuestion } from "@/lib/academy";
import { AcademyBookIndex } from "@/components/dakos/AcademyBookIndex";
import AcademyManualsLibrary, { academyManualsLensDescription } from "@/components/dakos/AcademyManualsLibrary";
import { AcademySyllabusSheet } from "@/components/dakos/AcademySyllabusSheet";
import { AcademyTextbookReader } from "@/components/dakos/AcademyTextbookReader";

type View = "exams" | "examHome" | "syllabus" | "materials" | "manuals" | "books" | "topic" | "questions";

const examPalette = [
  "from-rose-600 via-red-500 to-orange-400",
  "from-indigo-600 via-violet-600 to-fuchsia-500",
  "from-slate-700 via-slate-600 to-slate-500",
];

function Stat({ label, value, icon: Icon }: { label: string; value: string | number; icon: typeof Timer }) {
  return <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm"><div className="flex items-center gap-1.5 text-white/75"><Icon className="h-3.5 w-3.5" /><span className="text-[10px] font-bold uppercase tracking-[0.12em]">{label}</span></div><div className="mt-1 text-xl font-black tracking-tight text-white">{value}</div></div>;
}

export const academyWorkspaceStudyMaterialDescription = "Each topic opens as a focused reader with complete official source text in syllabus order. No assistant explanation, coaching note, revision widget, or practice block is shown in the reader.";
export const academyWorkspacePyqDescription = "Verified PYQs remain separate from the source reader and retain their actual source reference. No self-authored practice question is presented as a PYQ.";

export default function AcademyWorkspace() {
  const [view, setView] = useState<View>("exams");
  const [exams, setExams] = useState<AcademyExam[]>([]);
  const [exam, setExam] = useState<AcademyExam | null>(null);
  const [papers, setPapers] = useState<AcademyPaper[]>([]);
  const [topics, setTopics] = useState<AcademyTopic[]>([]);
  const [syllabusTopics, setSyllabusTopics] = useState<AcademyTopic[]>([]);
  const [paper, setPaper] = useState<AcademyPaper | null>(null);
  const [topicDetail, setTopicDetail] = useState<TopicDetail | null>(null);
  const [allTopics, setAllTopics] = useState<AcademyTopic[] | null>(null);
  const [topicOrigin, setTopicOrigin] = useState<"books" | "manuals">("books");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    academyApi.listExams().then(setExams).catch((cause) => setError(cause instanceof Error ? cause.message : "Unable to load Academy.")).finally(() => setLoading(false));
  }, []);

  const activePapers = useMemo(() => papers.filter((entry) => entry.contentStatus === "ready"), [papers]);

  async function openExam(entry: AcademyExam) {
    if (entry.status !== "active") return;
    setLoading(true); setError("");
    try {
      const data = await academyApi.getExam(entry.code);
      setExam(data.exam); setPapers(data.papers); setView("examHome");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to open this exam."); }
    finally { setLoading(false); }
  }

  async function loadTopics(nextPaper: AcademyPaper) {
    if (!exam) return;
    setLoading(true); setError("");
    try {
      const data = await academyApi.getSyllabus(exam.code, nextPaper.code);
      setPaper(nextPaper); setTopics(data.topics); setView("books");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to load syllabus topics."); }
    finally { setLoading(false); }
  }

  async function openSyllabus() {
    if (!exam) return;
    setLoading(true); setError("");
    try {
      const data = await academyApi.getSyllabus(exam.code);
      setSyllabusTopics(data.topics); setView("syllabus");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to load the syllabus copy."); }
    finally { setLoading(false); }
  }

  async function openTopic(topic: AcademyTopic, origin: "books" | "manuals" = "books") {
    setLoading(true); setError("");
    try { setTopicOrigin(origin); setTopicDetail(await academyApi.getTopic(topic.id)); setView("topic"); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to load study material."); }
    finally { setLoading(false); }
  }

  async function openManuals() {
    if (allTopics) { setView("manuals"); return; }
    setLoading(true); setError("");
    try { setAllTopics(await academyApi.listTopics()); setView("manuals"); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to load the manuals shelf."); }
    finally { setLoading(false); }
  }

  const back = () => {
    if (view === "examHome") setView("exams");
    else if (view === "syllabus" || view === "materials" || view === "questions") setView("examHome");
    else if (view === "manuals") setView("examHome");
    else if (view === "books") setView("materials");
    else if (view === "topic") setView(topicOrigin === "manuals" ? "manuals" : "books");
  };

  if (loading && !exams.length) return <div className="rounded-3xl border bg-card p-8 text-sm text-muted-foreground">Loading Academy from the Go study backend…</div>;

  return <section className="mx-auto max-w-6xl space-y-5 pb-8">
    {view !== "exams" && <button onClick={back} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"><ArrowLeft className="h-3.5 w-3.5" /> Back</button>}
    {error && <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-900 dark:text-red-100"><strong>Academy data is unavailable.</strong><p className="mt-1 opacity-85">{error}</p></div>}

    {view === "exams" && <ExamList exams={exams} onOpen={openExam} />}
    {view === "examHome" && exam && <ExamHome exam={exam} papers={papers} onOpen={(next) => next === "syllabus" ? void openSyllabus() : next === "manuals" ? void openManuals() : setView(next)} />}
    {view === "syllabus" && exam && <AcademySyllabusSheet exam={exam} papers={papers} topics={syllabusTopics} />}
    {view === "materials" && <MaterialPapers papers={activePapers} onSelect={loadTopics} />}
    {view === "manuals" && allTopics && <AcademyManualsLibrary topics={allTopics} onOpenTopic={(topic) => openTopic(topic, "manuals")} />}
    {view === "books" && paper && <AcademyBookIndex paper={paper} topics={topics} onSelect={openTopic} />}
    {view === "topic" && topicDetail && <AcademyTextbookReader detail={topicDetail} />}
    {view === "questions" && <QuestionsView />}
    {loading && <div className="fixed inset-0 z-50 grid place-items-center bg-background/55 backdrop-blur-sm"><div className="rounded-2xl border bg-card px-5 py-3 text-sm font-semibold shadow-xl">Loading source-backed Academy content…</div></div>}
  </section>;
}

function ExamList({ exams, onOpen }: { exams: AcademyExam[]; onOpen: (exam: AcademyExam) => void }) {
  return <>
    <div className="relative overflow-hidden rounded-[2rem] border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-orange-50 p-6 shadow-sm dark:border-rose-900/40 dark:from-rose-950/35 dark:via-background dark:to-orange-950/25 sm:p-8"><div className="absolute -right-12 -top-14 h-48 w-48 rounded-full bg-orange-400/20 blur-3xl" /><div className="relative max-w-2xl"><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"><Sparkles className="h-3.5 w-3.5" /> Exam Academy</div><h1 className="text-3xl font-black tracking-tight sm:text-4xl">Choose your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-orange-500">postal exam</span>.</h1><p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">Start with one exam journey. Every active topic is mapped to the official syllabus and its source manual before the study reader is published.</p></div></div>
    <div className="grid gap-4 md:grid-cols-3">{exams.map((entry, index) => <button key={entry.id} disabled={entry.status !== "active"} onClick={() => onOpen(entry)} className={`group relative overflow-hidden rounded-3xl border p-5 text-left transition ${entry.status === "active" ? "border-border bg-card shadow-sm hover:-translate-y-0.5 hover:shadow-lg" : "cursor-not-allowed border-dashed bg-muted/40 opacity-80"}`}><div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${examPalette[index % examPalette.length]}`} /><div className="flex items-start justify-between gap-3"><div className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${examPalette[index % examPalette.length]} text-white shadow-md`}><GraduationCap className="h-5 w-5" /></div>{entry.status === "active" ? <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Active</span> : <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"><LockKeyhole className="h-3 w-3" /> Coming soon</span>}</div><h2 className="mt-6 text-lg font-extrabold">{entry.title}</h2><p className="mt-2 min-h-10 text-sm leading-5 text-muted-foreground">{entry.subtitle}</p>{entry.status === "active" ? <div className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-primary">Open exam <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></div> : <div className="mt-6 text-xs font-semibold text-muted-foreground">Planned after the active exam is complete</div>}</button>)}</div>
  </>;
}

function ExamHome({ exam, papers, onOpen }: { exam: AcademyExam; papers: AcademyPaper[]; onOpen: (view: View) => void }) {
  const paperI = papers.find((entry) => entry.code === "PAPER_I");
  const paperII = papers.find((entry) => entry.code === "PAPER_II");
  return <><div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 p-6 text-white shadow-xl sm:p-8"><div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between"><div><div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-100"><Medal className="h-3.5 w-3.5" /> Active exam</div><h1 className="mt-4 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">{exam.title}</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100/80">One exam path. Paper I is common; Paper II is available for Postman and Mail Guard. Study only what the uploaded syllabus asks for.</p></div><div className="grid grid-cols-2 gap-2 sm:w-64"><Stat label="Papers" value={papers.length} icon={FileText} /><Stat label="Source mapped" value="Yes" icon={CheckCircle2} /></div></div></div><div className="grid gap-4 md:grid-cols-2"><ActionCard icon={ClipboardList} title="Syllabus Copy" description="Colorful exam brief with marks, duration, source books, and exact syllabus topics." accent="from-red-500 to-orange-500" onClick={() => onOpen("syllabus")} /><ActionCard icon={BookOpen} title="Study Material" description="Paper I or II → Book / Volume → complete official textbook chapter." accent="from-indigo-500 to-violet-600" onClick={() => onOpen("materials")} /><ActionCard icon={Library} title="Manuals &amp; Guides" description={academyManualsLensDescription} accent="from-amber-500 to-red-600" onClick={() => onOpen("manuals")} /><ActionCard icon={NotebookPen} title="Verified PYQs" description={academyWorkspacePyqDescription} accent="from-emerald-500 to-teal-600" onClick={() => onOpen("questions")} /></div><div className="grid gap-3 sm:grid-cols-2">{[paperI, paperII].filter(Boolean).map((entry) => <div key={entry!.id} className="rounded-2xl border bg-card p-4"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">{entry!.code.replace("_", " ")}</p><h2 className="mt-1 font-bold">{entry!.title.replace(/^Paper (I|II) — /, "")}</h2><p className="mt-2 text-xs text-muted-foreground">{entry!.eligibilityNote}</p><div className="mt-3 flex gap-2 text-xs"><span className="rounded-lg bg-muted px-2 py-1"><Clock3 className="mr-1 inline h-3 w-3" />{entry!.durationMinutes} min</span><span className="rounded-lg bg-muted px-2 py-1">{entry!.maximumMarks} marks</span><span className="rounded-lg bg-muted px-2 py-1">{entry!.questionCount} Qs</span></div></div>)}</div></>;
}

function ActionCard({ icon: Icon, title, description, accent, onClick }: { icon: typeof BookOpen; title: string; description: string; accent: string; onClick: () => void }) { return <button onClick={onClick} className="group rounded-3xl border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"><div className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-md`}><Icon className="h-5 w-5" /></div><h2 className="mt-5 text-lg font-extrabold">{title}</h2><p className="mt-2 text-sm leading-5 text-muted-foreground">{description}</p><span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary">Open <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></button>; }

function SyllabusCopy({ exam, papers, onPaperTopics }: { exam: AcademyExam; papers: AcademyPaper[]; onPaperTopics: (paper: AcademyPaper) => void }) { return <><div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-600 via-red-600 to-orange-500 p-6 text-white shadow-xl sm:p-8"><div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><div><div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]"><FileText className="h-3.5 w-3.5" /> Official syllabus copy</div><h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">{exam.title}</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">Exact topic wording is preserved from the uploaded syllabus. The source-book mapping below shows where each study reader will obtain its official extract.</p></div><div className="grid grid-cols-2 gap-2 sm:w-72"><Stat label="Papers" value={papers.length} icon={FileText} /><Stat label="Exam path" value="4" icon={Target} /></div></div></div><div className="grid gap-4">{papers.map((entry, index) => <article key={entry.id} className="relative overflow-hidden rounded-3xl border bg-card p-5 shadow-sm"><div className={`absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b ${index === 0 ? "from-red-500 to-orange-400" : index === 1 ? "from-indigo-500 to-violet-500" : "from-slate-400 to-slate-600"}`} /><div className="ml-2 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em]">{entry.code.replace("_", " ")}</span>{entry.contentStatus === "requirements_only" && <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-700 dark:text-amber-300">Requirement shown · study content later</span>}</div><h2 className="mt-3 text-xl font-black">{entry.title}</h2><p className="mt-1 text-sm text-muted-foreground">{entry.eligibilityNote}</p><div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground"><span className="rounded-lg border px-2 py-1"><Timer className="mr-1 inline h-3 w-3" />{entry.durationMinutes} minutes</span><span className="rounded-lg border px-2 py-1">{entry.maximumMarks} marks</span>{entry.questionCount > 0 && <span className="rounded-lg border px-2 py-1">{entry.questionCount} questions</span>}</div></div>{entry.contentStatus === "ready" ? <button onClick={() => onPaperTopics(entry)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-bold text-background transition hover:opacity-90">View syllabus topics <ChevronRight className="h-4 w-4" /></button> : <div className="inline-flex items-center gap-2 rounded-xl border border-dashed px-4 py-2.5 text-sm font-semibold text-muted-foreground"><CalendarClock className="h-4 w-4" /> Requirement only</div>}</div></article>)}</div></>;
}

function MaterialPapers({ papers, onSelect }: { papers: AcademyPaper[]; onSelect: (paper: AcademyPaper) => void }) { return <><div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">Study Material</p><h1 className="mt-1 text-3xl font-black tracking-tight">Choose a paper.</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{academyWorkspaceStudyMaterialDescription}</p></div><div className="grid gap-4 md:grid-cols-2">{papers.map((entry, index) => <button key={entry.id} onClick={() => onSelect(entry)} className="group rounded-3xl border bg-card p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"><div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${index === 0 ? "from-red-500 to-orange-500" : "from-indigo-500 to-violet-600"} text-white shadow-md`}><BookOpen className="h-5 w-5" /></div><h2 className="mt-5 text-2xl font-black">{entry.code === "PAPER_I" ? "Paper I" : "Paper II"}</h2><p className="mt-2 text-sm font-semibold text-foreground">{entry.title.replace(/^Paper (I|II) — /, "")}</p><p className="mt-2 text-sm leading-5 text-muted-foreground">{entry.eligibilityNote}</p><div className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-primary">Open topics <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></div></button>)}</div></>;
}

function TopicList({ paper, topics, onSelect }: { paper: AcademyPaper; topics: AcademyTopic[]; onSelect: (topic: AcademyTopic) => void }) { return <><div className="rounded-3xl border bg-card p-5 sm:p-6"><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">{paper.code.replace("_", " ")} · {topics.length} syllabus topics</p><h1 className="mt-1 text-2xl font-black">{paper.title.replace(/^Paper (I|II) — /, "")}</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">Open one topic at a time. Each topic retains its manual, clause or rule, and source-page mapping.</p></div><div className="grid gap-3">{topics.map((topic, index) => <button key={topic.id} onClick={() => onSelect(topic)} className="group flex items-center gap-4 rounded-2xl border bg-card p-4 text-left transition hover:border-primary/40 hover:shadow-md"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-sm font-black text-primary">{index + 1}</div><div className="min-w-0 flex-1"><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">{topic.sectionLabel}</p><h2 className="mt-0.5 font-bold">{topic.title}</h2><p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">{topic.syllabusText}</p></div><div className="hidden max-w-52 text-right text-[11px] text-muted-foreground sm:block"><div className="font-semibold text-foreground">{topic.sourceLabel}</div><div>{topic.sourceSection}</div></div><ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" /></button>)}</div></>;
}

function QuestionsView() {
  const [questions, setQuestions] = useState<AcademyQuestion[] | null>(null);
  const [topicTitles, setTopicTitles] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [qs, topics] = await Promise.all([
          academyApi.listQuestions(),
          academyApi.listTopics().catch(() => [] as AcademyTopic[]),
        ]);
        if (cancelled) return;
        const titles: Record<string, string> = {};
        for (const t of topics) titles[t.id] = t.title;
        setTopicTitles(titles);
        setQuestions(qs);
      } catch (cause) {
        if (!cancelled) setError(cause instanceof Error ? cause.message : "Unable to load the question bank.");
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const pyqCount = questions?.filter((q) => q.questionKind === "verified_pyq").length ?? 0;
  const practiceCount = questions?.filter((q) => q.questionKind !== "verified_pyq").length ?? 0;
  const grouped = useMemo(() => {
    if (!questions) return [];
    const map = new Map<string, AcademyQuestion[]>();
    for (const q of questions) {
      const list = map.get(q.topicId) ?? [];
      list.push(q);
      map.set(q.topicId, list);
    }
    return Array.from(map.entries());
  }, [questions]);

  if (error) {
    return <div className="rounded-[2rem] border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-900 dark:text-red-100"><strong>Question bank is unavailable.</strong><p className="mt-1 opacity-85">{error}</p></div>;
  }

  return <div className="space-y-4">
    <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 text-white shadow-xl sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]"><NotebookPen className="h-3.5 w-3.5" /> Question bank</div>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Source-referenced questions</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-50/85">Each question states its kind and source reference. Practice questions are generated from the official manual text — a question is labelled a PYQ only when its actual exam source is verified.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:w-64">
          <Stat label="Questions" value={questions ? questions.length : "…"} icon={NotebookPen} />
          <Stat label="Topics" value={grouped.length || "…"} icon={Target} />
        </div>
      </div>
    </div>

    {questions === null && <div className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">Loading questions from the study backend…</div>}

    {questions !== null && questions.length === 0 && (
      <div className="rounded-[2rem] border bg-card p-6 shadow-sm sm:p-8">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md"><NotebookPen className="h-5 w-5" /></div>
        <h1 className="mt-5 text-2xl font-black">Verified PYQs</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{academyWorkspacePyqDescription}</p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-dashed px-4 py-3 text-sm font-semibold text-muted-foreground"><CalendarClock className="h-4 w-4" /> A PYQ is shown only after its actual source is verified.</div>
      </div>
    )}

    {(pyqCount === 0 && practiceCount > 0) && (
      <div className="rounded-2xl border border-dashed bg-muted/40 p-4 text-sm text-muted-foreground">No verified PYQ is published yet. The {practiceCount} question{practiceCount > 1 ? "s" : ""} below are practice questions generated from official source text — each one shows its source reference.</div>
    )}

    {grouped.map(([topicId, list]) => (
      <div key={topicId} className="space-y-2">
        <div className="flex items-center gap-2 px-1">
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">{list.length} question{list.length > 1 ? "s" : ""}</span>
          <h2 className="text-sm font-bold">{topicTitles[topicId] || topicId}</h2>
        </div>
        {list.map((q) => {
          const open = !!revealed[q.id];
          const isPyq = q.questionKind === "verified_pyq";
          return <div key={q.id} className="rounded-2xl border bg-card p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${isPyq ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700 dark:text-amber-300"}`}>{isPyq ? "Verified PYQ" : "Practice"}</span>
              {q.verificationStatus === "verified" && <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">Source verified</span>}
            </div>
            <p className="mt-2.5 text-sm font-semibold leading-6">{q.questionText}</p>
            {q.sourceReference && <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Source · {q.sourceReference}</p>}
            <button onClick={() => setRevealed((r) => ({ ...r, [q.id]: !r[q.id] }))} className="mt-3 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition hover:bg-muted">{open ? <><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Hide answer</> : <>Reveal answer <ChevronRight className="h-3.5 w-3.5" /></>}</button>
            {open && <div className="mt-3 space-y-2 rounded-xl bg-muted/40 p-3">
              {q.correctAnswer && <div><div className="text-[9px] font-black uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">Answer</div><p className="mt-0.5 text-sm font-semibold leading-5">{q.correctAnswer}</p></div>}
              {q.explanation && <div><div className="text-[9px] font-black uppercase tracking-[0.14em] text-muted-foreground">Explanation</div><p className="mt-0.5 text-sm leading-5 text-muted-foreground">{q.explanation}</p></div>}
            </div>}
          </div>;
        })}
      </div>
    ))}
  </div>;
}
