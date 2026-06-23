"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";

/**
 * DAK OS Cinematic Intro
 *
 * Tells the story of India's postal transformation:
 * LETTER → NETWORK → KNOWLEDGE → AI
 *
 * 6 scenes, ~5-7 seconds total:
 *   1. The Letter (envelope floating in dark space)
 *   2. India Awakens (cities illuminate, routes connect)
 *   3. Delivery (DELIVERED stamp, envelope dissolves)
 *   4. Knowledge Network (routes become glowing knowledge graph)
 *   5. Birth of DAK AI (network converges into AI core)
 *   6. Transition to Home (logo fades up, hands off to home)
 *
 * Only shows on first launch (localStorage flag) or when replayed from About page.
 */

interface Props {
  onComplete: () => void;
  forceReplay?: boolean;
}

const CITIES = [
  { name: "Mysuru", x: 38, y: 78, delay: 0 },
  { name: "Bengaluru", x: 40, y: 73, delay: 0.2 },
  { name: "Chennai", x: 52, y: 75, delay: 0.4 },
  { name: "Mumbai", x: 25, y: 55, delay: 0.6 },
  { name: "Delhi", x: 45, y: 25, delay: 0.8 },
];

const KNOWLEDGE_NODES = [
  { label: "Rules", x: 20, y: 30 },
  { label: "Schemes", x: 75, y: 25 },
  { label: "Services", x: 80, y: 65 },
  { label: "Learning", x: 25, y: 70 },
  { label: "Notifications", x: 50, y: 15 },
  { label: "Operations", x: 50, y: 85 },
  { label: "Products", x: 65, y: 50 },
];

export default function CinematicIntro({ onComplete, forceReplay }: Props) {
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    // Scene timings (ms): 0=letter, 1000=india, 3000=delivery, 4000=network, 5000=ai, 6000=transition
    timers.push(setTimeout(() => setScene(1), 1000));
    timers.push(setTimeout(() => setScene(2), 3000));
    timers.push(setTimeout(() => setScene(3), 4000));
    timers.push(setTimeout(() => setScene(4), 5000));
    timers.push(setTimeout(() => setScene(5), 6000));
    timers.push(setTimeout(() => onComplete(), 7000));
    return () => timers.forEach(clearTimeout);
  }, [onComplete, forceReplay]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#0a0612] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Ambient gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0612] via-[#1a0a14] to-[#0a0612]" />

      {/* Subtle wind particles — slow drifting dots */}
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-0.5 w-0.5 rounded-full bg-white/40"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* SCENE 1 — The Letter */}
        {scene === 0 && (
          <motion.div
            key="scene1"
            className="absolute inset-0 flex items-center justify-center"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              initial={{ x: -300, y: 50, rotate: -10, opacity: 0 }}
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              {/* India Post envelope */}
              <div className="w-32 h-20 bg-white rounded-md shadow-2xl relative overflow-hidden border border-red-200">
                {/* Red India Post stripe top */}
                <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-red-600 to-orange-500" />
                {/* Stamp */}
                <div className="absolute top-3 right-2 w-5 h-6 bg-amber-100 border border-amber-400 rounded-sm flex items-center justify-center">
                  <Mail className="h-3 w-3 text-red-600" />
                </div>
                {/* Address lines */}
                <div className="absolute bottom-3 left-3 right-10 space-y-1">
                  <div className="h-0.5 bg-gray-300 w-full" />
                  <div className="h-0.5 bg-gray-300 w-3/4" />
                  <div className="h-0.5 bg-gray-300 w-1/2" />
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -inset-4 bg-red-500/20 blur-2xl -z-10" />
            </motion.div>
          </motion.div>
        )}

        {/* SCENE 2 — India Awakens (cities illuminate, routes connect) */}
        {scene === 1 && (
          <motion.div
            key="scene2"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <svg viewBox="0 0 100 100" className="w-[80vmin] h-[80vmin] max-w-[600px] max-h-[600px]">
              {/* India outline — simplified glowing path */}
              <motion.path
                d="M 35,15 L 50,12 L 65,18 L 75,30 L 78,45 L 72,60 L 65,75 L 55,85 L 45,82 L 35,72 L 28,60 L 22,45 L 25,28 Z"
                fill="none"
                stroke="rgba(255,200,100,0.4)"
                strokeWidth="0.4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* Postal routes connecting cities */}
              {CITIES.slice(0, -1).map((c, i) => {
                const next = CITIES[i + 1];
                return (
                  <motion.line
                    key={`route-${i}`}
                    x1={c.x}
                    y1={c.y}
                    x2={next.x}
                    y2={next.y}
                    stroke="rgba(255,150,80,0.6)"
                    strokeWidth="0.3"
                    strokeDasharray="0.5 0.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 0.4, delay: c.delay + 0.1 }}
                  />
                );
              })}

              {/* Cities illuminating one by one */}
              {CITIES.map((city) => (
                <g key={city.name}>
                  <motion.circle
                    cx={city.x}
                    cy={city.y}
                    r="0.8"
                    fill="#ffcc44"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 2, 1], opacity: [0, 1, 1] }}
                    transition={{ duration: 0.5, delay: city.delay }}
                  />
                  <motion.circle
                    cx={city.x}
                    cy={city.y}
                    r="2"
                    fill="rgba(255,200,80,0.3)"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.5, 0.8] }}
                    transition={{ duration: 0.6, delay: city.delay }}
                  />
                  <motion.text
                    x={city.x + 1.5}
                    y={city.y + 0.5}
                    fontSize="1.8"
                    fill="rgba(255,220,150,0.9)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: city.delay + 0.3 }}
                  >
                    {city.name}
                  </motion.text>
                </g>
              ))}

              {/* Envelope traveling along routes */}
              <motion.g
                initial={{ cx: CITIES[0].x, cy: CITIES[0].y }}
                animate={{
                  cx: [CITIES[0].x, CITIES[1].x, CITIES[2].x, CITIES[3].x, CITIES[4].x],
                  cy: [CITIES[0].y, CITIES[1].y, CITIES[2].y, CITIES[3].y, CITIES[4].y],
                }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                <circle r="0.6" fill="#ffffff" />
                <circle r="1.5" fill="rgba(255,255,255,0.3)" />
              </motion.g>
            </svg>
          </motion.div>
        )}

        {/* SCENE 3 — Delivery (DELIVERED stamp, envelope dissolves) */}
        {scene === 2 && (
          <motion.div
            key="scene3"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              {/* Faded India map backdrop */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-[60vmin] h-[60vmin] -z-10 opacity-20">
                <path
                  d="M 35,15 L 50,12 L 65,18 L 75,30 L 78,45 L 72,60 L 65,75 L 55,85 L 45,82 L 35,72 L 28,60 L 22,45 L 25,28 Z"
                  fill="none"
                  stroke="rgba(255,200,100,0.5)"
                  strokeWidth="0.4"
                />
              </svg>

              {/* DELIVERED stamp — appears with impact */}
              <motion.div
                initial={{ scale: 3, opacity: 0, rotate: -25 }}
                animate={{ scale: 1, opacity: 1, rotate: -12 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
                className="border-4 border-red-500 rounded-md px-6 py-3 bg-transparent"
              >
                <div className="text-red-500 font-extrabold text-2xl tracking-widest text-center">
                  DELIVERED
                </div>
                <div className="text-red-400 text-[10px] tracking-widest text-center mt-1">
                  TRUSTED SINCE 1854
                </div>
              </motion.div>

              {/* Dissolving envelope particles */}
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {Array.from({ length: 15 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute h-1 w-1 rounded-full bg-amber-200"
                    style={{
                      left: `${50 + (i * 7) % 30 - 15}%`,
                      top: `${50 + (i * 11) % 30 - 15}%`,
                    }}
                    animate={{
                      y: [0, -80 - (i * 5)],
                      x: [0, (i % 2 === 0 ? 30 : -30) + i * 3],
                      opacity: [1, 0],
                      scale: [1, 0.3],
                    }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.02 }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* SCENE 4 — Knowledge Network (routes → knowledge graph) */}
        {scene === 3 && (
          <motion.div
            key="scene4"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg viewBox="0 0 100 100" className="w-[80vmin] h-[80vmin] max-w-[600px]">
              {/* Connecting lines between all nodes */}
              {KNOWLEDGE_NODES.map((node, i) =>
                KNOWLEDGE_NODES.slice(i + 1).map((other, j) => (
                  <motion.line
                    key={`${i}-${j}`}
                    x1={node.x}
                    y1={node.y}
                    x2={other.x}
                    y2={other.y}
                    stroke="rgba(255,180,100,0.15)"
                    strokeWidth="0.2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: (i + j) * 0.03 }}
                  />
                ))
              )}

              {/* Knowledge nodes */}
              {KNOWLEDGE_NODES.map((node, i) => (
                <g key={node.label}>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="2"
                    fill="rgba(255,200,80,0.2)"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.5, 1] }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  />
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="1"
                    fill="#ffcc44"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.08 + 0.1 }}
                  />
                  <motion.text
                    x={node.x}
                    y={node.y + 4}
                    fontSize="2"
                    fill="rgba(255,220,180,0.9)"
                    textAnchor="middle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.08 + 0.2 }}
                  >
                    {node.label}
                  </motion.text>
                </g>
              ))}
            </svg>
          </motion.div>
        )}

        {/* SCENE 5 — Birth of DAK AI (network converges to center) */}
        {scene === 4 && (
          <motion.div
            key="scene5"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
              {/* Lines converging from nodes to center */}
              {KNOWLEDGE_NODES.map((node, i) => (
                <motion.line
                  key={i}
                  x1={node.x}
                  y1={node.y}
                  x2={50}
                  y2={50}
                  stroke="rgba(255,180,80,0.6)"
                  strokeWidth="0.3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.7, delay: i * 0.05 }}
                />
              ))}
            </svg>

            {/* DAK AI core — converges at center */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
              className="relative z-10 flex flex-col items-center"
            >
              {/* AI orb */}
              <div className="relative h-24 w-24 rounded-full bg-gradient-to-br from-red-500 via-orange-500 to-amber-400 flex items-center justify-center shadow-2xl">
                <Sparkles className="h-10 w-10 text-white" />
                {/* Pulsing rings */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-orange-300"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-6 text-center"
              >
                <div className="text-white font-extrabold text-2xl tracking-tight">
                  DAK <span className="text-amber-400">AI</span>
                </div>
                <div className="text-amber-200/70 text-xs tracking-widest mt-1 uppercase">
                  India Post · DAK OS
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        {/* SCENE 6 — Transition to Home (logo fades up, light emerges) */}
        {scene === 5 && (
          <motion.div
            key="scene6"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Background lightens */}
            <motion.div
              className="absolute inset-0"
              initial={{ backgroundColor: "#0a0612" }}
              animate={{ backgroundColor: "#1a0e14" }}
              transition={{ duration: 0.8 }}
            />

            <motion.div
              initial={{ y: 0, scale: 1 }}
              animate={{ y: -20, scale: 0.85 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 flex flex-col items-center"
            >
              {/* DAK OS logo */}
              <div className="relative h-16 w-16 rounded-2xl dak-gradient flex items-center justify-center shadow-2xl">
                <Mail className="h-7 w-7 text-white" />
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-4 text-center"
              >
                <div className="text-white font-extrabold text-2xl tracking-tight">
                  DAK <span className="text-amber-400">OS</span>
                </div>
                <div className="text-amber-200/80 text-xs tracking-widest mt-1 uppercase">
                  The Digital Brain of India Post
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip button — appears after 1.5s */}
      {scene >= 1 && scene < 5 && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={onComplete}
          className="absolute bottom-6 right-6 text-white/40 hover:text-white text-xs tracking-widest uppercase transition-colors"
        >
          Skip Intro →
        </motion.button>
      )}
    </motion.div>
  );
}
