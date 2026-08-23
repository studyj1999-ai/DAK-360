"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calculator, CheckCircle2, FileText, Package, ScrollText, ShieldAlert, Umbrella } from "lucide-react";
import { listTextDocuments, textPreview, type TextDocument } from "@/lib/text-catalog";

type Section = "schemes" | "insurance" | "claims" | "services" | "calculators";

const sections: Array<{ id: Section; label: string; description: string; icon: typeof Package }> = [
  { id: "schemes", label: "Schemes", description: "Explore preserved scheme records and their declared source status.", icon: FileText },
  { id: "insurance", label: "PLI / RPLI", description: "Read official policy-family records from the shared insurance library.", icon: Umbrella },
  { id: "claims", label: "Claims", description: "Find available claim records without inventing procedures.", icon: ScrollText },
  { id: "services", label: "Products & Services", description: "Browse source-aware postal service information.", icon: Package },
  { id: "calculators", label: "Calculators", description: "Use only calculators backed by current verified source logic.", icon: Calculator },
];

function Status({ document }: { document: TextDocument }) {
  return document.verificationStatus === "source_declared" ? <Badge variant="outline" className="gap-1 text-emerald-700"><CheckCircle2 className="h-3 w-3" /> Source declared</Badge> : <Badge variant="outline" className="gap-1 text-amber-700"><ShieldAlert className="h-3 w-3" /> Needs verification</Badge>;
}

function RecordList({ records }: { records: TextDocument[] }) {
  if (!records.length) return <div className="rounded-lg border border-dashed p-5 text-sm text-muted-foreground">No records are available for this section yet.</div>;
  return <div className="overflow-hidden rounded-xl border bg-card">{records.map((record) => <article key={record.id} className="border-b p-4 last:border-b-0"><div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-medium">{record.title}</h3><Status document={record} /></div><p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{textPreview(record, 460)}</p><p className="mt-3 break-all text-xs text-muted-foreground">Source: {record.sourceReference}</p></article>)}</div>;
}

export default function BusinessBrainLibrary() {
  const [active, setActive] = useState<Section>("schemes");
  const [records, setRecords] = useState<Partial<Record<Section, TextDocument[]>>>({});
  const [sectionErrors, setSectionErrors] = useState<Partial<Record<Section, string>>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activeRequest = true;
    void Promise.allSettled([
      listTextDocuments({ module: "productsData", limit: 100 }),
      listTextDocuments({ module: "insurance", limit: 100 }),
      listTextDocuments({ module: "claimIntelligenceData", limit: 100 }),
    ]).then(([productsResult, insuranceResult, claimsResult]) => {
      if (!activeRequest) return;
      const productRecords = productsResult.status === "fulfilled" ? productsResult.value.items.filter((record) => record.contentType === "product" && record.verificationStatus === "source_declared") : [];
      const insuranceRecords = insuranceResult.status === "fulfilled" ? insuranceResult.value.items : [];
      const claimRecords = claimsResult.status === "fulfilled" ? claimsResult.value.items.filter((record) => record.contentType === "claim") : [];
      const message = (result: PromiseSettledResult<unknown>) => result.status === "rejected" ? (result.reason instanceof Error ? result.reason.message : "The backend did not return this section.") : "";

      setRecords({ schemes: productRecords, services: productRecords, insurance: insuranceRecords, claims: claimRecords });
      setSectionErrors({
        ...(productsResult.status === "rejected" ? { schemes: message(productsResult), services: message(productsResult) } : {}),
        ...(insuranceResult.status === "rejected" ? { insurance: message(insuranceResult) } : {}),
        ...(claimsResult.status === "rejected" ? { claims: message(claimsResult) } : {}),
      });
      if (productsResult.status === "rejected" && insuranceResult.status === "rejected" && claimsResult.status === "rejected") {
        setError("Unable to load Business records.");
      } else {
        setError("");
      }
    }).catch((cause) => {
      if (activeRequest) setError(cause instanceof Error ? cause.message : "Unable to load Business records.");
    }).finally(() => {
      if (activeRequest) setLoading(false);
    });
    return () => {
      activeRequest = false;
    };
  }, []);

  const selected = sections.find((section) => section.id === active)!;
  const Icon = selected.icon;

  return <section className="mx-auto max-w-5xl space-y-5">
    <header className="rounded-2xl border bg-card p-5 sm:p-6"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-700"><Package className="h-5 w-5" /></div><div><h1 className="font-bold">Business</h1><p className="text-sm text-muted-foreground">Customer-assistance workbench backed by the shared Go Memory Brain.</p></div></div><p className="mt-4 text-sm leading-6 text-muted-foreground">This view never generates a recommendation, premium, maturity, claim procedure, or rate when a current verified backend rule is unavailable. It shows records and their source status first.</p></header>
    <div className="flex flex-wrap gap-2">{sections.map((section) => <Button key={section.id} size="sm" variant={active === section.id ? "default" : "outline"} onClick={() => setActive(section.id)}>{section.label}</Button>)}</div>
    <section className="rounded-xl border bg-card p-5"><div className="flex items-center gap-2"><Icon className="h-4 w-4 text-primary" /><div><h2 className="font-semibold">{selected.label}</h2><p className="mt-1 text-sm text-muted-foreground">{selected.description}</p></div></div>{loading ? <p className="mt-6 text-sm text-muted-foreground">Loading from the Memory Brain…</p> : error ? <div className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm"><p className="font-semibold">Business records are not available from the backend yet.</p><p className="mt-1 text-muted-foreground">{error}</p></div> : active === "calculators" ? <div className="mt-6 rounded-lg border border-dashed p-4 text-sm text-muted-foreground"><p className="font-medium text-foreground">Verified calculator boundary</p><p className="mt-2">The domestic-letter postage calculation is available through the shared Go calculator. Scheme, premium, maturity, and other financial calculators remain unavailable until their latest official formula and effective date are stored in the Memory Brain.</p></div> : sectionErrors[active] ? <div className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm"><p className="font-semibold">This Business section is temporarily unavailable from the backend.</p><p className="mt-1 text-muted-foreground">{sectionErrors[active]}</p></div> : <div className="mt-6"><RecordList records={records[active] || []} /></div>}</section>
  </section>;
}
