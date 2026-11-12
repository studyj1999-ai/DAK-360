"use client";

import { useState } from "react";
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
  Radio,
  ExternalLink,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { circulars, rules, manuals } from "@/data/dakOSData";
import { INDIA_POST_ORDERS_URL } from "@/lib/officialOrders";
import { useOfficialOrders } from "@/lib/useOfficialOrders";
import BackBar from "./BackBar";

interface Props {
  onXpEarn: (amount: number, reason?: string) => void;
  /** Back to the app home — this section has no sidebar entry of its own. */
  onBack?: () => void;
}

type View = "library" | "upload";

export default function CircularIntelligence({ onXpEarn, onBack }: Props) {
  const [view, setView] = useState<View>("library");
  const [filter, setFilter] = useState<string>("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const official = useOfficialOrders();

  const categories = ["All", "SB Order", "PLI", "Establishment", "IT", "Mail Operations", "Parcel", "Recruitment", "Training"];
  const filtered = filter === "All" ? circulars : circulars.filter((c) => c.category === filter);

  return (
    <div className="space-y-4">
      {/* Sticky back row — this section hides from the sidebar, so the way
          back to the Dashboard stays pinned and always one tap away. */}
      {onBack && <BackBar onBack={onBack} label="Dashboard" />}

      <header className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <FileStack className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Circular Intelligence</h1>
            <Badge variant="outline" className="text-[10px] py-0">SYSTEM 5</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Reference library · official orders feed live from indiapost.gov.in · file ingestion not active yet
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
              {/* Official live feed — every order straight from indiapost.gov.in */}
              <Card className="overflow-hidden border-emerald-500/30">
                <button
                  onClick={() => setOrdersOpen((v) => !v)}
                  className="w-full text-left p-4 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        <Radio className="h-3 w-3" /> Live official feed
                      </span>
                      <Badge variant="outline" className="text-[10px] py-0">indiapost.gov.in</Badge>
                      {official.status === "live" && (
                        <Badge variant="outline" className="text-[10px] py-0 text-emerald-600 dark:text-emerald-400">{official.orders.length} documents</Badge>
                      )}
                    </div>
                    <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform flex-shrink-0 ${ordersOpen ? "rotate-180" : ""}`} />
                  </div>
                  <h3 className="font-bold text-sm mb-1">Orders &amp; Notices — straight from the source</h3>
                  <p className="text-xs text-muted-foreground">
                    {official.status === "loading" && "Connecting to the official India Post page…"}
                    {official.status === "live" &&
                      `Fetched ${new Date(official.fetchedAt ?? Date.now()).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })} — newest first, tap a document to open its official PDF.`}
                    {official.status === "offline" && "The official feed is unreachable right now — use the source link below and verify there."}
                  </p>
                </button>
                <AnimatePresence>
                  {ordersOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-1 border-t border-border space-y-2">
                        {official.status === "loading" && (
                          <p className="text-xs text-muted-foreground py-2">Loading the official list…</p>
                        )}
                        {official.status === "offline" && (
                          <div className="p-3 rounded-md bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200 dark:border-amber-900 text-xs">
                            <p className="font-semibold">Official feed unreachable</p>
                            <p className="mt-1 text-muted-foreground">{official.note}</p>
                          </div>
                        )}
                        {official.status === "live" && official.orders.map((o) => (
                          <div key={o.id} className="flex items-center gap-2 p-2 rounded-lg border border-border/60 hover:border-emerald-500/40 transition-colors">
                            <Badge variant="secondary" className="text-[10px] py-0 font-mono shrink-0">{o.displayDate}</Badge>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-semibold truncate">{o.title}</div>
                              <div className="text-[10px] text-muted-foreground">{[o.size, o.version].filter(Boolean).join(" · ")}</div>
                            </div>
                            <a
                              href={o.pdfUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 transition shrink-0"
                            >
                              <FileText className="h-3 w-3" /> PDF
                            </a>
                          </div>
                        ))}
                        <a
                          href={INDIA_POST_ORDERS_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline pt-1"
                        >
                          Open the official Orders and Notices page <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>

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
                                          <ArrowRight className="h-3 w-3 mt-0.5 text-orange-600 dark:text-orange-400 flex-shrink-0" />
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
                                          <CheckCircle2 className="h-3 w-3 mt-0.5 text-red-600 dark:text-red-400 flex-shrink-0" />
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
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Upload className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-sm">Circular Ingestion Pipeline</h3>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                This reference screen previously animated a fabricated extraction result. It no longer claims that a file was uploaded, OCR&apos;d or added to a knowledge graph.
              </p>
              <div className="border-2 border-dashed border-amber-300 dark:border-amber-800 rounded-xl p-8 text-center bg-amber-50/50 dark:bg-amber-950/10">
                <AlertTriangle className="h-7 w-7 mx-auto text-amber-600 dark:text-amber-400 mb-2" />
                <p className="font-semibold text-sm">Manual import is not active yet</p>
                <p className="text-xs text-muted-foreground mt-1 max-w-lg mx-auto">
                  A real version needs secure file storage, OCR/extraction, source review, approval and backend persistence. Until then, use the library as reference only and verify documents at the official India Post source.
                </p>
                <a href="https://www.indiapost.gov.in/documents/ordersandnotices" target="_blank" rel="noreferrer" className="inline-flex mt-4 text-xs text-primary hover:underline">
                  Open official Orders and Notices <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </a>
              </div>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
