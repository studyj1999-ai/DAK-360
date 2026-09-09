"use client";

import { useMemo, useState } from "react";
import { ExternalLink, MapPin, Package, Route, Scale, Send, ShieldCheck, CheckCircle2, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PostOfficeLookup } from "./CitizenWorkspace";

const INDIA_POST_CALCULATOR_URL = "https://www.indiapost.gov.in/calculate-postage";
const INDIA_POST_DOMESTIC_TARIFF_URL = "https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff";

type BookingService = "letter" | "book-post" | "parcel" | "speed-document" | "speed-parcel";

const BOOKING_SERVICES: Array<{
  id: BookingService;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  color: string;
  officialSurface: "Letter" | "Parcel" | "Letter Packet" | "Available service";
  counterSteps: string[];
}> = [
  {
    id: "letter",
    title: "Letter",
    shortTitle: "Letter",
    description: "Documents and correspondence",
    icon: "✉️",
    color: "from-sky-500 to-blue-600",
    officialSurface: "Letter",
    counterSteps: [
      "Weigh the letter — postage steps every 20 g",
      "Sticking stamp or franking at the counter",
      "Drop in the letter box, or register it for proof",
    ],
  },
  {
    id: "book-post",
    title: "Book Post",
    shortTitle: "Book Post",
    description: "Books and printed matter",
    icon: "📚",
    color: "from-amber-500 to-orange-500",
    officialSurface: "Letter Packet",
    counterSteps: [
      "Packet must be open for inspection at booking",
      "Max 5 kg for book packets",
      "Weigh — steps every 50 g after the first 50 g",
    ],
  },
  {
    id: "parcel",
    title: "Parcel",
    shortTitle: "Parcel",
    description: "Domestic parcel service",
    icon: "📦",
    color: "from-violet-500 to-purple-600",
    officialSurface: "Parcel",
    counterSteps: [
      "Pack and seal; insured parcels need declaration",
      "Weigh and note contents on the label",
      "Registration and insurance are extra options",
    ],
  },
  {
    id: "speed-document",
    title: "Speed Post",
    shortTitle: "Speed Post",
    description: "Time-sensitive document",
    icon: "⚡",
    color: "from-emerald-500 to-teal-600",
    officialSurface: "Available service",
    counterSteps: [
      "Time-bound delivery with tracking number",
      "Rate depends on distance zone and weight",
      "Keep the receipt for tracking",
    ],
  },
  {
    id: "speed-parcel",
    title: "Speed Parcel",
    shortTitle: "Speed Parcel",
    description: "Time-sensitive parcel",
    icon: "🚚",
    color: "from-rose-500 to-red-600",
    officialSurface: "Available service",
    counterSteps: [
      "Time-bound parcel with tracking",
      "Volumetric weight may apply",
      "Insurance available up to declared value",
    ],
  },
];

type VerifiedBaseQuote = { amount: number; label: string; detail: string } | null;

function getVerifiedBaseQuote(service: BookingService, weight: number): VerifiedBaseQuote {
  if (!Number.isFinite(weight) || weight <= 0) return null;

  if (service === "letter") {
    const amount = weight <= 20 ? 5 : 5 + Math.ceil((weight - 20) / 20) * 5;
    return {
      amount,
      label: `₹${amount.toLocaleString("en-IN")} base postage`,
      detail: weight <= 20 ? "Letter not exceeding 20 g" : "₹5 for the first 20 g and ₹5 for every further 20 g or fraction",
    };
  }

  if (service === "book-post") {
    const amount = weight <= 50 ? 4 : 4 + Math.ceil((weight - 50) / 50) * 3;
    return {
      amount,
      label: `₹${amount.toLocaleString("en-IN")} base postage`,
      detail: weight <= 50 ? "Book Post: first 50 g or fraction" : "₹4 for the first 50 g and ₹3 for every further 50 g or fraction",
    };
  }

  return null;
}

const WEIGHT_CHIPS = [20, 50, 100, 250, 500, 1000];

export default function BookingRateFinder() {
  const [service, setService] = useState<BookingService>("letter");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [weightInput, setWeightInput] = useState("");
  const [showOfficeLookup, setShowOfficeLookup] = useState(false);

  const activeService = BOOKING_SERVICES.find((item) => item.id === service)!;
  const weight = Number(weightInput);
  const baseQuote = useMemo(() => getVerifiedBaseQuote(service, weight), [service, weight]);
  const canCheck = origin.trim().length > 0 && destination.trim().length > 0 && Number.isFinite(weight) && weight > 0;

  return (
    <div className="min-w-0 max-w-full space-y-3 overflow-x-hidden">
      <header className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900 dark:bg-sky-950/20">
        <div className="flex items-start gap-2.5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300">
            <Send className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-sm font-black">Postal Articles &amp; Booking</h2>
              <Badge variant="outline" className="h-5 px-1.5 text-[8px]">OFFICIAL CHECK</Badge>
            </div>
            <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
              Pick an article, enter the weight, and get the verified base rate plus what to do at the counter.
            </p>
          </div>
        </div>
      </header>

      {/* post office finder — kept above service selection */}
      <Card className="p-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-bold">Find Post Office</p>
            <p className="text-[9px] leading-3 text-muted-foreground">Search a PIN or place before entering booking details. Lookup information does not set a tariff zone or rate.</p>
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

      {/* service picker */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {BOOKING_SERVICES.map((item) => (
          <button key={item.id} type="button" onClick={() => setService(item.id)} className="text-left">
            <Card className={`h-full p-2.5 transition-all ${service === item.id ? "ring-2 ring-primary/40 border-primary/40" : "dak-card-hover"}`}>
              <div className={`mb-1 grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br text-base text-white ${item.color}`}>{item.icon}</div>
              <div className="text-xs font-bold leading-tight">{item.shortTitle}</div>
              <div className="mt-0.5 text-[9px] leading-3 text-muted-foreground line-clamp-2">{item.description}</div>
            </Card>
          </button>
        ))}
      </div>

      {/* rate check */}
      <Card className="p-3">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold">{activeService.title} rate check</h3>
            <p className="text-[10px] text-muted-foreground">India Post calculator category: {activeService.officialSurface}</p>
          </div>
          <Badge variant="outline" className="shrink-0 text-[9px]">{activeService.icon} Selected</Badge>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          <div>
            <Label className="text-[11px]"><MapPin className="mr-1 inline h-3 w-3" />Origin PIN or place</Label>
            <Input value={origin} onChange={(event) => setOrigin(event.target.value)} placeholder="e.g., 110001 or New Delhi" className="mt-1 h-9 text-xs" />
          </div>
          <div>
            <Label className="text-[11px]"><Route className="mr-1 inline h-3 w-3" />Destination PIN or place</Label>
            <Input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="e.g., 400001 or Mumbai" className="mt-1 h-9 text-xs" />
          </div>
          <div>
            <Label className="text-[11px]"><Scale className="mr-1 inline h-3 w-3" />Weight (grams)</Label>
            <Input type="number" inputMode="numeric" min="1" value={weightInput} onChange={(event) => setWeightInput(event.target.value.replace(/[^0-9.]/g, ""))} placeholder="Enter weight" className="mt-1 h-9 text-xs" />
            <div className="mt-1.5 flex flex-wrap gap-1">
              {WEIGHT_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setWeightInput(String(chip))}
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                    weightInput === String(chip)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {chip >= 1000 ? `${chip / 1000}kg` : `${chip}g`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="rounded-lg border border-border bg-muted/30 p-2.5">
            {baseQuote ? (
              <><p className="text-sm font-black text-primary">{baseQuote.label}</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{baseQuote.detail}. This is the verified domestic base tariff; applicable value-added services, registration or other conditions can change the final charge.</p></>
            ) : service === "speed-document" && weight > 0 && weight <= 50 ? (
              <><p className="text-sm font-black text-primary">Speed Post up to 50 g: ₹19 local / ₹47 nationwide</p><p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">GST is extra as applicable. The final service result depends on origin, destination, weight and selected options, so verify it on India Post&apos;s official calculator.</p></>
            ) : (
              <p className="text-[10px] leading-4 text-muted-foreground">Enter the article weight. For parcel and speed services, DAK 360 does not guess a tariff zone or a final amount from PIN/place data.</p>
            )}
          </div>
          <Button type="button" className="h-10 text-xs" disabled={!canCheck} onClick={() => window.open(INDIA_POST_CALCULATOR_URL, "_blank", "noopener,noreferrer")}>
            Check official current rate <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="mt-2 flex items-start gap-1.5 text-[10px] leading-4 text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
          <span>Use the same origin, destination and weight in the official calculator. India Post&apos;s current calculator determines available services; DAK 360 does not infer postal distance or use its legacy 2020 tariff tables as a current quote.</span>
        </div>
      </Card>

      {/* what to do at the counter */}
      <Card className="p-3">
        <p className="flex items-center gap-1.5 text-xs font-bold">
          <Package className="h-4 w-4 text-primary" /> Booking {activeService.title.toLowerCase()} — three simple steps
        </p>
        <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
          {activeService.counterSteps.map((step, i) => (
            <div key={step} className="flex items-start gap-2 rounded-lg border border-border bg-card p-2">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-[9px] font-black text-primary-foreground">{i + 1}</span>
              <p className="text-[11px] leading-4">{step}</p>
            </div>
          ))}
        </div>
        <a href={INDIA_POST_DOMESTIC_TARIFF_URL} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium text-primary hover:underline">
          View India Post domestic tariff source <ExternalLink className="h-3 w-3" />
        </a>
      </Card>
    </div>
  );
}
