"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, Calculator, Store, HeartPulse, ScanBarcode, PackageSearch,
  Headphones, ChevronRight, ArrowLeft, Timer, ClipboardCheck, Boxes, BookOpen,
} from "lucide-react";
import HealthCoverGuide from "./HealthCoverGuide";
import ArticleDecoder from "./ArticleDecoder";
import DeliveryClockGuide from "./DeliveryClockGuide";
import CustomsDeskGuide from "./CustomsDeskGuide";
import BookingRateFinder from "./BookingRateFinder";
import { PostOfficeLookup } from "./PostOfficeLookup";

/* Keep the lookup importable from this module as before. */
export { PostOfficeLookup };

/* ─────────────────────────────────────────────────────────────────────
 * Citizen Desk — rewritten from scratch.
 * One purpose: everyday postal life, both working tools and knowledge.
 *   · Article & Booking → Barcode Scan, Booking Rates (the full desk —
 *                         every booking type with its own rate finder,
 *                         plus the item & prohibited list), Send Checker
 *                         (the same desk, straight at the item list),
 *                         Find Post Office
 *   · Know the Post     → Delivery Clock, Customs Desk, Health Cover
 * Small name cards only — every tile below does real work.
 * ───────────────────────────────────────────────────────────────────── */

type CitizenFeature =
  | "home" | "clock" | "customs" | "health" | "decode" | "send" | "booking" | "find";

interface Props { onNavigate?: (s: any) => void; }

/* ── The Article & Booking workbench — small cards ── */
const BOOKING_TOOLS = [
  { id: "decode" as CitizenFeature, label: "Barcode Scan", icon: ScanBarcode, gradient: "from-sky-500 to-blue-600" },
  { id: "booking" as CitizenFeature, label: "Booking Rates", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  { id: "send" as CitizenFeature, label: "Send Checker", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  { id: "find" as CitizenFeature, label: "Find Post Office", icon: Globe, gradient: "from-pink-500 to-rose-500" },
];

/* ── The knowledge guides — small cards ── */
const KNOWLEDGE_TOOLS = [
  { id: "clock" as CitizenFeature, label: "Delivery Clock", icon: Timer, gradient: "from-amber-500 to-orange-600" },
  { id: "customs" as CitizenFeature, label: "Customs Desk", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  { id: "health" as CitizenFeature, label: "Health Cover", icon: HeartPulse, gradient: "from-rose-500 to-emerald-500" },
];

const META_BY_ID: Record<CitizenFeature, { label: string; icon: typeof Store; gradient: string }> = {
  home: { label: "Citizen", icon: Globe, gradient: "from-purple-500 to-pink-500" },
  clock: { label: "Delivery Clock", icon: Timer, gradient: "from-amber-500 to-orange-600" },
  customs: { label: "Customs Desk", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  decode: { label: "Barcode Scan", icon: ScanBarcode, gradient: "from-sky-500 to-blue-600" },
  send: { label: "Send Checker", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  booking: { label: "Booking Rates", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  health: { label: "Health Cover", icon: HeartPulse, gradient: "from-rose-500 to-emerald-500" },
  find: { label: "Find Post Office", icon: Globe, gradient: "from-pink-500 to-rose-500" },
};

function SectionHeader({ icon: Icon, title, note }: { icon: typeof Store; title: string; note: string }) {
  return (
    <div className="flex items-center gap-1.5 pt-1">
      <Icon className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
      <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{title}</span>
      <div className="h-px flex-1 bg-border" />
      <span className="hidden sm:block text-[9px] text-muted-foreground">{note}</span>
    </div>
  );
}

/* SmallCard — the compact name card: icon, label, nothing else. */
function SmallCard({ f, onClick }: { f: { label: string; icon: typeof Store; gradient: string }; onClick: () => void }) {
  const Icon = f.icon;
  return (
    <button onClick={onClick}
      className="dak-lift group flex min-w-0 flex-col items-center gap-1.5 rounded-xl border border-border bg-card p-2 hover:border-primary/40 transition-all">
      <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
        <Icon className="h-4 w-4 text-white" />
      </div>
      <span className="text-[9px] font-bold leading-tight text-center text-foreground">{f.label}</span>
    </button>
  );
}

export default function CitizenWorkspace({ onNavigate }: Props) {
  const [feature, setFeature] = useState<CitizenFeature>("home");

  if (feature === "home") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md dak-glow">
            <Globe className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Citizen</h1>
            <p className="text-[11px] text-muted-foreground">Tools and know-how for everyday postal life</p>
          </div>
        </div>

        {/* ── Article & Booking — the working tools, small cards ── */}
        <SectionHeader icon={Boxes} title="Article & Booking" note="scan · rates · rules · locate" />
        <div className="dak-stagger grid grid-cols-4 gap-1.5">
          {BOOKING_TOOLS.map((f) => (
            <SmallCard key={f.id} f={f} onClick={() => setFeature(f.id)} />
          ))}
        </div>

        {/* ── Know the Post — the guide shelf, small cards ── */}
        <SectionHeader icon={BookOpen} title="Know the Post" note="the guides behind the tools" />
        <div className="dak-stagger grid grid-cols-3 gap-1.5">
          {KNOWLEDGE_TOOLS.map((f) => (
            <SmallCard key={f.id} f={f} onClick={() => setFeature(f.id)} />
          ))}
        </div>

        {/* Citizen Help → navigates to DAK AI */}
        {onNavigate && (
          <button onClick={() => onNavigate("assistant")}
            className="dak-lift group w-full flex items-center gap-3 p-2.5 rounded-xl border border-primary/30 bg-gradient-to-r from-primary/5 to-transparent transition-all text-left">
            <div className="h-9 w-9 rounded-full dak-gradient flex items-center justify-center flex-shrink-0 shadow-md">
              <Headphones className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm">Ask DAK AI</div>
              <div className="text-[11px] text-muted-foreground line-clamp-1">Get instant help with any postal question</div>
            </div>
            <ChevronRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-all" />
          </button>
        )}
      </div>
    );
  }

  const meta = META_BY_ID[feature];
  const Icon = meta?.icon;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button onClick={() => setFeature("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
        {Icon && (
          <div className={`h-6 w-6 rounded bg-gradient-to-br ${meta.gradient} flex items-center justify-center`}>
            <Icon className="h-3 w-3 text-white" />
          </div>
        )}
        <span className="text-sm font-bold">{meta?.label}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={feature} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {feature === "clock" && <DeliveryClockGuide />}
          {feature === "customs" && <CustomsDeskGuide />}
          {feature === "decode" && <ArticleDecoder />}
          {feature === "health" && <HealthCoverGuide />}
          {feature === "find" && <PostOfficeLookup />}
          {feature === "booking" && <BookingRateFinder />}
          {feature === "send" && <BookingRateFinder focus="items" />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
