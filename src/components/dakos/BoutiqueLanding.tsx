"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Mail,
  Send,
  Clock,
  MapPin,
  Calendar,
  ChevronDown,
  Sparkles,
  Leaf,
  ArrowRight,
  Check,
  Wind,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/* ─────────────────────────────────────────────────────────────────────
 * Color tokens — calm boutique palette
 * ───────────────────────────────────────────────────────────────────── */

const TOKENS = {
  sand: "#e8dcc4",
  sandDeep: "#d9c8a8",
  sage: "#9caa92",
  sageDeep: "#6e7c5e",
  offWhite: "#fbf8f1",
  paper: "#f4ede0",
  terracotta: "#c97b5a",
  duskPink: "#d4a59a",
  ink: "#3a3528",
  inkSoft: "#5a5142",
};

/* ─────────────────────────────────────────────────────────────────────
 * Linen texture overlay
 * ───────────────────────────────────────────────────────────────────── */

function LinenBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-50"
      style={{
        backgroundImage: `
          repeating-linear-gradient(0deg, rgba(58, 53, 40, 0.025) 0px, rgba(58, 53, 40, 0.025) 1px, transparent 1px, transparent 3px),
          repeating-linear-gradient(90deg, rgba(58, 53, 40, 0.025) 0px, rgba(58, 53, 40, 0.025) 1px, transparent 1px, transparent 3px)
        `,
      }}
    />
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Hero — slow breathing visual
 * ───────────────────────────────────────────────────────────────────── */

function BreathHero() {
  // 4-second breath cycle: expand 2s in, contract 2s out
  const [breathPhase, setBreathPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    const interval = setInterval(() => {
      setBreathPhase((p) => (p === "in" ? "out" : "in"));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Soft sunbeam diagonal lines for ambient effect
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${TOKENS.offWhite} 0%, ${TOKENS.paper} 60%, ${TOKENS.sand} 100%)` }}>
      <LinenBackground />

      {/* Diagonal sunbeams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[15, 35, 55, 75].map((left, i) => (
          <motion.div
            key={i}
            className="absolute top-0 h-[140%] w-24 origin-top"
            style={{
              left: `${left}%`,
              background: `linear-gradient(180deg, rgba(255, 240, 210, 0.0) 0%, rgba(255, 240, 210, 0.18) 50%, rgba(255, 240, 210, 0.0) 100%)`,
              transform: "rotate(18deg)",
            }}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Text column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Badge
              className="mb-5 border whitespace-nowrap"
              style={{
                background: "rgba(110, 124, 94, 0.1)",
                color: TOKENS.sageDeep,
                borderColor: "rgba(110, 124, 94, 0.3)",
              }}
            >
              <Leaf className="h-3 w-3 mr-1" /> A quieter way to send
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6"
            style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif", fontWeight: 500, letterSpacing: "-0.02em" }}
          >
            Letters,
            <br />
            <em style={{ color: TOKENS.terracotta, fontStyle: "italic" }}>breathed</em> into
            <br />
            the world.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            className="text-lg md:text-xl leading-relaxed mb-8 max-w-md"
            style={{ color: TOKENS.inkSoft, fontFamily: "'Cormorant Garamond', Georgia, serif", lineHeight: 1.6 }}
          >
            India Post, reimagined as a sanctuary — slow, deliberate, considered.
            Every parcel a small ceremony. Every letter an intention.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#book">
              <Button
                size="lg"
                className="rounded-full px-7"
                style={{
                  background: TOKENS.terracotta,
                  color: TOKENS.offWhite,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Book your first visit
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </a>
            <a
              href="#practices"
              className="text-sm underline-offset-4 hover:underline"
              style={{ color: TOKENS.sageDeep, fontFamily: "'Inter', sans-serif" }}
            >
              Or learn what we offer →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 flex items-center gap-3 text-xs"
            style={{ color: TOKENS.inkSoft, opacity: 0.7 }}
          >
            <Wind className="h-3.5 w-3.5" />
            <span style={{ fontFamily: "'Inter', sans-serif" }}>
              Inhale · Exhale · Send
            </span>
          </motion.div>
        </div>

        {/* Breathing visual column */}
        <div className="relative h-[420px] md:h-[500px] flex items-center justify-center">
          {/* Multiple concentric breathing rings */}
          {[1, 0.7, 0.4].map((scale, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 320 * scale,
                height: 320 * scale,
                background: i === 0
                  ? `radial-gradient(circle, ${TOKENS.duskPink}55 0%, ${TOKENS.sand}99 70%, transparent 100%)`
                  : i === 1
                  ? `radial-gradient(circle, ${TOKENS.sage}33 0%, transparent 70%)`
                  : `radial-gradient(circle, ${TOKENS.terracotta}33 0%, transparent 70%)`,
                filter: "blur(2px)",
              }}
              animate={{
                scale: breathPhase === "in" ? [1, 1.15] : [1.15, 1],
                opacity: breathPhase === "in" ? [0.5, 0.85] : [0.85, 0.5],
              }}
              transition={{
                duration: 2,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Center stamp — India Post styled emblem */}
          <motion.div
            className="relative z-10 w-32 h-32 md:w-40 md:h-40 rounded-full flex flex-col items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${TOKENS.offWhite}, ${TOKENS.paper})`,
              boxShadow: `0 8px 32px rgba(58, 53, 40, 0.15), inset 0 0 0 2px ${TOKENS.terracotta}33, inset 0 0 0 4px ${TOKENS.offWhite}, inset 0 0 0 5px ${TOKENS.terracotta}`,
            }}
            animate={{
              scale: breathPhase === "in" ? [1, 1.04] : [1.04, 1],
            }}
            transition={{ duration: 2, ease: "easeInOut" }}
          >
            <Mail className="h-8 w-8 mb-1" style={{ color: TOKENS.terracotta }} />
            <div
              className="text-[9px] uppercase tracking-[0.2em] font-semibold text-center"
              style={{ color: TOKENS.ink, fontFamily: "'Inter', sans-serif" }}
            >
              India Post
            </div>
            <div
              className="text-[7px] uppercase tracking-[0.15em] mt-0.5"
              style={{ color: TOKENS.inkSoft, fontFamily: "'Inter', sans-serif" }}
            >
              भारतीय डाक
            </div>
          </motion.div>

          {/* Floating quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-xs italic"
            style={{ color: TOKENS.inkSoft, fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            "Send as if it matters."
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Practices — four pillars of boutique postal service
 * ───────────────────────────────────────────────────────────────────── */

type Practice = {
  id: string;
  name: string;
  hindi: string;
  duration: string;
  description: string;
  quote: string;
  gradient: string;
};

const PRACTICES: Practice[] = [
  {
    id: "speed",
    name: "Vinyasa Post",
    hindi: "तीव्र गति",
    duration: "24–48 hrs",
    description: "A flowing, breath-paced express service. For letters that arrive in rhythm — fast, yet never hurried. Each dispatch synchronized to a calm internal cadence.",
    quote: "Speed without strain.",
    gradient: `linear-gradient(135deg, ${TOKENS.duskPink}, ${TOKENS.terracotta})`,
  },
  {
    id: "yin",
    name: "Yin Registered",
    hindi: "धैर्य",
    duration: "3–5 days",
    description: "Slow, deep, sustained tracking. A registered letter held gently across long distances — proof of delivery as a quiet confirmation, not a shout.",
    quote: "Patience, with proof.",
    gradient: `linear-gradient(135deg, ${TOKENS.sage}, ${TOKENS.sageDeep})`,
  },
  {
    id: "restorative",
    name: "Restorative Parcel",
    hindi: "पुनर्स्थापन",
    duration: "5–7 days",
    description: "Insulated, padded, tended. Parcels that hold fragile things — heirlooms, photographs, sweets from home. Every corner wrapped with intention.",
    quote: "Hold what matters.",
    gradient: `linear-gradient(135deg, ${TOKENS.sand}, ${TOKENS.sandDeep})`,
  },
  {
    id: "breathwork",
    name: "Breathwork Savings",
    hindi: "श्वास",
    duration: "Recurring",
    description: "Small recurring deposits that compound like breath — RD, MIS, SCSS. A long exhale of financial wellbeing, weekly, monthly, seasonally.",
    quote: "Breathe in, save out.",
    gradient: `linear-gradient(135deg, ${TOKENS.offWhite}, ${TOKENS.sand})`,
  },
];

function PracticesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="practices" className="py-24 px-6" style={{ background: TOKENS.offWhite }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge
            className="mb-4 border"
            style={{
              background: `rgba(110, 124, 94, 0.1)`,
              color: TOKENS.sageDeep,
              borderColor: `rgba(110, 124, 94, 0.3)`,
            }}
          >
            <Sparkles className="h-3 w-3 mr-1" /> Four practices
          </Badge>
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500, letterSpacing: "-0.02em" }}
          >
            Choose your <em style={{ color: TOKENS.terracotta, fontStyle: "italic" }}>tempo</em>
          </h2>
          <p
            className="max-w-xl mx-auto text-base leading-relaxed"
            style={{ color: TOKENS.inkSoft, fontFamily: "'Cormorant Garamond', Georgia, serif", lineHeight: 1.7 }}
          >
            Each service is a practice — a way of being with what you send. From the brisk vinyasa of Speed Post to the restorative stillness of insured parcels.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {PRACTICES.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onHoverStart={() => setHoveredId(p.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative rounded-2xl p-8 cursor-pointer overflow-hidden border"
              style={{
                background: TOKENS.paper,
                borderColor: `${TOKENS.ink}15`,
              }}
            >
              {/* Soft gradient wash on hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: p.gradient }}
              />
              <div className="relative z-10">
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <h3
                      className="text-2xl md:text-3xl"
                      style={{
                        color: hoveredId === p.id ? TOKENS.offWhite : TOKENS.ink,
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontWeight: 500,
                        transition: "color 0.5s",
                      }}
                    >
                      {p.name}
                    </h3>
                    <div
                      className="text-sm mt-0.5"
                      style={{
                        color: hoveredId === p.id ? `${TOKENS.offWhite}cc` : TOKENS.sageDeep,
                        fontFamily: "'Inter', sans-serif",
                        transition: "color 0.5s",
                      }}
                    >
                      {p.hindi} · {p.duration}
                    </div>
                  </div>
                  <motion.div
                    animate={hoveredId === p.id ? { rotate: 360, scale: 1.1 } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                  >
                    <Leaf
                      className="h-5 w-5"
                      style={{
                        color: hoveredId === p.id ? TOKENS.offWhite : TOKENS.sage,
                        transition: "color 0.5s",
                      }}
                    />
                  </motion.div>
                </div>

                <p
                  className="text-base leading-relaxed mt-4"
                  style={{
                    color: hoveredId === p.id ? `${TOKENS.offWhite}ee` : TOKENS.inkSoft,
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    lineHeight: 1.65,
                    transition: "color 0.5s",
                  }}
                >
                  {p.description}
                </p>

                <div
                  className="mt-5 text-lg italic"
                  style={{
                    color: hoveredId === p.id ? TOKENS.offWhite : TOKENS.terracotta,
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    transition: "color 0.5s",
                  }}
                >
                  "{p.quote}"
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Postmaster bios — typewriter quote on hover
 * ───────────────────────────────────────────────────────────────────── */

type Postmaster = {
  id: string;
  name: string;
  circle: string;
  years: number;
  portrait: string; // emoji-free SVG initial
  initial: string;
  accent: string;
  quote: string;
  bio: string;
};

const POSTMASTERS: Postmaster[] = [
  {
    id: "pm1",
    name: "Anjali Iyer",
    circle: "Kerala Circle",
    years: 22,
    portrait: "",
    initial: "AI",
    accent: TOKENS.terracotta,
    quote: "I learned that a stamp carries more than a letter — it carries an intention. My counter is a small sanctuary where people bring their most important words.",
    bio: "Joined as PA in 2003. Now heads the Kochi Speed Post division. Teaches the 'calm counter' practice to new recruits.",
  },
  {
    id: "pm2",
    name: "Ravindra Deshpande",
    circle: "Maharashtra Circle",
    years: 31,
    portrait: "",
    initial: "RD",
    accent: TOKENS.sageDeep,
    quote: "Every parcel has a story. When you wrap it slowly, the person at the other end feels that care. Speed is fine — but attention is everything.",
    bio: "Three decades in parcel operations. Pioneered the padded-parcel protocol now used across western India circles.",
  },
  {
    id: "pm3",
    name: "Fatima Begum",
    circle: "Telangana Circle",
    years: 18,
    portrait: "",
    initial: "FB",
    accent: TOKENS.duskPink,
    quote: "Savings schemes are not products — they are promises. When a grandmother opens an RD for her granddaughter, I am witnessing a sixty-year exhale.",
    bio: "Savings bank specialist. Recognized by the Directorate for the highest MIS conversion rate in 2024.",
  },
];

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
    <p
      className="text-base md:text-lg leading-relaxed italic"
      style={{ color: TOKENS.inkSoft, fontFamily: "'Cormorant Garamond', Georgia, serif", lineHeight: 1.7 }}
    >
      "{displayed}
      {typing && <span className="inline-block w-0.5 h-4 ml-0.5 align-middle animate-pulse" style={{ background: TOKENS.terracotta }} />}
      {displayed && !typing && '"'}
    </p>
  );
}

function PostmasterBios() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="py-24 px-6" style={{ background: TOKENS.paper }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 border" style={{ background: `rgba(201, 123, 90, 0.1)`, color: TOKENS.terracotta, borderColor: `rgba(201, 123, 90, 0.3)` }}>
            <Sparkles className="h-3 w-3 mr-1" /> The postmasters
          </Badge>
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500, letterSpacing: "-0.02em" }}
          >
            Why we <em style={{ color: TOKENS.terracotta, fontStyle: "italic" }}>teach</em>
          </h2>
          <p className="max-w-xl mx-auto text-base" style={{ color: TOKENS.inkSoft, fontFamily: "'Cormorant Garamond', Georgia, serif", lineHeight: 1.7 }}>
            Hover over each portrait to hear their personal practice — typed letter by letter, as if whispered across a wooden counter.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {POSTMASTERS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              onHoverStart={() => setActive(p.id)}
              onHoverEnd={() => setActive(null)}
              className="text-center cursor-pointer group"
            >
              {/* Portrait — soft circular medallion with Ken Burns zoom on hover */}
              <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-5 overflow-hidden rounded-full" style={{ background: `linear-gradient(135deg, ${TOKENS.sand}, ${TOKENS.sandDeep})` }}>
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={active === p.id ? { scale: 1.12 } : { scale: 1 }}
                  transition={{ duration: 4, ease: "easeOut" }}
                  style={{
                    background: `radial-gradient(circle, ${p.accent}44 0%, ${TOKENS.sand}99 70%)`,
                  }}
                >
                  <span
                    className="text-3xl md:text-4xl font-semibold"
                    style={{
                      color: TOKENS.ink,
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {p.initial}
                  </span>
                </motion.div>
                {/* Decorative inner ring */}
                <div className="absolute inset-2 rounded-full border" style={{ borderColor: `${p.accent}55` }} />
              </div>

              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: TOKENS.sageDeep, fontFamily: "'Inter', sans-serif" }}>
                {p.circle}
              </div>
              <h3 className="text-2xl mb-1" style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>
                {p.name}
              </h3>
              <div className="text-xs mb-4" style={{ color: TOKENS.inkSoft, fontFamily: "'Inter', sans-serif" }}>
                {p.years} years at the counter
              </div>

              {/* Typewriter quote — appears on hover */}
              <div className="min-h-[120px] px-2">
                {active === p.id ? (
                  <TypewriterQuote text={p.quote} active={true} />
                ) : (
                  <p className="text-sm" style={{ color: `${TOKENS.inkSoft}99`, fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic" }}>
                    {p.bio}
                  </p>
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
 * Class schedule — calendar with expandable rows
 * ───────────────────────────────────────────────────────────────────── */

type Session = {
  id: string;
  day: string;
  date: string;
  time: string;
  practice: string;
  room: string;
  seats: number;
  total: number;
  prerequisite: string;
};

const SCHEDULE: Session[] = [
  { id: "s1", day: "Mon", date: "Jul 21", time: "07:00 – 08:00", practice: "Vinyasa Post (Speed Post express)", room: "Counter A · MG Road SO", seats: 3, total: 12, prerequisite: "None — bring an envelope" },
  { id: "s2", day: "Tue", date: "Jul 22", time: "10:30 – 11:30", practice: "Restorative Parcel (insured wrapping)", room: "Parcel Hub · Anna Salai", seats: 0, total: 8, prerequisite: "Item to be wrapped; insurance declaration" },
  { id: "s3", day: "Wed", date: "Jul 23", time: "06:30 – 07:30", practice: "Breathwork Savings (RD opening)", room: "SB Counter · Connaught Place HO", seats: 5, total: 10, prerequisite: "Aadhaar + PAN + ₹100 initial deposit" },
  { id: "s4", day: "Thu", date: "Jul 24", time: "16:00 – 17:00", practice: "Yin Registered (registered letter ritual)", room: "Registration Counter · Pune City SO", seats: 2, total: 15, prerequisite: "None — first-timers welcome" },
  { id: "s5", day: "Fri", date: "Jul 25", time: "09:00 – 10:00", practice: "Breathwork Savings (SCSS for seniors)", room: "SB Counter · Connaught Place HO", seats: 6, total: 10, prerequisite: "Age 60+; Aadhaar + PAN" },
  { id: "s6", day: "Sat", date: "Jul 26", time: "08:00 – 09:30", practice: "Restorative Parcel (heirloom wrapping)", room: "Parcel Hub · Anna Salai", seats: 1, total: 6, prerequisite: "Fragile item; prior consultation recommended" },
];

function ScheduleSection() {
  const [expanded, setExpanded] = useState<string | null>("s1");

  return (
    <section className="py-24 px-6" style={{ background: TOKENS.offWhite }}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 border" style={{ background: `rgba(110, 124, 94, 0.1)`, color: TOKENS.sageDeep, borderColor: `rgba(110, 124, 94, 0.3)` }}>
            <Calendar className="h-3 w-3 mr-1" /> This week
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4" style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500, letterSpacing: "-0.02em" }}>
            Schedule of <em style={{ color: TOKENS.terracotta, fontStyle: "italic" }}>sessions</em>
          </h2>
          <p className="text-base" style={{ color: TOKENS.inkSoft, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            Tap any row to reveal the room and prerequisites.
          </p>
        </motion.div>

        <div className="rounded-2xl overflow-hidden border" style={{ background: TOKENS.paper, borderColor: `${TOKENS.ink}15` }}>
          {SCHEDULE.map((s, i) => {
            const isOpen = expanded === s.id;
            const seatsLeft = s.seats;
            const isFull = seatsLeft === 0;
            return (
              <div
                key={s.id}
                style={{ borderTop: i === 0 ? "none" : `1px solid ${TOKENS.ink}10` }}
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : s.id)}
                  className="w-full text-left px-5 py-4 flex items-center gap-4 hover:bg-white/40 transition-colors"
                >
                  {/* Date block */}
                  <div className="flex-shrink-0 w-14 text-center">
                    <div className="text-[10px] uppercase tracking-widest" style={{ color: TOKENS.sageDeep, fontFamily: "'Inter', sans-serif" }}>{s.day}</div>
                    <div className="text-xl" style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>{s.date.split(" ")[1]}</div>
                  </div>

                  {/* Time + practice */}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs flex items-center gap-1" style={{ color: TOKENS.inkSoft, fontFamily: "'Inter', sans-serif" }}>
                      <Clock className="h-3 w-3" />
                      {s.time}
                    </div>
                    <div className="text-base truncate" style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>
                      {s.practice}
                    </div>
                  </div>

                  {/* Seats */}
                  <div className="flex-shrink-0 text-right">
                    {isFull ? (
                      <Badge variant="outline" className="text-[10px] border-current" style={{ color: TOKENS.terracotta }}>Full</Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px] border-current" style={{ color: TOKENS.sageDeep }}>
                        {seatsLeft} of {s.total} seats
                      </Badge>
                    )}
                  </div>

                  <ChevronDown
                    className="h-4 w-4 flex-shrink-0 transition-transform"
                    style={{ color: TOKENS.inkSoft, transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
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
                      <div className="px-5 pb-5 pt-1 grid sm:grid-cols-2 gap-4 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: TOKENS.terracotta }} />
                          <div>
                            <div className="text-[10px] uppercase tracking-widest" style={{ color: TOKENS.sageDeep }}>Studio room</div>
                            <div style={{ color: TOKENS.ink }}>{s.room}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Check className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: TOKENS.sageDeep }} />
                          <div>
                            <div className="text-[10px] uppercase tracking-widest" style={{ color: TOKENS.sageDeep }}>Prerequisite</div>
                            <div style={{ color: TOKENS.ink }}>{s.prerequisite}</div>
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
 * First visit free — capture form
 * ───────────────────────────────────────────────────────────────────── */

function FirstVisitForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", intent: "Vinyasa Post" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="book" className="py-24 px-6" style={{ background: `linear-gradient(135deg, ${TOKENS.sage} 0%, ${TOKENS.sageDeep} 100%)` }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl p-10 md:p-14 text-center"
          style={{ background: TOKENS.offWhite, boxShadow: `0 20px 60px ${TOKENS.ink}22` }}
        >
          <Badge className="mb-4 border" style={{ background: `rgba(201, 123, 90, 0.1)`, color: TOKENS.terracotta, borderColor: `rgba(201, 123, 90, 0.3)` }}>
            <Sparkles className="h-3 w-3 mr-1" /> First visit, free
          </Badge>
          <h2 className="text-3xl md:text-4xl mb-3" style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500, letterSpacing: "-0.02em" }}>
            Begin where you are.
          </h2>
          <p className="max-w-md mx-auto mb-8 text-base" style={{ color: TOKENS.inkSoft, fontFamily: "'Cormorant Garamond', Georgia, serif", lineHeight: 1.7 }}>
            Your first letter, your first parcel, your first RD — on us. No charge, no pressure. Just an exhale and a beginning.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: TOKENS.sage }}>
                <Check className="h-8 w-8" style={{ color: TOKENS.offWhite }} />
              </div>
              <h3 className="text-2xl mb-2" style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 }}>
                Welcome, {form.name || "friend"}.
              </h3>
              <p className="text-sm" style={{ color: TOKENS.inkSoft, fontFamily: "'Inter', sans-serif" }}>
                A postmaster from your nearest studio will reach out within two breaths (24 hours).
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left max-w-md mx-auto">
              <input
                type="text"
                placeholder="Your name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border outline-none"
                style={{
                  background: TOKENS.paper,
                  borderColor: `${TOKENS.ink}20`,
                  color: TOKENS.ink,
                  fontFamily: "'Inter', sans-serif",
                }}
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border outline-none"
                style={{
                  background: TOKENS.paper,
                  borderColor: `${TOKENS.ink}20`,
                  color: TOKENS.ink,
                  fontFamily: "'Inter', sans-serif",
                }}
              />
              <input
                type="tel"
                placeholder="Phone (with country code)"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border outline-none"
                style={{
                  background: TOKENS.paper,
                  borderColor: `${TOKENS.ink}20`,
                  color: TOKENS.ink,
                  fontFamily: "'Inter', sans-serif",
                }}
              />
              <select
                value={form.intent}
                onChange={(e) => setForm({ ...form, intent: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border outline-none"
                style={{
                  background: TOKENS.paper,
                  borderColor: `${TOKENS.ink}20`,
                  color: TOKENS.ink,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <option>Vinyasa Post</option>
                <option>Yin Registered</option>
                <option>Restorative Parcel</option>
                <option>Breathwork Savings</option>
              </select>
              <Button
                type="submit"
                size="lg"
                className="w-full rounded-xl"
                style={{
                  background: TOKENS.terracotta,
                  color: TOKENS.offWhite,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <Send className="h-4 w-4 mr-2" />
                Reserve my first visit
              </Button>
              <p className="text-[10px] text-center" style={{ color: `${TOKENS.inkSoft}aa`, fontFamily: "'Inter', sans-serif" }}>
                We'll send a calm confirmation. No newsletters, no urgency.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Main page
 * ───────────────────────────────────────────────────────────────────── */

export default function BoutiqueLanding({ onNavigate }: { onNavigate?: (s: string) => void }) {
  // One-time soft chime on first scroll (opt-in via state, no autoplay)
  const [chimed, setChimed] = useState(false);
  const [chimeEnabled, setChimeEnabled] = useState(false);

  useEffect(() => {
    if (!chimeEnabled || chimed) return;
    const onScroll = () => {
      if (window.scrollY > 50 && !chimed) {
        setChimed(true);
        try {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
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

  return (
    <div style={{ background: TOKENS.offWhite, color: TOKENS.ink, fontFamily: "'Inter', sans-serif" }}>
      {/* Top bar */}
      <div className="sticky top-0 z-50 backdrop-blur-md px-6 py-3 flex items-center justify-between text-xs" style={{ background: `${TOKENS.offWhite}ee`, borderBottom: `1px solid ${TOKENS.ink}10` }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: TOKENS.terracotta }}>
            <Mail className="h-3.5 w-3.5" style={{ color: TOKENS.offWhite }} />
          </div>
          <span className="font-semibold tracking-wide" style={{ color: TOKENS.ink, fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "1rem" }}>
            India Post · Boutique
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setChimeEnabled((v) => !v)}
            className="flex items-center gap-1.5 hover:opacity-70 transition-opacity"
            style={{ color: TOKENS.inkSoft }}
            title={chimeEnabled ? "Chime on — one soft tone at first scroll" : "Chime off — click to enable"}
          >
            <Wind className="h-3 w-3" />
            {chimeEnabled ? "Chime on" : "Chime off"}
          </button>
          {onNavigate && (
            <button
              onClick={() => onNavigate("dashboard")}
              className="hover:opacity-70 transition-opacity"
              style={{ color: TOKENS.inkSoft }}
            >
              ← Back to DAK OS
            </button>
          )}
        </div>
      </div>

      <BreathHero />
      <PracticesSection />
      <PostmasterBios />
      <ScheduleSection />
      <FirstVisitForm />

      {/* Footer */}
      <footer className="py-12 px-6 text-center" style={{ background: TOKENS.ink, color: `${TOKENS.offWhite}aa` }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-lg mb-2" style={{ color: TOKENS.offWhite, fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic" }}>
            "Send as if it matters."
          </div>
          <div className="text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
            India Post · Boutique Experience · An imagined reimagining · DAK OS
          </div>
        </div>
      </footer>
    </div>
  );
}
