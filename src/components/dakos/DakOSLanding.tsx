"use client";

import { motion } from "framer-motion";
import {
  Mail,
  ArrowRight,
  GraduationCap,
  Users,
  Globe,
  Calculator,
  Bot,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────
 * DAK 360 — Landing "The Door"
 * A short, light, colourful entrance: one screen of impression,
 * a second screen of doors, and nothing else to scroll through.
 * Fixed light palette (identical in light & dark mode):
 *   Cream #FFFBF4 · Ink #1F2937 · Post Red #C8102E
 *   Saffron #FF9933 · India Green #138808 · Sky #2E9BD6
 * ───────────────────────────────────────────────────────────────────── */

const CREAM = "#FFFBF4";
const INK = "#1F2937";
const POST_RED = "#C8102E";
const SAFFRON = "#FF9933";
const INDIA_GREEN = "#138808";
const SKY = "#2E9BD6";
const VIOLET = "#7C3AED";

const DOORS = [
  { id: "academy", name: "Academy", hindi: "अकादमी", icon: GraduationCap, color: SAFFRON },
  { id: "business", name: "Business", hindi: "व्यवसाय", icon: Users, color: POST_RED },
  { id: "citizen", name: "Citizen", hindi: "नागरिक", icon: Globe, color: INDIA_GREEN },
  { id: "calculators", name: "Calculators", hindi: "गणक", icon: Calculator, color: SKY },
  { id: "assistant", name: "DAK AI", hindi: "डाक एआई", icon: Bot, color: VIOLET },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: d, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function DakOSLanding({
  onNavigate,
}: {
  onNavigate: (section: string) => void;
}) {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="relative min-h-[100svh] w-full overflow-hidden" style={{ background: CREAM, color: INK }}>
      {/* ── colourful drifting backdrop (soft, light, not dark) ── */}
      <div className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full blur-3xl" style={{ background: "rgba(255,153,51,0.18)" }} />
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full blur-3xl" style={{ background: "rgba(46,155,214,0.14)" }} />
      <div className="pointer-events-none absolute bottom-24 -left-16 h-72 w-72 rounded-full blur-3xl" style={{ background: "rgba(19,136,8,0.12)" }} />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full blur-3xl" style={{ background: "rgba(200,16,46,0.10)" }} />

      {/* faint postal watermark stamp grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(200,16,46,0.05) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* ══ SCREEN 1 — the impression + the door ══ */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
        {/* emblem */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-7"
        >
          {/* rotating tricolour arc ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 rounded-full"
            style={{
              background: `conic-gradient(from 0deg, ${SAFFRON} 0deg 120deg, ${"#ffffff"} 120deg 240deg, ${INDIA_GREEN} 240deg 360deg)`,
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px))",
              opacity: 0.9,
            }}
          />
          {/* soft halo pulse */}
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.12, 0.35] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-8 rounded-full blur-2xl"
            style={{ background: "rgba(255,153,51,0.35)" }}
          />
          <div
            className="relative grid h-24 w-24 place-items-center rounded-full shadow-xl"
            style={{ background: `linear-gradient(135deg, ${POST_RED} 0%, #EA580C 55%, ${SAFFRON} 100%)` }}
          >
            <Mail className="h-11 w-11 text-white" strokeWidth={2.1} />
          </div>
        </motion.div>

        {/* wordmark */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.25}
          className="text-5xl font-black tracking-tight sm:text-6xl"
          style={{ color: INK }}
        >
          DAK <span style={{ color: POST_RED }}>360</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.4}
          className="mt-2 text-sm font-semibold tracking-[0.35em] uppercase"
          style={{ color: "rgba(31,41,55,0.55)" }}
        >
          डाक सेवा · जन सेवा
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.52}
          className="mt-5 max-w-md text-[15px] leading-relaxed"
          style={{ color: "rgba(31,41,55,0.75)" }}
        >
          India Post schemes, services and knowledge —
          <br className="hidden sm:block" /> organised in one clean, helpful app.
        </motion.p>

        {/* THE DOOR */}
        <motion.button
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.68}
          whileHover={{ scale: 1.045 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate("dashboard")}
          className="group relative mt-10 inline-flex items-center gap-3 rounded-2xl px-9 py-4 text-lg font-bold text-white shadow-2xl"
          style={{ background: `linear-gradient(135deg, ${POST_RED} 0%, #EA580C 60%, ${SAFFRON} 100%)`, boxShadow: "0 18px 44px -12px rgba(200,16,46,0.55)" }}
        >
          {/* breathing glow behind button */}
          <motion.span
            animate={{ opacity: [0.0, 0.5, 0.0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-2xl"
            style={{ boxShadow: "0 0 0 10px rgba(234,88,12,0.16)" }}
          />
          <Sparkles className="h-5 w-5" />
          Enter DAK 360
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
        </motion.button>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.85}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium"
          style={{ color: "rgba(31,41,55,0.5)" }}
        >
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5" style={{ color: INDIA_GREEN }} />
            Source-aware answers
          </span>
          <span>·</span>
          <span>{today}</span>
          <span>·</span>
          <span>No sign-in needed</span>
        </motion.div>

        {/* gentle scroll hint */}
        <motion.div
          animate={{ y: [0, 7, 0], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-6"
          aria-hidden
        >
          <ArrowRight className="h-4 w-4 rotate-90" style={{ color: "rgba(31,41,55,0.6)" }} />
        </motion.div>
      </section>

      {/* ══ SCREEN 2 — five doors, one line each. nothing more. ══ */}
      <section className="relative flex flex-col items-center justify-center px-6 pb-24 pt-4 text-center">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          custom={0}
          className="text-[11px] font-bold uppercase tracking-[0.3em]"
          style={{ color: "rgba(31,41,55,0.5)" }}
        >
          Where do you want to go?
        </motion.h2>

        <div className="mt-6 flex w-full max-w-3xl flex-wrap items-stretch justify-center gap-3">
          {DOORS.map((door, i) => {
            const Icon = door.icon;
            return (
              <motion.button
                key={door.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.08 + i * 0.07}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate(door.id)}
                className="flex min-w-[130px] flex-1 flex-col items-center gap-2 rounded-2xl border bg-white/85 px-5 py-5 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-lg"
                style={{ borderColor: `${door.color}33`, maxWidth: 170 }}
              >
                <span
                  className="grid h-11 w-11 place-items-center rounded-full text-white shadow-md"
                  style={{ background: `linear-gradient(135deg, ${door.color}, ${door.color}CC)` }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold" style={{ color: INK }}>{door.name}</span>
                <span className="text-[10px]" style={{ color: "rgba(31,41,55,0.45)" }}>{door.hindi}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.button
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          custom={0.5}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate("dashboard")}
          className="mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-3 text-sm font-bold text-white shadow-lg"
          style={{ background: INK }}
        >
          Or explore everything <ArrowRight className="h-4 w-4" />
        </motion.button>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          custom={0.62}
          className="mt-8 max-w-md text-[11px] leading-relaxed"
          style={{ color: "rgba(31,41,55,0.45)" }}
        >
          A companion for postal staff and customers · Always confirm rates and
          eligibility at the post office counter.
        </motion.p>
      </section>
    </div>
  );
}
