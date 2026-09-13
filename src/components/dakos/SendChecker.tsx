"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  PackageSearch, CheckCircle2, AlertTriangle, Ban, Search, Send,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/* Send Checker — "Can I post this?" in one tap. Our own plain-English
 * summary of what the India Post rules prohibit, restrict or welcome,
 * each with the right service and packing note. Written for citizens
 * and counter practice alike — the same facts the exam asks. */

type Verdict = "allowed" | "restricted" | "prohibited";

interface Sendable {
  item: string;
  keywords: string[];
  verdict: Verdict;
  rule: string;
  route: string;
}

const ITEMS: Sendable[] = [
  {
    item: "Documents & letters", keywords: ["document", "letter", "paper", "certificate", "marksheet"],
    verdict: "allowed",
    rule: "Everyday inland and international mail. Nothing special to declare.",
    route: "Letter (up to 2 kg) or Speed Post for urgency and tracking.",
  },
  {
    item: "Books & printed matter", keywords: ["book", "printed", "magazine", "notes"],
    verdict: "allowed",
    rule: "Welcome at concessional rates — the packet stays open for inspection at booking.",
    route: "Book Post (up to 5 kg). Study material under 500 g goes Gyan Post.",
  },
  {
    item: "Clothes & household goods", keywords: ["clothes", "cloth", "household", "shirt", "saree", "gift"],
    verdict: "allowed",
    rule: "Standard merchandise and personal effects — pack firmly, no special declaration.",
    route: "Parcel (up to 35 kg) or Speed Post parcel for faster movement.",
  },
  {
    item: "Cash / currency notes", keywords: ["cash", "money", "currency", "rupee", "notes"],
    verdict: "prohibited",
    rule: "Posting money inside a letter or parcel is not allowed — the route for money is a Money Order, and the trail must be financial, not postal.",
    route: "eMO (up to ₹5,000 per order), iMO (₹1,000–₹50,000 instant) or bank transfer.",
  },
  {
    item: "Gold & jewellery", keywords: ["gold", "jewellery", "jewelry", "silver", "ornament"],
    verdict: "restricted",
    rule: "Valuables travel only when insured and declared — never inside an ordinary letter or uninsured packet.",
    route: "Insured parcel with declared value at the counter; keep the receipt safe.",
  },
  {
    item: "Liquids (non-flammable)", keywords: ["liquid", "oil", "syrup", "juice", "drink"],
    verdict: "restricted",
    rule: "Accepted only when sealed against leaks and clearly marked. A leaking packet damages every other mail piece travelling with it.",
    route: "Parcel only, in leak-proof sealed containers, marked as containing liquid.",
  },
  {
    item: "Medicines", keywords: ["medicine", "tablet", "drug", "capsule", " syrup"],
    verdict: "restricted",
    rule: "Ordinary medicines can be posted with proper packing; international shipments need prescriptions and documentation. Narcotic or psychotropic medicines are prohibited outright.",
    route: "Parcel or Speed Post; attach prescription and declaration for international.",
  },
  {
    item: "Perishable food", keywords: ["food", "sweet", "snack", "pickle", "perishable", "cake"],
    verdict: "restricted",
    rule: "Accepted at the sender's risk with packing that survives the journey — and only where delivery is quick.",
    route: "Speed Post (short transit) in sealed, sturdy packing; avoid remote addresses.",
  },
  {
    item: "Explosives & fireworks", keywords: ["explosive", "firework", "cracker", "match", "ammunition"],
    verdict: "prohibited",
    rule: "Nothing explosive or highly flammable may travel in the mail — the mail bag is a shared, sealed space.",
    route: "No postal route. Licensed freight channels only.",
  },
  {
    item: "Flammable & corrosive chemicals", keywords: ["acid", "chemical", "petrol", "flammable", "corrosive", "paint"],
    verdict: "prohibited",
    rule: "Acids, fuels, solvents and corrosives are barred — a spill or fume endangers staff and other mail.",
    route: "No postal route.",
  },
  {
    item: "Narcotic drugs", keywords: ["narcotic", "opium", "ganja", "charas", "psychotropic"],
    verdict: "prohibited",
    rule: "Prohibited absolutely — narcotics and psychotropic substances have no place in any postal product.",
    route: "No postal route.",
  },
  {
    item: "Live animals", keywords: ["animal", "dog", "cat", "bird", "hen", "live"],
    verdict: "prohibited",
    rule: "Live creatures cannot be posted. Narrow exceptions exist for beneficial insects and similar creatures under strict packing rules.",
    route: "Only specific creatures (e.g. bees, leeches, silkworm eggs) under sanctioned conditions.",
  },
  {
    item: "Mobile phones & electronics", keywords: ["phone", "mobile", "laptop", "electronics", "battery", "charger"],
    verdict: "restricted",
    rule: "Domestic posting is routine. International and air movement faces lithium-battery rules — declare the battery and expect carrier conditions.",
    route: "Speed Post or Parcel; declare lithium batteries for international destinations.",
  },
  {
    item: "Seeds & plants", keywords: ["seed", "plant", "sapling", "bulb"],
    verdict: "restricted",
    rule: "Domestic movement is generally fine with good packing. International movement needs agricultural screening certificates.",
    route: "Parcel domestically; phytosanitary certificate required for international.",
  },
  {
    item: "Photographs & USB drives", keywords: ["photo", "photograph", "usb", "pendrive", "sd card", "cd"],
    verdict: "allowed",
    rule: "Personal media travels as ordinary printed or small-packet matter.",
    route: "Letter, Book Post or Speed Post by urgency.",
  },
];

const VERDICT_META: Record<Verdict, { icon: typeof CheckCircle2; label: string; cls: string; chip: string }> = {
  allowed: {
    icon: CheckCircle2, label: "Allowed",
    cls: "border-emerald-500/60 bg-emerald-500/5",
    chip: "bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-400",
  },
  restricted: {
    icon: AlertTriangle, label: "With conditions",
    cls: "border-amber-400/60 bg-amber-50/60 dark:bg-amber-950/20",
    chip: "bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300",
  },
  prohibited: {
    icon: Ban, label: "Prohibited",
    cls: "border-red-400/60 bg-red-50/60 dark:bg-red-950/20",
    chip: "bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-400",
  },
};

export default function SendChecker() {
  const [query, setQuery] = useState("");
  const [verdictFilter, setVerdictFilter] = useState<Verdict | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter((it) => {
      const matchesVerdict = verdictFilter === "all" || it.verdict === verdictFilter;
      if (!q) return matchesVerdict;
      const hay = [it.item, ...it.keywords, it.rule].join(" ").toLowerCase();
      return matchesVerdict && hay.includes(q);
    });
  }, [query, verdictFilter]);

  const counts = useMemo(() => ({
    allowed: ITEMS.filter((i) => i.verdict === "allowed").length,
    restricted: ITEMS.filter((i) => i.verdict === "restricted").length,
    prohibited: ITEMS.filter((i) => i.verdict === "prohibited").length,
  }), []);

  return (
    <div className="space-y-2">
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <PackageSearch className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">Send Checker</h3>
          <Badge variant="outline" className="ml-auto text-[8px] py-0">Can I post this?</Badge>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          One tap before you queue at the counter — search any item and see whether the mail
          rules say yes, yes-with-conditions, or never.
        </p>

        <div className="flex gap-2 mb-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input placeholder="Search — cash, gold, liquids, sweets, batteries..." value={query}
              onChange={(e) => setQuery(e.target.value)} className="pl-8" />
          </div>
        </div>

        {/* verdict filter chips */}
        <div className="flex flex-wrap gap-1 mb-1">
          {(["all", "allowed", "restricted", "prohibited"] as const).map((v) => {
            const active = verdictFilter === v;
            const label = v === "all" ? `All ${ITEMS.length}` : `${VERDICT_META[v].label} ${counts[v]}`;
            return (
              <button key={v} onClick={() => setVerdictFilter(v)}
                className={`rounded-full px-2 py-0.5 text-[9px] font-semibold transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"}`}>
                {label}
              </button>
            );
          })}
        </div>
      </Card>

      <motion.div layout className="space-y-1.5">
        {filtered.map((it) => {
          const meta = VERDICT_META[it.verdict];
          const Icon = meta.icon;
          return (
            <motion.div key={it.item} layout initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }}
              className={`rounded-lg border p-2.5 ${meta.cls}`}>
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 flex-shrink-0" />
                <span className="text-xs font-bold flex-1 min-w-0">{it.item}</span>
                <span className={`rounded-full border px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider ${meta.chip}`}>{meta.label}</span>
              </div>
              <p className="mt-1.5 text-[10px] leading-4 text-foreground/85">{it.rule}</p>
              <div className="mt-1.5 flex items-start gap-1.5 rounded bg-card/70 p-1.5">
                <Send className="mt-0.5 h-3 w-3 flex-shrink-0 text-primary" />
                <p className="text-[9px] leading-3.5 text-muted-foreground"><span className="font-semibold text-foreground">The route: </span>{it.route}</p>
              </div>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <Card className="p-3 text-center">
            <p className="text-[11px] text-muted-foreground">
              Nothing matches “{query}”. When in doubt, ask DAK AI — or simply ask at the counter; the rule book has the final word.
            </p>
          </Card>
        )}
      </motion.div>

      <p className="px-1 text-[9px] leading-3.5 text-muted-foreground">
        Our plain-English summary of the postal prohibitions and restrictions — the counter's rule book
        decides in any borderline case. These same facts appear in exam questions; practise them in Virtual Counter.
      </p>
    </div>
  );
}
