"use client";

import { useState } from "react";
import { ArrowRight, MessageSquareText, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Need = "mail" | "savings" | "insurance" | "remittance" | "claim";

const needs: Array<{ id: Need; title: string; detail: string; next: string }> = [
	{ id: "mail", title: "Mail or parcel", detail: "Article type, destination and service conditions", next: "Open the Mails source section in Products & Services." },
	{ id: "savings", title: "Savings or investment", detail: "Current scheme terms and account-opening conditions", next: "Open Banking & Remittances in Products & Services and verify the linked first-party page." },
	{ id: "insurance", title: "Insurance", detail: "PLI, RPLI or a service-policy query", next: "Open Insurance in Products & Services and confirm current eligibility and plan terms from the source." },
	{ id: "remittance", title: "Money remittance", detail: "Domestic or other remittance service", next: "Open Banking & Remittances in Products & Services for the current service source." },
	{ id: "claim", title: "Claim or settlement", detail: "Documents and official next steps", next: "Open the Claim Procedure Guide; it gives a source-check checklist, not a claim decision." },
];

export default function BusinessCustomerAdvisor() {
	const [need, setNeed] = useState<Need | null>(null);
	const selection = needs.find((item) => item.id === need);

	return (
		<div className="space-y-3">
			<Card className="p-3">
				<div className="flex items-start gap-2">
					<MessageSquareText className="h-4 w-4 text-primary mt-0.5" />
					<div>
						<h2 className="text-sm font-bold">Customer Advisor</h2>
						<p className="text-[11px] text-muted-foreground">Use this intake to route a question to the correct verified source. It does not recommend a financial product, calculate a return or decide eligibility.</p>
					</div>
				</div>
			</Card>
			<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
				{needs.map((item) => (
					<button key={item.id} onClick={() => setNeed(item.id)} className={`text-left rounded-lg border p-3 transition-colors ${need === item.id ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/40"}`}>
						<div className="text-xs font-semibold">{item.title}</div>
						<p className="text-[10px] text-muted-foreground leading-relaxed mt-1">{item.detail}</p>
					</button>
				))}
			</div>
			{selection && <Card className="p-3 border-primary/30 bg-primary/5"><div className="flex items-start gap-2"><ShieldCheck className="h-4 w-4 text-primary mt-0.5 shrink-0" /><div><Badge variant="outline" className="text-[9px] py-0">NEXT VERIFIED STEP</Badge><p className="text-xs leading-relaxed mt-1">{selection.next}</p></div></div></Card>}
			<div className="text-[10px] text-muted-foreground flex items-center gap-1"><ArrowRight className="h-3 w-3" />Do not enter personal identity, policy, account or payment information in this advisor.</div>
		</div>
	);
}
