/* 🔒 DESIGN LOCK (4 Nov 2026, owner instruction): this UI is FROZEN —
 * additions only, never restyle/reorder/rewrite existing elements.
 * Landing page included. Read agent-ctx/DESIGN-LOCK.md before touching
 * anything. */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  ArrowRight,
  Landmark,
  ExternalLink,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import WhyDak360 from "./WhyDak360";
import NameGateDialog from "./NameGateDialog";
import { getStoredName } from "@/lib/nameGuard";

/* ─────────────────────────────────────────────────────────────────────
 * DAK 360 — Landing (restored classic intro)
 * The original navy government-portal intro is back — date-stamp emblem,
 * watermark words, staggered headline, count-up stats — now condensed to
 * a couple of screens with a clear gateway into the app.
 * Fixed palette (light + dark identical, like a government portal):
 *   Navy #0A1F44 / #10295C / #16337A · India Post Red #C8102E
 *   Saffron #FF9933 · India Green #138808 · Gold #F5C542
 * ───────────────────────────────────────────────────────────────────── */

const NAVY_900 = "#0A1F44";
const NAVY_700 = "#10295C";
const POST_RED = "#C8102E";
const SAFFRON = "#FF9933";
const INDIA_GREEN = "#138808";
const GOLD = "#F5C542";

/* ─────────────────────────────────────────────────────────────────────
 * Hero stats — count up when scrolled into view
 * ───────────────────────────────────────────────────────────────────── */

const HERO_STATS = [
  { value: 155000, suffix: "+", label: "Post Offices across India" },
  { value: 9, suffix: "", label: "Integrated workspaces" },
  { value: 11, suffix: "", label: "Postal calculators" },
  { value: 12, suffix: "", label: "PLI/RPLI schemes DOB-checked" },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1600;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Background words — huge faint Devanagari/English watermark drift
 * ───────────────────────────────────────────────────────────────────── */

function WatermarkWords() {
  const words = useMemo(
    () => [
      { text: "डाक सेवा", top: "12%", left: "4%", size: "clamp(5rem, 14vw, 11rem)", drift: 26 },
      { text: "जन सेवा", top: "52%", left: "38%", size: "clamp(4rem, 11vw, 9rem)", drift: -30 },
      { text: "SEVA", top: "78%", left: "8%", size: "clamp(3.5rem, 9vw, 7rem)", drift: 18 },
      { text: "भारतीय डाक", top: "20%", left: "60%", size: "clamp(3.5rem, 10vw, 8rem)", drift: -22 },
      { text: "PLI · RPLI", top: "66%", left: "66%", size: "clamp(2.5rem, 7vw, 5rem)", drift: 14 },
    ],
    []
  );
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="absolute font-black tracking-tight whitespace-nowrap"
          style={{
            top: w.top,
            left: w.left,
            fontSize: w.size,
            color: "rgba(255,255,255,0.045)",
            WebkitTextStroke: "0.5px rgba(255,255,255,0.06)",
          }}
          animate={{ y: [0, w.drift, 0], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 18 + i * 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {w.text}
        </motion.span>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Tricolor accents
 * ───────────────────────────────────────────────────────────────────── */

function TricolorStripe({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-1 w-full ${className}`}
      style={{
        background:
          "linear-gradient(90deg, #FF9933 0%, #FF9933 33.4%, #FFFFFF 33.4%, #FFFFFF 39.8%, #FFFFFF 60.2%, #FFFFFF 66.6%, #138808 66.6%, #138808 100%)",
      }}
      aria-hidden
    />
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * India Post rubber date stamp — static emblem, no running animation
 * ───────────────────────────────────────────────────────────────────── */

function DateStamp() {
  // Static: the date is computed once — nothing rotates, pulses or ticks.
  const today = useMemo(() => new Date(), []);

  const dayMonth = today
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
    .toUpperCase();
  const year = String(today.getFullYear());

  return (
    <div className="relative h-[265px] w-[265px] sm:h-[300px] sm:w-[300px] flex items-center justify-center scale-[0.85] sm:scale-100">
      {/* Rotating dashed honour ring — hugging the stamp's red circle tight
          (owner request 5 Nov, second pass: smaller still, closer to the red
          rim — ring Ø202 against the stamp's Ø189, a ~3px air gap, the way a
          real rim wears its reeding), the classic rotating date stamp */}
      <motion.div
        className="absolute rounded-full border-2 border-dashed"
        style={{ width: 202, height: 202, borderColor: "rgba(245, 197, 66, 0.45)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      {/* Soft static navy halo — quiet, no pulse, kept inside the ring */}
      <div
        className="absolute rounded-full"
        style={{
          width: 196,
          height: 196,
          background: "radial-gradient(circle, rgba(16,41,92,0.08) 0%, transparent 70%)",
          filter: "blur(8px)",
        }}
      />

      <motion.svg
        width="205"
        height="205"
        viewBox="0 0 200 200"
        className="relative z-10 max-w-full h-auto"
        initial={{ scale: 0.85, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
        style={{ filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.35))" }}
      >
        <defs>
          <path id="stampTopArc" d="M 32,100 A 68,68 0 0,1 168,100" fill="none" />
          {/* Bottom arc sits slightly wider (r=74) than the top so भारतीय डाक
              clears the डाक सेवा · जन सेवा caption inside — no overlap. */}
          <path id="stampBottomArc" d="M 26,100 A 74,74 0 0,0 174,100" fill="none" />
          <linearGradient id="stampInk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E04658" />
            <stop offset="50%" stopColor="#C8102E" />
            <stop offset="100%" stopColor="#8E1230" />
          </linearGradient>
        </defs>

        <circle cx="100" cy="100" r="92" fill="none" stroke="url(#stampInk)" strokeWidth="3.5" />
        <circle cx="100" cy="100" r="85" fill="none" stroke="url(#stampInk)" strokeWidth="1.2" opacity="0.7" />

        <text fontSize="14" fontWeight="800" fill="#F6E8D6" letterSpacing="3.5" fontFamily="Inter, system-ui, sans-serif">
          <textPath href="#stampTopArc" startOffset="50%" textAnchor="middle">INDIA POST</textPath>
        </text>
        <text x="34" y="106" textAnchor="middle" fontSize="13" fill="#F6E8D6" fontWeight="700">★</text>
        <text x="166" y="106" textAnchor="middle" fontSize="13" fill="#F6E8D6" fontWeight="700">★</text>
        <text fontSize="10" fontWeight="700" fill="#F6E8D6" letterSpacing="1.5" fontFamily="Inter, system-ui, sans-serif">
          <textPath href="#stampBottomArc" startOffset="50%" textAnchor="middle">भारतीय डाक</textPath>
        </text>

        <text x="100" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F5C542" letterSpacing="2" fontFamily="Inter, system-ui, sans-serif">
          DAK 360
        </text>
        <line x1="58" y1="87" x2="142" y2="87" stroke="#F5C542" strokeWidth="0.6" opacity="0.7" />
        <text x="100" y="108" textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
          {dayMonth}
        </text>
        <text x="100" y="123" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" letterSpacing="3" fontFamily="Inter, system-ui, sans-serif">
          {year}
        </text>
        <line x1="58" y1="128" x2="142" y2="128" stroke="#F5C542" strokeWidth="0.6" opacity="0.7" />
        <text x="100" y="140" textAnchor="middle" fontSize="8" fontWeight="700" fill="#F5C542" letterSpacing="1.5" fontFamily="Inter, system-ui, sans-serif">
          KNOWLEDGE PLATFORM
        </text>
        <text x="100" y="150" textAnchor="middle" fontSize="7" fontWeight="600" fill="#F6E8D6" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif" opacity="0.85">
          डाक सेवा · जन सेवा
        </text>
      </motion.svg>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Landscape advisory — a quiet notice under the date-stamp emblem telling
 * every visitor that DAK 360 reads best in landscape. When a phone is held
 * upright, the icon gently tips sideways as a rotate-your-device cue.
 * ───────────────────────────────────────────────────────────────────── */

function LandscapeAdvisory() {
  const [portraitPhone, setPortraitPhone] = useState(false);

  useEffect(() => {
    const orientation = window.matchMedia("(orientation: portrait)");
    const touch = window.matchMedia("(pointer: coarse)");
    const narrow = window.matchMedia("(max-width: 767px)");
    // A phone held upright: portrait AND either a touch screen or a narrow
    // window (pointer type isn't reported consistently everywhere).
    const update = () =>
      setPortraitPhone(
        orientation.matches && (touch.matches || narrow.matches)
      );
    update();
    orientation.addEventListener("change", update);
    touch.addEventListener("change", update);
    narrow.addEventListener("change", update);
    return () => {
      orientation.removeEventListener("change", update);
      touch.removeEventListener("change", update);
      narrow.removeEventListener("change", update);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.15 }}
      className="mt-7 sm:mt-9 flex flex-col items-center text-center"
      role="note"
      aria-label="Viewing recommendation: DAK 360 is best experienced in landscape orientation"
    >
      <div
        className="inline-flex items-center gap-2.5 rounded-full border px-4 py-2 backdrop-blur-md"
        style={{
          borderColor: "rgba(245,197,66,0.42)",
          background: "rgba(255,255,255,0.06)",
        }}
      >
        <motion.span
          className="flex items-center justify-center"
          animate={portraitPhone ? { rotate: [0, 90, 90, 0] } : { rotate: 0 }}
          transition={
            portraitPhone
              ? { duration: 2.4, repeat: Infinity, times: [0, 0.4, 0.75, 1], ease: "easeInOut" }
              : undefined
          }
        >
          <Smartphone className="h-4 w-4" style={{ color: GOLD }} />
        </motion.span>
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
          {portraitPhone ? "Rotate for the best view" : "Best experienced in landscape"}
        </span>
      </div>
      <p className="mt-2.5 max-w-[300px] text-[11px] leading-relaxed text-white/65">
        {portraitPhone
          ? "Turn your phone sideways — DAK 360's tables, rate cards and workspaces open up beautifully in landscape."
          : "Wider screens give every rate card, table and workspace its full width — exactly the way DAK 360 was designed to read."}
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Government header — tricolor top edge, navy band, sticky
 * ───────────────────────────────────────────────────────────────────── */

function GovtHeader({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="sticky top-0 z-50 shadow-lg shadow-black/20">
      <TricolorStripe />
      <div
        className="px-4 sm:px-6 py-2.5 flex items-center justify-between"
        style={{ background: `linear-gradient(90deg, ${NAVY_900} 0%, ${NAVY_700} 60%, #16337A 100%)` }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 border"
            style={{ background: "linear-gradient(135deg, #C8102E, #8E1230)", borderColor: "rgba(245,197,66,0.5)" }}
          >
            <Mail className="h-4 w-4 text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-extrabold tracking-tight text-white leading-tight">
              DAK <span style={{ color: GOLD }}>360</span>
            </div>
            <div className="text-[9px] uppercase tracking-[0.18em] text-white/60 leading-tight truncate">
              भारतीय डाक ज्ञान मंच
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-4">
          <Button
            size="sm"
            onClick={onEnter}
            className="rounded-full text-white border-0 font-bold shadow-md"
            style={{ background: `linear-gradient(135deg, #D91E36, ${POST_RED})` }}
          >
            Enter <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Hero — navy field, watermark words, staggered headline, quick actions
 * ───────────────────────────────────────────────────────────────────── */

const HEADLINE_LINES = [
  [{ t: "Postal", accent: false }, { t: "knowledge,", accent: false }],
  [{ t: "served", accent: false }, { t: "with", accent: false }, { t: "integrity.", accent: true }],
];

function Hero({ onEnter }: { onEnter: () => void }) {
  let wordIndex = 0;
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: `radial-gradient(ellipse 70% 60% at 70% 10%, #16337A 0%, transparent 55%), radial-gradient(ellipse 50% 45% at 15% 85%, rgba(200,16,46,0.28) 0%, transparent 60%), linear-gradient(160deg, ${NAVY_900} 0%, ${NAVY_700} 55%, #0B2A5B 100%)`,
      }}
    >
      {/* Fine dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden
      />
      {/* Watermark words */}
      <WatermarkWords />
      {/* Legibility scrim — keeps watermark words from fighting the copy column */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(90deg, rgba(10,31,68,0.55) 0%, rgba(10,31,68,0.30) 42%, transparent 70%)" }}
        aria-hidden
      />
      {/* Soft tricolor glows */}
      <motion.div
        className="absolute -left-24 bottom-0 h-72 w-72 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${SAFFRON}22 0%, transparent 65%)` }}
        animate={{ opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
        aria-hidden
      />
      <motion.div
        className="absolute -right-16 top-10 h-80 w-80 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${INDIA_GREEN}1F 0%, transparent 65%)` }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        aria-hidden
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
        {/* Left — copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 mb-6"
            style={{ borderColor: "rgba(245,197,66,0.45)", background: "rgba(245,197,66,0.08)" }}
          >
            <Landmark className="h-3.5 w-3.5" style={{ color: GOLD }} />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: GOLD }}>
              An India Post knowledge &amp; services platform
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
            {HEADLINE_LINES.map((line, li) => (
              <div key={li}>
                {line.map((w) => {
                  const delay = 0.25 + wordIndex++ * 0.11;
                  return (
                    <motion.span
                      key={w.t}
                      initial={{ opacity: 0, y: 26, rotateX: -80 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{ duration: 0.65, delay, ease: [0.215, 0.61, 0.355, 1] }}
                      className="inline-block mr-[0.28em]"
                      style={
                        w.accent
                          ? { background: `linear-gradient(90deg, ${SAFFRON}, ${GOLD} 55%, #FEDA7A)`, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }
                          : undefined
                      }
                    >
                      {w.t}
                    </motion.span>
                  );
                })}
              </div>
            ))}
          </h1>

          {/* Tricolor underline reveal */}
          <motion.div
            className="mt-5 h-1.5 w-36 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
            style={{ transformOrigin: "left center", background: `linear-gradient(90deg, ${SAFFRON} 0%, ${SAFFRON} 34%, #FFFFFF 34%, #FFFFFF 40%, #FFFFFF 60%, #FFFFFF 66%, ${INDIA_GREEN} 66%, ${INDIA_GREEN} 100%)` }}
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-6 max-w-lg text-base sm:text-lg text-white/75 leading-[1.75]"
          >
            Academy for exam preparation, Business for PLI/RPLI, savings and
            advisories, Bookings for postage rates and send rules, Find Post
            Office and Barcode finders, official Notifications from
            indiapost.gov.in, calculators and one honest AI assistant — every rate,
            rule and fact carries its source and date.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.button
              onClick={onEnter}
              className="rounded-full px-7 py-3 text-sm font-bold text-white shadow-lg flex items-center gap-2"
              style={{ background: `linear-gradient(135deg, #D91E36, ${POST_RED})`, boxShadow: "0 10px 30px -8px rgba(200,16,46,0.55)" }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Enter the Dashboard
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </motion.div>
        </div>

        {/* Date stamp — after the copy column on every screen size (same
            position as desktop's right column); scaled to fit narrow phones.
            Was `hidden sm:flex`, which hid the emblem entirely on portrait
            mobiles because Tailwind's sm breakpoint is width-based (640px). */}
        <div className="flex flex-col justify-center items-center py-2 sm:py-4">
          <DateStamp />
          {/* Landscape disclaimer — quietly captioned right under the stamp */}
          <LandscapeAdvisory />
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-md grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10 overflow-hidden"
        >
          {HERO_STATS.map((s, i) => (
            <div key={i} className="px-5 py-4 text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-black text-white">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-white/55 font-bold mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <TricolorStripe />
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Compact footer — official reference links live here, not in features
 * ───────────────────────────────────────────────────────────────────── */

function GovtFooter() {
  return (
    <footer style={{ background: "#081836" }}>
      <TricolorStripe />
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full flex items-center justify-center border" style={{ background: "linear-gradient(135deg, #C8102E, #8E1230)", borderColor: "rgba(245,197,66,0.5)" }}>
                <Mail className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white">DAK <span style={{ color: GOLD }}>360</span></div>
                <div className="text-[9px] uppercase tracking-[0.18em] text-white/50">Postal Knowledge &amp; Learning</div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              डाक सेवा · जन सेवा — an independent educational platform for India Post knowledge,
              services and exam preparation. Not affiliated with the Department of Posts.
            </p>
          </div>

          <div className="flex gap-10">
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/40 font-bold mb-3">Reference portals</div>
              <div className="space-y-2">
                {[
                  { label: "Official India Post", href: "https://www.indiapost.gov.in/" },
                  { label: "PLI Customer Portal", href: "https://pli.indiapost.gov.in/" },
                  { label: "CPGRAMS Grievances", href: "https://pgportal.gov.in/" },
                ].map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-white/70 hover:text-white transition-colors">
                    {l.label}
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/40 font-bold mb-3">Project</div>
              <div className="space-y-2">
                <div className="text-xs text-white/70">Built by Shankar Jadhav</div>
                <div className="text-xs text-white/50">An independent educational project — not affiliated with the Department of Posts</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="text-[10px] text-white/40">
            © 2026 DAK 360 · Current rates, eligibility and service conditions are shown only from reviewed first-party sources.
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-white/40">
            <span style={{ color: SAFFRON }}>●</span>
            <span className="text-white/60">●</span>
            <span style={{ color: INDIA_GREEN }}>●</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Main landing page — the classic intro screen, then the door straight to the app
 * ───────────────────────────────────────────────────────────────────── */

export default function DakOSLanding({ onNavigate }: { onNavigate: (s: string) => void }) {
  /* The Door Book — every path into the app passes the register once.
   * A signed visitor walks straight through; a first-timer signs their
   * name (validated, respectful), then continues to wherever they were
   * headed. The gate target is remembered so feature shortcuts from
   * the marketing section land where they pointed. */
  const [gateTarget, setGateTarget] = useState<string | null>(null);

  const throughDoor = (target: string) => {
    if (getStoredName()) {
      onNavigate(target);
      return;
    }
    setGateTarget(target);
  };

  const handleEnter = () => {
    throughDoor("dashboard");
  };

  return (
    <div className="bg-white text-slate-900">
      <GovtHeader onEnter={handleEnter} />
      <Hero onEnter={handleEnter} />
      <WhyDak360 onNavigate={(s) => throughDoor(s)} />
      <GovtFooter />
      {gateTarget !== null && (
        <NameGateDialog
          onDone={() => {
            const target = gateTarget;
            setGateTarget(null);
            onNavigate(target);
          }}
        />
      )}
    </div>
  );
}

