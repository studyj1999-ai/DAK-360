"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, FileText, Loader2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { academyApi, type TopicDetail } from "@/lib/academy";

const sections = [
	{ id: "mails", title: "Mails", start: "Mail Products", end: "Banking Services" },
	{ id: "banking", title: "Banking & Remittances", start: "Banking Services", end: "Insurance Services" },
	{ id: "insurance", title: "Insurance", start: "Insurance Services", end: "Stamps" },
	{ id: "stamps", title: "Stamps", start: "Stamps", end: "Business Services" },
	{ id: "business", title: "Business", start: "Business Services", end: "" },
] as const;

function sourceSection(source: string, start: string, end: string) {
	const startIndex = source.indexOf(start);
	if (startIndex < 0) return "";
	const endIndex = end ? source.indexOf(end, startIndex + start.length) : -1;
	return source.slice(startIndex, endIndex >= 0 ? endIndex : undefined).trim();
}

function linksFromReference(reference: string) {
	return Array.from(new Set(reference.match(/https?:\/\/[^\s;]+/g) ?? []));
}

export default function ProductsServicesHub() {
	const [detail, setDetail] = useState<TopicDetail | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [requestId, setRequestId] = useState(0);
	const [selected, setSelected] = useState<(typeof sections)[number]["id"]>("mails");

	useEffect(() => {
		let active = true;
		setLoading(true);
		setError("");
		academyApi.getTopic("p1-products-services").then((value) => {
			if (!active) return;
			setDetail(value);
			setLoading(false);
		}).catch(() => {
			if (!active) return;
			setError("The current Products and Services source record is unavailable right now. Please retry before giving customer guidance.");
			setLoading(false);
		});
		return () => { active = false; };
	}, [requestId]);

	const extract = detail?.studyMaterial.officialExtract ?? "";
	const current = sections.find((section) => section.id === selected) ?? sections[0];
	const content = useMemo(() => sourceSection(extract, current.start, current.end), [extract, current]);
	const sources = linksFromReference(detail?.studyMaterial.extractSourceReference ?? "");

	return (
		<div className="space-y-3">
			<Card className="p-3"><div className="flex items-start gap-2"><ShieldCheck className="h-4 w-4 text-primary mt-0.5" /><div><div className="flex items-center gap-1.5 flex-wrap"><h2 className="text-sm font-bold">Products & Services</h2><Badge variant="outline" className="text-[9px] py-0">CURRENT FIRST-PARTY SOURCE</Badge></div><p className="text-[11px] text-muted-foreground mt-0.5">Read the selected India Post source section exactly as retrieved. Verify its linked first-party page again before a booking, account, policy or customer decision.</p></div></div></Card>
			{loading && <Card className="p-5 flex items-center justify-center gap-2 text-xs text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading source record…</Card>}
			{error && <Card className="p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-destructive"><span>{error}</span><button type="button" onClick={() => setRequestId((value) => value + 1)} className="rounded-md border border-destructive/30 px-2 py-1 text-[10px] font-semibold text-destructive hover:bg-destructive/5">Retry source record</button></Card>}
			{detail && <>
				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">{sections.map((section) => <button key={section.id} onClick={() => setSelected(section.id)} className={`rounded-lg border p-2.5 text-left transition-colors ${selected === section.id ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"}`}><div className="text-[11px] font-semibold">{section.title}</div><div className="text-[9px] text-muted-foreground mt-0.5">Official source section</div></button>)}</div>
				<Card className="p-3"><div className="flex items-center gap-1.5"><FileText className="h-4 w-4 text-primary" /><h3 className="text-sm font-bold">{current.title}</h3></div><div className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-foreground">{content || "The selected source section could not be located in the current record."}</div></Card>
				<Card className="p-3"><div className="text-[10px] uppercase font-semibold text-muted-foreground">Source record</div><p className="text-[10px] text-muted-foreground mt-1">{detail.studyMaterial.extractPageReference}</p><div className="mt-2 flex flex-wrap gap-2">{sources.map((url) => <a key={url} href={url} target="_blank" rel="noreferrer" className="inline-flex max-w-full items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] font-medium break-all hover:border-primary/40">Open source<ExternalLink className="h-2.5 w-2.5 shrink-0" /></a>)}</div></Card>
			</>}
		</div>
	);
}
