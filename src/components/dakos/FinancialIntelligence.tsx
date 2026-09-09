"use client";

import { useMemo, useState } from "react";
import { Calculator, ExternalLink, TrendingUp, ArrowRight, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CURRENT_SCHEME_RATES, CURRENT_SMALL_SAVINGS_SOURCE, type CurrentSchemeRate } from "@/data/currentSchemeRates";
import { CurrentRateStatus } from "./CurrentRateStatus";

interface Props { onOpenCalculators?: () => void; }

const SCHEME_DISPLAY: Record<CurrentSchemeRate["code"], { name: string; icon: string; bestFor: string; tone: string }> = {
  SB: { name: "Savings Account", icon: "🏦", bestFor: "Everyday savings · gateway to all schemes", tone: "from-sky-500 to-cyan-500" },
  RD: { name: "Recurring Deposit", icon: "📅", bestFor: "Build a ₹-a-month saving habit", tone: "from-orange-500 to-amber-500" },
  TD: { name: "Time Deposit", icon: "📆", bestFor: "Park a lump sum for 1–5 years", tone: "from-amber-500 to-yellow-500" },
  MIS: { name: "Monthly Income Scheme", icon: "💰", bestFor: "Turn a lump sum into monthly income", tone: "from-rose-500 to-red-500" },
  SCSS: { name: "Senior Citizen SC Scheme", icon: "👴", bestFor: "Retirees · income every quarter", tone: "from-violet-500 to-purple-500" },
  NSC: { name: "National Savings Certificate", icon: "📜", bestFor: "5-year certificate with 80C benefit", tone: "from-indigo-500 to-blue-500" },
  KVP: { name: "Kisan Vikas Patra", icon: "🌾", bestFor: "Money doubles in 115 months", tone: "from-lime-500 to-green-500" },
  PPF: { name: "Public Provident Fund", icon: "🛡️", bestFor: "15-year long-term compounding", tone: "from-teal-500 to-cyan-500" },
  SSY: { name: "Sukanya Samriddhi", icon: "👧", bestFor: "Girl child's education & future", tone: "from-pink-500 to-rose-500" },
};

const RATE_WINDOW_TEXT = `Rates effective 1 Jul – 30 Sep 2026 · next revision 1 Oct 2026`;

export default function FinancialIntelligence({ onOpenCalculators }: Props) {
  const [showCompare, setShowCompare] = useState(false);

  const rows = useMemo(
    () =>
      (Object.keys(SCHEME_DISPLAY) as CurrentSchemeRate["code"][])
        .map((code) => ({ code, rate: CURRENT_SCHEME_RATES[code], display: SCHEME_DISPLAY[code] }))
        .sort((a, b) => b.rate.rate - a.rate.rate),
    [],
  );
  const maxRate = rows[0]?.rate.rate ?? 8;

  return (
    <div className="min-w-0 max-w-full space-y-3 overflow-x-hidden">
      {/* header */}
      <header className="rounded-xl border border-green-200 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-3 dark:border-green-900/70 dark:from-green-950/30 dark:via-emerald-950/20 dark:to-teal-950/15">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-md">
            <TrendingUp className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-sm font-black">Financial Intelligence</h2>
              <Badge variant="outline" className="h-5 px-1.5 text-[8px]">CURRENT RATES</Badge>
            </div>
            <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{RATE_WINDOW_TEXT} — sorted highest to lowest.</p>
          </div>
          {onOpenCalculators && (
            <Button type="button" size="sm" className="h-8 shrink-0 text-xs" onClick={onOpenCalculators}>
              <Calculator className="mr-1.5 h-3.5 w-3.5" /> Open Postal Calculators
            </Button>
          )}
        </div>
      </header>

      {/* rate cards — one glance, sorted, with visual bars */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ code, rate, display }, i) => (
          <Card key={code} className={`p-3 ${i === 0 ? "border-2 border-emerald-400/70" : ""}`} >
            <div className="flex items-start gap-2.5">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-lg shadow-sm ${display.tone}`}>{display.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs font-black">{display.name}</p>
                  <p className="shrink-0 text-base font-black text-primary leading-none">{rate.rate.toFixed(1)}<span className="text-[9px] font-bold">%</span></p>
                </div>
                <p className="mt-0.5 truncate text-[10px] text-muted-foreground">{display.bestFor}</p>
                {/* relative rate bar */}
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full bg-gradient-to-r ${display.tone}`} style={{ width: `${(rate.rate / maxRate) * 100}%` }} />
                </div>
              </div>
            </div>
            {i === 0 && (
              <p className="mt-2 rounded bg-emerald-50 px-1.5 py-0.5 text-center text-[9px] font-bold text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">
                HIGHEST CURRENT RATE
              </p>
            )}
          </Card>
        ))}
      </div>

      {/* quick compare strip */}
      <Card className="p-2.5">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left"
          onClick={() => setShowCompare((v) => !v)}
        >
          <span className="flex items-center gap-1.5 text-xs font-bold">
            <Info className="h-4 w-4 text-primary" /> How interest is paid
          </span>
          <span className="flex items-center gap-1 text-[10px] font-bold text-primary">
            {showCompare ? "Hide" : "Show"} <ArrowRight className={`h-3 w-3 transition-transform ${showCompare ? "-rotate-90" : "rotate-90"}`} />
          </span>
        </button>
        {showCompare && (
          <div className="mt-2 overflow-x-auto dak-scroll">
            <table className="w-full min-w-[420px] text-left text-[11px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-2 font-bold">Scheme</th>
                  <th className="p-2 font-bold">Rate</th>
                  <th className="p-2 font-bold">Interest payment</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ code, rate, display }) => (
                  <tr key={code} className="border-b border-border/50">
                    <td className="p-2 font-semibold"><span className="mr-1">{display.icon}</span>{display.name}</td>
                    <td className="p-2 font-black text-primary">{rate.rate.toFixed(1)}%</td>
                    <td className="p-2 text-muted-foreground">{rate.label.replace(`${rate.rate.toFixed(1)}% p.a. · `, "").replace(`${rate.rate.toFixed(1)}% p.a.`, "—")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* source boundary */}
      <Card className="border-dashed p-3">
        <CurrentRateStatus compact />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10px] leading-4 text-muted-foreground">Check the official notification before acting; rates and product terms can change.</p>
          <a href={CURRENT_SMALL_SAVINGS_SOURCE.notificationUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] font-bold text-primary hover:underline">
            Government rate notice <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </Card>
    </div>
  );
}
