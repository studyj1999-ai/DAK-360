"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator, ClipboardCheck, PackageSearch, Timer, Send, ChevronRight,
} from "lucide-react";
import BookingRateFinder from "../BookingRateFinder";
import SendDesk from "./SendDesk";
import CustomsDeskGuide from "../CustomsDeskGuide";
import DeliveryClockGuide from "../DeliveryClockGuide";
import BackBar from "../BackBar";

/* ─────────────────────────────────────────────────────────────────────
 * Bookings — a top-level section under its everyday name. Posting a
 * letter or parcel, start to finish, each tool a plain-named row in a
 * vertical list (no cramped card grid — every row is a full-width line
 * with its icon, its name and one honest sentence):
 *   · Booking Rates  — what it costs to post: every booking type with
 *                      its own in-app rate calculator
 *   · Send Checker   — the rules page: what may be posted (item list &
 *                      prohibited list), sending abroad in 2026, and
 *                      the post-office finder
 *   · Customs Desk   — the foreign-post paperwork that decides what
 *                      crosses the border (customs lives here only)
 *   · Delivery Clock — when a booked article should arrive
 * ───────────────────────────────────────────────────────────────────── */

type DeskTool = "home" | "rates" | "items" | "customs" | "clock";

const DESK_TOOLS: Array<{
  id: DeskTool;
  label: string;
  desc: string;
  icon: typeof Send;
  gradient: string;
}> = [
  {
    id: "rates",
    label: "Booking Rates",
    desc: "What it costs to post — rate calculator for every booking type",
    icon: Calculator,
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "items",
    label: "Send Checker",
    desc: "Can I post it? Item rules, prohibited list & sending abroad",
    icon: PackageSearch,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "customs",
    label: "Customs Desk",
    desc: "Paperwork for mail going abroad — the CN22 / CN23 forms",
    icon: ClipboardCheck,
    gradient: "from-indigo-500 to-violet-600",
  },
  {
    id: "clock",
    label: "Delivery Clock",
    desc: "How many days a booked article takes to arrive",
    icon: Timer,
    gradient: "from-amber-500 to-orange-600",
  },
];

const META_BY_ID: Record<DeskTool, { label: string; icon: typeof Send; gradient: string }> = {
  home: { label: "Bookings", icon: Send, gradient: "from-sky-500 to-indigo-500" },
  rates: { label: "Booking Rates", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
  items: { label: "Send Checker", icon: PackageSearch, gradient: "from-emerald-500 to-teal-600" },
  customs: { label: "Customs Desk", icon: ClipboardCheck, gradient: "from-indigo-500 to-violet-600" },
  clock: { label: "Delivery Clock", icon: Timer, gradient: "from-amber-500 to-orange-600" },
};

export default function BookingsDesk({ onBack }: { onBack?: () => void }) {
  const [tool, setTool] = useState<DeskTool>("home");

  const openTool = (t: DeskTool) => {
    setTool(t);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (tool === "home") {
    return (
      <div className="min-w-0 max-w-full space-y-3">
        {/* Back to the dashboard — the named row every feature uses, in the
            content area (owner request 6 Nov); each tool page carries its own
            "All booking tools" row, so exactly one back row shows at a time. */}
        {onBack && <BackBar onBack={onBack} label="Dashboard" />}
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center shadow-md dak-glow">
            <Send className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold">Bookings</h1>
            <p className="text-[11px] text-muted-foreground">Post a letter or parcel — rates, rules, customs &amp; delivery</p>
          </div>
        </div>

        {/* Tool list — full-width rows in a single column, every tool
            named and explained on its own line. */}
        <div className="dak-stagger space-y-2">
          {DESK_TOOLS.map((f) => {
            const Icon = f.icon;
            return (
              <button key={f.id} onClick={() => openTool(f.id)}
                className="dak-lift group flex w-full min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-primary/40">
                <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className="h-4.5 w-4.5 h-[18px] w-[18px] text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold leading-tight text-foreground">{f.label}</div>
                  <div className="mt-0.5 text-[11px] leading-4 text-muted-foreground">{f.desc}</div>
                </div>
                <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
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
      {/* Sticky back row — pinned to the top of the scroll area, so the
          way back to the tool list stays one tap away anywhere in a long
          tool page (the old static breadcrumb scrolled out of sight). */}
      <BackBar onBack={() => openTool("home")} label="All booking tools">
        {Icon && (
          <>
            <div className={`h-6 w-6 rounded bg-gradient-to-br ${meta.gradient} flex items-center justify-center`}>
              <Icon className="h-3 w-3 text-white" />
            </div>
            <span className="truncate text-xs font-bold">{meta?.label}</span>
          </>
        )}
      </BackBar>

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
