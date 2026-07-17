"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Library, FileText, Search, ChevronLeft, ChevronRight, BookOpen,
  Loader2, Inbox, Hash, Quote,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface DocMeta {
  id: string;
  filename: string;
  category: string;
  uploadedAt: string;
  chunkCount: number;
  size: number;
  source: string;
}

interface PageBlock { page: number; text: string; }

const CATEGORY_LABELS: Record<string, string> = {
  "postal-guides": "PO Guide Part I & II",
  manuals: "Postal Manuals",
  circulars: "SB Orders & Directorate Orders",
  rules: "FR-SR & PLI Rules",
  examinations: "PYQ PDFs & Syllabus",
  operations: "SOPs & Mail Operations",
  business: "Product Specs",
  "citizen-services": "Service Guides & FAQ",
  analytics: "Metrics & Trends",
  "knowledge-graph": "Graph Definitions",
};

function baseNameOf(filename: string) {
  return filename.replace(/\.[^.]+$/, "");
}

export default function KnowledgeReader() {
  const [docs, setDocs] = useState<DocMeta[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const [selected, setSelected] = useState<DocMeta | null>(null);
  const [pages, setPages] = useState<PageBlock[]>([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [docError, setDocError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const r = await fetch("/api/knowledge/ingest?action=list");
        const d = await r.json();
        if (!mounted) return;
        if (d.status === "success") setDocs(d.data);
        else setListError(d.error || "Could not load the knowledge index.");
      } catch {
        if (mounted) setListError("Could not reach the knowledge index.");
      } finally {
        if (mounted) setLoadingList(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(docs.map((d) => d.category));
    return Array.from(set);
  }, [docs]);

  const filteredDocs = useMemo(
    () => (activeCategory === "all" ? docs : docs.filter((d) => d.category === activeCategory)),
    [docs, activeCategory]
  );

  const openDoc = async (doc: DocMeta) => {
    setSelected(doc);
    setPages([]);
    setPageIndex(0);
    setQuery("");
    setDocError("");
    setLoadingDoc(true);
    try {
      const params = new URLSearchParams({ action: "read", category: doc.category, filename: baseNameOf(doc.filename) });
      const r = await fetch(`/api/knowledge/ingest?${params.toString()}`);
      const d = await r.json();
      if (d.status === "success") setPages(d.data.pages);
      else setDocError(d.error || "Could not load this document.");
    } catch {
      setDocError("Could not load this document.");
    } finally {
      setLoadingDoc(false);
    }
  };

  const matchingPages = useMemo(() => {
    if (!query.trim()) return pages;
    const q = query.toLowerCase();
    return pages.filter((p) => p.text.toLowerCase().includes(q));
  }, [pages, query]);

  const currentPage = matchingPages[Math.min(pageIndex, Math.max(0, matchingPages.length - 1))];

  // -------- Reading view --------
  if (selected) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <button onClick={() => setSelected(null)} className="text-xs text-muted-foreground hover:text-foreground transition-colors flex-shrink-0">
            ← Back to library
          </button>
          <Badge variant="outline" className="text-[10px] py-0.5">{CATEGORY_LABELS[selected.category] || selected.category}</Badge>
        </div>

        <div className="flex items-start gap-2">
          <div className="dak-tile-icon rounded-lg dak-gradient flex items-center justify-center">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0">
            <h2 className="dak-tile-title">{selected.filename}</h2>
            <p className="dak-tile-desc">{pages.length} page{pages.length === 1 ? "" : "s"} · {selected.chunkCount} chunks indexed · source: {selected.source}</p>
          </div>
        </div>

        {loadingDoc && (
          <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading document…
          </div>
        )}

        {docError && (
          <Card className="p-4 border-red-200 bg-red-50 dark:bg-red-950/20">
            <p className="text-sm text-red-700">{docError}</p>
          </Card>
        )}

        {!loadingDoc && !docError && pages.length > 0 && (
          <>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPageIndex(0); }}
                placeholder="Search within this document…"
                className="pl-9 text-sm h-9"
              />
            </div>

            {matchingPages.length === 0 ? (
              <Card className="p-6 text-center">
                <p className="text-sm text-muted-foreground">No pages match "{query}".</p>
              </Card>
            ) : (
              <Card className="p-5 dak-card-hover">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="text-[10px] py-0.5 gap-1"><Hash className="h-3 w-3" />Page {currentPage?.page}</Badge>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPageIndex((i) => Math.max(0, i - 1))}
                      disabled={pageIndex === 0}
                      className="h-7 w-7 rounded-md border border-border flex items-center justify-center disabled:opacity-30 hover:bg-muted/40 transition-colors"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-xs text-muted-foreground px-1 tabular-nums">{pageIndex + 1} / {matchingPages.length}</span>
                    <button
                      onClick={() => setPageIndex((i) => Math.min(matchingPages.length - 1, i + 1))}
                      disabled={pageIndex >= matchingPages.length - 1}
                      className="h-7 w-7 rounded-md border border-border flex items-center justify-center disabled:opacity-30 hover:bg-muted/40 transition-colors"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="prose-sm max-w-none whitespace-pre-wrap text-[13.5px] leading-relaxed text-foreground/90 font-sans">
                  {currentPage?.text}
                </div>

                <div className="mt-4 pt-3 border-t border-border flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <Quote className="h-3 w-3" />
                  Source: {selected.filename} · page {currentPage?.page} · {CATEGORY_LABELS[selected.category] || selected.category}
                </div>
              </Card>
            )}
          </>
        )}
      </div>
    );
  }

  // -------- Library browse view --------
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="dak-tile-icon rounded-lg dak-gradient flex items-center justify-center">
          <Library className="h-5 w-5 text-white" />
        </div>
        <div>
          <h2 className="dak-tile-title">Knowledge Library</h2>
          <p className="dak-tile-desc">Full text of every manual, circular, and rule that's been ingested — not just a topic name.</p>
        </div>
      </div>

      {loadingList && (
        <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading library…
        </div>
      )}

      {listError && (
        <Card className="p-4 border-red-200 bg-red-50 dark:bg-red-950/20">
          <p className="text-sm text-red-700">{listError}</p>
        </Card>
      )}

      {!loadingList && !listError && docs.length === 0 && (
        <Card className="p-8 text-center">
          <Inbox className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
          <p className="text-sm font-medium">No documents in the library yet</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto">
            Upload a manual or circular PDF from Developer Console → Knowledge Upload, and it will appear here, fully readable.
          </p>
        </Card>
      )}

      {!loadingList && !listError && docs.length > 0 && (
        <>
          <div className="flex items-center gap-2 overflow-x-auto dak-scroll pb-1">
            <button
              onClick={() => setActiveCategory("all")}
              className={`flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${activeCategory === "all" ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
            >
              All ({docs.length})
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${activeCategory === c ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
              >
                {CATEGORY_LABELS[c] || c} ({docs.filter((d) => d.category === c).length})
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-2">
            <AnimatePresence>
              {filteredDocs.map((doc) => (
                <motion.button
                  key={doc.id}
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  onClick={() => openDoc(doc)}
                  className="dak-row group w-full flex items-center gap-3 border border-border bg-card hover:border-primary/40 hover:bg-muted/40 transition-all text-left"
                >
                  <div className="dak-row-icon rounded-lg bg-muted/60 flex items-center justify-center">
                    <BookOpen className="h-4 w-4 text-foreground/70" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="dak-row-title truncate">{doc.filename}</div>
                    <div className="dak-row-desc">{doc.chunkCount} chunks · {(doc.size / 1024).toFixed(0)} KB · {CATEGORY_LABELS[doc.category] || doc.category}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
}
