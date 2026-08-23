"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Database, Package, Search, ShieldAlert, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { searchTextDocuments, textPreview, type TextDocument } from "@/lib/text-catalog";

interface Props { open: boolean; onClose: () => void; onNavigate: (section: "academy" | "office" | "business" | "citizen" | "assistant") => void; }

function destinationFor(record: TextDocument): "academy" | "office" | "business" | "citizen" | "assistant" {
  if (record.module === "academyChapters" || record.contentType === "study_material" || record.contentType === "question") return "academy";
  if (record.module === "insurance" || record.module === "productsData" || record.module === "claimIntelligenceData" || record.contentType === "insurance_policy" || record.contentType === "claim") return "business";
  return "office";
}

export default function GlobalSearch({ open, onClose, onNavigate }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<TextDocument[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (open) window.setTimeout(() => inputRef.current?.focus(), 100); else { setQuery(""); setResults([]); setError(""); } }, [open]);
  useEffect(() => { const handler = (event: KeyboardEvent) => { if (event.key === "Escape" && open) onClose(); }; window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler); }, [open, onClose]);

  const search = useCallback(async (value: string) => {
    if (value.trim().length < 2) { setResults([]); return; }
    setLoading(true); setError("");
    try { setResults((await searchTextDocuments(value, { limit: 20 })).items); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Memory Brain search is unavailable."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { const timer = window.setTimeout(() => void search(query), 300); return () => window.clearTimeout(timer); }, [query, search]);

  return <AnimatePresence>{open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[10vh]" onClick={onClose}><motion.div initial={{ scale: 0.95, y: -10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: -10 }} className="w-full max-w-2xl overflow-hidden rounded-xl border bg-card shadow-2xl" onClick={(event) => event.stopPropagation()}><div className="flex items-center gap-2 border-b p-3"><Search className="h-5 w-5 shrink-0 text-muted-foreground" /><Input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the DAK OS Memory Brain" className="border-0 text-sm focus-visible:ring-0" /><Badge variant="outline" className="shrink-0 py-0 text-[9px]">ESC</Badge><button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button></div><div className="max-h-[60vh] overflow-y-auto dak-scroll">{loading && <div className="p-4 text-center text-xs text-muted-foreground">Searching the Memory Brain…</div>}{error && <div className="m-3 flex gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm"><ShieldAlert className="h-4 w-4 shrink-0" />{error}</div>}{!loading && !error && query.length >= 2 && results.length === 0 && <div className="p-6 text-center text-sm text-muted-foreground">No source records matched this query.</div>}{results.map((record) => <button key={record.id} onClick={() => { onNavigate(destinationFor(record)); onClose(); }} className="flex w-full gap-3 border-b p-4 text-left hover:bg-muted/40"><div className="mt-0.5"><Database className="h-4 w-4 text-primary" /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="font-medium">{record.title}</p><Badge variant="outline" className="text-[9px]">{record.module}</Badge>{record.verificationStatus === "source_declared" ? <Badge variant="outline" className="text-[9px] text-emerald-700">Source declared</Badge> : <Badge variant="outline" className="text-[9px] text-amber-700">Needs verification</Badge>}</div><p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">{textPreview(record)}</p><p className="mt-2 line-clamp-1 text-[10px] text-muted-foreground">{record.sourceReference}</p></div><BookOpen className="mt-1 h-4 w-4 text-muted-foreground" /></button>)}</div></motion.div></motion.div>}</AnimatePresence>;
}
