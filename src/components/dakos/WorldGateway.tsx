"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";

interface Props {
  active: boolean;
  /** Fired the moment the doors begin to part — switch the world underneath here. */
  onReveal: () => void;
  /** Fired once the gateway has fully opened and cleared away. */
  onDone: () => void;
}

// The doors carry the same deep-navy sky the visitor is leaving —
// #0A1F44 -> #10295C -> #0B2A5B with the same starlight dots as the
// landing — so stepping through feels like the same world continuing,
// not a hard jump. The gold edges, the postal seal and the tricolor
// thread are inherited from the India Post identity, and the light
// that bleeds through the opening seam is a slightly lighter navy —
// the dawn light of the new world on the other side of the door.
const DOOR_SKY = "linear-gradient(160deg, #0A1F44 0%, #10295C 55%, #0B2A5B 100%)";
const STARFIELD = "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)";
const TRICOLOR = "linear-gradient(180deg, #FF9933 0%, #FF9933 33.4%, #FFFFFF 33.4%, #FFFFFF 66.7%, #138808 66.7%, #138808 100%)";
const GOLD_EDGE = "linear-gradient(180deg, rgba(245,197,66,0) 0%, #F5C542 28%, #F5C542 72%, rgba(245,197,66,0) 100%)";
const NEW_WORLD_LIGHT = "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(30,74,158,0.5) 0%, rgba(22,51,122,0.22) 45%, transparent 75%)";

export default function WorldGateway({ active, onReveal, onDone }: Props) {
  const [open, setOpen] = useState(false);
  // Keep the latest callbacks without re-running the timeline effect.
  const revealRef = useRef(onReveal);
  const doneRef = useRef(onDone);

  // Sync latest callbacks — refs are only touched inside effects.
  useEffect(() => {
    revealRef.current = onReveal;
    doneRef.current = onDone;
  }, [onReveal, onDone]);

  useEffect(() => {
    if (!active) return;
    // Respect visitors who prefer reduced motion: step through instantly.
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealRef.current();
      doneRef.current();
      return;
    }
    // 0.00 - 0.88s: doors closed, the gold seal pulses and unlocks.
    // 0.88s:       doors part + the world switches underneath and the
    //              lighter new-world light blooms through the seam.
    // ~1.68s:      light faded — eyes adjusted to the new world.
    // 1.75s:       gateway fully cleared.
    const sealTimer = window.setTimeout(() => {
      setOpen(true);
      revealRef.current();
    }, 880);
    const doneTimer = window.setTimeout(() => doneRef.current(), 1750);
    return () => {
      window.clearTimeout(sealTimer);
      window.clearTimeout(doneTimer);
    };
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="world-gateway"
          className="fixed inset-0 z-[300] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="presentation"
        >
          {/* Light of the new world bleeding through the seam — slightly
              lighter navy. Blooms in as the doors part, then gently fades:
              eyes adjusting to the new world. */}
          <motion.div
            className="absolute inset-0"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: open ? [0, 1, 1, 0] : 0 }}
            transition={open ? { duration: 0.8, times: [0, 0.35, 0.65, 1], ease: "easeOut" } : { duration: 0.2 }}
            style={{ background: NEW_WORLD_LIGHT }}
          />

          {/* LEFT DOOR — same sky, same stars, gold-lit edge */}
          <motion.div
            className="absolute inset-y-0 left-0 w-[50.5%]"
            aria-hidden
            style={{ background: DOOR_SKY }}
            initial={{ x: 0 }}
            animate={{ x: open ? "-102%" : 0 }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-0 opacity-70" style={{ backgroundImage: STARFIELD, backgroundSize: "26px 26px" }} />
            <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 90% 70% at 100% 50%, rgba(30,74,158,0.18) 0%, transparent 60%)" }} />
            <div className="absolute inset-y-0 right-0 w-[3px]" style={{ background: GOLD_EDGE, boxShadow: "0 0 16px 1px rgba(245,197,66,0.5)" }} />
          </motion.div>

          {/* RIGHT DOOR — mirror */}
          <motion.div
            className="absolute inset-y-0 right-0 w-[50.5%]"
            aria-hidden
            style={{ background: DOOR_SKY }}
            initial={{ x: 0 }}
            animate={{ x: open ? "102%" : 0 }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-0 opacity-70" style={{ backgroundImage: STARFIELD, backgroundSize: "26px 26px" }} />
            <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 90% 70% at 0% 50%, rgba(30,74,158,0.18) 0%, transparent 60%)" }} />
            <div className="absolute inset-y-0 left-0 w-[3px]" style={{ background: GOLD_EDGE, boxShadow: "0 0 16px 1px rgba(245,197,66,0.5)" }} />
          </motion.div>

          {/* THE SEAL — gold ring, postal emblem, tricolor thread down the seam */}
          <AnimatePresence>
            {!open && (
              <motion.div
                className="absolute inset-0 grid place-items-center"
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.22, duration: 0.3 } }}
                exit={{ opacity: 0, scale: 1.12, transition: { duration: 0.22 } }}
              >
                {/* tricolor thread glowing down the closed seam */}
                <motion.div
                  className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.55 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                  style={{ background: TRICOLOR, boxShadow: "0 0 10px rgba(255,255,255,0.25)" }}
                />
                {/* gold seal ring with the postal mark */}
                <motion.div
                  className="relative grid h-24 w-24 place-items-center rounded-full"
                  initial={{ scale: 0.65, opacity: 0 }}
                  animate={{ scale: [0.65, 1.07, 1], opacity: 1 }}
                  transition={{ delay: 0.28, duration: 0.55, times: [0, 0.7, 1] }}
                  style={{
                    background: "radial-gradient(circle, rgba(22,51,122,0.95) 0%, rgba(10,31,68,0.95) 72%)",
                    border: "2px solid rgba(245,197,66,0.9)",
                    boxShadow: "0 0 46px rgba(245,197,66,0.35), inset 0 0 24px rgba(22,51,122,0.9)",
                  }}
                >
                  <Mail className="h-9 w-9" style={{ color: "#F5C542" }} />
                </motion.div>
                {/* unlocking pulse wave */}
                <motion.div
                  className="absolute rounded-full"
                  initial={{ scale: 0.85, opacity: 0.75 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ delay: 0.45, duration: 1, repeat: Infinity, ease: "easeOut" }}
                  style={{ width: 96, height: 96, border: "1px solid rgba(245,197,66,0.55)" }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
