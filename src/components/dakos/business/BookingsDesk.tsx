"use client";

import { useState } from "react";
import {
  Calculator, CheckSquare, Clock, Globe2, ArrowLeft,
} from "lucide-react";
import BookingRateFinder from "@/components/dakos/BookingRateFinder";
import SendChecker from "@/components/dakos/SendChecker";
import CustomsDeskGuide from "@/components/dakos/CustomsDeskGuide";
import DeliveryClockGuide from "@/components/dakos/DeliveryClockGuide";

type DeskTool = "rates" | "checker" | "customs" | "delivery";

export default function BookingsDesk({ onBack }: { onBack?: () => void }) {
  const [activeTool, setActiveTool] = useState<DeskTool>("rates");

  return (
    <div className="space-y-4">
      {/* ── Sub-header with Tool Switcher ── */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          {onBack && (
            <button
              onClick={onBack}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <div>
            <h1 className="text-base font-bold">Counter &amp; Bookings Desk</h1>
            <p className="text-xs text-muted-foreground">
              Official parcel, letter, and Speed Post rates, packing rules, and international customs
            </p>
          </div>
        </div>

        {/* Tool selector pills */}
        <div className="flex flex-wrap items-center gap-1 p-0.5 bg-muted/60 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTool("rates")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTool === "rates"
                ? "bg-card text-primary shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>Tariff Rates</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTool("checker")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTool === "checker"
                ? "bg-card text-primary shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CheckSquare className="h-3.5 w-3.5" />
            <span>Send Rules</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTool("customs")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTool === "customs"
                ? "bg-card text-primary shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Globe2 className="h-3.5 w-3.5" />
            <span>Customs Guide</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTool("delivery")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTool === "delivery"
                ? "bg-card text-primary shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>Delivery Clock</span>
          </button>
        </div>
      </div>

      {/* ── Active Tool Panel ── */}
      <div>
        {activeTool === "rates" && <BookingRateFinder />}
        {activeTool === "checker" && <SendChecker />}
        {activeTool === "customs" && <CustomsDeskGuide />}
        {activeTool === "delivery" && <DeliveryClockGuide />}
      </div>
    </div>
  );
}
