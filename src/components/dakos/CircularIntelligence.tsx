"use client";

import { useEffect, useMemo, useState } from "react";
import { FileStack, Filter, Loader2, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { officeApi, type OfficeCircularReference } from "@/lib/office";

export default function CircularIntelligence() {
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState("All");
	const [records, setRecords] = useState<OfficeCircularReference[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	useEffect(() => { let active = true; officeApi.listCircularReferences().then((value) => { if (active) setRecords(value); }).catch(() => { if (active) setError("Circular reference records are unavailable right now. Do not use a local fallback."); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
	const categories = ["All", ...Array.from(new Set(records.map((record) => record.category)))];
	const visible = useMemo(() => records.filter((record) => {
		const matchesCategory = category === "All" || record.category === category;
		const term = query.trim().toLowerCase();
		return matchesCategory && (!term || [record.circularNo, record.category, record.circle ?? ""].join(" ").toLowerCase().includes(term));
	}), [category, query, records]);

	return (
		<div className="space-y-3">
			<Card className="p-3"><div className="flex items-start gap-2"><FileStack className="h-4 w-4 text-primary mt-0.5" /><div><h2 className="text-sm font-bold">Circular Intelligence</h2><p className="text-[11px] text-muted-foreground mt-0.5">A compact reference registry. A record cannot be treated as an operational instruction until its original circular or first-party source is attached and checked.</p></div></div></Card>
			<Card className="p-3 space-y-2"><Input className="h-9 text-sm" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a circular number, category or circle" aria-label="Search circular reference records" /><div className="flex items-center gap-1.5 flex-wrap"><Filter className="h-3.5 w-3.5 text-muted-foreground" />{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-md border px-2 py-1 text-[10px] font-medium ${category === item ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}>{item}</button>)}</div></Card>
			{loading && <Card className="p-3 flex items-center gap-2 text-[11px] text-muted-foreground"><Loader2 className="h-3.5 w-3.5 animate-spin" />Loading backend circular references…</Card>}
			{error && <Card className="p-3 text-[11px] text-destructive">{error}</Card>}
			{!loading && !error && <div className="space-y-1.5">{visible.map((record) => <Card key={record.id} className="p-3"><div className="flex items-start gap-2"><ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-1"><Badge variant="outline" className="text-[9px] py-0 font-mono">{record.circularNo}</Badge><Badge variant="outline" className="text-[9px] py-0">{record.category}</Badge>{record.circle && <Badge variant="outline" className="text-[9px] py-0">{record.circle}</Badge>}<Badge variant="outline" className="text-[9px] py-0 text-amber-700 border-amber-400/60">SOURCE ATTACHMENT REQUIRED</Badge></div><p className="text-[10px] text-muted-foreground mt-1">Source title, subject and issue date are unavailable until the original circular is attached and checked.</p></div></div></Card>)}{visible.length === 0 && <Card className="p-3 text-[11px] text-muted-foreground">No circular reference record matches the selected filter.</Card>}</div>}
		</div>
	);
}
