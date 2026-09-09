"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  ArrowRight,
  GraduationCap,
  Users,
  Globe,
  Bot,
  Calculator,
  Settings,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  BookOpen,
  Landmark,
  Search,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";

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

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* ─────────────────────────────────────────────────────────────────────
 * Workspace catalog — the six doors into the app
 * ───────────────────────────────────────────────────────────────────── */

type Workspace = {
  id: string;
  name: string;
  hindi: string;
  tagline: string;
  description: string;
  icon: typeof GraduationCap;
  color: string;      // solid accent
  soft: string;       // soft tint background
  ring: string;       // icon circle border
};

const WORKSPACES: Workspace[] = [
  {
    id: "academy",
    name: "Academy",
    hindi: "अकादमी",
    tagline: "Learn & prepare",
    description:
      "MTS, Postman and Mail Guard exam paths with the official syllabus, Guide or Manual source text and an honest question bank.",
    icon: GraduationCap,
    color: SAFFRON,
    soft: "rgba(255, 153, 51, 0.08)",
    ring: "rgba(255, 153, 51, 0.35)",
  },
  {
    id: "business",
    name: "Business",
    hindi: "व्यवसाय",
    tagline: "Serve customers",
    description:
      "A DOB-driven PLI/RPLI scheme checker with indicative premiums, savings-scheme intelligence, booking rates, claims and customer advisory.",
    icon: Users,
    color: POST_RED,
    soft: "rgba(200, 16, 46, 0.07)",
    ring: "rgba(200, 16, 46, 0.32)",
  },
  {
    id: "citizen",
    name: "Citizen",
    hindi: "नागरिक",
    tagline: "Public services",
    description:
      "Track articles, find any of 1.55 lakh post offices by PIN with map and weather, the 12-service guide and the grievance route.",
    icon: Globe,
    color: INDIA_GREEN,
    soft: "rgba(19, 136, 8, 0.07)",
    ring: "rgba(19, 136, 8, 0.32)",
  },
  {
    id: "calculators",
    name: "Calculators",
    hindi: "गणक",
    tagline: "11 postal tools",
    description:
      "RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY and Savings Bank projections on reviewed current rates — plus PLI/RPLI DOB checks.",
    icon: Calculator,
    color: "#1D6FD1",
    soft: "rgba(29, 111, 209, 0.08)",
    ring: "rgba(29, 111, 209, 0.32)",
  },
  {
    id: "assistant",
    name: "DAK AI",
    hindi: "डाक एआई",
    tagline: "Ask anything",
    description:
      "One assistant across the whole platform — rules, circulars, syllabus, schemes and services, with honest source labelling.",
    icon: Bot,
    color: "#7C3AED",
    soft: "rgba(124, 58, 237, 0.07)",
    ring: "rgba(124, 58, 237, 0.32)",
  },
  {
    id: "settings",
    name: "Settings",
    hindi: "व्यवस्थापन",
    tagline: "Roles & governance",
    description:
      "Switch your workspace role instantly and review the honest tech-stack register.",
    icon: Settings,
    color: "#334155",
    soft: "rgba(51, 65, 85, 0.07)",
    ring: "rgba(51, 65, 85, 0.32)",
  },
];

/* ─────────────────────────────────────────────────────────────────────
 * Hero stats — count up when scrolled into view
 * ───────────────────────────────────────────────────────────────────── */

const HERO_STATS = [
  { value: 155000, suffix: "+", label: "Post Offices across India" },
  { value: 6, suffix: "", label: "Integrated workspaces" },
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
 * India Post rubber date stamp — live date, rotating dashed honour ring
 * ───────────────────────────────────────────────────────────────────── */

function DateStamp() {
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const dateCheck = setInterval(() => setToday(new Date()), 60000);
    return () => clearInterval(dateCheck);
  }, []);

  const dayMonth = today
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
    .toUpperCase();
  const year = String(today.getFullYear());

  return (
    <div className="relative h-[300px] w-[300px] sm:h-[340px] sm:w-[340px] flex items-center justify-center">
      {/* Rotating dashed honour ring */}
      <motion.div
        className="absolute rounded-full border-2 border-dashed"
        style={{ width: 300, height: 300, borderColor: "rgba(245, 197, 66, 0.45)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 260,
          height: 260,
          background: "radial-gradient(circle, rgba(245,197,66,0.14) 0%, rgba(200,16,46,0.10) 45%, transparent 70%)",
          filter: "blur(8px)",
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.svg
        width="230"
        height="230"
        viewBox="0 0 200 200"
        className="relative z-10 max-w-full h-auto"
        initial={{ scale: 0.85, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
        style={{ filter: "drop-shadow(0 10px 28px rgba(0,0,0,0.45))" }}
      >
        <defs>
          <path id="stampTopArc" d="M 32,100 A 68,68 0 0,1 168,100" fill="none" />
          <path id="stampBottomArc" d="M 32,100 A 68,68 0 0,0 168,100" fill="none" />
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
        <text fontSize="11" fontWeight="700" fill="#F6E8D6" letterSpacing="2.5" fontFamily="Inter, system-ui, sans-serif">
          <textPath href="#stampBottomArc" startOffset="50%" textAnchor="middle">भारतीय डाक</textPath>
        </text>

        <text x="100" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F5C542" letterSpacing="2" fontFamily="Inter, system-ui, sans-serif">
          DAK 360
        </text>
        <line x1="58" y1="89" x2="142" y2="89" stroke="#F5C542" strokeWidth="0.6" opacity="0.7" />
        <text x="100" y="110" textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
          {dayMonth}
        </text>
        <text x="100" y="126" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" letterSpacing="3" fontFamily="Inter, system-ui, sans-serif">
          {year}
        </text>
        <line x1="58" y1="133" x2="142" y2="133" stroke="#F5C542" strokeWidth="0.6" opacity="0.7" />
        <text x="100" y="146" textAnchor="middle" fontSize="8" fontWeight="700" fill="#F5C542" letterSpacing="1.5" fontFamily="Inter, system-ui, sans-serif">
          KNOWLEDGE PLATFORM
        </text>
        <text x="100" y="158" textAnchor="middle" fontSize="7" fontWeight="600" fill="#F6E8D6" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif" opacity="0.85">
          डाक सेवा · जन सेवा
        </text>
      </motion.svg>
    </div>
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
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => scrollToId("gateway")}
              className="px-3 py-1.5 text-xs font-medium text-white/70 hover:text-white rounded-md hover:bg-white/10 transition-colors"
            >
              Workspaces
            </button>
          </nav>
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

function Hero({ onEnter, onNavigate }: { onEnter: () => void; onNavigate?: (s: string) => void }) {
  const quickActions = [
    { label: "Check PLI by date of birth", section: "business", icon: ShieldCheck, color: GOLD },
    { label: "Track an article", section: "citizen", icon: Search, color: "#7DD3FC" },
    { label: "Study postal exams", section: "academy", icon: BookOpen, color: SAFFRON },
    { label: "Ask DAK AI", section: "assistant", icon: Sparkles, color: "#C4B5FD" },
  ];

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
            Academy for exam preparation, Business for PLI/RPLI and savings intelligence,
            Citizen services, calculators and one honest AI assistant — every rate, rule and
            fact carries its source and date.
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
            <button
              onClick={() => scrollToId("gateway")}
              className="rounded-full px-6 py-3 text-sm font-bold text-white border border-white/30 hover:border-white/60 hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              Explore workspaces
              <ChevronRight className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Quick actions — one click to a real feature */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.45 }}
            className="mt-9"
          >
            <div className="text-[9px] uppercase tracking-[0.22em] text-white/45 font-bold mb-2.5">
              Popular services
            </div>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((qa) => {
                const QIcon = qa.icon;
                return (
                  <motion.button
                    key={qa.label}
                    onClick={() => onNavigate?.(qa.section)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] backdrop-blur-sm px-3 py-2 text-xs font-semibold text-white/85 hover:border-white/35 hover:bg-white/10 transition-colors"
                  >
                    <QIcon className="h-3.5 w-3.5" style={{ color: qa.color }} />
                    {qa.label}
                    <ArrowRight className="h-3 w-3 text-white/40" />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right — the date stamp */}
        <div className="hidden sm:flex justify-center items-center py-4">
          <DateStamp />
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
 * The Gateway — one short screen: six doors + the big entrance
 * ───────────────────────────────────────────────────────────────────── */

function GatewaySection({ onEnter, onNavigate }: { onEnter: () => void; onNavigate?: (s: string) => void }) {
  return (
    <section id="gateway" className="relative px-6 py-14 md:py-16" style={{ background: "#F7F9FC" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 mb-4" style={{ borderColor: "rgba(200,16,46,0.25)", background: "rgba(200,16,46,0.05)" }}>
            <Landmark className="h-3.5 w-3.5" style={{ color: POST_RED }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: POST_RED }}>
              Six workspaces
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
            Every service, <span style={{ background: `linear-gradient(90deg, ${SAFFRON}, ${POST_RED}, ${INDIA_GREEN})`, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>one national platform</span>
          </h2>
          <p className="max-w-xl mx-auto text-sm text-slate-500 mt-3 leading-relaxed">
            Pick a workspace and start working — each one opens the full section, no sign-up needed.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORKSPACES.map((w, i) => {
            const WIcon = w.icon;
            return (
              <motion.button
                key={w.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.215, 0.61, 0.355, 1] }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate?.(w.id)}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-shadow text-left p-5"
              >
                {/* Top accent bar */}
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${w.color}, ${w.color}55)` }} />
                {/* Soft corner wash */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: w.soft }} />

                <div className="relative flex items-start justify-between">
                  <div
                    className="h-11 w-11 rounded-xl flex items-center justify-center border shadow-sm"
                    style={{ background: w.soft, borderColor: w.ring }}
                  >
                    <WIcon className="h-[22px] w-[22px]" style={{ color: w.color }} />
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-bold" style={{ color: w.color }}>{w.hindi}</div>
                    <div className="text-[9px] uppercase tracking-[0.16em] text-slate-400 font-bold">{w.tagline}</div>
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-black text-slate-900 tracking-tight">{w.name}</h3>
                <p className="mt-1.5 text-[12px] leading-[1.55] text-slate-500 line-clamp-2">{w.description}</p>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold" style={{ color: w.color }}>
                  Open workspace
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1.5" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* ── THE GATEWAY — the door into the app ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mt-12 overflow-hidden rounded-2xl px-6 py-10 text-center"
          style={{ background: `linear-gradient(150deg, ${NAVY_900} 0%, ${NAVY_700} 60%, #16337A 100%)` }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
            aria-hidden
          />
          <h2 className="relative text-2xl md:text-3xl font-black tracking-tight text-white">
            Begin where you are.
          </h2>
          <p className="relative mt-3 text-sm text-white/70 leading-relaxed max-w-md mx-auto">
            One click takes you into the app — Academy, Business, Citizen or DAK AI.
            No setup, no account, no waiting.
          </p>
          <motion.button
            onClick={onEnter}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative mt-7 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white shadow-xl"
            style={{ background: `linear-gradient(135deg, #D91E36, ${POST_RED})`, boxShadow: "0 12px 36px -8px rgba(200,16,46,0.6)" }}
          >
            <Sparkles className="h-4 w-4" />
            Enter DAK 360
            <ArrowRight className="h-4 w-4" />
          </motion.button>
          <div className="relative mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-white/55">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" style={{ color: INDIA_GREEN }} />
              Source-aware answers
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" style={{ color: GOLD }} />
              Reviewed current rates
            </span>
          </div>
        </motion.div>
      </div>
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
                <a href="https://github.com/studyj1999-ai/DAK-360" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-white/70 hover:text-white transition-colors">
                  GitHub repository
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
                <div className="text-xs text-white/70">Built by Shankar Jadhav</div>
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
 * Main landing page — the classic intro, a couple of screens, the door
 * ───────────────────────────────────────────────────────────────────── */

export default function DakOSLanding({ onNavigate }: { onNavigate: (s: string) => void }) {
  const handleEnter = () => {
    onNavigate("dashboard");
  };

  return (
    <div className="bg-white text-slate-900">
      <GovtHeader onEnter={handleEnter} />
      <Hero onEnter={handleEnter} onNavigate={onNavigate} />
      <GatewaySection onEnter={handleEnter} onNavigate={onNavigate} />
      <GovtFooter />
    </div>
  );
}

