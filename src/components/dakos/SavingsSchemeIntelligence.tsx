"use client";

import { useMemo, useState } from "react";
import {
  Calculator, CheckCircle2, ExternalLink, GitCompare, Package, ShieldCheck, User, FileText, Info,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { products, type Product } from "@/data/productsData";
import { CURRENT_SCHEME_RATES, CURRENT_SMALL_SAVINGS_SOURCE, type CurrentSchemeRate } from "@/data/currentSchemeRates";
import { CurrentRateStatus } from "./CurrentRateStatus";
import ClaimIntelligence from "./ClaimIntelligence";

interface Props { onOpenCalculators?: () => void; onOpenInsurance?: () => void; }

const SAVINGS_CATEGORIES = ["Savings Account", "RD", "TD", "MIS", "SCSS", "NSC", "KVP", "SSA", "PPF"];

const CARD_TONES: Record<string, { tone: string; icon: string }> = {
  SB: { tone: "from-sky-500 to-cyan-500", icon: "🏦" },
  RD: { tone: "from-orange-500 to-amber-500", icon: "📅" },
  TD: { tone: "from-amber-500 to-yellow-500", icon: "📆" },
  MIS: { tone: "from-rose-500 to-red-500", icon: "💰" },
  SCSS: { tone: "from-violet-500 to-purple-500", icon: "👴" },
  NSC: { tone: "from-indigo-500 to-blue-500", icon: "📜" },
  KVP: { tone: "from-lime-500 to-green-500", icon: "🌾" },
  SSA: { tone: "from-pink-500 to-rose-500", icon: "👧" },
  PPF: { tone: "from-teal-500 to-cyan-500", icon: "🛡️" },
};

/** productsData code → currentSchemeRates code (SSA is stored as SSY in the rate layer). */
function rateFor(product: Product): CurrentSchemeRate | undefined {
  const code = product.code === "SSA" ? "SSY" : product.code;
  return CURRENT_SCHEME_RATES[code as CurrentSchemeRate["code"]];
}

export default function SavingsSchemeIntelligence({ onOpenCalculators, onOpenInsurance }: Props) {
  const [selectedCode, setSelectedCode] = useState<string>("SB");
  const [view, setView] = useState<"explore" | "compare" | "claims">("explore");

  const savingsProducts = useMemo(
    () => products.filter((p) => SAVINGS_CATEGORIES.includes(p.category)),
    [],
  );
  /* Compare rows sorted highest rate first — one glance shows the best current return. */
  const sortedByRate = useMemo(
    () => [...savingsProducts].sort((a, b) => (rateFor(b)?.rate ?? 0) - (rateFor(a)?.rate ?? 0)),
    [savingsProducts],
  );
  const interestPaid = (p: Product): string => {
    const label = rateFor(p)?.label ?? "";
    return label.replace(/^\d+\.\d+(–\d+\.\d+)?% p\.a\. ?· ?/, "").replace(/^\d+\.\d+% p\.a\.$/, "—") || "—";
  };
  const selected = savingsProducts.find((p) => p.code === selectedCode) ?? savingsProducts[0];
  const selectedRate = selected ? rateFor(selected) : undefined;
  const selectedTone = CARD_TONES[selected?.code] ?? { tone: "from-teal-500 to-cyan-500", icon: "📦" };

  return (
    <div className="min-w-0 max-w-full space-y-3 overflow-x-hidden">
      {/* header */}
      <header className="rounded-xl border border-teal-200 bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-50 p-3 dark:border-teal-900/70 dark:from-teal-950/30 dark:via-cyan-950/20 dark:to-sky-950/15">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-md">
            <Package className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-sm font-black">Savings Schemes</h2>
              <Badge variant="outline" className="h-5 border-teal-300 bg-white/70 px-1.5 text-[8px] text-teal-800 dark:bg-background/40 dark:text-teal-200">SAVINGS ONLY</Badge>
            </div>
            <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
              Tap any scheme for its rate, rules, documents and who can open it — current rates, claim procedures and the interest table all live here. PLI/RPLI remain separate in Postal Insurance Intelligence.
            </p>
          </div>
          {/* View switcher — schemes / compare / claims */}
          <div className="flex shrink-0 gap-1 rounded-lg border border-border bg-card p-0.5">
            {([
              { id: "explore", label: "Schemes" },
              { id: "compare", label: "Compare" },
              { id: "claims", label: "Claims" },
            ] as const).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id)}
                className={`rounded-md px-2.5 py-1 text-[10px] font-bold transition-colors ${
                  view === v.id ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {view === "explore" ? (
        <>
          {/* 9 scheme cards */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {savingsProducts.map((p) => {
              const tone = CARD_TONES[p.code] ?? { tone: "from-teal-500 to-cyan-500", icon: "📦" };
              const rate = rateFor(p);
              const active = selected?.code === p.code;
              return (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => setSelectedCode(p.code)}
                  className={`min-w-0 rounded-xl border p-2.5 text-left transition-all ${active ? "border-teal-400 bg-teal-50/70 shadow-md dark:border-teal-600 dark:bg-teal-950/20" : "border-border bg-card hover:border-teal-300 hover:shadow-sm"}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br text-base shadow-sm ${tone.tone}`}>{tone.icon}</span>
                    <span className="text-xs font-black text-primary">{(rate?.rate ?? p.interestRateValue ?? 0).toFixed(1)}%</span>
                  </div>
                  <p className="mt-1.5 truncate text-[11px] font-bold">{p.code === "SSA" ? "SSA" : p.code} · {p.shortName}</p>
                  <p className="truncate text-[9px] text-muted-foreground">{p.tenure}</p>
                </button>
              );
            })}
          </div>

          {/* selected scheme detail — one clean card */}
          {selected && (
            <Card className="overflow-hidden">
              <div className="border-b border-border bg-gradient-to-r from-teal-50/70 to-cyan-50/40 p-3 dark:from-teal-950/20 dark:to-cyan-950/10">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xl shadow-sm ${selectedTone.tone}`}>{selectedTone.icon}</span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-black leading-tight">{selected.name}</h3>
                      <p className="text-[10px] text-muted-foreground">{selected.tagline}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-black text-primary leading-none">{selectedRate?.rate.toFixed(1) ?? "—"}%</p>
                    <p className="text-[9px] text-muted-foreground">current rate</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 p-3 sm:p-4">
                {/* at a glance */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <Glance label="Minimum" value={selected.minInvestment} />
                  <Glance label="Maximum" value={selected.maxInvestment} />
                  <Glance label="Term" value={selected.tenure.replace(" years", "y").replace(" months", "mo")} />
                  <Glance label="Tax benefit" value={selected.taxBenefit ? "80C available" : "No"} />
                </div>

                {/* overview — plain and short */}
                <div className="rounded-lg border border-border bg-muted/25 p-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">What it is</p>
                  <p className="mt-1 text-[11px] leading-5 text-foreground/90">{selected.overview}</p>
                  <p className="mt-1.5 text-[9px] text-muted-foreground">Interest: {selectedRate?.label ?? selected.interestRate} · {selected.compounding}</p>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {/* who can open */}
                  <div>
                    <p className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                      <User className="h-3.5 w-3.5" /> Who can open
                    </p>
                    <ul className="space-y-1">
                      {selected.eligibility.map((line) => (
                        <li key={line} className="flex items-start gap-1.5 text-[11px] leading-4">
                          <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* what to bring */}
                  <div>
                    <p className="mb-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                      <FileText className="h-3.5 w-3.5" /> What to bring
                    </p>
                    <ul className="space-y-1">
                      {selected.documents.slice(0, 6).map((doc) => (
                        <li key={doc.name} className="flex items-start gap-1.5 text-[11px] leading-4">
                          <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${doc.required ? "bg-primary" : "bg-muted-foreground/40"}`} />
                          {doc.name}
                          {!doc.required && <span className="text-[8px] text-muted-foreground">(optional)</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                  {onOpenCalculators && (
                    <Button type="button" size="sm" className="h-8 text-xs" onClick={onOpenCalculators}>
                      <Calculator className="mr-1.5 h-3.5 w-3.5" /> Open Postal Calculators
                    </Button>
                  )}
                  <a
                    href={selectedRate?.sourceUrl ?? "https://www.indiapost.gov.in/banking-services/savings"}
                    target="_blank"
                    rel="noreferrer"
                    title="Reference only — the facts above are already calculated in-app"
                    className="inline-flex h-8 items-center rounded-md border border-dashed border-input bg-transparent px-3 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent"
                  >
                    Reference: official scheme page <ExternalLink className="ml-1.5 h-3 w-3" />
                  </a>
                </div>
              </div>
            </Card>
          )}

          {/* compare toggle on small screens */}
          <button
            type="button"
            onClick={() => setView("compare")}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card py-2 text-[11px] font-bold text-muted-foreground sm:hidden"
          >
            <GitCompare className="h-3.5 w-3.5" /> Compare all 9 schemes
          </button>
        </>
      ) : view === "compare" ? (
        /* ── compare view: one simple table, sorted highest rate first ── */
        <Card className="p-0">
          <div className="border-b border-border bg-muted/40 px-3 py-2">
            <p className="text-xs font-bold">All savings schemes at a glance</p>
            <p className="text-[10px] text-muted-foreground">Sorted by current rate, highest first · effective {new Date(CURRENT_SMALL_SAVINGS_SOURCE.effectiveFrom).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} – {new Date(CURRENT_SMALL_SAVINGS_SOURCE.effectiveTo).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</p>
          </div>
          <div className="overflow-x-auto dak-scroll">
            <table className="w-full min-w-[560px] text-left text-[11px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-2 font-bold">Scheme</th>
                  <th className="p-2 font-bold">Rate</th>
                  <th className="p-2 font-bold">Interest paid</th>
                  <th className="p-2 font-bold">Min</th>
                  <th className="p-2 font-bold">Term</th>
                  <th className="p-2 font-bold">80C</th>
                </tr>
              </thead>
              <tbody>
                {sortedByRate.map((p, i) => {
                  const rate = rateFor(p);
                  return (
                    <tr key={p.code} className={`border-b border-border/50 hover:bg-muted/30 ${i === 0 ? "bg-emerald-50/50 dark:bg-emerald-950/20" : ""}`}>
                      <td className="p-2">
                        <button type="button" className="font-bold text-primary hover:underline" onClick={() => { setSelectedCode(p.code); setView("explore"); }}>
                          {CARD_TONES[p.code]?.icon} {p.code === "SSA" ? "SSA" : p.code} · {p.shortName}
                        </button>
                        {i === 0 && <span className="ml-1.5 rounded bg-emerald-100 px-1 py-0.5 text-[8px] font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">BEST RATE</span>}
                      </td>
                      <td className="p-2 font-black text-primary">{(rate?.rate ?? p.interestRateValue ?? 0).toFixed(1)}%</td>
                      <td className="p-2 text-muted-foreground">{interestPaid(p)}</td>
                      <td className="p-2 text-muted-foreground">{p.minInvestment}</td>
                      <td className="p-2 text-muted-foreground">{p.tenure}</td>
                      <td className="p-2">{p.taxBenefit ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <span className="text-muted-foreground">—</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="border-t border-border p-2.5">
            <Button type="button" variant="outline" size="sm" className="h-8 text-xs" onClick={() => setView("explore")}>
              Back to scheme cards
            </Button>
          </div>
        </Card>
      ) : (
        /* ── claims view: savings-side claim preparation (was a separate feature) ── */
        <ClaimIntelligence onOpenInsurance={onOpenInsurance} />
      )}

      {/* boundary + counter FAQ */}
      <Card className="border-dashed p-3">
        <p className="text-[10px] font-bold">Good to know at the counter</p>
        <ul className="mt-1.5 space-y-1 text-[10px] leading-4 text-muted-foreground">
          <li className="flex items-start gap-1.5"><Info className="mt-0.5 h-3 w-3 shrink-0 text-primary" /> Maturity payment is requested through the closure form and passbook; the exact amount must be confirmed against the official account record.</li>
          <li className="flex items-start gap-1.5"><Info className="mt-0.5 h-3 w-3 shrink-0 text-primary" /> The rules permit premature closure only where the selected scheme provides for it and its conditions are met — any amount is not inferred from the entered date or balance.</li>
          <li className="flex items-start gap-1.5"><Info className="mt-0.5 h-3 w-3 shrink-0 text-primary" /> Loans and partial withdrawals follow each scheme&apos;s own rules and the official account record.</li>
        </ul>
        <div className="mt-2 border-t border-border pt-2">
          <CurrentRateStatus compact />
        </div>
        <p className="mt-2 text-[9px] leading-4 text-muted-foreground">
          Scheme facts are for preparation and discussion only — not an account instruction, eligibility decision or sanctioned amount.
        </p>
      </Card>
    </div>
  );
}

function Glance({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-card p-2">
      <p className="text-[8px] uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 truncate text-[11px] font-bold">{value}</p>
    </div>
  );
}
