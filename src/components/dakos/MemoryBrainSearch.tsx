"use client";

import { useState } from "react";
import { CheckCircle2, Search, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { searchTextDocuments, type TextDocument } from "@/lib/text-catalog";

export default function MemoryBrainSearch({ title, description, placeholder, initialQuery }: { title: string; description: string; placeholder: string; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery || "");
  const [results, setResults] = useState<TextDocument[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function search() {
    const value = query.trim();
    if (!value) return;
    setLoading(true); setError("");
    try { setResults((await searchTextDocuments(value, { limit: 20 })).items); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "The Memory Brain search is unavailable."); }
    finally { setLoading(false); }
  }

  return <section className="mx-auto max-w-5xl space-y-5"><header className="rounded-2xl border bg-card p-5 sm:p-6"><h1 className="font-bold">{title}</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p><div className="mt-4 flex gap-2"><Input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => event.key === "Enter" && void search()} placeholder={placeholder} /><Button onClick={() => void search()} disabled={loading || !query.trim()}>{loading ? "Searching…" : <><Search className="mr-2 h-4 w-4" /> Search</>}</Button></div></header>{error && <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm"><p className="font-semibold">Memory Brain search unavailable</p><p className="mt-1 text-muted-foreground">{error}</p></div>}{results.length > 0 && <section className="overflow-hidden rounded-xl border bg-card">{results.map((record) => <article key={record.id} className="border-b p-4 last:border-b-0"><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="font-medium">{record.title}</p><p className="mt-1 text-xs text-muted-foreground">{record.module} · {record.contentType}</p></div>{record.verificationStatus === "source_declared" ? <Badge variant="outline" className="gap-1 text-emerald-700"><CheckCircle2 className="h-3 w-3" /> Source declared</Badge> : <Badge variant="outline" className="gap-1 text-amber-700"><ShieldAlert className="h-3 w-3" /> Needs verification</Badge>}</div><p className="mt-3 line-clamp-4 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{record.contentText}</p><p className="mt-3 break-all text-xs text-muted-foreground">Source: {record.sourceReference}</p></article>)}</section>}{!loading && !error && query && results.length === 0 && <p className="text-center text-sm text-muted-foreground">No Memory Brain records matched this query.</p>}</section>;
}
