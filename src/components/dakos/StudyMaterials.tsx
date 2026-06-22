"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Search,
  Clock,
  ChevronDown,
  FileText,
  CheckCircle2,
  Layers,
  Award,
  Hash,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { digitalNotes, digitalNotesStats, type DigitalNote } from "@/data/digitalNotesData";

const difficultyColors: Record<DigitalNote["difficulty"], string> = {
  Basic: "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300",
  Intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  Advanced: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
};

export default function StudyMaterials() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(digitalNotes[0]?.id || null);
  const [filterExam, setFilterExam] = useState<string>("All");

  const exams = ["All", "MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"];

  const filtered = useMemo(() => {
    let result = digitalNotes;
    if (filterExam !== "All") {
      result = result.filter((n) => n.examCodes.includes(filterExam));
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (n) =>
          n.syllabusTopic.toLowerCase().includes(q) ||
          n.chapter.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.keyPoints.some((kp) => kp.toLowerCase().includes(q))
      );
    }
    return result;
  }, [search, filterExam]);

  return (
    <div className="space-y-3">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        <Card className="p-2 text-center">
          <BookOpen className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{digitalNotesStats.totalNotes}</div>
          <div className="text-[8px] uppercase text-muted-foreground">Notes</div>
        </Card>
        <Card className="p-2 text-center">
          <Layers className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{digitalNotesStats.totalKeyPoints}</div>
          <div className="text-[8px] uppercase text-muted-foreground">Key Points</div>
        </Card>
        <Card className="p-2 text-center">
          <FileText className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">{Math.round(digitalNotesStats.totalChars / 1000)}K</div>
          <div className="text-[8px] uppercase text-muted-foreground">Content</div>
        </Card>
        <Card className="p-2 text-center">
          <Clock className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
          <div className="text-base font-bold">~3h</div>
          <div className="text-[8px] uppercase text-muted-foreground">Read Time</div>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          placeholder="Search notes by topic, chapter, content, or key points..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-9 text-sm"
        />
      </div>

      {/* Exam filter */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {exams.map((e) => (
          <button
            key={e}
            onClick={() => setFilterExam(e)}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors ${
              filterExam === e ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"
            }`}
          >
            {e}
          </button>
        ))}
      </div>

      {/* Notes List */}
      <div className="space-y-2">
        {filtered.map((note, i) => {
          const isOpen = expandedId === note.id;
          return (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.2) }}
            >
              <Card className="overflow-hidden">
                {/* Header — clickable */}
                <button
                  onClick={() => setExpandedId(isOpen ? null : note.id)}
                  className="w-full text-left p-3 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <BookOpen className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                        <h3 className="font-bold text-xs">{note.syllabusTopic}</h3>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Badge variant="outline" className="text-[9px] py-0">{note.chapter}</Badge>
                        <Badge variant="outline" className="text-[9px] py-0">{note.manual}</Badge>
                        <Badge className={`text-[9px] py-0 ${difficultyColors[note.difficulty]}`}>
                          {note.difficulty}
                        </Badge>
                        <Badge variant="outline" className="text-[9px] py-0">
                          <Clock className="h-2.5 w-2.5 mr-0.5" />{note.estimatedReadTime}
                        </Badge>
                        {note.examCodes.map((e) => (
                          <Badge key={e} variant="secondary" className="text-[9px] py-0">{e}</Badge>
                        ))}
                      </div>
                    </div>
                    <ChevronDown className={`h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </div>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div className="border-t border-border">
                    {/* Key Points — visual highlights */}
                    <div className="p-3 bg-gradient-to-r from-orange-50/50 to-red-50/50 dark:from-orange-950/10 dark:to-red-950/10 border-b border-border">
                      <h4 className="font-bold text-xs mb-2 flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-primary" />
                        Key Points for Exam
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                        {note.keyPoints.map((kp, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 p-1.5 rounded-md bg-card border border-border">
                            <CheckCircle2 className="h-3 w-3 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-[11px] leading-snug">{kp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Related Rules */}
                    <div className="p-2 px-3 bg-muted/20 border-b border-border">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Hash className="h-3 w-3 text-muted-foreground" />
                        <span className="text-[10px] font-semibold text-muted-foreground">Related:</span>
                        {note.relatedRules.map((r, idx) => (
                          <Badge key={idx} variant="outline" className="text-[9px] py-0 font-mono">{r}</Badge>
                        ))}
                      </div>
                    </div>

                    {/* Full content — scrollable reader */}
                    <div className="max-h-[500px] overflow-y-auto dak-scroll p-4">
                      <div className="text-xs leading-relaxed whitespace-pre-wrap break-words">
                        {note.content}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="px-4 py-2 border-t border-border bg-card">
                      <span className="text-[10px] text-muted-foreground">
                        Source: {note.manual} · {note.content.length.toLocaleString()} characters · {note.estimatedReadTime} read
                      </span>
                    </div>
                  </div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="p-8 text-center">
          <Search className="h-8 w-8 mx-auto text-muted-foreground mb-2 opacity-50" />
          <p className="text-xs text-muted-foreground">No notes match your search.</p>
        </Card>
      )}
    </div>
  );
}
