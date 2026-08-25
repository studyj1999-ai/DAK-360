"use client";

import { Calculator, ExternalLink, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function CalculatorsHub() {
  return (
    <div className="space-y-3">
      <header className="flex items-center gap-2.5"><div className="h-9 w-9 rounded-xl dak-gradient flex items-center justify-center shadow-md shadow-primary/30"><Calculator className="h-5 w-5 text-white" /></div><div><div className="flex items-center gap-1.5 flex-wrap"><h1 className="text-base font-bold tracking-tight">Calculators</h1><Badge variant="outline" className="text-[9px] py-0">ONE GLOBAL WORKSPACE</Badge></div><p className="text-[11px] text-muted-foreground mt-0.5">Formula and effective-date verification is required before a postal financial calculation is shown.</p></div></header>
      <Card className="p-3 border-amber-300/60 bg-amber-50/60 dark:border-amber-900/70 dark:bg-amber-950/20"><div className="flex items-start gap-2"><ShieldAlert className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" /><div><h2 className="text-sm font-bold">Source validation in progress</h2><p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">The prior frontend calculator used stale scheme rates, premium tables, bonus assumptions and maturity formulas. Those calculations are disabled until each formula, rate, date, term and eligibility condition is captured from a current first-party source and served from the backend.</p></div></div></Card>
      <div className="grid gap-2 sm:grid-cols-2"><Card className="p-3"><h3 className="text-xs font-semibold">What remains here</h3><p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">This is the single canonical location for future verified calculators. Citizen, Business and Office do not duplicate calculator tools.</p></Card><Card className="p-3"><h3 className="text-xs font-semibold">Before a calculation is released</h3><p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">DAK 360 must retain the official source URL, source date, formula version and a clear limitation statement. It will not estimate policy premium, claim payment, eligibility or investment return from unverified data.</p></Card></div>
      <Card className="p-3"><div className="text-[10px] uppercase tracking-wide font-semibold text-muted-foreground">Official starting points</div><div className="mt-2 flex flex-wrap gap-2"><a className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] font-medium hover:border-primary/40" href="https://www.indiapost.gov.in/banking-services/savings" target="_blank" rel="noreferrer">India Post savings <ExternalLink className="h-2.5 w-2.5" /></a><a className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] font-medium hover:border-primary/40" href="https://www.indiapost.gov.in/insurance-services/pli" target="_blank" rel="noreferrer">India Post PLI <ExternalLink className="h-2.5 w-2.5" /></a></div></Card>
    </div>
  );
}
