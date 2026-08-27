"use client";

import { useEffect, useMemo, useState } from "react";
import { Calendar, CheckCheck, ChevronDown, ExternalLink, IndianRupee, Sparkles, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildAdvisorSchemeComparisons, type AdvisorComparisonRow } from "@/lib/advisorSchemeComparison";
import { CURRENT_SMALL_SAVINGS_SOURCE } from "@/data/currentSchemeRates";

interface Props { onOpenCalculators?: () => void; }

function calculateAge(dob: string): number {
  if (!dob) return 0;
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return 0;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDifference = today.getMonth() - birth.getMonth();
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birth.getDate())) age--;
  return Math.max(0, age);
}

function chooseStartingPoint(rows: AdvisorComparisonRow[], input: { age: number; mode: "monthly" | "lumpsum"; hasGirlChild: boolean; girlChildAge: number }) {
  const preferredCode = input.hasGirlChild && input.girlChildAge <= 10 ? "SSY" : input.age >= 60 && input.mode === "lumpsum" ? "SCSS" : input.mode === "monthly" ? "RD" : "MIS";
  return rows.find((row) => row.code === preferredCode) ?? rows[0] ?? null;
}

export default function PostalAdvisoryIntelligence({ onOpenCalculators }: Props) {
  const [dob, setDob] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [mode, setMode] = useState<"monthly" | "lumpsum">("monthly");
  const [hasGirlChild, setHasGirlChild] = useState(false);
  const [girlChildAge, setGirlChildAge] = useState("");
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);
  const [showStartingPoint, setShowStartingPoint] = useState(false);

  const age = useMemo(() => calculateAge(dob), [dob]);
  const amount = Number.parseInt(amountInput, 10) || 0;
  const childAge = Number.parseInt(girlChildAge, 10) || 0;
  const canReview = age >= 18 && amount >= 100;
  const rows = useMemo(() => buildAdvisorSchemeComparisons({ age, amount, mode, hasGirlChild, girlChildAge: childAge }), [age, amount, mode, hasGirlChild, childAge]);
  const selectedRows = rows.filter((row) => selectedCodes.includes(row.code));
  const startingPoint = chooseStartingPoint(rows, { age, mode, hasGirlChild, girlChildAge: childAge });

  useEffect(() => {
    setSelectedCodes((current) => {
      const available = current.filter((code) => rows.some((row) => row.code === code));
      return available.length ? available : rows.slice(0, Math.min(rows.length, 3)).map((row) => row.code);
    });
  }, [rows]);

  const reset = () => {
    setDob(""); setAmountInput(""); setMode("monthly"); setHasGirlChild(false); setGirlChildAge(""); setComparisonOpen(false); setSelectedCodes([]); setShowStartingPoint(false);
  };

  return <div className="min-w-0 max-w-full space-y-4 overflow-x-hidden">
    <header className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-3.5 dark:border-emerald-900/70 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-cyan-950/15"><div className="flex items-start gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20"><Sparkles className="h-5 w-5" /></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-1.5"><h2 className="text-sm font-black">Customer Advisor</h2><Badge variant="outline" className="h-5 border-emerald-300 bg-white/70 px-1.5 text-[8px] text-emerald-800 dark:bg-background/40 dark:text-emerald-200">PRELIMINARY VIEW</Badge></div><p className="mt-1 text-[11px] leading-4 text-muted-foreground">Enter a basic savings profile, compare selected schemes and open the canonical calculator for the full calculation. PLI/RPLI remain in Postal Insurance Intelligence.</p></div></div></header>

    <Card className="p-3 sm:p-4"><div className="grid grid-cols-1 gap-3 md:grid-cols-3"><div><Label className="flex items-center gap-1 text-xs"><Calendar className="h-3 w-3" />Customer date of birth</Label><Input type="date" value={dob} onChange={(event) => { setDob(event.target.value); setShowStartingPoint(false); }} max={new Date().toISOString().slice(0, 10)} className="mt-1" />{dob && age > 0 && <p className="mt-0.5 text-[10px] font-semibold text-primary">Age: {age} years{age >= 60 ? " · senior-citizen screen available" : ""}</p>}</div><div><Label className="flex items-center gap-1 text-xs"><IndianRupee className="h-3 w-3" />Investment amount</Label><Input type="number" inputMode="numeric" min="0" placeholder="Enter amount" value={amountInput} onChange={(event) => { setAmountInput(event.target.value.replace(/[^0-9]/g, "")); setShowStartingPoint(false); }} className="mt-1" /><p className="mt-0.5 text-[10px] text-muted-foreground">{mode === "monthly" ? "Contribution per month" : "One-time contribution"}</p></div><div><Label className="text-xs">Investment mode</Label><div className="mt-1 grid grid-cols-2 gap-1.5"><Button type="button" variant={mode === "monthly" ? "default" : "outline"} size="sm" className="h-9" onClick={() => { setMode("monthly"); setShowStartingPoint(false); }}>Monthly</Button><Button type="button" variant={mode === "lumpsum" ? "default" : "outline"} size="sm" className="h-9" onClick={() => { setMode("lumpsum"); setShowStartingPoint(false); }}>One-time</Button></div></div></div>
      <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-border pt-3"><label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={hasGirlChild} onChange={(event) => { setHasGirlChild(event.target.checked); setShowStartingPoint(false); }} className="h-4 w-4" />Customer has a girl child — check SSA route</label>{hasGirlChild && <div className="flex items-center gap-2"><Label className="text-xs">Child age</Label><Input type="number" inputMode="numeric" min="0" value={girlChildAge} onChange={(event) => { setGirlChildAge(event.target.value.replace(/[^0-9]/g, "")); setShowStartingPoint(false); }} className="h-8 w-20" placeholder="Age" /></div>}</div>

      <div className="mt-3 border-t border-border pt-2"><button type="button" onClick={() => setComparisonOpen((open) => !open)} className="flex w-full items-center justify-between rounded-md px-1 py-1.5 text-left hover:bg-muted/40"><span><span className="text-[11px] font-bold text-primary">Best schemes comparison</span><span className="ml-1.5 text-[9px] text-muted-foreground">Select schemes; view the entered amount side by side.</span></span><ChevronDown className={`h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform ${comparisonOpen ? "rotate-180" : ""}`} /></button>{comparisonOpen && <ComparisonPicker rows={rows} selectedCodes={selectedCodes} onToggle={(code) => setSelectedCodes((current) => current.includes(code) ? current.filter((item) => item !== code) : [...current, code])} amount={amount} mode={mode} />}</div>

      <div className="mt-4 flex gap-2"><Button className="flex-1" size="lg" disabled={!canReview} onClick={() => setShowStartingPoint(true)}><Target className="mr-2 h-4 w-4" />Show suitable scheme detail</Button>{(showStartingPoint || amountInput || dob) && <Button variant="outline" size="lg" onClick={reset}>Reset</Button>}</div>{!canReview && <p className="mt-2 text-center text-[10px] text-muted-foreground">Enter an adult customer DOB and a minimum ₹100 amount to view applicable savings-scheme starting points.</p>}</Card>

    {showStartingPoint && <StartingPoint row={startingPoint} age={age} onOpenCalculators={onOpenCalculators} />}

    <Card className="border-dashed p-3"><p className="text-[10px] font-bold">Source boundary</p><p className="mt-1 text-[10px] leading-4 text-muted-foreground">This is a comparison and preliminary discussion tool, not a personalized financial recommendation, final account eligibility, tax advice or maturity/closure guarantee. Current rate inputs are the reviewed Government of India Q2 FY 2026–27 rate layer; calculation details remain in the shared Postal Calculators.</p><a href={CURRENT_SMALL_SAVINGS_SOURCE.notificationUrl} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-primary hover:underline">Open Government rate notice <ExternalLink className="h-3 w-3" /></a></Card>
  </div>;
}

function ComparisonPicker({ rows, selectedCodes, onToggle, amount, mode }: { rows: AdvisorComparisonRow[]; selectedCodes: string[]; onToggle: (code: string) => void; amount: number; mode: "monthly" | "lumpsum" }) {
  const selectedRows = rows.filter((row) => selectedCodes.includes(row.code));
  return <div className="mt-2 rounded-lg border border-primary/20 bg-primary/[0.025] p-2.5">{rows.length === 0 ? <p className="text-[10px] leading-4 text-muted-foreground">Enter a valid adult DOB and amount first. Small selectable scheme boxes will then match the selected contribution mode.</p> : <><div className="flex flex-wrap items-center justify-between gap-1.5"><p className="text-[10px] font-bold">Choose schemes to compare</p><Badge variant="outline" className="text-[9px] py-0">Q2 FY 2026–27 rates</Badge></div><div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">{rows.map((row) => { const checked = selectedCodes.includes(row.code); return <button type="button" key={row.code} onClick={() => onToggle(row.code)} className={`flex min-w-0 items-center gap-1.5 rounded-md border p-1.5 text-left transition-colors ${checked ? "border-primary bg-primary/10 text-primary" : "border-border bg-card hover:border-primary/40"}`}><span className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded border ${checked ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/50"}`}>{checked && <CheckCheck className="h-2.5 w-2.5" />}</span><span className="min-w-0"><span className="block truncate text-[10px] font-bold">{row.code}</span><span className="block truncate text-[8px] text-muted-foreground">{row.name}</span></span></button>; })}</div>{selectedRows.length > 0 && <ComparisonTable rows={selectedRows} amount={amount} mode={mode} />}<p className="mt-2 text-[8px] leading-3 text-muted-foreground">Comparison uses the shared current small-savings rate layer and canonical calculator. It is illustrative only. PLI/RPLI are intentionally excluded and remain in Postal Insurance Intelligence.</p></>}</div>;
}

function ComparisonTable({ rows, amount, mode }: { rows: AdvisorComparisonRow[]; amount: number; mode: "monthly" | "lumpsum" }) {
  const fields: Array<[string, (row: AdvisorComparisonRow) => string]> = [["Entered amount", (row) => row.amountBasis], ["Current rate", (row) => row.currentRate], ["Term", (row) => row.term], ["Result", (row) => `${row.resultLabel}: ₹${row.resultValue.toLocaleString("en-IN")}`], ["Periodic payout", (row) => row.periodicPayout > 0 ? `₹${row.periodicPayout.toLocaleString("en-IN")}` : "Not a periodic-payout projection"], ["Eligibility note", (row) => row.eligibilityNote]];
  return <div className="dak-scroll mt-2.5 overflow-x-auto rounded-md border border-border"><div className="min-w-[760px]"><div className="border-b border-border bg-muted/40 px-2.5 py-2"><span className="text-[10px] font-bold">Comparison for {mode === "monthly" ? "monthly contribution" : "one-time amount"}: ₹{amount.toLocaleString("en-IN")}</span><span className="ml-2 text-[9px] text-muted-foreground">Scroll left to right.</span></div><table className="w-full border-collapse text-left"><thead><tr><th className="sticky left-0 z-10 w-36 border-b border-r border-border bg-card px-2.5 py-2 text-[9px] uppercase text-muted-foreground">Comparison</th>{rows.map((row) => <th key={row.code} className="min-w-36 border-b border-border px-2.5 py-2 text-[10px] font-bold">{row.code}<span className="mt-0.5 block text-[8px] font-normal text-muted-foreground">{row.name}</span></th>)}</tr></thead><tbody>{fields.map(([label, value]) => <tr key={label}><th className="sticky left-0 z-10 border-b border-r border-border bg-card px-2.5 py-2 align-top text-[9px] font-semibold text-muted-foreground">{label}</th>{rows.map((row) => <td key={row.code} className="border-b border-border px-2.5 py-2 align-top text-[10px] leading-4">{value(row)}</td>)}</tr>)}</tbody></table></div></div>;
}

function StartingPoint({ row, age, onOpenCalculators }: { row: AdvisorComparisonRow | null; age: number; onOpenCalculators?: () => void }) {
  if (!row) return <Card className="border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100">No comparable scheme is available for the entered profile. Check the official scheme conditions or change the contribution mode.</Card>;
  return <Card className="overflow-hidden border-2 border-primary"><div className="border-b border-primary/20 bg-gradient-to-r from-primary/10 to-primary/5 p-3 sm:p-4"><div className="flex items-start gap-2"><div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg dak-gradient text-white"><Target className="h-4 w-4" /></div><div><Badge variant="default" className="text-[9px] py-0">SUITABLE STARTING POINT</Badge><h2 className="mt-1 text-base font-bold">{row.name}</h2><p className="mt-0.5 text-[10px] text-muted-foreground">Preliminary screen for profile age {age}; confirm all scheme rules before account opening.</p></div></div></div><div className="space-y-3 p-3 sm:p-4"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Stat label="Current rate" value={row.currentRate} /><Stat label="Contribution" value={row.amountBasis} /><Stat label="Term" value={row.term} /><Stat label={row.resultLabel} value={`₹${row.resultValue.toLocaleString("en-IN")}`} /></div>{row.periodicPayout > 0 && <div className="rounded-md border border-sky-200 bg-sky-50/70 p-2.5 text-xs text-sky-950 dark:border-sky-900 dark:bg-sky-950/20 dark:text-sky-100">Illustrative periodic payout: <strong>₹{row.periodicPayout.toLocaleString("en-IN")}</strong>. Confirm the official account conditions before relying on any payout.</div>}<div className="rounded-md border border-amber-200 bg-amber-50/70 p-2.5 text-[11px] leading-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100"><strong>Eligibility note:</strong> {row.eligibilityNote}</div>{onOpenCalculators && <Button type="button" size="sm" className="h-8 text-xs" onClick={onOpenCalculators}>Open Postal Calculators</Button>}</div></Card>;
}

function Stat({ label, value }: { label: string; value: string }) { return <div className="min-w-0 rounded-md border border-border bg-muted/25 p-2"><p className="text-[8px] uppercase tracking-wide text-muted-foreground">{label}</p><p className="mt-0.5 break-words text-[10px] font-bold leading-4">{value}</p></div>; }
