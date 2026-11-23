"use client";

/* ─────────────────────────────────────────────────────────────────────
 * NameGateDialog — the Door Book
 *
 * Every post office keeps a register at the door; DAK 360 keeps the
 * tradition. Before entering, the visitor signs their name once:
 *
 *   • the name stays on the device (localStorage) — used only to greet
 *   • one anonymous number travels on, so the door keeps a count
 *   • only real, respectful names pass (nameGuard: letters, 1–3 words,
 *     no abuse, no junk)
 *
 * Design: the landing's own language — navy field, dot grid, gold
 * hairlines, the rotating post mark, the postal-red sign button.
 * ───────────────────────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import DateStampLogo from "./DateStampLogo";
import { checkName, nameHash, storeSignedName, type NameCheck } from "@/lib/nameGuard";

/** The device's signing token — generated once, kept in localStorage.
 *  It rides with every first signature so the visitor can later strike
 *  their own entry (POST /api/visit/forget) from this device; a name
 *  signed here cannot be struck from another device. */
function deviceToken(): string {
  try {
    const KEY = "dak360.door.sig";
    let tok = localStorage.getItem(KEY);
    if (!tok) {
      tok = (crypto.randomUUID?.() ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`)
        .replace(/-/g, "")
        .slice(0, 32);
      localStorage.setItem(KEY, tok);
    }
    return tok;
  } catch {
    return ""; // no storage — the entry is struck by hash alone, rate-limited
  }
}

const NAVY_900 = "#0A1F44";
const NAVY_700 = "#10295C";
const POST_RED = "#C8102E";
const GOLD = "#F5C542";
const SAFFRON = "#FF9933";
const INDIA_GREEN = "#138808";

/* Friendly register-keeper copy for every rejection — never scolding,
 * never echoing what was typed. */
const REASON_COPY: Record<Exclude<NameCheck, { ok: true }>["reason"], string> = {
  empty: "Two to thirty letters — like Padma or S. Sharma.",
  short: "A little longer — names carry at least 2 letters.",
  long: "Thirty letters is the most the register can hold.",
  words: "One to three words — like Padma, S. Sharma or Mary-Jane.",
  chars: "Letters only — numbers and symbols don't fit the register (hyphens, dots and apostrophes are fine).",
  repeat: "That looks typed in fun — your good name, please.",
  junk: "That looks like a placeholder — your good name, please.",
  abuse: "Let's keep the register respectful — a real name, please.",
};

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function NameGateDialog({ onDone }: { onDone: () => void }) {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);       // show feedback only after blur/submit
  const [debounced, setDebounced] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const [signed, setSigned] = useState<string | null>(null);
  const [visitorNo, setVisitorNo] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const result = value.trim() ? checkName(value) : null;

  /* Live feedback, debounced — praise arrives after a pause, corrections
   * only once the visitor has finished a first attempt at the field. */
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), 380);
    return () => clearTimeout(t);
  }, [value]);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 420);
    return () => clearTimeout(t);
  }, []);

  const submit = () => {
    if (signed) return;
    const res = checkName(value);
    if (!res.ok) {
      setTouched(true);
      setShake((s) => s + 1);
      return;
    }
    setSigned(res.name);
    const first = storeSignedName(res.name);
    if (first) {
      // One count and one register entry per first signature — the name
      // travels to the postmaster's private register (admin-only view);
      // the door opens regardless of the network's mood.
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ h: nameHash(res.name), n: res.name, sig: deviceToken() }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => { if (d && typeof d.count === "number" && d.count > 0) setVisitorNo(d.count); })
        .catch(() => { /* the door opens regardless */ });
    }
    setTimeout(onDone, 1650);
  };

  const feedback = (() => {
    if (!debounced?.trim()) return null;
    const res = checkName(debounced);
    if (res.ok) {
      return { tone: "ok" as const, text: `Lovely — welcome, ${res.name.split(" ")[0]}.` };
    }
    if (!touched) return null;
    return { tone: "bad" as const, text: REASON_COPY[res.reason] };
  })();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doorbook-title"
      style={{ background: "rgba(6, 16, 38, 0.72)", backdropFilter: "blur(10px)" }}
    >
      {/* dot grid behind the card, like the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <motion.div
        key={shake}
        initial={{ opacity: 0, y: 18, scale: 0.965 }}
        animate={
          shake && !signed
            ? { opacity: 1, y: [0, -7, 7, -4, 4, 0], scale: 1, x: [0, -8, 8, -5, 5, 0] }
            : { opacity: 1, y: 0, scale: 1, x: 0 }
        }
        transition={{ duration: shake && !signed ? 0.42 : 0.5, ease: "easeOut" }}
        className="relative w-full max-w-md overflow-hidden rounded-[1.6rem] shadow-2xl"
        style={{
          background: `radial-gradient(ellipse 80% 55% at 50% 0%, #16337A 0%, transparent 60%), linear-gradient(160deg, ${NAVY_900} 0%, ${NAVY_700} 62%, #0B2A5B 100%)`,
          border: "1px solid rgba(245,197,66,0.28)",
          paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom))",
        }}
      >
        {/* gold hairline top edge, like the tricolor stripe's refined cousin */}
        <div
          aria-hidden
          className="h-[3px] w-full"
          style={{ background: `linear-gradient(90deg, ${SAFFRON} 0%, ${GOLD} 50%, ${INDIA_GREEN} 100%)` }}
        />

        {!signed ? (
          /* ── The register, open ── */
          <div className="px-6 pt-6 sm:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.08, duration: 0.45, ease: "easeOut" }}
              >
                <DateStampLogo size={82} className="ring-1 ring-white/15 rounded-2xl" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.4 }}
                className="mt-4 text-[10px] font-black uppercase tracking-[0.32em]"
                style={{ color: GOLD }}
              >
                The Door Book
              </motion.p>
              <motion.h2
                id="doorbook-title"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.4 }}
                className="mt-1.5 text-xl font-extrabold tracking-tight text-white"
              >
                May we know your name?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.45 }}
                className="mt-2 max-w-[19rem] text-[11.5px] leading-relaxed text-white/65"
              >
                Every post office keeps a register at the door. The postmaster keeps
                yours privately — never shared, never sold — and greets you by it
                next time.
              </motion.p>
            </div>

            {/* the signing line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.45 }}
              className="mt-5"
            >
              <div
                className="group relative rounded-2xl transition-shadow duration-300 focus-within:shadow-[0_0_0_3px_rgba(245,197,66,0.22)]"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.16)",
                }}
              >
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value.slice(0, 40))}
                  onBlur={() => setTouched(true)}
                  onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
                  placeholder="Your good name"
                  aria-label="Your good name"
                  autoComplete="name"
                  enterKeyHint="done"
                  className="w-full bg-transparent px-5 py-4 text-center text-lg font-bold tracking-wide text-white placeholder:font-medium placeholder:tracking-normal placeholder:text-white/35 focus:outline-none"
                  style={{ caretColor: GOLD }}
                />
                {/* the gold underline that draws itself while typing */}
                <div
                  aria-hidden
                  className="absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full transition-all duration-500"
                  style={{
                    width: value ? "82%" : "34%",
                    background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
                    opacity: value ? 0.9 : 0.4,
                  }}
                />
              </div>

              {/* live register-keeper feedback */}
              <div className="flex min-h-[2.4rem] items-start justify-center px-1 pt-2.5 text-center">
                {feedback?.tone === "ok" && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold"
                    style={{ color: "#7EE0A3" }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> {feedback.text}
                  </motion.p>
                )}
                {feedback?.tone === "bad" && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-start gap-1.5 text-[11px] leading-snug text-amber-300/95"
                  >
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {feedback.text}
                  </motion.p>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.46, duration: 0.45 }}
              className="mt-1 flex flex-col items-center gap-3"
            >
              <Button
                size="lg"
                onClick={submit}
                disabled={!result?.ok}
                className="h-12 w-full rounded-full border-0 text-[15px] font-bold text-white shadow-lg transition-transform active:scale-[0.98] disabled:opacity-45 disabled:shadow-none"
                style={{
                  background: result?.ok
                    ? `linear-gradient(135deg, #D91E36, ${POST_RED})`
                    : "rgba(255,255,255,0.10)",
                }}
              >
                Sign &amp; Enter <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2 pb-1 text-[9.5px] text-white/40">
                <span style={{ color: SAFFRON }}>●</span>
                <span style={{ color: GOLD }}>●</span>
                <span style={{ color: INDIA_GREEN }}>●</span>
                <span className="ml-1">Postmaster's private register · never shared</span>
              </div>
            </motion.div>
          </div>
        ) : (
          /* ── The register, signed — the welcome moment ── */
          <div className="flex min-h-[22rem] flex-col items-center justify-center px-8 py-10 text-center">
            <motion.div
              initial={{ scale: 1.5, rotate: -14, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 17 }}
              className="relative"
            >
              <motion.span
                aria-hidden
                initial={{ scale: 0.6, opacity: 0.85 }}
                animate={{ scale: 1.9, opacity: 0 }}
                transition={{ delay: 0.28, duration: 0.9, ease: "easeOut" }}
                className="absolute inset-0 rounded-full"
                style={{ border: `2px solid ${GOLD}` }}
              />
              <DateStampLogo size={104} className="ring-1 ring-white/20 rounded-3xl" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.5 }}
              className="mt-6 text-2xl font-extrabold tracking-tight text-white"
            >
              Welcome, <span style={{ color: GOLD }}>{signed.split(" ")[0]}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-2 text-[12px] leading-relaxed text-white/65"
            >
              {visitorNo && visitorNo > 0 ? (
                <>You are the <span className="font-bold text-white/90">{ordinal(visitorNo)}</span> name in the door book — the dashboard is yours.</>
              ) : (
                <>Signed and remembered on this device — the dashboard is yours.</>
              )}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-5 flex items-center gap-1.5"
              aria-hidden
            >
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.1, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: GOLD }}
              />
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.1, repeat: Infinity, delay: 0.18 }}
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: GOLD }}
              />
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.1, repeat: Infinity, delay: 0.36 }}
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: GOLD }}
              />
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
