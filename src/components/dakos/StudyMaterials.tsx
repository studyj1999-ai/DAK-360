"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Search,
  Clock,
  ChevronDown,
  FileText,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { studyMaterials, studyMaterialStats } from "@/data/studyMaterialsData";

export default function StudyMaterials() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(studyMaterials[0]?.id || null);

  const filtered = useMemo(() => {
    if (!search) return studyMaterials;
    const q = search.toLowerCase();
    return studyMaterials.filter(
      (m) =>
        m.topic.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.content.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="space-y-3">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        <Card className="p-2 text-center">
          <BookOpen className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{studyMaterialStats.totalMaterials}</div>
          <div className="text-[8px] uppercase text-muted-foreground">Topics</div>
        </Card>
        <Card className="p-2 text-center">
          <FileText className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{Math.round(studyMaterialStats.totalChars / 1000)}K</div>
          <div className="text-[8px] uppercase text-muted-foreground">Content</div>
        </Card>
        <Card className="p-2 text-center">
          <Clock className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">~2.5h</div>
          <div className="text-[8px] uppercase text-muted-foreground">Read Time</div>
        </Card>
        <Card className="p-2 text-center">
          <Search className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{studyMaterialStats.subjects.length}</div>
          <div className="text-[8px] uppercase text-muted-foreground">Subjects</div>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          placeholder="Search study materials..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-9 text-sm"
        />
      </div>

      {/* Materials List */}
      <div className="space-y-2">
        {filtered.map((m, i) => {
          const isOpen = expandedId === m.id;
          return (
            <Card key={m.id} className="overflow-hidden">
              <button
                onClick={() => setExpandedId(isOpen ? null : m.id)}
                className="w-full text-left p-3 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <BookOpen className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                      <h3 className="font-bold text-xs">{m.topic}</h3>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Badge variant="outline" className="text-[9px] py-0">{m.subject}</Badge>
                      <Badge variant="outline" className="text-[9px] py-0">
                        <Clock className="h-2.5 w-2.5 mr-0.5" />{m.estimatedReadTime}
                      </Badge>
                      {m.examCodes.slice(0, 4).map((e) => (
                        <Badge key={e} variant="secondary" className="text-[9px] py-0">{e}</Badge>
                      ))}
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1 line-clamp-1">{m.source}</p>
                  </div>
                  <ChevronDown className={`h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-border">
                  <div className="max-h-[600px] overflow-y-auto dak-scroll p-4 bg-muted/10">
                    <div className="text-xs leading-relaxed whitespace-pre-wrap break-words">
                      {m.content}
                    </div>
                  </div>
                  <div className="px-4 py-2 border-t border-border bg-card">
                    <span className="text-[10px] text-muted-foreground">
                      Source: {m.source} · {m.content.length.toLocaleString()} characters
                    </span>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="p-8 text-center">
          <Search className="h-8 w-8 mx-auto text-muted-foreground mb-2 opacity-50" />
          <p className="text-xs text-muted-foreground">No materials match your search.</p>
        </Card>
      )}
    </div>
  );
}
