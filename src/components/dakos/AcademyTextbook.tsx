"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BookOpen, CheckCircle2, FileText, GraduationCap, ListTree, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listTextDocuments, type TextDocument } from "@/lib/text-catalog";

type StudyRule = { ruleNumber?: string; ruleText?: string; plainExplanation?: string; source?: string };
type PYQ = { year?: number; examCode?: string; question?: string; options?: string[]; answer?: string; explanation?: string; source?: string };
type Chapter = {
  chapterNumber?: number;
  subject?: string;
  syllabusTopic?: string;
  beginnerExplanation?: string;
  detailedExplanation?: string;
  whyThisTopicExists?: string;
  realPostalExample?: string;
  importantRules?: StudyRule[];
  examFocus?: string[];
  pyqs?: PYQ[];
  memoryTricks?: string[];
  oneMinuteRevision?: string;
  visualWorkflow?: string | string[];
};

function parseChapter(document: TextDocument): Chapter {
  try {
    return JSON.parse(document.contentText) as Chapter;
  } catch {
    return {};
  }
}

function topicTitle(document: TextDocument) {
  return parseChapter(document).syllabusTopic || document.title;
}

function SourceStatus({ document }: { document: TextDocument }) {
  return document.verificationStatus === "source_declared"
    ? <Badge variant="outline" className="gap-1 text-emerald-700 dark:text-emerald-400"><CheckCircle2 className="h-3 w-3" /> Source declared</Badge>
    : <Badge variant="outline" className="gap-1 text-amber-700 dark:text-amber-400"><ShieldAlert className="h-3 w-3" /> Needs verification</Badge>;
}

function TopicList({ chapters, onOpen }: { chapters: TextDocument[]; onOpen: (chapter: TextDocument) => void }) {
  const groups = useMemo(() => {
    return chapters.reduce<Record<string, TextDocument[]>>((result, document) => {
      const group = parseChapter(document).subject || "Study materials";
      result[group] = [...(result[group] || []), document];
      return result;
    }, {});
  }, [chapters]);

  return <section className="mx-auto max-w-5xl space-y-6">
    <header className="rounded-2xl border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2"><Badge>Digital Postal Academy</Badge><Badge variant="outline">MTS + Mail Guard + Postman</Badge></div>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">Common Paper I</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">Choose one topic to study. Each chapter opens as an independent textbook page with its teaching material, related PYQs, quick revision, and declared source references.</p>
    </header>

    <div className="rounded-xl border border-dashed bg-muted/20 p-4 text-sm text-muted-foreground"><p className="font-semibold text-foreground">Study flow</p><p className="mt-1">Topic list → standalone topic page → Back to Study Materials. There is no automatic next topic.</p></div>

    {Object.entries(groups).map(([subject, topics]) => <section key={subject} className="space-y-3"><div className="flex items-center gap-2"><ListTree className="h-4 w-4 text-primary" /><h2 className="font-semibold">{subject}</h2><Badge variant="outline">{topics.length} topics</Badge></div><div className="overflow-hidden rounded-xl border bg-card">{topics.map((topic) => { const chapter = parseChapter(topic); return <button key={topic.id} onClick={() => onOpen(topic)} className="flex w-full items-center gap-3 border-b p-4 text-left last:border-b-0 hover:bg-muted/50"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10 text-sm font-bold text-primary">{String(chapter.chapterNumber || "—").padStart(2, "0")}</span><span className="min-w-0 flex-1"><span className="block font-medium">{topicTitle(topic)}</span><span className="mt-1 block truncate text-xs text-muted-foreground">{topic.sourceReference}</span></span><SourceStatus document={topic} /></button>; })}</div></section>)}
  </section>;
}

function TopicPage({ document, onBack }: { document: TextDocument; onBack: () => void }) {
  const chapter = parseChapter(document);
  const workflow = Array.isArray(chapter.visualWorkflow) ? chapter.visualWorkflow : chapter.visualWorkflow ? [chapter.visualWorkflow] : [];
  return <article className="mx-auto max-w-4xl space-y-6 pb-10">
    <Button variant="ghost" onClick={onBack} className="gap-2 px-0"><ArrowLeft className="h-4 w-4" /> Back to Study Materials</Button>
    <header className="rounded-2xl border bg-card p-5 sm:p-7"><div className="flex flex-wrap items-center gap-2"><Badge>Common Paper I</Badge><SourceStatus document={document} /></div><p className="mt-4 text-sm font-medium text-primary">Topic {String(chapter.chapterNumber || "—").padStart(2, "0")}</p><h1 className="mt-1 text-2xl font-bold sm:text-3xl">{topicTitle(document)}</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">{chapter.beginnerExplanation || "This topic is available as a backend-owned study record."}</p></header>

    {chapter.whyThisTopicExists && <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Why this topic matters</h2><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">{chapter.whyThisTopicExists}</p></section>}
    {chapter.detailedExplanation && <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Detailed explanation</h2><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">{chapter.detailedExplanation}</p></section>}
    {chapter.realPostalExample && <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Postal example</h2><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">{chapter.realPostalExample}</p></section>}
    {workflow.length > 0 && <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Workflow</h2><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">{workflow.map((step, index) => <li key={`${step}-${index}`}>{step}</li>)}</ol></section>}
    {chapter.importantRules?.length ? <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Important official points</h2><div className="mt-4 space-y-4">{chapter.importantRules.map((rule, index) => <div key={`${rule.ruleNumber}-${index}`} className="rounded-lg border bg-muted/20 p-4"><p className="font-medium">{rule.ruleNumber || "Source note"}</p><p className="mt-2 text-sm leading-6">{rule.ruleText}</p>{rule.plainExplanation && <p className="mt-3 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">In simple terms: </strong>{rule.plainExplanation}</p>}{rule.source && <p className="mt-3 text-xs text-muted-foreground">Declared source: {rule.source}</p>}</div>)}</div></section> : null}
    {chapter.examFocus?.length ? <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Exam focus</h2><ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">{chapter.examFocus.map((point, index) => <li key={`${point}-${index}`} className="flex gap-2"><CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" />{point}</li>)}</ul></section> : null}
    {chapter.pyqs?.length ? <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Related PYQs</h2><div className="mt-4 space-y-4">{chapter.pyqs.map((pyq, index) => <div key={`${pyq.question}-${index}`} className="rounded-lg border p-4"><p className="text-xs text-muted-foreground">{pyq.examCode || "Exam"}{pyq.year ? ` · ${pyq.year}` : ""}</p><p className="mt-2 font-medium">{pyq.question}</p>{pyq.options?.length ? <ul className="mt-3 space-y-1 text-sm text-muted-foreground">{pyq.options.map((option, optionIndex) => <li key={`${option}-${optionIndex}`}>{option}</li>)}</ul> : null}{pyq.answer && <p className="mt-3 text-sm"><strong>Answer: </strong>{pyq.answer}</p>}{pyq.explanation && <p className="mt-2 text-sm leading-6 text-muted-foreground">{pyq.explanation}</p>}</div>)}</div></section> : null}
    {chapter.memoryTricks?.length ? <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Memory aids</h2><ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">{chapter.memoryTricks.map((tip, index) => <li key={`${tip}-${index}`}>• {tip}</li>)}</ul></section> : null}
    {chapter.oneMinuteRevision && <section className="rounded-xl border border-primary/30 bg-primary/5 p-5"><h2 className="font-semibold">Quick revision</h2><p className="mt-3 whitespace-pre-wrap text-sm leading-7">{chapter.oneMinuteRevision}</p></section>}
    <section className="rounded-xl border bg-card p-5"><div className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /><h2 className="font-semibold">Official source reference</h2></div><p className="mt-3 text-sm text-muted-foreground">{document.sourceReference}</p><p className="mt-2 text-xs text-muted-foreground">This study material is retained in the Go Memory Brain with its declared source context. Confirm details against the original official document when an individual rule or operational decision depends on it.</p></section>
    <Button variant="outline" onClick={onBack} className="gap-2"><ArrowLeft className="h-4 w-4" /> Back to Study Materials</Button>
  </article>;
}

export default function AcademyTextbook() {
  const [chapters, setChapters] = useState<TextDocument[]>([]);
  const [selected, setSelected] = useState<TextDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => { void listTextDocuments({ module: "academyChapters", limit: 100 }).then((result) => setChapters(result.items)).catch((cause) => setError(cause instanceof Error ? cause.message : "Unable to load Academy study material.")).finally(() => setLoading(false)); }, []);
  if (loading) return <div className="py-12 text-center text-sm text-muted-foreground">Loading Academy study material from the Memory Brain…</div>;
  if (error) return <div className="mx-auto max-w-4xl rounded-xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm"><div className="flex gap-3"><ShieldAlert className="h-5 w-5 shrink-0" /><div><p className="font-semibold">Academy material is not available from the backend yet.</p><p className="mt-1 text-muted-foreground">{error}</p></div></div></div>;
  if (selected) return <TopicPage document={selected} onBack={() => setSelected(null)} />;
  return <TopicList chapters={chapters} onOpen={setSelected} />;
}
