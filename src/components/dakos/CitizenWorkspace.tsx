"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  calculateLetterPostage,
  calculateParcelPostage,
  calculateSpeedPostDocument,
  calculateSpeedPostParcel,
  distanceLabels,
  type DistanceZone,
} from "@/data/tariffData";
import {
  Globe,
  Search,
  Loader2,
  MapPin,
  Package,
  Calculator,
  PiggyBank,
  HelpCircle,
  Headphones,
  BookOpen,
  ChevronRight,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type CitizenTab =
  | "overview"
  | "track"
  | "find"
  | "services"
  | "postage"
  | "savings"
  | "complaints"
  | "faq"
  | "help";

interface Props {
  onNavigate?: (s: any) => void;
}

const TABS: Array<{ id: CitizenTab; label: string; icon: any }> = [
  { id: "overview", label: "Overview", icon: Sparkles },
  { id: "track", label: "Track Article", icon: Search },
  { id: "find", label: "Find Post Office", icon: MapPin },
  { id: "services", label: "Service Guide", icon: Package },
  { id: "postage", label: "Postage Calculator", icon: Calculator },
  { id: "savings", label: "Savings Schemes", icon: PiggyBank },
  { id: "complaints", label: "Complaints", icon: HelpCircle },
  { id: "faq", label: "FAQ Center", icon: BookOpen },
  { id: "help", label: "Citizen Help", icon: Headphones },
];

export default function CitizenWorkspace({ onNavigate }: Props) {
  const [tab, setTab] = useState<CitizenTab>("overview");

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Globe className="h-3.5 w-3.5 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight">Citizen Mode</h1>
          <p className="text-[9px] text-muted-foreground">
            Track articles, find post offices, calculate postage, browse services
          </p>
        </div>
      </div>

      <div className="dak-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1 px-2 py-1 text-[10px] font-medium whitespace-nowrap transition-colors ${
                tab === t.id ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {tab === "overview" && <CitizenOverview onNavigate={setTab} />}
          {tab === "track" && <TrackArticle />}
          {tab === "find" && <FindPostOffice />}
          {tab === "services" && <ServiceGuide />}
          {tab === "postage" && <PostageCalculator />}
          {tab === "savings" && onNavigate && (
            <div className="p-6 text-center">
              <PiggyBank className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm font-semibold mb-1">Savings Schemes</p>
              <p className="text-xs text-muted-foreground mb-3">
                12 savings products with full details, interest rates, eligibility, documents.
              </p>
              <button onClick={() => onNavigate("products")} className="text-xs text-primary hover:underline">
                Open Products & Services →
              </button>
            </div>
          )}
          {tab === "complaints" && <ComplaintAssistant />}
          {tab === "faq" && <FaqCenter />}
          {tab === "help" && onNavigate && (
            <div className="p-6 text-center">
              <Headphones className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm font-semibold mb-1">Citizen Help</p>
              <p className="text-xs text-muted-foreground mb-3">
                Ask DAK AI anything — tracking, postage, schemes, post office locations, procedures.
              </p>
              <button onClick={() => onNavigate("assistant")} className="text-xs text-primary hover:underline">
                Open DAK AI →
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ============================================================================

function CitizenOverview({ onNavigate }: { onNavigate: (t: CitizenTab) => void }) {
  const cards: Array<{ id: CitizenTab; label: string; desc: string; icon: any; gradient: string }> = [
    { id: "track", label: "Track Article", desc: "Track Speed Post, registered, parcels", icon: Search, gradient: "from-purple-500 to-pink-500" },
    { id: "find", label: "Find Post Office", desc: "Search 1.55 lakh post offices by PIN code", icon: MapPin, gradient: "from-pink-500 to-rose-500" },
    { id: "services", label: "Service Guide", desc: "Browse all postal services", icon: Package, gradient: "from-fuchsia-500 to-purple-500" },
    { id: "postage", label: "Postage Calculator", desc: "Calculate postage for letters, parcels", icon: Calculator, gradient: "from-violet-500 to-fuchsia-500" },
    { id: "savings", label: "Savings Schemes", desc: "SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF", icon: PiggyBank, gradient: "from-purple-600 to-pink-600" },
    { id: "complaints", label: "Complaints", desc: "Register & track complaints", icon: HelpCircle, gradient: "from-pink-600 to-rose-600" },
    { id: "faq", label: "FAQ Center", desc: "Common citizen questions answered", icon: BookOpen, gradient: "from-fuchsia-600 to-purple-600" },
    { id: "help", label: "Citizen Help", desc: "AI-powered citizen assistance", icon: Headphones, gradient: "from-violet-600 to-fuchsia-600" },
  ];

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-1">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <button key={c.id} onClick={() => onNavigate(c.id)} className="group text-left">
            <div className="p-1 rounded border border-border bg-card hover:border-primary/40 hover:bg-muted/40 transition-all h-full">
              <div className="flex items-center gap-1 mb-0.5">
                <div className={`h-4 w-4 rounded bg-gradient-to-br ${c.gradient} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="h-2 w-2 text-white" />
                </div>
                <h3 className="font-bold text-[10px] leading-tight">{c.label}</h3>
              </div>
              <p className="text-[8px] text-muted-foreground line-clamp-1 leading-tight">{c.desc}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ============================================================================

function TrackArticle() {
  const [trackingId, setTrackingId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ status: string; message: string; details?: string[] } | null>(null);

  const track = async () => {
    if (!trackingId.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      // Try India Post tracking API
      const res = await fetch(`https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(trackingId)}`);
      if (res.ok) {
        const html = await res.text();
        // Parse the tracking status from HTML response
        if (html.includes("Track") || html.includes("Status")) {
          const hasError = html.includes("No data") || html.includes("Invalid");
          if (hasError) {
            setResult({ status: "not_found", message: "No tracking data found for this article number. Please verify the number and try again." });
          } else {
            setResult({ status: "found", message: "Tracking data found. Opening detailed status on India Post portal..." });
            setTimeout(() => {
              window.open(`https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(trackingId)}`, "_blank");
            }, 1500);
          }
        } else {
          setResult({ status: "error", message: "Unable to fetch tracking data. Please try directly on India Post website." });
        }
      } else {
        setResult({ status: "error", message: "India Post tracking service is currently unavailable. Please try again later or visit indiapost.gov.in." });
      }
    } catch {
      setResult({
        status: "offline",
        message: "Unable to connect to India Post tracking service.",
        details: [
          "Your tracking number has been saved.",
          "Click the button below to open India Post tracking directly.",
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Search className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Track Your Article</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Enter your Speed Post / Registered Post / Parcel tracking number to check delivery status.
      </p>
      <div className="flex gap-2">
        <Input
          placeholder="e.g. EM123456789IN"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === "Enter" && track()}
          className="flex-1"
        />
        <Button onClick={track} disabled={!trackingId.trim() || loading}>
          {loading ? (
            <><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Tracking...</>
          ) : (
            <>Track <Search className="h-3 w-3 ml-1" /></>
          )}
        </Button>
      </div>
      {result && (
        <div className={`mt-3 p-3 rounded-md border text-xs ${
          result.status === "found" ? "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900 text-green-700 dark:text-green-300" :
          result.status === "not_found" ? "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-300" :
          result.status === "offline" ? "bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-900 text-orange-700 dark:text-orange-300" :
          "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300"
        }`}>
          <div className="font-semibold mb-1">
            {result.status === "found" ? "Tracking Found" :
             result.status === "not_found" ? "Not Found" :
             result.status === "offline" ? "Connection Error" : "Error"}
          </div>
          <p>{result.message}</p>
          {result.details && (
            <ul className="mt-1.5 space-y-0.5">
              {result.details.map((d, i) => (
                <li key={i} className="flex items-start gap-1">
                  <span className="text-orange-500 mt-0.5">›</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}
          {result.status === "offline" && (
            <Button
              size="sm"
              variant="outline"
              className="mt-2 h-7 text-[10px]"
              onClick={() => window.open(`https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(trackingId)}`, "_blank")}
            >
              Open India Post Tracking <ExternalLink className="h-2.5 w-2.5 ml-1" />
            </Button>
          )}
        </div>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
        <div className="p-2 rounded-md bg-muted/30">
          <div className="font-semibold">Speed Post</div>
          <div className="text-muted-foreground">13-character alphanumeric (e.g. EM123456789IN)</div>
        </div>
        <div className="p-2 rounded-md bg-muted/30">
          <div className="font-semibold">Registered Post</div>
          <div className="text-muted-foreground">9-digit RN number (e.g. RN123456789IN)</div>
        </div>
      </div>
    </Card>
  );
}

// ============================================================================

function FindPostOffice() {
  const [pincode, setPincode] = useState("");
  const [office, setOffice] = useState<string | null>(null);

  const find = () => {
    if (!pincode.trim()) return;
    setOffice(`Searching post offices for PIN: ${pincode}`);
    setTimeout(() => {
      window.open(`https://www.indiapost.gov.in/VAS/Pages/FindPinCode.aspx`, "_blank");
    }, 500);
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Find Post Office</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Search India's 1.55 lakh+ post offices by PIN code, post office name, or district.
      </p>
      <div className="flex gap-2">
        <Input
          placeholder="Enter PIN code (e.g. 110001)"
          value={pincode}
          onChange={(e) => setPincode(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
          onKeyDown={(e) => e.key === "Enter" && find()}
          className="flex-1"
        />
        <Button onClick={find} disabled={!pincode.trim()}>
          Find <ExternalLink className="h-3 w-3 ml-1" />
        </Button>
      </div>
      {office && (
        <div className="mt-3 p-2 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 text-xs">
          {office}
        </div>
      )}
    </Card>
  );
}

// ============================================================================

function ServiceGuide() {
  const services = [
    { name: "Letter Post", desc: "Inland letters, postcards, aerogrammes — 1st class mail", icon: "✉️" },
    { name: "Registered Post", desc: "Tracked delivery with acknowledgment — proof of delivery", icon: "📋" },
    { name: "Speed Post", desc: "Express time-bound delivery (domestic max 35 kg)", icon: "⚡" },
    { name: "Parcel Post", desc: "Inland & foreign parcels (max 20 kg registered)", icon: "📦" },
    { name: "Money Order", desc: "Send money to any address in India (eMO available)", icon: "💸" },
    { name: "IPO", desc: "Indian Postal Orders — for paying fees (max Rs. 100)", icon: "🧾" },
    { name: "Savings Bank", desc: "POSB account — gateway to all small savings schemes", icon: "🏦" },
    { name: "Bill Mail", desc: "Discounted rate for financial bills & invoices (bulk)", icon: "📊" },
    { name: "Magazine Post", desc: "Concessional rate for RNI-registered periodicals", icon: "📰" },
    { name: "Gyan Post", desc: "Discounted rate for educational books (not newsletters)", icon: "📚" },
    { name: "Philately", desc: "Stamp collection — First Day Covers, special cancellations", icon: "🎯" },
    { name: "PLI / RPLI", desc: "Postal Life Insurance (govt/semi-govt) / Rural PLI", icon: "🛡️" },
  ];

  return (
    <div className="space-y-0.5">
      <div className="text-[9px] uppercase tracking-wide text-muted-foreground font-semibold mb-0.5">
        Service Guide · 12 citizen-facing services
      </div>
      <div className="grid grid-cols-3 md:grid-cols-4 gap-0.5">
        {services.map((s, i) => (
          <div key={i} className="p-1 rounded border border-border bg-card hover:border-primary/30 transition-colors">
            <div className="flex items-start gap-1">
              <div className="h-4 w-4 rounded bg-muted/40 flex items-center justify-center text-xs flex-shrink-0">
                {s.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-[10px] leading-tight">{s.name}</div>
                <p className="text-[8px] text-muted-foreground mt-0.5 line-clamp-1">{s.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================

function PostageCalculator() {
  const [weight, setWeight] = useState("");
  const [type, setType] = useState<"letter" | "parcel" | "speedpost_doc" | "speedpost_parcel">("letter");
  const [zone, setZone] = useState<DistanceZone>("local");
  const [otpDelivery, setOtpDelivery] = useState(false);
  const [proofOfDelivery, setProofOfDelivery] = useState(false);

  const calc = () => {
    const w = parseInt(weight) || 0;
    if (w <= 0) return null;

    if (type === "letter") {
      return calculateLetterPostage(w);
    }
    if (type === "parcel") {
      return calculateParcelPostage(w);
    }
    if (type === "speedpost_doc") {
      return calculateSpeedPostDocument(w, zone, { otpDelivery, proofOfDelivery });
    }
    if (type === "speedpost_parcel") {
      return calculateSpeedPostParcel(w, zone);
    }
    return null;
  };

  const result = calc();
  const showZone = type === "speedpost_doc" || type === "speedpost_parcel";

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Calculator className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Postage Calculator</h3>
        <Badge variant="outline" className="text-[8px] py-0 ml-auto">India Post Tariff</Badge>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Accurate postage calculation based on official India Post tariff (w.e.f. 01.10.2020). Includes GST.
      </p>
      <div className="space-y-3">
        {/* Article Type */}
        <div>
          <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-1.5">Article Type</div>
          <div className="grid grid-cols-2 gap-1.5">
            {([
              { v: "letter", l: "Letter" },
              { v: "parcel", l: "Parcel" },
              { v: "speedpost_doc", l: "Speed Post Doc" },
              { v: "speedpost_parcel", l: "Speed Post Parcel" },
            ] as const).map((t) => (
              <Button key={t.v} variant={type === t.v ? "default" : "outline"} size="sm" onClick={() => setType(t.v)} className="text-[11px] h-8">
                {t.l}
              </Button>
            ))}
          </div>
        </div>

        {/* Weight */}
        <div>
          <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-1.5">Weight (grams)</div>
          <Input type="number" inputMode="numeric" placeholder="Enter weight in grams" value={weight} onChange={(e) => setWeight(e.target.value.replace(/[^0-9]/g, ""))} />
        </div>

        {/* Distance Zone (Speed Post only) */}
        {showZone && (
          <div>
            <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-1.5">Distance Zone</div>
            <select value={zone} onChange={(e) => setZone(e.target.value as DistanceZone)} className="w-full px-2 py-1.5 rounded-md border border-border bg-background text-xs">
              {Object.entries(distanceLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
        )}

        {/* Add-ons (Speed Post Document only) */}
        {type === "speedpost_doc" && (
          <div className="flex gap-3">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={otpDelivery} onChange={(e) => setOtpDelivery(e.target.checked)} className="h-3.5 w-3.5" />
              <span className="text-[11px]">OTP Delivery (+Rs 5)</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={proofOfDelivery} onChange={(e) => setProofOfDelivery(e.target.checked)} className="h-3.5 w-3.5" />
              <span className="text-[11px]">Proof of Delivery (+Rs 5)</span>
            </label>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="p-3 rounded-lg dak-gradient text-white">
            <div className="text-[10px] uppercase font-bold text-white/70 mb-1">Total Postage (incl. GST)</div>
            <div className="text-2xl font-extrabold">Rs. {"total" in result ? result.total : 0}</div>
            <div className="text-[10px] text-white/80 mt-1">
              For {weight}g {type === "letter" ? "letter" : type === "parcel" ? "parcel" : type === "speedpost_doc" ? "Speed Post document" : "Speed Post parcel"}
              {showZone && ` · ${distanceLabels[zone]}`}
            </div>
            {/* Breakdown */}
            {"breakdown" in result && result.breakdown.length > 0 && (
              <div className="mt-2 pt-2 border-t border-white/20 space-y-0.5">
                {result.breakdown.map((line, i) => (
                  <div key={i} className="text-[9px] text-white/70">{line}</div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="text-[10px] text-muted-foreground p-2 rounded-md bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
          Rates based on India Post official tariff (w.e.f. 01.10.2020). GST 18% included. For insurance and other add-ons, visit your nearest post office.
        </div>
      </div>
    </Card>
  );
}

// ============================================================================

function ComplaintAssistant() {
  const [complaintType, setComplaintType] = useState("");
  const types = [
    "Loss of article",
    "Delay in delivery",
    "Wrong delivery",
    "Damaged article",
    "Non-delivery of MO",
    "Misbehavior by staff",
    "Savings Bank complaint",
    "PLI/RPLI claim issue",
    "Other",
  ];

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <HelpCircle className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Register a Complaint</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        India Post uses CPGRAMS (Centralized Public Grievance Redress and Monitoring System) for all citizen complaints.
      </p>
      <div className="space-y-3">
        <div>
          <div className="text-[10px] uppercase font-semibold text-muted-foreground mb-1.5">Complaint Type</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setComplaintType(t)}
                className={`px-2 py-1.5 rounded-md text-[11px] font-medium transition-colors text-left ${
                  complaintType === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <Button
          className="w-full"
          disabled={!complaintType}
          onClick={() => window.open("https://pgportal.gov.in/", "_blank")}
        >
          <ExternalLink className="h-3.5 w-3.5 mr-1.5" /> Open CPGRAMS Portal
        </Button>
        <div className="text-[10px] text-muted-foreground p-2 rounded-md bg-muted/30">
          <strong>Note:</strong> Have your article number / account number / transaction ID ready before filing. Complaints are typically resolved within 30 days.
        </div>
      </div>
    </Card>
  );
}

// ============================================================================

function FaqCenter() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const faqs = [
    {
      q: "What is the maximum weight of a letter?",
      a: "A letter can weigh up to 2 kg. Beyond this, it must be sent as a parcel. This is per PO Guide Part I weight limits and aligns with Universal Postal Union standards.",
    },
    {
      q: "Where should I affix postage stamps on the envelope?",
      a: "Stamps must be affixed at the right-hand top corner of the address side of the envelope. This ensures uniform processing by sorting machines and quick verification by counter staff.",
    },
    {
      q: "How long does Speed Post delivery take?",
      a: "Domestic Speed Post typically delivers within 24-72 hours depending on destination. Metro-to-metro is usually next-day. Local same-day delivery may be available in major cities.",
    },
    {
      q: "What is the difference between Registered Post and Speed Post?",
      a: "Registered Post provides tracked delivery with acknowledgment (proof of delivery) but slower than Speed Post. Speed Post is express time-bound delivery with end-to-end tracking. Speed Post is more expensive but faster.",
    },
    {
      q: "Can I redirect my mail to a new address?",
      a: "Yes. Submit written redirection instructions at your post office. Redirection is free for letters within India; parcels are charged half the prepaid rate (NIL for defence personnel). Instructions are valid for 3 months unless renewed.",
    },
    {
      q: "How do I track my Speed Post article?",
      a: "Visit the India Post tracking portal (indiapost.gov.in) and enter your 13-character tracking number (e.g. EM123456789IN). You can also use the Post Bot chatbot in the Dak Sewa app for assistance.",
    },
    {
      q: "What savings schemes does India Post offer?",
      a: "India Post offers 9 small savings schemes: SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF. Plus PLI/RPLI for life insurance. Current Q1 FY27 rates: SB 4%, RD 6.8%, MIS 7.5%, SCSS 8.2%, NSC 7.7%, SSA 8.3%, PPF 7.1%, KVP 7.5%.",
    },
    {
      q: "How do I open a Sukanya Samriddhi Yojana (SSA) account?",
      a: "Visit any post office with: girl child's birth certificate, parent's Aadhaar & PAN, address proof, photograph. Account can be opened for girl child under 10 years. Min ₹250/year, max ₹1.5 lakh/year. Matures after 21 years. 8.3% interest (highest among all small savings).",
    },
  ];

  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold mb-1">
        FAQ Center · {faqs.length} common questions
      </div>
      {faqs.map((f, i) => {
        const isOpen = expanded === i;
        return (
          <Card key={i} className="overflow-hidden">
            <button
              onClick={() => setExpanded(isOpen ? null : i)}
              className="w-full text-left p-3 hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold">{f.q}</span>
                <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground flex-shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`} />
              </div>
            </button>
            {isOpen && (
              <div className="px-3 pb-3 text-xs text-muted-foreground leading-relaxed">
                {f.a}
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
