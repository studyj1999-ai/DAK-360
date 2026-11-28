"use client";

import { motion } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────
 * DateStampLogo — THE DAK 360 brand mark.
 *
 * Official India Post DAK 360 Knowledge Platform seal logo on deep royal
 * navy with gold dashed rotating honour ring.
 * ───────────────────────────────────────────────────────────────────── */

export default function DateStampLogo({
  /** Overall size of the tile in px. */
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
  const ringSize = Math.round(size * 1.08);
  const ringWidth = Math.max(1.5, size * 0.02);

  const emblem = (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {ring && (
        <motion.div
          className="absolute rounded-full border-dashed pointer-events-none"
          style={{
            width: ringSize,
            height: ringSize,
            borderWidth: ringWidth,
            borderColor: "rgba(245, 197, 66, 0.55)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        />
      )}
      <img
        src="/logo.png"
        alt="DAK 360 — India Post Knowledge Platform"
        width={size}
        height={size}
        className="relative z-10 h-full w-full object-contain rounded-2xl drop-shadow-md"
      />
    </div>
  );

  if (tile) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-[22%] ${className}`}
        style={{
          width: size,
          height: size,
          background: "linear-gradient(135deg, #16337A 0%, #10295C 55%, #0A1F44 100%)",
          boxShadow: "0 6px 18px rgba(16, 41, 92, 0.4)",
        }}
      >
        {emblem}
      </div>
    );
  }

  return (
    <div className={`relative flex shrink-0 items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {emblem}
    </div>
  );
}
