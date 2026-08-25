"use client";

import { BookOpen, ExternalLink, FileText, NotebookPen, Sparkles } from "lucide-react";
import type { TopicDetail, TopicVisualBlueprint } from "@/lib/academy";

type BlueprintNode = { title: string; note?: string };
type BlueprintLayer = { label: string; description?: string; nodes: BlueprintNode[] };
type BlueprintTariffTable = { title: string; columns: string[]; rows: string[][]; note?: string };
type BlueprintData = {
  eyebrow?: string;
  introduction?: string;
  currentBoundary?: string;
  historicalBoundary?: string;
	imageUrl?: string;
	imageAlt?: string;
	officialListTitle?: string;
	officialListItems?: string[];
  tariffTables?: BlueprintTariffTable[];
  layout?: "tree";
	layers: BlueprintLayer[];
};

export const readerSectionOrder = ["source", "official", "notes", "visuals", "practice"] as const;
export const organisationReaderSectionOrder = ["official-charts", "source", "official", "notes", "supporting-visuals", "practice"] as const;

export function formatChapterNoteBody(body: string) {
  return body.replace(/^-\s+\*\*(.*?)\*\*/gm, "• $1");
}

export type ChapterFactCard = { label: string; value: string };

export function extractChapterFactCards(body: string): ChapterFactCard[] {
  return body.split("\n").flatMap((line) => {
    const match = line.match(/^(?:-|•)\s+\*\*(.+?):\*\*\s*(.+)$/);
    if (!match) return [];
    return [{ label: match[1].trim(), value: match[2].trim() }];
  });
}

function StudySource({ detail }: { detail: TopicDetail }) {
  return <div className="rounded-xl border border-amber-400/25 bg-amber-50/70 px-3 py-2 text-xs text-amber-950 dark:bg-amber-950/20 dark:text-amber-100"><div className="flex items-center gap-1.5 font-bold"><BookOpen className="h-3.5 w-3.5" /> Textbook source</div><p className="mt-1 leading-5">{detail.topic.sourceLabel}</p></div>;
}

export function decodeBlueprint(visual: TopicVisualBlueprint): BlueprintData {
	try {
		const parsed = JSON.parse(visual.visualData) as { eyebrow?: unknown; introduction?: unknown; currentBoundary?: unknown; historicalBoundary?: unknown; imageUrl?: unknown; imageAlt?: unknown; officialListTitle?: unknown; officialListItems?: unknown; tariffTables?: unknown; layout?: unknown; layers?: unknown };
    const layers = Array.isArray(parsed.layers) ? parsed.layers.flatMap((layer) => {
      if (!layer || typeof layer !== "object") return [];
      const candidate = layer as { label?: unknown; description?: unknown; nodes?: unknown };
      if (typeof candidate.label !== "string" || !Array.isArray(candidate.nodes)) return [];
      const nodes = candidate.nodes.flatMap((node): BlueprintNode[] => {
        if (typeof node === "string" && node.trim()) return [{ title: node }];
        if (node && typeof node === "object" && typeof (node as { title?: unknown }).title === "string") {
          const value = node as { title: string; note?: unknown };
          return [{ title: value.title, ...(typeof value.note === "string" ? { note: value.note } : {}) }];
        }
        return [];
      });
			return nodes.length ? [{ label: candidate.label, ...(typeof candidate.description === "string" ? { description: candidate.description } : {}), nodes }] : [];
		}) : [];
		const tariffTables = Array.isArray(parsed.tariffTables) ? parsed.tariffTables.flatMap((table) => {
			if (!table || typeof table !== "object") return [];
			const candidate = table as { title?: unknown; columns?: unknown; rows?: unknown; note?: unknown };
			if (typeof candidate.title !== "string" || !Array.isArray(candidate.columns) || !Array.isArray(candidate.rows)) return [];
			const columns = candidate.columns.filter((column): column is string => typeof column === "string" && column.trim().length > 0);
			const rows = candidate.rows.flatMap((row): string[][] => Array.isArray(row) && row.length === columns.length && row.every((cell) => typeof cell === "string") ? [row] : []);
			return columns.length && rows.length ? [{ title: candidate.title, columns, rows, ...(typeof candidate.note === "string" ? { note: candidate.note } : {}) }] : [];
		}) : [];
		return {
      ...(typeof parsed.eyebrow === "string" ? { eyebrow: parsed.eyebrow } : {}),
      ...(typeof parsed.introduction === "string" ? { introduction: parsed.introduction } : {}),
				...(typeof parsed.currentBoundary === "string" ? { currentBoundary: parsed.currentBoundary } : {}),
				...(typeof parsed.historicalBoundary === "string" ? { historicalBoundary: parsed.historicalBoundary } : {}),
				...(typeof parsed.imageUrl === "string" ? { imageUrl: parsed.imageUrl } : {}),
				...(typeof parsed.imageAlt === "string" ? { imageAlt: parsed.imageAlt } : {}),
				...(typeof parsed.officialListTitle === "string" ? { officialListTitle: parsed.officialListTitle } : {}),
				...(Array.isArray(parsed.officialListItems) ? { officialListItems: parsed.officialListItems.filter((item): item is string => typeof item === "string" && item.trim().length > 0) } : {}),
				...(tariffTables.length ? { tariffTables } : {}),
				...(parsed.layout === "tree" ? { layout: "tree" as const } : {}),
			layers,
    };
  } catch {
    return { layers: [] };
  }
}

function BlueprintDiagram({ visual }: { visual: TopicVisualBlueprint }) {
	const blueprint = decodeBlueprint(visual);
	const isTree = blueprint.layout === "tree";
	const shades = ["border-indigo-200 bg-indigo-50 text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/35 dark:text-indigo-100", "border-sky-200 bg-sky-50 text-sky-950 dark:border-sky-900 dark:bg-sky-950/35 dark:text-sky-100", "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/35 dark:text-emerald-100", "border-orange-200 bg-orange-50 text-orange-950 dark:border-orange-900 dark:bg-orange-950/35 dark:text-orange-100"];
	const nativeImageWidth = visual.id === "visual-p1-organisation-functional-units-2022-image" ? 1818 : 1755;
	if (blueprint.imageUrl) return <section className="mt-4 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm dark:border-sky-900/50 dark:bg-slate-950/15 sm:mt-5">
		<div className="border-b border-sky-100 p-3.5 dark:border-sky-900/50 sm:p-4"><div className="flex items-start gap-2.5"><div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sky-600 text-white shadow-sm"><Sparkles className="h-4 w-4" /></div><div><p className="text-[9px] font-bold uppercase tracking-[0.12em] text-sky-700 dark:text-sky-300">{blueprint.eyebrow ?? "Official chart"}</p><h2 className="mt-0.5 text-base font-black leading-5 sm:text-lg">{visual.title}</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">{blueprint.introduction ?? "Open the official chart image to inspect each label."}</p></div></div></div>
		{blueprint.officialListTitle && <div className="border-b border-sky-100 bg-slate-50/70 p-3 dark:border-sky-900/50 dark:bg-slate-950/20 sm:p-4"><h3 className="text-sm font-black">{blueprint.officialListTitle}</h3><ul className="mt-2 grid list-none gap-1.5 p-0 text-xs leading-5 text-foreground sm:grid-cols-2">{blueprint.officialListItems?.map((item, index) => <li key={item} className="rounded-lg border bg-background/80 px-2.5 py-2"><span className="mr-1 font-black text-primary">{index + 1}.</span>{item}</li>)}</ul></div>}
		{(blueprint.currentBoundary || blueprint.historicalBoundary) && <div className="border-b border-sky-100 bg-white/70 p-3 text-[11px] leading-4.5 dark:border-sky-900/50 dark:bg-slate-950/20"><div className={`rounded-lg border p-2.5 ${blueprint.currentBoundary ? "border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/20 dark:text-emerald-100" : "border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-100"}`}><p className="font-black uppercase tracking-[0.08em]">{blueprint.currentBoundary ? "Current source boundary" : "Dated chart boundary"}</p><p className="mt-1">{blueprint.currentBoundary ?? blueprint.historicalBoundary}</p></div></div>}
		<div className="border-b border-sky-100 bg-slate-950 px-3 py-2 text-[10px] text-slate-100 dark:border-sky-900/50 sm:px-4"><p className="font-black uppercase tracking-[0.1em] text-sky-200">Landscape study sheet · native source resolution</p><p className="mt-0.5 leading-4 text-slate-300">For the clearest labels, rotate your phone to landscape and swipe the sheet horizontally. Tap the chart to open the unchanged official original.</p></div>
		<a href={blueprint.imageUrl} target="_blank" rel="noreferrer" className="block bg-slate-950 p-2.5 dark:bg-black/40 sm:p-4"><div className="max-h-[78svh] overflow-auto rounded-lg border border-slate-600 bg-white shadow-inner"><img src={blueprint.imageUrl} alt={blueprint.imageAlt ?? visual.title} className="h-auto max-w-none bg-white object-contain" style={{ width: nativeImageWidth }} loading="lazy" /></div></a>
		{visual.sourceBasis && <p className="border-t border-sky-100 px-3 py-2 text-[10px] leading-4 text-muted-foreground dark:border-sky-900/50 sm:px-4">Diagram basis: {visual.sourceBasis}</p>}
	</section>;
	  if (!blueprint.layers.length && !blueprint.tariffTables?.length) return null;

  return <section className="mt-4 overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 shadow-sm dark:border-sky-900/50 dark:from-sky-950/30 dark:via-background dark:to-indigo-950/20 sm:mt-5">
    <div className="border-b border-sky-100 p-3.5 dark:border-sky-900/50 sm:p-4"><div className="flex items-start gap-2.5"><div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sky-600 text-white shadow-sm"><Sparkles className="h-4 w-4" /></div><div><p className="text-[9px] font-bold uppercase tracking-[0.12em] text-sky-700 dark:text-sky-300">{blueprint.eyebrow ?? "Visual study map"}</p><h2 className="mt-0.5 text-base font-black leading-5 sm:text-lg">{visual.title}</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">{blueprint.introduction ?? "See the relationship first, then read the source-backed chapter note."}</p></div></div></div>
		{(blueprint.currentBoundary || blueprint.historicalBoundary) && <div className="grid gap-2 border-b border-sky-100 bg-white/70 p-3 text-[11px] leading-4.5 dark:border-sky-900/50 dark:bg-slate-950/20 sm:grid-cols-2 sm:p-4">{blueprint.currentBoundary && <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/20 dark:text-emerald-100"><p className="font-black uppercase tracking-[0.08em]">Current source boundary</p><p className="mt-1">{blueprint.currentBoundary}</p></div>}{blueprint.historicalBoundary && <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-100"><p className="font-black uppercase tracking-[0.08em]">Historical textbook boundary</p><p className="mt-1">{blueprint.historicalBoundary}</p></div>}</div>}
	    <div className="space-y-3 p-3 sm:p-4">{blueprint.tariffTables?.map((table) => <section key={table.title} className="overflow-hidden rounded-xl border border-sky-100 bg-white/85 shadow-sm dark:border-sky-900/50 dark:bg-slate-950/15"><div className="border-b border-sky-100 bg-slate-900 px-3 py-2 text-white dark:border-sky-900/50 dark:bg-slate-100 dark:text-slate-900"><h3 className="text-xs font-black leading-4">{table.title}</h3></div><div className="overflow-x-auto"><table className="w-full min-w-[560px] border-collapse text-left text-[11px] leading-4"><thead className="bg-sky-50 text-sky-950 dark:bg-sky-950/35 dark:text-sky-100"><tr>{table.columns.map((column) => <th key={column} className="border-b border-sky-100 px-2.5 py-2 font-black">{column}</th>)}</tr></thead><tbody>{table.rows.map((row, rowIndex) => <tr key={`${table.title}-${rowIndex}`} className={rowIndex % 2 ? "bg-slate-50/70 dark:bg-slate-950/10" : "bg-white/80 dark:bg-transparent"}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`} className={`border-b border-sky-50 px-2.5 py-2 align-top ${cellIndex === 0 ? "font-bold text-slate-950 dark:text-slate-100" : "font-medium text-slate-700 dark:text-slate-300"}`}>{cell}</td>)}</tr>)}</tbody></table></div>{table.note && <p className="border-t border-sky-100 bg-amber-50/70 px-3 py-2 text-[10px] font-medium leading-4 text-amber-950 dark:border-sky-900/50 dark:bg-amber-950/20 dark:text-amber-100">{table.note}</p>}</section>)}{blueprint.layers.length > 0 && <div className={isTree ? "mx-auto flex max-w-5xl flex-col items-stretch gap-1.5" : "grid gap-2 md:grid-cols-2 xl:grid-cols-3"}>{blueprint.layers.map((layer, index) => <div key={layer.label} className={isTree ? "contents" : ""}><section className={`relative overflow-hidden rounded-xl border border-sky-100 bg-white/80 shadow-sm dark:border-sky-900/50 dark:bg-slate-950/15 ${isTree ? "w-full" : ""}`}><div className="flex items-start gap-2 bg-slate-900 px-2.5 py-2 text-white dark:bg-slate-100 dark:text-slate-900"><span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-white/15 text-[9px] font-black dark:bg-slate-900/10">{index + 1}</span><div><p className="text-[9px] font-black uppercase tracking-[0.08em]">{layer.label}</p>{layer.description && <p className="mt-0.5 text-[9px] font-medium leading-3.5 text-slate-300 dark:text-slate-600">{layer.description}</p>}</div></div><div className={`gap-2 p-2 ${isTree ? "flex flex-wrap justify-center" : "flex flex-col"}`}>{layer.nodes.map((node) => <div key={node.title} className={`rounded-lg border px-2.5 py-2 text-left shadow-sm ${shades[index % shades.length]} ${isTree ? "min-w-42 max-w-sm flex-1" : ""}`}><p className="text-xs font-bold leading-4">{node.title}</p>{node.note && <p className="mt-0.5 text-[10px] font-medium leading-4 opacity-80">{node.note}</p>}</div>)}</div></section>{isTree && index < blueprint.layers.length - 1 && <div aria-hidden className="grid h-5 place-items-center text-base font-black leading-none text-sky-600 dark:text-sky-300">↓</div>}</div>)}</div>}</div>
    {visual.sourceBasis && <p className="border-t border-sky-100 px-3 py-2 text-[10px] leading-4 text-muted-foreground dark:border-sky-900/50 sm:px-4">Diagram basis: {visual.sourceBasis}</p>}
  </section>;
}

function DirectFactCards({ cards }: { cards: ChapterFactCard[] }) {
  const shades = [
    "border-indigo-200 bg-indigo-50 text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/35 dark:text-indigo-100",
    "border-sky-200 bg-sky-50 text-sky-950 dark:border-sky-900 dark:bg-sky-950/35 dark:text-sky-100",
    "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/35 dark:text-emerald-100",
    "border-orange-200 bg-orange-50 text-orange-950 dark:border-orange-900 dark:bg-orange-950/35 dark:text-orange-100",
  ];

  return <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{cards.map((card, index) => <div key={`${card.label}-${index}`} className={`rounded-xl border px-3 py-2.5 shadow-sm ${shades[index % shades.length]}`}><p className="text-[9px] font-black uppercase tracking-[0.1em] opacity-70">{card.label}</p><p className="mt-1 text-xs font-semibold leading-5 sm:text-[13px]">{card.value}</p></div>)}</div>;
}

function ChapterNotes({ detail }: { detail: TopicDetail }) {
  const notes = detail.chapterNotes ?? [];
	const isProducts = detail.topic.id === "p1-products-services";
	const isOrganisation = detail.topic.id === "p1-organisation";
  if (!notes.length) return null;
	return <section className="mt-5"><div className="flex items-center gap-2"><NotebookPen className="h-4 w-4 text-primary" /><div><h2 className="text-lg font-extrabold">Chapter notes</h2><p className="mt-0.5 text-xs text-muted-foreground">{isProducts ? "Official facts first. Read the source date before using a current field." : isOrganisation ? "Read each official term below the diagram. No extra process claims are added." : "Read in order. Current figures always retain their source boundary."}</p></div></div><div className="mt-3 space-y-3">{notes.map((note, index) => { const factCards = isProducts || isOrganisation ? extractChapterFactCards(note.body) : []; const showCards = factCards.length >= 2; return <section key={note.id} className="rounded-xl border bg-background/70 p-3 sm:p-4"><div className="flex items-start gap-2.5"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-[10px] font-black text-primary">{index + 1}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-1.5"><h3 className="text-sm font-black leading-5 sm:text-base">{note.title}</h3>{!note.currentFactsAllowed && <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-950 dark:bg-amber-950/40 dark:text-amber-100">Source boundary</span>}{note.effectiveDate && <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100">Current: {note.effectiveDate}</span>}</div>{showCards ? <DirectFactCards cards={factCards} /> : <div className="mt-1.5 whitespace-pre-wrap text-[13px] leading-6 text-foreground sm:text-sm">{formatChapterNoteBody(note.body)}</div>}<div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] leading-4 text-muted-foreground"><span>{note.sourceReference || detail.topic.sourceLabel}</span>{note.sourceUrl && <a href={note.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">Official source <ExternalLink className="h-3 w-3" /></a>}</div></div></div></section>; })}</div></section>;
}

export function AcademyTextbookReader({ detail }: { detail: TopicDetail }) {
		const { topic, studyMaterial, questions } = detail;
		const visuals = detail.visuals ?? [];
			const isOrganisation = topic.id === "p1-organisation";
			const organisationCharts = isOrganisation ? visuals.filter((visual) => Boolean(decodeBlueprint(visual).imageUrl)) : [];
			const supportingVisuals = organisationCharts.length ? visuals.filter((visual) => !organisationCharts.some((chart) => chart.id === visual.id)) : visuals;
		return <article className="academy-study-reader overflow-hidden rounded-2xl border bg-card shadow-sm"><div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 p-4 text-white sm:p-6"><p className="text-[9px] font-bold uppercase tracking-[0.13em] text-indigo-200">{topic.sectionLabel} · Textbook chapter</p><h1 className="mt-1 max-w-3xl text-2xl font-black tracking-tight sm:text-3xl">{topic.title}</h1><p className="mt-2 max-w-3xl text-xs leading-5 text-indigo-100/80 sm:text-sm sm:leading-6">{topic.syllabusText}</p></div><div className="p-3 sm:p-5">{organisationCharts.length > 0 && <section><div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /><div><h2 className="text-lg font-extrabold">Official organisation charts</h2><p className="mt-0.5 text-xs text-muted-foreground">Open the charts to read every official reporting and functional-unit label.</p></div></div>{organisationCharts.map((visual) => <BlueprintDiagram key={visual.id} visual={visual} />)}</section>}<StudySource detail={detail} /><section className="mt-5"><div className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /><h2 className="text-lg font-extrabold">Official study text</h2></div>{studyMaterial.officialExtract ? <div className="mt-3 whitespace-pre-wrap rounded-xl border border-amber-300/60 bg-amber-50/70 p-3 text-[13px] leading-6 text-foreground dark:border-amber-900/70 dark:bg-amber-950/20 sm:p-4 sm:text-sm sm:leading-7">{studyMaterial.officialExtract}</div> : <div className="mt-3 rounded-xl border bg-muted/30 p-3 text-[13px] leading-6 sm:text-sm sm:leading-7">Official text will appear only after its source section is reviewed. No unsupported coaching text is substituted.</div>}</section><ChapterNotes detail={detail} />{supportingVisuals.length > 0 && <section className="mt-5"><div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /><div><h2 className="text-lg font-extrabold">Visual connections for difficult concepts</h2><p className="mt-0.5 text-xs text-muted-foreground">Use these only when the official text needs a relationship, process or comparison made clearer.</p></div></div>{supportingVisuals.map((visual) => <BlueprintDiagram key={visual.id} visual={visual} />)}</section>}{questions.length > 0 && <section className="mt-6 border-t pt-5"><div className="flex items-center gap-2"><NotebookPen className="h-4 w-4 text-primary" /><h2 className="text-lg font-extrabold">Practice after reading</h2></div><p className="mt-1 text-xs text-muted-foreground">Source-linked Practice Questions only; not PYQs.</p><div className="mt-3 space-y-2">{questions.map((question) => <details key={question.id} className="rounded-xl border p-3"><summary className="cursor-pointer list-none text-sm font-semibold">{question.questionText}</summary><div className="mt-2 border-t pt-2 text-sm"><p className="font-bold text-primary">Answer: {question.correctAnswer}</p><p className="mt-1 leading-6 text-muted-foreground">{question.explanation}</p></div></details>)}</div></section>}</div></article>;
}
