"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  Calculator,
  GitCompare,
  History,
  IndianRupee,
  RefreshCw,
  ChevronDown,
  Award,
  Calendar,
  Target,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell,
} from "recharts";
import {
  products,
  historicalRates,
  computeProjection,
  getComparisonTable,
  productHubStats,
  type SchemeCode,
  type ProjectionRow,
} from "@/data/productsData";

const COLORS = ["#dc2626", "#ea580c", "#d97706", "#b91c1c", "#7c2d12", "#f59e0b", "#991b1b", "#a16207"];

const INVESTMENT_SCHEMES: SchemeCode[] = ["SB", "RD", "TD", "MIS", "SCSS", "NSC", "KVP", "SSA"];

interface SchemeInfo {
  code: SchemeCode;
  name: string;
  icon: string;
  color: string;
  rate: number;
  isMonthly: boolean;
  minAmount: number;
  maxAmount: number;
  minYears: number;
  maxYears: number;
  compounding: string;
  taxBenefit: boolean;
}

function getSchemeInfo(): SchemeInfo[] {
  return INVESTMENT_SCHEMES.map((code) => {
    const p = products.find((pr) => pr.code === code)!;
    const isMonthly = code === "RD" || code === "SSA";
    return {
      code,
      name: p.name,
      icon: p.icon,
      color: p.color,
      rate: p.interestRateValue || 4.0,
      isMonthly,
      minAmount: code === "SB" ? 500 : code === "SSA" ? 250 : code === "RD" ? 100 : 1000,
      maxAmount: code === "MIS" ? 900000 : code === "SCSS" ? 3000000 : code === "SSA" ? 150000 : 0,
      minYears: code === "RD" ? 5 : code === "SSA" ? 15 : code === "TD" ? 1 : code === "KVP" ? 1 : code === "NSC" ? 5 : code === "SCSS" ? 5 : code === "MIS" ? 5 : code === "SB" ? 1 : 1,
      maxYears: code === "RD" ? 5 : code === "SSA" ? 21 : code === "TD" ? 5 : code === "KVP" ? 10 : code === "NSC" ? 5 : code === "SCSS" ? 5 : code === "MIS" ? 5 : code === "SB" ? 10 : 5,
      compounding: p.compounding,
      taxBenefit: p.taxBenefit,
    };
  });
}

type View = "calculator" | "historical" | "comparison";

export default function FinancialIntelligence() {
  const [view, setView] = useState<View>("calculator");
  const schemeInfo = useMemo(() => getSchemeInfo(), []);

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Financial Intelligence</h1>
            <Badge variant="outline" className="text-[10px] py-0">PROJECTION ENGINE</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Advanced calculators · Historical rates (2015-2026) · Growth charts · Scheme comparison
          </p>
        </div>
      </header>

      {/* Sub-nav */}
      <div className="flex items-center gap-1.5 border-b border-border overflow-x-auto dak-scroll">
        {[
          { id: "calculator" as View, label: "Calculator + Projection", icon: Calculator },
          { id: "historical" as View, label: "Historical Rates (2015-2026)", icon: History },
          { id: "comparison" as View, label: "Scheme Comparison", icon: GitCompare },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setView(t.id)}
              className={`relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                view === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              {view === t.id && (
                <motion.div layoutId="fi-tab" className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
        >
          {view === "calculator" && <CalculatorView schemeInfo={schemeInfo} />}
          {view === "historical" && <HistoricalView />}
          {view === "comparison" && <ComparisonView />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// CALCULATOR + PROJECTION VIEW
// ============================================================================

function CalculatorView({ schemeInfo }: { schemeInfo: SchemeInfo[] }) {
  const [selectedCode, setSelectedCode] = useState<SchemeCode>("RD");
  const [amount, setAmount] = useState(5000);
  const [years, setYears] = useState(5);
  const current = schemeInfo.find((s) => s.code === selectedCode)!;

  // Clamp inputs to scheme limits
  const safeAmount = Math.max(current.minAmount, current.maxAmount > 0 ? Math.min(amount, current.maxAmount) : amount);
  const safeYears = Math.max(current.minYears, Math.min(years, current.maxYears));

  const projection = useMemo(() => {
    return computeProjection({
      scheme: selectedCode,
      principal: safeAmount,
      years: safeYears,
      annualRate: current.rate,
      isMonthlyDeposit: current.isMonthly,
    });
  }, [selectedCode, safeAmount, safeYears, current]);

  const finalRow = projection[projection.length - 1];
  const totalInvested = current.isMonthly ? safeAmount * 12 * safeYears : safeAmount;
  const totalInterest = finalRow?.totalInterest || 0;
  const maturityValue = finalRow?.balance || (current.isMonthly ? totalInvested + totalInterest : safeAmount + totalInterest);

  return (
    <div className="space-y-4">
      {/* Scheme selector */}
      <Card className="p-3">
        <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Select Scheme</div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-1.5">
          {schemeInfo.map((s) => (
            <button
              key={s.code}
              onClick={() => {
                setSelectedCode(s.code);
                setAmount(s.isMonthly ? 5000 : 100000);
                setYears(s.code === "RD" ? 5 : s.code === "SSA" ? 15 : 5);
              }}
              className={`p-2 rounded-lg border-2 text-center transition-all ${
                selectedCode === s.code ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              }`}
            >
              <div className="text-xl mb-0.5">{s.icon}</div>
              <div className="text-[10px] font-bold">{s.code}</div>
              <div className="text-[9px] text-muted-foreground">{s.rate}%</div>
            </button>
          ))}
        </div>
      </Card>

      {/* Inputs */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label className="text-xs">
              {current.isMonthly ? "Monthly Deposit (₹)" : "Lump Sum Investment (₹)"}
            </Label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
              className="mt-1"
            />
            <p className="text-[10px] text-muted-foreground mt-1">
              Min: ₹{current.minAmount.toLocaleString("en-IN")}
              {current.maxAmount > 0 && ` · Max: ₹${current.maxAmount.toLocaleString("en-IN")}`}
            </p>
          </div>
          <div>
            <Label className="text-xs">Duration (years): {safeYears}</Label>
            <input
              type="range"
              min={current.minYears}
              max={current.maxYears}
              value={safeYears}
              onChange={(e) => setYears(parseInt(e.target.value))}
              className="w-full mt-3"
            />
            <p className="text-[10px] text-muted-foreground mt-1">
              Range: {current.minYears} - {current.maxYears} years
            </p>
          </div>
          <div>
            <Label className="text-xs">Interest Rate (Q2 FY26)</Label>
            <div className="mt-1 p-2 rounded-md bg-primary/5 border border-primary/30">
              <div className="text-2xl font-bold text-primary">{current.rate}%</div>
              <div className="text-[10px] text-muted-foreground">{current.compounding}</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card className="p-4 border-2 border-blue-200 dark:border-blue-900 bg-blue-50/30 dark:bg-blue-950/10">
          <div className="flex items-center justify-between mb-1">
            <IndianRupee className="h-4 w-4 text-blue-600" />
            <span className="text-[10px] uppercase text-muted-foreground">Total Invested</span>
          </div>
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
            ₹{totalInvested.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-muted-foreground mt-1">
            {current.isMonthly ? `₹${safeAmount.toLocaleString("en-IN")} × 12 × ${safeYears} yrs` : "One-time investment"}
          </div>
        </Card>
        <Card className="p-4 border-2 border-green-200 dark:border-green-900 bg-green-50/30 dark:bg-green-950/10">
          <div className="flex items-center justify-between mb-1">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <span className="text-[10px] uppercase text-muted-foreground">Interest Earned</span>
          </div>
          <div className="text-2xl font-bold text-green-700 dark:text-green-300">
            ₹{totalInterest.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-muted-foreground mt-1">
            {totalInvested > 0 ? `${((totalInterest / totalInvested) * 100).toFixed(1)}% growth` : "—"}
          </div>
        </Card>
        <Card className="p-4 border-2 border-primary dak-gradient text-white">
          <div className="flex items-center justify-between mb-1">
            <Award className="h-4 w-4 text-white" />
            <span className="text-[10px] uppercase text-white/80">Maturity Value</span>
          </div>
          <div className="text-2xl font-bold">
            ₹{maturityValue.toLocaleString("en-IN")}
          </div>
          <div className="text-[10px] text-white/80 mt-1">After {safeYears} years</div>
        </Card>
      </div>

      {/* Growth Chart */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" /> Year-by-Year Growth Projection
          </h3>
          <Badge variant="outline" className="text-[10px]">{current.name}</Badge>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={projection}>
            <defs>
              <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#dc2626" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 80% / 0.3)" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} tickFormatter={(y) => `Yr ${y}`} />
            <YAxis
              tick={{ fontSize: 10 }}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{ fontSize: 11 }}
              formatter={(value: number) => `₹${value.toLocaleString("en-IN")}`}
              labelFormatter={(label) => `Year ${label}`}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Area
              type="monotone"
              dataKey="principal"
              stroke="#3b82f6"
              fill="url(#colorPrincipal)"
              strokeWidth={2}
              name="Total Invested"
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#dc2626"
              fill="url(#colorBalance)"
              strokeWidth={2}
              name="Maturity Value"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Year-by-year table */}
      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary" /> Detailed Projection Table
        </h3>
        <div className="overflow-x-auto dak-scroll">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left p-2 font-semibold">Year</th>
                <th className="text-right p-2 font-semibold">Total Invested</th>
                <th className="text-right p-2 font-semibold">Interest (Year)</th>
                <th className="text-right p-2 font-semibold">Cumulative Interest</th>
                <th className="text-right p-2 font-semibold">Balance</th>
              </tr>
            </thead>
            <tbody>
              {projection.map((row, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-muted/20">
                  <td className="p-2 font-mono">Year {row.year}</td>
                  <td className="p-2 text-right font-mono">₹{row.principal.toLocaleString("en-IN")}</td>
                  <td className="p-2 text-right font-mono text-green-700 dark:text-green-300">
                    +₹{row.interest.toLocaleString("en-IN")}
                  </td>
                  <td className="p-2 text-right font-mono text-green-700 dark:text-green-300">
                    ₹{row.totalInterest.toLocaleString("en-IN")}
                  </td>
                  <td className="p-2 text-right font-mono font-bold">
                    ₹{row.balance.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// HISTORICAL RATES VIEW
// ============================================================================

function HistoricalView() {
  const [selectedSchemes, setSelectedSchemes] = useState<string[]>(["SSA", "SCSS", "NSC", "RD"]);
  const [rangeStart, setRangeStart] = useState(0); // index into historicalRates

  const chartData = useMemo(() => {
    return historicalRates.slice(rangeStart).map((r) => ({
      quarter: r.quarter,
      ...Object.fromEntries(selectedSchemes.map((s) => [s, r[s as keyof typeof r] as number])),
    }));
  }, [selectedSchemes, rangeStart]);

  const toggleScheme = (code: string) => {
    setSelectedSchemes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : prev.length < 6 ? [...prev, code] : prev
    );
  };

  return (
    <div className="space-y-4">
      <Card className="p-3">
        <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Select Schemes to Compare (max 6)</div>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-1.5">
          {INVESTMENT_SCHEMES.map((code) => {
            const p = products.find((pr) => pr.code === code)!;
            const isSelected = selectedSchemes.includes(code);
            return (
              <button
                key={code}
                onClick={() => toggleScheme(code)}
                className={`p-2 rounded-lg border-2 text-center transition-all ${
                  isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                }`}
              >
                <div className="text-base mb-0.5">{p.icon}</div>
                <div className="text-[10px] font-bold">{code}</div>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">Range:</span>
          <Button variant="outline" size="sm" className="text-xs h-7" onClick={() => setRangeStart(0)}>
            All (2015-2026)
          </Button>
          <Button variant="outline" size="sm" className="text-xs h-7" onClick={() => setRangeStart(28)}>
            Last 3 years
          </Button>
          <Button variant="outline" size="sm" className="text-xs h-7" onClick={() => setRangeStart(36)}>
            Last 2 years
          </Button>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <History className="h-4 w-4 text-primary" /> Interest Rate Trends
          </h3>
          <Badge variant="outline" className="text-[10px]">
            {chartData.length} quarters
          </Badge>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 80% / 0.3)" />
            <XAxis dataKey="quarter" tick={{ fontSize: 9 }} angle={-45} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 10 }} domain={[3, 10]} tickFormatter={(v) => `${v}%`} />
            <Tooltip
              contentStyle={{ fontSize: 11 }}
              formatter={(value: number) => `${value}%`}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            {selectedSchemes.map((code, i) => (
              <Line
                key={code}
                type="monotone"
                dataKey={code}
                stroke={COLORS[i % COLORS.length]}
                strokeWidth={2}
                dot={{ r: 3 }}
                name={products.find((p) => p.code === code)?.name || code}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Rate change table */}
      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <GitCompare className="h-4 w-4 text-primary" /> Rate Comparison: First vs Latest Quarter
        </h3>
        <div className="overflow-x-auto dak-scroll">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="text-left p-2 font-semibold">Scheme</th>
                <th className="text-right p-2 font-semibold">Q1 FY16</th>
                <th className="text-right p-2 font-semibold">Q2 FY26 (Current)</th>
                <th className="text-right p-2 font-semibold">Change</th>
                <th className="text-right p-2 font-semibold">Trend</th>
              </tr>
            </thead>
            <tbody>
              {INVESTMENT_SCHEMES.map((code) => {
                const p = products.find((pr) => pr.code === code)!;
                const first = historicalRates[0][code as keyof typeof historicalRates[0]] as number;
                const latest = historicalRates[historicalRates.length - 1][code as keyof typeof historicalRates[0]] as number;
                const change = latest - first;
                const trendUp = change > 0;
                return (
                  <tr key={code} className="border-b border-border/50 hover:bg-muted/20">
                    <td className="p-2">
                      <span className="mr-1">{p.icon}</span>
                      <span className="font-medium">{p.name}</span>
                    </td>
                    <td className="p-2 text-right font-mono">{first}%</td>
                    <td className="p-2 text-right font-mono font-bold">{latest}%</td>
                    <td className={`p-2 text-right font-mono ${change > 0 ? "text-green-600" : change < 0 ? "text-red-600" : "text-muted-foreground"}`}>
                      {change > 0 ? "+" : ""}{change.toFixed(1)}%
                    </td>
                    <td className="p-2 text-right">
                      <span className={trendUp ? "text-green-600" : "text-red-600"}>
                        {trendUp ? "↗" : change < 0 ? "↘" : "→"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// COMPARISON VIEW
// ============================================================================

function ComparisonView() {
  const [selectedSchemes, setSelectedSchemes] = useState<SchemeCode[]>(["SSA", "SCSS", "NSC", "RD"]);
  const comparisonRows = useMemo(() => getComparisonTable(selectedSchemes), [selectedSchemes]);

  const toggleScheme = (code: SchemeCode) => {
    setSelectedSchemes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : prev.length < 5 ? [...prev, code] : prev
    );
  };

  return (
    <div className="space-y-4">
      <Card className="p-3">
        <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">Select up to 5 schemes to compare</div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-1.5">
          {INVESTMENT_SCHEMES.map((code) => {
            const p = products.find((pr) => pr.code === code)!;
            const isSelected = selectedSchemes.includes(code);
            return (
              <button
                key={code}
                onClick={() => toggleScheme(code)}
                className={`p-2 rounded-lg border-2 text-center transition-all ${
                  isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                }`}
              >
                <div className="text-base mb-0.5">{p.icon}</div>
                <div className="text-[10px] font-bold">{code}</div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <GitCompare className="h-4 w-4 text-primary" /> Side-by-Side Comparison
        </h3>
        <div className="overflow-x-auto dak-scroll">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b-2 border-border bg-muted/40">
                <th className="text-left p-2 font-semibold sticky left-0 bg-muted/40">Feature</th>
                {selectedSchemes.map((code) => {
                  const p = products.find((pr) => pr.code === code)!;
                  return (
                    <th key={code} className="text-left p-2 font-semibold" style={{ minWidth: "140px" }}>
                      <div className="flex items-center gap-1">
                        <span className="text-base">{p.icon}</span>
                        <span>{p.shortName}</span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-muted/20">
                  <td className="p-2 font-semibold sticky left-0 bg-card">{row.feature}</td>
                  {selectedSchemes.map((code) => (
                    <td key={code} className="p-2 text-[11px]">
                      {row.values[code] || "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Interest rate bar chart */}
      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Award className="h-4 w-4 text-primary" /> Interest Rate Comparison (Q2 FY26)
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={selectedSchemes.map((code) => {
              const p = products.find((pr) => pr.code === code)!;
              return { name: p.shortName, rate: p.interestRateValue || 0, icon: p.icon };
            })}
            layout="vertical"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 80% / 0.3)" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10 }} domain={[0, 10]} tickFormatter={(v) => `${v}%`} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={80} />
            <Tooltip
              contentStyle={{ fontSize: 11 }}
              formatter={(value: number) => `${value}% p.a.`}
            />
            <Bar dataKey="rate" radius={[0, 4, 4, 0]}>
              {selectedSchemes.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

