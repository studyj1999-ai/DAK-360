"use client";

import { AlertTriangle, BookOpenCheck, FileText, Lightbulb, ListChecks, Sparkles, Target } from "lucide-react";
import type { StudyMaterial, TopicDetail, TopicVisualBlueprint } from "@/lib/academy";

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

export const readerSectionOrder = ["official"] as const;
export const organisationReaderSectionOrder = ["official"] as const;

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

export type OfficialStudyBlock = { heading?: string; points: string[] };
export type GuideSourceTable = { title: string; columns: string[]; rows: string[][] };

const openingGuideSourceTables: Record<string, GuideSourceTable> = {
	"p1-organisation": {
		title: "Postal Circles — Clause 1 (as shown in the Guide)",
		columns: ["Circle", "Jurisdiction", "Head Quarters"],
		rows: [
			["1. Andhra Pradesh", "Andhra Pradesh and Yanam", "Hyderabad-500001"],
			["2. North Eastern", "Assam, Manipur, NEFA, Tripura & Nagaland, Arunachal Pradesh & Mizoram.", "Shillong-793001"],
			["3. Bihar", "Bihar State", "Patna-800001"], ["4. Delhi", "Delhi U.T.", "New Delhi-110001"], ["5. Gujarat", "Gujarat State, Daman & Diu", "Ahmedabad-380020"], ["6. J&K", "Jammu & Kashmir State", "Srinagar-190001"],
			["7. Kerala", "Kerala State and Laccadive Islands.", "Trivandrum-695001"], ["8. Madhya Pradesh", "Madhya Pradesh State", "Bhopal-460012"], ["9. Maharashtra", "Maharashtra State & Goa Union Territory", "Bombay-400001"], ["10. Karnataka", "Karnataka State", "Bangalore-560001"],
			["11. Orissa", "Orissa State", "Bhubaneshwar-751001"], ["12. North Western", "Punjab, Himachal Pradesh, Haryana & Chandigarh Union Territory.", "Ambala Cantt-133001"], ["13. Rajasthan", "Rajasthan State", "Jaipur-302007"],
			["14. Tamil Nadu", "Tamil Nadu State and Pondicherry U.T. (except Yanam)", "Madras-600002"], ["15. Uttar Pradesh", "Uttar Pradesh State", "Lucknow-226001"], ["16. West Bengal", "West Bengal, Andaman and Nicobar Islands and Sikkim", "Calcutta-700001."],
		],
	},
	"p1-business-hours": {
		title: "Normal week days — Clause 5 (as shown in the Guide)",
		columns: ["Business", "Hours"],
		rows: [
			["For Reference and enquiries, sale of the postage stamps and stationery and grant of certificate of posting", "During the entire working hour of the office."],
			["For booking of registered and insured articles, including value payable articles parcels and telegraphic money orders.", "For about six to seven hours (On Saturdays usually for five hours stopping at 3 pm)"],
			["For issue of money orders, sale and payment of postal orders, Savings Bank and Post Office Certificate transactions and payment of telephone bills. Etc.", "For about five hours (One Saturdays for three hours stopping at 1 p.m.)"],
			],
		},
	"p1-products-services": {
		title: "Domestic Tariff",
		columns: ["Item Category", "Description", "Rate"],
		rows: [
			["Letters", "Weight not exceeding twenty grams", "₹ 5/-"],
			["", "Every twenty grams or fraction thereof", "₹ 5/-"],
			["Letter Cards", "For a letter card", "₹ 2.50/-"],
			["Postcards", "For a Postcard", "50 paise"],
			["Book Post", "First fifty grams or fraction thereof", "₹ 4/-"],
			["", "Every additional fifty grams or fraction thereof in excess of fifty grams", "₹ 3/-"],
			["Periodical Post Value between (₹1-₹20)", "First 100 gms and part thereof", "₹ 2/-"],
			["", "Every additional 100 grams and part thereof", "₹ 3/-"],
			["Periodical Post Value between (₹21-₹50)", "First 100 gms and part thereof", "₹ 4/-"],
			["", "Every additional 100 gms and part thereof", "₹ 5/-"],
			["Periodical Post Value of (₹51 and above)", "First 100 gms and part thereof", "₹ 8/-"],
			["", "Every additional 100 gms and part thereof", "₹ 9/-"],
			["Literature for the Blind", "Literature for the blind", "Exempted from postage"],
			["Registered Newspapers (Single Copy)", "Weight not exceeding fifty grams", "25 paise"],
			["", "Weight exceeding fifty grams but not exceeding one hundred grams", "50 paise"],
			["", "Every additional one hundred grams or fraction thereof exceeding one hundred grams", "20 paise"],
			["Registered Newspapers (In the case of more than one copy of the same issue of a registered newspaper being carried in the same packet)", "Weight not exceeding 100 grams", "50 paise"],
			["", "Every additional one hundred grams or fraction thereof, exceeding one hundred gms.", "20 paise"],
			["Gyan Post", "Upto 300 grams", "₹ 20/-"],
			["", "Between 301 to 500 gms", "₹ 25/-"],
		],
	},
};

export function guideSourceTableForTopic(topicId: string) {
	return openingGuideSourceTables[topicId];
}

export function normalizeOfficialStudyText(text: string) {
	const repairedPageWraps = text.replace(/([a-z])\n\s*\n\s*([a-z])/g, "$1 $2");
	return repairedPageWraps.split(/\n\s*\n/).map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").replace(/[ \t]{2,}/g, " ").trim()).filter(Boolean).join("\n\n");
}

export function officialSourceTextForDisplay(topicId: string, text: string) {
	if (topicId === "p1-organisation") {
		return text.replace(/\n\s*Circle\s+Jurisdiction\s+Head Quarters\s*\n[\s\S]*?(?=\n\s*\(ii\) In each Circle)/, "\n");
	}
	if (topicId === "p1-business-hours") {
		return text.replace(/\nFor Reference and enquiries,[\s\S]*?telephone bills\. Etc\.\s*(?=\n\s*\(ii\) Post Offices)/, "\n");
	}
	if (topicId === "p1-products-services") {
		return text.replace(/\nItem Category \| Description \| Rate\n[\s\S]*?Between 301 to 500 gms \| ₹ 25\/-(?=\n\nNote: For registered newspapers)/, "\n\n[[DAK_SOURCE_TABLE:p1-products-services]]");
	}
	return text;
}

export function structureOfficialStudyText(text: string): OfficialStudyBlock[] {
	return normalizeOfficialStudyText(text).split(/\n\s*\n/).map((raw) => raw.trim()).filter(Boolean).map((block) => {
		const clause = block.match(/^((?:\d+\.|\([ivxlcdm]+\)|[A-Z][A-Z /&-]{4,})[^\n]*?(?:[.–]|:))\s*([\s\S]*)$/i);
		const heading = clause?.[1].trim();
		const body = (clause?.[2] ?? block).trim();
		const points = body.split(/(?<=\.)\s+(?=(?:[A-Z(]|\d+\.))/).map((point) => point.trim()).filter(Boolean);
		return { ...(heading ? { heading } : {}), points: points.length ? points : [body] };
	});
}

export function isMicroOfficialStudyBlock(block: OfficialStudyBlock) {
	return !block.heading && block.points.join(" ").trim().split(/\s+/).filter(Boolean).length <= 6;
}

export type GroupedOfficialStudyBlock = { raw: string; block: OfficialStudyBlock };

export function groupOfficialStudyBlocks(text: string): GroupedOfficialStudyBlock[] {
	const grouped: GroupedOfficialStudyBlock[] = [];
	for (const raw of normalizeOfficialStudyText(text).split(/\n\s*\n/)) {
		const block = structureOfficialStudyText(raw)[0];
		if (!block) continue;
		const isTableToken = raw.includes("[[DAK_SOURCE_TABLE:");
		const previous = grouped[grouped.length - 1];
		if (isMicroOfficialStudyBlock(block) && !isTableToken && previous && !previous.raw.includes("[[DAK_SOURCE_TABLE:")) {
			previous.block.points.push(...block.points);
			previous.raw = `${previous.raw}\n\n${raw}`;
			continue;
		}
		grouped.push({ raw, block: { ...block, points: [...block.points] } });
	}
	return grouped;
}

export type DefinitionStudyCard = {
	rule: string;
	title: string;
	body: string;
	isDeleted: boolean;
};

/**
 * Keeps every source rule in sequence while turning the Definitions chapter into
 * scan-friendly study cards. Lettered rules are intentionally kept as individual
 * cards so a definition such as 5-A never disappears inside Rule 5.
 */
export function extractDefinitionStudyCards(text: string): DefinitionStudyCard[] {
	const sourceLines = text.replace(/\r\n/g, "\n").split("\n");
	const starts = sourceLines.flatMap((line, index) => {
		const match = line.match(/^(\d+(?:-[A-Z])?)(?:\.|,)\s+(.+)$/);
		return match ? [{ index, rule: match[1] }] : [];
	});

	return starts.flatMap(({ index, rule }, position): DefinitionStudyCard[] => {
		const end = starts[position + 1]?.index ?? sourceLines.length;
		const raw = sourceLines.slice(index, end).join(" ").replace(/\s+/g, " ").trim();
		const deleted = raw.match(/^\d+(?:-[A-Z])?\.\s+Deleted\.?$/i);
		if (deleted) return [{ rule, title: "Deleted", body: "This rule is marked deleted in the source text.", isDeleted: true }];

		const titled = raw.match(/^\d+(?:-[A-Z])?(?:\.|,)\s+(.+?)\.\s*[–-]\s*([\s\S]+)$/);
		if (titled) return [{ rule, title: titled[1].trim(), body: titled[2].trim(), isDeleted: false }];

		return [{ rule, title: `Rule ${rule}`, body: raw.replace(/^\d+(?:-[A-Z])?(?:\.|,)\s*/, "").trim(), isDeleted: false }];
	});
}

function DefinitionsStudyCards({ cards }: { cards: DefinitionStudyCard[] }) {
	const palettes = [
		"border-rose-200 bg-gradient-to-br from-rose-50 via-white to-pink-50 text-rose-950 dark:border-rose-900/70 dark:from-rose-950/35 dark:via-slate-950/30 dark:to-pink-950/25 dark:text-rose-100",
		"border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 text-amber-950 dark:border-amber-900/70 dark:from-amber-950/35 dark:via-slate-950/30 dark:to-orange-950/25 dark:text-amber-100",
		"border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 text-emerald-950 dark:border-emerald-900/70 dark:from-emerald-950/35 dark:via-slate-950/30 dark:to-teal-950/25 dark:text-emerald-100",
		"border-sky-200 bg-gradient-to-br from-sky-50 via-white to-cyan-50 text-sky-950 dark:border-sky-900/70 dark:from-sky-950/35 dark:via-slate-950/30 dark:to-cyan-950/25 dark:text-sky-100",
		"border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-violet-50 text-indigo-950 dark:border-indigo-900/70 dark:from-indigo-950/35 dark:via-slate-950/30 dark:to-violet-950/25 dark:text-indigo-100",
		"border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 via-white to-purple-50 text-fuchsia-950 dark:border-fuchsia-900/70 dark:from-fuchsia-950/35 dark:via-slate-950/30 dark:to-purple-950/25 dark:text-fuchsia-100",
	];
	return <section className="mt-3 overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-sky-50 shadow-sm dark:border-violet-900/70 dark:from-violet-950/35 dark:via-background dark:to-sky-950/25">
		<div className="border-b border-violet-100 bg-slate-950 p-3.5 text-white dark:border-violet-900/70 dark:bg-slate-100 dark:text-slate-950 sm:p-4">
			<div className="flex items-start gap-2.5">
				<div className="min-w-0"><p className="text-[9px] font-black uppercase tracking-[0.14em] text-violet-200 dark:text-violet-700">Postal Manual Volume V · Chapter I · 57 source rules</p><h3 className="mt-0.5 text-base font-black leading-5 sm:text-lg">Definitions — colour revision cards</h3><p className="mt-1 text-[11px] leading-4 text-slate-300 dark:text-slate-600">Read one official definition at a time. Rule labels stay quiet so the definition remains the first thing you see.</p></div>
			</div>
		</div>
		<div className="grid gap-2 p-2.5 sm:grid-cols-2 sm:p-3 xl:grid-cols-3">
			{cards.map((card, index) => <article key={card.rule} className={`min-w-0 rounded-xl border shadow-sm ${card.isDeleted ? "w-fit max-w-full justify-self-start border-dashed border-slate-300 bg-slate-50 px-2.5 py-2 text-slate-600 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-300" : `p-2.5 transition-shadow hover:shadow-md ${palettes[index % palettes.length]}`} `}>
				<div className="flex items-start gap-2"><span className="shrink-0 pt-0.5 text-[10px] font-semibold tabular-nums text-slate-500 dark:text-slate-400">{card.rule}</span><div className="min-w-0"><p className="break-words text-[13px] font-black leading-5 sm:text-sm">{card.title}</p>{card.isDeleted && <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">Source status</p>}</div></div>
				<p className={`break-words font-medium leading-5 [overflow-wrap:anywhere] ${card.isDeleted ? "mt-1 text-[11px]" : "mt-2 text-[12px] sm:text-[13px]"}`}>{card.body}</p>
			</article>)}
		</div>
	</section>;
}

function OfficialStudyText({ text }: { text: string }) {
	const normalizedText = normalizeOfficialStudyText(text);
	const blocks = groupOfficialStudyBlocks(normalizedText);
	return <section className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-indigo-50/40 shadow-sm dark:border-slate-800 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/20">
		<div className="border-b border-slate-200 bg-slate-950 px-3.5 py-3 text-white dark:border-slate-800 dark:bg-slate-100 dark:text-slate-950 sm:px-4">
			<p className="text-[9px] font-black uppercase tracking-[0.13em] text-indigo-200 dark:text-indigo-700">Source-faithful reader</p>
			<p className="mt-0.5 text-xs font-semibold leading-5 text-slate-200 dark:text-slate-700">Read the official extract in source order. Short list fields stay with the surrounding rule instead of becoming separate oversized cards.</p>
		</div>
		<div className="space-y-4 p-3.5 text-[15px] leading-7 text-slate-900 dark:text-slate-100 sm:p-5 sm:text-[16px] sm:leading-8">{blocks.map(({ block, raw }, index) => {
		const tableToken = raw.trim().match(/^\[\[DAK_SOURCE_TABLE:([^\]]+)\]\]$/);
		const table = tableToken ? guideSourceTableForTopic(tableToken[1]) : undefined;
		if (table) return <GuideSourceTableView key={`source-table-${tableToken![1]}`} table={table} />;
		if (isMicroOfficialStudyBlock(block)) return <p key={`${block.heading ?? "official"}-${index}`} className="border-l-2 border-indigo-300 pl-3 font-medium leading-7 text-slate-700 dark:border-indigo-700 dark:text-slate-300">{block.points.join(" ")}</p>;
		return <section key={`${block.heading ?? "official"}-${index}`} className={block.heading ? "border-l-4 border-indigo-500 pl-3.5 sm:pl-4" : ""}>
			{block.heading && <h3 className="break-words text-base font-black leading-6 text-slate-950 dark:text-white sm:text-lg sm:leading-7">{block.heading}</h3>}
			<div className={`${block.heading ? "mt-2" : ""} space-y-3`}>{block.points.map((point, pointIndex) => <p key={`${index}-${pointIndex}`} className="whitespace-pre-line break-words [overflow-wrap:anywhere]">{point}</p>)}</div>
		</section>;
		})}</div>
	</section>;
}

function GuideSourceTableView({ table }: { table: GuideSourceTable }) {
	return <section className="mt-3 overflow-hidden rounded-xl border border-slate-700 bg-white dark:border-slate-500 dark:bg-slate-950"><div className="border-b border-slate-700 bg-slate-950 px-3 py-2 text-white dark:border-slate-500 dark:bg-slate-100 dark:text-slate-950"><h3 className="text-xs font-black leading-4">{table.title}</h3></div><div className="overflow-x-auto"><table className="w-full min-w-[600px] border-collapse text-left text-[11px] leading-4 sm:text-xs"><thead className="bg-slate-100 text-slate-950 dark:bg-slate-900 dark:text-slate-100"><tr>{table.columns.map((column) => <th key={column} className="border-b border-slate-400 px-2.5 py-2 font-black">{column}</th>)}</tr></thead><tbody>{table.rows.map((row, rowIndex) => <tr key={`${table.title}-${rowIndex}`} className={rowIndex % 2 ? "bg-slate-50 dark:bg-slate-900/40" : "bg-white dark:bg-slate-950"}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`} className={`border-b border-slate-200 px-2.5 py-2 align-top dark:border-slate-700 ${cellIndex === 0 ? "font-bold text-slate-950 dark:text-slate-100" : "font-medium text-slate-700 dark:text-slate-300"}`}>{cell}</td>)}</tr>)}</tbody></table></div></section>;
}

// ── Explained study layer: hook, key definitions, worked example, exam ──────
// traps and quick recap — rendered from the studyMaterial teaching fields
// written by the Academy content team, distinct from the verbatim official
// text shown further down by OfficialStudyText / DefinitionsStudyCards.

export type KeyDefinitionPair = { term: string; body: string };

export function parseKeyDefinitions(text: string): KeyDefinitionPair[] {
	return text.split("\n").map((line) => line.trim()).filter(Boolean).flatMap((line) => {
		const match = line.match(/^(.+?)\s+—\s+(.+)$/);
		if (!match) return [{ term: line, body: "" }];
		return [{ term: match[1].trim(), body: match[2].trim() }];
	});
}

export function parseRevisionPoints(text: string): string[] {
	return text.split("\n").map((line) => line.replace(/^-\s*/, "").trim()).filter(Boolean);
}

const EXPLAINED_PALETTES = [
	{ border: "border-sky-200 dark:border-sky-900/70", bg: "from-sky-50 via-white to-cyan-50 dark:from-sky-950/25 dark:via-background dark:to-cyan-950/15", text: "text-sky-800 dark:text-sky-200" },
	{ border: "border-emerald-200 dark:border-emerald-900/70", bg: "from-emerald-50 via-white to-teal-50 dark:from-emerald-950/25 dark:via-background dark:to-teal-950/15", text: "text-emerald-800 dark:text-emerald-200" },
	{ border: "border-violet-200 dark:border-violet-900/70", bg: "from-violet-50 via-white to-fuchsia-50 dark:from-violet-950/25 dark:via-background dark:to-fuchsia-950/15", text: "text-violet-800 dark:text-violet-200" },
];

function StudyMaterialExplained({ studyMaterial, topicIndex }: { studyMaterial: StudyMaterial; topicIndex: number }) {
	const definitions = studyMaterial.keyDefinitions ? parseKeyDefinitions(studyMaterial.keyDefinitions) : [];
	const revisionPoints = studyMaterial.quickRevision ? parseRevisionPoints(studyMaterial.quickRevision) : [];
	const pal = EXPLAINED_PALETTES[topicIndex % EXPLAINED_PALETTES.length];

	return (
		<section className="mb-5 space-y-4">
			{/* Hook / plain-language explanation */}
			{studyMaterial.explanationEn && (
				<div className={`overflow-hidden rounded-2xl border bg-gradient-to-br shadow-sm ${pal.border} ${pal.bg}`}>
					<div className="flex items-start gap-2.5 border-b border-black/5 px-4 py-3 dark:border-white/5">
						<BookOpenCheck className={`mt-0.5 h-4 w-4 shrink-0 ${pal.text}`} />
						<div>
							<p className={`text-[9px] font-black uppercase tracking-[0.15em] ${pal.text}`}>Understand it</p>
							{studyMaterial.learningObjective && <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{studyMaterial.learningObjective}</p>}
						</div>
					</div>
					<p className="px-4 py-3.5 text-[13px] leading-6 text-foreground/90 sm:text-sm sm:leading-7">{studyMaterial.explanationEn}</p>
				</div>
			)}

			{/* Key definitions grid */}
			{definitions.length > 0 && (
				<div>
					<p className="mb-2 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground">
						<Target className="h-3.5 w-3.5" /> Key definitions
					</p>
					<div className="grid gap-2 sm:grid-cols-2">
						{definitions.map((def) => (
							<div key={def.term} className="rounded-xl border border-border bg-card p-3 shadow-sm">
								<p className="text-[12px] font-black leading-4">{def.term}</p>
								{def.body && <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">{def.body}</p>}
							</div>
						))}
					</div>
				</div>
			)}

			{/* Worked example */}
			{studyMaterial.exampleText && (
				<div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
					<div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3.5 py-2">
						<Sparkles className="h-3.5 w-3.5 text-primary" />
						<p className="text-[11px] font-black">Worked example</p>
					</div>
					<p className="px-3.5 py-3 text-[12px] leading-6 text-foreground/90">{studyMaterial.exampleText}</p>
				</div>
			)}

			{/* Exam focus / traps */}
			{studyMaterial.examFocus && (
				<div className="rounded-xl border-l-4 border-amber-500 bg-amber-50/70 px-4 py-3 dark:bg-amber-950/20">
					<p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-amber-800 dark:text-amber-200">
						<AlertTriangle className="h-3.5 w-3.5" /> Exam focus — common traps
					</p>
					<p className="mt-1.5 text-[12px] leading-5 text-amber-950 dark:text-amber-100">{studyMaterial.examFocus}</p>
				</div>
			)}

			{/* Quick revision */}
			{revisionPoints.length > 0 && (
				<div className="rounded-xl border border-border bg-muted/25 p-3.5">
					<p className="mb-2 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground">
						<ListChecks className="h-3.5 w-3.5" /> Quick revision
					</p>
					<ol className="space-y-2">
						{revisionPoints.map((point, i) => (
							<li key={i} className="flex items-start gap-2.5 text-[12px] leading-5">
								<span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-primary text-[9px] font-black text-primary-foreground">{i + 1}</span>
								{point}
							</li>
						))}
					</ol>
				</div>
			)}

			{/* Teaching aid / memory hook */}
			{studyMaterial.teachingAidText && (
				<div className="flex items-start gap-2.5 rounded-xl border border-yellow-300 bg-yellow-50/70 px-4 py-3 dark:border-yellow-900/50 dark:bg-yellow-950/15">
					<Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-yellow-600" />
					<div>
						{studyMaterial.teachingAidLabel && <p className="text-[10px] font-black uppercase tracking-[0.12em] text-yellow-800 dark:text-yellow-200">{studyMaterial.teachingAidLabel}</p>}
						<p className="mt-0.5 text-[12px] leading-5 text-yellow-950 dark:text-yellow-100">{studyMaterial.teachingAidText}</p>
					</div>
				</div>
			)}
		</section>
	);
}

export function AcademyTextbookReader({ detail }: { detail: TopicDetail }) {
		const { topic, studyMaterial } = detail;
		const topicVisuals = detail.visuals ?? [];
		const isPaperII = topic.id.startsWith("p2-");
		const guideSourceTable = guideSourceTableForTopic(topic.id);
		const displayText = officialSourceTextForDisplay(topic.id, studyMaterial.officialExtract ?? "");
		const definitionCards = topic.id === "p1-definitions" ? extractDefinitionStudyCards(studyMaterial.officialExtract ?? "") : [];
			return <article className="academy-study-reader overflow-hidden rounded-2xl border bg-card shadow-sm"><div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 p-4 text-white sm:p-6"><p className="text-[9px] font-bold uppercase tracking-[0.13em] text-indigo-200">{topic.sectionLabel} · Textbook chapter</p><h1 className="mt-1 max-w-3xl text-2xl font-black tracking-tight sm:text-3xl">{topic.title}</h1><p className="mt-2 max-w-3xl text-xs leading-5 text-indigo-100/80 sm:text-sm sm:leading-6">{topic.syllabusText}</p>{isPaperII && <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-2.5 py-2 text-[10px] font-bold leading-4 text-indigo-50"><Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />Field operations study sequence: visual map first, then complete official rule text.</div>}</div><div className="p-3 sm:p-5"><section>{topicVisuals.length > 0 && <div className="mb-4 space-y-3">{topicVisuals.map((visual) => <BlueprintDiagram key={visual.id} visual={visual} />)}</div>}{studyMaterial.explanationEn && <StudyMaterialExplained studyMaterial={studyMaterial} topicIndex={topic.sortOrder ?? 0} />}<div className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /><h2 className="text-lg font-extrabold">Official study text</h2></div>{guideSourceTable && topic.id !== "p1-products-services" && <GuideSourceTableView table={guideSourceTable} />}{definitionCards.length ? <DefinitionsStudyCards cards={definitionCards} /> : studyMaterial.officialExtract ? <OfficialStudyText text={displayText} /> : <div className="mt-3 rounded-xl border bg-muted/30 p-3 text-[13px] leading-6 sm:text-sm sm:leading-7">Official text will appear only after its source section is reviewed. No unsupported coaching text is substituted.</div>}</section></div></article>;
}
