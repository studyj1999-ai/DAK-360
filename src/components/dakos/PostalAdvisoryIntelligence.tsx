"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Sparkles,
  Target,
  IndianRupee,
  Calendar,
  TrendingUp,
  Award,
  Shield,
  CheckCircle2,
  RefreshCw,
  Bot,
  Loader2,
  Copy,
  CheckCheck,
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
  recommendSchemes,
  generateAdvisorySummary,
  computeProjection,
  products,
  type CustomerProfile,
  type CustomerGoal,
  type SchemeRecommendation,
} from "@/data/productsData";

const COLORS = ["#dc2626", "#ea580c", "#d97706", "#b91c1c", "#7c2d12"];

const GOALS: CustomerGoal[] = [
  "Wealth Creation",
  "Child Education",
  "Retirement Income",
  "Tax Saving",
  "Monthly Income",
  "Capital Protection",
  "Marriage Corpus",
  "Emergency Fund",
];

const RISK_TOLERANCE = ["Low", "Medium", "High"] as const;
const TAX_BRACKETS = ["0%", "10%", "20%", "30%"] as const;

export default function PostalAdvisoryIntelligence() {
  const [profile, setProfile] = useState<CustomerProfile>({
    age: 30,
    goal: "Child Education",
    monthlyInvestment: 5000,
    duration: 15,
    riskTolerance: "Low",
    taxBracket: "20%",
    hasGirlChild: true,
    girlChildAge: 5,
    isSeniorCitizen: false,
  });

  const [recommendations, setRecommendations] = useState<SchemeRecommendation[] | null>(null);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [copied, setCopied] = useState(false);

  const updateProfile = (updates: Partial<CustomerProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const generateRecommendations = () => {
    const recs = recommendSchemes(profile);
    setRecommendations(recs);
    setAiExplanation(null);
  };

  const fetchAIExplanation = async () => {
    if (!recommendations || recommendations.length === 0) return;
    setLoadingAI(true);
    try {
      const res = await fetch("/api/advisory/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, recommendations }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setAiExplanation(data.data.explanation);
      } else {
        // Fallback to local explanation
        setAiExplanation(generateAdvisorySummary(profile, recommendations));
      }
    } catch {
      setAiExplanation(generateAdvisorySummary(profile, recommendations));
    } finally {
      setLoadingAI(false);
    }
  };

  const copyExplanation = () => {
    if (aiExplanation) {
      navigator.clipboard.writeText(aiExplanation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <User className="h-6 w-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Postal Advisory Intelligence</h1>
            <Badge variant="outline" className="text-[10px] py-0">CUSTOMER EXPLAINER</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Help customers choose the right scheme · AI-powered recommendations · Customer-friendly explanations
          </p>
        </div>
      </header>

      {/* Customer Profile Input */}
      <Card className="p-4">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <User className="h-4 w-4 text-primary" /> Customer Profile
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* Age */}
          <div>
            <Label className="text-xs">Age: {profile.age} years</Label>
            <input
              type="range"
              min={18}
              max={80}
              value={profile.age}
              onChange={(e) => updateProfile({
                age: parseInt(e.target.value),
                isSeniorCitizen: parseInt(e.target.value) >= 60,
              })}
              className="w-full mt-2"
            />
          </div>

          {/* Monthly Investment */}
          <div>
            <Label className="text-xs">Monthly Investment (₹)</Label>
            <Input
              type="number"
              value={profile.monthlyInvestment}
              onChange={(e) => updateProfile({ monthlyInvestment: parseInt(e.target.value) || 0 })}
              className="mt-1"
            />
          </div>

          {/* Duration */}
          <div>
            <Label className="text-xs">Duration: {profile.duration} years</Label>
            <input
              type="range"
              min={1}
              max={21}
              value={profile.duration}
              onChange={(e) => updateProfile({ duration: parseInt(e.target.value) })}
              className="w-full mt-2"
            />
          </div>

          {/* Goal */}
          <div>
            <Label className="text-xs">Financial Goal</Label>
            <select
              value={profile.goal}
              onChange={(e) => updateProfile({ goal: e.target.value as CustomerGoal })}
              className="w-full mt-1 px-2 py-1.5 rounded-md border border-border bg-background text-sm"
            >
              {GOALS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          {/* Risk Tolerance */}
          <div>
            <Label className="text-xs">Risk Tolerance</Label>
            <div className="flex gap-1.5 mt-1">
              {RISK_TOLERANCE.map((r) => (
                <Button
                  key={r}
                  variant={profile.riskTolerance === r ? "default" : "outline"}
                  size="sm"
                  className="text-xs h-8 flex-1"
                  onClick={() => updateProfile({ riskTolerance: r })}
                >
                  {r}
                </Button>
              ))}
            </div>
          </div>

          {/* Tax Bracket */}
          <div>
            <Label className="text-xs">Tax Bracket</Label>
            <div className="flex gap-1.5 mt-1">
              {TAX_BRACKETS.map((t) => (
                <Button
                  key={t}
                  variant={profile.taxBracket === t ? "default" : "outline"}
                  size="sm"
                  className="text-xs h-8 flex-1"
                  onClick={() => updateProfile({ taxBracket: t })}
                >
                  {t}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Girl Child & Senior Citizen toggles */}
        <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={profile.hasGirlChild || false}
              onChange={(e) => updateProfile({ hasGirlChild: e.target.checked })}
              className="h-4 w-4"
            />
            <span className="text-xs">Has girl child</span>
          </label>
          {profile.hasGirlChild && (
            <div className="flex items-center gap-2">
              <Label className="text-xs">Child's age:</Label>
              <Input
                type="number"
                value={profile.girlChildAge || 0}
                onChange={(e) => updateProfile({ girlChildAge: parseInt(e.target.value) || 0 })}
                className="w-20 h-8"
              />
            </div>
          )}
          <label className="flex items-center gap-2 cursor-pointer ml-auto">
            <input
              type="checkbox"
              checked={profile.isSeniorCitizen || false}
              onChange={(e) => updateProfile({ isSeniorCitizen: e.target.checked, age: e.target.checked ? Math.max(profile.age, 60) : profile.age })}
              className="h-4 w-4"
            />
            <span className="text-xs">Senior citizen (60+)</span>
          </label>
        </div>

        <Button
          className="w-full mt-4"
          size="lg"
          onClick={generateRecommendations}
        >
          <Sparkles className="h-4 w-4 mr-2" /> Generate Recommendations
        </Button>
      </Card>

      {/* Recommendations */}
      {recommendations && recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card className="p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-900">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg dak-gradient flex items-center justify-center flex-shrink-0">
                <Award className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Top Recommendation: {recommendations[0].schemeName} {recommendations[0].icon}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Match Score: <strong className="text-primary">{recommendations[0].matchScore}%</strong> ·
                  Projected Value: <strong>₹{recommendations[0].projectedValue.toLocaleString("en-IN")}</strong> ·
                  Interest Earned: <strong>₹{recommendations[0].projectedInterest.toLocaleString("en-IN")}</strong>
                </p>
              </div>
            </div>
          </Card>

          {/* All recommendations cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {recommendations.map((r, i) => (
              <motion.div
                key={r.schemeCode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className={`p-4 h-full dak-card-hover ${i === 0 ? "border-2 border-primary" : ""}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-9 w-9 rounded-lg flex items-center justify-center text-xl"
                        style={{ backgroundColor: `${r.color}20` }}
                      >
                        {r.icon}
                      </div>
                      <div>
                        <div className="font-bold text-xs">{r.schemeName}</div>
                        {i === 0 && <Badge variant="secondary" className="text-[9px] py-0 bg-primary/10 text-primary">BEST MATCH</Badge>}
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[10px] py-0">
                      {r.matchScore}% match
                    </Badge>
                  </div>

                  {/* Match progress bar */}
                  <Progress value={r.matchScore} className="h-1.5 mb-3" />

                  {/* Key numbers */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-1.5 rounded bg-muted/40">
                      <div className="text-[9px] uppercase text-muted-foreground">Projected</div>
                      <div className="font-bold text-green-700 dark:text-green-300">
                        ₹{r.projectedValue.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <div className="p-1.5 rounded bg-muted/40">
                      <div className="text-[9px] uppercase text-muted-foreground">Interest</div>
                      <div className="font-bold text-orange-700 dark:text-orange-300">
                        ₹{r.projectedInterest.toLocaleString("en-IN")}
                      </div>
                    </div>
                    {r.monthlyIncome && (
                      <div className="p-1.5 rounded bg-blue-50 dark:bg-blue-950/20 col-span-2">
                        <div className="text-[9px] uppercase text-blue-700 dark:text-blue-300">Monthly Income</div>
                        <div className="font-bold text-blue-700 dark:text-blue-300">
                          ₹{Math.round(r.monthlyIncome).toLocaleString("en-IN")}/month
                        </div>
                      </div>
                    )}
                    {r.taxSaving && r.taxSaving > 0 && (
                      <div className="p-1.5 rounded bg-green-50 dark:bg-green-950/20 col-span-2">
                        <div className="text-[9px] uppercase text-green-700 dark:text-green-300">Tax Saved (80C)</div>
                        <div className="font-bold text-green-700 dark:text-green-300">
                          ₹{Math.round(r.taxSaving).toLocaleString("en-IN")}/year
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Reasons */}
                  <div className="mt-3 space-y-1">
                    {r.reasons.slice(0, 3).map((reason, idx) => (
                      <div key={idx} className="flex items-start gap-1 text-[11px]">
                        <CheckCircle2 className="h-3 w-3 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{reason}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Growth Projection Chart */}
          <GrowthSimulator profile={profile} recommendations={recommendations} />

          {/* Customer-Friendly Explanation */}
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Bot className="h-4 w-4 text-primary" /> Customer Explainer Mode
              </h3>
              <div className="flex gap-2">
                {!aiExplanation && !loadingAI && (
                  <Button size="sm" variant="outline" onClick={fetchAIExplanation}>
                    <Sparkles className="h-3.5 w-3.5 mr-1" /> Generate AI Explanation
                  </Button>
                )}
                {aiExplanation && (
                  <Button size="sm" variant="outline" onClick={copyExplanation}>
                    {copied ? <CheckCheck className="h-3.5 w-3.5 mr-1" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                )}
              </div>
            </div>

            {loadingAI ? (
              <div className="flex items-center gap-2 p-4 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                Generating customer-friendly explanation...
              </div>
            ) : aiExplanation ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900"
              >
                <div className="text-xs leading-relaxed whitespace-pre-line">{aiExplanation}</div>
              </motion.div>
            ) : (
              <div className="p-3 rounded-md bg-muted/30 border border-border">
                <p className="text-xs text-muted-foreground">
                  Click "Generate AI Explanation" to create a customer-friendly explanation that postal employees can read directly to customers. The explanation combines the top recommendations with projected values and next steps.
                </p>
                <Button size="sm" variant="link" className="mt-2 h-auto p-0 text-xs" onClick={() => setAiExplanation(generateAdvisorySummary(profile, recommendations))}>
                  Or view pre-generated summary →
                </Button>
              </div>
            )}
          </Card>
        </motion.div>
      )}

      {recommendations && recommendations.length === 0 && (
        <Card className="p-8 text-center">
          <Target className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-sm text-muted-foreground">
            No scheme matches found for this profile. Try adjusting your inputs.
          </p>
        </Card>
      )}
    </div>
  );
}

// ============================================================================
// GROWTH SIMULATOR — visual chart comparing projected growth of top schemes
// ============================================================================

function GrowthSimulator({ profile, recommendations }: { profile: CustomerProfile; recommendations: SchemeRecommendation[] }) {
  const topSchemes = recommendations.slice(0, 3);

  const chartData = useMemo(() => {
    // For each year 1..duration, compute balance for each scheme
    const years = Array.from({ length: profile.duration }, (_, i) => i + 1);
    return years.map((year) => {
      const row: Record<string, number | string> = { year: `Yr ${year}` };
      topSchemes.forEach((r) => {
        const p = products.find((pr) => pr.code === r.schemeCode);
        if (!p || !p.interestRateValue) {
          row[r.schemeName] = 0;
          return;
        }
        const isMonthly = r.schemeCode === "RD" || r.schemeCode === "SSA";
        const principal = isMonthly ? profile.monthlyInvestment : (profile.lumpSum || profile.monthlyInvestment * 12 * 3);
        const cappedPrincipal = r.schemeCode === "MIS" ? Math.min(principal, 900000) : r.schemeCode === "SCSS" ? Math.min(principal, 3000000) : principal;
        const projection = computeProjection({
          scheme: r.schemeCode,
          principal: cappedPrincipal,
          years: year,
          annualRate: p.interestRateValue,
          isMonthlyDeposit: isMonthly,
        });
        const finalRow = projection[projection.length - 1];
        row[r.schemeName] = finalRow?.balance || 0;
      });
      return row;
    });
  }, [profile, topSchemes]);

  return (
    <Card className="p-4">
      <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-primary" /> Visual Growth Simulator — Top {topSchemes.length} Schemes
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 80% / 0.3)" />
          <XAxis dataKey="year" tick={{ fontSize: 10 }} />
          <YAxis
            tick={{ fontSize: 10 }}
            tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
          />
          <Tooltip
            contentStyle={{ fontSize: 11 }}
            formatter={(value: number) => `₹${value.toLocaleString("en-IN")}`}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          {topSchemes.map((r, i) => (
            <Line
              key={r.schemeCode}
              type="monotone"
              dataKey={r.schemeName}
              stroke={COLORS[i % COLORS.length]}
              strokeWidth={2}
              dot={{ r: 2 }}
              name={`${r.icon} ${r.schemeName}`}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-muted-foreground mt-2">
        * Projection assumes current Q2 FY26 interest rates remain constant. Actual returns may vary with quarterly rate revisions.
      </p>
    </Card>
  );
}

