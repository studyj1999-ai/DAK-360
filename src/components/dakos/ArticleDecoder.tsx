"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ScanSearch, AlertTriangle, CheckCircle2, ExternalLink, Info, Timer, Ban,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/* Article Decoder — read any India Post article number like a clerk.
 * UPU S10 structure: 2-letter service prefix + 9 digits + 2-letter
 * country code. Our own presentation of the official numbering plan,
 * with honest indicative delivery windows and a handoff to the
 * official tracking portal. */

const TRACK_URL = (n: string) =>
  `https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(n)}`;

interface ServiceProfile {
  family: string;
  gradient: string;
  window: string;
  note: string;
}

const PREFIX_MAP: Record<string, ServiceProfile> = {
  EE: { family: "Speed Post (EMS)", gradient: "from-red-500 to-orange-500", window: "1–5 days", note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days." },
  EM: { family: "Speed Post (EMS)", gradient: "from-red-500 to-orange-500", window: "1–5 days", note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days." },
  EF: { family: "Speed Post (EMS)", gradient: "from-red-500 to-orange-500", window: "1–5 days", note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days." },
  EX: { family: "Speed Post (EMS)", gradient: "from-red-500 to-orange-500", window: "1–5 days", note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days." },
  RR: { family: "Registered Post", gradient: "from-sky-500 to-blue-600", window: "2–8 days", note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed." },
  RN: { family: "Registered Post", gradient: "from-sky-500 to-blue-600", window: "2–8 days", note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed." },
  RM: { family: "Registered Post", gradient: "from-sky-500 to-blue-600", window: "2–8 days", note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed." },
  CP: { family: "Parcel Post", gradient: "from-emerald-500 to-teal-600", window: "3–8 days", note: "Surface movement by default. Distance and connectivity decide the outer days." },
  CO: { family: "Parcel Post", gradient: "from-emerald-500 to-teal-600", window: "3–8 days", note: "Surface movement by default. Distance and connectivity decide the outer days." },
};

const EXAMPLES = ["EE123456789IN", "RR123456789IN", "CP123456789IN"];

interface DecodeResult {
  ok: boolean;
  input: string;
  prefix?: string;
  digits?: string;
  country?: string;
  profile?: ServiceProfile;
  problem?: string;
}

function decode(raw: string): DecodeResult {
  const input = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (!input) return { ok: false, input };
  if (input.length !== 13) {
    return { ok: false, input, problem: `A postal article number is 13 characters — yours has ${input.length}. The pattern is 2 letters + 9 digits + 2 letters.` };
  }
  const prefix = input.slice(0, 2);
  const digits = input.slice(2, 11);
  const country = input.slice(11, 13);
  if (!/^[A-Z]{2}$/.test(prefix) || !/^[0-9]{9}$/.test(digits) || !/^[A-Z]{2}$/.test(country)) {
    return { ok: false, input, problem: "The pattern does not match. It should read as 2 letters, then 9 digits, then 2 letters — e.g. EE123456789IN." };
  }
  const profile = PREFIX_MAP[prefix];
  if (!profile) {
    return { ok: true, input, prefix, digits, country, problem: `The prefix ${prefix} is not one of the common India Post families. It may belong to a foreign postal operator or a newer service — confirm at the counter.` };
  }
  return { ok: true, input, prefix, digits, country, profile };
}

export default function ArticleDecoder() {
  const [value, setValue] = useState("");
  const result = useMemo(() => decode(value), [value]);
  const trackable = result.ok && !result.problem;

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <ScanSearch className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Article Decoder</h3>
        <Badge variant="outline" className="ml-auto text-[8px] py-0">Read it like a clerk</Badge>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Paste any article or tracking number. The decoder splits it into its official parts —
        service family, serial, origin country — and shows what it means.
      </p>

      <div className="flex gap-2 mb-2">
        <Input
          placeholder="e.g. EE123456789IN"
          value={value}
          onChange={(e) => setValue(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 13))}
          className="flex-1 font-mono tracking-wider"
        />
        {trackable && (
          <Button onClick={() => window.open(TRACK_URL(result.input), "_blank", "noopener,noreferrer")}>
            Track <ExternalLink className="h-3 w-3 ml-1" />
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        <span className="text-[9px] text-muted-foreground self-center mr-0.5">Try:</span>
        {EXAMPLES.map((ex) => (
          <button key={ex} onClick={() => setValue(ex)}
            className="rounded-full bg-muted/60 px-2 py-0.5 font-mono text-[9px] font-medium hover:bg-muted transition-colors">
            {ex}
          </button>
        ))}
      </div>

      {result.ok && (
        <motion.div initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }}>
          {/* the split anatomy */}
          <div className="rounded-lg border border-border bg-muted/30 p-2.5">
            <div className="flex items-baseline justify-center gap-0.5 font-mono">
              <span className="rounded bg-primary/15 px-1.5 py-0.5 text-sm font-bold text-primary">{result.prefix}</span>
              <span className="rounded bg-muted px-1.5 py-0.5 text-sm font-semibold">{result.digits}</span>
              <span className="rounded bg-violet-500/15 px-1.5 py-0.5 text-sm font-bold text-violet-600 dark:text-violet-300">{result.country}</span>
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-1 text-center text-[8px] text-muted-foreground">
              <span>service family</span>
              <span>serial number</span>
              <span>origin country</span>
            </div>
          </div>

          {result.profile ? (
            <div className="mt-2.5 space-y-2">
              <div className="flex items-center gap-2 rounded-lg border border-border p-2">
                <div className={`h-7 w-7 rounded-lg bg-gradient-to-br ${result.profile.gradient} flex items-center justify-center flex-shrink-0`}>
                  <Timer className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold">{result.profile.family}</div>
                  <div className="text-[10px] text-muted-foreground">{result.profile.note}</div>
                </div>
                <Badge variant="outline" className="shrink-0 border-primary/30 text-primary text-[9px] py-0">{result.profile.window}</Badge>
              </div>
              <div className="flex items-start gap-1.5 rounded-md bg-muted/40 p-1.5">
                <Info className="mt-0.5 h-3 w-3 flex-shrink-0 text-muted-foreground" />
                <p className="text-[9px] leading-3.5 text-muted-foreground">
                  {result.country === "IN" ? "IN — booked in India." : `${result.country} — foreign origin; India Post handles the domestic leg only.`} The delivery window is
                  indicative — distance and connectivity decide the real date. Track the live trail on the official portal.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-amber-300/60 bg-amber-50/60 p-2 dark:border-amber-900 dark:bg-amber-950/20">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-600" />
              <p className="text-[10px] leading-4">{result.problem}</p>
            </div>
          )}
        </motion.div>
      )}

      {!result.ok && result.problem && (
        <div className="flex items-start gap-1.5 rounded-lg border border-red-300/60 bg-red-50/60 p-2 dark:border-red-900 dark:bg-red-950/20">
          <Ban className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-red-500" />
          <p className="text-[10px] leading-4">{result.problem}</p>
        </div>
      )}

      <div className="mt-3 grid grid-cols-3 gap-1.5 text-[9px]">
        {[
          { p: "EE EM EF EX", s: "Speed / EMS" },
          { p: "RR RN RM", s: "Registered" },
          { p: "CP CO", s: "Parcel" },
        ].map((f) => (
          <div key={f.s} className="rounded-md bg-muted/30 p-1.5 text-center">
            <div className="font-mono font-bold text-[9px]">{f.p}</div>
            <div className="text-muted-foreground">{f.s}</div>
          </div>
        ))}
      </div>

      <p className="mt-2 flex items-center gap-1 text-[9px] text-muted-foreground">
        <CheckCircle2 className="h-2.5 w-2.5 flex-shrink-0 text-emerald-600" />
        Numbering pattern: the UPU S10 standard used by postal operators worldwide. Always confirm a live status on the official tracker.
      </p>
    </Card>
  );
}
