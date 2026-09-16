"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator, ClipboardCheck, PackageSearch, Timer, Send, ArrowLeft,
} from "lucide-react";
import BookingRateFinder from "../BookingRateFinder";
import SendDesk from "./SendDesk";
import CustomsDeskGuide from "../CustomsDeskGuide";
import DeliveryClockGuide from "../DeliveryClockGuide";

/* ─────────────────────────────────────────────────────────────────────
 * Business · Article & Bookings — the counter's booking desk, kept as
 * its own file inside Business. One desk, four tools with four clearly
 * different services — no two tools show the same screen:
 *   · Booking Rates — the pricing page: every booking type with its
 *                     own in-app rate calculator
 *   · Send Checker  — the rules page: what may be posted (item list &
 *                     prohibited list), sending abroad in 2026, and
 *                     the post-office finder
 *   · Customs Desk  — the foreign-post paperwork that decides what
 *                     crosses the border (customs lives here, in
 *                     bookings only)
 *   · Delivery Clock — when a booked article should arrive
 * Small name cards only — every tile below does real work.
 * ───────────────────────────────────────────────────────────────────── */

type DeskTool = "home" | "rates" | "items" | "customs" | "clock";

interface Props {
  onBack: () => void;
}

const DESK_TOOLS: Array<{ id: DeskTool; label: string; icon: typeof Send; gradient: string }> = [
  { id: "rates", label: "Booking Rates", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  { id: "items", label: "Send Checker", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  { id: "customs", label: "Customs Desk", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  { id: "clock", label: "Delivery Clock", icon: Timer, gradient: "from-amber-500 to-orange-600" },
];

const META_BY_ID: Record<DeskTool, { label: string; icon: typeof Send; gradient: string }> = {
  home: { label: "Article & Bookings", icon: Send, gradient: "from-sky-500 to-indigo-500" },
  rates: { label: "Booking Rates", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  items: { label: "Send Checker", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  customs: { label: "Customs Desk", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  clock: { label: "Delivery Clock", icon: Timer, gradient: "from-amber-500 to-orange-600" },
};

export default function BookingsDesk({ onBack }: Props) {
  const [tool, setTool] = useState<DeskTool>("home");

  const openTool = (t: DeskTool) => {
    setTool(t);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (tool === "home") {
    return (
      <div className="min-w-0 max-w-full space-y-3">
        <button onClick={onBack}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> All business tools
        </button>

        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center shadow-md dak-glow">
            <Send className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Article &amp; Bookings</h1>
            <p className="text-[11px] text-muted-foreground">Prices, send rules, customs &amp; delivery — four separate tools</p>
          </div>
        </div>

        {/* Small cards — icon and label only, everything visible at once */}
        <div className="dak-stagger grid grid-cols-4 gap-1.5">
          {DESK_TOOLS.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} onClick={() => openTool(f.id)}
                className="dak-lift group flex min-w-0 flex-col items-center gap-1.5 rounded-xl border border-border bg-card p-2 hover:border-primary/40 transition-all">
                <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-[9px] font-bold leading-tight text-center text-foreground">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const meta = META_BY_ID[tool];
  const Icon = meta?.icon;

  return (
    <div className="min-w-0 max-w-full space-y-2">
      <div className="flex items-center gap-2">
        <button onClick={() => openTool("home")}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted/50">
          <ArrowLeft className="h-3.5 w-3.5" /> Desk
        </button>
        {Icon && (
          <div className={`h-6 w-6 rounded bg-gradient-to-br ${meta.gradient} flex items-center justify-center`}>
            <Icon className="h-3 w-3 text-white" />
          </div>
        )}
        <span className="text-sm font-bold">{meta?.label}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tool} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
          {tool === "rates" && <BookingRateFinder />}
          {tool === "items" && <SendDesk />}
          {tool === "customs" && <CustomsDeskGuide />}
          {tool === "clock" && <DeliveryClockGuide />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
