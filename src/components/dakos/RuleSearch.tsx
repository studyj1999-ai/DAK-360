"use client";

import { useEffect, useMemo, useState } from "react";
import { FileText, Loader2, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { officeApi, type OfficeRuleReference } from "@/lib/office";

export default function RuleSearch() {
	const [query, setQuery] = useState("");
	const [records, setRecords] = useState<OfficeRuleReference[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		let active = true;
		officeApi.listRuleReferences().then((value) => {
			if (active) setRecords(value);
		}).catch(() => {
			if (active) setError("Rule reference records are unavailable right now. Do not use a local fallback.");
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => { active = false; };
	}, []);

	const matches = useMemo(() => {
		const normalized = query.trim().toLowerCase();
		if (!normalized) return [];
		return records.filter((rule) => [rule.ruleNumber, rule.manualCode, ...rule.tags].join(" ").toLowerCase().includes(normalized));
	}, [query, records]);

	return (
		<div className="space-y-3">
			<Card className="p-3"><div className="flex items-start gap-2"><Search className="h-4 w-4 text-primary mt-0.5" /><div><h2 className="text-sm font-bold">Rule Search</h2><p className="text-[11px] text-muted-foreground">Search backend-owned reference identifiers and tags. Confirm the governing original before an operational decision.</p></div></div><Input value={query} onChange={(event) => setQuery(event.target.value)} className="mt-3 h-9 text-sm" placeholder="Search a rule number, manual or tag" aria-label="Search indexed rules" /></Card>
			{loading && <Card className="p-3 flex items-center gap-2 text-[11px] text-muted-foreground"><Loader2 className="h-3.5 w-3.5 animate-spin" />Loading backend rule references…</Card>}
			{error && <Card className="p-3 text-[11px] text-destructive">{error}</Card>}
			{!loading && !error && query.trim() && <div className="space-y-1.5"><div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">{matches.length} backend reference match{matches.length === 1 ? "" : "es"}</div>{matches.map((rule) => <Card key={rule.id} className="p-3"><div className="flex items-start gap-2"><FileText className="h-4 w-4 text-primary mt-0.5 shrink-0" /><div className="min-w-0 flex-1"><div className="flex flex-wrap gap-1.5 items-center"><Badge variant="outline" className="text-[9px] py-0">{rule.manualCode}</Badge><Badge variant="outline" className="text-[9px] py-0">{rule.ruleNumber}</Badge><Badge variant="outline" className="text-[9px] py-0 text-amber-700 border-amber-400/60">SOURCE ATTACHMENT REQUIRED</Badge></div><p className="text-[10px] text-muted-foreground leading-relaxed mt-1">Source title and rule text are unavailable until the original source is attached and checked.</p><div className="flex flex-wrap gap-1 mt-2">{rule.tags.map((tag) => <span key={tag} className="rounded bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">{tag}</span>)}</div></div></div></Card>)}{matches.length === 0 && <Card className="p-3 text-[11px] text-muted-foreground">No backend rule reference matches this term. Try a rule number, manual or tag.</Card>}</div>}
		</div>
	);
}
