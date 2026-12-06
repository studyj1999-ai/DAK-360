"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardCheck, Stamp, Globe2, ArrowRight, Ban, Landmark, HandCoins,
  PlaneTakeoff, Ship, AlertTriangle, ExternalLink, CheckCircle2, Circle,
  FileWarning, ChevronDown, Plus, Trash2, Copy, Scale, ShieldAlert,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/* ─────────────────────────────────────────────────────────────────────
 * The Customs Desk — Single, authoritative guide to foreign post customs.
 * Consolidates CN22 vs CN23 rules without redundant repetitions:
 * - CN22: Letter post / small packets <= 2 kg AND value <= 300 SDR
 * - CN23: Any item > 300 SDR, OR weight > 2 kg, OR any Postal Parcel (CP)
 * ───────────────────────────────────────────────────────────────────── */

const SDR_INR_APPROX = 113;
const SDR_LINE = 300;
const PROHIBITED_URL = "https://www.indiapost.gov.in/mailproducts/prohibited-items";

const fade = (i: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: i * 0.03, duration: 0.2 },
});

const CHECKLIST: { title: string; note: string }[] = [
  {
    title: "CN22 or CN23 fixed to the outside — filled truthfully",
    note: "Itemized description in English or French with declared values. Travels on the outside of the packet.",
  },
  {
    title: "Sender's full name and return address on the item",
    note: "Mandatory on all international mail — an unreturnable foreign parcel cannot be rescued.",
  },
  {
    title: "Recipient's full address — country in capitals and postal/ZIP code",
    note: "Proper routing depends on accurate destination postal codes.",
  },
  {
    title: "Prohibited articles verified",
    note: "Narcotics, explosives, flammable liquids, live animals, or currency/gold bullion above limits.",
  },
  {
    title: "Destination country's specific conditions checked",
    note: "Verify destination-specific import prohibitions on the official India Post portal.",
  },
  {
    title: "Lithium batteries & electronics declared",
    note: "Must comply with ICAO/IATA dangerous goods air regulations.",
  },
  {
    title: "Rigid, tamper-evident packaging",
    note: "Clean outer wrap with no prior barcodes or shipping labels.",
  },
  {
    title: "Weight checked against mail class ceiling",
    note: "Letters and small packets up to 2 kg; foreign parcels up to 20 kg.",
  },
  {
    title: "Gift vs Commercial Export documentation",
    note: "Bona-fide gifts require declaration only; commercial shipments require Postal Bill of Export (PBE), invoice, IEC and GSTN.",
  },
];

const RED_LINES = [
  "Narcotic drugs and psychotropic substances (absolute prohibition)",
  "Arms, ammunition, explosives and flammable materials",
  "Indecent, obscene, or seditious literature",
  "Gold coins or bullion exceeding ₹20,000 in value",
  "Noxious, corrosive, or toxic substances",
  "Live animals (except bees, silkworms, and leeches in approved containers)",
];

export default function CustomsDeskGuide() {
  const [checked, setChecked] = useState<number[]>([]);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [weightInput, setWeightInput] = useState<string>("500");
  const [mailCategory, setMailCategory] = useState<"packet" | "parcel" | "ems">("packet");
  const [formItems, setFormItems] = useState<Array<{ id: number; desc: string; qty: string; val: string }>>([
    { id: 1, desc: "", qty: "1", val: "" },
  ]);

  const toggle = (i: number) =>
    setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));

  const setItem = (id: number, key: "desc" | "qty" | "val", value: string) =>
    setFormItems((rows) => rows.map((r) => (r.id === id ? { ...r, [key]: value } : r)));

  const weightNum = Number(weightInput) || 0;

  // Single source of truth calculation for CN22 vs CN23
  const decl = useMemo(() => {
    const lines = formItems.filter((r) => r.desc.trim() !== "" && Number(r.val) > 0);
    const total = lines.reduce((sum, r) => sum + Number(r.val), 0);
    const sdr = total > 0 ? total / SDR_INR_APPROX : 0;

    let verdict: "CN22" | "CN23" = "CN22";
    let reason = "Value <= 300 SDR and weight <= 2 kg in Letter Post";

    if (mailCategory === "parcel") {
      verdict = "CN23";
      reason = "Postal Parcels (CP) always require CN23 + CP 71 Dispatch Note regardless of value.";
    } else if (weightNum > 2000) {
      verdict = "CN23";
      reason = "Weight exceeds 2 kg Letter Post ceiling; classified as parcel requiring CN23.";
    } else if (sdr > SDR_LINE) {
      verdict = "CN23";
      reason = `Declared value (SDR ${sdr.toFixed(0)}) exceeds 300 SDR (~₹34,000 threshold).`;
    }

    return {
      lines,
      total,
      sdr,
      verdict: total > 0 || weightNum > 0 ? verdict : null,
      reason,
    };
  }, [formItems, weightNum, mailCategory]);

  const declLinesText = decl.lines
    .map((r) => `${r.qty || 1} × ${r.desc} — ₹${Number(r.val).toLocaleString("en-IN")}`)
    .join("\n");

  return (
    <div className="space-y-3">
      {/* ── Header ── */}
      <Card className="overflow-hidden border-0 p-0 shadow-xs">
        <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-blue-700 p-4 text-white">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center shrink-0">
              <PlaneTakeoff className="h-5 w-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-base font-bold leading-tight">International Customs Desk</h2>
                <Badge className="bg-white/25 text-white border-0 text-[9px] py-0">FOREIGN POST</Badge>
              </div>
              <p className="mt-1 text-xs text-white/90 leading-relaxed">
                Clear customs guidelines, the single CN22 vs CN23 threshold calculator, and the 9-point export checklist.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* ── Single Authoritative CN22 vs CN23 Decision Matrix ── */}
      <motion.div {...fade(1)}>
        <Card className="p-3.5 space-y-3">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">CN22 vs CN23 Decision Rules</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {/* CN22 Box */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <Badge className="bg-emerald-600 text-white font-bold text-[10px]">CN22 (Green Label)</Badge>
                <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-300">≤ 300 SDR</span>
              </div>
              <div className="font-semibold text-xs text-foreground">For Letters &amp; Small Packets</div>
              <ul className="text-[11px] text-muted-foreground space-y-1 list-disc list-inside">
                <li>Weight must be <strong>≤ 2 kg</strong> (2,000 g).</li>
                <li>Value must not exceed <strong>300 SDR</strong> (~₹33,900).</li>
                <li>Affixed directly as a sticker on the exterior of the packet.</li>
              </ul>
            </div>

            {/* CN23 Box */}
            <div className="rounded-xl border border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/20 p-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <Badge className="bg-amber-600 text-white font-bold text-[10px]">CN23 (Detailed Declaration)</Badge>
                <span className="text-[10px] font-mono text-amber-700 dark:text-amber-300">&gt; 300 SDR or Parcels</span>
              </div>
              <div className="font-semibold text-xs text-foreground">For High-Value Goods &amp; Parcels</div>
              <ul className="text-[11px] text-muted-foreground space-y-1 list-disc list-inside">
                <li>Required if value <strong>&gt; 300 SDR</strong> (~₹33,900).</li>
                <li>Required if weight <strong>&gt; 2 kg</strong> (up to 20 kg).</li>
                <li>Required for <strong>all Postal Parcels (CP)</strong> + CP 71 Dispatch Note.</li>
              </ul>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ── Interactive Declaration Calculator ── */}
      <motion.div {...fade(2)}>
        <Card className="p-3.5 space-y-3">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="flex w-full items-center justify-between text-left"
          >
            <div className="flex items-center gap-2">
              <FileWarning className="h-4 w-4 text-primary" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider">Item Declaration Estimator</h3>
                <p className="text-[10px] text-muted-foreground">Calculate SDR conversion and determine CN22 or CN23</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {decl.verdict && (
                <Badge
                  className={`text-[9px] py-0 font-bold ${
                    decl.verdict === "CN22"
                      ? "bg-emerald-600 text-white"
                      : "bg-amber-600 text-white"
                  }`}
                >
                  {decl.verdict} Required
                </Badge>
              )}
              <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${showForm ? "rotate-180" : ""}`} />
            </div>
          </button>

          <AnimatePresence initial={false}>
            {showForm && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 pt-2 border-t"
              >
                {/* Weight & Mail Category controls */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <Label className="text-[10px]">Article Weight (Grams)</Label>
                    <Input
                      type="number"
                      value={weightInput}
                      onChange={(e) => setWeightInput(e.target.value)}
                      placeholder="e.g. 500"
                      className="h-8 text-xs mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-[10px]">Mail Category</Label>
                    <select
                      value={mailCategory}
                      onChange={(e) => setMailCategory(e.target.value as any)}
                      className="w-full h-8 px-2 rounded-md border border-input bg-background text-xs mt-1"
                    >
                      <option value="packet">Small Packet / Letter (≤ 2 kg)</option>
                      <option value="parcel">Foreign Postal Parcel (CP)</option>
                      <option value="ems">International Speed Post (EMS)</option>
                    </select>
                  </div>
                </div>

                {/* Items rows */}
                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase text-muted-foreground">Declared Contents:</div>
                  {formItems.map((row, idx) => (
                    <div key={row.id} className="grid grid-cols-12 gap-1.5 items-center">
                      <div className="col-span-6">
                        <Input
                          placeholder={`Item ${idx + 1} description`}
                          value={row.desc}
                          onChange={(e) => setItem(row.id, "desc", e.target.value)}
                          className="h-7 text-xs"
                        />
                      </div>
                      <div className="col-span-2">
                        <Input
                          placeholder="Qty"
                          type="number"
                          value={row.qty}
                          onChange={(e) => setItem(row.id, "qty", e.target.value)}
                          className="h-7 text-xs"
                        />
                      </div>
                      <div className="col-span-3">
                        <Input
                          placeholder="Value (₹)"
                          type="number"
                          value={row.val}
                          onChange={(e) => setItem(row.id, "val", e.target.value)}
                          className="h-7 text-xs"
                        />
                      </div>
                      <div className="col-span-1 text-center">
                        {formItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setFormItems((prev) => prev.filter((r) => r.id !== row.id))}
                            className="text-muted-foreground hover:text-red-500"
                          >
                            <Trash2 className="h-3 w-3 mx-auto" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {formItems.length < 5 && (
                    <button
                      type="button"
                      onClick={() => setFormItems((prev) => [...prev, { id: Date.now(), desc: "", qty: "1", val: "" }])}
                      className="text-xs text-primary font-bold hover:underline flex items-center gap-1"
                    >
                      <Plus className="h-3 w-3" /> Add item
                    </button>
                  )}
                </div>

                {/* Verdict Display */}
                {decl.verdict && (
                  <div
                    className={`p-2.5 rounded-lg border text-xs space-y-1 ${
                      decl.verdict === "CN22"
                        ? "bg-emerald-50/70 border-emerald-500/30 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300"
                        : "bg-amber-50/70 border-amber-500/30 text-amber-900 dark:bg-amber-950/30 dark:text-amber-300"
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5">
                      <span>Requirement: Form {decl.verdict}</span>
                      <span className="text-[10px] font-normal">
                        (Total: ₹{decl.total.toLocaleString("en-IN")} ≈ SDR {decl.sdr.toFixed(0)})
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed">{decl.reason}</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* ── 9-Point Pre-Booking Checklist ── */}
      <motion.div {...fade(3)}>
        <Card className="p-3.5 space-y-2.5">
          <button
            type="button"
            onClick={() => setShowChecklist((prev) => !prev)}
            className="flex w-full items-center justify-between text-left"
          >
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-primary" />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider">Pre-Booking Customs Checklist</h3>
                <p className="text-[10px] text-muted-foreground">{checked.length} of {CHECKLIST.length} verified</p>
              </div>
            </div>
            <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${showChecklist ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence initial={false}>
            {showChecklist && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-2 pt-2 border-t"
              >
                {CHECKLIST.map((c, i) => {
                  const isDone = checked.includes(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggle(i)}
                      className={`flex w-full items-start gap-2 p-2 rounded-lg text-left transition-colors ${
                        isDone ? "bg-primary/5 text-foreground" : "hover:bg-muted/50 text-muted-foreground"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-muted-foreground" />
                      )}
                      <div>
                        <div className="text-xs font-semibold text-foreground">{c.title}</div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">{c.note}</div>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* ── Prohibited Goods / Red Lines ── */}
      <motion.div {...fade(4)}>
        <Card className="border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20 p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
            <Ban className="h-4 w-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Prohibited Articles in International Post</h3>
          </div>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {RED_LINES.map((r, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-rose-500 font-bold shrink-0">•</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </div>
  );
}
