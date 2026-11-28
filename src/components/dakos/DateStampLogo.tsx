"use client";

import { motion } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────
 * DateStampLogo — THE DAK 360 brand mark.
 *
 * The landing page's India Post rubber date stamp, minus the date: the
 * centre carries DAK 360 itself, so the mark stays timeless — a logo,
 * not a calendar. The rotating dashed gold honour ring turns slowly
 * around the stamp, exactly like the emblem on the front door.
 *
 * It renders on a deep-navy rounded tile by default (the way the app
 * icon looks on a home screen); pass `tile={false}` for the bare stamp
 * on transparent background (for dark surfaces).
 * ───────────────────────────────────────────────────────────────────── */

const GOLD = "#F5C542";

export default function DateStampLogo({
  /** Overall size of the tile in px (stamp ≈ 72% of it). */
  size = 76,
  tile = true,
  /** The slow rotating honour ring — on by default; off for static uses. */
  ring = true,
  className = "",
}: {
  size?: number;
  tile?: boolean;
  ring?: boolean;
  className?: string;
}) {
  // Geometry: the stamp SVG spans 78% of the tile. The stamp's true outer
  // edge is the red rim — r=92 plus half the 3.5 stroke in the 200 viewBox.
  // The dashed honour ring hugs that rim (owner request 5 Nov, second pass:
  // smaller, closer — a hair of navy between rim and ring, matching the
  // landing emblem's tightened Ø202-vs-Ø189 orbit).
  const stamp = Math.round(size * 0.78);
  const redRim = stamp * 0.46875;                   // (92 + 3.5/2) / 200 of the stamp box
  const ringWidth = Math.max(1.25, size * 0.018);   // ~1.5px dash at 84, scales up
  const air = size * 0.011;                         // ≈1px of navy between rim and ring
  const ringSize = Math.round(2 * (redRim + ringWidth + air));

  const body = (
    <>
      {ring && (
        <motion.div
          className="absolute rounded-full border-dashed"
          style={{
            width: ringSize,
            height: ringSize,
            borderWidth: ringWidth,
            borderColor: "rgba(245, 197, 66, 0.45)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
      )}
      <svg
        width={stamp}
        height={stamp}
        viewBox="0 0 200 200"
        className="relative z-10"
        role="img"
        aria-label="DAK 360 — India Post date-stamp emblem"
      >
        <defs>
          <path id="dakLogoTopArc" d="M 32,100 A 68,68 0 0,1 168,100" fill="none" />
          <path id="dakLogoBottomArc" d="M 26,100 A 74,74 0 0,0 174,100" fill="none" />
          <linearGradient id="dakLogoInk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E04658" />
            <stop offset="50%" stopColor="#C8102E" />
            <stop offset="100%" stopColor="#8E1230" />
          </linearGradient>
          <radialGradient id="dakLogoBg" cx="35%" cy="30%" r="90%">
            <stop offset="0%" stopColor="#16337A" />
            <stop offset="60%" stopColor="#10295C" />
            <stop offset="100%" stopColor="#0A1F44" />
          </radialGradient>
        </defs>

        {/* navy ground — only when the tile is off, the stamp carries it */}
        {!tile && <circle cx="100" cy="100" r="100" fill="url(#dakLogoBg)" />}

        <circle cx="100" cy="100" r="92" fill="none" stroke="url(#dakLogoInk)" strokeWidth="3.5" />
        <circle cx="100" cy="100" r="85" fill="none" stroke="url(#dakLogoInk)" strokeWidth="1.2" opacity="0.7" />

        <text fontSize="14" fontWeight="800" fill="#F6E8D6" letterSpacing="3.5" fontFamily="Inter, system-ui, sans-serif">
          <textPath href="#dakLogoTopArc" startOffset="50%" textAnchor="middle">INDIA POST</textPath>
        </text>
        <text x="34" y="106" textAnchor="middle" fontSize="13" fill="#F6E8D6" fontWeight="700">★</text>
        <text x="166" y="106" textAnchor="middle" fontSize="13" fill="#F6E8D6" fontWeight="700">★</text>
        <text fontSize="10" fontWeight="700" fill="#F6E8D6" letterSpacing="1.5" fontFamily="Inter, system-ui, sans-serif">
          <textPath href="#dakLogoBottomArc" startOffset="50%" textAnchor="middle">भारतीय डाक</textPath>
        </text>

        {/* the centre — DAK 360 itself, framed by the classic date lines */}
        <line x1="52" y1="85" x2="148" y2="85" stroke={GOLD} strokeWidth="0.6" opacity="0.7" />
        <text
          x="100"
          y="113"
          textAnchor="middle"
          fontSize="22"
          fontWeight="900"
          fill={GOLD}
          letterSpacing="1.5"
          fontFamily="Inter, system-ui, sans-serif"
        >
          DAK 360
        </text>
        <line x1="52" y1="127" x2="148" y2="127" stroke={GOLD} strokeWidth="0.6" opacity="0.7" />

        <text x="100" y="141" textAnchor="middle" fontSize="8" fontWeight="700" fill={GOLD} letterSpacing="1.5" fontFamily="Inter, system-ui, sans-serif">
          KNOWLEDGE PLATFORM
        </text>
        <text x="100" y="151" textAnchor="middle" fontSize="7" fontWeight="600" fill="#F6E8D6" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif" opacity="0.85">
          डाक सेवा · जन सेवा
        </text>
      </svg>
    </>
  );

  if (tile) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-[22%] ${className}`}
        style={{
          width: size,
          height: size,
          background: "linear-gradient(135deg, #16337A 0%, #10295C 55%, #0A1F44 100%)",
          boxShadow: "0 6px 18px rgba(16, 41, 92, 0.35)",
        }}
      >
        {body}
      </div>
    );
  }

  return (
    <div className={`relative flex shrink-0 items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {body}
    </div>
  );
}