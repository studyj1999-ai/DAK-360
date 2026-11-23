"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2, ChevronDown, ExternalLink, Globe2, PackageSearch, XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PostOfficeLookup } from "../PostOfficeLookup";
import SendChecker from "../SendChecker";

/* ─────────────────────────────────────────────────────────────────────
 * Business · Article & Bookings — the SEND desk, its own page with its
 * own services, fully separate from Booking Rates:
 *   · the item rules   — what is welcome, what travels with
 *                        conditions, what never travels
 *   · sending abroad   — which international services are still
 *                        bookable after the 1 January 2026 change
 *   · the counter      — find the post office to actually go to
 * Booking Rates answers "what does it cost?" — this page answers
 * "can I post it, and how?" No rate calculators live here.
 * ───────────────────────────────────────────────────────────────────── */

const INTERNATIONAL_SERVICES_URL = "https://www.indiapost.gov.in/mailproducts/international-services";
const PIB_RATIONALIZATION_URL = "https://www.pib.gov.in";

/* ── International mail — what changed on 1 January 2026 ──
 * UPU-aligned rationalization: untracked/slow services withdrawn,
 * tracked express services continue. PIB release 30 Dec 2025. */
const INTL_LIVE_SERVICES = [
  { name: "International EMS / Speed Post", note: "Express, fully tracked" },
  { name: "Air Parcels", note: "Goods by air, tracked" },
  { name: "Registered Letters & Packets", note: "Registered with tracking" },
  { name: "Tracked Packets", note: "Economy tracked option" },
  { name: "Air Mail letters & post cards", note: "Ordinary air mail continues where available" },
];
const INTL_DISCONTINUED_SERVICES = [
  { name: "Registered Small Packets", note: "Withdrawn" },
  { name: "Small Packets — Air, Sea or SAL", note: "All three modes withdrawn" },
  { name: "Surface Letter Mail", note: "Withdrawn" },
  { name: "SAL Letter Mail", note: "Withdrawn" },
];

export default function SendDesk() {
  const [showIntl, setShowIntl] = useState(false);
  const [showOfficeLookup, setShowOfficeLookup] = useState(false);

  return (
    <div className="min-w-0 max-w-full space-y-3 overflow-x-hidden">
      <header className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900 dark:bg-emerald-950/20">
        <div className="flex items-start gap-2.5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
            <PackageSearch className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-sm font-black">Send Checker — can I post it, and how?</h2>
              <Badge variant="outline" className="h-5 px-1.5 text-[8px]">SEND RULES · NOT PRICES</Badge>
            </div>
            <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
              The rules side of the desk: browse the item list and the prohibited list to see whether
              what you hold is welcome, travels with conditions, or never travels at all. Below them:
              what is still bookable for sending abroad in 2026, and the post-office finder for where
              to actually go. Prices live in Booking Rates — rules live here.
            </p>
          </div>
        </div>
      </header>

      {/* ── the item list & prohibited list — the heart of the send rules ── */}
      <SendChecker />

      {/* ── international mail — the 2026 rationalization, collapsible ── */}
      <Card className="p-3">
        <button
          type="button"
          onClick={() => setShowIntl((open) => !open)}
          aria-expanded={showIntl}
          className="flex w-full items-start gap-2.5 text-left"
        >
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 text-white">
            <Globe2 className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="text-sm font-black">Sending abroad — what&apos;s live in 2026</h3>
              <Badge variant="outline" className="h-5 px-1.5 text-[8px]">UPDATED 1 JAN 2026</Badge>
            </div>
            <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
              India Post withdrew the slow, untracked outward services from 1 January 2026 (UPU-aligned
              rationalization). Tracked express services continue — pick from these at the counter.
            </p>
          </div>
          <ChevronDown className={`mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${showIntl ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {showIntl && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mt-2.5 space-y-2">
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-emerald-300/60 bg-emerald-50/50 p-2 dark:border-emerald-900 dark:bg-emerald-950/20">
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" /> Still bookable
                    </p>
                    <ul className="mt-1 space-y-1">
                      {INTL_LIVE_SERVICES.map((s) => (
                        <li key={s.name} className="text-[10px] leading-4">
                          <span className="font-semibold">{s.name}</span>
                          <span className="text-muted-foreground"> — {s.note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-rose-300/60 bg-rose-50/50 p-2 dark:border-rose-900 dark:bg-rose-950/20">
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                      <XCircle className="h-3 w-3" /> Discontinued 1 Jan 2026
                    </p>
                    <ul className="mt-1 space-y-1">
                      {INTL_DISCONTINUED_SERVICES.map((s) => (
                        <li key={s.name} className="text-[10px] leading-4">
                          <span className="font-semibold">{s.name}</span>
                          <span className="text-muted-foreground"> — {s.note}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-1.5 text-[9px] leading-3 text-muted-foreground">
                      Source: PIB release &quot;Rationalization of International Letter Mail Services&quot;, 30 Dec 2025.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px]">
                  <a href={INTERNATIONAL_SERVICES_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
                    Official international tariff calculator <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                  <a href={PIB_RATIONALIZATION_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted-foreground hover:underline">
                    PIB notice <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* post office finder — the send rules end where the counter begins */}
      <Card className="p-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-bold">Cleared to send? Find your post office</p>
            <p className="text-[9px] leading-3 text-muted-foreground">Search a PIN or place once the item is cleared to post. Lookup information does not set a tariff zone or rate.</p>
          </div>
          <Button type="button" variant="outline" size="sm" className="h-8 shrink-0 text-xs" onClick={() => setShowOfficeLookup((open) => !open)}>
            {showOfficeLookup ? "Hide search" : "Find post office"}
          </Button>
        </div>
        {showOfficeLookup && (
          <div className="mt-2 rounded-xl border border-border bg-muted/20 p-2.5">
            <PostOfficeLookup />
          </div>
        )}
      </Card>
    </div>
  );
}
