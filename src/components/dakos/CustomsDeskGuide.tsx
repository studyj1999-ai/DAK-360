"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardCheck, Stamp, Globe2, ArrowRight, Ban, Landmark, HandCoins,
  PlaneTakeoff, Ship, CloudSun, AlertTriangle, GraduationCap, ExternalLink,
  CheckCircle2, Circle, FileWarning, ChevronDown, Plus, Trash2, Copy,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import StudyExpand from "./StudyExpand";

/* The Customs Desk — our own guide to foreign post: how international mail
 * is really handled, the CN22/CN23 declaration line, the red lines, and a
 * ten-point pre-booking checklist you can tick off. Written in DAK-360's
 * own words with an interactive checklist and a CN22/CN23 estimator. */

const PROHIBITED_URL = "https://www.indiapost.gov.in/mailproducts/prohibited-items";

const fade = (i: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay: i * 0.05 },
});

/* Approximate ₹ per SDR — the rate floats; the counter converts at the
 * day's rate. Used only to teach where the CN22/CN23 line sits. */
const SDR_INR_APPROX = 113;
const SDR_LINE = 300;

/* ── The ten-point customs checklist ── */
const CHECKLIST: { title: string; note: string }[] = [
  {
    title: "CN22 or CN23 fixed to the outside — filled fully",
    note: "One line per content item, true category, in the international language of the destination. The declaration travels on the skin of the item.",
  },
  {
    title: "Contents and value declared truthfully",
    note: "Under-declaration is not a savings trick — it risks seizure. Say what is inside and what it is worth.",
  },
  {
    title: "Sender's full name and return address on the item",
    note: "Compulsory on international mail — a parcel that cannot be returned cannot be rescued.",
  },
  {
    title: "Recipient's full address — country and postal code included",
    note: "Foreign formats differ; the country name in capitals and the destination postal/ZIP code are what route the item.",
  },
  {
    title: "Red lines checked — nothing prohibited inside",
    note: "Narcotics and psychotropics, arms and ammunition, obscene articles, gold coins or bullion over ₹20,000 — these never travel.",
  },
  {
    title: "Destination country's conditions checked",
    note: "Every country keeps its own list of what it refuses or restricts. India Post publishes the country-by-country conditions — read it before you pack.",
  },
  {
    title: "Batteries and electronics declared",
    note: "Lithium batteries live under air-transport rules — installed-and-switched-off travels differently from loose cells. Declare them.",
  },
  {
    title: "Packing honest and strong",
    note: "Rigid box, sealed liquids marked as liquid, no old labels or markings left over from a previous journey.",
  },
  {
    title: "Weight within the mail class",
    note: "Letters and small packets up to 2 kg; foreign parcels travel up to 20 kg. Cross the line and the class changes at the counter.",
  },
  {
    title: "Gift or business? The paperwork differs",
    note: "A personal gift abroad needs no bill. Commercial and e-commerce exports must file a Postal Bill of Export at the Foreign Post Office — invoice, packing list, IEC, GSTN.",
  },
];

/* ── The red lines ── */
const RED_LINES = [
  "Narcotic drugs and psychotropic substances — absolute confiscation",
  "Arms, ammunition and explosives",
  "Indecent or obscene articles and covers",
  "Gold coins or bullion of value above ₹20,000",
  "Inflammable, corrosive, filthy or noxious substances",
  "Noxious living creatures — the mail bag is a shared, sealed space",
];

/* ── Rapid-fire exam facts ── */
const EXAM_FACTS = [
  "UPU — Universal Postal Union, born 1874 by the Treaty of Berne; India a member since 1876",
  "CN22 for value below SDR 300; CN23 above the line — the declaration travels on the item",
  "Letter post ceiling: 2 kg. Foreign parcels: up to 20 kg",
  "FPO = Foreign Post Office — classic gateways Mumbai, Delhi, Kolkata, Chennai (plus sub-FPOs and Export Extension Counters)",
  "PAD = Postal Appraising Department — customs examination inside the post office, led by a Deputy/Assistant Commissioner of Customs",
  "Personal imports by post: up to ₹1,000 CIF duty-free; above that, 42.08% under heading 9804 (10% BCD + 10% SWS + 28% IGST)",
  "Commercial exports by post file a Postal Bill of Export (PBE) at the FPO — with invoice, packing list, IEC and GSTN",
  "The USA route runs Delivery-Duty-Paid since 15 October 2025; DNK = Dak Ghar Niryat Kendra, the small exporter's doorway",
];

export default function CustomsDeskGuide() {
  const [checked, setChecked] = useState<number[]>([]);
  const [showChecklist, setShowChecklist] = useState(false);

  /* ── the CN22/CN23 declaration form — fill the items, collapsed by default ── */
  const [showForm, setShowForm] = useState(false);
  const [formItems, setFormItems] = useState<Array<{ id: number; desc: string; qty: string; val: string }>>([
    { id: 1, desc: "", qty: "1", val: "" },
  ]);

  const toggle = (i: number) =>
    setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));

  const ready = checked.length;
  const allReady = ready === CHECKLIST.length;

  const setItem = (id: number, key: "desc" | "qty" | "val", value: string) =>
    setFormItems((rows) => rows.map((r) => (r.id === id ? { ...r, [key]: value } : r)));

  const decl = useMemo(() => {
    const lines = formItems.filter((r) => r.desc.trim() !== "" && Number(r.val) > 0);
    const total = lines.reduce((sum, r) => sum + Number(r.val), 0);
    const sdr = total > 0 ? total / SDR_INR_APPROX : 0;
    return { lines, total, sdr, verdict: total <= 0 ? null : sdr < SDR_LINE ? "CN22" : "CN23" };
  }, [formItems]);

  const declLinesText = decl.lines.map((r) => `${r.qty || 1} × ${r.desc} — ₹${Number(r.val).toLocaleString("en-IN")}`).join("\n");

  return (
    <div className="space-y-2.5">
      {/* ── Hero ── */}
      <Card className="overflow-hidden border-0 p-0">
        <div className="bg-gradient-to-br from-indigo-500 via-violet-500 to-blue-600 p-4 text-white dak-glow">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0 shadow-md">
              <PlaneTakeoff className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-base font-black leading-tight">The Customs Desk</h2>
                <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider">Foreign post</span>
              </div>
              <p className="mt-1 text-[11px] leading-4 text-white/90">
                Your parcel crosses two borders — India&apos;s customs on the way out, the destination&apos;s
                on the way in. Here is the whole journey, the forms, the red lines, and the checklist that
                gets it through.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* ── At a glance — stat blocks ── */}
      <motion.div {...fade(1)} className="grid grid-cols-3 gap-2">
        {[
          { icon: Stamp, big: "2 kg", small: "letter-post ceiling abroad" },
          { icon: Globe2, big: "300 SDR", small: "the CN22 to CN23 line" },
          { icon: Ship, big: "20 kg", small: "foreign parcel ceiling" },
        ].map((s, i) => (
          <Card key={i} className="p-2.5 text-center">
            <s.icon className="mx-auto h-4 w-4 text-primary" />
            <div className="mt-1 text-sm font-black leading-none">{s.big}</div>
            <div className="mt-1 text-[9px] leading-3 text-muted-foreground">{s.small}</div>
          </Card>
        ))}
      </motion.div>

      <motion.div {...fade(2)}>
        <Card className="border-primary/25 bg-primary/5 p-3">
          <p className="text-[11px] leading-relaxed">
            <span className="font-bold text-primary">The 30-second idea: </span>
            every international item carries a{" "}
            <span className="font-semibold">customs declaration</span> on its skin —{" "}
            <span className="font-semibold">CN22</span> for value under SDR 300,{" "}
            <span className="font-semibold">CN23</span> above it. Think of it as the parcel&apos;s passport:
            contents, value, sender, receiver. True words on that sticker are what carry it through
            both borders.
          </p>
        </Card>
      </motion.div>

      {/* ── The journey — 5-step stepper ── */}
      <motion.div {...fade(3)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">The journey — counter to doorstep</h3>
          </div>
          <div className="relative space-y-0">
            {[
              {
                t: "Book at the counter — declaration on the skin",
                d: "CN22 or CN23 fixed to the outside of the item, sender's return address compulsory. The counter is where customs clearance really begins.",
              },
              {
                t: "Into the Foreign Post Office",
                d: "International mail funnels into FPOs — the classic gateways at Mumbai, Delhi, Kolkata and Chennai — with sub-FPOs and Export Extension Counters serving other towns.",
              },
              {
                t: "Customs sits inside the post office",
                d: "The Postal Appraising Department (PAD) — customs officers led by a Deputy/Assistant Commissioner — examines, classifies and assesses. Documents and bona-fide gifts pass; goods get assessed.",
              },
              {
                t: "Flight — then the second border",
                d: "At the destination, that country's customs reads the same declaration and may assess duty its own way. One sticker, two interpretations.",
              },
              {
                t: "Delivery — duty settled where it falls",
                d: "Imports into India: CIF value up to ₹1,000 is duty-free; personal imports above pay 42.08% (10% BCD + 10% SWS + 28% IGST) under heading 9804.",
              },
            ].map((step, i) => (
              <div key={i} className="flex gap-2.5">
                <div className="flex flex-col items-center">
                  <div className="grid h-5 w-5 place-items-center rounded-full dak-gradient text-[9px] font-black text-white shadow-sm">{i + 1}</div>
                  {i < 4 && <div className="my-0.5 w-px flex-1 bg-border" />}
                </div>
                <div className="pb-2.5 min-w-0">
                  <div className="text-[11px] font-bold leading-4">{step.t}</div>
                  <p className="mt-0.5 text-[10px] leading-3.5 text-muted-foreground">{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* ── The interactive customs checklist — collapsed until wanted ── */}
      <motion.div {...fade(4)}>
        <Card className="p-3">
          <button
            type="button"
            onClick={() => setShowChecklist((open) => !open)}
            aria-expanded={showChecklist}
            className="flex w-full items-center gap-1.5 text-left"
          >
            <ClipboardCheck className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
            <h3 className="min-w-0 flex-1 text-xs font-bold uppercase tracking-wider">The customs checklist — tick before you pack</h3>
            <Badge variant="outline" className={`h-4 shrink-0 px-1.5 text-[8px] py-0 ${allReady ? "border-emerald-500/50 text-emerald-700 dark:text-emerald-300" : ""}`}>{ready} / {CHECKLIST.length}</Badge>
            <ChevronDown className={`h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${showChecklist ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence initial={false}>
            {showChecklist && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mt-2">
                  {/* progress bar */}
                  <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full transition-all ${allReady ? "bg-gradient-to-r from-emerald-500 to-teal-500" : "dak-gradient"}`}
                      style={{ width: `${(ready / CHECKLIST.length) * 100}%` }}
                    />
                  </div>

                  <div className="space-y-1">
                    {CHECKLIST.map((c, i) => {
                      const on = checked.includes(i);
                      return (
                        <button
                          key={i}
                          onClick={() => toggle(i)}
                          aria-pressed={on}
                          className={`w-full text-left rounded-lg border p-2 transition-all ${
                            on
                              ? "border-emerald-500/50 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/20"
                              : "border-border bg-card hover:border-primary/40"
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            {on ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" />
                            )}
                            <div className="min-w-0">
                              <div className={`text-[10px] font-bold leading-4 ${on ? "text-emerald-800 dark:text-emerald-200" : ""}`}>
                                {i + 1}. {c.title}
                              </div>
                              <p className="mt-0.5 text-[9px] leading-3.5 text-muted-foreground">{c.note}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {allReady ? (
                    <div className="mt-2 flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-500/10 p-2">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        Customs-ready. Book it — and keep the receipt.
                      </p>
                    </div>
                  ) : (
                    <p className="mt-2 text-[9px] leading-3.5 text-muted-foreground">
                      Tick each line as you prepare the item — all ten green means the parcel is customs-ready.
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* ── CN22 or CN23 — the declaration form, collapsed until wanted ── */}
      <motion.div {...fade(5)}>
        <Card className="p-3">
          <button
            type="button"
            onClick={() => setShowForm((open) => !open)}
            aria-expanded={showForm}
            className="flex w-full items-center gap-1.5 text-left"
          >
            <FileWarning className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
            <h3 className="min-w-0 flex-1 text-xs font-bold uppercase tracking-wider">CN22 or CN23 — fill your items</h3>
            <Badge
              variant="outline"
              className={`h-4 shrink-0 px-1.5 text-[8px] py-0 ${
                decl.verdict === "CN22"
                  ? "border-emerald-500/50 text-emerald-700 dark:text-emerald-300"
                  : decl.verdict === "CN23"
                  ? "border-amber-500/60 text-amber-700 dark:text-amber-300"
                  : ""
              }`}
            >
              {decl.verdict ?? "open to fill"}
            </Badge>
            <ChevronDown className={`h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${showForm ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence initial={false}>
            {showForm && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mt-2 space-y-2">
                  <p className="text-[9px] leading-3.5 text-muted-foreground">
                    Fill what is inside the parcel — one line per item, true description and honest value.
                    The form works out the total, converts it to SDR and tells you which side of the 300 SDR
                    line your declaration falls on.
                  </p>

                  {/* the item rows */}
                  <div className="space-y-1.5">
                    {formItems.map((row, idx) => (
                      <div key={row.id} className="rounded-lg border border-border bg-card p-2">
                        <div className="flex items-center gap-1.5">
                          <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-primary/10 text-[8px] font-black text-primary">{idx + 1}</span>
                          <Label className="text-[9px] font-bold">Item {idx + 1}</Label>
                          {formItems.length > 1 && (
                            <button
                              type="button"
                              aria-label={`Remove item ${idx + 1}`}
                              onClick={() => setFormItems((rows) => rows.filter((r) => r.id !== row.id))}
                              className="ml-auto text-muted-foreground transition-colors hover:text-red-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        <div className="mt-1.5 grid grid-cols-6 gap-1.5">
                          <div className="col-span-4">
                            <Label className="text-[9px]">Description</Label>
                            <Input
                              value={row.desc}
                              onChange={(e) => setItem(row.id, "desc", e.target.value)}
                              placeholder="e.g. Cotton shirts"
                              className="mt-0.5 h-8 text-[11px]"
                            />
                          </div>
                          <div>
                            <Label className="text-[9px]">Qty</Label>
                            <Input
                              inputMode="numeric"
                              value={row.qty}
                              onChange={(e) => setItem(row.id, "qty", e.target.value.replace(/[^0-9]/g, ""))}
                              className="mt-0.5 h-8 text-[11px]"
                            />
                          </div>
                          <div>
                            <Label className="text-[9px]">Value ₹</Label>
                            <Input
                              inputMode="numeric"
                              value={row.val}
                              onChange={(e) => setItem(row.id, "val", e.target.value.replace(/[^0-9]/g, ""))}
                              placeholder="800"
                              className="mt-0.5 h-8 text-[11px]"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {formItems.length < 5 && (
                    <button
                      type="button"
                      onClick={() => setFormItems((rows) => [...rows, { id: Date.now(), desc: "", qty: "1", val: "" }])}
                      className="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-primary/40 bg-primary/[0.03] p-1.5 text-[10px] font-bold text-primary transition-colors hover:bg-primary/10"
                    >
                      <Plus className="h-3 w-3" /> Add another item
                    </button>
                  )}

                  {/* the verdict */}
                  {decl.verdict ? (
                    <div className="space-y-1.5">
                      {decl.verdict === "CN22" ? (
                        <div className="rounded-lg border border-emerald-500/50 bg-emerald-50/60 p-2 dark:border-emerald-900 dark:bg-emerald-950/20">
                          <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                            Total ₹{decl.total.toLocaleString("en-IN")} ≈ SDR {decl.sdr.toFixed(0)} — under the 300 SDR line → CN22
                          </div>
                          <p className="mt-0.5 text-[9px] leading-3.5 text-muted-foreground">
                            The green sticker-form: contents and value in brief, fixed to the outside of the item.
                          </p>
                        </div>
                      ) : (
                        <div className="rounded-lg border border-amber-400/60 bg-amber-50/60 p-2 dark:border-amber-900 dark:bg-amber-950/20">
                          <div className="text-[10px] font-bold text-amber-700 dark:text-amber-300">
                            Total ₹{decl.total.toLocaleString("en-IN")} ≈ SDR {decl.sdr.toFixed(0)} — over the 300 SDR line → CN23
                          </div>
                          <p className="mt-0.5 text-[9px] leading-3.5 text-muted-foreground">
                            The detailed declaration: item-by-item description, value, and the extra fields the
                            destination customs wants for higher-value goods.
                          </p>
                        </div>
                      )}

                      {/* the declaration preview — what you would copy onto the form */}
                      {decl.lines.length > 0 && (
                        <div className="rounded-lg border border-border bg-muted/30 p-2">
                          <div className="mb-1 flex items-center justify-between gap-1.5">
                            <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">Your declaration lines</span>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-6 shrink-0 px-1.5 text-[9px]"
                              onClick={() => navigator.clipboard?.writeText(declLinesText)}
                            >
                              <Copy className="mr-1 h-2.5 w-2.5" /> Copy
                            </Button>
                          </div>
                          {decl.lines.map((r) => (
                            <p key={r.id} className="text-[10px] leading-4 font-mono">
                              {r.qty || 1} × {r.desc} — ₹{Number(r.val).toLocaleString("en-IN")}
                            </p>
                          ))}
                          <p className="mt-1 text-[9px] leading-3.5 text-muted-foreground">
                            Copy these onto the physical CN22/CN23 at the counter — same words on the form as
                            on the preview keeps both borders reading one truth.
                          </p>
                        </div>
                      )}

                      <p className="text-[9px] leading-3.5 text-muted-foreground">
                        Converted at an approximate ₹{SDR_INR_APPROX} per SDR — the rate floats daily, and the counter
                        converts at the day&apos;s official rate. The 300 SDR line itself never moves.
                      </p>
                    </div>
                  ) : (
                    <p className="text-[9px] leading-3.5 text-muted-foreground">
                      Fill at least one item with its value — the SDR 300 verdict appears here. Rule of thumb:
                      most personal gifts sit comfortably under it.
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* ── The red lines ── */}
      <motion.div {...fade(6)}>
        <Card className="border-red-300/50 bg-red-50/40 p-3 dark:border-red-900 dark:bg-red-950/20">
          <div className="mb-1.5 flex items-center gap-1.5">
            <Ban className="h-3.5 w-3.5 text-red-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-300">The red lines — never in the mail bag</h3>
          </div>
          <ul className="space-y-1">
            {RED_LINES.map((r, i) => (
              <li key={i} className="flex gap-1.5 text-[10px] leading-4">
                <Ban className="mt-0.5 h-2.5 w-2.5 flex-shrink-0 text-red-500" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">
            Prohibited by the postal law itself — and every country layers its own bans on top. The India Post
            country-conditions list is the final word for your destination.
          </p>
        </Card>
      </motion.div>

      {/* ── Duty truths — the two-sided card ── */}
      <motion.div {...fade(7)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <Landmark className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Duty truths — sending, selling, receiving</h3>
          </div>
          <div className="space-y-1.5">
            {[
              {
                icon: HandCoins,
                t: "You send a gift",
                d: "A bona-fide gift to relatives or friends is a personal export — no Postal Bill of Export, just the declaration and honest packing.",
              },
              {
                icon: Landmark,
                t: "You sell abroad",
                d: "Commercial and e-commerce exports must file a Postal Bill of Export (PBE) at the FPO — with invoice, packing list, IEC certificate, GSTN and remittance proof. Small exporters get hand-holding at Dak Ghar Niryat Kendras.",
              },
              {
                icon: Globe2,
                t: "You receive from abroad",
                d: "CIF value up to ₹1,000 sails in duty-free; personal imports above that pay 42.08% (10% BCD + 10% SWS + 28% IGST) under heading 9804. Commercial imports classify under the full tariff.",
              },
              {
                icon: CloudSun,
                t: "The USA lesson",
                d: "August 2025: India paused goods consignments to the USA when America changed its duty rules — letters, documents and gifts under USD 100 still flew. From 15 October 2025 the route runs Delivery Duty Paid: duty collected at booking itself. The destination's customs law now shapes the service you buy.",
              },
            ].map((row, i) => (
              <div key={i} className="flex items-start gap-2 rounded-lg bg-muted/40 p-2">
                <row.icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                <p className="text-[10px] leading-4">
                  <span className="font-bold">{row.t}: </span>{row.d}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* ── Air / SAL / Surface — the speed strip ── */}
      <motion.div {...fade(8)}>
        <Card className="p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <PlaneTakeoff className="h-3.5 w-3.5 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Three speeds across the world</h3>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { name: "Air", line: "Fastest", note: "dearest — the default for documents and urgent goods" },
              { name: "SAL", line: "Surface Air Lifted", note: "priced between air and surface — letters and aerogrammes cannot travel SAL" },
              { name: "Surface", line: "Slowest", note: "cheapest — sea and land legs, patience required" },
            ].map((s, i) => (
              <div key={i} className="rounded-lg border border-border bg-muted/30 p-2 text-center">
                <div className="text-[10px] font-black">{s.name}</div>
                <div className="mt-0.5 text-[9px] font-bold text-primary">{s.line}</div>
                <div className="mt-0.5 text-[8px] leading-3 text-muted-foreground">{s.note}</div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* ── Expanded study — tap to go deeper ── */}
      <motion.div {...fade(9)}>
        <StudyExpand
          accent="indigo"
          topics={[
            {
              title: "Inside the Foreign Post Office",
              blocks: [
                {
                  h: "The gateways",
                  b: "International mail does not leave from every town — it funnels into Foreign Post Offices, the classic gateways being Mumbai, Delhi, Kolkata and Chennai, with sub-FPOs and Export Extension Counters widening the map. Everything you post abroad touches one of these doors.",
                },
                {
                  h: "Customs inside a post office",
                  b: "The Postal Appraising Department (PAD) is a customs formation physically stationed inside the FPO, led by a Deputy or Assistant Commissioner of Customs. It examines, classifies and assesses every inbound and outbound item — documents and bona-fide gifts pass with light handling; goods get assessed, duty-tagged or detained.",
                },
                {
                  h: "What happens to a doubtful parcel",
                  b: "Suspicious items are opened in the presence of records, assessed for prohibited content, and either released with duty, returned to sender, or confiscated and disposed under customs law. The declaration you wrote decides how gently this goes.",
                },
              ],
            },
            {
              title: "CN22 vs CN23 in depth",
              blocks: [
                {
                  h: "The 300 SDR line",
                  b: "SDR is the IMF's Special Drawing Right — the neutral unit postal rules the world over use for value thresholds. Under SDR 300, the green CN22 carries your contents and value in brief; above it, the detailed CN23 takes over with item-by-item description and the extra fields destination customs wants.",
                },
                {
                  h: "Why honesty is the strategy",
                  b: "Under-declaration saves pennies of duty and risks the whole parcel — customs can seize, fine and blacklist. The declaration travels on the skin of the item precisely so both borders read the same truth: your words carry your parcel.",
                },
                {
                  h: "The e-commerce wrinkle",
                  b: "Commercial shipments above the line also ride the tracking and data pipelines — the CN23 feeds destination customs pre-arrival data in many countries, which is how e-commerce packets clear before the plane lands.",
                },
              ],
            },
            {
              title: "The duty toolbox",
              blocks: [
                {
                  h: "Receiving in India",
                  b: "Personal imports by post up to ₹1,000 CIF value sail in duty-free; above that, heading 9804 of the customs tariff applies at 42.08% — 10% basic customs duty plus 10% Social Welfare Surcharge plus 28% IGST. Commercial imports classify under the full tariff instead.",
                },
                {
                  h: "Selling abroad",
                  b: "Commercial and e-commerce exporters file a Postal Bill of Export at the FPO with invoice, packing list, IEC and GSTN; small exporters get hand-holding at Dak Ghar Niryat Kendras. The USA route since 15 October 2025 runs Delivery Duty Paid — duty collected at booking itself.",
                },
                {
                  h: "Reading the times we live in",
                  b: "When America changed its de minimis rules in August 2025, India paused goods consignments to the USA — letters, documents and gifts under USD 100 still flew. It is the standing lesson: the destination's customs law shapes the postal service you buy.",
                },
              ],
            },
          ]}
        />
      </motion.div>

      {/* ── Honest corner ── */}
      <motion.div {...fade(10)}>
        <Card className="border-amber-300/60 bg-amber-50/60 p-3 dark:border-amber-900 dark:bg-amber-950/20">
          <div className="mb-1.5 flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">Honest corner — the limits of any guide</h3>
          </div>
          <ul className="space-y-1.5">
            {[
              "Two customs services, one parcel — clearance speed is never in India Post's hands alone.",
              "The SDR rate floats with exchange rates — the counter's conversion of the day decides CN22 or CN23 in a borderline case.",
              "Country conditions change often — check the India Post country-by-country list before you pack, not after.",
              "Duty rates quoted here are the personal-import line at the time of writing; Budgets and notifications move them.",
              "Our plain-English guide, not the rule book — the counter, the Gazette and customs law decide.",
            ].map((h, i) => (
              <li key={i} className="flex gap-1.5 text-[10px] leading-4">
                <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-amber-500" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>

      {/* ── Exam corner ── */}
      <motion.div {...fade(11)}>
        <Card className="border-violet-300/60 bg-violet-50/50 p-3 dark:border-violet-900 dark:bg-violet-950/20">
          <div className="mb-2 flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-violet-800 dark:text-violet-200">Exam corner — rapid-fire facts</h3>
            <Badge variant="outline" className="ml-auto h-3.5 px-1 text-[8px] py-0 border-violet-400/50 dark:border-violet-700 text-violet-600 dark:text-violet-300">8 one-liners</Badge>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {EXAM_FACTS.map((f, i) => (
              <div key={i} className="flex items-start gap-1.5 rounded-md border border-violet-200/60 bg-card p-1.5 dark:border-violet-900/60">
                <span className="grid h-3.5 w-3.5 flex-shrink-0 place-items-center rounded-full bg-violet-500/15 text-[8px] font-black text-violet-600 dark:text-violet-300">{i + 1}</span>
                <p className="text-[9px] leading-3.5">{f}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[9px] text-muted-foreground">
            Drill these in the Academy exam practice — foreign-post facts are postal-exam regulars.
          </p>
        </Card>
      </motion.div>

      {/* ── Footer — verify line ── */}
      <motion.div {...fade(12)} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 p-2">
        <p className="min-w-0 text-[9px] leading-3.5 text-muted-foreground">
          Our own summary for orientation — prohibitions and country conditions change, so verify on the
          India Post prohibited-items page before booking.
        </p>
        <Button size="sm" variant="outline" className="h-7 shrink-0 text-[10px]" onClick={() => window.open(PROHIBITED_URL, "_blank", "noopener,noreferrer")}>
          Prohibited list <ExternalLink className="ml-1 h-2.5 w-2.5" />
        </Button>
      </motion.div>
    </div>
  );
}
