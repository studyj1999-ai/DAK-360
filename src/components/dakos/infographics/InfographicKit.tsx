"use client";

/**
 * DAK 360 — Infographic Kit
 * ─────────────────────────────────────────────────────────────
 * SVG-based, animated infographic primitives that give Academy
 * content a "digital infographic poster" feel. Fully responsive,
 * dark-mode aware, India Post brand palette.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

/* ─────────────────────────────────────────────
   CountUp — animated number counter
   ───────────────────────────────────────────── */

export function CountUp({
  value,
  duration = 1.1,
  decimals = 0,
  suffix = "",
  prefix = "",
  className,
}: {
  value: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: duration * 1000, bounce: 0 });
  const display = useTransform(spring, (v) => `${prefix}${v.toFixed(decimals)}${suffix}`);
  const [fallback, setFallback] = useState(`${prefix}0${suffix}`);

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  useEffect(() => {
    const unsub = display.on("change", (v) => setFallback(v));
    return () => unsub();
  }, [display]);

  return (
    <span ref={ref} className={className}>
      <motion.span>{display}</motion.span>
      <span className="sr-only">{fallback}</span>
    </span>
  );
}

/* ─────────────────────────────────────────────
   StatRing — circular progress with count-up
   ───────────────────────────────────────────── */

export function StatRing({
  value,
  max = 100,
  size = 96,
  thickness = 9,
  from = "#dc2626",
  to = "#f59e0b",
  label,
  sublabel,
  centerSize = "text-xl",
  id,
}: {
  value: number;
  max?: number;
  size?: number;
  thickness?: number;
  from?: string;
  to?: string;
  label?: string;
  sublabel?: string;
  centerSize?: string;
  id?: string;
}) {
  const pct = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const gradId = useMemo(() => `ring-grad-${id ?? Math.random().toString(36).slice(2, 8)}`, [id]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={from} />
              <stop offset="100%" stopColor={to} />
            </linearGradient>
          </defs>
          {/* track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="currentColor"
            className="text-border"
            strokeWidth={thickness}
          />
          {/* value arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={thickness}
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${c}` }}
            whileInView={{ strokeDasharray: `${c * pct} ${c}` }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <CountUp value={value} suffix={sublabel ?? ""} className={`${centerSize} font-black tabular-nums tracking-tight`} />
        </div>
      </div>
      {label && (
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground text-center max-w-[7rem] leading-tight">
          {label}
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   DonutChart — multi-segment donut infographic
   ───────────────────────────────────────────── */

export type DonutSegment = { label: string; value: number; color: string };

export function DonutChart({
  segments,
  size = 150,
  thickness = 22,
  centerLabel,
  centerValue,
  centerValueClass = "text-2xl",
  formatValue,
}: {
  segments: DonutSegment[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
  /** Tailwind class for the centre figure — shrink it when the donut is small so the value never overlaps the ring. */
  centerValueClass?: string;
  /** Formats legend values (e.g. INR compact); raw numbers when omitted. */
  formatValue?: (value: number) => string;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;

  // Arc geometry computed up-front with a pure reduce — no reassignment
  // during render (react-hooks/immutability) and stable across re-renders.
  const arcs = segments.reduce(
    (state, seg) => {
      const frac = seg.value / total;
      const geometry = {
        dash: `${c * frac - 2} ${c - c * frac + 2}`,
        offset: -c * state.running,
      };
      return { running: state.running + frac, list: [...state.list, geometry] };
    },
    { running: 0, list: [] as Array<{ dash: string; offset: number }> }
  ).list;

  // Keep the centre figure inside the ring hole (inner square, with padding).
  const hole = Math.max(0, size - 2 * thickness);
  const effectiveCenterClass = hole >= 64 ? centerValueClass : "text-base";

  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-5">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" className="text-border" strokeWidth={thickness} />
          {segments.map((seg, i) => {
            const { dash, offset } = arcs[i];
            return (
              <motion.circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={seg.color}
                strokeWidth={thickness}
                strokeLinecap="butt"
                strokeDasharray={dash}
                initial={{ strokeDashoffset: 0, opacity: 0 }}
                whileInView={{ strokeDashoffset: offset, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              />
            );
          })}
        </svg>
        {(centerValue || centerLabel) && (
          <div className="absolute inset-0 grid place-items-center overflow-hidden px-1 text-center">
            <div className="min-w-0">
              <div className={`${effectiveCenterClass} font-black tabular-nums tracking-tight leading-none`}>{centerValue}</div>
              {centerLabel && <div className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-muted-foreground leading-tight">{centerLabel}</div>}
            </div>
          </div>
        )}
      </div>
      <ul className="min-w-0 flex-1 space-y-1.5">
        {segments.map((seg) => (
          <li key={seg.label} className="flex items-center gap-2 text-[10px] sm:text-xs">
            <span className="h-2.5 w-2.5 shrink-0 rounded-[4px]" style={{ background: seg.color }} />
            <span className="min-w-0 flex-1 break-words font-semibold text-foreground/90 [overflow-wrap:anywhere]">{seg.label}</span>
            <span className="shrink-0 font-black tabular-nums">{formatValue ? formatValue(seg.value) : seg.value}</span>
            <span className="shrink-0 text-[9px] font-semibold text-muted-foreground tabular-nums">
              {Math.round((seg.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────────────────────────────
   HBarList — horizontal bar infographic
   ───────────────────────────────────────────── */

export type HBarItem = { label: string; value: number; note?: string; color?: string };

export function HBarList({ items, max, unit = "", barHeight = "h-2.5" }: { items: HBarItem[]; max?: number; unit?: string; barHeight?: string }) {
  const peak = max ?? Math.max(...items.map((i) => i.value), 1);
  return (
    <ul className="space-y-3.5">
      {items.map((item, i) => {
        const color = item.color ?? "#ea580c";
        return (
          <li key={item.label}>
            <div className="mb-1 flex items-baseline justify-between gap-2">
              <span className="min-w-0 break-words text-xs font-bold text-foreground/90 [overflow-wrap:anywhere]">{item.label}</span>
              <span className="shrink-0 text-xs font-black tabular-nums" style={{ color }}>
                {item.value}
                {unit}
              </span>
            </div>
            <div className="w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                className={`${barHeight} rounded-full`}
                style={{ background: `linear-gradient(90deg, ${color}cc, ${color})` }}
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(3, (item.value / peak) * 100)}%` }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            {item.note && <p className="mt-1 text-[10px] font-medium text-muted-foreground">{item.note}</p>}
          </li>
        );
      })}
    </ul>
  );
}

/* ─────────────────────────────────────────────
   ProcessFlow — connected step flow infographic
   ───────────────────────────────────────────── */

export function ProcessFlow({ steps, accent = "#dc2626" }: { steps: Array<{ title: string; note?: string }>; accent?: string }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <motion.li
          key={step.title}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          className="relative flex items-start gap-3 rounded-2xl border border-border/80 bg-card p-3.5 shadow-sm"
        >
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-sm font-black text-white shadow-md"
            style={{ background: `linear-gradient(135deg, ${accent}, #f59e0b)` }}
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold leading-tight">{step.title}</p>
            {step.note && <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{step.note}</p>}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* ─────────────────────────────────────────────
   MetricBanner — hero stat strip
   ───────────────────────────────────────────── */

export function MetricBanner({
  metrics,
  variant = "light",
}: {
  metrics: Array<{ label: string; value: number | string; suffix?: string; icon?: ReactNode }>;
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";
  return (
    <div
      className={`grid grid-cols-2 divide-y divide-white/10 overflow-hidden rounded-2xl border sm:grid-cols-4 sm:divide-x sm:divide-y-0 ${
        dark ? "border-white/15 bg-white/5" : "border-border bg-card"
      }`}
    >
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="flex flex-col gap-1 p-4"
        >
          <span className={`flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.16em] ${dark ? "text-white/80" : "text-muted-foreground"}`}>
            {m.icon}
            {m.label}
          </span>
          {typeof m.value === "number" ? (
            <CountUp
              value={m.value}
              suffix={m.suffix}
              className={`text-2xl font-black tabular-nums tracking-tight ${dark ? "text-white" : ""}`}
            />
          ) : (
            <span className={`text-2xl font-black tracking-tight ${dark ? "text-white" : ""}`}>
              {m.value}
              {m.suffix}
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PictogramBar — repeated-icon unit chart
   ───────────────────────────────────────────── */

export function PictogramBar({
  filled,
  total,
  icon,
  filledColor = "#dc2626",
  label,
}: {
  filled: number;
  total: number;
  icon: ReactNode;
  filledColor?: string;
  label?: string;
}) {
  const units = Array.from({ length: total });
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex flex-wrap gap-1">
        {units.map((_, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03, type: "spring", stiffness: 300, damping: 18 }}
            className="grid h-6 w-6 place-items-center rounded-md"
            style={i < filled ? { background: `${filledColor}1f`, color: filledColor } : { background: "var(--muted)", color: "var(--muted-foreground)", opacity: 0.45 }}
          >
            {icon}
          </motion.span>
        ))}
      </div>
      {label && <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{label}</span>}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Sparkline — mini trend line
   ───────────────────────────────────────────── */

export function Sparkline({
  data,
  width = 160,
  height = 44,
  stroke = "#ea580c",
}: {
  data: number[];
  width?: number;
  height?: number;
  stroke?: string;
}) {
  if (data.length < 2) return <div style={{ width, height }} />;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * width, height - 4 - ((v - min) / range) * (height - 10)]);
  const path = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${path} L${width} ${height} L0 ${height} Z`;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={area} fill="url(#spark-fill)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
      <motion.path
        d={path}
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3.5" fill={stroke} stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   StatTile — compact infographic stat tile
   ───────────────────────────────────────────── */

export function StatTile({
  icon,
  value,
  label,
  from = "#dc2626",
  to = "#f59e0b",
  suffix = "",
}: {
  icon: ReactNode;
  value: number | string;
  label: string;
  from?: string;
  to?: string;
  suffix?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <span className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${from}, ${to})` }} />
      <div
        className="grid h-10 w-10 place-items-center rounded-xl text-white shadow-md"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        {icon}
      </div>
      <div className="mt-3">
        {typeof value === "number" ? (
          <CountUp value={value} suffix={suffix} className="text-2xl font-black tabular-nums tracking-tight" />
        ) : (
          <span className="text-2xl font-black tracking-tight">
            {value}
            {suffix}
          </span>
        )}
        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
