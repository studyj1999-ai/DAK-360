"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PackageSearch, CheckCircle2, AlertTriangle, Ban, Send, ChevronDown,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StudyExpand from "./StudyExpand";

/* Send Checker — "Can I post this?" as an expandable rule book that lives
 * inside the Article & Booking desk. Every item is a collapsed row showing
 * only its verdict; a tap unfolds the rule and the right route. Our own
 * plain-English summary of what the India Post rules prohibit, restrict or
 * welcome — the browse is the whole interface, no search box. */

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
    route: "eMO (up to ₹10,000 per money order), iMO (₹1,000–₹50,000 instant) or bank transfer.",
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

const VERDICT_META: Record<Verdict, { icon: typeof CheckCircle2; label: string; cls: string; chip: string; rowOn: string }> = {
  allowed: {
    icon: CheckCircle2, label: "Allowed",
    cls: "border-emerald-500/60 bg-emerald-500/5",
    chip: "bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-400",
    rowOn: "border-emerald-500/60",
  },
  restricted: {
    icon: AlertTriangle, label: "With conditions",
    cls: "border-amber-400/60 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/20",
    chip: "bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300",
    rowOn: "border-amber-400/60 dark:border-amber-700",
  },
  prohibited: {
    icon: Ban, label: "Prohibited",
    cls: "border-red-400/60 dark:border-red-700 bg-red-50/60 dark:bg-red-950/20",
    chip: "bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-400",
    rowOn: "border-red-400/60 dark:border-red-700",
  },
};

export default function SendChecker() {
  const [verdictFilter, setVerdictFilter] = useState<Verdict | "all">("all");
  const [open, setOpen] = useState<string[]>([]);

  const toggle = (item: string) =>
    setOpen((o) => (o.includes(item) ? o.filter((x) => x !== item) : [...o, item]));

  const filtered = useMemo(() => {
    return ITEMS.filter((it) => verdictFilter === "all" || it.verdict === verdictFilter);
  }, [verdictFilter]);

  const counts = useMemo(() => ({
    allowed: ITEMS.filter((i) => i.verdict === "allowed").length,
    restricted: ITEMS.filter((i) => i.verdict === "restricted").length,
    prohibited: ITEMS.filter((i) => i.verdict === "prohibited").length,
  }), []);

  return (
    <div className="space-y-2">
      <Card className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <PackageSearch className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">The item list &amp; the prohibited list</h3>
          <Badge variant="outline" className="ml-auto text-[8px] py-0">Can I post this?</Badge>
        </div>
        <p className="text-[11px] leading-4 text-muted-foreground mb-2.5">
          The rules heart of the Send Checker —
          browse the mail rules at a glance and see whether what you hold is welcome,
          travels with conditions, or never travels at all. Tap any item to unfold its rule.
        </p>

        {/* verdict filter chips — the browse controls */}
        <div className="flex flex-wrap gap-1">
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

      {/* the expandable item list — collapsed rows, one tap to unfold */}
      <motion.div layout className="space-y-1.5">
        {filtered.map((it) => {
          const meta = VERDICT_META[it.verdict];
          const Icon = meta.icon;
          const isOpen = open.includes(it.item);
          return (
            <motion.div key={it.item} layout initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }}
              className={`overflow-hidden rounded-lg border transition-colors ${isOpen ? meta.rowOn : "border-border bg-card"}`}>
              <button
                onClick={() => toggle(it.item)}
                aria-expanded={isOpen}
                className={`flex w-full items-center gap-2 p-2.5 text-left transition-colors hover:bg-muted/50 ${isOpen ? meta.cls : ""}`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                <span className="text-xs font-bold flex-1 min-w-0 text-left">{it.item}</span>
                <span className={`rounded-full border px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider ${meta.chip}`}>{meta.label}</span>
                <ChevronDown className={`h-3.5 w-3.5 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`space-y-1.5 border-t border-border/60 p-2.5 ${meta.cls}`}>
                      <p className="text-[10px] leading-4 text-foreground/85">{it.rule}</p>
                      <div className="flex items-start gap-1.5 rounded bg-card/70 p-1.5">
                        <Send className="mt-0.5 h-3 w-3 flex-shrink-0 text-primary" />
                        <p className="text-[9px] leading-3.5 text-muted-foreground"><span className="font-semibold text-foreground">The route: </span>{it.route}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <Card className="p-3 text-center">
            <p className="text-[11px] text-muted-foreground">
              Nothing under this filter right now — switch back to All. When in doubt, ask DAK AI — or simply ask at the counter; the rule book has the final word.
            </p>
          </Card>
        )}
      </motion.div>

      <StudyExpand
        accent="emerald"
        topics={[
          {
            title: "Why the mail bag is so strict",
            blocks: [
              {
                h: "One sealed bag, many senders",
                b: "Every postal article travels squeezed with hundreds of strangers' items in one sealed bag. A leaking bottle, a smouldering parcel or a frightened animal does not damage one mail piece — it damages everyone's. That shared space is the reason the prohibition list exists at all.",
              },
              {
                h: "The restrictions are protective, not hostile",
                b: "Most “restricted” verdicts simply demand honest packing and declaration: leak-proof seals for liquids, prescriptions for medicines abroad, battery declarations for electronics. The rule meets you halfway — the packing is your half.",
              },
            ],
          },
          {
            title: "The legal spine behind the verdicts",
            blocks: [
              {
                h: "Narcotics and psychotropics",
                b: "The NDPS Act makes narcotic and psychotropic substances absolute non-starters in the mail — enforcement is criminal, not postal. No packing, declaration or insurance route around it exists.",
              },
              {
                h: "Explosives, arms and dangerous goods",
                b: "Explosives and ammunition are barred outright; acids, fuels and corrosives follow. For international air movement, lithium batteries live under air-transport rules — installed-and-switched-off travels differently from loose cells, which is why the counter asks.",
              },
              {
                h: "Money has its own postal route",
                b: "Currency in an envelope is prohibited because the mail is not a value channel — the Money Order family is. eMO, iMO and bank transfers carry the trail a financial transaction deserves; posting cash abandons it.",
              },
            ],
          },
          {
            title: "Valuables and the insured route",
            blocks: [
              {
                h: "Insured post, not ordinary post",
                b: "Gold, jewellery and high-value items travel only when insured and declared at the counter. The premium buys an audited chain: sealed before acceptance, opened only at delivery with the addressee present.",
              },
              {
                h: "Why the receipt is part of the protection",
                b: "The booking receipt with the article number is the key to tracking, claims and — on the new 24/48 tiers — the postage refund. Keep it until delivery is confirmed, not just until you leave the counter.",
              },
            ],
          },
        ]}
      />

      <p className="px-1 text-[9px] leading-3.5 text-muted-foreground">
        Our plain-English summary of the postal prohibitions and restrictions — the counter's rule book
        decides in any borderline case. These same facts appear in the Academy exam drills.
      </p>
    </div>
  );
}
