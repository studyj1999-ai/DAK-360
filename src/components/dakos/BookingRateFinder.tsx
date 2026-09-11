"use client";

import { useMemo, useState } from "react";
import { ExternalLink, MapPin, Package, Scale, Send, ShieldCheck, Info, Receipt, Table2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PostOfficeLookup } from "./CitizenWorkspace";
import {
  quoteBooking,
  BOOKING_SERVICES_META,
  DESTINATION_BANDS,
  PARCEL_SLABS,
  SPEED_PARCEL_SLABS,
  PARCEL_ADDL_PER_KG,
  SPEED_PARCEL_ADDL_PER_KG,
  type BookingServiceId,
  type DestinationBand,
  type ParcelSlab,
} from "@/lib/bookingRates";

const DOMESTIC_TARIFF_URL = "https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff";
const PARCEL_RETAIL_URL = "https://www.indiapost.gov.in/mailproducts/domesticservices/indiapostparcel";
const SPEED_POST_URL = "https://www.indiapost.gov.in/mailproducts/premiumservices/speedpostparcel";

const rupees = (n: number) =>
  `₹${n.toLocaleString("en-IN", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;

function SlabTable({
  slabs,
  addlPerKg,
  activeBand,
  activeWeight,
}: {
  slabs: ParcelSlab[];
  addlPerKg: Record<DestinationBand, number>;
  activeBand: DestinationBand | null;
  activeWeight: number;
}) {
  const keyOf: Record<DestinationBand, "local" | "withinState" | "zoneMetro" | "otherStates"> = {
    local: "local",
    "within-state": "withinState",
    "zone-metro": "zoneMetro",
    "other-states": "otherStates",
  };
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[430px] text-left text-[10px]">
        <thead>
          <tr className="border-b border-border text-muted-foreground">
            <th className="py-1.5 pr-2 font-bold">Weight slab</th>
            {DESTINATION_BANDS.map((b) => (
              <th key={b.id} className={`py-1.5 pr-2 font-bold ${activeBand === b.id ? "text-primary" : ""}`}>
                {b.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slabs.map((s) => {
            const isActive = activeWeight > 0 && activeWeight <= s.maxGrams && (!slabs.find((x) => x.maxGrams < s.maxGrams && activeWeight <= x.maxGrams));
            return (
              <tr key={s.maxGrams} className={`border-b border-border/50 ${isActive ? "bg-primary/5 font-bold" : ""}`}>
                <td className="py-1.5 pr-2">{s.label}</td>
                {DESTINATION_BANDS.map((b) => (
                  <td key={b.id} className={`py-1.5 pr-2 ${activeBand === b.id ? "text-foreground" : "text-muted-foreground"}`}>
                    {rupees(s[keyOf[b.id]])}
                  </td>
                ))}
              </tr>
            );
          })}
          <tr className="text-muted-foreground">
            <td className="py-1.5 pr-2">Each addl. 1 kg after 5 kg</td>
            {DESTINATION_BANDS.map((b) => (
              <td key={b.id} className="py-1.5 pr-2">
                {rupees(addlPerKg[b.id])}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function BookingRateFinder() {
  const [service, setService] = useState<BookingServiceId>("letter");
  const [weightInput, setWeightInput] = useState("");
  const [band, setBand] = useState<DestinationBand | null>(null);
  const [localDelivery, setLocalDelivery] = useState(true);
  const [withPod, setWithPod] = useState(false);
  const [showOfficeLookup, setShowOfficeLookup] = useState(false);
  const [showTable, setShowTable] = useState(false);

  const activeService = BOOKING_SERVICES_META.find((item) => item.id === service)!;
  const weight = Number(weightInput);

  const quote = useMemo(
    () =>
      quoteBooking({
        service,
        weightGrams: weight,
        band: band ?? undefined,
        localDelivery,
        withPod,
      }),
    [service, weight, band, localDelivery, withPod]
  );

  const needsBand = activeService.needsBand;
  const ready = weight > 0 && (!needsBand || band !== null);
  const parcelTable = service === "parcel" ? { slabs: PARCEL_SLABS, addl: PARCEL_ADDL_PER_KG } : service === "speed-parcel" ? { slabs: SPEED_PARCEL_SLABS, addl: SPEED_PARCEL_ADDL_PER_KG } : null;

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
              <Badge variant="outline" className="h-5 px-1.5 text-[8px]">CALCULATED IN-APP</Badge>
            </div>
            <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
              Pick an article, enter the weight and destination band — the verified current tariff is
              calculated here in the app, with the full breakdown shown. The post-office finder sits
              at the end, next to the counter steps.
            </p>
          </div>
        </div>
      </header>

      {/* service picker — the flow starts here: article → weight → destination → rate */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {BOOKING_SERVICES_META.map((item) => (
          <button key={item.id} type="button" onClick={() => setService(item.id)} className="text-left">
            <Card className={`h-full p-2.5 transition-all ${service === item.id ? "ring-2 ring-primary/40 border-primary/40" : "dak-card-hover"}`}>
              <div className={`mb-1 grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br text-base text-white ${item.color}`}>{item.icon}</div>
              <div className="text-xs font-bold leading-tight">{item.shortTitle}</div>
              <div className="mt-0.5 text-[9px] leading-3 text-muted-foreground line-clamp-2">{item.description}</div>
            </Card>
          </button>
        ))}
      </div>

      {/* rate calculator — computes in the app, live */}
      <Card className="p-3">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold">{activeService.title} rate calculator</h3>
            <p className="text-[10px] text-muted-foreground">The amount updates as you type — no external page needed.</p>
          </div>
          <Badge variant="outline" className="shrink-0 text-[9px]">{activeService.icon} Selected</Badge>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <div>
            <Label className="text-[11px]"><Scale className="mr-1 inline h-3 w-3" />Weight (grams)</Label>
            <Input
              type="number"
              inputMode="numeric"
              min="1"
              value={weightInput}
              onChange={(event) => setWeightInput(event.target.value.replace(/[^0-9.]/g, ""))}
              placeholder="Enter weight"
              className="mt-1 h-9 text-xs"
            />
            <div className="mt-1.5 flex flex-wrap gap-1">
              {activeService.weightChips.map((chip) => (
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

          {/* destination selector */}
          {needsBand ? (
            <div>
              <Label className="text-[11px]"><MapPin className="mr-1 inline h-3 w-3" />Destination band</Label>
              <div className="mt-1 grid grid-cols-2 gap-1.5">
                {DESTINATION_BANDS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBand(b.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
                      band === b.id
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <div className={`text-[11px] font-bold leading-tight ${band === b.id ? "text-primary" : ""}`}>{b.label}</div>
                    <div className="text-[9px] leading-3 text-muted-foreground">{b.hint}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : service === "speed-document" ? (
            <div>
              <Label className="text-[11px]"><MapPin className="mr-1 inline h-3 w-3" />Delivery distance</Label>
              <div className="mt-1 grid grid-cols-2 gap-1.5">
                {[
                  { id: true, label: "Local", hint: "Within the same city" },
                  { id: false, label: "Across India", hint: "Any destination nationwide" },
                ].map((opt) => (
                  <button
                    key={String(opt.id)}
                    type="button"
                    onClick={() => setLocalDelivery(opt.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
                      localDelivery === opt.id
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/40"
                    }`}
                  >
                    <div className={`text-[11px] font-bold leading-tight ${localDelivery === opt.id ? "text-primary" : ""}`}>{opt.label}</div>
                    <div className="text-[9px] leading-3 text-muted-foreground">{opt.hint}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Proof of Delivery — speed parcel only */}
        {service === "speed-parcel" && (
          <label className="mt-2.5 flex cursor-pointer items-start gap-2 rounded-lg border border-border bg-muted/30 p-2.5">
            <input
              type="checkbox"
              checked={withPod}
              onChange={(event) => setWithPod(event.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 accent-primary"
            />
            <span className="text-[11px] leading-4">
              <span className="font-bold">Add Proof of Delivery (₹10 per article)</span>
              <span className="block text-[10px] text-muted-foreground">Signed delivery confirmation, charged in addition to Speed Post charges.</span>
            </span>
          </label>
        )}

        {/* ── the result ── */}
        <div className="mt-3 rounded-xl border border-primary/25 bg-primary/[0.04] p-3">
          {!ready ? (
            <p className="text-[10px] leading-4 text-muted-foreground">
              Enter the article weight{needsBand ? " and choose the destination band" : ""} — the rate appears here instantly.
            </p>
          ) : quote && quote.baseAmount > 0 ? (
            <div className="space-y-2">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {quote.slabLabel}
                  </div>
                  <div className="text-2xl font-black text-primary leading-tight">{rupees(quote.baseAmount)}</div>
                  <div className="text-[10px] text-muted-foreground">verified tariff</div>
                </div>
                {quote.totalWithGst !== null && (
                  <div className="text-right">
                    <div className="text-[10px] text-muted-foreground">
                      + GST 18% {quote.podFee ? "+ POD ₹10 " : ""}= <span className="text-sm font-black text-foreground">{rupees(quote.totalWithGst)}</span>
                    </div>
                    <div className="text-[9px] text-muted-foreground">indicative payable</div>
                  </div>
                )}
              </div>

              <div className="rounded-lg border border-border bg-card p-2 text-[10px] leading-4">
                <p className="flex items-start gap-1.5">
                  <Receipt className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                  <span>{quote.methodNote}</span>
                </p>
                <p className="mt-1 flex items-start gap-1.5">
                  <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                  <span>{quote.effectiveNote}</span>
                </p>
                {quote.warnings.map((w) => (
                  <p key={w} className="mt-1 flex items-start gap-1.5 text-amber-700 dark:text-amber-300">
                    <Info className="mt-0.5 h-3 w-3 shrink-0" />
                    <span>{w}</span>
                  </p>
                ))}
              </div>
            </div>
          ) : quote ? (
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold">This weight is outside the listed {activeService.title.toLowerCase()} range</p>
              {quote.warnings.map((w) => (
                <p key={w} className="flex items-start gap-1.5 text-[10px] leading-4 text-amber-700 dark:text-amber-300">
                  <Info className="mt-0.5 h-3 w-3 shrink-0" />
                  <span>{w}</span>
                </p>
              ))}
              <p className="text-[10px] leading-4 text-muted-foreground">{quote.methodNote}</p>
            </div>
          ) : (
            <p className="text-[10px] leading-4 text-muted-foreground">Enter a valid weight to see the rate.</p>
          )}
        </div>

        {/* full tariff table for the parcel family */}
        {parcelTable && (
          <div className="mt-2">
            <button
              type="button"
              onClick={() => setShowTable((open) => !open)}
              className="flex items-center gap-1.5 text-[10px] font-bold text-primary hover:underline"
            >
              <Table2 className="h-3.5 w-3.5" />
              {showTable ? "Hide" : "View"} the full {activeService.title} tariff table (effective 1 Aug 2026)
            </button>
            {showTable && (
              <div className="mt-1.5 rounded-lg border border-border bg-card p-2">
                <SlabTable slabs={parcelTable.slabs} addlPerKg={parcelTable.addl} activeBand={band} activeWeight={weight} />
                <p className="mt-1.5 text-[9px] leading-3 text-muted-foreground">
                  GST is stated as applicable over these rates; value-added services are charged separately. Source: S.O. 4241(E), Gazette dated 31.07.2026.
                </p>
              </div>
            )}
          </div>
        )}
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
      </Card>

      {/* post office finder — secondary, after the rate: where to actually go */}
      <Card className="p-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-bold">Heading to the counter? Find your post office</p>
            <p className="text-[9px] leading-3 text-muted-foreground">Search a PIN or place after checking the rate. Lookup information does not set a tariff zone or rate.</p>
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

      {/* reference sources — secondary, not the action */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-[10px] text-muted-foreground">
        <span className="font-bold">Reference sources:</span>
        <a href={DOMESTIC_TARIFF_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Domestic Tariff <ExternalLink className="h-2.5 w-2.5" /></a>
        <a href={PARCEL_RETAIL_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">India Post Parcel <ExternalLink className="h-2.5 w-2.5" /></a>
        <a href={SPEED_POST_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Speed Post <ExternalLink className="h-2.5 w-2.5" /></a>
      </div>
    </div>
  );
}
