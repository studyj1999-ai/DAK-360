"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  MapPin,
  Package,
  Percent,
  Ruler,
  Scale,
  Send,
  ShieldCheck,
  Info,
  Receipt,
  Table2,
  Timer,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  quoteBooking,
  quoteEMO,
  volumetricWeightKg,
  billableWeight,
  BOOKING_SERVICES_META,
  DESTINATION_BANDS,
  EMO_MAX_AMOUNT,
  IMO_MIN_AMOUNT,
  IMO_MAX_AMOUNT,
  PARCEL_SLABS,
  SPEED_PARCEL_SLABS,
  PARCEL_ADDL_PER_KG,
  SPEED_PARCEL_ADDL_PER_KG,
  PARCEL_SERVICE_STANDARDS,
  PARCEL_WALKIN_DISCOUNTS,
  PARCEL_CONTRACT_DISCOUNTS,
  VOLUMETRIC_DIVISOR,
  type BookingServiceId,
  type DestinationBand,
  type ParcelShape,
  type ParcelSlab,
  SPEED_DOC_BANDS,
  type SpeedDocBand,
} from "@/lib/bookingRates";

const DOMESTIC_TARIFF_URL = "https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/domestictariff";
const PARCEL_RETAIL_URL = "https://www.indiapost.gov.in/mail&Parcel/mailproducts/domesticservices/indiapostparcel";
const SPEED_POST_URL = "https://www.indiapost.gov.in/mail&Parcel/mailproducts/premiumservices/speedpostparcel";
const MONEY_REMITTANCE_URL = "https://www.indiapost.gov.in/banking-services/moneyremittance";
const INTERNATIONAL_SERVICES_URL = "https://www.indiapost.gov.in/mail&Parcel/mailproducts/internationalservices";

/* Money transfer sits beside the mail articles — same counter, different family. */
type Selection = BookingServiceId | "emo";

const EMO_AMOUNT_CHIPS = [100, 500, 1000, 2000, 5000, 10000];
const EMO_COUNTER_STEPS = [
  "Fill the eMO form — payee name, full address and the amount",
  "Pay the amount plus commission at the counter",
  "Keep the eMO receipt — the payee can be paid at the door",
];

/* ── The desk rows: every booking type with a price hint on its spine ── */
interface RowMeta {
  id: Selection;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  color: string;
  needsBand: boolean;
  weightChips: number[];
  counterSteps: string[];
  priceHint: string;
  hintCaption?: string;
  isEmo?: boolean;
}

const FLAT_ROWS: RowMeta[] = [
  {
    id: "letter-card",
    title: "Letter Card",
    shortTitle: "Letter Card",
    description: "The folded blue inland card — message and cover in one",
    icon: "📩",
    color: "from-sky-400 to-blue-500",
    needsBand: false,
    weightChips: [],
    counterSteps: [
      "Buy the letter card at the counter",
      "Write inside, fold and seal the flaps",
      "Drop it in the box — no envelope needed",
    ],
    priceHint: "₹2.50",
    hintCaption: "each",
  },
  {
    id: "postcard",
    title: "Post Card",
    shortTitle: "Post Card",
    description: "The open card — the cheapest written word in India",
    icon: "🖼️",
    color: "from-amber-400 to-orange-500",
    needsBand: false,
    weightChips: [],
    counterSteps: [
      "Buy the post card at the counter",
      "Write the message on the reverse",
      "Address side up — the stamp rides there",
    ],
    priceHint: "50 paise",
    hintCaption: "each",
  },
];

const EMO_ROW: RowMeta = {
  id: "emo",
  title: "eMO Money Transfer",
  shortTitle: "eMO",
  description: "Money to any address — up to ₹10,000 per money order",
  icon: "💸",
  color: "from-emerald-500 to-teal-600",
  needsBand: false,
  weightChips: [],
  counterSteps: EMO_COUNTER_STEPS,
  priceHint: "₹1 / ₹20",
  hintCaption: "commission",
  isEmo: true,
};

const PRICE_HINTS: Partial<Record<BookingServiceId, { hint: string; caption: string }>> = {
  letter: { hint: "₹5 / 20 g", caption: "starting at" },
  "book-post": { hint: "₹4 + ₹3 / 50 g", caption: "first + each additional 50 g" },
  "gyan-post": { hint: "₹20", caption: "up to 300 g" },
  parcel: { hint: "from ₹28", caption: "slabs × band" },
  "speed-document": { hint: "from ₹19", caption: "₹47 all-India" },
  "speed-parcel": { hint: "from ₹28", caption: "tracked · POD ₹10" },
};

const SERVICE_META_MAP = new Map(
  BOOKING_SERVICES_META.map((s) => {
    const p = PRICE_HINTS[s.id];
    return [s.id, { ...s, priceHint: p?.hint ?? "", hintCaption: p?.caption }];
  })
);
const FLAT_MAP = new Map(FLAT_ROWS.map((s) => [s.id, s]));

// Logically ordered by postal product family
const DESK_ROWS: RowMeta[] = [
  // 1. Letters & Document Mail
  SERVICE_META_MAP.get("letter")!,
  FLAT_MAP.get("letter-card")!,
  FLAT_MAP.get("postcard")!,
  SERVICE_META_MAP.get("book-post")!,
  SERVICE_META_MAP.get("gyan-post")!,

  // 2. Speed Post Express Priority
  SERVICE_META_MAP.get("speed-document")!,
  SERVICE_META_MAP.get("speed-parcel")!,

  // 3. Regular Parcels
  SERVICE_META_MAP.get("parcel")!,

  // 4. Financial Services
  EMO_ROW,
].filter(Boolean);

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

/* ── One booking type's panel — the rate finder lives right inside it ── */
function BookingTypePanel({ svc }: { svc: RowMeta }) {
  const isEmo = svc.isEmo === true;
  const isFlat = svc.id === "letter-card" || svc.id === "postcard";
  const isParcelFamily = svc.id === "parcel" || svc.id === "speed-parcel";

  const [weightInput, setWeightInput] = useState("");
  const [band, setBand] = useState<DestinationBand>("local");
  const [speedDocBand, setSpeedDocBand] = useState<SpeedDocBand>("local");
  const [withPod, setWithPod] = useState(false);
  const [emoAmountInput, setEmoAmountInput] = useState("");
  const [showTable, setShowTable] = useState(false);
  const [showVolumetric, setShowVolumetric] = useState(false);
  const [parcelShape, setParcelShape] = useState<ParcelShape>("box");
  const [dimL, setDimL] = useState("");
  const [dimB, setDimB] = useState("");
  const [dimH, setDimH] = useState("");
  const [dimD, setDimD] = useState("");

  const weight = Number(weightInput);

  const vol = useMemo(
    () =>
      volumetricWeightKg({
        shape: parcelShape,
        lengthCm: Number(dimL) || undefined,
        breadthCm: Number(dimB) || undefined,
        heightCm: Number(dimH) || undefined,
        diameterCm: Number(dimD) || undefined,
      }),
    [parcelShape, dimL, dimB, dimH, dimD]
  );
  const volActive = isParcelFamily && showVolumetric && vol.volumetricKg !== null;
  const billable = useMemo(
    () => (volActive ? billableWeight(weight, vol.volumetricKg) : null),
    [volActive, weight, vol.volumetricKg]
  );

  const quote = useMemo(() => {
    if (isEmo) return null;
    if (isFlat) return quoteBooking({ service: svc.id as BookingServiceId, weightGrams: 20 });
    const effectiveGrams = volActive && billable ? billable.billableGrams : weight;
    return quoteBooking({
      service: svc.id as BookingServiceId,
      weightGrams: effectiveGrams,
      band: band ?? undefined,
      speedDocBand,
      withPod,
    });
  }, [isEmo, isFlat, svc.id, weight, band, speedDocBand, withPod, volActive, billable]);

  const emoQuote = useMemo(() => (isEmo ? quoteEMO(Number(emoAmountInput)) : null), [isEmo, emoAmountInput]);

  const ready = isFlat || (!isEmo && weight > 0 && (!svc.needsBand || band !== null));
  const parcelTable =
    svc.id === "parcel"
      ? { slabs: PARCEL_SLABS, addl: PARCEL_ADDL_PER_KG }
      : svc.id === "speed-parcel"
      ? { slabs: SPEED_PARCEL_SLABS, addl: SPEED_PARCEL_ADDL_PER_KG }
      : null;

  return (
    <div className="space-y-2.5">
      {/* what it is — one honest line */}
      <p className="text-[10px] leading-4 text-muted-foreground">
        <span className="font-bold text-foreground">{svc.title}: </span>
        {svc.description}.
      </p>

      {/* ── eMO calculator — amount-based, the money counter family ── */}
      {isEmo && emoQuote && (
        <Card className="p-2.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h4 className="text-xs font-bold"><Banknote className="mr-1 inline h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />eMO rate calculator</h4>
            <Badge variant="outline" className="shrink-0 text-[9px]">💸 money counter</Badge>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <div>
              <Label className="text-[11px]"><Banknote className="mr-1 inline h-3 w-3" />Amount to send (₹)</Label>
              <Input
                type="number"
                inputMode="numeric"
                min="1"
                max={EMO_MAX_AMOUNT}
                value={emoAmountInput}
                onChange={(event) => setEmoAmountInput(event.target.value.replace(/[^0-9]/g, ""))}
                placeholder={`Up to ${EMO_MAX_AMOUNT.toLocaleString("en-IN")}`}
                className="mt-1 h-9 text-xs"
              />
              <div className="mt-1.5 flex flex-wrap gap-1">
                {EMO_AMOUNT_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setEmoAmountInput(String(chip))}
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                      emoAmountInput === String(chip)
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-border bg-card text-muted-foreground hover:border-emerald-400"
                    }`}
                  >
                    ₹{chip.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-2.5 text-[10px] leading-4">
              <p className="font-bold text-emerald-700 dark:text-emerald-300">How the commission works</p>
              <p className="mt-1">₹1 for every ₹20 or part thereof — so ₹100 costs ₹5, ₹501 costs ₹26 (26 units).</p>
              <p className="mt-1.5 font-bold">Need to send more?</p>
              <p className="mt-0.5">iMO covers ₹{IMO_MIN_AMOUNT.toLocaleString("en-IN")}–₹{IMO_MAX_AMOUNT.toLocaleString("en-IN")} at a flat ₹100 / ₹110 fee — instant transfer between iMO post offices.</p>
            </div>
          </div>

          <div className="mt-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-2.5">
            {!emoQuote.valid ? (
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold">{emoQuote.methodNote}</p>
                {emoQuote.warnings.map((w) => (
                  <p key={w} className="flex items-start gap-1.5 text-[10px] leading-4 text-amber-700 dark:text-amber-300">
                    <Info className="mt-0.5 h-3 w-3 shrink-0" />
                    <span>{w}</span>
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Sending {rupees(emoQuote.amount)} — {emoQuote.units} × ₹20 unit{emoQuote.units === 1 ? "" : "s"}
                    </div>
                    <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 leading-tight">{rupees(emoQuote.total)}</div>
                    <div className="text-[10px] text-muted-foreground">amount + commission, payable at the counter</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-muted-foreground">commission</div>
                    <div className="text-sm font-black text-foreground">{rupees(emoQuote.commission)}</div>
                    <div className="text-[9px] text-muted-foreground">₹1 per ₹20 or part</div>
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-2 text-[10px] leading-4">
                  <p className="flex items-start gap-1.5">
                    <Receipt className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{emoQuote.methodNote}</span>
                  </p>
                  <p className="mt-1 flex items-start gap-1.5">
                    <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{emoQuote.effectiveNote}</span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* ── the mail-article rate finder — weight (and band) in, rate out ── */}
      {!isEmo && !isFlat && (
        <Card className="p-2.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h4 className="text-xs font-bold">{svc.shortTitle} rate calculator</h4>
            <Badge variant="outline" className="shrink-0 text-[9px]">{svc.icon} live</Badge>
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
                {svc.weightChips.map((chip) => (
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
            {svc.needsBand ? (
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
            ) : svc.id === "speed-document" ? (
              <div>
                <Label className="text-[11px]"><MapPin className="mr-1 inline h-3 w-3" />Delivery distance</Label>
                <div className="mt-1 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {SPEED_DOC_BANDS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSpeedDocBand(b.id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
                        speedDocBand === b.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:border-primary/40"
                      }`}
                    >
                      <div className={`text-[11px] font-bold leading-tight ${speedDocBand === b.id ? "text-primary" : ""}`}>{b.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Proof of Delivery — speed parcel only */}
          {svc.id === "speed-parcel" && (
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

          {/* volumetric weight — advanced mode for the parcel family */}
          {isParcelFamily && (
            <div className="mt-2.5 rounded-lg border border-violet-300/60 bg-violet-50/50 p-2.5 dark:border-violet-900 dark:bg-violet-950/20">
              <button
                type="button"
                onClick={() => setShowVolumetric((open) => !open)}
                className="flex w-full items-center justify-between gap-2 text-left"
              >
                <span className="flex items-center gap-1.5 text-[11px] font-bold">
                  <Ruler className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                  Volumetric weight check
                  <span className="text-[9px] font-semibold text-muted-foreground">— big but light parcels</span>
                </span>
                <span className="text-[9px] font-bold text-violet-600 dark:text-violet-400">{showVolumetric ? "HIDE" : "OPEN"}</span>
              </button>
              {showVolumetric && (
                <div className="mt-2 space-y-2">
                  <p className="text-[10px] leading-4 text-muted-foreground">
                    India Post bills the <span className="font-bold text-foreground">higher</span> of gross and volumetric weight.
                    Volumetric weight = volume ÷ {VOLUMETRIC_DIVISOR} (cm³ per kg).
                  </p>
                  <div className="flex gap-1.5">
                    {([
                      { id: "box" as ParcelShape, label: "Box / cuboid", hint: "L × B × H" },
                      { id: "roll" as ParcelShape, label: "Cylindrical roll", hint: "π × (D÷2)² × H" },
                    ]).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setParcelShape(s.id)}
                        className={`flex-1 rounded-lg border px-2 py-1.5 text-left transition-colors ${
                          parcelShape === s.id
                            ? "border-violet-500 bg-violet-500/10"
                            : "border-border bg-card hover:border-violet-400"
                        }`}
                      >
                        <div className={`text-[11px] font-bold leading-tight ${parcelShape === s.id ? "text-violet-600 dark:text-violet-400" : ""}`}>{s.label}</div>
                        <div className="text-[9px] leading-3 text-muted-foreground">{s.hint}</div>
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                    {parcelShape === "box" ? (
                      <>
                        <div>
                          <Label className="text-[10px]">Length (cm)</Label>
                          <Input inputMode="decimal" min="1" value={dimL} onChange={(e) => setDimL(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="e.g. 40" className="mt-0.5 h-8 text-xs" />
                        </div>
                        <div>
                          <Label className="text-[10px]">Breadth (cm)</Label>
                          <Input inputMode="decimal" min="1" value={dimB} onChange={(e) => setDimB(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="e.g. 30" className="mt-0.5 h-8 text-xs" />
                        </div>
                        <div>
                          <Label className="text-[10px]">Height (cm)</Label>
                          <Input inputMode="decimal" min="1" value={dimH} onChange={(e) => setDimH(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="e.g. 20" className="mt-0.5 h-8 text-xs" />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <Label className="text-[10px]">Outer diameter (cm)</Label>
                          <Input inputMode="decimal" min="1" value={dimD} onChange={(e) => setDimD(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="e.g. 10" className="mt-0.5 h-8 text-xs" />
                        </div>
                        <div>
                          <Label className="text-[10px]">Roll length (cm)</Label>
                          <Input inputMode="decimal" min="1" value={dimH} onChange={(e) => setDimH(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="e.g. 60" className="mt-0.5 h-8 text-xs" />
                        </div>
                      </>
                    )}
                  </div>
                  {vol.volumetricKg !== null && (
                    <div className="rounded-lg border border-violet-300 dark:border-violet-800 bg-card p-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-[10px] text-muted-foreground">{vol.formulaNote}</div>
                        <div className="text-sm font-black text-violet-600 dark:text-violet-400">{vol.volumetricKg.toFixed(2)} kg</div>
                      </div>
                      {billable && (
                        <p className="mt-1 flex items-start gap-1.5 text-[10px] leading-4">
                          {billable.basis === "volumetric" ? (
                            <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-600 dark:text-amber-400" />
                          ) : (
                            <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                          <span>
                            {billable.note}
                            {billable.basis === "volumetric" && " The quote below uses this billable weight."}
                          </span>
                        </p>
                      )}
                      {vol.warnings.map((w) => (
                        <p key={w} className="mt-1 flex items-start gap-1.5 text-[10px] leading-4 text-amber-700 dark:text-amber-300">
                          <Info className="mt-0.5 h-3 w-3 shrink-0" />
                          <span>{w}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ── the result ── */}
          <div className="mt-2.5 rounded-xl border border-primary/25 bg-primary/[0.04] p-2.5">
            {volActive && billable?.basis === "volumetric" && (
              <p className="mb-2 flex items-start gap-1.5 rounded-lg border border-violet-300/70 bg-violet-50/60 px-2 py-1.5 text-[10px] font-semibold leading-4 text-violet-800 dark:border-violet-800 dark:bg-violet-950/30 dark:text-violet-200">
                <Ruler className="mt-0.5 h-3 w-3 shrink-0" />
                <span>Quote uses the billable weight — {billable.billableGrams / 1000} kg volumetric (higher than gross).</span>
              </p>
            )}
            {!ready ? (
              <p className="text-[10px] leading-4 text-muted-foreground">
                Enter the article weight{svc.needsBand ? " and choose the destination band" : ""} — the rate appears here instantly.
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
                    <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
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
                <p className="text-[11px] font-bold">This weight is outside the listed {svc.title.toLowerCase()} range</p>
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
                {showTable ? "Hide" : "View"} the full {svc.title} tariff table (effective 1 Aug 2026)
              </button>
              {showTable && (
                <div className="mt-1.5 rounded-lg border border-border bg-card p-2">
                  <SlabTable slabs={parcelTable.slabs} addlPerKg={parcelTable.addl} activeBand={band} activeWeight={volActive && billable ? billable.billableGrams : weight} />
                  <p className="mt-1.5 text-[9px] leading-3 text-muted-foreground">
                    GST is stated as applicable over these rates; value-added services are charged separately. Source: S.O. 4241(E), Gazette dated 31.07.2026.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* service standards + discounts — official product pages (parcel family) */}
          {(svc.id === "parcel" || svc.id === "speed-parcel") && <ServiceStandardsCard />}
        </Card>
      )}

      {/* ── flat-price rows — the calculator is the price itself ── */}
      {isFlat && quote && (
        <div className="rounded-xl border border-primary/25 bg-primary/[0.04] p-2.5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{quote.slabLabel}</div>
              <div className="text-2xl font-black text-primary leading-tight">{rupees(quote.baseAmount)}</div>
              <div className="text-[10px] text-muted-foreground">verified tariff</div>
            </div>
            <div className="text-[9px] leading-3 text-muted-foreground text-right">
              one flat price —<br />no weight steps
            </div>
          </div>
          <div className="mt-2 rounded-lg border border-border bg-card p-2 text-[10px] leading-4">
            <p className="flex items-start gap-1.5">
              <Receipt className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              <span>{quote.methodNote}</span>
            </p>
            <p className="mt-1 flex items-start gap-1.5">
              <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{quote.effectiveNote}</span>
            </p>
          </div>
        </div>
      )}

      {/* what to do at the counter — compact chips */}
      <div className="flex flex-wrap gap-1.5">
        {svc.counterSteps.map((step, i) => (
          <div key={step} className="flex items-start gap-1.5 rounded-lg border border-border bg-card px-2 py-1.5">
            <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[8px] font-black text-primary-foreground ${svc.isEmo ? "bg-emerald-600" : "bg-primary"}`}>{i + 1}</span>
            <p className="text-[9px] leading-3.5">{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Service standards + discounts — official India Post product pages ── */
function ServiceStandardsCard() {
  const [showLocal, setShowLocal] = useState(false);
  const [showContract, setShowContract] = useState(false);

  return (
    <div className="mt-2 space-y-2">
      {/* delivery clock */}
      <div className="rounded-xl border border-sky-500/25 bg-sky-500/[0.04] p-2.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h4 className="flex items-center gap-1.5 text-xs font-bold">
            <Timer className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            Service Standards — booking to delivery
          </h4>
          <Badge variant="outline" className="shrink-0 text-[9px]">official</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[320px] text-left text-[10px]">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1.5 pr-2 font-bold">Category</th>
                <th className="py-1.5 pr-2 font-bold">Delivery time</th>
              </tr>
            </thead>
            <tbody>
              {PARCEL_SERVICE_STANDARDS.rows.map((row) => (
                <tr key={row.category} className="border-b border-border/60 last:border-0">
                  <td className="py-1.5 pr-2 font-semibold">{row.category}</td>
                  <td className="py-1.5 pr-2 font-black text-sky-700 dark:text-sky-300">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 flex items-start gap-1.5 text-[10px] leading-4 text-amber-700 dark:text-amber-300">
          <Info className="mt-0.5 h-3 w-3 shrink-0" />
          <span>{PARCEL_SERVICE_STANDARDS.branchOfficeNote}</span>
        </p>
        <button
          type="button"
          onClick={() => setShowLocal((open) => !open)}
          className="mt-1.5 flex items-center gap-1 text-[10px] font-bold text-primary hover:underline"
        >
          <ChevronDown className={`h-3 w-3 transition-transform ${showLocal ? "rotate-180" : ""}`} />
          {showLocal ? "Hide" : "What counts as “Local”?"}
        </button>
        <AnimatePresence initial={false}>
          {showLocal && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-1.5 space-y-1 overflow-hidden"
            >
              {PARCEL_SERVICE_STANDARDS.localMeans.map((line, i) => (
                <li key={i} className="flex items-start gap-1.5 rounded-lg border border-border bg-card px-2 py-1.5 text-[10px] leading-4">
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-sky-600 text-[8px] font-black text-white">{i + 1}</span>
                  <span>{line}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* discounts */}
      <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.04] p-2.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h4 className="flex items-center gap-1.5 text-xs font-bold">
            <Percent className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            Discounts on parcel tariffs
          </h4>
          <Badge variant="outline" className="shrink-0 text-[9px]">save more</Badge>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Walk-in customer — daily revenue</p>
        <div className="mt-1 overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-[10px]">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1.5 pr-2 font-bold">Daily bookings</th>
                <th className="py-1.5 pr-2 font-bold">Discount</th>
              </tr>
            </thead>
            <tbody>
              {PARCEL_WALKIN_DISCOUNTS.rows.map((row) => (
                <tr key={row.daily} className="border-b border-border/60 last:border-0">
                  <td className="py-1.5 pr-2 font-semibold">{row.daily}</td>
                  <td className="py-1.5 pr-2 font-black text-emerald-700 dark:text-emerald-300">{row.discount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">{PARCEL_WALKIN_DISCOUNTS.note}</p>
        <button
          type="button"
          onClick={() => setShowContract((open) => !open)}
          className="mt-1.5 flex items-center gap-1 text-[10px] font-bold text-primary hover:underline"
        >
          <ChevronDown className={`h-3 w-3 transition-transform ${showContract ? "rotate-180" : ""}`} />
          {showContract ? "Hide" : "View"} contractual discount structure (01.08.2026)
        </button>
        <AnimatePresence initial={false}>
          {showContract && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-1.5 overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[340px] text-left text-[10px]">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="py-1.5 pr-2 font-bold">Monthly revenue</th>
                      <th className="py-1.5 pr-2 font-bold">Credit</th>
                      <th className="py-1.5 pr-2 font-bold">Advance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PARCEL_CONTRACT_DISCOUNTS.rows.map((row) => (
                      <tr key={row.monthly} className="border-b border-border/60 last:border-0">
                        <td className="py-1.5 pr-2 font-semibold">{row.monthly}</td>
                        <td className="py-1.5 pr-2 font-black text-emerald-700 dark:text-emerald-300">{row.credit}</td>
                        <td className="py-1.5 pr-2 font-black text-emerald-700 dark:text-emerald-300">{row.advance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">{PARCEL_CONTRACT_DISCOUNTS.note}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DeskSectionLabel({ icon: Icon, title, note }: { icon: typeof Send; title: string; note: string }) {
  return (
    <div className="flex items-center gap-1.5 pt-1">
      <Icon className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
      <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{title}</span>
      <div className="h-px flex-1 bg-border" />
      <span className="hidden sm:block text-[9px] text-muted-foreground">{note}</span>
    </div>
  );
}

export default function BookingRateFinder() {
  const [openType, setOpenType] = useState<Selection | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<"all" | "letter" | "speed" | "parcel" | "finance">("all");

  const toggleType = (id: Selection) =>
    setOpenType((cur) => (cur === id ? null : id));

  const filteredRows = useMemo(() => {
    if (categoryFilter === "all") return DESK_ROWS;
    if (categoryFilter === "letter") {
      return DESK_ROWS.filter((r) => ["letter", "letter-card", "postcard", "book-post", "gyan-post"].includes(r.id));
    }
    if (categoryFilter === "speed") {
      return DESK_ROWS.filter((r) => ["speed-document", "speed-parcel"].includes(r.id));
    }
    if (categoryFilter === "parcel") {
      return DESK_ROWS.filter((r) => r.id === "parcel");
    }
    if (categoryFilter === "finance") {
      return DESK_ROWS.filter((r) => r.id === "emo");
    }
    return DESK_ROWS;
  }, [categoryFilter]);

  return (
    <div className="min-w-0 max-w-full space-y-3 overflow-x-hidden">
      <header className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900 dark:bg-sky-950/20">
        <div className="flex items-start gap-2.5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300">
            <Send className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-sm font-black">Booking Rates — what does it cost?</h2>
              <Badge variant="outline" className="h-5 px-1.5 text-[8px]">CALCULATED IN-APP</Badge>
            </div>
            <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
              The pricing side of the desk — nothing else. Every booking type sits below with its own
              rate finder right inside it: tap one, enter the details, and the verified current tariff is
              calculated here in the app, with the full breakdown shown. For what you may post and
              how, use the Send Checker — this page answers the price question only.
            </p>
          </div>
        </div>
      </header>

      {/* ── booking types — each unfolds into its own calculator ── */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <DeskSectionLabel icon={Package} title="Booking categories" note="tap any service to calculate rate" />
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                categoryFilter === "all"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              All ({DESK_ROWS.length})
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter("letter")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                categoryFilter === "letter"
                  ? "bg-sky-600 text-white shadow-sm"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              ✉️ Letters &amp; Cards
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter("speed")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                categoryFilter === "speed"
                  ? "bg-amber-600 text-white shadow-sm"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              ⚡ Speed Post
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter("parcel")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                categoryFilter === "parcel"
                  ? "bg-violet-600 text-white shadow-sm"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              📦 Parcel
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter("finance")}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                categoryFilter === "finance"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              💸 eMO Transfer
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        {filteredRows.map((svc) => {
          const isOpen = openType === svc.id;
          return (
            <div key={svc.id} className={`overflow-hidden rounded-xl border transition-colors ${isOpen ? "border-primary/40 bg-primary/[0.03]" : "border-border bg-card"}`}>
              <button
                type="button"
                onClick={() => toggleType(svc.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2.5 p-2.5 text-left transition-colors hover:bg-muted/40"
              >
                <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-base text-white shadow-sm ${svc.color}`}>
                  {svc.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold leading-tight">{svc.title}</div>
                  <div className="mt-0.5 truncate text-[9px] leading-3 text-muted-foreground">{svc.description}</div>
                </div>
                {/* the price on the spine — one glance, like the savings rows
                    carry their rate on the right */}
                <div className="max-w-[104px] shrink-0 text-right">
                  <p className="truncate text-[10px] font-black leading-4 text-primary tabular-nums">{svc.priceHint}</p>
                  <p className="truncate text-[8px] leading-3 text-muted-foreground">{svc.hintCaption ?? "starting at"}</p>
                </div>
                <ChevronDown className={`h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="border-t border-border/60 p-2.5">
                      <BookingTypePanel svc={svc} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* ── send rules live elsewhere now ──
          The item list, the prohibited list, the international 2026 change and
          the post-office finder moved to the Send Checker page, so this tool
          answers only the price question and the Send Checker answers only the
          rules question. See business/SendDesk.tsx. */}

      {/* reference sources — secondary, not the action */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-[10px] text-muted-foreground">
        <span className="font-bold">Reference sources:</span>
        <a href={DOMESTIC_TARIFF_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Domestic Tariff <ExternalLink className="h-2.5 w-2.5" /></a>
        <a href={PARCEL_RETAIL_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">India Post Parcel <ExternalLink className="h-2.5 w-2.5" /></a>
        <a href={SPEED_POST_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Speed Post <ExternalLink className="h-2.5 w-2.5" /></a>
        <a href={MONEY_REMITTANCE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Money Remittance <ExternalLink className="h-2.5 w-2.5" /></a>
        <a href={INTERNATIONAL_SERVICES_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">International Services <ExternalLink className="h-2.5 w-2.5" /></a>
      </div>
    </div>
  );
}
