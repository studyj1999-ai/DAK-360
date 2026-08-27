"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ClipboardList, ExternalLink, FileText, Info, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { claimProductList, getClaimsByProduct, type ClaimProductCode, type ClaimType } from "@/data/claimIntelligenceData";

interface Props { onOpenInsurance?: () => void; }
interface PreparationField { key: string; label: string; kind: "date" | "text" | "checkbox"; hint: string; }

const INDIA_POST_SAVINGS_URL = "https://www.indiapost.gov.in/banking-services/savings";
const genericClaimProductList = claimProductList.filter((product) => product.code !== "PLI" && product.code !== "RPLI");

function claimTitle(type: ClaimType) {
  return type === "death" ? "Death-claim preparation" : type === "maturity" ? "Maturity payment preparation" : type === "premature" ? "Premature-closure preparation" : "Account service preparation";
}

function preparationFields(type: ClaimType): PreparationField[] {
  if (type === "death") return [
    { key: "accountNumber", label: "Account / certificate number", kind: "text", hint: "Record from passbook or certificate" },
    { key: "deathDate", label: "Date of death", kind: "date", hint: "For the official claim form" },
    { key: "hasNominee", label: "Registered nomination is available", kind: "checkbox", hint: "Select only after checking the record" },
    { key: "hasLegalEvidence", label: "Legal evidence is available", kind: "checkbox", hint: "If applicable to the claimant route" },
  ];
  return [
    { key: "accountNumber", label: "Account / certificate number", kind: "text", hint: "Record from passbook or certificate" },
    { key: "accountStartDate", label: "Account / investment start date", kind: "date", hint: "For the official scheme review" },
    { key: "passbookAvailable", label: "Passbook / certificate is available", kind: "checkbox", hint: "Required record for the service request" },
  ];
}

function documentsFor(type: ClaimType) {
  if (type === "death") return ["Claim form", "Death certificate", "Passbook / certificate", "Claimant identity and address proof", "Identity and address proof of two witnesses", "Legal evidence or Form-13, Form-14 and Form-15 where the India Post route requires them"];
  return ["Applicable account-closure or service form", "Passbook / certificate", "Identity and address proof", "Any scheme-specific record requested during official review"];
}

export default function ClaimIntelligence({ onOpenInsurance }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<ClaimProductCode>("SB");
  const [selectedClaimType, setSelectedClaimType] = useState<ClaimType | null>(null);
  const [values, setValues] = useState<Record<string, string | boolean>>({});
  const [reviewed, setReviewed] = useState(false);
  const productClaims = useMemo(() => getClaimsByProduct(selectedProduct).filter((claim) => claim.productCode !== "PLI" && claim.productCode !== "RPLI"), [selectedProduct]);
  const activeType = selectedClaimType ?? productClaims[0]?.claimType ?? "maturity";
  const fields = preparationFields(activeType);
  const missing = fields.filter((field) => !values[field.key]);
  const selectedProductDetail = genericClaimProductList.find((product) => product.code === selectedProduct);

  const selectProduct = (code: ClaimProductCode) => { setSelectedProduct(code); setSelectedClaimType(null); setValues({}); setReviewed(false); };
  const selectType = (type: ClaimType) => { setSelectedClaimType(type); setValues({}); setReviewed(false); };

  return <div className="min-w-0 max-w-full space-y-4 overflow-x-hidden">
    <header className="flex items-center gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg dak-gradient text-white shadow-md"><ShieldCheck className="h-5 w-5" /></div><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h1 className="text-base font-bold tracking-tight">Claim Intelligence</h1><Badge variant="outline" className="text-[10px] py-0">PREPARATION ONLY</Badge></div><p className="mt-0.5 text-xs text-muted-foreground">Savings-account and certificate document preparation. Final eligibility, claim amount and payment are determined by India Post after official review.</p></div></header>

    <Card className="border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900 dark:bg-rose-950/20"><div className="flex flex-wrap items-center justify-between gap-2"><div className="min-w-0"><p className="text-xs font-bold text-rose-950 dark:text-rose-100">PLI/RPLI policy claim, maturity, surrender or loan?</p><p className="mt-0.5 text-[10px] leading-4 text-rose-950/75 dark:text-rose-100/75">Use Postal Insurance Intelligence for the separate policy case journey and official-source document guidance.</p></div>{onOpenInsurance && <Button type="button" size="sm" className="h-8 shrink-0 text-xs" onClick={onOpenInsurance}>Open Postal Insurance</Button>}</div></Card>

    <Card className="p-3"><div className="mb-2 text-[10px] font-bold uppercase text-muted-foreground">1. Select savings product</div><div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">{genericClaimProductList.map((product) => <button key={product.code} type="button" onClick={() => selectProduct(product.code)} className={`min-w-0 rounded-lg border-2 p-2 text-center transition-all ${selectedProduct === product.code ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}><div className="text-xl">{product.icon}</div><div className="truncate text-[10px] font-bold">{product.code}</div></button>)}</div></Card>

    <Card className="p-3"><div className="mb-2 text-[10px] font-bold uppercase text-muted-foreground">2. Select service path</div><div className="flex flex-wrap gap-2">{productClaims.map((claim) => <Button key={claim.claimType} type="button" variant={activeType === claim.claimType ? "default" : "outline"} size="sm" className="h-8 text-xs" onClick={() => selectType(claim.claimType)}>{claim.claimTypeLabel}</Button>)}</div></Card>

	    <Card className="overflow-hidden border-primary/20"><div className="border-b border-primary/20 bg-primary/[0.035] p-3 sm:p-4"><div className="flex items-start gap-2"><div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-lg">{selectedProductDetail?.icon ?? "📄"}</div><div className="min-w-0"><h2 className="text-sm font-bold">{selectedProductDetail?.name ?? selectedProduct} · {claimTitle(activeType)}</h2><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">This screen helps prepare records for an official service request. It does not connect to CBS, validate an account, promise a payout or estimate a service timeline.</p></div></div></div><div className="space-y-4 p-3 sm:p-4"><section><h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold"><ClipboardList className="h-3.5 w-3.5 text-primary" />Record preparation</h3><div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">{fields.map((field) => <div key={field.key} className="min-w-0">{field.kind === "checkbox" ? <label className="flex items-start gap-2 rounded-md border border-border p-2 text-[11px]"><input type="checkbox" checked={Boolean(values[field.key])} onChange={(event) => { setValues((current) => ({ ...current, [field.key]: event.target.checked })); setReviewed(false); }} className="mt-0.5 h-3.5 w-3.5" /><span><span className="block font-semibold">{field.label}</span><span className="block text-[9px] leading-3 text-muted-foreground">{field.hint}</span></span></label> : <><Label className="text-[10px] font-semibold">{field.label}</Label><Input type={field.kind} value={String(values[field.key] ?? "")} onChange={(event) => { setValues((current) => ({ ...current, [field.key]: event.target.value })); setReviewed(false); }} className="mt-1 h-9 text-xs" /><p className="mt-0.5 text-[8px] leading-3 text-muted-foreground">{field.hint}</p></>}</div>)}</div><Button type="button" size="sm" className="mt-3 h-8 w-full text-xs" onClick={() => setReviewed(true)}><CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />Review preparation details</Button>{reviewed && <div className={`mt-3 rounded-md border p-2.5 text-[11px] leading-4 ${missing.length === 0 ? "border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-100" : "border-amber-300 bg-amber-50/70 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100"}`}><p className="font-bold">{missing.length === 0 ? "Details recorded for official review" : "Add the remaining preparation details"}</p><p className="mt-0.5">{missing.length === 0 ? "Your local record is more complete. Take the originals and confirm the applicable claim path with the concerned post office." : `Still needed: ${missing.map((field) => field.label).join(", ")}. This is a preparation check, not an eligibility decision.`}</p></div>}</section><section><h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold"><FileText className="h-3.5 w-3.5 text-primary" />Official-source document checklist</h3><div className="grid gap-1.5 sm:grid-cols-2">{documentsFor(activeType).map((document) => <div key={document} className="flex items-start gap-1.5 rounded-md border border-border bg-card p-2 text-[10px]"><FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{document}</div>)}</div></section><section className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-[11px] leading-4 text-blue-950 dark:border-blue-900 dark:bg-blue-950/20 dark:text-blue-100"><div className="flex gap-1.5"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /><div><p className="font-bold">Official review remains required</p><p className="mt-0.5">For maturity payment, India Post directs the holder to submit the account-closure form and passbook at the concerned post office. For death claims, the correct document route depends on nomination and legal evidence. Premature closure, loans and partial withdrawals depend on the individual scheme and official account record.</p></div></div></section><div className="flex flex-wrap gap-2 border-t border-border pt-3"><a href={INDIA_POST_SAVINGS_URL} target="_blank" rel="noreferrer" className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent">Open India Post savings service <ExternalLink className="ml-1 h-3 w-3" /></a><a href="https://posbseva.indiapost.gov.in" target="_blank" rel="noreferrer" className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent">Open ePassbook <ExternalLink className="ml-1 h-3 w-3" /></a></div></div></Card>
  </div>;
}
