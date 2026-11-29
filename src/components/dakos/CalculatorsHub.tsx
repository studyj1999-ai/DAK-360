/* 🔒 DESIGN LOCK (4 Nov 2026, owner instruction): additions only — with the
 * owner-sanctioned selector redesign of 5 Nov 2026 (v1.5): scheme cards stay
 * SMALL everywhere; once a calculator is picked the grid collapses to a
 * one-line chip rail so the calculator and its results share the first
 * screen — the calculation is never hidden below the fold again.
 * Calculation logic below is unchanged — same engine, same numbers. */
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  IndianRupee,
  Info,
  Sparkles,
} from "lucide-react";
import BackBar from "./BackBar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { schemes, type SchemeConfig } from "@/data/dakOSData";
import { getCurrentSchemeRate } from "@/data/currentSchemeRates";
import { CurrentRateStatus } from "./CurrentRateStatus";
import {
  calculateAgeFromDob,
  calculatePostalProjection,
  formatTenure,
  getTenureOptions,
  type PostalCalculatorCode,
} from "@/lib/postalCalculator";
import {
  eligibilityVerdicts,
  estimateIndicativePremium,
} from "@/lib/insuranceIntelligence";

type CalcType = "RD" | "TD" | "MIS" | "SCSS" | "NSC" | "KVP" | "PPF" | "SSY" | "SB" | "MSSC" | "PLI" | "RPLI";

interface CalcMeta {
  code: CalcType;
  name: string;
  short: string;
  icon: string;
  description: string;
  color: string;
}

const CALCULATORS: CalcMeta[] = [
  { code: "RD", name: "RD Calculator", short: "RD", icon: "📅", description: "Recurring Deposit maturity", color: "from-red-500 to-orange-500" },
  { code: "TD", name: "TD Calculator", short: "TD", icon: "📆", description: "Time Deposit maturity", color: "from-orange-500 to-amber-500" },
  { code: "MIS", name: "MIS Calculator", short: "MIS", icon: "💰", description: "Monthly Income Scheme payout", color: "from-amber-500 to-yellow-500" },
  { code: "SCSS", name: "SCSS Calculator", short: "SCSS", icon: "👴", description: "Senior Citizen Scheme", color: "from-yellow-500 to-amber-500" },
  { code: "NSC", name: "NSC Calculator", short: "NSC", icon: "📜", description: "National Savings Certificate", color: "from-rose-500 to-red-500" },
  { code: "KVP", name: "KVP Calculator", short: "KVP", icon: "🌾", description: "Kisan Vikas Patra", color: "from-red-500 to-rose-500" },
  { code: "PPF", name: "PPF Calculator", short: "PPF", icon: "🏦", description: "Public Provident Fund", color: "from-orange-500 to-red-500" },
  { code: "SSY", name: "SSY Calculator", short: "SSY", icon: "👧", description: "Sukanya Samriddhi Yojana", color: "from-amber-500 to-orange-500" },
  { code: "MSSC", name: "MSSC Calculator", short: "MSSC", icon: "👩", description: "Mahila Samman Savings Certificate", color: "from-fuchsia-500 to-purple-600" },
  { code: "SB", name: "SB Calculator", short: "SB", icon: "🏦", description: "Savings Bank interest", color: "from-yellow-500 to-red-500" },
  { code: "PLI", name: "PLI Calculator", short: "PLI", icon: "🛡️", description: "Eligibility & official quote", color: "from-red-600 to-red-800" },
  { code: "RPLI", name: "RPLI Calculator", short: "RPLI", icon: "🛡️", description: "Rural eligibility & official quote", color: "from-rose-500 to-orange-500" },
];

export default function CalculatorsHub({ onNavigate }: { onNavigate?: (s: string) => void }) {
  const [active, setActive] = useState<CalcType | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Pick a calculator — the grid collapses to the chip rail and the panel
   * scrolls smoothly into view, so the selector and the calculation share
   * the first screen. No hidden-below-the-fold results ever again. */
  const pick = useCallback((code: CalcType) => {
    setActive(code);
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  /* Keep the active chip visible in the rail when it's picked. */
  const railRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active || !railRef.current) return;
    const chip = railRef.current.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    chip?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [active]);

  return (
    <div className="space-y-3">
      {/* Back to the dashboard at the hub level — the named row every feature
          uses, in the content area (owner request 6 Nov). When a calculator
          is active, its own "All calculators" row (with the chip rail) shows
          instead — exactly one back row at a time. */}
      {!active && onNavigate && (
        <BackBar onBack={() => onNavigate("dashboard")} label="Dashboard" />
      )}
      <header className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <Calculator className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Postal Calculators</h1>
            <Badge variant="outline" className="text-[10px] py-0">PRODUCTIVITY HUB</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            10 savings scheme calculators + PLI/RPLI eligibility and official quote access · rates verified for Oct–Dec 2026
          </p>
        </div>
      </header>

      {active && (
        /* The sticky BackBar carries the chip rail in its children slot —
           one pinned row: back on the left, the whole selector beside it.
           The calculator panel below therefore starts under a single
           ~44px bar, and the scheme selector never scrolls away. */
        <BackBar onBack={() => { setActive(null); if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); }} label="All calculators">
          <div ref={railRef} className="flex min-w-0 flex-1 gap-1 overflow-x-auto dak-scroll py-0.5" aria-label="Calculator selector">
            {CALCULATORS.map((c) => {
              const isActive = active === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  data-chip={c.code}
                  onClick={() => pick(c.code)}
                  aria-pressed={isActive}
                  title={c.description}
                  className={`flex h-[26px] shrink-0 items-center gap-1 rounded-full border px-2 text-[10px] font-bold transition-all ${
                    isActive
                      ? `border-transparent bg-gradient-to-r ${c.color} text-white shadow-sm`
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  <span className="text-[11px] leading-none">{c.icon}</span>
                  {c.short}
                </button>
              );
            })}
          </div>
        </BackBar>
      )}

      {!active && (
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-6">
          {CALCULATORS.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => pick(c.code)}
              title={c.description}
              aria-label={c.name}
              className="text-left"
            >
              <Card className="dak-card-hover h-full p-2">
                <div className={`mb-1 grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br text-sm ${c.color}`}>
                  {c.icon}
                </div>
                <div className="text-[11px] font-black leading-tight">{c.short}</div>
                <div className="hidden truncate text-[9px] leading-3 text-muted-foreground sm:block">{c.description}</div>
              </Card>
            </button>
          ))}
        </div>
      )}

      {/* calculator panel — ref'd so a pick scrolls it into view, with
          scroll-mt clearing the sticky selector bar */}
      <div ref={panelRef} className="scroll-mt-14">
        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {active === "PLI" || active === "RPLI" ? (
                <PLICalculator type={active} onNavigate={onNavigate} accent={CALCULATORS.find((c) => c.code === active)!.color} />
              ) : (
                <SchemeCalculator
                  schemeCode={active as Exclude<CalcType, "PLI" | "RPLI">}
                  accent={CALCULATORS.find((c) => c.code === active)!.color}
                  icon={CALCULATORS.find((c) => c.code === active)!.icon}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* Representative opening amounts — the same defaults the savings module
 * uses, so a picked calculator opens on a meaningful figure (₹5 lakh MIS,
 * ₹1 lakh TD), never the bare minimum that makes results look tiny. */
const HUB_DEFAULT_AMOUNT: Partial<Record<CalcType, number>> = {
  SB: 50000, RD: 1000, TD: 100000, MIS: 500000, SCSS: 1000000,
  NSC: 100000, KVP: 50000, PPF: 150000, SSY: 150000, MSSC: 100000,
};

function SchemeCalculator({ schemeCode, accent, icon }: { schemeCode: Exclude<CalcType, "PLI" | "RPLI">; accent: string; icon: string }) {
  const scheme = schemes.find((s) => s.code === schemeCode) as SchemeConfig;
  // Use empty string state to avoid forced 0 prefix bug
  const [principalStr, setPrincipalStr] = useState<string>(String(HUB_DEFAULT_AMOUNT[schemeCode] ?? (scheme?.minAmount > 0 ? scheme.minAmount : 1000)));
  const [monthlyDepositStr, setMonthlyDepositStr] = useState<string>(scheme?.code === "RD" ? "1000" : "0");
  const [months, setMonths] = useState(scheme?.minTenureMonths > 0 ? scheme.minTenureMonths : 12);

  const principal = parseInt(principalStr) || 0;
  const monthlyDeposit = parseInt(monthlyDepositStr) || 0;
  const currentRate = getCurrentSchemeRate(schemeCode, months);
  const appliedRate = currentRate?.rate ?? scheme.interestRate;
  const taxBenefitEligible = scheme.taxBenefit && (scheme.code !== "TD" || months === 60);

  const result = useMemo(() => {
    if (!scheme) return null;
    return calculatePostalProjection({
      code: scheme.code as PostalCalculatorCode,
      interestRate: appliedRate,
      compounding: scheme.compounding,
      principal,
      monthlyDeposit,
      months,
    });
  }, [scheme, principal, months, monthlyDeposit, appliedRate]);

  if (!scheme) return null;

  return (
    <Card className="overflow-hidden p-0">
      {/* accent strip — the calculator's own colour, so the panel reads as
          part of the scheme you picked */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} />

      <div className="p-3">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-base ${accent}`}>
              {icon}
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-bold text-base">{scheme.name} Calculator</h3>
              <p className="truncate text-xs text-muted-foreground mt-0.5">{scheme.notes}</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-sm shrink-0">
            {currentRate?.label ?? `${scheme.interestRate}% p.a.`} · {scheme.compounding}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Inputs */}
          <div className="space-y-3">
            {scheme.code === "RD" ? (
              <div>
                <Label className="text-xs">Monthly Deposit (₹)</Label>
                <Input
                  type="number"
                  inputMode="numeric"
                  placeholder="Enter amount"
                  value={monthlyDepositStr}
                  onChange={(e) => {
                    // Allow empty string, no forced 0
                    const v = e.target.value.replace(/[^0-9]/g, "");
                    setMonthlyDepositStr(v);
                  }}
                  className="mt-1"
                />
                <p className="text-[10px] text-muted-foreground mt-0.5">Min: ₹{scheme.minAmount}/month</p>
              </div>
            ) : (
              <div>
                <Label className="text-xs">{scheme.code === "PPF" || scheme.code === "SSY" ? "Annual Deposit Amount (₹)" : "Principal / Deposit Amount (₹)"}</Label>
                <Input
                  type="number"
                  inputMode="numeric"
                  placeholder="Enter amount"
                  value={principalStr}
                  onChange={(e) => {
                    // Allow empty string, no forced 0
                    const v = e.target.value.replace(/[^0-9]/g, "");
                    setPrincipalStr(v);
                  }}
                  className="mt-1"
                />
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Min: ₹{scheme.minAmount.toLocaleString()}{(scheme.code === "PPF" || scheme.code === "SSY") && "/year"}
                  {scheme.maxAmount > 0 && ` · Max: ₹${scheme.maxAmount.toLocaleString()}`}
                </p>
              </div>
            )}

            <TenureControl scheme={scheme} months={months} onChange={setMonths} />

            <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
              <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1 flex items-center gap-1">
                <Info className="h-3 w-3" /> Scheme Details
              </div>
              <ul className="text-xs space-y-0.5">
                <li>Interest: <strong>{currentRate?.label ?? `${scheme.interestRate}% p.a.`}</strong></li>
                <li>Compounding: <strong>{scheme.compounding}</strong></li>
                {taxBenefitEligible && <li><strong>✓ 80C tax benefit</strong> eligible</li>}
                <li>Tenure: <strong>{formatTenure(months)}</strong></li>
              </ul>
              {currentRate && <div className="mt-2"><CurrentRateStatus compact /></div>}
            </div>
          </div>

          {/* Results */}
          <div className="space-y-3">
            {(!result || (scheme.code === "RD" ? monthlyDeposit <= 0 : principal <= 0)) && (
              <div className="p-4 rounded-md bg-muted/40 border border-dashed border-border text-center">
                <p className="text-xs text-muted-foreground">
                  Enter an amount above to see maturity value, interest earned, and visual breakdown.
                </p>
              </div>
            )}
            {result && (
              <>
                <div className="p-3 rounded-md dak-gradient text-white">
                  <div className="text-[10px] uppercase font-bold text-white/70 mb-1">
                    {scheme.code === "MIS" || scheme.code === "SCSS" ? "Principal (returned at maturity)" : "Maturity Value"}
                  </div>
                  <div className="text-2xl font-extrabold flex items-center gap-1">
                    <IndianRupee className="h-6 w-6" />
                    {result.maturityValue.toLocaleString("en-IN")}
                  </div>
                  <div className="text-xs text-white/80 mt-1">after {formatTenure(months)}</div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-lg border border-border bg-muted/30">
                    <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Interest Earned</div>
                    <div className="text-lg font-bold text-green-600 dark:text-green-400 flex items-center gap-0.5">
                      +<IndianRupee className="h-4 w-4" />
                      {result.interestEarned.toLocaleString("en-IN")}
                    </div>
                  </div>
                  {(scheme.code === "MIS" || scheme.code === "SCSS") && (
                    <div className="p-3 rounded-lg border border-border bg-muted/30">
                      <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">
                        {scheme.code === "SCSS" ? "Quarterly Payout" : "Monthly Payout"}
                      </div>
                      <div className="text-lg font-bold text-orange-600 dark:text-orange-400 flex items-center gap-0.5">
                        <IndianRupee className="h-4 w-4" />
                        {result.periodicPayout.toLocaleString("en-IN")}
                      </div>
                    </div>
                  )}
                  {taxBenefitEligible && (
                    <div className="p-3 rounded-lg border border-green-300 bg-green-50/50 dark:bg-green-950/20">
                      <div className="text-[10px] uppercase font-bold text-green-700 dark:text-green-300 mb-1">Tax Benefit</div>
                      <div className="text-sm font-bold text-green-700 dark:text-green-300">80C eligible</div>
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                  <div className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-300 mb-1 flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Visualization
                  </div>
                  <div className="flex h-3 rounded-full overflow-hidden bg-muted">
                    <div className="bg-blue-500" style={{ width: `${Math.min(100, (result.totalInvestment / result.maturityValue) * 100)}%` }} title="Total investment" />
                    <div className="bg-green-500" style={{ width: `${(result.interestEarned / result.maturityValue) * 100}%` }} title="Interest" />
                  </div>
                  <div className="flex justify-between text-[10px] mt-1.5">
                    <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-blue-500" /> Investment</span>
                    <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-green-500" /> Interest</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

function TenureControl({ scheme, months, onChange }: { scheme: SchemeConfig; months: number; onChange: (months: number) => void }) {
  if (scheme.code === "SB") {
    return (
      <div className="rounded-md border border-border bg-muted/30 px-3 py-2.5">
        <div className="text-[10px] uppercase font-bold text-muted-foreground">Interest Crediting</div>
        <div className="text-xs font-semibold mt-0.5">Calculated on min. balance between 10th & end of each month (credited annually at 4.0% p.a.)</div>
      </div>
    );
  }
  const termOptions = getTenureOptions(scheme.code as PostalCalculatorCode);
  const isFixedTerm = scheme.minTenureMonths > 0 && scheme.minTenureMonths === scheme.maxTenureMonths;

  if (termOptions) {
    return (
      <div>
        <Label className="text-xs">Investment period</Label>
        <div className="grid grid-cols-4 gap-1.5 mt-1">
          {termOptions.map((term) => (
            <Button
              key={term}
              type="button"
              variant={months === term ? "default" : "outline"}
              size="sm"
              className="h-8 text-[11px]"
              onClick={() => onChange(term)}
            >
              {formatTenure(term)}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  if (isFixedTerm) {
    return (
      <div className="rounded-md border border-border bg-muted/30 px-3 py-2">
        <div className="text-[10px] uppercase font-bold text-muted-foreground">Fixed tenure</div>
        <div className="text-sm font-semibold mt-0.5">{formatTenure(months)}</div>
      </div>
    );
  }

  return (
    <div>
      <Label className="text-xs">Investment period: {formatTenure(months)}</Label>
      <input
        type="range"
        min={1}
        max={360}
        value={months}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="w-full mt-2"
      />
      <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
        <span>1 month</span>
        <span>30 years</span>
      </div>
    </div>
  );
}

function PLICalculator({ type, onNavigate, accent }: { type: "PLI" | "RPLI"; onNavigate?: (s: string) => void; accent: string }) {
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [saStr, setSaStr] = useState("500000");
  const calculatedAge = calculateAgeFromDob(dateOfBirth);
  const isRPLI = type === "RPLI";
  const family = isRPLI ? "RPLI" : "PLI";

  const verdicts = useMemo(
    () => eligibilityVerdicts(family, calculatedAge),
    [family, calculatedAge],
  );
  const eligible = verdicts.filter((v) => v.eligible === true);
  const sa = parseInt(saStr) || 0;

  const cheapest = useMemo(() => {
    if (calculatedAge === null || eligible.length === 0 || sa <= 0) return null;
    let best: { label: string; monthly: number; tolerance: number; fromRef: boolean } | null = null;
    for (const v of eligible) {
      const est = estimateIndicativePremium({
        family: v.family,
        policyClass: v.policyClass,
        entryAge: calculatedAge,
        sumAssured: sa,
        frequency: "Monthly",
      });
      if (est && (best === null || est.monthlyPremium < best.monthly)) {
        best = { label: v.label, monthly: est.monthlyPremium, tolerance: est.tolerancePercent, fromRef: est.fromReferenceTable };
      }
    }
    return best;
  }, [eligible, calculatedAge, sa]);

  const rpliAgeEligible = isRPLI ? (calculatedAge !== null ? calculatedAge >= 19 && calculatedAge <= 55 : null) : null;

  return (
    <Card className="overflow-hidden p-0">
      <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} />

      <div className="p-3">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-base ${accent}`}>
              🛡️
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-bold text-base">{type === "PLI" ? "Postal Life Insurance" : "Rural PLI"} DOB Scheme Check</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Enter a date of birth — every {family} scheme is checked and priced for that age.
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="text-sm shrink-0">
            {isRPLI ? "Rural insurance" : "Eligible occupations"}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-3">
            <div>
              <Label className="text-xs">Date of Birth</Label>
              <div className="flex flex-wrap items-center gap-1 my-1.5">
                <span className="text-[10px] text-muted-foreground mr-1">Quick age:</span>
                {[21, 25, 30, 35, 40, 45, 50, 55].map((age) => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => {
                      const curY = new Date().getFullYear();
                      setDateOfBirth(`${curY - age}-01-01`);
                    }}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium border transition-colors ${
                      calculatedAge === age
                        ? "border-primary bg-primary text-primary-foreground font-bold"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {age}y
                  </button>
                ))}
              </div>
              <Input
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="mt-1"
              />
              {dateOfBirth && calculatedAge !== null && (
                <p className="text-[10px] text-muted-foreground mt-0.5">Current age: {calculatedAge} years</p>
              )}
              {dateOfBirth && calculatedAge === null && (
                <p className="text-[10px] text-destructive mt-0.5">Enter a valid past date.</p>
              )}
            </div>

            <div>
              <Label className="text-xs">Sum assured to price (₹)</Label>
              <Input
                type="number"
                inputMode="numeric"
                value={saStr}
                onChange={(e) => setSaStr(e.target.value.replace(/[^0-9]/g, ""))}
                className="mt-1"
              />
              <p className="text-[10px] text-muted-foreground mt-0.5">
                {isRPLI ? "₹10,000 – ₹5,00,000" : "₹20,000 – ₹50,00,000"}
              </p>
            </div>

            {calculatedAge !== null && (
              <div className={`rounded-md border p-3 ${eligible.length > 0 ? "border-green-200 bg-green-50/60 dark:border-green-900 dark:bg-green-950/20" : "border-amber-200 bg-amber-50/60 dark:border-amber-900 dark:bg-amber-950/20"}`}>
                <div className="text-xs font-semibold">
                  {eligible.length} of {verdicts.length} {family} schemes open at age {calculatedAge}
                </div>
                <ul className="mt-1.5 space-y-1">
                  {verdicts.map((v) => (
                    <li key={v.key} className="flex items-center gap-1.5 text-[10px]">
                      <span className={v.eligible === true ? "text-green-700 dark:text-green-300" : "text-amber-700 dark:text-amber-300"}>
                        {v.eligible === true ? "✓" : "✗"}
                      </span>
                      <span className="font-semibold">{v.label.split(" — ")[0]}</span>
                      <span className="text-muted-foreground">· {v.chip}</span>
                    </li>
                  ))}
                </ul>
                {isRPLI && rpliAgeEligible !== null && (
                  <p className="mt-2 text-[10px] text-muted-foreground">
                    RPLI entry age is 19–55 years. Permanent rural residence, ordinary residence in India and official underwriting conditions still apply.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3">
            {cheapest ? (
              <div className="p-3 rounded-md dak-gradient text-white">
                <div className="text-[10px] uppercase font-bold text-white/70 mb-1">
                  Cheapest eligible cover from
                </div>
                <div className="text-2xl font-extrabold flex items-center gap-1">
                  <IndianRupee className="h-6 w-6" />
                  {cheapest.monthly.toLocaleString("en-IN")}
                  <span className="text-xs font-normal text-white/80">/month (indicative ±{cheapest.tolerance}%)</span>
                </div>
                <div className="text-xs text-white/80 mt-1">
                  {cheapest.label} · SA ₹{sa.toLocaleString("en-IN")} · monthly mode
                  {cheapest.fromRef && " · verified reference table"}
                </div>
                <p className="mt-2 text-[10px] text-white/60 leading-relaxed">
                  Indicative estimate from the DOB-driven engine (same numbers as the Business workspace). Not an official premium — confirm at the counter.
                </p>
              </div>
            ) : (
              <div className="p-3 rounded-md bg-muted/40 border border-dashed border-border">
                <p className="text-xs text-muted-foreground">
                  {calculatedAge === null
                    ? "Enter a date of birth (and sum assured) to see which schemes are open and their indicative premium."
                    : "No scheme is open for this age — try the other family (PLI/RPLI) or check the entry windows above."}
                </p>
              </div>
            )}

            <div className="p-3 rounded-lg border border-border bg-muted/30">
              <div className="text-xs font-semibold">Use the official India Post quote</div>
              <p className="text-[10px] text-muted-foreground mt-1">
                Enter product type, policy, sum assured, DOB and maturity or premium-ceasing date in the official flow for the applicable premium and policy benefits.
              </p>
              <a
                href="https://pli.indiapost.gov.in/CustomerPortal/loadQuotePage.action"
                target="_blank"
                rel="noreferrer"
                className="inline-flex mt-3 h-8 items-center justify-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Open official PLI/RPLI quote
              </a>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("business")}
                  className="block mt-2 text-[10px] text-primary hover:underline"
                >
                  Open the full Postal Insurance Intelligence workspace →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
