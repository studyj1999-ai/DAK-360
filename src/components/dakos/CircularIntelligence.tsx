"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileStack,
  Filter,
  Upload,
  Sparkles,
  AlertTriangle,
  Link2,
  CheckCircle2,
  ChevronDown,
  Calendar,
  FileText,
  ArrowRight,
  Zap,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { circulars, rules, manuals, type Circular } from "@/data/dakOSData";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
}

type View = "library" | "upload";

export default function CircularIntelligence({ onXpEarn }: Props) {
  const [view, setView] = useState<View>("library");
  const [filter, setFilter] = useState<string>("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  // Upload simulation state
  const [uploading, setUploading] = useState(false);
  const [uploadStage, setUploadStage] = useState<string>("");
  const [uploadedCircular, setUploadedCircular] = useState<Circular | null>(null);

  const categories = ["All", "SB Order", "PLI", "Establishment", "IT", "Mail Operations", "Parcel", "Recruitment", "Training"];
  const filtered = filter === "All" ? circulars : circulars.filter((c) => c.category === filter);

  const simulateUpload = () => {
    setUploading(true);
    setUploadStage("Uploading PDF...");
    setTimeout(() => setUploadStage("Running OCR (Tesseract + Indic pack)..."), 800);
    setTimeout(() => setUploadStage("Extracting text & metadata..."), 1600);
    setTimeout(() => setUploadStage("Chunking & embedding (384-dim)..."), 2400);
    setTimeout(() => setUploadStage("Generating AI summary..."), 3200);
    setTimeout(() => setUploadStage("Detecting impacted rules..."), 4000);
    setTimeout(() => setUploadStage("Linking to knowledge graph..."), 4800);
    setTimeout(() => {
      setUploadStage("");
      setUploading(false);
      setUploadedCircular({
        id: "cir-new",
        circularNo: "SB Order 18/2025",
        title: "Revision of TD interest rates for Q3 FY26",
        issueDate: "2025-09-30",
        subject: "TD rates revised for Oct-Dec 2025",
        category: "SB Order",
        circle: null,
        content: "Government of India notifies revised interest rates for Time Deposit scheme for Q3 FY26 effective 1 October 2025. 1-yr TD: 6.9%, 2-yr TD: 7.0%, 3-yr TD: 7.1%, 5-yr TD: 7.5% (unchanged). All post offices to update CBS systems by 30 September 2025 EOD.",
        summary: "Q3 FY26 TD rates: 1yr 6.9%, 2yr 7.0%, 3yr 7.1%, 5yr 7.5% (unchanged). CBS update by 30 Sep EOD.",
        impactAnalysis: {
          affectedRules: ["TD Rule 4"],
          affectedManuals: ["SB_MANUAL"],
          keyChanges: [
            "1-yr TD rate: 6.9% (no change)",
            "2-yr TD rate: 7.0% (no change)",
            "3-yr TD rate: 7.1% (no change)",
            "5-yr TD rate: 7.5% (no change)",
          ],
          actionRequired: [
            "Update CBS with effective dates",
            "Display revised TD rates at counters",
            "Inform SB officials",
          ],
        },
        relatedRuleIds: [],
        uploadedBy: "You (demo)",
      });
      onXpEarn(30, "Processed new circular via AI pipeline");
    }, 5600);
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <FileStack className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Circular Intelligence</h1>
            <Badge variant="outline" className="text-[10px] py-0">SYSTEM 5</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Transform circulars into intelligence · AI-extract metadata, impact analysis, rule-linking
          </p>
        </div>
      </header>

      <div className="flex items-center gap-1.5 border-b border-border">
        {[
          { id: "library" as View, label: "Circular Library", icon: FileText },
          { id: "upload" as View, label: "Upload & Process", icon: Upload },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setView(t.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors ${
                view === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              {view === t.id && (
                <motion.div layoutId="cir-tab" className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
        >
          {view === "library" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="h-3.5 w-3.5 text-muted-foreground" />
                {categories.map((c) => (
                  <Button key={c} variant={filter === c ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setFilter(c)}>
                    {c}
                  </Button>
                ))}
              </div>

              <div className="space-y-2">
                {filtered.map((c, i) => {
                  const isOpen = expanded === c.id;
                  return (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Card className="overflow-hidden">
                        <button
                          onClick={() => setExpanded(isOpen ? null : c.id)}
                          className="w-full text-left p-4 hover:bg-muted/30 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <Badge variant="secondary" className="text-[10px] py-0 font-mono">{c.circularNo}</Badge>
                              <Badge variant="outline" className="text-[10px] py-0">{c.category}</Badge>
                              {c.circle && <Badge variant="outline" className="text-[10px] py-0">Circle: {c.circle}</Badge>}
                              <Badge variant="outline" className="text-[10px] py-0">
                                <Calendar className="h-2.5 w-2.5 mr-0.5" /> {c.issueDate}
                              </Badge>
                              <Badge variant="outline" className="text-[10px] py-0 text-primary">
                                <Link2 className="h-2.5 w-2.5 mr-0.5" /> {c.impactAnalysis.affectedRules.length} rules
                              </Badge>
                            </div>
                            <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform flex-shrink-0 ${isOpen ? "rotate-180" : ""}`} />
                          </div>
                          <h3 className="font-bold text-sm mb-1">{c.title}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-1">{c.summary}</p>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-4 pt-2 border-t border-border space-y-3">
                                <div>
                                  <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Full Content</div>
                                  <p className="text-xs leading-relaxed">{c.content}</p>
                                </div>

                                {/* AI Summary */}
                                <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                                  <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1 flex items-center gap-1">
                                    <Sparkles className="h-3 w-3" /> AI Summary
                                  </div>
                                  <p className="text-xs">{c.summary}</p>
                                </div>

                                {/* Impact Analysis */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  <div className="p-3 rounded-md bg-orange-50/50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900">
                                    <div className="text-[10px] uppercase font-bold text-orange-700 dark:text-orange-300 mb-1 flex items-center gap-1">
                                      <AlertTriangle className="h-3 w-3" /> Key Changes Detected
                                    </div>
                                    <ul className="space-y-0.5 text-xs">
                                      {c.impactAnalysis.keyChanges.map((k, idx) => (
                                        <li key={idx} className="flex items-start gap-1">
                                          <ArrowRight className="h-3 w-3 mt-0.5 text-orange-600 flex-shrink-0" />
                                          <span>{k}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div className="p-3 rounded-md bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">
                                    <div className="text-[10px] uppercase font-bold text-red-700 dark:text-red-300 mb-1 flex items-center gap-1">
                                      <CheckCircle2 className="h-3 w-3" /> Action Required
                                    </div>
                                    <ul className="space-y-0.5 text-xs">
                                      {c.impactAnalysis.actionRequired.map((a, idx) => (
                                        <li key={idx} className="flex items-start gap-1">
                                          <CheckCircle2 className="h-3 w-3 mt-0.5 text-red-600 flex-shrink-0" />
                                          <span>{a}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>

                                {/* Linked Rules & Manuals */}
                                <div>
                                  <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1.5 flex items-center gap-1">
                                    <Link2 className="h-3 w-3" /> Linked Knowledge Graph Entities
                                  </div>
                                  <div className="space-y-1.5">
                                    {c.impactAnalysis.affectedRules.length > 0 && (
                                      <div>
                                        <div className="text-[10px] font-semibold text-muted-foreground mb-0.5">Affected Rules:</div>
                                        <div className="flex flex-wrap gap-1">
                                          {c.impactAnalysis.affectedRules.map((r) => {
                                            const rule = rules.find((rr) => rr.ruleNumber === r || rr.id === r);
                                            return (
                                              <Badge key={r} variant="outline" className="text-[10px] py-0">
                                                <FileText className="h-2.5 w-2.5 mr-1" />
                                                {rule ? `${rule.ruleNumber} — ${rule.title.slice(0, 25)}` : r}
                                              </Badge>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    )}
                                    <div>
                                      <div className="text-[10px] font-semibold text-muted-foreground mb-0.5">Affected Manuals:</div>
                                      <div className="flex flex-wrap gap-1">
                                        {c.impactAnalysis.affectedManuals.map((m) => {
                                          const manual = manuals.find((mm) => mm.code === m);
                                          return (
                                            <Badge key={m} variant="outline" className="text-[10px] py-0">
                                              <FileText className="h-2.5 w-2.5 mr-1" />
                                              {manual?.shortTitle || m}
                                            </Badge>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="text-[10px] text-muted-foreground pt-2 border-t border-border">
                                  Uploaded by: <strong>{c.uploadedBy}</strong>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {view === "upload" && (
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Upload className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-sm">Circular Ingestion Pipeline</h3>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                Upload a PDF circular. The AI pipeline will OCR it, extract metadata, generate summary, detect changes, link to rules & manuals, and add to the knowledge graph.
              </p>

              {!uploading && !uploadedCircular && (
                <div
                  onClick={simulateUpload}
                  className="border-2 border-dashed border-primary/40 rounded-xl p-10 text-center cursor-pointer hover:bg-primary/5 transition-colors"
                >
                  <Upload className="h-10 w-10 mx-auto text-primary mb-2 opacity-70" />
                  <p className="font-semibold text-sm">Click to simulate PDF upload</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Supports: PDF, DOCX, PPT, scanned images · OCR with Indic language pack
                  </p>
                </div>
              )}

              {uploading && (
                <div className="space-y-3">
                  <div className="flex items-center justify-center py-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent"
                    />
                  </div>
                  <div className="text-center text-sm font-semibold">{uploadStage}</div>
                  <Progress value={70} className="h-1.5" />
                  <p className="text-[10px] text-center text-muted-foreground">
                    Processing on RAG pipeline · ~6 sec total
                  </p>
                </div>
              )}

              {uploadedCircular && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="p-3 rounded-md bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-sm text-green-900 dark:text-green-100">Circular processed successfully!</div>
                      <div className="text-xs text-green-700 dark:text-green-300">
                        Added to knowledge graph · {uploadedCircular.impactAnalysis.affectedRules.length} rules linked
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-border bg-muted/30">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge variant="secondary" className="text-[10px] py-0 font-mono">{uploadedCircular.circularNo}</Badge>
                      <Badge variant="outline" className="text-[10px] py-0">{uploadedCircular.category}</Badge>
                      <Badge variant="outline" className="text-[10px] py-0">
                        <Calendar className="h-2.5 w-2.5 mr-0.5" /> {uploadedCircular.issueDate}
                      </Badge>
                    </div>
                    <h4 className="font-bold text-sm mb-1">{uploadedCircular.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{uploadedCircular.summary}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
                      <div className="p-2 rounded bg-orange-50/50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900">
                        <div className="text-[10px] uppercase font-bold text-orange-700 dark:text-orange-300 mb-1">AI Detected Changes</div>
                        <ul className="space-y-0.5 text-[11px]">
                          {uploadedCircular.impactAnalysis.keyChanges.map((k, i) => (
                            <li key={i}>• {k}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-2 rounded bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">
                        <div className="text-[10px] uppercase font-bold text-red-700 dark:text-red-300 mb-1">Action Required</div>
                        <ul className="space-y-0.5 text-[11px]">
                          {uploadedCircular.impactAnalysis.actionRequired.map((a, i) => (
                            <li key={i}>✓ {a}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" onClick={() => { setUploadedCircular(null); }} className="w-full">
                    <Zap className="h-3.5 w-3.5 mr-2" /> Process Another Circular
                  </Button>
                </motion.div>
              )}
            </Card>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
