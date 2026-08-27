"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
	Package,
	Search,
	Filter,
		ChevronDown,
		ChevronLeft,
		ChevronRight,
	CheckCircle2,
	X,
	FileText,
	HelpCircle,
	BookOpen,
	Award,
	Shield,
	IndianRupee,
	Clock,
	User,
	ExternalLink,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	products,
	type Product,
  type ProductCategory,
  type ProductTag,
} from "@/data/productsData";
import { CURRENT_SMALL_SAVINGS_SOURCE, getCurrentSchemeRate } from "@/data/currentSchemeRates";
import PostalInsuranceIntelligence from "./PostalInsuranceIntelligence";

export type ProductHubScope = "savings" | "insurance" | "articles";

interface Props {
	scope?: ProductHubScope;
}

export const productGroupCategories: Record<ProductHubScope, ProductCategory[]> = {
	savings: ["Savings Account", "RD", "TD", "MIS", "SCSS", "NSC", "KVP", "SSA", "PPF"],
	insurance: ["PLI", "RPLI"],
	articles: ["IPPB", "Postal Services"],
};

const productGroupCopy: Record<ProductHubScope, { title: string; description: string; header: string }> = {
	savings: {
		title: "Savings Schemes",
		description: "Open one scheme to view current terms, eligibility, documents and claim guidance.",
		header: "Find the right savings scheme",
	},
	insurance: {
		title: "Postal Insurance",
		description: "PLI and RPLI policies, official quote boundary, documents and policy claim guidance.",
		header: "Choose a postal insurance policy",
	},
	articles: {
		title: "Postal Articles & Booking",
		description: "Mail, parcel, business and banking services with article-specific booking details.",
		header: "Find an article or booking service",
	},
};

const tagColors: Record<ProductTag, string> = {
  Savings: "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300",
  Investment: "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
  Insurance: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300",
  Banking: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300",
  Mail: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  Parcel: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
  Logistics: "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300",
  "Tax Benefit": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  "Long Term": "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300",
};

function currentRateLabel(product: Product) {
  return getCurrentSchemeRate(product.code)?.label ?? product.interestRate;
}

export default function ProductsServicesHub({ scope = "savings" }: Props) {
	// PLI/RPLI now have their own case-based Intelligence journey. Keeping this
	// redirect protects old entry points from exposing legacy static policy claims.
	if (scope === "insurance") return <PostalInsuranceIntelligence />;

	const [search, setSearch] = useState("");
	const [filter, setFilter] = useState<ProductCategory | "All">("All");
	const [selected, setSelected] = useState<Product | null>(null);
	const group = productGroupCopy[scope];
	const categoryFilters: (ProductCategory | "All")[] = ["All", ...productGroupCategories[scope]];

  const filtered = useMemo(() => {
		return products.filter((p) => {
			const belongsToGroup = productGroupCategories[scope].includes(p.category);
			const matchesCat = filter === "All" || p.category === filter;
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.fullName.toLowerCase().includes(search.toLowerCase()) ||
        p.tagline.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
			return belongsToGroup && matchesCat && matchesSearch;
		});
	}, [search, filter, scope]);

  return (
	    <div className="min-w-0 max-w-full space-y-4 overflow-x-hidden">
		<header className="rounded-xl border border-primary/15 bg-primary/[0.035] px-3 py-2.5">
			<div className="flex items-center gap-2.5">
					<div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Package className="h-4 w-4" /></div>
					<div className="min-w-0">
						<div className="flex flex-wrap items-center gap-1.5"><p className="text-xs font-black">{group.header}</p><Badge variant="outline" className="h-5 px-1.5 text-[8px]">SOURCE-AWARE</Badge></div>
						<p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{group.description}</p>
					</div>
				</div>
			</header>

      {/* Search + Filters */}
		<Card className="p-2.5 sm:p-3">
        <div className="space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
				<Input
						placeholder={`Search ${group.title.toLowerCase()}…`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-10 text-sm"
            />
          </div>
				<div className="flex items-center gap-1.5 overflow-x-auto pb-1 dak-scroll">
					<Filter className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
					{categoryFilters.map((c) => (
              <Button
                key={c}
                variant={filter === c ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(c)}
						className="h-7 shrink-0 text-xs"
              >
                {c}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Product Grid */}
	      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 lg:grid-cols-4">
        {filtered.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
	            <Card
	              className="h-[142px] overflow-hidden p-2 dak-card-hover cursor-pointer sm:h-[150px] sm:p-2.5"
	              onClick={() => setSelected(p)}
	            >
					<div className="flex h-full min-w-0 flex-col">
						<div className="flex items-start justify-between gap-1.5">
	                <div
	                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-lg"
                  style={{ backgroundColor: `${p.color}20` }}
                >
                  {p.icon}
                </div>
                <div className="flex flex-wrap gap-1 justify-end">
	                  {p.tags.slice(0, 1).map((t) => (
                    <Badge key={t} variant="outline" className={`text-[9px] py-0 ${tagColors[t]}`}>
                      {t}
                    </Badge>
                  ))}
                </div>
						</div>
						<div className="mt-1.5 min-w-0">
							<h3 className="line-clamp-2 font-bold text-xs leading-tight">{p.name}</h3>
							<p className="mt-0.5 line-clamp-1 text-[9px] leading-3 text-muted-foreground">{p.fullName}</p>
						</div>
	              {p.interestRateValue !== null && (
	                <div className="mt-auto rounded-md border border-primary/20 bg-primary/5 p-1">
	                  <div className="text-[8px] uppercase text-muted-foreground">Interest Rate</div>
	                  <div className="text-xs font-bold text-primary">{currentRateLabel(p)}</div>
	                </div>
	              )}
						<div className="mt-1 flex min-w-0 items-center gap-1 text-[9px]">
                {p.taxBenefit && (
                  <Badge variant="outline" className="text-[9px] py-0 border-green-400 text-green-700 dark:text-green-300">
                    <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" /> 80C
                  </Badge>
                )}
                <Badge variant="outline" className="text-[9px] py-0">
                  <Shield className="h-2.5 w-2.5 mr-0.5" /> {p.riskLevel === "Sovereign Guaranteed" ? "Sovereign" : p.riskLevel}
                </Badge>
								<span className="truncate text-muted-foreground">{p.tenure}</span>
							</div>
					</div>
	            </Card>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="p-12 text-center">
          <Search className="h-10 w-10 mx-auto text-muted-foreground mb-3 opacity-50" />
          <p className="text-sm text-muted-foreground">No products match your search.</p>
        </Card>
      )}

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selected && (
						<ProductDetailModal product={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// PRODUCT DETAIL MODAL
// ============================================================================

function ProductDetailModal({
	product: p,
	onClose,
}: {
	product: Product;
	onClose: () => void;
	}) {
  const [activeTab, setActiveTab] = useState<"overview" | "eligibility" | "documents" | "rates" | "claim" | "faqs" | "references">("overview");
	const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
	const [tabTouchStart, setTabTouchStart] = useState<{ x: number; y: number } | null>(null);
	const [tabPage, setTabPage] = useState(0);

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: BookOpen },
    { id: "eligibility" as const, label: "Eligibility", icon: User },
    { id: "documents" as const, label: "Documents", icon: FileText },
    { id: "rates" as const, label: "Interest & Terms", icon: IndianRupee },
		{ id: "claim" as const, label: "Claim Guidance", icon: Clock },
    { id: "faqs" as const, label: "FAQs", icon: HelpCircle },
		{ id: "references" as const, label: "References", icon: Award },
	];
	const tabsPerMobilePage = 3;
	const tabPageCount = Math.ceil(tabs.length / tabsPerMobilePage);
	const visibleTabs = tabs.slice(tabPage * tabsPerMobilePage, (tabPage + 1) * tabsPerMobilePage);
	const activeTabIndex = tabs.findIndex((tab) => tab.id === activeTab);
	const selectTab = (tabId: typeof activeTab) => {
		setActiveTab(tabId);
		setTabPage(Math.floor(tabs.findIndex((tab) => tab.id === tabId) / tabsPerMobilePage));
	};
	const moveActiveTab = (nextIndex: number) => {
		if (nextIndex < 0 || nextIndex >= tabs.length) return;
		selectTab(tabs[nextIndex].id);
	};
	const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
		if (!touchStart) return;
		const touch = event.changedTouches[0];
		const deltaX = touch.clientX - touchStart.x;
		const deltaY = touch.clientY - touchStart.y;
		setTouchStart(null);
		if (Math.abs(deltaX) < 56 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
		moveActiveTab(deltaX < 0 ? activeTabIndex + 1 : activeTabIndex - 1);
	};
	const handleTabTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
		if (!tabTouchStart) return;
		const touch = event.changedTouches[0];
		const deltaX = touch.clientX - tabTouchStart.x;
		const deltaY = touch.clientY - tabTouchStart.y;
		setTabTouchStart(null);
		if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
		setTabPage((current) => Math.max(0, Math.min(tabPageCount - 1, current + (deltaX < 0 ? 1 : -1))));
	};

	useEffect(() => {
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => { document.body.style.overflow = previousOverflow; };
	}, []);
	if (typeof document === "undefined") return null;

	return createPortal((
		<>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
	      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm overscroll-contain sm:p-3"
	      onClick={onClose}
			role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
	        className="flex h-[calc(100dvh-1rem)] w-full max-w-4xl min-w-0 max-h-[46rem] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl sm:h-[calc(100dvh-1.5rem)]"
	        onClick={(e) => e.stopPropagation()}
			role="dialog"
			aria-modal="true"
			aria-label={`${p.fullName} details`}
      >
        {/* Header */}
	        <div className="relative shrink-0 border-b border-border p-3 pr-11 sm:p-4 sm:pr-12" style={{ background: `linear-gradient(135deg, ${p.color}15, ${p.color}05)` }}>
	          <div className="flex items-start justify-between gap-3">
	            <div className="flex min-w-0 items-start gap-3">
	              <div
	                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-2xl sm:h-12 sm:w-12"
                style={{ backgroundColor: `${p.color}25` }}
              >
                {p.icon}
              </div>
	              <div className="min-w-0">
                <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="outline" className={`text-[9px] py-0 ${tagColors[t]}`}>
                      {t}
                    </Badge>
                  ))}
                </div>
	                <h2 className="break-words text-base font-bold leading-tight [overflow-wrap:anywhere] sm:text-xl">{p.fullName}</h2>
	                <p className="mt-0.5 break-words text-xs text-muted-foreground [overflow-wrap:anywhere]">{p.tagline}</p>
	              </div>
	            </div>
			  </div>
		</div>

        {/* Tabs */}
	        <div className="shrink-0 border-b border-border bg-muted/20 px-2 py-1.5">
					<div
						className="grid grid-cols-3 gap-1"
						onTouchStart={(event) => { const touch = event.touches[0]; setTabTouchStart({ x: touch.clientX, y: touch.clientY }); }}
						onTouchEnd={handleTabTouchEnd}
					>
	          {visibleTabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
	                onClick={() => selectTab(t.id)}
	                className={`relative flex min-w-0 items-center justify-center gap-1 rounded-md px-1.5 py-2 text-[10px] font-medium transition-colors sm:text-xs ${
	                  activeTab === t.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
	                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
                {activeTab === t.id && (
                  <motion.div layoutId="prod-tab" className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
					</div>
					{tabPageCount > 1 && <div className="mt-1 flex items-center justify-center gap-2 text-[9px] text-muted-foreground"><button type="button" aria-label="Previous detail tab group" disabled={tabPage === 0} onClick={() => setTabPage((current) => Math.max(0, current - 1))} className="rounded p-0.5 disabled:opacity-30"><ChevronLeft className="h-3.5 w-3.5" /></button><span>{tabPage + 1} / {tabPageCount} · Swipe for more options</span><button type="button" aria-label="Next detail tab group" disabled={tabPage === tabPageCount - 1} onClick={() => setTabPage((current) => Math.min(tabPageCount - 1, current + 1))} className="rounded p-0.5 disabled:opacity-30"><ChevronRight className="h-3.5 w-3.5" /></button></div>}
        </div>

        {/* Body */}
	        <div
			className="dak-scroll min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain p-3 sm:p-5"
			onTouchStart={(event) => {
				const touch = event.touches[0];
				setTouchStart({ x: touch.clientX, y: touch.clientY });
			}}
			onTouchEnd={handleTouchEnd}
		>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === "overview" && (
                <div className="space-y-3">
                  {(p.code === "PLI" || p.code === "RPLI") && (
                    <div className="p-3 rounded-md bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-100">
                      <strong>Official quote required.</strong> Premium, maturity and bonus benefits depend on the selected policy, entry age, sum assured, term and underwriting. Use the official PLI/RPLI quote path before relying on any benefit amount.
                    </div>
                  )}
	                  <p className="break-words text-sm leading-relaxed [overflow-wrap:anywhere]">{p.overview}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
                    <Stat label="Risk Level" value={p.riskLevel} icon={Shield} />
                    <Stat label="Tax Benefit" value={p.taxBenefit ? "80C eligible" : "No"} icon={Award} />
                    <Stat label="Compounding" value={p.compounding} icon={Clock} />
                    <Stat label="Last Updated" value={p.lastUpdated} icon={BookOpen} />
                  </div>
                </div>
              )}

              {activeTab === "eligibility" && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-bold text-muted-foreground mb-2">Who can open this account?</h4>
                  {p.eligibility.map((e, i) => (
                    <div key={i} className="flex items-start gap-2 p-2 rounded-md border border-border bg-card">
                      <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-xs">{e}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "documents" && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-bold text-muted-foreground mb-2">Required Documents</h4>
                  {p.documents.map((d, i) => (
                    <div key={i} className="flex items-start gap-2 p-2 rounded-md border border-border bg-card">
                      <FileText className={`h-4 w-4 flex-shrink-0 mt-0.5 ${d.required ? "text-primary" : "text-muted-foreground"}`} />
                      <div className="flex-1">
                        <div className="text-xs font-medium">{d.name}</div>
                        {d.notes && <div className="text-[10px] text-muted-foreground mt-0.5">{d.notes}</div>}
                      </div>
                      <Badge variant={d.required ? "default" : "outline"} className="text-[9px] py-0">
                        {d.required ? "Required" : "Optional"}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "rates" && (
                <div className="space-y-3">
                  {(p.code === "PLI" || p.code === "RPLI") && (
                    <div className="p-3 rounded-md bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-100">
                      Premium and policy benefits are policy-specific. This product profile is not an official premium table or maturity quote.
                    </div>
                  )}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    <Stat label="Interest Rate" value={currentRateLabel(p)} icon={IndianRupee} highlight />
                    <Stat label="Compounding" value={p.compounding} icon={Clock} />
                    <Stat label="Min Investment" value={p.minInvestment} icon={IndianRupee} />
                    <Stat label="Max Investment" value={p.maxInvestment} icon={IndianRupee} />
                    <Stat label="Tenure" value={p.tenure} icon={Clock} />
                    <Stat label="Tax Benefit" value={p.taxBenefit ? "80C (up to ₹1.5L/yr)" : "Not eligible"} icon={Award} />
                  </div>
                  <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                    <div className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300 mb-1">Note</div>
                    <p className="text-xs text-muted-foreground">
                      {getCurrentSchemeRate(p.code)
                        ? <>The rate shown is verified for 1 July–30 September 2026. <a href={CURRENT_SMALL_SAVINGS_SOURCE.notificationUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">View the Ministry of Finance notification</a> before opening an account.</>
                        : <>Insurance, IPPB and postal-service terms are not calculated from this rate feed. Use the product&apos;s official reference or quote flow to confirm current terms before acting.</>}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "claim" && (
                <div className="space-y-2">
						<h4 className="text-xs uppercase font-bold text-muted-foreground mb-2">Guidance for maturity, closure or death claims</h4>
						<p className="rounded-md border border-amber-200 bg-amber-50 p-2 text-[11px] leading-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-100">This is a preparation checklist, not claim submission or a live eligibility decision. Confirm the current process, documents and policy conditions with the relevant official source or post office.</p>
                  <ol className="space-y-2">
                    {p.claimProcess.map((step, i) => (
                      <li key={i} className="flex items-start gap-2 p-2 rounded-md border border-border bg-card">
                        <div className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                          {i + 1}
                        </div>
                        <span className="text-xs">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {activeTab === "faqs" && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-bold text-muted-foreground mb-2">Frequently Asked Questions</h4>
                  {p.faqs.map((faq, i) => (
                    <FAQItem key={i} faq={faq} />
                  ))}
                </div>
              )}

              {activeTab === "references" && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-bold text-muted-foreground mb-2">Official References</h4>
                  {p.references.map((r, i) => (
                    <div key={i} className="flex items-start gap-2 p-2 rounded-md border border-border bg-card">
                      <Award className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-xs font-medium">{r.title}</div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">
                          {r.source}
                          {r.date && ` · ${r.date}`}
                        </div>
                      </div>
                      {r.url && (
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
		</motion.div>
		<Button aria-label="Close scheme details" title="Close scheme details" variant="ghost" size="icon" onClick={onClose} className="fixed right-3 top-3 z-[10000] h-10 w-10 rounded-full border-2 border-primary/45 bg-card text-foreground shadow-xl hover:bg-primary hover:text-primary-foreground">
			<X className="h-5 w-5" strokeWidth={2.75} />
		</Button>
		</>
	), document.body);
}

function Stat({ label, value, icon: Icon, highlight }: { label: string; value: string; icon: any; highlight?: boolean }) {
  return (
    <div className={`p-2.5 rounded-md border ${highlight ? "border-primary/30 bg-primary/5" : "border-border bg-muted/30"}`}>
      <div className="flex items-center gap-1 mb-0.5">
        <Icon className={`h-3 w-3 ${highlight ? "text-primary" : "text-muted-foreground"}`} />
        <span className="text-[9px] uppercase text-muted-foreground">{label}</span>
      </div>
      <div className={`text-xs font-bold ${highlight ? "text-primary" : ""}`}>{value}</div>
    </div>
  );
}

function FAQItem({ faq }: { faq: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-md border border-border bg-card overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between p-2.5 text-left hover:bg-muted/30"
      >
        <span className="text-xs font-medium pr-2">{faq.q}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-2.5 pt-0 text-xs text-muted-foreground leading-relaxed border-t border-border">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
