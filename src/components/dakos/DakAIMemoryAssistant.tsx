"use client";

import { Bot } from "lucide-react";
import MemoryBrainSearch from "./MemoryBrainSearch";

export default function DakAIMemoryAssistant() {
  return <div className="space-y-4"><div className="mx-auto flex max-w-5xl items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm"><Bot className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div><p className="font-semibold">DAK AI retrieves before it answers.</p><p className="mt-1 text-muted-foreground">Search the same Memory Brain used by Academy, Office, Business, and Citizen. For schemes or PLI/RPLI eligibility, DAK AI must use a verified backend rule; it will not guess from general model knowledge.</p></div></div><MemoryBrainSearch title="DAK AI" description="Ask a postal, learning, policy, service, or document question. The first response is the relevant stored evidence and its source." placeholder="Ask DAK a question" /></div>;
}
