"use client";

import { useMemo, useState } from "react";
import { Calculator, ExternalLink, GitCompare, Info, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CURRENT_SCHEME_RATES, CURRENT_SMALL_SAVINGS_SOURCE, type CurrentSchemeRate } from "@/data/currentSchemeRates";

interface Props { onOpenCalculators?: () => void; }

type View = "tools" | "comparison";
const SCHEME_CODES: CurrentSchemeRate["code"][] = ["SB", "RD", "TD", "MIS", "SCSS", "NSC", "KVP", "PPF", "SSY"];
const SCHEME_DISPLAY: Record<CurrentSchemeRate["code"], { name: string; icon: string }> = {
  SB: { name: "Savings Account", icon: "🏦" }, RD: { name: "Recurring Deposit", icon: "📅" }, TD: { name: "Time Deposit", icon: "📆" }, MIS: { name: "Monthly Income Scheme", icon: "💰" }, SCSS: { name: "Senior Citizens Savings Scheme", icon: "👴" }, NSC: { name: "National Savings Certificate", icon: "📜" }, KVP: { name: "Kisan Vikas Patra", icon: "🌾" }, PPF: { name: "Public Provident Fund", icon: "🛡️" }, SSY: { name: "Sukanya Samriddhi Account", icon: "👧" },
};

export default function FinancialIntelligence({ onOpenCalculators }: Props) {
  const [view, setView] = useState<View>("tools");
  const currentRows = useMemo(() => SCHEME_CODES.map((code) => ({
    code,
    rate: CURRENT_SCHEME_RATES[code],
    display: SCHEME_DISPLAY[code],
  })), []);

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="grid h-8 w-8 place-items-center rounded-lg dak-gradient shadow-md"><TrendingUp className="h-5 w-5 text-white" /></div>
        <div><div className="flex flex-wrap items-center gap-2"><h1 className="text-base font-bold tracking-tight">Financial Intelligence</h1><Badge variant="outline" className="text-[10px] py-0">SOURCE-AWARE</Badge></div><p className="mt-0.5 text-xs text-muted-foreground">Current verified small-savings rates and direct access to the canonical Postal Calculators.</p></div>
      </header>

      <div className="flex gap-1.5 overflow-x-auto border-b border-border dak-scroll">
        <Tab active={view === "tools"} onClick={() => setView("tools")} icon={Calculator} label="Current tools" />
        <Tab active={view === "comparison"} onClick={() => setView("comparison")} icon={GitCompare} label="Current-rate comparison" />
      </div>

      {view === "tools" ? (
        <div className="space-y-3">
          <Card className="border-primary/20 bg-primary/[0.035] p-3">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="text-sm font-bold">Use the verified Postal Calculators</h2><p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">The old in-screen projection engine produced stale rates and misleading zero figures for some schemes. Amount, maturity and payout calculations now live in one tested calculator workspace instead of a second, conflicting engine.</p></div>{onOpenCalculators && <Button className="h-9 shrink-0 text-xs" onClick={onOpenCalculators}>Open Postal Calculators <Calculator className="ml-1.5 h-3.5 w-3.5" /></Button>}</div>
          </Card>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {currentRows.map(({ code, rate, display }) => (<Card key={code} className="p-2.5"><div className="flex items-center justify-between gap-1"><span className="text-lg">{display.icon}</span><Badge variant="outline" className="text-[9px] py-0">{code}</Badge></div><div className="mt-1 text-[11px] font-bold leading-tight">{display.name}</div><div className="mt-1 text-sm font-black text-primary">{rate.rate.toFixed(1)}%</div><div className="text-[9px] leading-3 text-muted-foreground line-clamp-2">{rate.label.replace(`${rate.rate.toFixed(1)}% p.a.`, "")}</div></Card>))}
          </div>
          <SourceBoundary />
        </div>
      ) : (
        <div className="space-y-3">
          <Card className="p-3"><div className="mb-3 flex items-start gap-2"><Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><p className="text-[11px] leading-4 text-muted-foreground">This comparison uses the current verified rate layer only. Historical charts are intentionally unavailable until every historic point is re-verified from first-party source records.</p></div><div className="overflow-x-auto dak-scroll"><table className="w-full min-w-[540px] text-xs"><thead><tr className="border-b bg-muted/40"><th className="p-2 text-left">Scheme</th><th className="p-2 text-left">Current rate</th><th className="p-2 text-left">Current terms</th><th className="p-2 text-left">Calculator</th></tr></thead><tbody>{currentRows.map(({ code, rate, display }) => <tr key={code} className="border-b border-border/50"><td className="p-2 font-medium"><span className="mr-1.5">{display.icon}</span>{display.name}</td><td className="p-2 font-bold text-primary">{rate.rate.toFixed(1)}% p.a.</td><td className="p-2 text-muted-foreground">{rate.label.replace(`${rate.rate.toFixed(1)}% p.a. · `, "")}</td><td className="p-2">{onOpenCalculators ? <Button size="sm" variant="outline" className="h-7 text-[10px]" onClick={onOpenCalculators}>Open</Button> : "Postal Calculators"}</td></tr>)}</tbody></table></div></Card><SourceBoundary /></div>
      )}
    </div>
  );
}

function Tab({ active, icon: Icon, label, onClick }: { active: boolean; icon: typeof Calculator; label: string; onClick: () => void }) {
  return <button onClick={onClick} className={`relative flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-medium ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}><Icon className="h-3.5 w-3.5" />{label}{active && <span className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />}</button>;
}

function SourceBoundary() {
  return <Card className="border-blue-200 bg-blue-50/50 p-3 dark:border-blue-900 dark:bg-blue-950/20"><p className="text-[11px] leading-4 text-muted-foreground">Rates are verified for <strong>1 July–30 September 2026</strong>. Check the official notification before acting; rates and product terms can change.</p><a href={CURRENT_SMALL_SAVINGS_SOURCE.notificationUrl} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-medium text-primary hover:underline">Open Government rate notification <ExternalLink className="h-3 w-3" /></a></Card>;
}
