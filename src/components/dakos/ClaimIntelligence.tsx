"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck, FileText, Clock, ClipboardList, CheckCircle2, ChevronRight, ChevronDown, Info,
  Calculator as CalcIcon, TrendingUp, Route, ExternalLink, Lock, Unlock, AlertTriangle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CountUp } from "./infographics/InfographicKit";
import DobInput from "./DobInput";
import { schemes as SCHEME_CFG } from "@/data/dakOSData";
import { getCurrentSchemeRate } from "@/data/currentSchemeRates";
import {
  calculateAgeFromDob,
  calculatePostalProjection,
  formatTenure,
  type PostalCalculatorCode,
} from "@/lib/postalCalculator";
import {
  claimProductList,
  getClaimsByProduct,
  type ClaimProductCode,
  type ClaimType,
} from "@/data/claimIntelligenceData";
import {
  CLAIM_TIMELINE,
  RULE_SOURCES,
  deceasedClaimRoute,
  earlyExitVerdict,
  type ClaimRouteInput,
  type RulePoint,
} from "@/data/posbRuleBook";

interface Props { onOpenInsurance?: () => void; }

const genericClaimProductList = claimProductList.filter((product) => product.code !== "PLI" && product.code !== "RPLI");

type Panel = "documents" | "steps" | "forms";

const PANELS: Array<{ id: Panel; label: string; icon: typeof FileText }> = [
  { id: "documents", label: "Documents", icon: FileText },
  { id: "steps", label: "Steps", icon: ClipboardList },
  { id: "forms", label: "Forms & notes", icon: Info },
];

/* ── The claim-value estimator — amount + dates in, the claim picture out.
 * Products a savings claim can mature: the six the claim desk actually
 * settles (SB, RD, TD, MIS, NSC, KVP). Premature routes stay rule-bounded —
 * we show which door opens, the counter quotes the amount. ── */
type EstimatorCode = "SB" | "RD" | "TD" | "MIS" | "NSC" | "KVP";

const ESTIMATOR_PRODUCTS: Array<{ code: EstimatorCode; icon: string; label: string }> = [
  { code: "NSC", icon: "📜", label: "NSC certificate" },
  { code: "TD", icon: "📆", label: "Time Deposit" },
  { code: "RD", icon: "📅", label: "RD account" },
  { code: "KVP", icon: "🌾", label: "KVP patra" },
  { code: "MIS", icon: "💰", label: "MIS account" },
  { code: "SB", icon: "🏦", label: "SB balance" },
];

const TD_TERMS = [1, 2, 3, 5] as const;

function SourceLink({ rule }: { rule: RulePoint }) {
  const src = RULE_SOURCES[rule.src];
  return (
    <a href={src.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-[9px] text-muted-foreground hover:text-primary hover:underline">
      {src.label.split(" — ")[0]}{rule.ref ? ` · ${rule.ref}` : ""} <ExternalLink className="h-2.5 w-2.5" />
    </a>
  );
}

function ClaimEstimator() {
  const [code, setCode] = useState<EstimatorCode>("NSC");
  const [tdYears, setTdYears] = useState<(typeof TD_TERMS)[number]>(5);
  const [amountStr, setAmountStr] = useState("100000");
  const [openedOn, setOpenedOn] = useState("");
  const [dob, setDob] = useState("");

  const isRD = code === "RD";
  const scheme = SCHEME_CFG.find((s) => s.code === code);
  const termMonths = code === "TD" ? tdYears * 12 : scheme?.minTenureMonths ?? 60;
  const amount = parseInt(amountStr) || 0;
  const rateInfo = getCurrentSchemeRate(code, termMonths);
  const appliedRate = rateInfo?.rate ?? scheme?.interestRate ?? 7.5;

  const monthsHeld = useMemo(() => {
    if (!openedOn) return null;
    const [y, m, d] = openedOn.split("-").map(Number);
    const start = new Date(y, m - 1, d);
    const now = new Date();
    if (start > now) return null;
    let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
    if (now.getDate() < d) months -= 1;
    return Math.max(0, months);
  }, [openedOn]);

  const age = calculateAgeFromDob(dob);

  const result = useMemo(() => {
    if (!scheme || amount <= 0) return null;
    return calculatePostalProjection({
      code: code as PostalCalculatorCode,
      interestRate: appliedRate,
      compounding: scheme.compounding,
      principal: isRD ? 0 : amount,
      monthlyDeposit: isRD ? amount : 0,
      months: termMonths,
    });
  }, [scheme, code, appliedRate, amount, isRD, termMonths]);

  const matured = monthsHeld !== null && monthsHeld >= termMonths;
  const verdict = monthsHeld === null ? null : earlyExitVerdict(code, monthsHeld, { tdYears });
  const progress = monthsHeld === null ? 0 : Math.min(100, (monthsHeld / termMonths) * 100);

  return (
    <Card className="p-3">
      <div className="mb-2 flex items-center gap-1.5">
        <CalcIcon className="h-4 w-4 text-primary" />
        <p className="text-xs font-bold">Estimate the claim value</p>
        <Badge variant="outline" className="ml-auto h-4 px-1.5 py-0 text-[8px]">AMOUNT + DATES</Badge>
      </div>
      <p className="mb-2.5 text-[10px] leading-4 text-muted-foreground">
        Enter what was deposited, when the account opened, and the depositor&apos;s date of birth —
        the maturity claim, the months still to run and the premature-closure door appear below.
      </p>

      <div className="grid gap-2.5 md:grid-cols-2">
        {/* inputs */}
        <div className="space-y-2">
          <div>
            <Label className="text-[10px]">Claim product</Label>
            <div className="mt-1 flex flex-wrap gap-1">
              {ESTIMATOR_PRODUCTS.map((p) => (
                <button key={p.code} type="button" onClick={() => setCode(p.code)}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                    code === p.code ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  }`}>
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-[10px]">{isRD ? "Monthly deposit (₹)" : "Amount at open (₹)"}</Label>
            <Input
              type="number" inputMode="numeric" min="1"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value.replace(/[^0-9]/g, ""))}
              className="mt-1 h-9 text-xs"
            />
          </div>

          {code === "TD" && (
            <div>
              <Label className="text-[10px]">TD tenure</Label>
              <div className="mt-1 flex gap-1">
                {TD_TERMS.map((y) => (
                  <button key={y} type="button" onClick={() => setTdYears(y)}
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${tdYears === y ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40"}`}>
                    {y}-year
                  </button>
                ))}
              </div>
            </div>
          )}

          <DobInput
            label="Account opened on"
            iso={openedOn}
            onIsoChange={setOpenedOn}
            hintType="Type 01042022 → 01-04-2022"
          />

          {/* Depositor DOB — the shared field: type 15071999, pick from the calendar, or reset */}
          <DobInput
            label="Depositor DOB"
            iso={dob}
            onIsoChange={setDob}
          />

          {age !== null && (
            <div className="rounded-lg border border-border bg-muted/25 p-2 text-[10px] leading-4">
              <p className="font-bold">Depositor age {age}</p>
              <p className="mt-0.5 text-muted-foreground">
                {age >= 60
                  ? "Senior citizen — SCSS-class payouts and medical-excuse closure rules sit at the savings desk; nomination still decides the death route."
                  : age < 18
                    ? "Minor account — claims pay through the guardian until majority; the operative record governs."
                    : "Adult holder — nomination on record routes any death claim; no nomination means the succession route."}
              </p>
            </div>
          )}
        </div>

        {/* results */}
        <div className="space-y-2">
          {result ? (
            <>
              <div className="rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 p-3 text-white shadow-sm">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/70">
                  {isRD || code === "SB" ? "Account grows to" : "Maturity claim — full term"}
                </p>
                <p className="mt-0.5 text-2xl font-black leading-7 tabular-nums">
                  <CountUp value={code === "MIS" ? amount : result.maturityValue} prefix="₹" className="tabular-nums" />
                </p>
                <p className="mt-0.5 text-[10px] leading-4 text-white/80">
                  {code === "MIS"
                    ? `principal returned at claim · ${result.periodicPayout.toLocaleString("en-IN")} monthly income already paid along the way`
                    : `after ${formatTenure(termMonths)} at ${appliedRate}% — interest ${result.interestEarned.toLocaleString("en-IN")}`}
                </p>
              </div>

              {code !== "SB" && (
                <div className="rounded-lg border border-border bg-card p-2">
                  <div className="mb-1 flex items-baseline justify-between gap-2 text-[9px] font-bold uppercase tracking-wide text-muted-foreground">
                    <span>Time already served</span>
                    <span className="tabular-nums text-foreground">
                      {monthsHeld === null ? "enter the open date" : `${monthsHeld} of ${termMonths} months`}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className={`h-full rounded-full ${matured ? "bg-gradient-to-r from-emerald-500 to-teal-500" : "bg-gradient-to-r from-teal-400 to-cyan-500"}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  {monthsHeld !== null && (
                    <p className={`mt-1 text-[10px] font-bold leading-4 ${matured ? "text-emerald-700 dark:text-emerald-300" : "text-muted-foreground"}`}>
                      {matured
                        ? "Matured — the maturity claim can be filed now with the documents below."
                        : `${termMonths - monthsHeld} months still to run — the premature door is the alternative.`}
                    </p>
                  )}
                </div>
              )}

              <div className={`rounded-lg border p-2 ${verdict?.status === "locked" ? "border-rose-300/60 bg-rose-50/50 dark:border-rose-900 dark:bg-rose-950/20" : "border-amber-300/60 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/20"}`}>
                <p className="mb-0.5 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                  {verdict?.status === "locked" ? <Lock className="h-3 w-3" /> : verdict ? <Unlock className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                  Early exit — {code}{code === "TD" ? ` ${tdYears}-year` : ""}
                </p>
                {verdict ? (
                  <>
                    <p className="text-[11px] font-bold leading-4">{verdict.headline}</p>
                    <p className="mt-0.5 text-[10px] leading-4">{verdict.payout}</p>
                    <div className="mt-1"><SourceLink rule={verdict.ref} /></div>
                  </>
                ) : (
                  <p className="text-[10px] leading-4 text-muted-foreground">Enter the opening date to see whether premature closure is allowed today and on what terms.</p>
                )}
              </div>

              <p className="text-[9px] leading-3.5 text-muted-foreground">
                Estimate computed from the declared rate — the payable value is confirmed against the official
                account record at the counter. This screen never quotes a sanctioned amount.
              </p>
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-4 text-center">
              <p className="text-[10px] leading-4 text-muted-foreground">
                Enter the amount — the maturity claim, the months served and the premature door appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

/* The estimator ships collapsed — the claim desk stays clean until the
 * numbers are wanted, then the whole calculator unfolds in place. */
function ClaimEstimatorWrapper() {
  const [open, setOpen] = useState(false);
  return (
    <div className={`min-w-0 overflow-hidden rounded-xl border transition-colors ${open ? "border-primary/40 shadow-md" : "border-border bg-card hover:border-primary/30"}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 p-2.5 text-left transition-colors hover:bg-muted/40"
      >
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm">
          <CalcIcon className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold leading-tight">Estimate the claim value</p>
          <p className="mt-0.5 truncate text-[9px] leading-3.5 text-muted-foreground">
            amount + account date + DOB — maturity claim, months served, premature door
          </p>
        </div>
        <Badge variant="outline" className="h-4 shrink-0 px-1.5 py-0 text-[8px] border-teal-400/50 dark:border-teal-700/50 text-teal-700 dark:text-teal-300">EXPANDABLE</Badge>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="border-t border-border/70 p-2.5">
              <ClaimEstimator />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Deceased-claim route finder — four answers in, the exact route, document
 * set and prescribed timeline out (GSPR Rule 15 as substituted by SB Order
 * 16/2023; SB Order 01/2023 norm). */
function DeceasedClaimFinder() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState<ClaimRouteInput>({ jointSurvivor: false, nomination: true, legalDocument: false, upTo5Lakh: true, dispute: false });
  const route = useMemo(() => deceasedClaimRoute(input), [input]);
  const set = (k: keyof ClaimRouteInput, v: boolean) => setInput((x) => ({ ...x, [k]: v }));

  const Q = ({ k, q, show = true }: { k: keyof ClaimRouteInput; q: string; show?: boolean }) =>
    !show ? null : (
      <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-2">
        <span className="min-w-0 text-[11px] font-semibold leading-4">{q}</span>
        <div className="flex shrink-0 gap-1">
          {[true, false].map((v) => (
            <button key={String(v)} type="button" onClick={() => set(k, v)} aria-pressed={input[k] === v}
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${input[k] === v ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/40"}`}>
              {v ? "Yes" : "No"}
            </button>
          ))}
        </div>
      </div>
    );

  return (
    <div className={`min-w-0 overflow-hidden rounded-xl border transition-colors ${open ? "border-primary/40 shadow-md" : "border-border bg-card hover:border-primary/30"}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="flex w-full items-center gap-2.5 p-2.5 text-left transition-colors hover:bg-muted/40">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-sm">
          <Route className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold leading-tight">Death claim — find the route</p>
          <p className="mt-0.5 truncate text-[9px] leading-3.5 text-muted-foreground">nomination · ₹5 lakh · legal document · dispute → exact documents</p>
        </div>
        <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}>
            <div className="grid gap-2.5 border-t border-border/70 p-2.5 md:grid-cols-2">
              <div className="space-y-1.5">
                {Q({ k: "jointSurvivor", q: "Is a joint holder still alive?" })}
                {Q({ k: "nomination", q: "Is a nomination registered?", show: !input.jointSurvivor })}
                {Q({ k: "dispute", q: "Has anyone raised a dispute?", show: !input.jointSurvivor && !input.nomination })}
                {Q({ k: "legalDocument", q: input.dispute ? "Court succession certificate in hand?" : "Probate / succession / Tahsildar legal-heir certificate in hand?", show: !input.jointSurvivor && !input.nomination })}
                {Q({ k: "upTo5Lakh", q: "Eligible balance ₹5 lakh or less?", show: !input.jointSurvivor && !input.nomination && !input.dispute && !input.legalDocument })}
              </div>
              <div className="space-y-2">
                <div className={`rounded-xl p-2.5 ${route.ready ? "bg-emerald-50 dark:bg-emerald-950/25" : "bg-amber-50 dark:bg-amber-950/25"}`}>
                  <p className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-muted-foreground">
                    {route.ready ? <CheckCircle2 className="h-3 w-3 text-emerald-600" /> : <AlertTriangle className="h-3 w-3 text-amber-600" />}
                    {route.ready ? "Route" : "Get this first"}
                  </p>
                  <p className="text-sm font-black leading-5">{route.title}</p>
                  <p className="mt-0.5 text-[11px] leading-4">{route.summary}</p>
                  {route.timeline && (
                    <Badge variant="outline" className="mt-1.5 text-[9px]"><Clock className="mr-1 h-2.5 w-2.5" />{route.timeline}</Badge>
                  )}
                </div>
                <div className="rounded-lg border border-border bg-card p-2">
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-wide text-muted-foreground">Documents</p>
                  <ul className="space-y-1">
                    {route.documents.map((d) => (
                      <li key={d} className="flex items-start gap-1.5 text-[11px] leading-4">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{d}
                      </li>
                    ))}
                  </ul>
                  {route.forms.length > 0 && (
                    <a href={RULE_SOURCES.formsPage.url} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:underline">
                      Download the forms (India Post) <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap gap-x-2 gap-y-0.5">
                  {route.refs.map((r, i) => <SourceLink key={i} rule={r} />)}
                </div>
              </div>
              <p className="text-[9px] leading-3.5 text-muted-foreground md:col-span-2">
                {CLAIM_TIMELINE.text} The accounts office decides the claim on the record; this guide does not validate an account.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ClaimIntelligence({ onOpenInsurance }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<ClaimProductCode>("SB");
  const [selectedClaimType, setSelectedClaimType] = useState<ClaimType | null>(null);
  const [panel, setPanel] = useState<Panel>("documents");
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [reviewed, setReviewed] = useState(false);

  const productClaims = useMemo(
    () => getClaimsByProduct(selectedProduct).filter((claim) => claim.productCode !== "PLI" && claim.productCode !== "RPLI"),
    [selectedProduct],
  );
  const currentClaim = useMemo(
    () => productClaims.find((c) => c.claimType === selectedClaimType) || productClaims[0],
    [productClaims, selectedClaimType],
  );

  const handleProductChange = (code: ClaimProductCode) => {
    setSelectedProduct(code);
    setSelectedClaimType(null);
    setCheckedDocs({});
    setReviewed(false);
    setPanel("documents");
  };

  const handleClaimTypeChange = (type: ClaimType) => {
    setSelectedClaimType(type);
    setCheckedDocs({});
    setReviewed(false);
  };

  const docKey = (i: number) => `${selectedProduct}-${currentClaim?.claimType ?? ""}-${i}`;

  return (
    <div className="min-w-0 max-w-full space-y-4 overflow-x-hidden">
      {/* header */}
      <header className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl dak-gradient flex items-center justify-center shadow-md">
          <ShieldCheck className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Claim Intelligence</h1>
            <Badge variant="outline" className="text-[10px] py-0">PREPARATION ONLY</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Savings and certificate claims — documents, forms and steps from the scheme rules and SB Orders, a deceased-claim route finder, and the early-exit check.
          </p>
        </div>
      </header>

      <Card className="min-w-0 rounded-lg border-2 p-2 text-center text-[10px] leading-4 border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100">This screen does not connect to CBS, validate an account, promise a payout or estimate a service timeline. <a href="https://www.indiapost.gov.in/banking-services/savings" target="_blank" rel="noreferrer" className="font-bold underline">India Post Savings service</a> · <a href="https://posbseva.indiapost.gov.in" target="_blank" rel="noreferrer" className="font-bold underline">ePassbook</a></Card>

      {/* PLI/RPLI handoff */}
      <Card className="border-rose-200 bg-rose-50/60 p-2.5 dark:border-rose-900 dark:bg-rose-950/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0"><p className="text-xs font-bold text-rose-950 dark:text-rose-100">PLI/RPLI policy claim, maturity, surrender or loan?</p><p className="mt-0.5 text-[10px] leading-4 text-rose-950/75 dark:text-rose-100/75">Use the separate Postal Insurance Intelligence journey for policy-specific official guidance.</p></div>
          {onOpenInsurance && <Button type="button" size="sm" className="h-8 shrink-0 text-xs" onClick={onOpenInsurance}>Open Postal Insurance</Button>}
        </div>
      </Card>

      {/* claim-value estimator — amount + dates, expandable */}
      <ClaimEstimatorWrapper />

      {/* deceased-claim route finder — GSPR Rule 15 as amended */}
      <DeceasedClaimFinder />

      {/* product picker */}
      <Card className="p-3">
        <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">1 · Select product</div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-1.5">
          {genericClaimProductList.map((p) => (
            <button
              key={p.code}
              onClick={() => handleProductChange(p.code)}
              className={`p-2 rounded-lg border-2 text-center transition-all ${
                selectedProduct === p.code ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
              }`}
            >
              <div className="text-xl mb-0.5">{p.icon}</div>
              <div className="text-[10px] font-bold">{p.code}</div>
            </button>
          ))}
        </div>
      </Card>

      {/* claim type picker */}
      {productClaims.length > 0 && (
        <Card className="p-3">
          <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2">2 · Select claim type</div>
          <div className="flex gap-2 flex-wrap">
            {productClaims.map((c) => (
              <Button
                key={c.claimType}
                variant={(selectedClaimType || productClaims[0].claimType) === c.claimType ? "default" : "outline"}
                size="sm"
                onClick={() => handleClaimTypeChange(c.claimType)}
                className="text-xs h-8"
              >
                {c.claimTypeLabel}
              </Button>
            ))}
          </div>
        </Card>
      )}

      {/* claim detail with tabs */}
      {currentClaim && (
        <motion.div
          key={currentClaim.productCode + currentClaim.claimType}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          {/* summary card */}
          <Card className="overflow-hidden">
            <div className="flex items-start gap-3 bg-gradient-to-r from-orange-50 to-red-50 p-3 dark:from-orange-950/20 dark:to-red-950/20">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg dak-gradient text-xl shadow-sm">
                {currentClaim.productIcon}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold">{currentClaim.productName} — {currentClaim.claimTypeLabel}</h3>
                <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{currentClaim.description}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px] py-0">
                    <Clock className="h-2.5 w-2.5 mr-1" /> {currentClaim.timeline}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* 3 · tab strip */}
          <div className="flex gap-1.5 overflow-x-auto border-b border-border dak-scroll">
            {PANELS.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} type="button" onClick={() => setPanel(item.id)}
                  className={`relative flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-semibold ${panel === item.id ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                  <Icon className="h-3.5 w-3.5" />3 · {item.label}
                  {panel === item.id && <span className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={panel} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
              {/* ── DOCUMENTS tab: tickable checklist ── */}
              {panel === "documents" && (
                <Card className="p-3">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                    <FileText className="h-4 w-4 text-primary" /> Tick each document the customer already has
                  </p>
                  <div className="space-y-1.5">
                    {currentClaim.documents.map((doc, i) => {
                      const key = docKey(i);
                      const checked = !!checkedDocs[key];
                      return (
                        <label
                          key={key}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-2.5 transition-colors ${checked ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/20" : "border-border bg-card hover:border-primary/30"}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => setCheckedDocs((v) => ({ ...v, [key]: e.target.checked }))}
                            className="mt-0.5 h-4 w-4 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold">{doc.name}</div>
                            {doc.notes && <div className="text-[10px] text-muted-foreground mt-0.5">{doc.notes}</div>}
                          </div>
                          <Badge variant={doc.required ? "default" : "outline"} className="text-[9px] py-0 shrink-0">
                            {doc.required ? "Required" : "Optional"}
                          </Badge>
                        </label>
                      );
                    })}
                  </div>
                  <Button className="w-full mt-3" size="sm" onClick={() => setReviewed(true)}>
                    <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> Review preparation details
                  </Button>
                  {reviewed && (
                    <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                      className="mt-3 rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs leading-5 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100">
                      <p className="font-bold">Details recorded for official review</p>
                      <p className="mt-1">This local checklist is not an eligibility decision, account validation, payment quote or settlement commitment. Take the original records to the concerned post office for the applicable official claim route.</p>
                    </motion.div>
                  )}
                </Card>
              )}

              {/* ── STEPS tab: compact timeline ── */}
              {panel === "steps" && (
                <Card className="p-3">
                  <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold">
                    <ClipboardList className="h-4 w-4 text-primary" /> What happens, in order ({currentClaim.process.length} steps)
                  </p>
                  <div className="relative space-y-2 pl-1">
                    {currentClaim.process.map((step, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                        className="flex items-start gap-3 rounded-lg border border-border bg-card p-2.5">
                        <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full dak-gradient text-white font-bold text-xs">
                          {step.step}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold">{step.title}</div>
                          <div className="text-[11px] text-muted-foreground mt-0.5">{step.description}</div>
                          <div className="mt-1 flex items-center gap-2 flex-wrap">
                            {step.duration && <Badge variant="outline" className="text-[9px] py-0"><Clock className="h-2.5 w-2.5 mr-0.5" /> {step.duration}</Badge>}
                            <Badge variant="outline" className="text-[9px] py-0">{step.responsible}</Badge>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              )}

              {/* ── FORMS & NOTES tab ── */}
              {panel === "forms" && (
                <div className="space-y-3">
                  <Card className="p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                      <ClipboardList className="h-4 w-4 text-primary" /> Forms required
                    </p>
                    {currentClaim.forms.length > 0 ? (
                      <div className="space-y-1.5">
                        {currentClaim.forms.map((form, i) => (
                          <div key={i} className="rounded-md border border-border bg-card p-2.5">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" className="text-[9px] py-0 font-mono">{form.formNumber}</Badge>
                              <span className="text-xs font-semibold">{form.formName}</span>
                            </div>
                            <div className="text-[10px] text-muted-foreground mt-1">{form.purpose}</div>
                            <div className="text-[10px] text-muted-foreground mt-0.5">Available at: {form.where}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No specific forms required for this claim type.</p>
                    )}
                  </Card>

                  <Card className="p-3">
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                      <Info className="h-4 w-4 text-primary" /> Official sources
                    </p>
                    {currentClaim.relatedCirculars.length > 0 ? (
                      <div className="space-y-1.5">
                        {currentClaim.relatedCirculars.map((c, i) => (
                          <a key={i} href={c.url} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-2 p-2 rounded-md border border-border bg-card hover:border-primary/40">
                            <Badge variant="outline" className="shrink-0 text-[9px] py-0 font-mono">{c.circularNo}</Badge>
                            <span className="min-w-0 flex-1 text-[11px]">{c.title}</span>
                            {c.url && <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" />}
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No specific order for this claim type.</p>
                    )}
                  </Card>

                  {currentClaim.notes && currentClaim.notes.length > 0 && (
                    <Card className="p-3 bg-amber-50/50 dark:bg-amber-950/10 border-amber-200 dark:border-amber-900">
                      <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold">Important notes</p>
                      <div className="space-y-1">
                        {currentClaim.notes.map((note, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs">
                            <ChevronRight className="h-3 w-3 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                            <span>{note}</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
