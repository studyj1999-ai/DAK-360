"use client";

import { useEffect, useState } from "react";
import { Bot, Briefcase, Globe, GraduationCap, LayoutDashboard, Settings, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getTextCatalogStatus, type TextCatalogStatus } from "@/lib/text-catalog";

type SectionId = "academy" | "office" | "business" | "citizen" | "assistant" | "settings";

const destinations: Array<{ id: SectionId; label: string; description: string; icon: typeof GraduationCap }> = [
  { id: "academy", label: "Academy", description: "Study source-aware Common Paper I topics and PYQs.", icon: GraduationCap },
  { id: "office", label: "Office", description: "Search rules, SOPs, forms, and operational documents.", icon: Briefcase },
  { id: "business", label: "Business", description: "Serve customers with source-status schemes and policies.", icon: Users },
  { id: "citizen", label: "Citizen", description: "Use post-office search, official tracking, and verified postage.", icon: Globe },
  { id: "assistant", label: "DAK AI", description: "Retrieve Memory Brain evidence before an answer.", icon: Bot },
  { id: "settings", label: "Settings", description: "Open the preserved Settings and administration area.", icon: Settings },
];

export default function DashboardHome({ onNavigate }: { onNavigate: (section: SectionId) => void }) {
  const [status, setStatus] = useState<TextCatalogStatus | null>(null);
  useEffect(() => { void getTextCatalogStatus().then(setStatus).catch(() => setStatus(null)); }, []);
  return <section className="mx-auto max-w-4xl space-y-5"><header className="rounded-2xl border bg-card p-5 sm:p-7"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><LayoutDashboard className="h-5 w-5" /></div><div><h1 className="font-bold">Dashboard</h1><p className="text-sm text-muted-foreground">One postal knowledge system, exposed through six clear workspaces.</p></div></div>{status ? <div className="mt-5 flex flex-wrap gap-2"><Badge variant="outline">{status.catalogRecords} Memory Brain records</Badge><Badge variant="outline">{status.sourceFiles} migrated sources</Badge><Badge variant="outline">{status.persistedRecords} persisted backend records</Badge></div> : <p className="mt-4 text-sm text-muted-foreground">Memory Brain status will appear when the backend is available.</p>}</header><div className="grid gap-3 sm:grid-cols-2">{destinations.map((destination) => { const Icon = destination.icon; return <Button key={destination.id} variant="outline" onClick={() => onNavigate(destination.id)} className="h-auto justify-start gap-3 p-4 text-left whitespace-normal"><Icon className="h-5 w-5 shrink-0 text-primary" /><span><span className="block font-semibold">{destination.label}</span><span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">{destination.description}</span></span></Button>; })}</div></section>;
}
