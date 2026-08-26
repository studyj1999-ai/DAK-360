"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  TrendingUp,
  Calendar,
  IndianRupee,
  Info,
  PiggyBank,
  Heart,
  Sparkles,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { schemes, pliRateTable, type SchemeConfig } from "@/data/dakOSData";
import {
  calculateAgeFromDob,
  calculatePostalProjection,
  findPremiumAgeBand,
  formatTenure,
  getTenureOptions,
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
  { code: "PLI", name: "PLI Calculator", icon: "🛡️", description: "Postal Life Insurance premium", color: "from-red-500 to-amber-500" },
  { code: "RPLI", name: "RPLI Calculator", icon: "🛡️", description: "Rural PLI premium", color: "from-rose-500 to-orange-500" },
];

export default function CalculatorsHub() {
  const [active, setActive] = useState<CalcType>("RD");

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
            9 savings scheme calculators + PLI/RPLI premium calculator · FY26 rates
          </p>
        </div>
      </header>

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
        <motion.div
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
        </motion.div>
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

  const result = useMemo(() => {
    if (!scheme) return null;
    return calculatePostalProjection({
      code: scheme.code as PostalCalculatorCode,
      interestRate: scheme.interestRate,
      compounding: scheme.compounding,
      principal,
      monthlyDeposit,
      months,
    });
  }, [scheme, principal, months, monthlyDeposit]);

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
          {scheme.interestRate}% p.a. · {scheme.compounding}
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
              <li>Interest: <strong>{scheme.interestRate}% p.a.</strong></li>
              <li>Compounding: <strong>{scheme.compounding}</strong></li>
              {scheme.taxBenefit && <li><strong>✓ 80C tax benefit</strong> eligible</li>}
              <li>Tenure: <strong>{formatTenure(months)}</strong></li>
            </ul>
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
            {scheme.taxBenefit && (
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
  const [ageBand, setAgeBand] = useState(pliRateTable[1].ageBand);
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [sumAssuredStr, setSumAssuredStr] = useState<string>("100000");
  const [policyType, setPolicyType] = useState<"WLA" | "EA" | "AEA">("EA");

  const sumAssured = parseInt(sumAssuredStr) || 0;
  const calculatedAge = calculateAgeFromDob(dateOfBirth);
  const dobAgeBand = findPremiumAgeBand(calculatedAge, pliRateTable.map((entry) => entry.ageBand));
  const rate = pliRateTable.find((r) => r.ageBand === ageBand) || pliRateTable[0];
  const isRPLI = type === "RPLI";
  // RPLI rates ~ 5% higher
  const baseRate = isRPLI ? rate[policyType] * 1.05 : rate[policyType];
  const annualPremium = sumAssured > 0 ? Math.round((sumAssured / 1000) * baseRate) : 0;
  const bonusRate = isRPLI ? 70 : 75; // per 1000 SA per year (EA example)
  const bonusAtMaturity = sumAssured > 0 ? Math.round((sumAssured / 1000) * bonusRate * 20) : 0; // 20-yr EA policy
  const maturityValue = sumAssured + bonusAtMaturity;

  useEffect(() => {
    if (dobAgeBand) setAgeBand(dobAgeBand);
  }, [dobAgeBand]);

  return (
    <Card className="p-3">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            {type === "PLI" ? "Postal Life Insurance" : "Rural PLI"} Premium Calculator
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Approximate premium · 2025-26 bonus rates · For exact premium use official PLI calculator
          </p>
        </div>
        <Badge variant="secondary" className="text-sm">
          {isRPLI ? "Rural" : "Standard"} · Est. 1884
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
              <p className="text-[10px] text-muted-foreground mt-0.5">
                Current age: {calculatedAge} years
                {dobAgeBand ? ` · ${dobAgeBand} premium band selected` : " · No matching age band in this estimate table"}
              </p>
            )}
            {dateOfBirth && calculatedAge === null && (
              <p className="text-[10px] text-destructive mt-0.5">Enter a valid past date.</p>
            )}
          </div>

          <div>
            <Label className="text-xs">Age Band (or adjust manually)</Label>
            <select
              value={ageBand}
              onChange={(e) => setAgeBand(e.target.value)}
              className="w-full mt-1 px-2 py-1.5 rounded-md border border-border bg-background text-sm"
            >
              {pliRateTable.map((r) => (
                <option key={r.ageBand} value={r.ageBand}>{r.ageBand} years</option>
              ))}
            </select>
          </div>

          <div>
            <Label className="text-xs">Policy Type</Label>
            <div className="grid grid-cols-3 gap-1.5 mt-1">
              {(["WLA", "EA", "AEA"] as const).map((p) => (
                <Button
                  key={p}
                  variant={policyType === p ? "default" : "outline"}
                  size="sm"
                  className="text-xs h-9"
                  onClick={() => setPolicyType(p)}
                >
                  {p === "WLA" ? "Whole Life" : p === "EA" ? "Endowment" : "Anticipated EA"}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-xs">Sum Assured (₹)</Label>
            <Input
              type="number"
              inputMode="numeric"
              placeholder="Enter sum assured"
              value={sumAssuredStr}
              onChange={(e) => {
                // Allow empty state, no forced 0 prefix
                const v = e.target.value.replace(/[^0-9]/g, "");
                setSumAssuredStr(v);
              }}
              className="mt-1"
            />
            <p className="text-[10px] text-muted-foreground mt-0.5">Min ₹10,000 · multiples of ₹10,000</p>
          </div>

          <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
            <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1">Rate Table ({ageBand})</div>
            <div className="text-xs space-y-0.5">
              <div>WLA: ₹{rate.WLA}/1000 SA</div>
              <div>EA: ₹{rate.EA}/1000 SA</div>
              <div>AEA: ₹{rate.AEA}/1000 SA</div>
              {isRPLI && <div className="text-orange-600 font-semibold mt-1">+5% rural loading applied</div>}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {sumAssured <= 0 && (
            <div className="p-4 rounded-md bg-muted/40 border border-dashed border-border text-center">
              <p className="text-xs text-muted-foreground">
                Enter sum assured above to see premium, monthly payment, and maturity value.
              </p>
            </div>
          )}
          {sumAssured > 0 && (
            <>
          <div className="p-3 rounded-md dak-gradient text-white">
            <div className="text-[10px] uppercase font-bold text-white/70 mb-1">Annual Premium</div>
            <div className="text-2xl font-extrabold flex items-center gap-1">
              <IndianRupee className="h-6 w-6" />
              {annualPremium.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-white/80 mt-1">per year · {policyType} policy</div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-lg border border-border bg-muted/30">
              <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Monthly Premium</div>
              <div className="text-lg font-bold flex items-center gap-0.5">
                <IndianRupee className="h-4 w-4" />
                {Math.round(annualPremium / 12).toLocaleString("en-IN")}
              </div>
            </div>
            <div className="p-3 rounded-lg border border-border bg-muted/30">
              <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Quarterly</div>
              <div className="text-lg font-bold flex items-center gap-0.5">
                <IndianRupee className="h-4 w-4" />
                {Math.round(annualPremium / 4).toLocaleString("en-IN")}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-green-50/50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
            <div className="text-[10px] uppercase font-bold text-green-700 dark:text-green-300 mb-1">Estimated Maturity (20-yr EA)</div>
            <div className="text-xl font-bold text-green-700 dark:text-green-100 flex items-center gap-0.5">
              <IndianRupee className="h-5 w-5" />
              {maturityValue.toLocaleString("en-IN")}
            </div>
            <div className="text-[10px] text-green-700 dark:text-green-300 mt-1">
              SA + Bonus ({bonusRate}/1000/yr × 20 yrs)
            </div>
          </div>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
