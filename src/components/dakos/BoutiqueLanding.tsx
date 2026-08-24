"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Package,
  PiggyBank,
  Shield,
  Stamp,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/* ─────────────────────────────────────────────────────────────────────
 * Postal practices — real India Post services reimagined as boutique rituals
 * ───────────────────────────────────────────────────────────────────── */

type Practice = {
  id: string;
  name: string;
  hindi: string;
  duration: string;
  description: string;
  quote: string;
  icon: LucideIcon;
  accent: string; // tailwind gradient classes
};

const PRACTICES: Practice[] = [
  {
    id: "speed",
    name: "Speed Post",
    hindi: "तीव्र गति",
    duration: "24–48 hrs",
    description:
      "A flowing, breath-paced express service. Letters that arrive in rhythm — fast, yet never hurried. Each dispatch synchronized to a calm internal cadence, traced end-to-end with live tracking.",
    quote: "Speed without strain.",
    icon: Send,
    accent: "from-red-500 to-orange-500",
  },
  {
    id: "registered",
    name: "Registered Post",
    hindi: "धैर्य",
    duration: "3–5 days",
    description:
      "Slow, deep, sustained tracking. A registered letter held gently across long distances — proof of delivery as a quiet confirmation, not a shout. Every handover acknowledged, every step signed.",
    quote: "Patience, with proof.",
    icon: Shield,
    accent: "from-orange-500 to-amber-500",
  },
  {
    id: "parcel",
    name: "Insured Parcel",
    hindi: "पुनर्स्थापन",
    duration: "5–7 days",
    description:
      "Insulated, padded, tended. Parcels that hold fragile things — heirlooms, photographs, sweets from home. Every corner wrapped with intention, every seam sealed with care.",
    quote: "Hold what matters.",
    icon: Package,
    accent: "from-amber-500 to-yellow-500",
  },
  {
    id: "savings",
    name: "Savings & RD",
    hindi: "श्वास",
    duration: "Recurring",
    description:
      "Small recurring deposits that compound like breath — RD, MIS, SCSS, KVP. A long exhale of financial wellbeing, weekly, monthly, seasonally. The future, inhaled today.",
    quote: "Breathe in, save out.",
    icon: PiggyBank,
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: "pli",
    name: "PLI / RPLI",
    hindi: "रक्षा",
    duration: "Lifelong",
    description:
      "Postal Life Insurance — a protective cover held over families for generations. Not a product but a promise, renewed each year like a slow exhale of security across decades.",
    quote: "Cover, like canopy.",
    icon: Shield,
    accent: "from-rose-500 to-red-500",
  },
  {
    id: "philately",
    name: "Philately",
    hindi: "संग्रह",
    duration: "Timeless",
    description:
      "The mindful art of collecting stamps — tiny windows into history, culture, and design. Each stamp a small meditation, each album a quiet museum curated by hand.",
    quote: "Collect, slowly.",
    icon: Stamp,
    accent: "from-purple-500 to-fuchsia-500",
  },
];

/* ─────────────────────────────────────────────────────────────────────
 * Postmasters — typewriter quote on hover
 * ───────────────────────────────────────────────────────────────────── */

type Postmaster = {
  id: string;
  name: string;
  circle: string;
  years: number;
  initial: string;
  accent: string; // tailwind gradient
  quote: string;
  bio: string;
};

const POSTMASTERS: Postmaster[] = [
  {
    id: "pm1",
    name: "Anjali Iyer",
    circle: "Kerala Circle",
    years: 22,
    initial: "AI",
    accent: "from-red-500 to-orange-500",
    quote:
      "I learned that a stamp carries more than a letter — it carries an intention. My counter is a small sanctuary where people bring their most important words.",
    bio: "Joined as PA in 2003. Now heads the Kochi Speed Post division. Teaches the 'calm counter' practice to new recruits.",
  },
  {
    id: "pm2",
    name: "Ravindra Deshpande",
    circle: "Maharashtra Circle",
    years: 31,
    initial: "RD",
    accent: "from-orange-500 to-amber-500",
    quote:
      "Every parcel has a story. When you wrap it slowly, the person at the other end feels that care. Speed is fine — but attention is everything.",
    bio: "Three decades in parcel operations. Pioneered the padded-parcel protocol now used across western India circles.",
  },
  {
    id: "pm3",
    name: "Fatima Begum",
    circle: "Telangana Circle",
    years: 18,
    initial: "FB",
    accent: "from-emerald-500 to-teal-500",
    quote:
      "Savings schemes are not products — they are promises. When a grandmother opens an RD for her granddaughter, I am witnessing a sixty-year exhale.",
    bio: "Savings bank specialist. Recognized by the Directorate for the highest MIS conversion rate in 2024.",
  },
];

/* ─────────────────────────────────────────────────────────────────────
 * Schedule — weekly counter sessions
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
  { id: "s1", day: "Mon", date: "Jul 21", time: "07:00 – 08:00", practice: "Speed Post express dispatch", room: "Counter A · MG Road SO", seats: 3, total: 12, prerequisite: "None — bring an envelope" },
  { id: "s2", day: "Tue", date: "Jul 22", time: "10:30 – 11:30", practice: "Insured Parcel wrapping ritual", room: "Parcel Hub · Anna Salai", seats: 0, total: 8, prerequisite: "Item to be wrapped; insurance declaration" },
  { id: "s3", day: "Wed", date: "Jul 23", time: "06:30 – 07:30", practice: "RD account opening", room: "SB Counter · Connaught Place HO", seats: 5, total: 10, prerequisite: "Aadhaar + PAN + ₹100 initial deposit" },
  { id: "s4", day: "Thu", date: "Jul 24", time: "16:00 – 17:00", practice: "Registered Post ceremony", room: "Registration Counter · Pune City SO", seats: 2, total: 15, prerequisite: "None — first-timers welcome" },
  { id: "s5", day: "Fri", date: "Jul 25", time: "09:00 – 10:00", practice: "SCSS for seniors", room: "SB Counter · Connaught Place HO", seats: 6, total: 10, prerequisite: "Age 60+; Aadhaar + PAN" },
  { id: "s6", day: "Sat", date: "Jul 26", time: "08:00 – 09:30", practice: "Philately circle — new releases", room: "Philately Bureau · Mumbai GPO", seats: 1, total: 6, prerequisite: "Curiosity; membership optional" },
];

/* ─────────────────────────────────────────────────────────────────────
 * Breath Hero — 4-second breath cycle with India Post emblem
 * ───────────────────────────────────────────────────────────────────── */

function BreathHero() {
  // 4-second breath cycle: 2s in, 2s out
  const [breathPhase, setBreathPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    const interval = setInterval(() => {
      setBreathPhase((p) => (p === "in" ? "out" : "in"));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-background dak-aurora">
      {/* Soft sunbeam diagonal lines for ambient effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[15, 35, 55, 75].map((left, i) => (
          <motion.div
            key={i}
            className="absolute top-0 h-[140%] w-24 origin-top"
            style={{
              left: `${left}%`,
              background:
                "linear-gradient(180deg, rgba(220, 38, 38, 0.0) 0%, rgba(234, 88, 12, 0.10) 50%, rgba(220, 38, 38, 0.0) 100%)",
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
            <Badge variant="outline" className="mb-5 border-primary/30 text-primary bg-primary/5">
              <Leaf className="h-3 w-3 mr-1" /> A quieter way to send
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6 font-bold tracking-tight"
          >
            Letters,
            <br />
            <span className="dak-text-gradient">breathed</span> into
            <br />
            the world.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            className="text-lg md:text-xl leading-relaxed mb-8 max-w-md text-muted-foreground"
            style={{ lineHeight: 1.6 }}
          >
            India Post, reimagined as a sanctuary — slow, deliberate, considered.
            Every parcel a small ceremony. Every letter an intention.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#book">
              <Button size="lg" className="rounded-full px-7 dak-gradient text-white dak-glow-primary">
                Book your first visit
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </a>
            <a href="#practices" className="text-sm underline-offset-4 hover:underline text-primary">
              Or learn what we offer →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 flex items-center gap-3 text-xs text-muted-foreground"
          >
            <Wind className="h-3.5 w-3.5" />
            <span>Inhale · Exhale · Send</span>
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
                background:
                  i === 0
                    ? "radial-gradient(circle, rgba(234, 88, 12, 0.25) 0%, rgba(245, 158, 11, 0.15) 70%, transparent 100%)"
                    : i === 1
                    ? "radial-gradient(circle, rgba(220, 38, 38, 0.18) 0%, transparent 70%)"
                    : "radial-gradient(circle, rgba(245, 158, 11, 0.18) 0%, transparent 70%)",
                filter: "blur(2px)",
              }}
              animate={{
                scale: breathPhase === "in" ? [1, 1.15] : [1.15, 1],
                opacity: breathPhase === "in" ? [0.5, 0.85] : [0.85, 0.5],
              }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          ))}

          {/* Center stamp — India Post styled emblem */}
          <motion.div
            className="relative z-10 w-32 h-32 md:w-40 md:h-40 rounded-full flex flex-col items-center justify-center bg-card border-2 border-primary/30 dak-glow-primary"
            animate={{
              scale: breathPhase === "in" ? [1, 1.04] : [1.04, 1],
            }}
            transition={{ duration: 2, ease: "easeInOut" }}
          >
            <Mail className="h-8 w-8 mb-1 text-primary" />
            <div className="text-[9px] uppercase tracking-[0.2em] font-semibold text-center text-foreground">
              India Post
            </div>
            <div className="text-[7px] uppercase tracking-[0.15em] mt-0.5 text-muted-foreground">
              भारतीय डाक
            </div>
          </motion.div>

          {/* Floating quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-xs italic text-muted-foreground"
          >
            "Send as if it matters."
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Practices — six boutique postal rituals
 * ───────────────────────────────────────────────────────────────────── */

function PracticesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="practices" className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary bg-primary/5">
            <Sparkles className="h-3 w-3 mr-1" /> Six practices
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 font-bold tracking-tight">
            Choose your <span className="dak-text-gradient">tempo</span>
          </h2>
          <p className="max-w-xl mx-auto text-base leading-relaxed text-muted-foreground" style={{ lineHeight: 1.7 }}>
            Each service is a practice — a way of being with what you send. From the brisk vinyasa of Speed Post
            to the restorative stillness of insured parcels and the slow compounding of savings.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRACTICES.map((p, i) => {
            const Icon = p.icon;
            const isHovered = hoveredId === p.id;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                onHoverStart={() => setHoveredId(p.id)}
                onHoverEnd={() => setHoveredId(null)}
                className="group relative rounded-2xl p-8 cursor-pointer overflow-hidden border border-border bg-card dak-card-hover"
              >
                {/* Soft gradient wash on hover */}
                <motion.div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${p.accent}`}
                />
                <div className="relative z-10">
                  <div className="flex items-baseline justify-between mb-2">
                    <div>
                      <h3
                        className={`text-2xl font-bold transition-colors duration-500 ${
                          isHovered ? "text-white" : "text-foreground"
                        }`}
                      >
                        {p.name}
                      </h3>
                      <div
                        className={`text-sm mt-0.5 transition-colors duration-500 ${
                          isHovered ? "text-white/80" : "text-muted-foreground"
                        }`}
                      >
                        {p.hindi} · {p.duration}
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
                    {p.description}
                  </p>

                  <div
                    className={`mt-5 text-lg italic font-medium transition-colors duration-500 ${
                      isHovered ? "text-white" : "text-primary"
                    }`}
                  >
                    "{p.quote}"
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
 * Postmaster bios — Ken Burns zoom on hover + typewriter quote
 * ───────────────────────────────────────────────────────────────────── */

function PostmasterBios() {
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
            <Sparkles className="h-3 w-3 mr-1" /> The postmasters
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 font-bold tracking-tight">
            Why we <span className="dak-text-gradient">teach</span>
          </h2>
          <p className="max-w-xl mx-auto text-base text-muted-foreground" style={{ lineHeight: 1.7 }}>
            Hover over each portrait to hear their personal practice — typed letter by letter, as if whispered
            across a wooden counter.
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
              <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-5 overflow-hidden rounded-full border-2 border-border bg-gradient-to-br from-muted to-muted/50">
                <motion.div
                  className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${p.accent}`}
                  animate={active === p.id ? { scale: 1.12 } : { scale: 1 }}
                  transition={{ duration: 4, ease: "easeOut" }}
                >
                  <span className="text-3xl md:text-4xl font-bold text-white tracking-[0.05em]">
                    {p.initial}
                  </span>
                </motion.div>
                {/* Decorative inner ring */}
                <div className="absolute inset-2 rounded-full border border-white/30" />
              </div>

              <div className="text-xs uppercase tracking-widest mb-1 text-primary"> {p.circle} </div>
              <h3 className="text-2xl mb-1 font-bold text-foreground">{p.name}</h3>
              <div className="text-xs mb-4 text-muted-foreground">{p.years} years at the counter</div>

              {/* Typewriter quote — appears on hover */}
              <div className="min-h-[120px] px-2">
                {active === p.id ? (
                  <TypewriterQuote text={p.quote} active={true} />
                ) : (
                  <p className="text-sm italic text-muted-foreground/70">{p.bio}</p>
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
 * Schedule — expandable rows revealing room + prerequisites
 * ───────────────────────────────────────────────────────────────────── */

function ScheduleSection() {
  const [expanded, setExpanded] = useState<string | null>("s1");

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
            <Calendar className="h-3 w-3 mr-1" /> This week
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 font-bold tracking-tight">
            Schedule of <span className="dak-text-gradient">sessions</span>
          </h2>
          <p className="text-base text-muted-foreground">Tap any row to reveal the room and prerequisites.</p>
        </motion.div>

        <div className="rounded-2xl overflow-hidden border border-border bg-card shadow-sm">
          {SCHEDULE.map((s, i) => {
            const isOpen = expanded === s.id;
            const seatsLeft = s.seats;
            const isFull = seatsLeft === 0;
            return (
              <div key={s.id} style={{ borderTop: i === 0 ? "none" : "1px solid var(--border)" }}>
                <button
                  onClick={() => setExpanded(isOpen ? null : s.id)}
                  className="w-full text-left px-5 py-4 flex items-center gap-4 hover:bg-muted/40 transition-colors"
                >
                  {/* Date block */}
                  <div className="flex-shrink-0 w-14 text-center">
                    <div className="text-[10px] uppercase tracking-widest text-primary">{s.day}</div>
                    <div className="text-xl font-bold text-foreground">{s.date.split(" ")[1]}</div>
                  </div>

                  {/* Time + practice */}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {s.time}
                    </div>
                    <div className="text-base truncate font-semibold text-foreground">{s.practice}</div>
                  </div>

                  {/* Seats */}
                  <div className="flex-shrink-0 text-right">
                    {isFull ? (
                      <Badge variant="outline" className="text-[10px] border-destructive/40 text-destructive">
                        Full
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px] border-primary/40 text-primary">
                        {seatsLeft} of {s.total} seats
                      </Badge>
                    )}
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
                          <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary" />
                          <div>
                            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                              Studio room
                            </div>
                            <div className="text-foreground">{s.room}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Check className="h-4 w-4 flex-shrink-0 mt-0.5 text-emerald-600" />
                          <div>
                            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                              Prerequisite
                            </div>
                            <div className="text-foreground">{s.prerequisite}</div>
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
 * First visit free — capture form with primary CTA
 * ───────────────────────────────────────────────────────────────────── */

function FirstVisitForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", intent: "Speed Post" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            <Sparkles className="h-3 w-3 mr-1" /> First visit, free
          </Badge>
          <h2 className="text-3xl md:text-4xl mb-3 font-bold tracking-tight text-foreground">
            Begin where you are.
          </h2>
          <p className="max-w-md mx-auto mb-8 text-base text-muted-foreground" style={{ lineHeight: 1.7 }}>
            Your first letter, your first parcel, your first RD — on us. No charge, no pressure. Just an exhale
            and a beginning.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center dak-gradient dak-glow-primary">
                <Check className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl mb-2 font-bold text-foreground">
                Welcome, {form.name || "friend"}.
              </h3>
              <p className="text-sm text-muted-foreground">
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
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <input
                type="tel"
                placeholder="Phone (with country code)"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <select
                value={form.intent}
                onChange={(e) => setForm({ ...form, intent: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              >
                <option>Speed Post</option>
                <option>Registered Post</option>
                <option>Insured Parcel</option>
                <option>Savings & RD</option>
                <option>PLI / RPLI</option>
                <option>Philately</option>
              </select>
              <Button type="submit" size="lg" className="w-full rounded-xl dak-gradient text-white dak-glow-primary">
                <Send className="h-4 w-4 mr-2" />
                Reserve my first visit
              </Button>
              <p className="text-[10px] text-center text-muted-foreground">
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
 * Main page — assembles all sections + opt-in chime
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

  return (
    <div className="bg-background text-foreground">
      {/* Top bar — sticky, glassmorphism */}
      <div className="sticky top-0 z-50 backdrop-blur-md px-6 py-3 flex items-center justify-between text-xs dak-glass border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center dak-gradient">
            <Mail className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-semibold tracking-wide text-foreground">India Post · Boutique</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setChimeEnabled((v) => !v)}
            className="flex items-center gap-1.5 hover:opacity-70 transition-opacity text-muted-foreground"
            title={chimeEnabled ? "Chime on — one soft tone at first scroll" : "Chime off — click to enable"}
          >
            <Wind className="h-3 w-3" />
            {chimeEnabled ? "Chime on" : "Chime off"}
          </button>
          {onNavigate && (
            <button
              onClick={() => onNavigate("dashboard")}
              className="hover:opacity-70 transition-opacity text-muted-foreground"
            >
              ← Back to DAK 360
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
      <footer className="py-12 px-6 text-center bg-card border-t border-border">
        <div className="max-w-2xl mx-auto">
          <div className="text-lg mb-2 italic text-foreground">"Send as if it matters."</div>
          <div className="text-xs text-muted-foreground">
            India Post · Boutique Experience · An imagined reimagining · DAK 360
          </div>
        </div>
      </footer>
    </div>
  );
}
