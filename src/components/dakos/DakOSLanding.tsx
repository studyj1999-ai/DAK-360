"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  ArrowRight,
  Sparkles,
  Leaf,
  Check,
  Wind,
  GraduationCap,
  Briefcase,
  Users,
  Globe,
  Bot,
  ChevronDown,
  Database,
  Trophy,
  Calculator,
  Spline,
  Shield,
  Calendar,
  Search,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/* ─────────────────────────────────────────────────────────────────────
 * Five modes — the heart of DAK OS
 * ───────────────────────────────────────────────────────────────────── */

type Mode = {
  id: string;
  name: string;
  hindi: string;
  tagline: string;
  description: string;
  quote: string;
  icon: LucideIcon;
  accent: string; // tailwind gradient classes
};

const MODES: Mode[] = [
  {
    id: "academy",
    name: "Academy",
    hindi: "अकादमी",
    tagline: "Learn & Prepare",
    description:
      "A complete exam intelligence engine — MTS, Postman, Mail Guard, PA/SA, IP, PS Group B. 95 PYQs from 7 circles, 34 study notes, AI-scored mock tests, and a chapter-wise syllabus mapped to PO Guide and Postal Manuals.",
    quote: "Learn like the exam is tomorrow.",
    icon: GraduationCap,
    accent: "from-red-500 to-orange-500",
  },
  {
    id: "office",
    name: "Office",
    hindi: "कार्यालय",
    tagline: "Work & Operations",
    description:
      "AI-drafted official emails, duty roster generators, circular intelligence with the latest SB Orders, knowledge graph exploration across 62 official documents, and a full rule-search engine grounded in PO Guide Part I & II.",
    quote: "Run the counter with calm.",
    icon: Briefcase,
    accent: "from-orange-500 to-amber-500",
  },
  {
    id: "business",
    name: "Business",
    hindi: "व्यवसाय",
    tagline: "Serve Customers",
    description:
      "12 savings products with live Q3 FY26 rates, AI-powered customer advisory, financial intelligence with 40 quarters of historical data, PLI/RPLI plan comparisons, and maturity calculators that show every rupee.",
    quote: "Recommend with conviction.",
    icon: Users,
    accent: "from-amber-500 to-yellow-500",
  },
  {
    id: "citizen",
    name: "Citizen",
    hindi: "नागरिक",
    tagline: "Public Services",
    description:
      "Article tracking, post office lookup, postage calculators with real GST-inclusive tariffs, service guides, FAQs, and the postal calendar 2026 — every citizen service in one calm, considered interface.",
    quote: "Serve every citizen, gently.",
    icon: Globe,
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: "assistant",
    name: "DAK AI",
    hindi: "डाक एआई",
    tagline: "Universal Assistant",
    description:
      "A three-layer AI fallback chain — ZAI GLM-4 primary, OpenRouter Llama 3.1 secondary, knowledge-layer retrieval tertiary. Source-cited answers from PO Guide, Postal Manuals, and 95 verified PYQs. Never says 'I can't connect.'",
    quote: "Ask. Always answered.",
    icon: Bot,
    accent: "from-rose-500 to-red-500",
  },
  {
    id: "settings",
    name: "Settings & Admin",
    hindi: "व्यवस्थापन",
    tagline: "Governance",
    description:
      "2FA admin authentication with SHA-256 hashed passwords, OTP via Gmail SMTP + MSG91 SMS, developer console, GitHub push integration, and a role-switcher across 5 user types. Built for governance, not guesswork.",
    quote: "Govern with intention.",
    icon: Shield,
    accent: "from-purple-500 to-fuchsia-500",
  },
];

/* ─────────────────────────────────────────────────────────────────────
 * Roles — typewriter quote on hover
 * ───────────────────────────────────────────────────────────────────── */

type Role = {
  id: string;
  name: string;
  circle: string;
  years: string;
  initial: string;
  accent: string;
  quote: string;
  bio: string;
};

const ROLES: Role[] = [
  {
    id: "aspirant",
    name: "The Aspirant",
    circle: "Exam Candidate",
    years: "MTS · Postman · PA/SA · IP",
    initial: "AS",
    accent: "from-red-500 to-orange-500",
    quote:
      "I open DAK OS at 5 AM. The PYQ bank gives me ten Telangana 2025 questions, the AI tutor explains why option C is correct, and I walk into the exam hall knowing the source citation by heart.",
    bio: "Full exam intelligence — 95 PYQs, mock tests with AI scoring, study notes mapped to syllabus topics.",
  },
  {
    id: "employee",
    name: "The Employee",
    circle: "Working Postal Staff",
    years: "PA · Postman · Mail Guard · IPO",
    initial: "EM",
    accent: "from-orange-500 to-amber-500",
    quote:
      "When a customer asks about Rule 38 transfers, I don't search three manuals. I type one sentence into DAK AI and get the rule, the explanation, and the source — in under three seconds.",
    bio: "Operational tools — rule search across 62 documents, email drafters, duty lists, circular tracker.",
  },
  {
    id: "trainer",
    name: "The Trainer",
    circle: "Content Creator",
    years: "Faculty · Assessor",
    initial: "TR",
    accent: "from-amber-500 to-yellow-500",
    quote:
      "My mock tests used to take a day to draft. Now I generate ten PYQ-grounded MCQs in a minute — each with explanation, source citation, and contest notes if the official key was wrong.",
    bio: "Pedagogical tools — mock test generator, study note editor, exam pattern analytics, learner dashboards.",
  },
];

/* ─────────────────────────────────────────────────────────────────────
 * Feature catalog — expandable rows
 * ───────────────────────────────────────────────────────────────────── */

type Feature = {
  id: string;
  category: string;
  title: string;
  stat: string;
  detail: string;
  prerequisite: string;
};

const FEATURES: Feature[] = [
  {
    id: "f1",
    category: "Knowledge",
    title: "Knowledge Engine",
    stat: "62 docs · 25,862 chunks",
    detail: "PO Guide Part I & II, Postal Manual Vol II/V/VI Part III/VII, IT Modernization 2.0, FR-SR, SB Manual, PLI Rules — all extracted to searchable text with category tagging.",
    prerequisite: "Upload via /api/knowledge/ingest — auto-chunked and indexed",
  },
  {
    id: "f2",
    category: "Exam",
    title: "Exam Intelligence",
    stat: "95 PYQs · 7 circles · 2025",
    detail: "Telangana, West Bengal, Delhi, Maharashtra, Kerala, Odisha, AP — every question with correct answer, explanation, source citation, contest flags, and difficulty/importance/probability scores.",
    prerequisite: "Browse by circle, subject, topic, or search by keyword",
  },
  {
    id: "f3",
    category: "AI",
    title: "DAK AI — 3-layer fallback",
    stat: "GLM-4 → Llama 3.1 → Knowledge",
    detail: "Layer 1: ZAI direct REST (ZAI_API_KEY). Layer 2: OpenRouter free tier. Layer 3: knowledge-layer retrieval — never returns 'I can't connect.' Source-cited, role-aware, exam-focused.",
    prerequisite: "Set ZAI_API_KEY + OPENROUTER_API_KEY in Vercel env vars",
  },
  {
    id: "f4",
    category: "Calculators",
    title: "Calculators Hub",
    stat: "Postage · Maturity · Premium",
    detail: "Real India Post tariffs — letters, parcels, Speed Post documents and parcels, 6 distance zones, multiple weight slabs, GST 18% included with full breakdown. Plus RD/TD/MIS/SCSS maturity projections.",
    prerequisite: "No login required — open to all citizens",
  },
  {
    id: "f5",
    category: "Admin",
    title: "2FA Admin Authentication",
    stat: "SHA-256 + OTP",
    detail: "Password hashed with salt, OTP delivered via Gmail SMTP (email) and MSG91 (SMS to Indian mobiles), HMAC-SHA256 signed token with 1-hour expiry. Full admin console for governance.",
    prerequisite: "Configure EMAIL_APP_PASSWORD + MSG91_AUTH_KEY env vars",
  },
  {
    id: "f6",
    category: "Creative",
    title: "Calculus Lab + Boutique",
    stat: "2 showcase experiences",
    detail: "Calculus Lab: derivatives, integrals, ε-δ limits with KaTeX on graph paper. Boutique: India Post reimagined as a calm sanctuary. Both demonstrate the design system's range.",
    prerequisite: "Accessible from Academy and Citizen menus",
  },
];

/* ─────────────────────────────────────────────────────────────────────
 * Floating particles — slow drifting dots in the hero background
 * ───────────────────────────────────────────────────────────────────── */

function FloatingParticles({ count = 18 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 3,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 8,
        hue: ["#dc2626", "#ea580c", "#f59e0b", "#fbbf24"][i % 4],
      })),
    [count]
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: p.hue,
            boxShadow: `0 0 ${p.size * 4}px ${p.hue}`,
          }}
          animate={{
            y: [0, -60, 0],
            opacity: [0, 0.9, 0],
            scale: [0.5, 1.4, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Staggered word-by-word headline reveal
 * ───────────────────────────────────────────────────────────────────── */

function StaggeredHeadline() {
  const line1 = ["DAK", "OS,"];
  const line2 = ["breathed", "into"];
  const line3 = ["being."];

  const Word = ({ word, delay, accent = false }: { word: string; delay: number; accent?: boolean }) => (
    <motion.span
      initial={{ opacity: 0, y: 30, rotateX: -90 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.215, 0.61, 0.355, 1] }}
      className={`inline-block mr-[0.25em] ${accent ? "dak-text-gradient-animated" : ""}`}
    >
      {word}
    </motion.span>
  );

  return (
    <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6 font-bold tracking-tight text-foreground">
      <div>
        {line1.map((w, i) => (
          <Word key={w} word={w} delay={0.2 + i * 0.12} />
        ))}
      </div>
      <div>
        {line2.map((w, i) => (
          <Word key={w} word={w} delay={0.5 + i * 0.12} accent={i === 0} />
        ))}
      </div>
      <div>
        {line3.map((w, i) => (
          <Word key={w} word={w} delay={0.8 + i * 0.12} />
        ))}
      </div>
    </h1>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Scroll indicator — bouncing chevron at the bottom of hero
 * ───────────────────────────────────────────────────────────────────── */

function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
    >
      <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-4 w-4" />
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Breath Hero — CINEMATIC dark gradient with dramatic effects
 * ───────────────────────────────────────────────────────────────────── */

function BreathHero({ onEnter }: { onEnter: () => void }) {
  const [breathPhase, setBreathPhase] = useState<"in" | "out">("in");

  // Live date — updates daily so the date stamp always shows today
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setBreathPhase((p) => (p === "in" ? "out" : "in"));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Check for date rollover every minute — keeps stamp in sync across midnight
  useEffect(() => {
    const dateCheck = setInterval(() => {
      const now = new Date();
      const cur = today;
      if (now.getDate() !== cur.getDate() ||
          now.getMonth() !== cur.getMonth() ||
          now.getFullYear() !== cur.getFullYear()) {
        setToday(now);
      }
    }, 60000);
    return () => clearInterval(dateCheck);
  }, [today]);

  // Format the live date for the stamp: "DD MMM" and "YYYY"
  const dayMonth = today.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
  const year = String(today.getFullYear());

  return (
    <section
      className="relative min-h-[92vh] flex items-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 20% 30%, rgba(254, 215, 170, 0.5) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(254, 205, 211, 0.4) 0%, transparent 50%), linear-gradient(135deg, #fdfcf8 0%, #fff7ed 50%, #fef3c7 100%)",
      }}
    >
      {/* Soft sunbeam diagonals — light warm washes for light bg */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[10, 25, 40, 55, 70, 85].map((left, i) => (
          <motion.div
            key={i}
            className="absolute top-0 h-[140%] w-32 origin-top"
            style={{
              left: `${left}%`,
              background:
                "linear-gradient(180deg, rgba(255, 200, 100, 0.0) 0%, rgba(234, 88, 12, 0.12) 50%, rgba(220, 38, 38, 0.0) 100%)",
              transform: "rotate(18deg)",
              filter: "blur(3px)",
            }}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, delay: i * 0.6 }}
          />
        ))}
      </div>

      {/* Floating particles — soft warm dots */}
      <FloatingParticles count={18} />

      {/* Aurora ambient sweep — soft warm wash */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, rgba(220, 38, 38, 0.06), rgba(234, 88, 12, 0.06), rgba(245, 158, 11, 0.06), rgba(220, 38, 38, 0.06))",
          filter: "blur(60px)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Text column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Badge variant="outline" className="mb-5 border-primary/30 text-primary bg-primary/5">
              <Sparkles className="h-3 w-3 mr-1" /> Postal Intelligence OS · v1.0.0
            </Badge>
          </motion.div>

          <StaggeredHeadline />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
            className="text-lg md:text-xl leading-relaxed mb-8 max-w-md text-muted-foreground"
            style={{ lineHeight: 1.6 }}
          >
            One intelligent operating system for India Post — Academy, Office, Business, Citizen, and DAK AI
            in one calm, considered interface. Built for the rigorous, the curious, and the exam-ready.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px -2px rgba(220, 38, 38, 0.4), 0 0 40px -8px rgba(234, 88, 12, 0.2)",
                  "0 0 32px -2px rgba(220, 38, 38, 0.7), 0 0 64px -10px rgba(234, 88, 12, 0.4)",
                  "0 0 20px -2px rgba(220, 38, 38, 0.4), 0 0 40px -8px rgba(234, 88, 12, 0.2)",
                ],
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-full"
            >
              <Button
                size="lg"
                onClick={onEnter}
                className="rounded-full px-7 dak-gradient text-white border-0"
              >
                Enter DAK OS
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </motion.div>
            <a
              href="#modes"
              className="text-sm underline-offset-4 hover:underline text-primary"
            >
              Or explore the six modes →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="mt-12 flex items-center gap-3 text-xs text-muted-foreground"
          >
            <Wind className="h-3.5 w-3.5" />
            <span>Inhale · Exhale · Send</span>
            <span className="opacity-50">·</span>
            <span>Built by Shankar Jadhav</span>
          </motion.div>
        </div>

        {/* India Post Date Stamp Visual — circular rubber stamp with arced text */}
        <div className="relative h-[420px] md:h-[500px] flex items-center justify-center">
          {/* Radiating signal beams — short RF transmission from the stamp */}
          <div className="absolute inset-0 pointer-events-none">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 origin-left"
                style={{
                  width: "28%",
                  height: "1px",
                  background: `linear-gradient(90deg, rgba(234, 88, 12, 0.5) 0%, rgba(245, 158, 11, 0.15) 40%, transparent 100%)`,
                  transform: `rotate(${angle}deg)`,
                  transformOrigin: "0 50%",
                }}
                animate={{
                  opacity: [0, 0.7, 0],
                  scaleX: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Glow halo behind stamp — circular soft blur */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 180,
              height: 180,
              background: "radial-gradient(circle at center, rgba(234, 88, 12, 0.28) 0%, rgba(220, 38, 38, 0.16) 45%, transparent 70%)",
              filter: "blur(16px)",
            }}
            animate={{
              opacity: breathPhase === "in" ? [0.6, 1] : [1, 0.6],
              scale: breathPhase === "in" ? [1, 1.08] : [1.08, 1],
            }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* The India Post Date Stamp — circular rubber stamp design (small) */}
          <motion.div
            className="relative z-10"
            animate={{
              y: breathPhase === "in" ? [0, -6] : [-6, 0],
              rotate: breathPhase === "in" ? [-2, 2] : [2, -2],
            }}
            transition={{ duration: 2, ease: "easeInOut" }}
            style={{
              filter: "drop-shadow(0 8px 20px rgba(234, 88, 12, 0.3)) drop-shadow(0 0 16px rgba(220, 38, 38, 0.2))",
            }}
          >
            <svg
              width="140"
              height="140"
              viewBox="0 0 200 200"
              className="max-w-full h-auto"
            >
              <defs>
                {/* Arc paths for circular text — top arc (L-to-R via top) and bottom arc (L-to-R via bottom) */}
                <path id="topArc" d="M 32,100 A 68,68 0 0,1 168,100" fill="none" />
                <path id="bottomArc" d="M 32,100 A 68,68 0 0,0 168,100" fill="none" />
                <linearGradient id="dateStampInk" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="50%" stopColor="#ea580c" />
                  <stop offset="100%" stopColor="#9a3412" />
                </linearGradient>
                {/* Subtle ink texture — slight noise via turbulence */}
                <filter id="inkTexture" x="-5%" y="-5%" width="110%" height="110%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
                  <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.08 0" />
                  <feComposite in2="SourceGraphic" operator="in" />
                  <feMerge>
                    <feMergeNode in="SourceGraphic" />
                    <feMergeNode />
                  </feMerge>
                </filter>
              </defs>

              {/* Outer ring — bold */}
              <circle cx="100" cy="100" r="92" fill="none" stroke="url(#dateStampInk)" strokeWidth="3.5" />
              {/* Inner ring — thin, creates the classic double-ring date stamp look */}
              <circle cx="100" cy="100" r="85" fill="none" stroke="url(#dateStampInk)" strokeWidth="1.2" opacity="0.7" />

              {/* Top arc text: INDIA POST (arced across the top) */}
              <text
                fontSize="14"
                fontWeight="800"
                fill="#1f2937"
                letterSpacing="3.5"
                fontFamily="Inter, system-ui, sans-serif"
              >
                <textPath href="#topArc" startOffset="50%" textAnchor="middle">INDIA POST</textPath>
              </text>

              {/* Star separators at 9 o'clock and 3 o'clock (classic date stamp dividers) */}
              <text x="34" y="106" textAnchor="middle" fontSize="13" fill="#1f2937" fontWeight="700">★</text>
              <text x="166" y="106" textAnchor="middle" fontSize="13" fill="#1f2937" fontWeight="700">★</text>

              {/* Bottom arc text: भारतीय डाक (arced across the bottom) */}
              <text
                fontSize="11"
                fontWeight="700"
                fill="#1f2937"
                letterSpacing="2.5"
                fontFamily="Inter, system-ui, sans-serif"
              >
                <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">भारतीय डाक</textPath>
              </text>

              {/* Center top: DAK OS label */}
              <text
                x="100"
                y="82"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#9a3412"
                letterSpacing="2"
                fontFamily="Inter, system-ui, sans-serif"
              >
                DAK OS
              </text>

              {/* Upper divider line */}
              <line x1="58" y1="89" x2="142" y2="89" stroke="#9a3412" strokeWidth="0.6" opacity="0.6" />

              {/* Center: Date (day month) — large bold, the focal point of a date stamp. LIVE: today's date */}
              <text
                x="100"
                y="110"
                textAnchor="middle"
                fontSize="20"
                fontWeight="900"
                fill="#dc2626"
                letterSpacing="1"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {dayMonth}
              </text>

              {/* Center: Year — LIVE: current year */}
              <text
                x="100"
                y="126"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#dc2626"
                letterSpacing="3"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {year}
              </text>

              {/* Lower divider line */}
              <line x1="58" y1="133" x2="142" y2="133" stroke="#9a3412" strokeWidth="0.6" opacity="0.6" />

              {/* Center bottom: location/quality label */}
              <text
                x="100"
                y="146"
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill="#9a3412"
                letterSpacing="1.5"
                fontFamily="Inter, system-ui, sans-serif"
              >
                INTELLIGENCE
              </text>

              {/* Center bottom small: hindi tagline */}
              <text
                x="100"
                y="158"
                textAnchor="middle"
                fontSize="7"
                fontWeight="600"
                fill="#9a3412"
                letterSpacing="1"
                fontFamily="Inter, system-ui, sans-serif"
                opacity="0.8"
              >
                डाक अनुभव
              </text>
            </svg>
          </motion.div>

          {/* Floating quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-xs italic text-muted-foreground"
          >
            "Intelligence, sent with intention."
          </motion.div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Modes section — six pillars of DAK OS
 * ───────────────────────────────────────────────────────────────────── */

function ModesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="modes" className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary bg-primary/5">
            <Sparkles className="h-3 w-3 mr-1" /> Six modes
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 font-bold tracking-tight">
            One OS, <span className="dak-text-gradient">six</span> ways in
          </h2>
          <p className="max-w-xl mx-auto text-base leading-relaxed text-muted-foreground" style={{ lineHeight: 1.7 }}>
            Every mode is a complete workspace — not a tab, not a page, but a way of being with postal work.
            From the brisk vinyasa of Academy to the restorative stillness of Settings.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODES.map((m, i) => {
            const Icon = m.icon;
            const isHovered = hoveredId === m.id;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                onHoverStart={() => setHoveredId(m.id)}
                onHoverEnd={() => setHoveredId(null)}
                className="group relative rounded-2xl p-8 cursor-pointer overflow-hidden border border-border bg-card dak-card-hover"
              >
                <motion.div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${m.accent}`}
                />
                <div className="relative z-10">
                  <div className="flex items-baseline justify-between mb-2">
                    <div>
                      <h3
                        className={`text-2xl font-bold transition-colors duration-500 ${
                          isHovered ? "text-white" : "text-foreground"
                        }`}
                      >
                        {m.name}
                      </h3>
                      <div
                        className={`text-sm mt-0.5 transition-colors duration-500 ${
                          isHovered ? "text-white/80" : "text-muted-foreground"
                        }`}
                      >
                        {m.hindi} · {m.tagline}
                      </div>
                    </div>
                    <motion.div
                      animate={isHovered ? { rotate: 360, scale: 1.1 } : { rotate: 0, scale: 1 }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                      className={`h-10 w-10 rounded-lg flex items-center justify-center transition-colors duration-500 ${
                        isHovered ? "bg-white/20" : "bg-muted"
                      }`}
                    >
                      <Icon className={`h-5 w-5 transition-colors duration-500 ${isHovered ? "text-white" : "text-primary"}`} />
                    </motion.div>
                  </div>

                  <p
                    className={`text-base leading-relaxed mt-4 transition-colors duration-500 ${
                      isHovered ? "text-white/90" : "text-muted-foreground"
                    }`}
                    style={{ lineHeight: 1.65 }}
                  >
                    {m.description}
                  </p>

                  <div
                    className={`mt-5 text-lg italic font-medium transition-colors duration-500 ${
                      isHovered ? "text-white" : "text-primary"
                    }`}
                  >
                    "{m.quote}"
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Typewriter quote — types out character-by-character on hover
 * ───────────────────────────────────────────────────────────────────── */

function TypewriterQuote({ text, active }: { text: string; active: boolean }) {
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!active) {
      setDisplayed("");
      setTyping(false);
      return;
    }
    setTyping(true);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.substring(0, i));
      if (i >= text.length) {
        clearInterval(timer);
        setTyping(false);
      }
    }, 18);
    return () => clearInterval(timer);
  }, [active, text]);

  return (
    <p className="text-base md:text-lg leading-relaxed italic text-muted-foreground" style={{ lineHeight: 1.7 }}>
      "{displayed}
      {typing && (
        <span className="inline-block w-0.5 h-4 ml-0.5 align-middle animate-pulse bg-primary" />
      )}
      {displayed && !typing && '"'}
    </p>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Roles — Ken Burns zoom + typewriter quote
 * ───────────────────────────────────────────────────────────────────── */

function RolesSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary bg-primary/5">
            <Sparkles className="h-3 w-3 mr-1" /> Built for every role
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 font-bold tracking-tight">
            Why they <span className="dak-text-gradient">use it</span>
          </h2>
          <p className="max-w-xl mx-auto text-base text-muted-foreground" style={{ lineHeight: 1.7 }}>
            Hover over each portrait to hear their story — typed letter by letter, as if whispered across
            a wooden counter at the India Post office.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {ROLES.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              onHoverStart={() => setActive(r.id)}
              onHoverEnd={() => setActive(null)}
              className="text-center cursor-pointer group"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-5 overflow-hidden rounded-full border-2 border-border bg-gradient-to-br from-muted to-muted/50">
                <motion.div
                  className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${r.accent}`}
                  animate={active === r.id ? { scale: 1.12 } : { scale: 1 }}
                  transition={{ duration: 4, ease: "easeOut" }}
                >
                  <span className="text-3xl md:text-4xl font-bold text-white tracking-[0.05em]">
                    {r.initial}
                  </span>
                </motion.div>
                <div className="absolute inset-2 rounded-full border border-white/30" />
              </div>

              <div className="text-xs uppercase tracking-widest mb-1 text-primary">{r.circle}</div>
              <h3 className="text-2xl mb-1 font-bold text-foreground">{r.name}</h3>
              <div className="text-xs mb-4 text-muted-foreground">{r.years}</div>

              <div className="min-h-[140px] px-2">
                {active === r.id ? (
                  <TypewriterQuote text={r.quote} active={true} />
                ) : (
                  <p className="text-sm italic text-muted-foreground/70">{r.bio}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Feature catalog — expandable rows
 * ───────────────────────────────────────────────────────────────────── */

const FEATURE_ICONS: Record<string, LucideIcon> = {
  Knowledge: Database,
  Exam: Trophy,
  AI: Bot,
  Calculators: Calculator,
  Admin: Shield,
  Creative: Spline,
};

function FeaturesSection() {
  const [expanded, setExpanded] = useState<string | null>("f1");

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary bg-primary/5">
            <Database className="h-3 w-3 mr-1" /> What's inside
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 font-bold tracking-tight">
            Every <span className="dak-text-gradient">feature</span>, accounted for
          </h2>
          <p className="text-base text-muted-foreground">
            Tap any row to reveal the technical detail and setup requirements.
          </p>
        </motion.div>

        <div className="rounded-2xl overflow-hidden border border-border bg-card shadow-sm">
          {FEATURES.map((f, i) => {
            const isOpen = expanded === f.id;
            const Icon = FEATURE_ICONS[f.category] || Sparkles;
            return (
              <div key={f.id} style={{ borderTop: i === 0 ? "none" : "1px solid var(--border)" }}>
                <button
                  onClick={() => setExpanded(isOpen ? null : f.id)}
                  className="w-full text-left px-5 py-4 flex items-center gap-4 hover:bg-muted/40 transition-colors"
                >
                  {/* Category icon */}
                  <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>

                  {/* Title + category */}
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-primary">{f.category}</div>
                    <div className="text-base truncate font-semibold text-foreground">{f.title}</div>
                  </div>

                  {/* Stat */}
                  <div className="hidden sm:block flex-shrink-0 text-right">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Scope</div>
                    <div className="text-xs font-mono text-foreground/80">{f.stat}</div>
                  </div>

                  <ChevronDown
                    className="h-4 w-4 flex-shrink-0 transition-transform text-muted-foreground"
                    style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 grid sm:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-start gap-2">
                          <Search className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                          <div>
                            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                              What it does
                            </div>
                            <div className="text-foreground">{f.detail}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Check className="h-4 w-4 flex-shrink-0 mt-0.5 text-emerald-600" />
                          <div>
                            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                              How to access
                            </div>
                            <div className="text-foreground">{f.prerequisite}</div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Enter CTA — single button to enter the dashboard
 * ───────────────────────────────────────────────────────────────────── */

function EnterCTA({ onEnter }: { onEnter: () => void }) {
  return (
    <section id="book" className="py-24 px-6 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-10 md:p-14 text-center bg-card border border-border shadow-xl"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary bg-primary/5">
            <Sparkles className="h-3 w-3 mr-1" /> Ready when you are
          </Badge>
          <h2 className="text-3xl md:text-4xl mb-3 font-bold tracking-tight text-foreground">
            Begin where you are.
          </h2>
          <p className="max-w-md mx-auto mb-8 text-base text-muted-foreground" style={{ lineHeight: 1.7 }}>
            One click takes you to the dashboard. Pick a mode — Academy, Office, Business, Citizen — or
            just ask DAK AI. No setup, no pressure. Just an exhale and a beginning.
          </p>

          <Button
            size="lg"
            onClick={onEnter}
            className="rounded-full px-8 dak-gradient text-white dak-glow-primary"
          >
            Enter DAK OS Dashboard
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>

          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">62</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Documents</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">95</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">PYQs</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">3</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">AI Layers</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Main page — assembles all sections + opt-in chime
 * ───────────────────────────────────────────────────────────────────── */

export default function DakOSLanding({ onNavigate }: { onNavigate?: (s: string) => void }) {
  // One-time soft chime on first scroll (opt-in via state, no autoplay)
  const [chimed, setChimed] = useState(false);
  const [chimeEnabled, setChimeEnabled] = useState(false);

  useEffect(() => {
    if (!chimeEnabled || chimed) return;
    const onScroll = () => {
      if (window.scrollY > 50 && !chimed) {
        setChimed(true);
        try {
          const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = 660;
          osc.type = "sine";
          gain.gain.setValueAtTime(0.0001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.5);
          osc.start();
          osc.stop(ctx.currentTime + 1.5);
        } catch {
          /* no-op */
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [chimeEnabled, chimed]);

  const handleEnter = () => {
    if (onNavigate) onNavigate("dashboard");
  };

  return (
    <div className="bg-background text-foreground">
      {/* Top bar — sticky, glassmorphism with dark hero in mind */}
      <div className="sticky top-0 z-50 backdrop-blur-md px-6 py-3 flex items-center justify-between text-xs bg-card/80 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center dak-gradient dak-glow-primary">
            <Mail className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-semibold tracking-wide text-foreground">DAK OS · Postal Intelligence</span>
          <Badge variant="outline" className="ml-2 text-[9px] border-primary/30 text-primary hidden sm:inline-flex">
            v1.0.0
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setChimeEnabled((v) => !v)}
            className="flex items-center gap-1.5 hover:opacity-70 transition-opacity text-muted-foreground"
            title={chimeEnabled ? "Chime on — one soft tone at first scroll" : "Chime off — click to enable"}
          >
            <Wind className="h-3 w-3" />
            <span className="hidden sm:inline">{chimeEnabled ? "Chime on" : "Chime off"}</span>
          </button>
          <Button
            size="sm"
            onClick={handleEnter}
            className="rounded-full dak-gradient text-white"
          >
            Enter
            <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </div>

      <BreathHero onEnter={handleEnter} />
      <ModesSection />
      <RolesSection />
      <FeaturesSection />
      <EnterCTA onEnter={handleEnter} />

      {/* Footer */}
      <footer className="py-12 px-6 text-center bg-card border-t border-border">
        <div className="max-w-2xl mx-auto">
          <div className="text-lg mb-2 italic text-foreground">"Intelligence, sent with intention."</div>
          <div className="text-xs text-muted-foreground">
            DAK OS · Postal Intelligence Operating System · Built by Shankar Jadhav · v1.0.0
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>Current interest rates: Q3 FY26 · SB 4.0% · RD 6.7% · SCSS 8.2% · SSA 8.2%</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
