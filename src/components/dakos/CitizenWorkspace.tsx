"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Search, MapPin, PiggyBank, HelpCircle, ChevronRight, ArrowLeft, ExternalLink, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ageOnDate } from "@/lib/citizen-eligibility";

type CitizenFeature = "home" | "track" | "find" | "eligibility" | "complaints";

const FEATURES = [
  { id: "track" as CitizenFeature, label: "Track Article", desc: "Open the official India Post tracking journey", icon: Search, gradient: "from-purple-500 to-pink-500" },
  { id: "eligibility" as CitizenFeature, label: "Scheme Eligibility Check", desc: "DOB screen for SCSS and Sukanya conditions", icon: PiggyBank, gradient: "from-violet-500 to-fuchsia-500" },
  { id: "find" as CitizenFeature, label: "Find Post Office", desc: "Search by PIN code or post-office name", icon: MapPin, gradient: "from-pink-500 to-rose-500" },
  { id: "complaints" as CitizenFeature, label: "Complaints", desc: "Open the official CPGRAMS grievance portal", icon: HelpCircle, gradient: "from-pink-600 to-rose-600" },
];

export default function CitizenWorkspace() {
  const [feature, setFeature] = useState<CitizenFeature>("home");

  if (feature === "home") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md dak-glow"><Globe className="h-5 w-5 text-white" /></div>
          <div><h1 className="text-base font-bold">Citizen</h1><p className="text-[11px] text-muted-foreground">Select a public-service journey to continue</p></div>
        </div>
        <div className="dak-stagger space-y-1.5">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} onClick={() => setFeature(item.id)} className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left"><div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}><Icon className="h-4 w-4 text-white" /></div><div className="flex-1 min-w-0"><div className="font-semibold text-sm">{item.label}</div><div className="text-[11px] text-muted-foreground line-clamp-1">{item.desc}</div></div><ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" /></button>;
          })}
        </div>
      </div>
    );
  }

  const currentFeature = FEATURES.find((item) => item.id === feature);
  const Icon = currentFeature?.icon;
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2"><button onClick={() => setFeature("home")} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50"><ArrowLeft className="h-3.5 w-3.5" /> Back</button>{Icon && <div className={`h-6 w-6 rounded bg-gradient-to-br ${currentFeature?.gradient} flex items-center justify-center`}><Icon className="h-3 w-3 text-white" /></div>}<span className="text-sm font-bold">{currentFeature?.label}</span></div>
      <AnimatePresence mode="wait"><motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
        {feature === "track" && <TrackArticle />}
        {feature === "find" && <FindPostOffice />}
        {feature === "eligibility" && <SchemeEligibilityCheck />}
        {feature === "complaints" && <ComplaintPortal />}
      </motion.div></AnimatePresence>
    </div>
  );
}

const SAVINGS_SOURCE_URL = "https://www.indiapost.gov.in/banking-services/savings";
const NSI_OVERVIEW_URL = "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=27";
const SCSS_RULES_URL = "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=168";

function SchemeEligibilityCheck() {
  const [dob, setDob] = useState("");
  const age = ageOnDate(dob);
  return <div className="space-y-2.5">
    <Card className="p-3"><div className="flex items-start gap-2"><PiggyBank className="h-4 w-4 mt-0.5 text-primary shrink-0" /><div><h3 className="font-bold text-sm">Scheme Eligibility Check</h3><p className="text-[11px] text-muted-foreground mt-0.5">Enter a date of birth to screen official age conditions. This is not a final opening decision or a financial recommendation.</p></div></div><label className="block mt-3 text-[10px] uppercase tracking-wide text-muted-foreground font-semibold" htmlFor="scheme-dob">Date of birth</label><Input id="scheme-dob" className="mt-1 h-9 text-sm" type="date" max={new Date().toISOString().slice(0, 10)} value={dob} onChange={(event) => setDob(event.target.value)} /></Card>
    {age !== null && <div className="grid gap-2 md:grid-cols-2">
      <EligibilityCard title="Senior Citizens’ Savings Scheme" sourceLabel="SCSS Rules" sourceUrl={SCSS_RULES_URL} tone={age >= 60 ? "pass" : age >= 50 ? "conditional" : "review"}>{age >= 60 ? "Age screen passed: the official rule permits an individual who has attained age 60 on the account-opening date." : age >= 55 ? "Conditional: ages 55–59 require the official retirement, timing and evidence conditions; Defence personnel conditions are separate." : age >= 50 ? "Conditional: this age range may apply only to retired Defence Services personnel, subject to the official conditions and evidence." : "Age screen not met for the standard or stated conditional SCSS categories."}</EligibilityCard>
      <EligibilityCard title="Sukanya Samriddhi Account" sourceLabel="National Savings overview" sourceUrl={NSI_OVERVIEW_URL} tone={age < 10 ? "conditional" : "review"}>{age < 10 ? "Age condition is within the official under-10 limit only if this DOB is for a girl child and a qualifying guardian opens the account." : "The official age condition is not met because the girl child must be under 10 at account opening."}</EligibilityCard>
      <EligibilityCard title="Other small-savings routes" sourceLabel="India Post Saving Schemes" sourceUrl={SAVINGS_SOURCE_URL} tone="review">{age < 18 ? "Minor-account and guardian conditions must be verified for the specific product. DOB alone cannot determine account-opening eligibility." : "SB, RD, TD, MIS, NSC, KVP and PPF require the specific current scheme rules and account-holder conditions; DOB alone is not a final eligibility test."}</EligibilityCard>
      <EligibilityCard title="Postal Life Insurance" sourceLabel="India Post PLI" sourceUrl="https://www.indiapost.gov.in/insurance-services/pli" tone="review">The retrieved current PLI source does not state a DOB-only entry criterion. Verify the covered employment category, applicable plan and current official source before proceeding.</EligibilityCard>
    </div>}
    <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-[10px] leading-relaxed text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/20 dark:text-amber-100">Source review date: 25 August 2026. Rates, eligibility, documents and account-opening terms may change. Open the linked official page and confirm the current first-party rule before opening an account or policy.</div>
  </div>;
}

function EligibilityCard({ title, sourceLabel, sourceUrl, tone, children }: { title: string; sourceLabel: string; sourceUrl: string; tone: "pass" | "conditional" | "review"; children: React.ReactNode }) {
  const toneClass = tone === "pass" ? "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/20" : tone === "conditional" ? "border-amber-200 bg-amber-50/60 dark:border-amber-900 dark:bg-amber-950/20" : "border-border bg-card";
  const label = tone === "pass" ? "Age screen passed" : tone === "conditional" ? "Further conditions" : "Source review required";
  return <Card className={`p-3 ${toneClass}`}><div className="flex items-start justify-between gap-2"><h4 className="font-semibold text-xs leading-snug">{title}</h4><Badge variant="outline" className="shrink-0 text-[8px] py-0">{label}</Badge></div><p className="mt-1.5 text-[10px] leading-relaxed text-muted-foreground">{children}</p><a className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium text-primary hover:underline" href={sourceUrl} target="_blank" rel="noreferrer">{sourceLabel} <ExternalLink className="h-2.5 w-2.5" /></a></Card>;
}

function TrackArticle() {
  const [trackingId, setTrackingId] = useState("");
  const trackingUrl = `https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(trackingId.trim())}`;
  return <Card className="p-3"><div className="flex items-center gap-2"><Search className="h-4 w-4 text-primary" /><h3 className="font-bold text-sm">Track Article</h3></div><p className="mt-2 text-[11px] text-muted-foreground">Enter the article or consignment number exactly as issued, then continue on the official India Post tracking portal. DAK 360 does not retrieve or store tracking events.</p><div className="mt-3 flex gap-2"><Input aria-label="Article or consignment number" placeholder="Enter article or consignment number" value={trackingId} onChange={(event) => setTrackingId(event.target.value.toUpperCase())} onKeyDown={(event) => event.key === "Enter" && trackingId.trim() && window.open(trackingUrl, "_blank", "noopener,noreferrer")} /><Button disabled={!trackingId.trim()} onClick={() => window.open(trackingUrl, "_blank", "noopener,noreferrer")}>Open official tracking <ExternalLink className="h-3 w-3 ml-1" /></Button></div></Card>;
}

type PostOfficeRecord = { name: string; pincode: string; district?: string; state?: string; branchType?: string; division?: string; region?: string; circle?: string; deliveryStatus?: string; };

function FindPostOffice() {
  const [query, setQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"pin" | "name">("pin");
  const [loading, setLoading] = useState(false);
  const [postOffices, setPostOffices] = useState<PostOfficeRecord[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [selected, setSelected] = useState<PostOfficeRecord | null>(null);
  const handleSearch = async () => { const value = query.trim(); if (!value) return; setLoading(true); setErrorMsg(""); setPostOffices([]); setSelected(null); try { const response = await fetch(`/api/pincode?q=${encodeURIComponent(value)}`); const data = await response.json(); if (response.ok && data.status === "success" && data.postOffices?.length > 0) setPostOffices(data.postOffices); else setErrorMsg(data.message || "No post offices found. Try a different PIN code or name."); } catch { setErrorMsg("Post-office lookup is unavailable right now. Please retry or use the official India Post website."); } finally { setLoading(false); } };
  return <Card className="p-3"><div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /><h3 className="font-bold text-sm">Find Post Office</h3><Badge variant="outline" className="text-[8px] py-0 ml-auto">LOOKUP RESULTS REQUIRE RECHECK</Badge></div><p className="mt-2 text-[11px] text-muted-foreground">Search by PIN code or post-office name. Verify a current official India Post source before travel or any service decision.</p><div className="mt-3 flex gap-1 p-0.5 bg-muted rounded-md"><button onClick={() => { setSearchMode("pin"); setQuery(""); setPostOffices([]); setErrorMsg(""); }} className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${searchMode === "pin" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}>Search by PIN</button><button onClick={() => { setSearchMode("name"); setQuery(""); setPostOffices([]); setErrorMsg(""); }} className={`flex-1 py-1 text-xs font-medium rounded transition-colors ${searchMode === "name" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}>Search by name</button></div><div className="mt-2 flex gap-2"><Input placeholder={searchMode === "pin" ? "Enter 6-digit PIN code" : "Enter post-office name"} value={query} onChange={(event) => setQuery(searchMode === "pin" ? event.target.value.replace(/[^0-9]/g, "").slice(0, 6) : event.target.value.slice(0, 60))} onKeyDown={(event) => event.key === "Enter" && handleSearch()} maxLength={searchMode === "pin" ? 6 : 60} /><Button disabled={!query || loading || (searchMode === "pin" && query.length !== 6)} onClick={handleSearch}>{loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Search className="h-3 w-3" />}<span className="ml-1">Search</span></Button></div>{errorMsg && <div className="mt-3 p-2 text-xs text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 rounded-md">{errorMsg}</div>}{postOffices.length > 0 && <div className="mt-3 space-y-1.5 max-h-64 overflow-y-auto dak-scroll">{postOffices.map((office) => <button key={`${office.name}-${office.pincode}`} onClick={() => setSelected(office)} className={`w-full text-left p-2 rounded-md border transition-all ${selected?.name === office.name && selected?.pincode === office.pincode ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"}`}><div className="flex items-center gap-2"><MapPin className="h-3 w-3 text-primary shrink-0" /><div className="min-w-0 flex-1"><div className="font-semibold text-xs truncate">{office.name} <span className="text-muted-foreground font-normal">· {office.pincode}</span></div><div className="text-[10px] text-muted-foreground truncate">{[office.district, office.state].filter(Boolean).join(", ") || "Details returned by lookup"}</div></div>{office.deliveryStatus === "Delivery" && <Badge variant="outline" className="text-[8px] py-0 border-emerald-500/40 text-emerald-600">Delivery</Badge>}</div></button>)}</div>}{selected && <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3 text-xs"><Detail label="District" value={selected.district} /><Detail label="State" value={selected.state} /><Detail label="Division" value={selected.division} /><Detail label="Branch type" value={selected.branchType} /></div>}</Card>;
}

function Detail({ label, value }: { label: string; value?: string }) { return <div className="p-2 bg-muted/40 rounded"><div className="text-[9px] uppercase text-muted-foreground">{label}</div><div className="font-semibold">{value || "Not returned"}</div></div>; }

function ComplaintPortal() { return <Card className="p-3"><div className="flex items-center gap-2"><HelpCircle className="h-4 w-4 text-primary" /><h3 className="font-bold text-sm">Complaints</h3></div><p className="mt-2 text-[11px] text-muted-foreground">Open the official CPGRAMS portal to register or review a grievance. DAK 360 does not collect grievance details, decide a complaint or submit it on your behalf.</p><Button className="mt-3 w-full" onClick={() => window.open("https://pgportal.gov.in/", "_blank", "noopener,noreferrer")}><ExternalLink className="h-3.5 w-3.5 mr-1" /> Open CPGRAMS portal</Button></Card>; }
