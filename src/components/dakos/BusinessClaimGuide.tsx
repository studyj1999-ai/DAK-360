import { ExternalLink, FileText, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";

const officialSources = [
	{ label: "India Post Saving Schemes", href: "https://www.indiapost.gov.in/banking-services/savings" },
	{ label: "India Post PLI", href: "https://www.indiapost.gov.in/insurance-services/pli" },
	{ label: "CPGRAMS public grievance portal", href: "https://pgportal.gov.in/" },
];

export default function BusinessClaimGuide() {
	return (
		<div className="space-y-3">
			<Card className="p-3"><div className="flex items-start gap-2"><ShieldCheck className="h-4 w-4 text-primary mt-0.5" /><div><h2 className="text-sm font-bold">Claim Procedure Guide</h2><p className="text-[11px] text-muted-foreground mt-0.5">A source-check checklist for a claim or settlement query. It is not a claim-status tracker, not a claim decision, and not a payment-time estimate.</p></div></div></Card>
			<div className="grid gap-2 md:grid-cols-3">
				{["Identify the product and claim type", "Open the current official process and form source", "Submit through the prescribed official channel"].map((step, index) => <Card key={step} className="p-3"><div className="text-[9px] font-bold text-primary">STEP {index + 1}</div><p className="text-xs font-medium mt-1">{step}</p></Card>)}
			</div>
			<Card className="p-3"><div className="flex items-center gap-1.5 text-[10px] uppercase font-semibold text-muted-foreground"><FileText className="h-3.5 w-3.5" />Official starting points</div><div className="mt-2 flex flex-wrap gap-2">{officialSources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1.5 text-[10px] font-medium hover:border-primary/40">{source.label}<ExternalLink className="h-2.5 w-2.5" /></a>)}</div></Card>
		</div>
	);
}
