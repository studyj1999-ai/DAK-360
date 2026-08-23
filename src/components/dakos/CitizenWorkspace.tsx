"use client";

import { useState } from "react";
import { Calculator, ExternalLink, Globe, MapPin, PackageCheck, Search, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props { onNavigate?: (section: "business" | "assistant") => void; }

type PostOffice = { name?: string; pincode?: string; district?: string; state?: string; branchType?: string; deliveryStatus?: string };
type CalculatorResult = { status: string; total?: number; weightSlab?: string; notice?: string; error?: string; officialCalculatorUrl?: string; officialTariffSourceUrl?: string };

export default function CitizenWorkspace({ onNavigate }: Props) {
  const [pinQuery, setPinQuery] = useState("");
  const [postOffices, setPostOffices] = useState<PostOffice[]>([]);
  const [pinError, setPinError] = useState("");
  const [pinLoading, setPinLoading] = useState(false);
  const [weight, setWeight] = useState("");
  const [postage, setPostage] = useState<CalculatorResult | null>(null);
  const [postageLoading, setPostageLoading] = useState(false);

  async function findPostOffice() {
    const query = pinQuery.trim();
    if (!query) return;
    setPinLoading(true); setPinError(""); setPostOffices([]);
    try {
      const response = await fetch(`/api/v1/external/pincode?q=${encodeURIComponent(query)}`);
      const payload = await response.json() as { status?: string; postOffices?: PostOffice[]; message?: string };
      if (payload.status !== "success") throw new Error(payload.message || "No post office matched this search.");
      setPostOffices(payload.postOffices || []);
    } catch (cause) { setPinError(cause instanceof Error ? cause.message : "Post-office search is unavailable."); }
    finally { setPinLoading(false); }
  }

  async function calculatePostage() {
    if (!weight || Number(weight) <= 0) return;
    setPostageLoading(true); setPostage(null);
    try {
      const response = await fetch(`/api/v1/calculators/postage?type=letter&weight=${encodeURIComponent(weight)}`);
      setPostage(await response.json() as CalculatorResult);
    } catch { setPostage({ status: "error", error: "The postage calculator is unavailable. Please use the official India Post calculator." }); }
    finally { setPostageLoading(false); }
  }

  return <section className="mx-auto max-w-5xl space-y-5">
    <header className="rounded-2xl border bg-card p-5 sm:p-6"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-fuchsia-500/10 text-fuchsia-700"><Globe className="h-5 w-5" /></div><div><h1 className="font-bold">Citizen</h1><p className="text-sm text-muted-foreground">Simple self-service, backed by official links and the shared Go Memory Brain.</p></div></div></header>
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-xl border bg-card p-5"><div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /><h2 className="font-semibold">Find Post Office</h2></div><p className="mt-2 text-sm text-muted-foreground">Search by six-digit PIN code or post-office name.</p><div className="mt-4 flex gap-2"><Input value={pinQuery} onChange={(event) => setPinQuery(event.target.value.slice(0, 60))} onKeyDown={(event) => event.key === "Enter" && void findPostOffice()} placeholder="PIN code or post-office name" /><Button onClick={() => void findPostOffice()} disabled={pinLoading || !pinQuery.trim()}>{pinLoading ? "Searching…" : <Search className="h-4 w-4" />}</Button></div>{pinError && <p className="mt-3 text-sm text-destructive">{pinError}</p>}{postOffices.length > 0 && <div className="mt-4 space-y-2">{postOffices.slice(0, 8).map((office, index) => <div key={`${office.name}-${index}`} className="rounded-lg border p-3 text-sm"><div className="flex items-center justify-between gap-2"><span className="font-medium">{office.name}</span>{office.deliveryStatus && <Badge variant="outline">{office.deliveryStatus}</Badge>}</div><p className="mt-1 text-xs text-muted-foreground">{[office.pincode, office.branchType, office.district, office.state].filter(Boolean).join(" · ")}</p></div>)}</div>}</section>
      <section className="rounded-xl border bg-card p-5"><div className="flex items-center gap-2"><Calculator className="h-4 w-4 text-primary" /><h2 className="font-semibold">Domestic Letter Postage</h2></div><p className="mt-2 text-sm text-muted-foreground">The only calculator currently surfaced by DAK OS uses the verified domestic-letter source. Other services are sent to the official calculator.</p><div className="mt-4 flex gap-2"><Input type="number" min="1" inputMode="numeric" value={weight} onChange={(event) => setWeight(event.target.value.replace(/[^0-9]/g, ""))} onKeyDown={(event) => event.key === "Enter" && void calculatePostage()} placeholder="Weight in grams" /><Button onClick={() => void calculatePostage()} disabled={postageLoading || !weight}>{postageLoading ? "Calculating…" : "Calculate"}</Button></div>{postage && <div className="mt-4 rounded-lg border bg-muted/20 p-4 text-sm">{postage.status === "success" ? <><p className="font-semibold">Estimated postage: ₹{postage.total}</p><p className="mt-1 text-muted-foreground">{postage.weightSlab}</p><p className="mt-2 text-xs text-muted-foreground">{postage.notice}</p></> : <><p className="font-semibold">A verified estimate is unavailable.</p><p className="mt-1 text-muted-foreground">{postage.error}</p></>}<a className="mt-3 inline-flex items-center gap-1 text-xs text-primary underline" href={postage.officialCalculatorUrl || "https://www.indiapost.gov.in/calculate-postage"} target="_blank" rel="noreferrer">Open official calculator <ExternalLink className="h-3 w-3" /></a></div>}</section>
      <section className="rounded-xl border bg-card p-5"><div className="flex items-center gap-2"><PackageCheck className="h-4 w-4 text-primary" /><h2 className="font-semibold">Track Article</h2></div><p className="mt-2 text-sm text-muted-foreground">Tracking results are never simulated inside DAK OS. Use the official India Post tracker for the current article status.</p><a className="mt-4 inline-flex" href="https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx" target="_blank" rel="noreferrer"><Button variant="outline">Open official tracking <ExternalLink className="ml-2 h-4 w-4" /></Button></a></section>
      <section className="rounded-xl border bg-card p-5"><div className="flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-primary" /><h2 className="font-semibold">Savings, PLI/RPLI & Help</h2></div><p className="mt-2 text-sm text-muted-foreground">Scheme, insurance, service, and claim information is stored once in the Memory Brain. Open it in a supported source-aware view rather than relying on copied FAQs.</p><div className="mt-4 flex flex-wrap gap-2"><Button variant="outline" onClick={() => onNavigate?.("business")}>Explore schemes & policies</Button><Button variant="outline" onClick={() => onNavigate?.("assistant")}>Ask DAK AI</Button></div></section>
    </div>
  </section>;
}
