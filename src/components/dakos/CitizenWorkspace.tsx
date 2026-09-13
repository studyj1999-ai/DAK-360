"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, MapPin, Calculator, Store, HeartPulse, ScanBarcode, PackageSearch,
  Headphones, ChevronRight, ArrowLeft, Timer, ClipboardCheck, Boxes, BookOpen,
  Info,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CounterTrainer from "./CounterTrainer";
import HealthCoverGuide from "./HealthCoverGuide";
import ArticleDecoder from "./ArticleDecoder";
import SendChecker from "./SendChecker";
import DeliveryClockGuide from "./DeliveryClockGuide";
import CustomsDeskGuide from "./CustomsDeskGuide";
import BookingRateFinder from "./BookingRateFinder";
import { PostOfficeLookup } from "./PostOfficeLookup";

/* Keep the lookup importable from this module as before. */
export { PostOfficeLookup };

/* ─────────────────────────────────────────────────────────────────────
 * Citizen Desk — rewritten from scratch.
 * One purpose: the postal counter, both sides of it.
 *   · Train behind it  → Virtual Counter (flagship)
 *   · Article & Booking → Barcode Scan, Send Checker, Booking Rates,
 *                         Find Post Office — the working tools, all
 *                         inside Citizen (no detours to Business)
 *   · Know the Post     → Delivery Clock, Customs Desk, Health Cover
 * Static link-farm tiles are gone — every tile below does real work.
 * ───────────────────────────────────────────────────────────────────── */

type CitizenFeature =
  | "home" | "counter" | "clock" | "customs" | "health" | "decode" | "send" | "booking" | "find";

interface Props { onNavigate?: (s: any) => void; }

/* ── The Article & Booking workbench ── */
const BOOKING_TOOLS = [
  { id: "decode" as CitizenFeature, label: "Barcode Scan", desc: "Scan barcode / QR — number shows on screen", icon: ScanBarcode, gradient: "from-sky-500 to-blue-600" },
  { id: "send" as CitizenFeature, label: "Send Checker", desc: "Can I post this? — rules verdict", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  { id: "booking" as CitizenFeature, label: "Booking Rates", desc: "Verified tariffs — inside Citizen", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  { id: "find" as CitizenFeature, label: "Find Post Office", desc: "Search by PIN or name + map", icon: MapPin, gradient: "from-pink-500 to-rose-500" },
];

/* ── The knowledge guides ── */
const KNOWLEDGE_TOOLS = [
  { id: "clock" as CitizenFeature, label: "Delivery Clock", desc: "24 & 48-hr guaranteed Speed Post", icon: Timer, gradient: "from-amber-500 to-orange-600" },
  { id: "customs" as CitizenFeature, label: "Customs Desk", desc: "Send abroad — full checklist", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  { id: "health" as CitizenFeature, label: "Health Cover", desc: "IPPB route to insurance — full guide", icon: HeartPulse, gradient: "from-rose-500 to-emerald-500" },
];

const META_BY_ID: Record<CitizenFeature, { label: string; icon: typeof Store; gradient: string }> = {
  home: { label: "Citizen", icon: Globe, gradient: "from-purple-500 to-pink-500" },
  counter: { label: "Virtual Counter", icon: Store, gradient: "from-red-500 to-orange-500" },
  clock: { label: "Delivery Clock", icon: Timer, gradient: "from-amber-500 to-orange-600" },
  customs: { label: "Customs Desk", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  decode: { label: "Barcode Scan", icon: ScanBarcode, gradient: "from-sky-500 to-blue-600" },
  send: { label: "Send Checker", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  booking: { label: "Booking Rates", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  health: { label: "Health Cover", icon: HeartPulse, gradient: "from-rose-500 to-emerald-500" },
  find: { label: "Find Post Office", icon: MapPin, gradient: "from-pink-500 to-rose-500" },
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
            <p className="text-[11px] text-muted-foreground">The postal counter — both sides of it</p>
          </div>
        </div>

        {/* Virtual Counter — the flagship trainer */}
        <button onClick={() => setFeature("counter")}
          className="dak-lift group w-full flex items-center gap-3 p-3 rounded-xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent hover:border-primary/50 transition-all text-left">
          <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center flex-shrink-0 shadow-md dak-glow">
            <Store className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm">Virtual Counter</span>
              <Badge variant="outline" className="text-[8px] py-0 border-primary/40 text-primary">Trainer</Badge>
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground line-clamp-2">Serve simulated customers — service choice, tariff quote, procedure. Graded on the verified tariff engine.</div>
          </div>
          <ChevronRight className="h-4 w-4 text-primary group-hover:translate-x-0.5 transition-all" />
        </button>

        {/* ── Article & Booking — the working tools, all inside Citizen ── */}
        <SectionHeader icon={Boxes} title="Article & Booking" note="scan · check · price · locate" />
        <div className="dak-stagger grid grid-cols-2 gap-2 sm:grid-cols-3">
          {BOOKING_TOOLS.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} onClick={() => setFeature(f.id)}
                className="dak-lift group flex min-w-0 flex-col gap-2 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left">
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">{f.label}</div>
                  <div className="mt-0.5 text-[10px] leading-3 text-muted-foreground line-clamp-2">{f.desc}</div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </button>
            );
          })}
        </div>

        {/* ── Know the Post — the guide shelf ── */}
        <SectionHeader icon={BookOpen} title="Know the Post" note="the guides behind the tools" />
        <div className="dak-stagger grid grid-cols-2 gap-2 sm:grid-cols-3">
          {KNOWLEDGE_TOOLS.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} onClick={() => setFeature(f.id)}
                className="dak-lift group flex min-w-0 flex-col gap-2 p-2.5 rounded-xl border border-border bg-card hover:border-primary/40 transition-all text-left">
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">{f.label}</div>
                  <div className="mt-0.5 text-[10px] leading-3 text-muted-foreground line-clamp-2">{f.desc}</div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </button>
            );
          })}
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
          {feature === "counter" && <CounterTrainer />}
          {feature === "clock" && <DeliveryClockGuide />}
          {feature === "customs" && <CustomsDeskGuide />}
          {feature === "decode" && <ArticleDecoder />}
          {feature === "send" && <SendChecker />}
          {feature === "health" && <HealthCoverGuide />}
          {feature === "find" && <PostOfficeLookup />}
          {feature === "booking" && (
            <div className="space-y-2">
              <Card className="border-violet-300/60 bg-violet-50/40 p-3 dark:border-violet-900 dark:bg-violet-950/20">
                <p className="flex items-start gap-1.5 text-[10px] leading-4">
                  <Info className="mt-0.5 h-3 w-3 flex-shrink-0 text-violet-600" />
                  <span>
                    <span className="font-bold text-violet-700 dark:text-violet-300">Article &amp; Booking — the tariff counter, inside Citizen. </span>
                    The same verified rate engine that grades the Virtual Counter works live here: pick a
                    service, weigh it, read the payable — no redirect, no external page, no stale chart.
                  </span>
                </p>
              </Card>
              <BookingRateFinder />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
