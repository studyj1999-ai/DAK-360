"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Search,
  BookOpen,
  FileText,
  Quote,
  Filter,
  ChevronRight,
  Sparkles,
  Database,
  Layers,
  Hash,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { manuals, rules, type Manual, type Rule } from "@/data/dakOSData";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

type ResultType = "manual" | "rule" | "section";

interface SearchResult {
  type: ResultType;
  refId: string;
  title: string;
  snippet: string;
  source: string;
  sourceLabel: string;
  score: number; // relevance score 0-100
  highlightedTerms: string[];
  metadata?: Record<string, string>;
}

export default function KnowledgeEngine({ onXpEarn }: Props) {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState<"all" | "manual" | "rule">("all");
  const [selected, setSelected] = useState<SearchResult | null>(null);

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const terms = q.split(/\s+/).filter((t) => t.length > 2);
    const out: SearchResult[] = [];

    // Search manuals
    if (filter === "all" || filter === "manual") {
      manuals.forEach((m) => {
        const inTitle = m.title.toLowerCase().includes(q);
        const inDesc = m.description.toLowerCase().includes(q);
        const matchingSections = m.sections.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            terms.some((t) => s.name.toLowerCase().includes(t) || s.description.toLowerCase().includes(t))
        );
        if (inTitle || inDesc || matchingSections.length > 0) {
          let score = 60;
          if (inTitle) score += 30;
          if (inDesc) score += 10;
          score += Math.min(matchingSections.length * 5, 20);
          out.push({
            type: "manual",
            refId: m.id,
            title: m.title,
            snippet: matchingSections.length > 0
              ? `Found ${matchingSections.length} matching section(s): ${matchingSections.slice(0, 2).map((s) => s.name).join(", ")}`
              : m.description,
            source: m.code,
            sourceLabel: m.shortTitle,
            score: Math.min(score, 99),
            highlightedTerms: terms,
            metadata: {
              category: m.category,
              lastUpdated: m.lastUpdated,
              sections: `${m.sections.length} sections`,
              relevance: m.relevance.join(", "),
            },
          });
        }
      });
    }

    // Search rules
    if (filter === "all" || filter === "rule") {
      rules.forEach((r) => {
        const inTitle = r.title.toLowerCase().includes(q);
        const inNumber = r.ruleNumber.toLowerCase().includes(q);
        const inContent = r.content.toLowerCase().includes(q);
        const inSummary = r.summary.toLowerCase().includes(q);
        const inTags = r.tags.some((t) => t.toLowerCase().includes(q));
        if (inTitle || inNumber || inContent || inSummary || inTags) {
          let score = 70;
          if (inTitle) score += 20;
          if (inNumber) score += 15;
          if (inContent) score += 8;
          if (inTags) score += 5;
          const manual = manuals.find((mm) => mm.code === r.manualCode);
          out.push({
            type: "rule",
            refId: r.id,
            title: `${r.ruleNumber} — ${r.title}`,
            snippet: r.summary,
            source: `${r.manualCode} · ${r.ruleNumber}`,
            sourceLabel: manual?.shortTitle || r.manualCode,
            score: Math.min(score, 99),
            highlightedTerms: terms,
            metadata: {
              manual: manual?.title || r.manualCode,
              tags: r.tags.join(", "),
              relatedRules: r.relatedRuleIds.length > 0 ? `${r.relatedRuleIds.length} related` : "—",
            },
          });
        }
      });
    }

    return out.sort((a, b) => b.score - a.score);
  }, [query, filter]);

  const handleSearch = () => {
    if (!query.trim()) return;
    setSearched(true);
    onXpEarn(3, "Knowledge search");
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <Search className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Knowledge Engine</h1>
            <Badge variant="outline" className="text-[10px] py-0">SYSTEM 2</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Semantic search across manuals, rules, and sections. Every result is source-cited.
          </p>
        </div>
      </header>

      {/* Search Bar */}
      <Card className="p-4">
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search postal knowledge... (e.g., 'registration', 'pension', 'Rule 38', 'parcel weight')"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="pl-10 h-12 text-base pr-24"
            />
            <Button
              size="sm"
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8"
            >
              <Sparkles className="h-3.5 w-3.5 mr-1" /> Search
            </Button>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Filter:</span>
            {(["all", "manual", "rule"] as const).map((f) => (
              <Button
                key={f}
                variant={filter === f ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(f)}
                className="text-xs h-7"
              >
                {f === "all" ? "All Sources" : f === "manual" ? "Manuals" : "Rules"}
              </Button>
            ))}
            <span className="ml-auto text-xs text-muted-foreground flex items-center gap-1">
              <Database className="h-3 w-3" />
              {manuals.length} manuals · {rules.length} rules indexed
            </span>
          </div>
        </div>
      </Card>

      {/* Results */}
      {searched && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {results.length > 0 ? (
                <>Found <strong className="text-foreground">{results.length}</strong> matching sources</>
              ) : (
                <>No matches for &ldquo;{query}&rdquo;</>
              )}
            </p>
            {results.length > 0 && (
              <span className="text-xs text-muted-foreground">Sorted by relevance</span>
            )}
          </div>

          {results.length === 0 && (
            <Card className="p-12 text-center">
              <Search className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
              <p className="text-sm text-muted-foreground">
                Try different keywords. Suggestions: <em>registration, pension, Rule 38, parcel, MIS, IPPB, MNOP, DARPAN</em>
              </p>
            </Card>
          )}

          {results.map((r, i) => (
            <motion.div
              key={`${r.type}-${r.refId}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card
                className="p-4 dak-card-hover cursor-pointer"
                onClick={() => setSelected(r)}
              >
                <div className="flex items-start gap-3">
                  <div className={`h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    r.type === "manual" ? "bg-orange-100 dark:bg-orange-950/40 text-orange-600" :
                    r.type === "rule" ? "bg-red-100 dark:bg-red-950/40 text-red-600" :
                    "bg-amber-100 dark:bg-amber-950/40 text-amber-600"
                  }`}>
                    {r.type === "manual" ? <BookOpen className="h-4 w-4" /> :
                     r.type === "rule" ? <FileText className="h-4 w-4" /> :
                     <Layers className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-sm">{r.title}</h3>
                        <Badge variant="outline" className="text-[9px] py-0">
                          {r.type === "manual" ? "Manual" : r.type === "rule" ? "Rule" : "Section"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground flex-shrink-0">
                        <Sparkles className="h-3 w-3 text-primary" />
                        <span className="font-mono">{r.score}% match</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{r.snippet}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap text-[10px]">
                      <Badge variant="secondary" className="text-[10px] py-0">
                        <Quote className="h-2.5 w-2.5 mr-1" />
                        {r.sourceLabel}
                      </Badge>
                      {r.metadata && Object.entries(r.metadata).slice(0, 3).map(([k, v]) => (
                        <span key={k} className="text-muted-foreground">
                          <span className="font-mono">{k}:</span> {v}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-1" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Empty state when no search yet */}
      {!searched && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="h-4 w-4 text-primary" />
              <h3 className="font-bold text-sm">Browse Manuals</h3>
            </div>
            <div className="space-y-1.5 max-h-48 overflow-y-auto dak-scroll">
              {manuals.slice(0, 6).map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    setQuery(m.title.split(" ")[0]);
                    setFilter("manual");
                    setSearched(true);
                  }}
                  className="w-full flex items-center justify-between p-2 rounded-md hover:bg-muted/40 transition-colors text-left"
                >
                  <span className="text-xs font-medium">{m.shortTitle}</span>
                  <Badge variant="outline" className="text-[9px] py-0">{m.category}</Badge>
                </button>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Hash className="h-4 w-4 text-primary" />
              <h3 className="font-bold text-sm">Browse Rules</h3>
            </div>
            <div className="space-y-1.5 max-h-48 overflow-y-auto dak-scroll">
              {rules.slice(0, 6).map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setQuery(r.ruleNumber);
                    setFilter("rule");
                    setSearched(true);
                  }}
                  className="w-full flex items-center justify-between p-2 rounded-md hover:bg-muted/40 transition-colors text-left"
                >
                  <span className="text-xs font-medium">{r.ruleNumber}</span>
                  <Badge variant="outline" className="text-[9px] py-0">{r.title.slice(0, 30)}...</Badge>
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-xl border border-border max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-border bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    selected.type === "manual" ? "bg-orange-100 dark:bg-orange-950/40 text-orange-600" :
                    "bg-red-100 dark:bg-red-950/40 text-red-600"
                  }`}>
                    {selected.type === "manual" ? <BookOpen className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                  </div>
                  <div>
                    <Badge variant="outline" className="text-[9px] py-0 mb-1">
                      {selected.type}
                    </Badge>
                    <h2 className="text-lg font-bold leading-tight">{selected.title}</h2>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <Quote className="h-3 w-3" /> Source: {selected.source}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelected(null)} className="h-7 w-7">
                  ✕
                </Button>
              </div>
            </div>
            <div className="p-4 overflow-y-auto dak-scroll">
              {selected.type === "manual" && (() => {
                const m = manuals.find((mm) => mm.id === selected.refId) as Manual;
                return (
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed">{m.description}</p>
                    <h3 className="font-bold text-xs uppercase text-muted-foreground mt-3">
                      Sections ({m.sections.length})
                    </h3>
                    <div className="space-y-2">
                      {m.sections.map((s, idx) => (
                        <div key={idx} className="flex items-start gap-2 p-2 rounded-md border border-border">
                          <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                            {idx + 1}
                          </div>
                          <div>
                            <div className="font-semibold text-xs">{s.name}</div>
                            <div className="text-[11px] text-muted-foreground mt-0.5">{s.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                      <span className="text-[10px] uppercase font-semibold text-muted-foreground w-full mb-1">
                        Relevant for exams
                      </span>
                      {m.relevance.map((r) => (
                        <Badge key={r} variant="secondary" className="text-[10px] py-0">{r}</Badge>
                      ))}
                    </div>
                  </div>
                );
              })()}
              {selected.type === "rule" && (() => {
                const r = rules.find((rr) => rr.id === selected.refId) as Rule;
                const m = manuals.find((mm) => mm.code === r.manualCode);
                return (
                  <div className="space-y-3">
                    <div className="p-3 rounded-md bg-muted/40 border border-border">
                      <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Summary</div>
                      <p className="text-sm font-medium">{r.summary}</p>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">
                        Full Text — {r.ruleNumber}
                      </div>
                      <p className="text-sm leading-relaxed">{r.content}</p>
                    </div>
                    <div className="p-3 rounded-md bg-orange-50/50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900">
                      <div className="text-[10px] uppercase font-bold text-orange-700 dark:text-orange-300 mb-1">
                        Source Citation
                      </div>
                      <p className="text-xs">
                        <strong>{m?.title}</strong> · {r.ruleNumber}<br />
                        Manual Code: <code className="bg-muted px-1.5 py-0.5 rounded">{r.manualCode}</code><br />
                        Last Updated: {m?.lastUpdated}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {r.tags.map((t) => (
                        <Badge key={t} variant="outline" className="text-[10px] py-0">#{t}</Badge>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
