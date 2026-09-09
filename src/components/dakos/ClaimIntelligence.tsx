"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck, FileText, Clock, ClipboardList, CheckCircle2, ChevronRight, Info,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  claimProductList,
  getClaimsByProduct,
  type ClaimProductCode,
  type ClaimType,
} from "@/data/claimIntelligenceData";

interface Props { onOpenInsurance?: () => void; }

const genericClaimProductList = claimProductList.filter((product) => product.code !== "PLI" && product.code !== "RPLI");

type Panel = "documents" | "steps" | "forms";

const PANELS: Array<{ id: Panel; label: string; icon: typeof FileText }> = [
  { id: "documents", label: "Documents", icon: FileText },
  { id: "steps", label: "Steps", icon: ClipboardList },
  { id: "forms", label: "Forms & notes", icon: Info },
];

export default function ClaimIntelligence({ onOpenInsurance }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<ClaimProductCode>("SB");
  const [selectedClaimType, setSelectedClaimType] = useState<ClaimType | null>(null);
  const [panel, setPanel] = useState<Panel>("documents");
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [reviewed, setReviewed] = useState(false);

  const productClaims = useMemo(
    () => getClaimsByProduct(selectedProduct).filter((claim) => claim.productCode !== "PLI" && claim.productCode !== "RPLI"),
    [selectedProduct],
  );
  const currentClaim = useMemo(
    () => productClaims.find((c) => c.claimType === selectedClaimType) || productClaims[0],
    [productClaims, selectedClaimType],
  );

  const handleProductChange = (code: ClaimProductCode) => {
    setSelectedProduct(code);
    setSelectedClaimType(null);
    setCheckedDocs({});
    setReviewed(false);
    setPanel("documents");
  };

  const handleClaimTypeChange = (type: ClaimType) => {
    setSelectedClaimType(type);
    setCheckedDocs({});
    setReviewed(false);
  };

  const docKey = (i: number) => `${selectedProduct}-${currentClaim?.claimType ?? ""}-${i}`;

  return (
    <div className="min-w-0 max-w-full space-y-4 overflow-x-hidden">
      {/* header */}
      <header className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl dak-gradient flex items-center justify-center shadow-md">
          <ShieldCheck className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Claim Intelligence</h1>
            <Badge variant="outline" className="text-[10px] py-0">PREPARATION ONLY</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Savings-account and certificate document preparation with documents, steps and forms for every claim route.
          </p>
        </div>
      </header>

      <Card className="min-w-0 rounded-lg border-2 p-2 text-center text-[10px] leading-4 border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100">This screen does not connect to CBS, validate an account, promise a payout or estimate a service timeline. <a href="https://www.indiapost.gov.in/banking-services/savings" target="_blank" rel="noreferrer" className="font-bold underline">India Post Savings service</a> · <a href="https://posbseva.indiapost.gov.in" target="_blank" rel="noreferrer" className="font-bold underline">ePassbook</a></Card>

      {/* PLI/RPLI handoff */}
      <Card className="border-rose-200 bg-rose-50/60 p-2.5 dark:border-rose-900 dark:bg-rose-950/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0"><p className="text-xs font-bold text-rose-950 dark:text-rose-100">PLI/RPLI policy claim, maturity, surrender or loan?</p><p className="mt-0.5 text-[10px] leading-4 text-rose-950/75 dark:text-rose-100/75">Use the separate Postal Insurance Intelligence journey for policy-specific official guidance.</p></div>
          {onOpenInsurance && <Button type="button" size="sm" className="h-8 shrink-0 text-xs" onClick={onOpenInsurance}>Open Postal Insurance</Button>}
        </div>
      </Card>

      {/* product picker */}
      <Card className="p-3">
        <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">1 · Select product</div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-1.5">
          {genericClaimProductList.map((p) => (
            <button
              key={p.code}
              onClick={() => handleProductChange(p.code)}
              className={`p-2 rounded-lg border-2 text-center transition-all ${
                selectedProduct === p.code ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              }`}
            >
              <div className="text-xl mb-0.5">{p.icon}</div>
              <div className="text-[10px] font-bold">{p.code}</div>
            </button>
          ))}
        </div>
      </Card>

      {/* claim type picker */}
      {productClaims.length > 0 && (
        <Card className="p-3">
          <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">2 · Select claim type</div>
          <div className="flex gap-2 flex-wrap">
            {productClaims.map((c) => (
              <Button
                key={c.claimType}
                variant={(selectedClaimType || productClaims[0].claimType) === c.claimType ? "default" : "outline"}
                size="sm"
                onClick={() => handleClaimTypeChange(c.claimType)}
                className="text-xs h-8"
              >
                {c.claimTypeLabel}
              </Button>
            ))}
          </div>
        </Card>
      )}

      {/* claim detail with tabs */}
      {currentClaim && (
        <motion.div
          key={currentClaim.productCode + currentClaim.claimType}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          {/* summary card */}
          <Card className="overflow-hidden">
            <div className="flex items-start gap-3 bg-gradient-to-r from-orange-50 to-red-50 p-3 dark:from-orange-950/20 dark:to-red-950/20">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg dak-gradient text-xl shadow-sm">
                {currentClaim.productIcon}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold">{currentClaim.productName} — {currentClaim.claimTypeLabel}</h3>
                <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{currentClaim.description}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px] py-0">
                    <Clock className="h-2.5 w-2.5 mr-1" /> {currentClaim.timeline}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* 3 · tab strip */}
          <div className="flex gap-1.5 overflow-x-auto border-b border-border dak-scroll">
            {PANELS.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} type="button" onClick={() => setPanel(item.id)}
                  className={`relative flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-semibold ${panel === item.id ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                  <Icon className="h-3.5 w-3.5" />3 · {item.label}
                  {panel === item.id && <span className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={panel} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
              {/* ── DOCUMENTS tab: tickable checklist ── */}
              {panel === "documents" && (
                <Card className="p-3">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                    <FileText className="h-4 w-4 text-primary" /> Tick each document the customer already has
                  </p>
                  <div className="space-y-1.5">
                    {currentClaim.documents.map((doc, i) => {
                      const key = docKey(i);
                      const checked = !!checkedDocs[key];
                      return (
                        <label
                          key={key}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 transition-colors ${checked ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/20" : "border-border bg-card hover:border-primary/30"}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => setCheckedDocs((v) => ({ ...v, [key]: e.target.checked }))}
                            className="mt-0.5 h-4 w-4 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold">{doc.name}</div>
                            {doc.notes && <div className="text-[10px] text-muted-foreground mt-0.5">{doc.notes}</div>}
                          </div>
                          <Badge variant={doc.required ? "default" : "outline"} className="text-[9px] py-0 shrink-0">
                            {doc.required ? "Required" : "Optional"}
                          </Badge>
                        </label>
                      );
                    })}
                  </div>
                  <Button className="w-full mt-3" size="sm" onClick={() => setReviewed(true)}>
                    <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> Review preparation details
                  </Button>
                  {reviewed && (
                    <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                      className="mt-3 rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs leading-5 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100">
                      <p className="font-bold">Details recorded for official review</p>
                      <p className="mt-1">This local checklist is not an eligibility decision, account validation, payment quote or settlement commitment. Take the original records to the concerned post office for the applicable official claim route.</p>
                    </motion.div>
                  )}
                </Card>
              )}

              {/* ── STEPS tab: compact timeline ── */}
              {panel === "steps" && (
                <Card className="p-3">
                  <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold">
                    <ClipboardList className="h-4 w-4 text-primary" /> What happens, in order ({currentClaim.process.length} steps)
                  </p>
                  <div className="relative space-y-2 pl-1">
                    {currentClaim.process.map((step, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                        className="flex items-start gap-3 rounded-lg border border-border bg-card p-2.5">
                        <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full dak-gradient text-white font-bold text-xs">
                          {step.step}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold">{step.title}</div>
                          <div className="text-[11px] text-muted-foreground mt-0.5">{step.description}</div>
                          <div className="mt-1 flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className="text-[9px] py-0"><Clock className="h-2.5 w-2.5 mr-0.5" /> {step.duration}</Badge>
                            <Badge variant="outline" className="text-[9px] py-0">{step.responsible}</Badge>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              )}

              {/* ── FORMS & NOTES tab ── */}
              {panel === "forms" && (
                <div className="space-y-3">
                  <Card className="p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                      <ClipboardList className="h-4 w-4 text-primary" /> Forms required
                    </p>
                    {currentClaim.forms.length > 0 ? (
                      <div className="space-y-1.5">
                        {currentClaim.forms.map((form, i) => (
                          <div key={i} className="rounded-md border border-border bg-card p-2.5">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" className="text-[9px] py-0 font-mono">{form.formNumber}</Badge>
                              <span className="text-xs font-semibold">{form.formName}</span>
                            </div>
                            <div className="text-[10px] text-muted-foreground mt-1">{form.purpose}</div>
                            <div className="text-[10px] text-muted-foreground mt-0.5">Available at: {form.where}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No specific forms required for this claim type.</p>
                    )}
                  </Card>

                  <Card className="p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                      <Info className="h-4 w-4 text-primary" /> Related circulars
                    </p>
                    {currentClaim.relatedCirculars.length > 0 ? (
                      <div className="space-y-1.5">
                        {currentClaim.relatedCirculars.map((c, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 rounded-md border border-border bg-card">
                            <Badge variant="outline" className="text-[9px] py-0 font-mono">{c.circularNo}</Badge>
                            <span className="text-[11px]">{c.title}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No specific circulars for this claim type.</p>
                    )}
                  </Card>

                  {currentClaim.notes && currentClaim.notes.length > 0 && (
                    <Card className="p-3 bg-amber-50/50 dark:bg-amber-950/10 border-amber-200 dark:border-amber-900">
                      <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold">Important notes</p>
                      <div className="space-y-1">
                        {currentClaim.notes.map((note, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs">
                            <ChevronRight className="h-3 w-3 text-amber-600 flex-shrink-0 mt-0.5" />
                            <span>{note}</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
