"use client";

import { useMemo, useState } from "react";
import {
  IndianRupee, Sparkles, ArrowRight, RotateCcw, Calculator,
  MessageCircle, CheckCircle2, TrendingUp, Wallet, Baby, Bot, Loader2, Lock, AlertTriangle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildAdvisorSchemeComparisons, type AdvisorComparisonRow } from "@/lib/advisorSchemeComparison";
import { CurrentRateStatus } from "./CurrentRateStatus";
import DobInput from "./DobInput";
import { calculateAgeFromDob } from "@/lib/postalCalculator";

interface Props { onOpenCalculators?: () => void; }

const AMOUNT_CHIPS = [1000, 5000, 10000, 25000, 50000, 100000];

/* When might the customer need the money back? Drives the lock-in screen. */
const NEED_BACK = [
  { id: "any", label: "Any time", months: 0 },
  { id: "1y", label: "Within 1 yr", months: 12 },
  { id: "3y", label: "Within 3 yrs", months: 36 },
  { id: "5y", label: "5+ yrs", months: 60 },
] as const;
type NeedBack = (typeof NEED_BACK)[number]["id"];

/** A voluntary exit is possible inside the customer's horizon. */
function fitsHorizon(row: AdvisorComparisonRow, horizonMonths: number): boolean {
  if (horizonMonths >= 60) return true;
  if (row.firstExitMonth === null) return false;
  return row.firstExitMonth <= horizonMonths;
}

/* One clear headline number per scheme — the thing the counter actually needs. */
function headline(row: AdvisorComparisonRow): { value: string; label: string } {
  if (row.periodicPayout > 0) {
    return {
      value: `₹${Math.round(row.periodicPayout).toLocaleString("en-IN")}`,
      label: "income every month",
    };
  }
  return {
    value: `₹${Math.round(row.resultValue).toLocaleString("en-IN")}`,
    label: `at maturity · ${row.term.toLowerCase()}`,
  };
}

/* Rank the matches so the three most useful cards come first. */
function rankRows(rows: AdvisorComparisonRow[], input: { age: number; mode: "monthly" | "lumpsum"; hasGirlChild: boolean; girlChildAge: number; horizonMonths: number }): AdvisorComparisonRow[] {
  const score = (row: AdvisorComparisonRow): number => {
    let s = 0;
    if (!fitsHorizon(row, input.horizonMonths)) s -= 200; // money would be locked when needed
    if (row.code === "SSY" && input.hasGirlChild) s += 100; // girl-child route comes first
    if (row.code === "SCSS") s += 90; // senior income route
    if (row.code === "MIS") s += 60; // monthly income
    if (row.code === "RD" && input.mode === "monthly") s += 55; // habit saving
    if (row.code === "PPF") s += 40; // long-term default
    if (row.code === "NSC") s += 30;
    if (row.code === "TD") s += 25;
    if (row.code === "KVP") s += 10;
    if (row.periodicPayout > 0 && input.mode === "lumpsum") s += 15;
    return s;
  };
  return [...rows].sort((a, b) => score(b) - score(a));
}

const CARD_TONES: Record<string, string> = {
  SSY: "from-pink-500 to-rose-500",
  SCSS: "from-violet-500 to-purple-500",
  MIS: "from-rose-500 to-red-500",
  RD: "from-orange-500 to-amber-500",
  PPF: "from-teal-500 to-cyan-500",
  NSC: "from-indigo-500 to-blue-500",
  TD: "from-amber-500 to-yellow-500",
  KVP: "from-lime-500 to-green-500",
};

export default function PostalAdvisoryIntelligence({ onOpenCalculators }: Props) {
  const [dob, setDob] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [mode, setMode] = useState<"monthly" | "lumpsum">("monthly");
  const [hasGirlChild, setHasGirlChild] = useState(false);
  const [girlChildAge, setGirlChildAge] = useState("");
  const [needBack, setNeedBack] = useState<NeedBack>("5y");
  const [retiredEarly, setRetiredEarly] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [aiExplanation, setAiExplanation] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const age = useMemo(() => (dob ? calculateAgeFromDob(dob) ?? 0 : 0), [dob]);
  const horizonMonths = NEED_BACK.find((n) => n.id === needBack)?.months ?? 60;
  const amount = Number.parseInt(amountInput, 10) || 0;
  const childAge = Number.parseInt(girlChildAge, 10) || 0;
  const canAdvise = age >= 18 && amount >= 100;

  const rows = useMemo(
    () => buildAdvisorSchemeComparisons({ age, amount, mode, hasGirlChild, girlChildAge: childAge, retiredEarly }),
    [age, amount, mode, hasGirlChild, childAge, retiredEarly],
  );
  const ranked = useMemo(
    () => rankRows(rows, { age, mode, hasGirlChild, girlChildAge: childAge, horizonMonths }),
    [rows, age, mode, hasGirlChild, childAge, horizonMonths],
  );
  const best = ranked.slice(0, 3);
  const rest = ranked.slice(3);

  const reset = () => {
    setDob("");
    setAmountInput("");
    setMode("monthly");
    setHasGirlChild(false);
    setGirlChildAge("");
    setNeedBack("5y");
    setRetiredEarly(false);
    setShowAll(false);
    setAiExplanation("");
  };

  /* Ask the advisory API for a warm, customer-friendly explanation the
   * counter official can read out loud — turns the comparison rows into
   * a conversation script. */
  const explainToCustomer = async () => {
    if (!canAdvise || ranked.length === 0 || aiLoading) return;
    setAiLoading(true);
    setAiExplanation("");
    try {
      const bestRow = ranked[0];
      const durationYears = Math.max(1, Math.round(bestRow.months / 12));
      const principal = mode === "monthly" ? amount * 12 * durationYears : amount;
      const profile = {
        age,
        goal: mode === "monthly" ? "regular monthly saving" : "one-time lump-sum growth",
        monthlyInvestment: mode === "monthly" ? amount : 0,
        duration: durationYears,
        riskTolerance: "capital safety (postal deposits)",
        taxBracket: "not discussed yet",
        hasGirlChild,
        girlChildAge: childAge,
        isSeniorCitizen: age >= 60,
        needMoneyBack: NEED_BACK.find((n) => n.id === needBack)?.label ?? "5+ yrs",
      };
      const recommendations = ranked.slice(0, 3).map((row, i) => ({
        schemeName: row.name,
        icon: "",
        matchScore: 95 - i * 10,
        projectedValue: Math.round(row.resultValue),
        projectedInterest: Math.max(0, Math.round(row.resultValue - principal)),
        monthlyIncome: row.periodicPayout > 0 ? Math.round(row.periodicPayout) : undefined,
        reasons: [row.eligibilityNote, `Current rate ${row.currentRate}`, `Lock-in: ${row.lockIn}`, ...(row.limitNote ? [row.limitNote] : [])],
      }));
      const res = await fetch("/api/advisory/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, recommendations }),
      });
      const data = await res.json();
      if (data.status === "success" && data.data?.explanation) {
        setAiExplanation(data.data.explanation);
      } else {
        setAiExplanation("Sorry — the explanation service is not responding right now. Please explain the recommended cards above in your own words.");
      }
    } catch {
      setAiExplanation("Sorry — the explanation service is not responding right now. Please explain the recommended cards above in your own words.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-w-0 max-w-full space-y-3 overflow-x-hidden">
      {/* compact header */}
      <header className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-3 dark:border-emerald-900/70 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-cyan-950/15">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md">
            <Sparkles className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-sm font-black">Customer Advisor</h2>
              <Badge variant="outline" className="h-5 border-emerald-300 dark:border-emerald-800 bg-white/70 px-1.5 text-[8px] text-emerald-800 dark:bg-background/40 dark:text-emerald-200">PRELIMINARY VIEW</Badge>
            </div>
            <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
              Enter the customer&apos;s date of birth and amount — suitable schemes appear instantly. PLI/RPLI remain in Postal Insurance Intelligence.
            </p>
          </div>
        </div>
      </header>

      {/* ── the only form the user fills ── */}
      <Card className="p-3 sm:p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <DobInput label="Customer's date of birth" iso={dob} onIsoChange={setDob} />
            {dob && age > 0 && (
              <p className="mt-0.5 text-[10px] font-semibold text-primary">
                Age {age} years{age >= 60 ? " · SCSS available" : ""}
              </p>
            )}
            {age >= 50 && age < 60 && (
              <label className="mt-1.5 flex items-start gap-2 text-[11px] leading-4">
                <input type="checkbox" checked={retiredEarly} onChange={(e) => setRetiredEarly(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0" />
                Retired (55–60, or Defence 50+) and investing retirement benefits within 3 months
              </label>
            )}
          </div>
          <div>
            <Label className="flex items-center gap-1 text-xs">
              <IndianRupee className="h-3 w-3" /> {mode === "monthly" ? "Monthly saving" : "One-time amount"}
            </Label>
            <Input
              type="number"
              inputMode="numeric"
              min="0"
              placeholder={mode === "monthly" ? "e.g. 2000 per month" : "e.g. 50000"}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value.replace(/[^0-9]/g, ""))}
              className="mt-1"
            />
            <div className="mt-1.5 flex flex-wrap gap-1">
              {AMOUNT_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setAmountInput(String(chip))}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                    amountInput === String(chip)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {chip >= 100000 ? `₹${chip / 100000}L` : `₹${chip / 1000}k`}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label className="text-xs">Saving style</Label>
            <div className="mt-1 grid grid-cols-2 gap-1.5">
              <Button type="button" variant={mode === "monthly" ? "default" : "outline"} size="sm" className="h-9" onClick={() => setMode("monthly")}>
                Every month
              </Button>
              <Button type="button" variant={mode === "lumpsum" ? "default" : "outline"} size="sm" className="h-9" onClick={() => setMode("lumpsum")}>
                One-time
              </Button>
            </div>
            <label className="mt-2.5 flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={hasGirlChild}
                onChange={(e) => setHasGirlChild(e.target.checked)}
                className="h-4 w-4"
              />
              Girl child (not yet 10)
              {hasGirlChild && (
                <Input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  max="9"
                  value={girlChildAge}
                  onChange={(e) => setGirlChildAge(e.target.value.replace(/[^0-9]/g, ""))}
                  className="h-7 w-16 text-xs"
                  placeholder="Age"
                />
              )}
            </label>
          </div>
        </div>

        <div className="mt-3 border-t border-border pt-3">
          <Label className="flex items-center gap-1 text-xs"><Lock className="h-3 w-3" /> May need the money back</Label>
          <div className="mt-1 flex flex-wrap gap-1">
            {NEED_BACK.map((n) => (
              <button key={n.id} type="button" onClick={() => setNeedBack(n.id)} aria-pressed={needBack === n.id}
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${needBack === n.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40"}`}>
                {n.label}
              </button>
            ))}
          </div>
          <p className="mt-1 text-[10px] leading-4 text-muted-foreground">Schemes that would still be locked when the money is needed drop to the bottom and are flagged.</p>
        </div>

        {!canAdvise && (
          <p className="mt-3 border-t border-border pt-3 text-center text-[11px] text-muted-foreground">
            Enter an adult customer&apos;s DOB and at least ₹100 — matching schemes will appear here automatically.
          </p>
        )}
        {canAdvise && (
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3">
            <p className="text-[11px] text-muted-foreground">
              {rows.length} scheme{rows.length === 1 ? "" : "s"} match this profile
            </p>
            <Button variant="outline" size="sm" className="h-8 text-xs" onClick={reset}>
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        )}
      </Card>

      {/* ── results: three clear recommendations ── */}
      {canAdvise && best.length > 0 && (
        <section className="space-y-2.5">
          <h3 className="flex items-center gap-1.5 text-xs font-bold">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            Recommended for this customer
          </h3>
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
            {best.map((row, i) => {
              const head = headline(row);
              return (
                <Card key={row.code} className={`relative overflow-hidden p-3 ${i === 0 ? "border-2 border-primary" : ""}`}>
                  {i === 0 && (
                    <span className="absolute right-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[8px] font-black text-primary-foreground">
                      BEST FIT
                    </span>
                  )}
                  <div className="flex items-center gap-2">
                    <span className={`grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br text-white shadow-md ${CARD_TONES[row.code] ?? "from-emerald-500 to-teal-500"}`}>
                      {row.code === "SSY" ? <Baby className="h-4 w-4" /> : row.periodicPayout > 0 ? <Wallet className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-black">{row.name}</p>
                      <p className="text-[10px] font-semibold text-primary">{row.currentRate}</p>
                    </div>
                  </div>
                  <div className="mt-2.5 rounded-lg bg-muted/40 p-2 text-center">
                    <p className="text-lg font-black tracking-tight">{head.value}</p>
                    <p className="text-[10px] text-muted-foreground">{head.label}</p>
                  </div>
                  <p className="mt-2 flex items-start gap-1 text-[10px] font-semibold leading-4">
                    <Lock className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground" /> {row.lockIn}
                  </p>
                  {!fitsHorizon(row, horizonMonths) && (
                    <p className="mt-1 flex items-start gap-1 rounded-md bg-rose-50 p-1.5 text-[10px] font-semibold leading-4 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200">
                      <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" /> Locked beyond the customer&apos;s horizon
                    </p>
                  )}
                  {row.limitNote && <p className="mt-1 text-[10px] font-semibold leading-4 text-amber-700 dark:text-amber-300">{row.limitNote}</p>}
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{row.eligibilityNote}</p>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* ── all other matches, one compact row each ── */}
      {canAdvise && rest.length > 0 && (
        <Card className="p-3">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 text-left"
            onClick={() => setShowAll((v) => !v)}
          >
            <span className="text-xs font-bold">
              Other matching schemes <span className="font-semibold text-muted-foreground">({rest.length})</span>
            </span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-primary">
              {showAll ? "Hide" : "Show"} <ArrowRight className={`h-3 w-3 transition-transform ${showAll ? "-rotate-90" : "rotate-90"}`} />
            </span>
          </button>
          {showAll && (
            <div className="mt-2 space-y-1.5">
              {rest.map((row) => {
                const head = headline(row);
                return (
                  <div key={row.code} className="flex items-center gap-2 rounded-lg border border-border bg-card p-2">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md bg-gradient-to-br text-white ${CARD_TONES[row.code] ?? "from-emerald-500 to-teal-500"}`}>
                      {row.periodicPayout > 0 ? <Wallet className="h-3.5 w-3.5" /> : <TrendingUp className="h-3.5 w-3.5" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-bold">{row.name}</p>
                      <p className="text-[9px] text-muted-foreground">{row.currentRate} · {row.term}{!fitsHorizon(row, horizonMonths) ? " · locked beyond horizon" : ""}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[11px] font-black">{head.value}</p>
                      <p className="text-[8px] text-muted-foreground">{row.periodicPayout > 0 ? "/month" : "maturity"}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      )}

      {/* ── how to run the conversation ── */}
      {canAdvise && (
        <Card className="border-dashed p-3">
          <p className="flex items-center gap-1.5 text-xs font-bold">
            <MessageCircle className="h-4 w-4 text-primary" /> How to open the discussion
          </p>
          <ol className="mt-2 space-y-1.5">
            {[
              `Start with the customer's goal — monthly income or long-term growth.`,
              `Show the recommended cards above and confirm the amount they're comfortable with.`,
              `Verify age, account and limit conditions at the counter before opening anything.`,
            ].map((line, i) => (
              <li key={i} className="flex items-start gap-2 text-[11px] leading-4">
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-primary text-[8px] font-black text-primary-foreground">{i + 1}</span>
                {line}
              </li>
            ))}
          </ol>
          {onOpenCalculators && (
            <Button type="button" size="sm" className="mt-2.5 h-8 text-xs" onClick={onOpenCalculators}>
              <Calculator className="mr-1.5 h-3.5 w-3.5" /> Open Postal Calculators
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-2.5 h-8 text-xs"
            disabled={aiLoading}
            onClick={explainToCustomer}
          >
            {aiLoading ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Bot className="mr-1.5 h-3.5 w-3.5" />}
            {aiLoading ? "Writing the explanation..." : aiExplanation ? "Regenerate AI explanation" : "Generate customer-friendly explanation"}
          </Button>
          {aiLoading && (
            <p className="mt-1.5 text-[10px] text-muted-foreground">DAK AI drafts a warm script you can read out to the customer.</p>
          )}
          {aiExplanation && (
            <div className="mt-2.5 rounded-lg border border-primary/30 bg-primary/5 p-2.5 text-[11px] leading-5 whitespace-pre-line">
              {aiExplanation}
            </div>
          )}
        </Card>
      )}

      {/* boundary footer */}
      <Card className="border-dashed p-3">
        <CurrentRateStatus compact />
        <p className="mt-2 text-[9px] leading-4 text-muted-foreground">
          Preliminary discussion tool — not a personalized recommendation, final eligibility, tax advice, or maturity / closure guarantee.
        </p>
      </Card>
    </div>
  );
}
