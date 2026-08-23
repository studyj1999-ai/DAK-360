"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface LiveOrbBackdropProps {
  onOrbClick?: () => void;
  density?: "normal" | "dense";
  className?: string;
  children?: React.ReactNode;
}

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  baseAlpha: number;
  hue: "gold" | "white" | "red";
  mode: "ambient" | "inflow";
  angle: number;
  swaySpeed: number;
}

/**
 * LiveOrbBackdrop — a continuously running cinematic canvas behind the
 * dashboard greeting. Two particle populations:
 *  - "ambient": slow drifting sparks across the whole banner (atmosphere)
 *  - "inflow": spawn at the edges and drift toward the orb, fading as they
 *    arrive (gives the "energy flowing into the AI" feel)
 *
 * Respects prefers-reduced-motion and pauses when the tab/section isn't
 * visible, so it never drains battery for nothing.
 */
export default function LiveOrbBackdrop({ onOrbClick, density = "dense", className = "", children }: LiveOrbBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const orbPosRef = useRef({ x: 0, y: 0 });
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [orbHover, setOrbHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isSmall = () => window.innerWidth < 640;
    const baseCount = density === "dense" ? 130 : 70;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = container!.clientWidth;
      const h = container!.clientHeight;
      sizeRef.current = { w, h, dpr };
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = w + "px";
      canvas!.style.height = h + "px";
      orbPosRef.current = { x: w * 0.84, y: h * 0.5 };
      seedParticles();
    }

    function seedParticles() {
      const { w, h } = sizeRef.current;
      const count = isSmall() ? Math.round(baseCount * 0.55) : baseCount;
      const arr: Particle[] = [];
      for (let i = 0; i < count; i++) {
        arr.push(makeAmbient(w, h));
      }
      particlesRef.current = arr;
    }

    function makeAmbient(w: number, h: number): Particle {
      return {
        x: Math.random() * w, y: Math.random() * h,
        vx: 0, vy: 0,
        r: Math.random() * 1.6 + 0.5,
        baseAlpha: Math.random() * 0.45 + 0.12,
        hue: Math.random() > 0.75 ? "white" : "gold",
        mode: "ambient",
        angle: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.6 + 0.2,
      };
    }

    function makeInflow(w: number, h: number): Particle {
      const edge = Math.floor(Math.random() * 4);
      let x = 0, y = 0;
      if (edge === 0) { x = -10; y = Math.random() * h; }
      else if (edge === 1) { x = w + 10; y = Math.random() * h; }
      else if (edge === 2) { x = Math.random() * w; y = -10; }
      else { x = Math.random() * w; y = h + 10; }
      return {
        x, y, vx: 0, vy: 0,
        r: Math.random() * 1.4 + 0.6,
        baseAlpha: Math.random() * 0.5 + 0.3,
        hue: Math.random() > 0.5 ? "gold" : "red",
        mode: "inflow",
        angle: 0,
        swaySpeed: Math.random() * 0.02 + 0.012,
      };
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let inflowTimer = 0;
    let visible = true;
    let t = 0;

    function onPointerMove(e: PointerEvent) {
      const rect = container!.getBoundingClientRect();
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    }
    function onPointerLeave() { pointerRef.current.active = false; }
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    function onVisibility() { visible = document.visibilityState === "visible"; }
    document.addEventListener("visibilitychange", onVisibility);

    function draw() {
      if (reducedMotion) return; // static fallback handled in CSS/markup
      t++;
      const { w, h, dpr } = sizeRef.current;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      // gentle inflow spawn — denser stream feels more "alive"
      inflowTimer++;
      const spawnRate = density === "dense" ? 4 : 9;
      if (visible && inflowTimer % spawnRate === 0 && particlesRef.current.length < 260) {
        particlesRef.current.push(makeInflow(w, h));
      }

      const orb = orbPosRef.current;
      const pointer = pointerRef.current;

      ctx!.globalCompositeOperation = "lighter";
      particlesRef.current = particlesRef.current.filter((p) => {
        if (p.mode === "ambient") {
          p.angle += 0.004 * p.swaySpeed;
          p.x += Math.sin(p.angle) * 0.25;
          p.y -= p.swaySpeed * 0.18;
          if (pointer.active) {
            const dx = p.x - pointer.x, dy = p.y - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d < 90 && d > 0.1) { p.x += (dx / d) * 0.3; p.y += (dy / d) * 0.3; }
          }
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
        } else {
          const dx = orb.x - p.x, dy = orb.y - p.y;
          const dist = Math.hypot(dx, dy);
          p.x += dx * p.swaySpeed;
          p.y += dy * p.swaySpeed;
          p.baseAlpha *= 0.975;
          if (dist < 14 || p.baseAlpha < 0.02) return false;
        }
        const color = p.hue === "gold" ? "255,206,107" : p.hue === "red" ? "248,113,113" : "255,255,255";
        const flicker = 0.7 + Math.sin(t * 0.05 + p.x) * 0.3;
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${color},${Math.max(0, p.baseAlpha * flicker)})`;
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
        return true;
      });

      // faint connective threads between nearby ambient particles — adds density/cinematic web feel
      if (density === "dense") {
        ctx!.globalAlpha = 0.08;
        ctx!.strokeStyle = "rgba(255,206,107,0.5)";
        ctx!.lineWidth = 0.4;
        const pts = particlesRef.current;
        for (let i = 0; i < pts.length; i += 3) {
          const a = pts[i];
          const b = pts[(i + 7) % pts.length];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 70) {
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
        ctx!.globalAlpha = 1;
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    if (!reducedMotion) rafRef.current = requestAnimationFrame(draw);

    return () => {
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [density, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl ${className}`}
      style={{ background: "radial-gradient(ellipse 90% 100% at 75% 50%, #1d0e1a 0%, #0a0612 60%, #050309 100%)" }}
    >
      <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(90deg, rgba(5,3,9,0.35) 0%, transparent 35%, transparent 65%, rgba(5,3,9,0.15) 100%)" }} />

      {/* the live core — a faceted crystal with orbiting nodes, not a circular orb.
          Ties visually to the Knowledge Graph motif already used in the intro. */}
      <button
        type="button"
        aria-label="Ask DAK AI"
        onClick={onOrbClick}
        onMouseEnter={() => setOrbHover(true)}
        onMouseLeave={() => setOrbHover(false)}
        className="absolute z-10 bg-transparent border-0 cursor-pointer"
        style={{ right: "10%", top: "50%", transform: "translateY(-50%)" }}
      >
        <div className="relative h-[120px] w-[120px] md:h-[140px] md:w-[140px] flex items-center justify-center">
          {/* orbiting satellite nodes — spokes + dots rotate together as one unit */}
          {!reducedMotion && (
            <div className="absolute inset-0 dak-orbit-ring">
              {[0, 90, 180, 270].map((deg) => (
                <div key={deg} className="absolute top-1/2 left-1/2" style={{ transform: `rotate(${deg}deg)` }}>
                  <div className="absolute top-0 left-0 h-px w-[42px] md:w-[50px] origin-left -translate-y-1/2 bg-gradient-to-r from-amber-300/50 to-transparent" />
                  <div
                    className="absolute rounded-full bg-amber-300"
                    style={{ left: 42, top: -3, height: 6, width: 6, boxShadow: "0 0 8px 2px rgba(251,191,36,0.65)" }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* faceted crystal core */}
          <motion.div
            className="relative h-14 w-14 md:h-16 md:w-16"
            animate={reducedMotion ? {} : { rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              className="absolute inset-0"
              animate={reducedMotion ? {} : { scale: orbHover ? [1.06, 1.12, 1.06] : [0.98, 1.05, 0.98] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg viewBox="0 0 100 100" className="h-full w-full" style={{ filter: "drop-shadow(0 0 14px rgba(220,38,38,0.55))" }}>
                <defs>
                  <linearGradient id="crystalFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fca5a5" />
                    <stop offset="45%" stopColor="#dc2626" />
                    <stop offset="100%" stopColor="#7c1019" />
                  </linearGradient>
                </defs>
                <polygon points="50,4 80,38 50,96 20,38" fill="url(#crystalFill)" stroke="rgba(255,230,180,0.5)" strokeWidth="1" />
                {/* internal facet lines — reads as a cut gem, not a flat diamond */}
                <line x1="20" y1="38" x2="80" y2="38" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" />
                <line x1="50" y1="4" x2="50" y2="38" stroke="rgba(255,255,255,0.3)" strokeWidth="0.6" />
                <line x1="20" y1="38" x2="38" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="0.6" />
                <line x1="80" y1="38" x2="62" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="0.6" />
                <line x1="38" y1="60" x2="62" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="0.6" />
                <line x1="38" y1="60" x2="50" y2="96" stroke="rgba(255,255,255,0.2)" strokeWidth="0.6" />
                <line x1="62" y1="60" x2="50" y2="96" stroke="rgba(255,255,255,0.2)" strokeWidth="0.6" />
              </svg>
            </motion.div>
          </motion.div>

          {/* soft pulse rings, square-ish (not circular) to match the crystal's geometry */}
          {!reducedMotion && [0, 1].map((i) => (
            <motion.span
              key={i}
              className="absolute h-14 w-14 md:h-16 md:w-16 border border-amber-300/30"
              style={{ clipPath: "polygon(50% 0%, 100% 38%, 50% 100%, 0% 38%)" }}
              animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 1.2, ease: "easeOut" }}
            />
          ))}
        </div>
      </button>

      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
