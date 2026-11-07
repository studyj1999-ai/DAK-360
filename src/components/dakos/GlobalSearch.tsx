"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, BookOpen, Trophy, Database, Package, HelpCircle, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface SearchResult {
  type: "chapter" | "pyq" | "knowledge" | "product" | "faq";
  title: string;
  description: string;
  source: string;
  action: () => void;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (s: any) => void;
  /** Deep-link into the Academy: open a chapter lesson or the PYQ bank directly. */
  onOpenAcademyDeepLink?: (target: { chapterId?: string; view?: "syllabus" | "pyqbank" }) => void;
}

export default function GlobalSearch({ open, onClose, onNavigate, onOpenAcademyDeepLink }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset transient state when the dialog closes — the React-recommended
  // adjust-state-on-prop-change pattern (no setState inside an effect).
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) {
      setQuery("");
      setResults([]);
    }
  }

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(t);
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

    // 1. Search academy chapters (client-side) — results deep-link straight
    //    into the chapter lesson inside the Academy reader.
    try {
      const { academyChapters } = await import("@/data/academyChapters");
      const { findBookOfChapter } = await import("@/data/academyLibrary");
      academyChapters.forEach((c) => {
        if (
          c.syllabusTopic.toLowerCase().includes(q.toLowerCase()) ||
          c.beginnerExplanation.toLowerCase().includes(q.toLowerCase()) ||
          c.detailedExplanation.toLowerCase().includes(q.toLowerCase())
        ) {
          const book = findBookOfChapter(c.id);
          allResults.push({
            type: "chapter",
            title: c.syllabusTopic,
            description: c.beginnerExplanation.slice(0, 100) + "...",
            source: `Academy · ${book?.shortTitle ?? "Library"} · Ch ${c.chapterNumber} · opens the lesson`,
            action: () => {
              onOpenAcademyDeepLink?.({ chapterId: c.id });
              onClose();
            },
          });
        }
      });
    } catch {}

    // 2. Search PYQs (client-side) — results open the Academy PYQ bank
    try {
      const { pyqBank } = await import("@/data/examTutorData");
      pyqBank.forEach((p) => {
        if (
          p.question.toLowerCase().includes(q.toLowerCase()) ||
          p.topic.toLowerCase().includes(q.toLowerCase()) ||
          p.source.toLowerCase().includes(q.toLowerCase())
        ) {
          allResults.push({
            type: "pyq",
            title: p.question,
            description: `${p.circle} ${p.year} · ${p.topic} · Answer: ${p.correctAnswer}`,
            source: `PYQ · ${p.id} · opens the PYQ bank`,
            action: () => {
              onOpenAcademyDeepLink?.({ view: "pyqbank" });
              onClose();
            },
          });
        }
      });
    } catch {}

    // 3. Search knowledge layer (server-side)
    try {
      const res = await fetch("/api/knowledge/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, maxResults: 5 }),
      });
      const data = await res.json();
      if (data.status === "success" && data.data) {
        data.data.forEach((r: any) => {
          allResults.push({
            type: "knowledge",
            title: r.text.slice(0, 80) + "...",
            description: r.text.slice(80, 200) + "...",
            source: `Knowledge · ${r.category}/${r.filename}`,
            // Knowledge-layer hits are study material — they open the
            // Academy (not Business, which has no knowledge surface).
            action: () => { onNavigate("academy"); onClose(); },
          });
        });
      }
    } catch {}

    // 4. Search products (client-side)
    try {
      const { products } = await import("@/data/productsData");
      products.forEach((p) => {
        if (
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.tagline.toLowerCase().includes(q.toLowerCase())
        ) {
          allResults.push({
            type: "product",
            title: p.name,
            description: p.tagline,
            source: `Product · ${p.fullName}`,
            action: () => { onNavigate("business"); onClose(); },
          });
        }
      });
    } catch {}

    // 5. Search FAQs (static)
    const faqs = [
      { q: "What is the maximum weight of a letter?", a: "A letter can weigh up to 2 kg." },
      { q: "Where should I affix postage stamps?", a: "Right-hand top corner of the address side." },
      { q: "How long does Speed Post take?", a: "24-72 hours domestic — guaranteed next-day (D+1) on 24 Speed Post and 2-day (D+2) on 48 Speed Post, metro-to-metro." },
      { q: "What savings schemes does India Post offer?", a: "All of them: SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF, MSSC — plus the IPPB payments-bank shelf and PM CARES for Children." },
      { q: "How do I open Sukanya Samriddhi account?", a: "Visit post office with child's birth certificate + parent's Aadhaar/PAN." },
    ];
    faqs.forEach((f) => {
      if (f.q.toLowerCase().includes(q.toLowerCase()) || f.a.toLowerCase().includes(q.toLowerCase())) {
        allResults.push({
          type: "faq",
          title: f.q,
          description: f.a,
          source: "FAQ · Ask DAK AI",
          action: () => { onNavigate("assistant"); onClose(); },
        });
      }
    });

    // 6. Static feature entry — Postal Calendar
    const staticFeatures = [
      {
        title: "Postal Calendar 2026",
        keywords: "calendar holidays gazetted restricted postal holiday exam dates 2026 leave list",
        description: "Gazetted, restricted and postal holidays plus exam and important dates for 2026, with CSV export.",
        source: "Feature · Reference",
        section: "calendar",
      },
    ];
    staticFeatures.forEach((f) => {
      if (
        f.title.toLowerCase().includes(q.toLowerCase()) ||
        f.keywords.toLowerCase().includes(q.toLowerCase()) ||
        f.description.toLowerCase().includes(q.toLowerCase())
      ) {
        allResults.push({
          type: "chapter",
          title: f.title,
          description: f.description,
          source: f.source,
          action: () => { onNavigate(f.section); onClose(); },
        });
      }
    });

    setResults(allResults.slice(0, 20));
    setLoading(false);
  }, [onNavigate, onClose, onOpenAcademyDeepLink]);

  useEffect(() => {
    const debounce = setTimeout(() => search(query), 300);
    return () => clearTimeout(debounce);
  }, [query, search]);

  const typeIcons = {
    chapter: BookOpen,
    pyq: Trophy,
    knowledge: Database,
    product: Package,
    faq: HelpCircle,
  };

  const typeColors = {
    chapter: "text-orange-600 dark:text-orange-400",
    pyq: "text-amber-600 dark:text-amber-400",
    knowledge: "text-blue-600 dark:text-blue-400",
    product: "text-emerald-600 dark:text-emerald-400",
    faq: "text-purple-600 dark:text-purple-400",
  };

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
                placeholder="Search academy, PYQs, manuals, products, FAQs..."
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
                  Type at least 2 characters to search across all DAK 360 content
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
