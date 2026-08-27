"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  TrendingUp,
  Calendar,
  IndianRupee,
  Info,
  PiggyBank,
	  Heart,
	  ArrowLeft,
	  Sparkles,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { schemes, type SchemeConfig } from "@/data/dakOSData";
import { CURRENT_SMALL_SAVINGS_SOURCE, getCurrentSchemeRate } from "@/data/currentSchemeRates";
import {
  calculateAgeFromDob,
  calculatePostalProjection,
  formatTenure,
  getTenureOptions,
  isRpliEntryAgeEligible,
  type PostalCalculatorCode,
} from "@/lib/postalCalculator";

type CalcType = "RD" | "TD" | "MIS" | "SCSS" | "NSC" | "KVP" | "PPF" | "SSY" | "SB" | "PLI" | "RPLI";

interface CalcMeta {
  code: CalcType;
  name: string;
  icon: string;
  description: string;
  color: string;
}

const CALCULATORS: CalcMeta[] = [
  { code: "RD", name: "RD Calculator", icon: "📅", description: "Recurring Deposit maturity", color: "from-red-500 to-orange-500" },
  { code: "TD", name: "TD Calculator", icon: "📆", description: "Time Deposit maturity", color: "from-orange-500 to-amber-500" },
  { code: "MIS", name: "MIS Calculator", icon: "💰", description: "Monthly Income Scheme payout", color: "from-amber-500 to-yellow-500" },
  { code: "SCSS", name: "SCSS Calculator", icon: "👴", description: "Senior Citizen Scheme", color: "from-yellow-500 to-amber-500" },
  { code: "NSC", name: "NSC Calculator", icon: "📜", description: "National Savings Certificate", color: "from-rose-500 to-red-500" },
  { code: "KVP", name: "KVP Calculator", icon: "🌾", description: "Kisan Vikas Patra", color: "from-red-500 to-rose-500" },
  { code: "PPF", name: "PPF Calculator", icon: "🏦", description: "Public Provident Fund", color: "from-orange-500 to-red-500" },
  { code: "SSY", name: "SSY Calculator", icon: "👧", description: "Sukanya Samriddhi Yojana", color: "from-amber-500 to-orange-500" },
  { code: "SB", name: "SB Calculator", icon: "🏦", description: "Savings Bank interest", color: "from-yellow-500 to-red-500" },
  { code: "PLI", name: "PLI Calculator", icon: "🛡️", description: "Eligibility & official quote", color: "from-red-500 to-amber-500" },
  { code: "RPLI", name: "RPLI Calculator", icon: "🛡️", description: "Rural eligibility & official quote", color: "from-rose-500 to-orange-500" },
];

export default function CalculatorsHub() {
	  const [active, setActive] = useState<CalcType | null>(null);

  return (
    <div className="space-y-4">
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
            9 savings scheme calculators + PLI/RPLI eligibility and official quote access · rates verified for Jul–Sep 2026
          </p>
        </div>
	      </header>

			{active && <button type="button" onClick={() => setActive(null)} className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"><ArrowLeft className="h-3.5 w-3.5" /> Back to all calculators</button>}

      {/* Calculator grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1.5 sm:gap-2">
        {CALCULATORS.map((c) => (
          <button key={c.code} onClick={() => setActive(c.code)} className="text-left">
            <Card className={`p-2 min-h-[68px] h-full dak-card-hover ${active === c.code ? "ring-2 ring-primary/40" : ""}`}>
              <div className={`h-7 w-7 rounded-md bg-gradient-to-br ${c.color} flex items-center justify-center text-base mb-1`}>
                {c.icon}
              </div>
              <div className="font-bold text-[11px] leading-tight truncate">{c.name}</div>
              <div className="hidden sm:block text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{c.description}</div>
            </Card>
          </button>
        ))}
      </div>

	      <AnimatePresence mode="wait">
	        {active && <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
        >
	          {active === "PLI" || active === "RPLI" ? (
	            <PLICalculator type={active} />
	          ) : (
	            <SchemeCalculator schemeCode={active as Exclude<CalcType, "PLI" | "RPLI">} />
	          )}
	        </motion.div>}
	      </AnimatePresence>
    </div>
  );
}

function SchemeCalculator({ schemeCode }: { schemeCode: Exclude<CalcType, "PLI" | "RPLI"> }) {
  const scheme = schemes.find((s) => s.code === schemeCode) as SchemeConfig;
  // Use empty string state to avoid forced 0 prefix bug
  const [principalStr, setPrincipalStr] = useState<string>(String(scheme?.minAmount > 0 ? scheme.minAmount : 1000));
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
    <Card className="p-3">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2">
            <PiggyBank className="h-5 w-5 text-primary" />
            {scheme.name} Calculator
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">{scheme.notes}</p>
        </div>
        <Badge variant="secondary" className="text-sm">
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
            {currentRate && (
              <a
                href={currentRate.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-[10px] text-primary hover:underline"
              >
                Official rate source · valid through {new Date(CURRENT_SMALL_SAVINGS_SOURCE.effectiveTo).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
              </a>
            )}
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
              <div className="text-lg font-bold text-green-600 flex items-center gap-0.5">
                +<IndianRupee className="h-4 w-4" />
                {result.interestEarned.toLocaleString("en-IN")}
              </div>
            </div>
            {(scheme.code === "MIS" || scheme.code === "SCSS") && (
              <div className="p-3 rounded-lg border border-border bg-muted/30">
                <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">
                  {scheme.code === "SCSS" ? "Quarterly Payout" : "Monthly Payout"}
                </div>
                <div className="text-lg font-bold text-orange-600 flex items-center gap-0.5">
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
    </Card>
  );
}

function TenureControl({ scheme, months, onChange }: { scheme: SchemeConfig; months: number; onChange: (months: number) => void }) {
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

function PLICalculator({ type }: { type: "PLI" | "RPLI" }) {
  const [dateOfBirth, setDateOfBirth] = useState("");
  const calculatedAge = calculateAgeFromDob(dateOfBirth);
  const isRPLI = type === "RPLI";
  const rpliAgeEligible = isRpliEntryAgeEligible(calculatedAge);

  return (
    <Card className="p-3">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            {type === "PLI" ? "Postal Life Insurance" : "Rural PLI"} Eligibility & Official Quote
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Premium and maturity benefits depend on policy type, entry age, term and the applicable official table.
          </p>
        </div>
        <Badge variant="secondary" className="text-sm">
          {isRPLI ? "Rural insurance" : "Eligible occupations"}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="space-y-3">
          <div>
            <Label className="text-xs">Date of Birth</Label>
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

          {isRPLI && rpliAgeEligible !== null && (
            <div className={`rounded-md border p-3 ${rpliAgeEligible ? "border-green-200 bg-green-50/60 dark:border-green-900 dark:bg-green-950/20" : "border-amber-200 bg-amber-50/60 dark:border-amber-900 dark:bg-amber-950/20"}`}>
              <div className="text-xs font-semibold">{rpliAgeEligible ? "RPLI age condition met" : "RPLI age condition not met"}</div>
              <p className="text-[10px] text-muted-foreground mt-1">
                RPLI entry age is 19–55 years. Permanent rural residence, ordinary residence in India and official underwriting conditions still apply.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="p-3 rounded-lg border border-blue-200 bg-blue-50/60 dark:border-blue-900 dark:bg-blue-950/20">
            <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1">Why no generic maturity amount?</div>
            <p className="text-xs text-muted-foreground">
              Whole Life, Endowment and Money Back policies have different maturity ages, terms, survival benefits and declared bonuses. A universal 20-year benefit would be misleading.
            </p>
          </div>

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
          </div>
        </div>
      </div>
    </Card>
  );
}
