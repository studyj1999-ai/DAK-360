"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Search,
  Filter,
  ChevronDown,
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
  Sparkles,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  products,
  productHubStats,
  type Product,
  type ProductCategory,
  type ProductTag,
} from "@/data/productsData";
import { CURRENT_SMALL_SAVINGS_SOURCE, getCurrentSchemeRate } from "@/data/currentSchemeRates";

interface Props {
  onNavigateCalculators?: () => void;
  onNavigateAdvisory?: () => void;
}

const categoryFilters: (ProductCategory | "All")[] = [
  "All",
  "Savings Account",
  "RD",
  "TD",
  "MIS",
  "SCSS",
  "NSC",
  "KVP",
  "SSA",
  "PLI",
  "RPLI",
  "IPPB",
  "Postal Services",
];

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

export default function ProductsServicesHub({ onNavigateCalculators, onNavigateAdvisory }: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ProductCategory | "All">("All");
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = filter === "All" || p.category === filter;
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.fullName.toLowerCase().includes(search.toLowerCase()) ||
        p.tagline.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [search, filter]);

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-md">
          <Package className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Products & Services Hub</h1>
            <Badge variant="outline" className="text-[10px] py-0">KNOWLEDGE UNIVERSE</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {productHubStats.totalProducts} products · {productHubStats.savingsSchemes} savings schemes · {productHubStats.insuranceSchemes} insurance · {productHubStats.bankingServices} banking · {productHubStats.postalServices} postal
          </p>
          <p className="text-[10px] text-primary mt-1">Savings rates verified for 1 Jul–30 Sep 2026 from India Post / Ministry of Finance.</p>
        </div>
      </header>

      {/* Quick navigation cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="p-3 dak-card-hover cursor-pointer" onClick={onNavigateCalculators}>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
              <div>
                <div className="font-bold text-xs">Postal Calculators</div>
                <div className="text-[10px] text-muted-foreground">Current scheme rates · maturity estimates · payout checks</div>
              </div>
          </div>
        </Card>
        <Card className="p-3 dak-card-hover cursor-pointer" onClick={onNavigateAdvisory}>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="font-bold text-xs">Postal Advisory Intelligence</div>
              <div className="text-[10px] text-muted-foreground">Customer profiling · Scheme recommendation · Growth simulator</div>
            </div>
          </div>
        </Card>
        <Card className="p-3 bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="font-bold text-xs">{productHubStats.sovereignGuaranteed} Sovereign Guaranteed</div>
              <div className="text-[10px] text-muted-foreground">All savings & insurance backed by Government of India</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Search + Filters */}
      <Card className="p-3">
        <div className="space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products by name, tagline, or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-10 text-sm"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
            {categoryFilters.map((c) => (
              <Button
                key={c}
                variant={filter === c ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(c)}
                className="text-xs h-7"
              >
                {c}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Card
              className="p-4 h-full dak-card-hover cursor-pointer"
              onClick={() => setSelected(p)}
            >
              <div className="flex items-start justify-between mb-2">
                <div
                  className="h-11 w-11 rounded-lg flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${p.color}20` }}
                >
                  {p.icon}
                </div>
                <div className="flex flex-wrap gap-1 justify-end">
                  {p.tags.slice(0, 2).map((t) => (
                    <Badge key={t} variant="outline" className={`text-[9px] py-0 ${tagColors[t]}`}>
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
              <h3 className="font-bold text-sm">{p.name}</h3>
              <p className="text-[10px] text-muted-foreground line-clamp-1">{p.fullName}</p>
              <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">{p.tagline}</p>
              {p.interestRateValue !== null && (
                <div className="mt-2 p-1.5 rounded-md bg-primary/5 border border-primary/20">
                  <div className="text-[9px] uppercase text-muted-foreground">Interest Rate</div>
                  <div className="text-sm font-bold text-primary">{currentRateLabel(p)}</div>
                </div>
              )}
              <div className="flex items-center gap-1.5 mt-2 flex-wrap text-[10px]">
                {p.taxBenefit && (
                  <Badge variant="outline" className="text-[9px] py-0 border-green-400 text-green-700 dark:text-green-300">
                    <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" /> 80C
                  </Badge>
                )}
                <Badge variant="outline" className="text-[9px] py-0">
                  <Shield className="h-2.5 w-2.5 mr-0.5" /> {p.riskLevel === "Sovereign Guaranteed" ? "Sovereign" : p.riskLevel}
                </Badge>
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
          <ProductDetailModal
            product={selected}
            onClose={() => setSelected(null)}
            onNavigateCalculators={onNavigateCalculators}
          />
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
  onNavigateCalculators,
}: {
  product: Product;
  onClose: () => void;
  onNavigateCalculators?: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"overview" | "eligibility" | "documents" | "rates" | "claim" | "faqs" | "references">("overview");

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: BookOpen },
    { id: "eligibility" as const, label: "Eligibility", icon: User },
    { id: "documents" as const, label: "Documents", icon: FileText },
    { id: "rates" as const, label: "Interest & Terms", icon: IndianRupee },
    { id: "claim" as const, label: "Claim Process", icon: Clock },
    { id: "faqs" as const, label: "FAQs", icon: HelpCircle },
    { id: "references" as const, label: "References", icon: Award },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        className="bg-card rounded-xl border border-border max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-border" style={{ background: `linear-gradient(135deg, ${p.color}15, ${p.color}05)` }}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className="h-14 w-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{ backgroundColor: `${p.color}25` }}
              >
                {p.icon}
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="outline" className={`text-[9px] py-0 ${tagColors[t]}`}>
                      {t}
                    </Badge>
                  ))}
                </div>
                <h2 className="text-xl font-bold leading-tight">{p.fullName}</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{p.tagline}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="flex-shrink-0 h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border bg-muted/20 px-3 flex gap-0.5 overflow-x-auto dak-scroll">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`relative flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  activeTab === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto dak-scroll p-5">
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
                  <p className="text-sm leading-relaxed">{p.overview}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
                    <Stat label="Risk Level" value={p.riskLevel} icon={Shield} />
                    <Stat label="Tax Benefit" value={p.taxBenefit ? "80C eligible" : "No"} icon={Award} />
                    <Stat label="Compounding" value={p.compounding} icon={Clock} />
                    <Stat label="Last Updated" value={p.lastUpdated} icon={BookOpen} />
                  </div>
                  {onNavigateCalculators && p.interestRateValue !== null && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-3"
                      onClick={() => {
                        onClose();
                        onNavigateCalculators();
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5 mr-1" /> Open Calculator for this scheme
                    </Button>
                  )}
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
                  <h4 className="text-xs uppercase font-bold text-muted-foreground mb-2">How to claim (maturity / closure / death)</h4>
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
  );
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
