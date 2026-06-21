"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Search,
  FileText,
  Filter,
  Calendar,
  Tag,
  ChevronRight,
  Layers,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { postalManuals, type PostalManual } from "@/data/postalData";

const categoryColors: Record<PostalManual["category"], string> = {
  "PO Guide": "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
  "Postal Manual": "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
  "IT & Modernization": "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  "Rules & Acts": "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
};

const categories: (PostalManual["category"] | "All")[] = [
  "All",
  "PO Guide",
  "Postal Manual",
  "IT & Modernization",
  "Rules & Acts",
];

export default function ManualsLibrary() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [selectedManual, setSelectedManual] = useState<PostalManual | null>(null);

  const filtered = useMemo(() => {
    return postalManuals.filter((m) => {
      const matchesCategory = filter === "All" || m.category === filter;
      const matchesSearch =
        !search ||
        m.title.toLowerCase().includes(search.toLowerCase()) ||
        m.description.toLowerCase().includes(search.toLowerCase()) ||
        m.sections.some(
          (s) =>
            s.name.toLowerCase().includes(search.toLowerCase()) ||
            s.description.toLowerCase().includes(search.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [search, filter]);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Postal Manuals Library</h1>
            <p className="text-sm text-muted-foreground">
              Searchable knowledge base of PO Guides, Postal Manuals, IT Modernization & FR-SR rules.
            </p>
          </div>
        </div>
      </header>

      {/* Search + Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search manuals, sections, topics... (e.g., 'registration', 'money order')"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {categories.map((c) => (
            <Button
              key={c}
              variant={filter === c ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(c)}
              className="text-xs"
            >
              {c}
            </Button>
          ))}
        </div>
      </div>

      {/* Manuals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((manual, i) => (
          <motion.div
            key={manual.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card
              className="p-5 h-full dak-card-hover cursor-pointer"
              onClick={() => setSelectedManual(manual)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <Badge className={categoryColors[manual.category]} variant="secondary">
                  {manual.category}
                </Badge>
              </div>
              <h3 className="font-bold text-base mb-1">{manual.title}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                {manual.description}
              </p>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Layers className="h-3 w-3" />
                  <span>{manual.sections.length} sections</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{manual.lastUpdated}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-border">
                {manual.relevance.slice(0, 4).map((r) => (
                  <Badge key={r} variant="outline" className="text-[10px] py-0">
                    {r}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="p-12 text-center">
          <Search className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-muted-foreground">No manuals found matching your search.</p>
        </Card>
      )}

      {/* Manual Detail Modal */}
      {selectedManual && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedManual(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl border border-border max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-border bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="h-12 w-12 rounded-xl dak-gradient flex items-center justify-center flex-shrink-0">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <Badge className={categoryColors[selectedManual.category]} variant="secondary">
                      {selectedManual.category}
                    </Badge>
                    <h2 className="text-xl font-bold mt-1">{selectedManual.title}</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {selectedManual.lastUpdated} · {selectedManual.sections.length} sections
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedManual(null)}>
                  ✕
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                {selectedManual.description}
              </p>
            </div>
            <div className="p-6 overflow-y-auto dak-scroll space-y-3">
              <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground flex items-center gap-2">
                <Tag className="h-3.5 w-3.5" />
                Key Sections
              </h3>
              {selectedManual.sections.map((section, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors"
                >
                  <div className="h-7 w-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{section.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{section.description}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 ml-auto text-muted-foreground flex-shrink-0" />
                </div>
              ))}
              <div className="pt-4 border-t border-border">
                <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-2">
                  Relevant for Exams
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedManual.relevance.map((r) => (
                    <Badge key={r} variant="secondary">
                      {r}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
