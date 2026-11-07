/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — the Door Book name guard
 *
 * Every visitor signs the post-office register before entering. This
 * module decides what a real, respectful name looks like:
 *   • letters only (any script — Devanagari, Tamil, Latin…), spaces,
 *     hyphens, apostrophes and dots (initials: "A. Kumar")
 *   • 2–30 characters, one to three words
 *   • no numbers, emoji or symbols
 *   • no abuse (English + Hindi/Hinglish, word-boundary matched so real
 *     names — Shital, Gandhar, Nishit — are never caught by accident)
 *   • no junk placeholders ("test", "asdf", "qwerty", "aaa"…)
 *
 * It also normalizes what it accepts: "shirish  kUMAR" → "Shirish Kumar".
 * ═══════════════════════════════════════════════════════════════════ */

export type NameCheck =
  | { ok: true; name: string }
  | { ok: false; reason: "empty" | "short" | "long" | "words" | "chars" | "repeat" | "junk" | "abuse" };

/* The register key — the name lives only in this browser. */
export const NAME_KEY = "dak360:name:v1";
/** The signature id minted the one time a visitor signs (first sign only). */
export const SIG_KEY = "dak360:door-sig:v1";

/* ── Abuse list ──────────────────────────────────────────────────────
 * Matched against WHOLE WORDS ONLY (with the name split on space/hyphen),
 * so "Shital" ≠ "shit", "Gandhar" ≠ "gand", "Nishit" ≠ "shit".
 * Entries are lowercase; multi-word phrases supported. */

const ABUSE_WORDS = [
  // English
  "fuck", "fucking", "fucker", "shit", "bullshit", "bitch", "bastard",
  "asshole", "arsehole", "dick", "dickhead", "cock", "pussy", "cunt",
  "whore", "slut", "slutty", "retard", "nigger", "nigga", "faggot",
  "rape", "rapist", "porn", "porno", "sexy", "sex", "penis", "vagina",
  "boobs", "tits", "titty", "horny", "wanker", "bollocks", "douche",
  // Hindi / Hinglish — the classics an idiot actually types
  "chutiya", "chutiye", "chut", "bhosdi", "bhosdike", "bhonsdi",
  "madarchod", "maderchod", "behenchod", "bhenchod", "bhosadi",
  "gandu", "gand", "gaand", "lund", "loda", "lauda", "lawda",
  "randi", "rand", "harami", "haramkhor", "kutta", "kutte", "kutti",
  "kamini", "kamina", "saala", "sala", "tatti", "chinal", "chipkali",
  "bhadwa", "bhadwe", "maa", "madar", "behen",
  // impersonation / nonsense aimed at the register itself
  "admin", "administrator", "moderator", "owner", "developer",
];

/* Junk placeholders — people testing the door. Also whole words only. */
const JUNK_WORDS = [
  "test", "testing", "asdf", "asdfg", "qwer", "qwerty", "zxcv",
  "abc", "abcd", "abcde", "xyz", "aaaa", "name", "hello", "demo",
  "user", "guest", "temp", "fake", "none", "null", "undefined",
  "idiot", "stupid", "dummy", "sample", "example",
];

/** Characters a name may carry: any letter in any script, marks
 *  (Devanagari matras), space, hyphen, apostrophe, dot. */
const NAME_CHAR = /^[\p{L}\p{M} \-'.]+$/u;

export function checkName(raw: string): NameCheck {
  const input = (raw ?? "").replace(/\s+/g, " ").trim();

  if (!input) return { ok: false, reason: "empty" };
  if (input.length < 2) return { ok: false, reason: "short" };
  if (input.length > 30) return { ok: false, reason: "long" };

  const words = input.split(" ");
  if (words.length > 3) return { ok: false, reason: "words" };

  // Each word: ≥2 chars, or a single-letter initial ("A.", "K.")
  for (const w of words) {
    const bare = w.replace(/\./g, "");
    if (bare.length === 1 && !w.endsWith(".")) return { ok: false, reason: "words" };
    if (bare.length < 1) return { ok: false, reason: "words" };
  }

  if (!NAME_CHAR.test(input)) return { ok: false, reason: "chars" };

  // No run of 4+ identical characters ("aaaa", "ssss") and no word that
  // is entirely one repeated letter.
  if (/(.)\1{3,}/.test(input)) return { ok: false, reason: "repeat" };
  for (const w of words) {
    const bare = w.replace(/[.\-']/g, "");
    if (bare.length >= 2 && new Set(bare.toLowerCase()).size === 1) {
      return { ok: false, reason: "repeat" };
    }
  }

  /* Abuse / junk — whole-word match, case-insensitive, on the lowered
   * name with separators treated as boundaries. */
  const lowered = input.toLowerCase();
  const tokens = lowered.split(/[ \-'.]+/).filter(Boolean);
  const phrase = lowered.replace(/[ \-'.]+/g, " ").trim();

  for (const bad of ABUSE_WORDS) {
    // Single "words" like "maa"/"rand" are too common inside real names
    // (Randhir, Madhur) — they only count as the ENTIRE name or a whole
    // token with an exact match, never a substring.
    if (bad.length <= 4) {
      if (tokens.includes(bad) || phrase === bad) return { ok: false, reason: "abuse" };
    } else if (new RegExp(`(^| )${escapeReg(bad)}( |$)`).test(phrase)) {
      return { ok: false, reason: "abuse" };
    }
  }
  for (const j of JUNK_WORDS) {
    if (tokens.includes(j) || phrase === j) return { ok: false, reason: "junk" };
  }

  return { ok: true, name: normalizeName(input) };
}

/** "shirish  kUMAR" → "Shirish Kumar" · "mary-jane o'brien" → "Mary-Jane O'Brien".
 *  Devanagari (caseless) passes through untouched. */
export function normalizeName(input: string): string {
  return input
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((word) =>
      word
        .split(/([\-'])/)
        .map((piece) =>
          /^[\p{L}\p{M}]+$/u.test(piece)
            ? piece.charAt(0).toUpperCase() + piece.slice(1).toLowerCase()
            : piece
        )
        .join("")
    )
    .join(" ");
}

/** The stored display name, or null when this visitor has not signed. */
export function getStoredName(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const v = localStorage.getItem(NAME_KEY);
    return v && v.trim() ? v.trim() : null;
  } catch {
    return null;
  }
}

/** Persist the signature. Returns true when this is a FIRST sign
 *  (the moment the visitor count increments). */
export function storeSignedName(name: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const already = !!localStorage.getItem(SIG_KEY);
    localStorage.setItem(NAME_KEY, name);
    if (!already) {
      localStorage.setItem(SIG_KEY, newSigId());
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

/** A fresh random signature id (crypto when available). */
function newSigId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `sig-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

/** Privacy-safe fingerprint of the name — a small hash, never reversible
 *  to the name, used only so the server can ignore duplicate pings. */
export function nameHash(name: string): string {
  const s = name.toLowerCase().replace(/\s+/g, " ").trim();
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < s.length; i++) {
    h1 ^= s.charCodeAt(i);
    h1 = Math.imul(h1, 16777619) >>> 0;
    h2 = (Math.imul(h2 ^ s.charCodeAt(i), 2246822519) + i) >>> 0;
  }
  return (h1.toString(36) + h2.toString(36)).padEnd(12, "0").slice(0, 16);
}

function escapeReg(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
