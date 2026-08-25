"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Database, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface SearchResult {
  type: "knowledge";
  title: string;
  description: string;
  source: string;
  action: () => void;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (s: any) => void;
}

export default function GlobalSearch({ open, onClose, onNavigate }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  const search = useCallback(async (q: string) => {
    if (!q.trim() || q.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    const allResults: SearchResult[] = [];

    // Search the backend-owned source-governed record layer only.
    try {
      const res = await fetch("/api/knowledge/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, maxResults: 5 }),
      });
      const data = await res.json();
      if (res.ok && data.status === "success" && data.data) {
        data.data.forEach((r: any) => {
          allResults.push({
            type: "knowledge",
            title: r.text.slice(0, 80) + "...",
            description: r.text.slice(80, 200) + "...",
            source: `Source record · ${r.category}/${r.filename}`,
            action: () => { onNavigate("office"); onClose(); },
          });
        });
      }
    } catch {
      // An unavailable source layer has no client-side fallback.
    } finally {
      setResults(allResults.slice(0, 20));
      setLoading(false);
    }
  }, [onNavigate, onClose]);

  useEffect(() => {
    const debounce = setTimeout(() => search(query), 300);
    return () => clearTimeout(debounce);
  }, [query, search]);

  const typeIcons = { knowledge: Database };
  const typeColors = { knowledge: "text-blue-600" };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/60 flex items-start justify-center pt-[10vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -10 }}
            className="bg-card border border-border rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-2 p-3 border-b border-border">
              <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              <Input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search source-governed records..."
                className="border-0 focus-visible:ring-0 text-sm"
              />
              <Badge variant="outline" className="text-[9px] py-0 flex-shrink-0">ESC</Badge>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto dak-scroll">
              {loading && (
                <div className="p-4 text-center text-xs text-muted-foreground">Searching...</div>
              )}
              {!loading && query.length < 2 && (
                <div className="p-8 text-center text-xs text-muted-foreground">
                  Type at least 2 characters to search backend-owned source records
                </div>
              )}
              {!loading && query.length >= 2 && results.length === 0 && (
                <div className="p-8 text-center text-xs text-muted-foreground">No results found for "{query}"</div>
              )}
              {!loading && results.length > 0 && (
                <div className="p-1">
                  <div className="px-2 py-1 text-[9px] uppercase tracking-wide text-muted-foreground font-semibold">
                    {results.length} results
                  </div>
                  {results.map((r, i) => {
                    const Icon = typeIcons[r.type];
                    return (
                      <button
                        key={i}
                        onClick={r.action}
                        className="w-full flex items-start gap-2 p-2 rounded-md hover:bg-muted/40 transition-colors text-left"
                      >
                        <Icon className={`h-4 w-4 flex-shrink-0 mt-0.5 ${typeColors[r.type]}`} />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold leading-tight">{r.title}</div>
                          <div className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{r.description}</div>
                          <div className="text-[9px] text-muted-foreground mt-0.5">{r.source}</div>
                        </div>
                        <ArrowRight className="h-3 w-3 text-muted-foreground flex-shrink-0 mt-1" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
