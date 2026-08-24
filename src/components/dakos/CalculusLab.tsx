"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import katex from "katex";
import "katex/dist/katex.min.css";
import {
  TrendingUp,
  AreaChart,
  Target,
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  CheckCircle2,
  Spline,
  Pause,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";

/* ─────────────────────────────────────────────────────────────────────
 * KaTeX helpers
 * ───────────────────────────────────────────────────────────────────── */

function tex(expr: string, display = false): string {
  try {
    return katex.renderToString(expr, {
      displayMode: display,
      throwOnError: false,
      output: "html",
    });
  } catch {
    return expr;
  }
}

function Tex({ children, display = false }: { children: string; display?: boolean }) {
  return (
    <span
      className={display ? "block my-2 overflow-x-auto" : "inline"}
      dangerouslySetInnerHTML={{ __html: tex(children, display) }}
    />
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Math helpers
 * ───────────────────────────────────────────────────────────────────── */

// Coordinate system: SVG viewBox is 600 x 360, with x∈[-3π, 3π], y∈[-2, 2]
const VB_W = 600;
const VB_H = 360;
const X_MIN = -3 * Math.PI;
const X_MAX = 3 * Math.PI;
const Y_MIN = -2;
const Y_MAX = 2;

const xToSvg = (x: number) => ((x - X_MIN) / (X_MAX - X_MIN)) * VB_W;
const yToSvg = (y: number) => VB_H - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * VB_H;

// f(x) = sin(x); f'(x) = cos(x)
const fSin = (x: number) => Math.sin(x);
const fPrimeSin = (x: number) => Math.cos(x);

// Build an SVG path string for y = f(x) across the visible x range
function buildCurve(fn: (x: number) => number, samples = 200): string {
  let d = "";
  for (let i = 0; i <= samples; i++) {
    const x = X_MIN + (i / samples) * (X_MAX - X_MIN);
    const y = fn(x);
    if (y < Y_MIN - 0.5 || y > Y_MAX + 0.5) continue;
    const sx = xToSvg(x);
    const sy = yToSvg(y);
    d += d === "" ? `M ${sx.toFixed(2)} ${sy.toFixed(2)}` : ` L ${sx.toFixed(2)} ${sy.toFixed(2)}`;
  }
  return d;
}

// Build a tangent line at point a, extending ±1.2 in x
function buildTangent(fn: (x: number) => number, fPrime: (x: number) => number, a: number): string {
  const slope = fPrime(a);
  const y0 = fn(a);
  const x1 = a - 1.5;
  const x2 = a + 1.5;
  const y1 = y0 + slope * (x1 - a);
  const y2 = y0 + slope * (x2 - a);
  return `M ${xToSvg(x1).toFixed(2)} ${yToSvg(y1).toFixed(2)} L ${xToSvg(x2).toFixed(2)} ${yToSvg(y2).toFixed(2)}`;
}

// Riemann sum: returns rectangles [{x, w, h, sign}] for fn on [a,b] with n partitions
type Rect = { x: number; w: number; h: number; sign: 1 | -1 };
function riemannSum(
  fn: (x: number) => number,
  a: number,
  b: number,
  n: number,
  mode: "left" | "right" | "midpoint"
): Rect[] {
  const rects: Rect[] = [];
  const dx = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const xL = a + i * dx;
    const xR = xL + dx;
    let sampleX: number;
    if (mode === "left") sampleX = xL;
    else if (mode === "right") sampleX = xR;
    else sampleX = (xL + xR) / 2;
    const h = fn(sampleX);
    rects.push({ x: xL, w: dx, h, sign: h >= 0 ? 1 : -1 });
  }
  return rects;
}

// Calculate exact integral of sin(x) from a to b = -cos(b) + cos(a)
function exactIntegralSin(a: number, b: number): number {
  return -Math.cos(b) + Math.cos(a);
}

/* ─────────────────────────────────────────────────────────────────────
 * Graph Paper Background — millimeter grid
 * ───────────────────────────────────────────────────────────────────── */

function GraphPaper({ children }: { children?: React.ReactNode }) {
  return (
    <div
      className="relative rounded-xl border-2 border-navy-900/20 overflow-hidden bg-paper-white"
      style={{
        backgroundColor: "#fdfcf8",
        backgroundImage: `
          linear-gradient(rgba(15, 30, 60, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(15, 30, 60, 0.04) 1px, transparent 1px),
          linear-gradient(rgba(15, 30, 60, 0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(15, 30, 60, 0.08) 1px, transparent 1px)
        `,
        backgroundSize: "5px 5px, 5px 5px, 25px 25px, 25px 25px",
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Section 1 — Hero: animated tangent sweeping sin(x)
 * ───────────────────────────────────────────────────────────────────── */

function HeroTangentSweep() {
  const [a, setA] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(0.6);

  useEffect(() => {
    if (!playing) return;
    let raf: number;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setA((prev) => {
        let next = prev + dt * speed;
        if (next > 3 * Math.PI) next = -3 * Math.PI;
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const sinPath = useMemo(() => buildCurve(fSin), []);
  const tangentPath = useMemo(() => buildTangent(fSin, fPrimeSin, a), [a]);
  const slope = fPrimeSin(a);
  const yAt = fSin(a);

  return (
    <div className="rounded-2xl overflow-hidden border-2 border-navy-900/15 bg-[#fdfcf8] shadow-lg">
      <div className="p-6 border-b border-navy-900/10 bg-gradient-to-r from-navy-900 to-navy-800 text-paper-white">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <Badge className="bg-derivative-orange/20 text-derivative-orange border-derivative-orange/30 mb-2">
              Live Demonstration
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
              A tangent line sweeps along <span className="text-derivative-orange">sin(x)</span>
            </h2>
            <p className="text-sm text-paper-white/70 mt-1">
              The orange line is the instantaneous slope at the moving point. Watch how it leads the curve by π/2.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setPlaying((p) => !p)}
              className="bg-paper-white/10 border-paper-white/20 text-paper-white hover:bg-paper-white/20"
            >
              {playing ? <Pause className="h-3.5 w-3.5 mr-1" /> : <Play className="h-3.5 w-3.5 mr-1" />}
              {playing ? "Pause" : "Play"}
            </Button>
            <div className="flex items-center gap-2 text-xs text-paper-white/70">
              <span>Speed</span>
              <input
                type="range"
                min={0.1}
                max={2}
                step={0.1}
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                className="w-24 accent-derivative-orange"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <GraphPaper>
          <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto" style={{ maxHeight: 380 }}>
            {/* Axes */}
            <line x1={xToSvg(X_MIN)} y1={yToSvg(0)} x2={xToSvg(X_MAX)} y2={yToSvg(0)} stroke="#0f1e3c" strokeWidth={1.2} />
            <line x1={xToSvg(0)} y1={yToSvg(Y_MIN)} x2={xToSvg(0)} y2={yToSvg(Y_MAX)} stroke="#0f1e3c" strokeWidth={1.2} />
            {/* x-axis ticks at -2π, -π, π, 2π */}
            {[-2, -1, 1, 2].map((k) => (
              <g key={k}>
                <line x1={xToSvg(k * Math.PI)} y1={yToSvg(-0.08)} x2={xToSvg(k * Math.PI)} y2={yToSvg(0.08)} stroke="#0f1e3c" strokeWidth={1} />
                <text x={xToSvg(k * Math.PI)} y={yToSvg(-0.18)} textAnchor="middle" fontSize={10} fill="#0f1e3c" opacity={0.7}>
                  {k}π
                </text>
              </g>
            ))}
            {/* y-axis ticks */}
            {[-1, 1].map((k) => (
              <text key={k} x={xToSvg(0) + 4} y={yToSvg(k) - 3} fontSize={10} fill="#0f1e3c" opacity={0.7}>
                {k}
              </text>
            ))}

            {/* sin(x) curve */}
            <motion.path
              d={sinPath}
              fill="none"
              stroke="#0f1e3c"
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Tangent line */}
            <motion.path
              d={tangentPath}
              fill="none"
              stroke="#e85d04"
              strokeWidth={2.2}
              strokeLinecap="round"
              animate={{ d: tangentPath }}
              transition={{ duration: 0.05 }}
            />

            {/* Moving point */}
            <motion.circle
              cx={xToSvg(a)}
              cy={yToSvg(yAt)}
              r={6}
              fill="#e85d04"
              stroke="#fdfcf8"
              strokeWidth={2}
              animate={{ cx: xToSvg(a), cy: yToSvg(yAt) }}
              transition={{ duration: 0.05 }}
            />
            {/* Glow under point */}
            <motion.circle
              cx={xToSvg(a)}
              cy={yToSvg(yAt)}
              r={14}
              fill="#e85d04"
              opacity={0.18}
              animate={{ cx: xToSvg(a), cy: yToSvg(yAt) }}
              transition={{ duration: 0.05 }}
            />
          </svg>
        </GraphPaper>

        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="rounded-lg bg-navy-900/5 border border-navy-900/10 p-3">
            <div className="text-[10px] uppercase tracking-wider text-navy-900/60">Point a</div>
            <div className="font-mono text-navy-900 font-semibold">{a.toFixed(3)}</div>
          </div>
          <div className="rounded-lg bg-navy-900/5 border border-navy-900/10 p-3">
            <div className="text-[10px] uppercase tracking-wider text-navy-900/60">f(a) = sin(a)</div>
            <div className="font-mono text-navy-900 font-semibold">{yAt.toFixed(3)}</div>
          </div>
          <div className="rounded-lg bg-derivative-orange/10 border border-derivative-orange/30 p-3">
            <div className="text-[10px] uppercase tracking-wider text-derivative-orange">f′(a) = cos(a)</div>
            <div className="font-mono text-derivative-orange font-semibold">{slope.toFixed(3)}</div>
          </div>
          <div className="rounded-lg bg-navy-900/5 border border-navy-900/10 p-3">
            <div className="text-[10px] uppercase tracking-wider text-navy-900/60">Tangent line</div>
            <div className="font-mono text-navy-900 font-semibold text-xs">
              y = {slope.toFixed(2)}·(x − {a.toFixed(2)}) + {yAt.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Section 2 — Derivative Explorer (side-by-side f and f′)
 * ───────────────────────────────────────────────────────────────────── */

type FnDef = {
  id: string;
  label: string;
  fn: (x: number) => number;
  fPrime: (x: number) => number;
  fnTex: string;
  fPrimeTex: string;
};

const FN_LIBRARY: FnDef[] = [
  { id: "sin", label: "sin(x)", fn: (x) => Math.sin(x), fPrime: (x) => Math.cos(x), fnTex: "\\sin(x)", fPrimeTex: "\\cos(x)" },
  { id: "poly2", label: "x²/4", fn: (x) => (x * x) / 4, fPrime: (x) => x / 2, fnTex: "\\tfrac{x^2}{4}", fPrimeTex: "\\tfrac{x}{2}" },
  { id: "cubic", label: "x³/12", fn: (x) => (x * x * x) / 12, fPrime: (x) => (x * x) / 4, fnTex: "\\tfrac{x^3}{12}", fPrimeTex: "\\tfrac{x^2}{4}" },
  { id: "exp", label: "eˣ/4", fn: (x) => Math.exp(x) / 4, fPrime: (x) => Math.exp(x) / 4, fnTex: "\\tfrac{e^x}{4}", fPrimeTex: "\\tfrac{e^x}{4}" },
];

function DerivativeExplorer() {
  const [fnId, setFnId] = useState("sin");
  const [a, setA] = useState(0.5);
  const fnDef = FN_LIBRARY.find((f) => f.id === fnId)!;
  const draggingRef = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const fPath = useMemo(() => buildCurve(fnDef.fn), [fnDef]);
  const fPrimePath = useMemo(() => buildCurve(fnDef.fPrime), [fnDef]);
  const tangentPath = useMemo(() => buildTangent(fnDef.fn, fnDef.fPrime, a), [fnDef, a]);

  const slope = fnDef.fPrime(a);
  const yAt = fnDef.fn(a);

  // Convert mouse X to math x for the draggable point
  const handleMove = useCallback(
    (clientX: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const relX = ((clientX - rect.left) / rect.width) * VB_W;
      const mathX = X_MIN + (relX / VB_W) * (X_MAX - X_MIN);
      const clamped = Math.max(X_MIN + 0.3, Math.min(X_MAX - 0.3, mathX));
      setA(clamped);
    },
    []
  );

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (draggingRef.current) handleMove(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (draggingRef.current && e.touches[0]) handleMove(e.touches[0].clientX);
    };
    const stop = () => (draggingRef.current = false);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchend", stop);
    };
  }, [handleMove]);

  return (
    <section className="rounded-2xl overflow-hidden border-2 border-navy-900/15 bg-[#fdfcf8] shadow-lg">
      <header className="p-6 border-b border-navy-900/10 bg-navy-900 text-paper-white">
        <Badge className="bg-derivative-orange/20 text-derivative-orange border-derivative-orange/30 mb-2">Interactive</Badge>
        <h2 className="text-2xl font-bold tracking-tight">Derivative explorer</h2>
        <p className="text-sm text-paper-white/70 mt-1">
          Drag the orange dot along <Tex>{fnDef.fnTex}</Tex> — the right panel shows <Tex>{fnDef.fPrimeTex}</Tex>, the derivative, with the slope value displayed live.
        </p>
      </header>

      <div className="p-6">
        {/* Function selector */}
        <div className="flex flex-wrap gap-2 mb-4">
          {FN_LIBRARY.map((f) => (
            <button
              key={f.id}
              onClick={() => setFnId(f.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                fnId === f.id
                  ? "bg-navy-900 text-paper-white border-navy-900"
                  : "bg-paper-white text-navy-900 border-navy-900/20 hover:border-navy-900/50"
              }`}
            >
              <Tex>{f.fnTex}</Tex>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left panel: f(x) with draggable point */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-navy-900 text-sm">
                f(x) = <Tex>{fnDef.fnTex}</Tex>
              </h3>
              <Badge variant="outline" className="text-navy-900 border-navy-900/30 text-[10px]">Drag the dot</Badge>
            </div>
            <GraphPaper>
              <svg
                ref={svgRef}
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                className="w-full h-auto cursor-ew-resize touch-none"
                style={{ maxHeight: 280 }}
                onMouseDown={() => (draggingRef.current = true)}
                onTouchStart={() => (draggingRef.current = true)}
              >
                <line x1={xToSvg(X_MIN)} y1={yToSvg(0)} x2={xToSvg(X_MAX)} y2={yToSvg(0)} stroke="#0f1e3c" strokeWidth={1} opacity={0.6} />
                <line x1={xToSvg(0)} y1={yToSvg(Y_MIN)} x2={xToSvg(0)} y2={yToSvg(Y_MAX)} stroke="#0f1e3c" strokeWidth={1} opacity={0.6} />
                <path d={fPath} fill="none" stroke="#0f1e3c" strokeWidth={2.4} strokeLinecap="round" />
                <path d={tangentPath} fill="none" stroke="#e85d04" strokeWidth={2} strokeLinecap="round" />
                <circle cx={xToSvg(a)} cy={yToSvg(yAt)} r={7} fill="#e85d04" stroke="#fdfcf8" strokeWidth={2} className="cursor-grab" />
                <circle cx={xToSvg(a)} cy={yToSvg(yAt)} r={14} fill="#e85d04" opacity={0.15} />
              </svg>
            </GraphPaper>
            <div className="mt-2 text-xs font-mono text-navy-900/70 text-center">
              a = {a.toFixed(2)} · f(a) = {yAt.toFixed(3)}
            </div>
          </div>

          {/* Right panel: f'(x) with marker showing slope */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-navy-900 text-sm">
                f′(x) = <Tex>{fnDef.fPrimeTex}</Tex>
              </h3>
              <Badge className="bg-derivative-orange/15 text-derivative-orange border border-derivative-orange/30 text-[10px]">
                Slope = {slope.toFixed(3)}
              </Badge>
            </div>
            <GraphPaper>
              <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto" style={{ maxHeight: 280 }}>
                <line x1={xToSvg(X_MIN)} y1={yToSvg(0)} x2={xToSvg(X_MAX)} y2={yToSvg(0)} stroke="#0f1e3c" strokeWidth={1} opacity={0.6} />
                <line x1={xToSvg(0)} y1={yToSvg(Y_MIN)} x2={xToSvg(0)} y2={yToSvg(Y_MAX)} stroke="#0f1e3c" strokeWidth={1} opacity={0.6} />
                <path d={fPrimePath} fill="none" stroke="#e85d04" strokeWidth={2.4} strokeLinecap="round" />
                {/* Vertical guide from x=a */}
                <line
                  x1={xToSvg(a)}
                  y1={yToSvg(Y_MIN)}
                  x2={xToSvg(a)}
                  y2={yToSvg(Y_MAX)}
                  stroke="#0f1e3c"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  opacity={0.4}
                />
                {/* Marker at (a, f'(a)) */}
                <circle cx={xToSvg(a)} cy={yToSvg(slope)} r={6} fill="#e85d04" stroke="#fdfcf8" strokeWidth={2} />
                <circle cx={xToSvg(a)} cy={yToSvg(slope)} r={13} fill="#e85d04" opacity={0.15} />
                {/* Horizontal projection to y-axis */}
                <line
                  x1={xToSvg(0)}
                  y1={yToSvg(slope)}
                  x2={xToSvg(a)}
                  y2={yToSvg(slope)}
                  stroke="#e85d04"
                  strokeWidth={1.4}
                  strokeDasharray="4 2"
                  opacity={0.7}
                />
              </svg>
            </GraphPaper>
            <div className="mt-2 text-xs font-mono text-navy-900/70 text-center">
              At a = {a.toFixed(2)}, slope of f is <span className="text-derivative-orange font-bold">{slope.toFixed(3)}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-lg bg-navy-900/5 border border-navy-900/10">
          <Tex display>{`f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}`}</Tex>
          <p className="text-xs text-navy-900/70 mt-1">
            The derivative at <em>a</em> is the limit of the average rate of change as the interval shrinks to zero — geometrically, the slope of the tangent line at that point.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Section 3 — Integral / Riemann sum explorer
 * ───────────────────────────────────────────────────────────────────── */

function IntegralExplorer() {
  const [n, setN] = useState(8);
  const [mode, setMode] = useState<"left" | "right" | "midpoint">("midpoint");
  // Integrate sin(x) on [0, π] (positive area under curve)
  const A = 0;
  const B = Math.PI;
  const fn = fSin;

  const rects = useMemo(() => riemannSum(fn, A, B, n, mode), [n, mode]);
  const sum = useMemo(() => rects.reduce((acc, r) => acc + r.h * r.w, 0), [rects]);
  const exact = exactIntegralSin(A, B);
  const error = Math.abs(sum - exact);

  // For integral view, use a focused coordinate system: x∈[-0.5, π+0.5], y∈[-0.5, 1.5]
  const I_X_MIN = -0.5;
  const I_X_MAX = Math.PI + 0.5;
  const I_Y_MIN = -0.5;
  const I_Y_MAX = 1.5;
  const ix = (x: number) => ((x - I_X_MIN) / (I_X_MAX - I_X_MIN)) * VB_W;
  const iy = (y: number) => VB_H - ((y - I_Y_MIN) / (I_Y_MAX - I_Y_MIN)) * VB_H;

  const curvePath = useMemo(() => {
    let d = "";
    for (let i = 0; i <= 200; i++) {
      const x = I_X_MIN + (i / 200) * (I_X_MAX - I_X_MIN);
      const y = fn(x);
      if (y < I_Y_MIN - 0.5 || y > I_Y_MAX + 0.5) continue;
      d += d === "" ? `M ${ix(x).toFixed(2)} ${iy(y).toFixed(2)}` : ` L ${ix(x).toFixed(2)} ${iy(y).toFixed(2)}`;
    }
    return d;
  }, [fn]);

  return (
    <section className="rounded-2xl overflow-hidden border-2 border-navy-900/15 bg-[#fdfcf8] shadow-lg">
      <header className="p-6 border-b border-navy-900/10 bg-navy-900 text-paper-white">
        <Badge className="bg-integral-green/20 text-integral-green border-integral-green/30 mb-2">Area accumulation</Badge>
        <h2 className="text-2xl font-bold tracking-tight">Riemann sums → definite integral</h2>
        <p className="text-sm text-paper-white/70 mt-1">
          Drag the partition slider to watch the rectangles multiply. The green area converges to <Tex>{"\\int_0^{\\pi} \\sin(x)\\,dx = 2"}</Tex>.
        </p>
      </header>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">
          <GraphPaper>
            <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto" style={{ maxHeight: 320 }}>
              {/* Axes */}
              <line x1={ix(I_X_MIN)} y1={iy(0)} x2={ix(I_X_MAX)} y2={iy(0)} stroke="#0f1e3c" strokeWidth={1.2} />
              <line x1={ix(0)} y1={iy(I_Y_MIN)} x2={ix(0)} y2={iy(I_Y_MAX)} stroke="#0f1e3c" strokeWidth={1.2} />
              {/* Tick labels */}
              <text x={ix(Math.PI)} y={iy(0) + 14} textAnchor="middle" fontSize={11} fill="#0f1e3c" opacity={0.7}>π</text>
              <text x={ix(0) - 8} y={iy(1) + 4} textAnchor="end" fontSize={11} fill="#0f1e3c" opacity={0.7}>1</text>

              {/* Riemann rectangles */}
              {rects.map((r, i) => {
                const x1 = ix(r.x);
                const x2 = ix(r.x + r.w);
                const y0 = iy(0);
                const y1 = iy(r.h);
                const rectY = Math.min(y0, y1);
                const rectH = Math.abs(y1 - y0);
                return (
                  <motion.rect
                    key={i}
                    x={x1 + 0.5}
                    y={rectY}
                    width={Math.max(0, x2 - x1 - 1)}
                    height={rectH}
                    fill={r.sign > 0 ? "rgba(38, 124, 65, 0.32)" : "rgba(232, 93, 4, 0.32)"}
                    stroke={r.sign > 0 ? "#267c41" : "#e85d04"}
                    strokeWidth={0.8}
                    initial={{ opacity: 0.4, scaleY: 0.6 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    transition={{ duration: 0.25, delay: i * 0.015 }}
                    style={{ transformOrigin: `${x1}px ${y0}px` }}
                  />
                );
              })}

              {/* Curve on top */}
              <path d={curvePath} fill="none" stroke="#0f1e3c" strokeWidth={2.6} strokeLinecap="round" />
            </svg>
          </GraphPaper>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-navy-900 text-paper-white">
              <div className="text-[10px] uppercase tracking-widest text-paper-white/60">Approximation</div>
              <div className="text-3xl font-mono font-bold text-integral-green mt-1">{sum.toFixed(4)}</div>
              <div className="text-xs text-paper-white/70 mt-1">
                <Tex>{`\\sum_{i=1}^{${n}} f(x_i^*)\\,\\Delta x`}</Tex>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-integral-green/10 border border-integral-green/30">
              <div className="text-[10px] uppercase tracking-widest text-integral-green">Exact value</div>
              <div className="text-2xl font-mono font-bold text-integral-green mt-1">{exact.toFixed(4)}</div>
              <div className="text-xs text-navy-900/70 mt-1">
                <Tex>{"\\int_0^{\\pi} \\sin(x)\\,dx = [-\\cos(x)]_0^{\\pi} = 2"}</Tex>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-navy-900/5 border border-navy-900/15">
              <div className="text-[10px] uppercase tracking-widest text-navy-900/60">Absolute error</div>
              <div className="text-xl font-mono font-bold text-navy-900 mt-1">{error.toFixed(4)}</div>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          <div>
            <label className="text-xs font-semibold text-navy-900 uppercase tracking-wider">Partitions (n = {n})</label>
            <Slider
              value={[n]}
              min={1}
              max={60}
              step={1}
              onValueChange={(v) => setN(v[0])}
              className="mt-2"
            />
            <div className="flex justify-between text-[10px] text-navy-900/50 mt-1">
              <span>1</span><span>30</span><span>60</span>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-navy-900 uppercase tracking-wider">Sample point</label>
            <div className="flex gap-1 mt-2">
              {(["left", "midpoint", "right"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`flex-1 py-2 text-xs font-medium rounded-md border transition-all capitalize ${
                    mode === m
                      ? "bg-integral-green text-paper-white border-integral-green"
                      : "bg-paper-white text-navy-900 border-navy-900/20 hover:border-navy-900/50"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Section 4 — ε-δ Limit visual proof
 * ───────────────────────────────────────────────────────────────────── */

function EpsilonDeltaProof() {
  // Demonstrate lim(x→1) of f(x) = 2x + 1 = 3
  const c = 1;
  const L = 3;
  const fn = (x: number) => 2 * x + 1;

  const [epsilon, setEpsilon] = useState(0.6);
  const [flash, setFlash] = useState(false);

  // For f(x) = 2x + 1, |f(x) - L| < ε ⟺ |x - c| < ε/2, so δ = ε/2
  const delta = epsilon / 2;

  // Trigger a confirmation flash whenever δ snaps to a new value
  useEffect(() => {
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 500);
    return () => clearTimeout(t);
  }, [epsilon]);

  // Coordinate system for visualization: x∈[c-1.5, c+1.5], y∈[L-2, L+2]
  const E_X_MIN = c - 1.5;
  const E_X_MAX = c + 1.5;
  const E_Y_MIN = L - 2;
  const E_Y_MAX = L + 2;
  const ex = (x: number) => ((x - E_X_MIN) / (E_X_MAX - E_X_MIN)) * VB_W;
  const ey = (y: number) => VB_H - ((y - E_Y_MIN) / (E_Y_MAX - E_Y_MIN)) * VB_H;

  const linePath = useMemo(() => {
    let d = "";
    for (let i = 0; i <= 50; i++) {
      const x = E_X_MIN + (i / 50) * (E_X_MAX - E_X_MIN);
      const y = fn(x);
      d += d === "" ? `M ${ex(x).toFixed(2)} ${ey(y).toFixed(2)}` : ` L ${ex(x).toFixed(2)} ${ey(y).toFixed(2)}`;
    }
    return d;
  }, [fn]);

  return (
    <section className="rounded-2xl overflow-hidden border-2 border-navy-900/15 bg-[#fdfcf8] shadow-lg">
      <header className="p-6 border-b border-navy-900/10 bg-navy-900 text-paper-white">
        <Badge className="bg-derivative-orange/20 text-derivative-orange border-derivative-orange/30 mb-2">ε-δ proof</Badge>
        <h2 className="text-2xl font-bold tracking-tight">Limit visual proof</h2>
        <p className="text-sm text-paper-white/70 mt-1">
          Prove <Tex>{"\\lim_{x \\to 1} (2x + 1) = 3"}</Tex>. Drag ε — δ snaps to the matching value, with a confirmation flash when the band tightens.
        </p>
      </header>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">
          <GraphPaper>
            <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto" style={{ maxHeight: 340 }}>
              {/* ε band (horizontal) */}
              <motion.rect
                x={ex(E_X_MIN)}
                y={ey(L + epsilon)}
                width={ex(E_X_MAX) - ex(E_X_MIN)}
                height={Math.abs(ey(L + epsilon) - ey(L - epsilon))}
                fill="rgba(232, 93, 4, 0.10)"
                stroke="#e85d04"
                strokeWidth={1}
                strokeDasharray="4 3"
                animate={{
                  y: ey(L + epsilon),
                  height: Math.abs(ey(L + epsilon) - ey(L - epsilon)),
                }}
                transition={{ duration: 0.2 }}
              />
              {/* δ band (vertical) */}
              <motion.rect
                x={ex(c - delta)}
                y={ey(E_Y_MAX)}
                width={Math.abs(ex(c + delta) - ex(c - delta))}
                height={ey(E_Y_MIN) - ey(E_Y_MAX)}
                fill="rgba(38, 124, 65, 0.10)"
                stroke="#267c41"
                strokeWidth={1}
                strokeDasharray="4 3"
                animate={{
                  x: ex(c - delta),
                  width: Math.abs(ex(c + delta) - ex(c - delta)),
                }}
                transition={{ duration: 0.2 }}
              />

              {/* Axes */}
              <line x1={ex(E_X_MIN)} y1={ey(L)} x2={ex(E_X_MAX)} y2={ey(L)} stroke="#0f1e3c" strokeWidth={1} opacity={0.4} />
              <line x1={ex(c)} y1={ey(E_Y_MIN)} x2={ex(c)} y2={ey(E_Y_MAX)} stroke="#0f1e3c" strokeWidth={1} opacity={0.4} />

              {/* Function line */}
              <path d={linePath} fill="none" stroke="#0f1e3c" strokeWidth={2.6} strokeLinecap="round" />

              {/* Target point (c, L) */}
              <motion.circle
                cx={ex(c)}
                cy={ey(L)}
                r={6}
                fill="#0f1e3c"
                stroke="#fdfcf8"
                strokeWidth={2}
              />
              <motion.circle
                cx={ex(c)}
                cy={ey(L)}
                r={flash ? 22 : 14}
                fill="#267c41"
                opacity={flash ? 0.35 : 0.15}
                animate={{ r: flash ? 22 : 14, opacity: flash ? 0.35 : 0.15 }}
                transition={{ duration: 0.4 }}
              />

              {/* Labels */}
              <text x={ex(E_X_MAX) - 4} y={ey(L + epsilon) - 4} textAnchor="end" fontSize={11} fill="#e85d04" fontWeight="bold">L + ε</text>
              <text x={ex(E_X_MAX) - 4} y={ey(L - epsilon) + 12} textAnchor="end" fontSize={11} fill="#e85d04" fontWeight="bold">L − ε</text>
              <text x={ex(c + delta) + 4} y={ey(E_Y_MAX) + 14} fontSize={11} fill="#267c41" fontWeight="bold">c + δ</text>
              <text x={ex(c - delta) - 4} y={ey(E_Y_MAX) + 14} textAnchor="end" fontSize={11} fill="#267c41" fontWeight="bold">c − δ</text>
              <text x={ex(c) + 4} y={ey(L) - 6} fontSize={11} fill="#0f1e3c" fontWeight="bold">(1, 3)</text>
            </svg>
          </GraphPaper>

          <div className="space-y-4">
            <div className={`p-4 rounded-xl border-2 transition-all ${flash ? "border-integral-green bg-integral-green/15" : "border-navy-900/15 bg-navy-900/5"}`}>
              <div className="text-[10px] uppercase tracking-widest text-navy-900/60">δ snaps to</div>
              <div className="text-3xl font-mono font-bold text-integral-green mt-1">{delta.toFixed(4)}</div>
              <div className="text-xs text-navy-900/70 mt-1">
                <Tex>{"\\delta = \\tfrac{\\varepsilon}{2}"}</Tex>
              </div>
              {flash && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-2 flex items-center gap-1 text-integral-green text-xs font-semibold"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Band tightens — proof holds
                </motion.div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-derivative-orange/10 border border-derivative-orange/30">
              <div className="text-[10px] uppercase tracking-widest text-derivative-orange">Current ε</div>
              <div className="text-2xl font-mono font-bold text-derivative-orange mt-1">{epsilon.toFixed(4)}</div>
              <Slider
                value={[epsilon]}
                min={0.05}
                max={1.2}
                step={0.01}
                onValueChange={(v) => setEpsilon(v[0])}
                className="mt-3"
              />
            </div>

            <div className="p-4 rounded-xl bg-navy-900 text-paper-white text-xs leading-relaxed">
              <div className="font-semibold mb-1">Why δ = ε/2?</div>
              <Tex>{"|f(x) - L| = |2x + 1 - 3| = 2|x - 1|"}</Tex>
              <br />
              <Tex>{"\\Rightarrow 2|x - 1| < \\varepsilon \\iff |x - 1| < \\tfrac{\\varepsilon}{2}"}</Tex>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Section 5 — Practice problems with step-through hints
 * ───────────────────────────────────────────────────────────────────── */

type PracticeProblem = {
  id: string;
  topic: "Derivative" | "Integral" | "Limit";
  prompt: string;
  promptTex: string;
  steps: { statement: string; tex: string }[];
  answer: string;
  answerTex: string;
};

const PRACTICE: PracticeProblem[] = [
  {
    id: "p1",
    topic: "Derivative",
    prompt: "Differentiate f(x) = x³ · sin(x) using the product rule.",
    promptTex: "f(x) = x^3 \\cdot \\sin(x)",
    steps: [
      { statement: "Apply the product rule: (uv)′ = u′v + uv′", tex: "f'(x) = \\tfrac{d}{dx}[x^3]\\cdot\\sin(x) + x^3 \\cdot \\tfrac{d}{dx}[\\sin(x)]" },
      { statement: "Differentiate each factor separately.", tex: "\\tfrac{d}{dx}[x^3] = 3x^2, \\quad \\tfrac{d}{dx}[\\sin(x)] = \\cos(x)" },
      { statement: "Substitute back into the product rule.", tex: "f'(x) = 3x^2 \\sin(x) + x^3 \\cos(x)" },
      { statement: "Factor out x² for a cleaner form.", tex: "f'(x) = x^2 \\bigl(3\\sin(x) + x\\cos(x)\\bigr)" },
    ],
    answer: "f′(x) = x²(3 sin x + x cos x)",
    answerTex: "f'(x) = x^2 \\bigl(3\\sin(x) + x\\cos(x)\\bigr)",
  },
  {
    id: "p2",
    topic: "Integral",
    prompt: "Evaluate the definite integral of cos(x) from 0 to π/2.",
    promptTex: "\\int_0^{\\pi/2} \\cos(x)\\,dx",
    steps: [
      { statement: "Recall the antiderivative of cos(x).", tex: "\\int \\cos(x)\\,dx = \\sin(x) + C" },
      { statement: "Apply the Fundamental Theorem of Calculus.", tex: "\\Bigl[\\sin(x)\\Bigr]_0^{\\pi/2}" },
      { statement: "Evaluate at the bounds.", tex: "= \\sin(\\pi/2) - \\sin(0)" },
      { statement: "Simplify using known values.", tex: "= 1 - 0 = 1" },
    ],
    answer: "1",
    answerTex: "1",
  },
  {
    id: "p3",
    topic: "Limit",
    prompt: "Evaluate lim(x→0) of (sin x)/x using L'Hôpital's rule.",
    promptTex: "\\lim_{x \\to 0} \\frac{\\sin(x)}{x}",
    steps: [
      { statement: "Check the indeterminate form.", tex: "\\tfrac{\\sin(0)}{0} = \\tfrac{0}{0} \\text{ (indeterminate)}" },
      { statement: "Apply L'Hôpital's rule: differentiate numerator and denominator.", tex: "\\lim_{x \\to 0} \\frac{\\cos(x)}{1}" },
      { statement: "Substitute x = 0.", tex: "\\frac{\\cos(0)}{1} = \\frac{1}{1}" },
      { statement: "Confirm with the squeeze theorem if needed.", tex: "\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1" },
    ],
    answer: "1",
    answerTex: "1",
  },
];

function PracticeSection() {
  const [activeId, setActiveId] = useState(PRACTICE[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const problem = PRACTICE.find((p) => p.id === activeId)!;

  // Reset state when problem changes
  useEffect(() => {
    setStepIdx(0);
    setRevealed(false);
  }, [activeId]);

  // Keyboard navigation: → = next step, ← = prev
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        if (stepIdx < problem.steps.length - 1) setStepIdx((i) => i + 1);
        else if (!revealed) setRevealed(true);
      } else if (e.key === "ArrowLeft") {
        if (revealed) setRevealed(false);
        else if (stepIdx > 0) setStepIdx((i) => i - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stepIdx, revealed, problem]);

  return (
    <section className="rounded-2xl overflow-hidden border-2 border-navy-900/15 bg-[#fdfcf8] shadow-lg">
      <header className="p-6 border-b border-navy-900/10 bg-navy-900 text-paper-white">
        <Badge className="bg-paper-white/15 text-paper-white border-paper-white/30 mb-2">Worked examples</Badge>
        <h2 className="text-2xl font-bold tracking-tight">Practice — step through proofs</h2>
        <p className="text-sm text-paper-white/70 mt-1">
          Use <kbd className="px-1.5 py-0.5 bg-paper-white/15 rounded text-[10px]">→</kbd> / <kbd className="px-1.5 py-0.5 bg-paper-white/15 rounded text-[10px]">←</kbd> keys or the buttons below to walk through each solution.
        </p>
      </header>

      <div className="p-6">
        {/* Problem picker */}
        <div className="flex flex-wrap gap-2 mb-4">
          {PRACTICE.map((p) => (
            <button
              key={p.id}
              onClick={() => setActiveId(p.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                activeId === p.id
                  ? "bg-navy-900 text-paper-white border-navy-900"
                  : "bg-paper-white text-navy-900 border-navy-900/20 hover:border-navy-900/50"
              }`}
            >
              <Badge variant="outline" className="text-[9px] px-1 py-0 border-current/40">{p.topic[0]}</Badge>
              {p.topic}
            </button>
          ))}
        </div>

        <div className="p-5 rounded-xl bg-navy-900/5 border border-navy-900/15 mb-4">
          <div className="text-[10px] uppercase tracking-widest text-navy-900/60 mb-1">Problem</div>
          <p className="text-navy-900 font-medium mb-2">{problem.prompt}</p>
          <div className="text-xl">
            <Tex display>{problem.promptTex}</Tex>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-2 mb-4">
          {problem.steps.map((s, i) => {
            const visible = i <= stepIdx;
            return (
              <AnimatePresence key={i}>
                {visible && (
                  <motion.div
                    initial={{ opacity: 0, x: -10, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: "auto" }}
                    exit={{ opacity: 0, x: -10, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`p-4 rounded-lg border flex gap-3 items-start ${
                      i === stepIdx
                        ? "bg-derivative-orange/10 border-derivative-orange/40"
                        : "bg-paper-white border-navy-900/15"
                    }`}
                  >
                    <div className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      i === stepIdx ? "bg-derivative-orange text-paper-white" : "bg-navy-900/15 text-navy-900"
                    }`}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-navy-900 mb-1">{s.statement}</p>
                      <div className="text-navy-900"><Tex display>{s.tex}</Tex></div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            );
          })}
        </div>

        {/* Reveal answer */}
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-xl bg-integral-green/10 border-2 border-integral-green/40 mb-4"
            >
              <div className="flex items-center gap-2 text-integral-green font-semibold text-xs uppercase tracking-widest mb-2">
                <CheckCircle2 className="h-4 w-4" /> Final answer
              </div>
              <div className="text-2xl text-navy-900">
                <Tex display>{problem.answerTex}</Tex>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Nav buttons */}
        <div className="flex items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (revealed) setRevealed(false);
              else if (stepIdx > 0) setStepIdx((i) => i - 1);
            }}
            disabled={stepIdx === 0 && !revealed}
            className="border-navy-900/30 text-navy-900 hover:bg-navy-900/5"
          >
            <ChevronLeft className="h-3.5 w-3.5 mr-1" /> Back
          </Button>
          <div className="text-xs text-navy-900/60 font-mono">
            Step {Math.min(stepIdx + 1, problem.steps.length)} of {problem.steps.length}
            {revealed && " · answer revealed"}
          </div>
          <Button
            size="sm"
            onClick={() => {
              if (stepIdx < problem.steps.length - 1) setStepIdx((i) => i + 1);
              else if (!revealed) setRevealed(true);
            }}
            disabled={revealed}
            className="bg-derivative-orange hover:bg-derivative-orange/90 text-paper-white"
          >
            {stepIdx < problem.steps.length - 1 ? "Next step" : "Reveal answer"}
            <ChevronRight className="h-3.5 w-3.5 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 * Main page
 * ───────────────────────────────────────────────────────────────────── */

export default function CalculusLab({ onNavigate }: { onNavigate?: (s: string) => void }) {
  return (
    <div
      className="min-h-screen"
      style={{
        // Brand palette: navy / paper white / derivative orange / integral green
        // We expose them as inline CSS vars scoped to this component.
        ["--navy-900" as any]: "#0f1e3c",
        ["--navy-800" as any]: "#1a2d52",
        ["--paper-white" as any]: "#fdfcf8",
        ["--derivative-orange" as any]: "#e85d04",
        ["--integral-green" as any]: "#267c41",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <style>{`
        .text-navy-900 { color: var(--navy-900); }
        .text-paper-white { color: var(--paper-white); }
        .text-derivative-orange { color: var(--derivative-orange); }
        .text-integral-green { color: var(--integral-green); }
        .bg-navy-900 { background-color: var(--navy-900); }
        .bg-navy-800 { background-color: var(--navy-800); }
        .bg-paper-white { background-color: var(--paper-white); }
        .bg-derivative-orange { background-color: var(--derivative-orange); }
        .bg-integral-green { background-color: var(--integral-green); }
        .border-navy-900 { border-color: var(--navy-900); }
        .border-derivative-orange { border-color: var(--derivative-orange); }
        .border-integral-green { border-color: var(--integral-green); }
        .from-navy-900 { --tw-gradient-from: var(--navy-900); }
        .to-navy-800 { --tw-gradient-to: var(--navy-800); }
        .accent-derivative-orange { accent-color: var(--derivative-orange); }
        .bg-derivative-orange\\/10 { background-color: rgba(232, 93, 4, 0.1); }
        .bg-derivative-orange\\/15 { background-color: rgba(232, 93, 4, 0.15); }
        .bg-derivative-orange\\/20 { background-color: rgba(232, 93, 4, 0.2); }
        .bg-integral-green\\/10 { background-color: rgba(38, 124, 65, 0.1); }
        .bg-integral-green\\/15 { background-color: rgba(38, 124, 65, 0.15); }
        .bg-integral-green\\/20 { background-color: rgba(38, 124, 65, 0.2); }
        .border-derivative-orange\\/30 { border-color: rgba(232, 93, 4, 0.3); }
        .border-derivative-orange\\/40 { border-color: rgba(232, 93, 4, 0.4); }
        .border-integral-green\\/30 { border-color: rgba(38, 124, 65, 0.3); }
        .border-integral-green\\/40 { border-color: rgba(38, 124, 65, 0.4); }
        .border-navy-900\\/10 { border-color: rgba(15, 30, 60, 0.1); }
        .border-navy-900\\/15 { border-color: rgba(15, 30, 60, 0.15); }
        .border-navy-900\\/20 { border-color: rgba(15, 30, 60, 0.2); }
        .border-navy-900\\/30 { border-color: rgba(15, 30, 60, 0.3); }
        .bg-navy-900\\/5 { background-color: rgba(15, 30, 60, 0.05); }
        .bg-navy-900\\/15 { background-color: rgba(15, 30, 60, 0.15); }
      `}</style>

      {/* Top banner */}
      <div className="bg-navy-900 text-paper-white py-2 px-4 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Spline className="h-3.5 w-3.5 text-derivative-orange" />
          <span className="font-semibold tracking-wide">DAK 360 · Calculus Lab</span>
          <Badge variant="outline" className="text-[9px] border-paper-white/30 text-paper-white/70">Mathematics · Visualized</Badge>
        </div>
        {onNavigate && (
          <button
            onClick={() => onNavigate("dashboard")}
            className="text-paper-white/70 hover:text-paper-white transition-colors"
          >
            ← Back to DAK 360
          </button>
        )}
      </div>

      {/* Hero / title */}
      <header className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-paper-white py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <Badge className="bg-derivative-orange/20 text-derivative-orange border-derivative-orange/30 mb-3">
            <TrendingUp className="h-3 w-3 mr-1" /> Interactive Mathematics
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
            Calculus, <span className="text-derivative-orange">visualized</span>.
          </h1>
          <p className="mt-3 text-paper-white/80 max-w-2xl text-base leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
            Derivatives, integrals, and limits — rendered with KaTeX, animated with millimeter precision on graph paper.
            Built for the rigorous, the curious, and the exam-ready.
          </p>

          {/* Quick nav chips */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { href: "hero", label: "Tangent sweep", icon: TrendingUp },
              { href: "derivatives", label: "Derivatives", icon: Spline },
              { href: "integrals", label: "Integrals", icon: AreaChart },
              { href: "limits", label: "ε-δ limits", icon: Target },
              { href: "practice", label: "Practice", icon: BookOpen },
            ].map((c) => (
              <a
                key={c.href}
                href={`#${c.href}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-paper-white/10 border border-paper-white/15 text-xs hover:bg-paper-white/20 transition-colors"
              >
                <c.icon className="h-3 w-3" />
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 space-y-8">
        <div id="hero"><HeroTangentSweep /></div>
        <div id="derivatives"><DerivativeExplorer /></div>
        <div id="integrals"><IntegralExplorer /></div>
        <div id="limits"><EpsilonDeltaProof /></div>
        <div id="practice"><PracticeSection /></div>
      </main>

      <footer className="bg-navy-900 text-paper-white/60 py-6 px-6 text-center text-xs">
        DAK 360 · Calculus Lab — rigorous, beautiful, intuitive, exam-ready
      </footer>
    </div>
  );
}
