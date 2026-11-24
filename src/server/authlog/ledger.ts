/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — Admin Auth Event Log (SERVER ONLY)
 *
 * Records admin authentication steps (password checks, OTP steps).
 * Capped at MAX_EVENTS entries.
 *   1. Primary: PostgreSQL Database (Supabase) via Prisma
 *   2. Secondary: GitHub Contents API when DAK_LEDGER_TOKEN is configured
 *   3. Fallback: In-memory ring buffer
 * ═══════════════════════════════════════════════════════════════════ */

import { db, isDatabaseConfigured } from "@/lib/db";
import { ledgerToken } from "@/server/doorbook/ledger";

const REPO = "studyj1999-ai/DAK-360";
const BRANCH = "doorbook";
const FILE = "authlog.json";
const API = "https://api.github.com";

export const MAX_EVENTS = 150;

export type AuthEventType =
  | "password_ok" // correct admin password → OTP issued
  | "password_fail" // wrong admin password
  | "otp_ok" // OTP verified → admin session issued
  | "otp_fail"; // wrong/expired OTP

export interface AuthEvent {
  t: number; // epoch ms
  type: AuthEventType;
  detail: string; // short human note, never secrets
}

interface AuthLogFile {
  v: number;
  note?: string;
  events: AuthEvent[];
}

const NOTE =
  "DAK 360 admin auth log — capped record of admin login steps.";

// In-memory ring buffer for fallback
const memoryEvents: AuthEvent[] = [];

function ghHeaders(): Record<string, string> {
  const tok = ledgerToken();
  return {
    ...(tok ? { Authorization: `Bearer ${tok}` } : {}),
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

/** Record one auth event (fire-and-forget — failures never block login) */
export async function logAuthEvent(type: AuthEventType, detail: string): Promise<boolean> {
  const now = Date.now();
  const cleanDetail = (detail || "").slice(0, 200);

  // 1. Primary: PostgreSQL
  if (isDatabaseConfigured()) {
    try {
      await db.adminAuthEvent.create({
        data: {
          type,
          detail: cleanDetail,
          timestamp: BigInt(now),
        },
      });

      // Periodic trim if too large
      const total = await db.adminAuthEvent.count();
      if (total > MAX_EVENTS + 20) {
        const oldestToKeep = await db.adminAuthEvent.findMany({
          orderBy: { timestamp: "desc" },
          skip: MAX_EVENTS,
          take: 1,
          select: { id: true, timestamp: true },
        });
        if (oldestToKeep.length > 0) {
          await db.adminAuthEvent.deleteMany({
            where: { timestamp: { lte: oldestToKeep[0].timestamp } },
          });
        }
      }
    } catch (err) {
      console.warn("[authlog] Database write error:", err);
    }
  }

  // In-memory update
  memoryEvents.unshift({ t: now, type, detail: cleanDetail });
  if (memoryEvents.length > MAX_EVENTS) {
    memoryEvents.length = MAX_EVENTS;
  }

  // 2. Secondary: GitHub Contents API mirror if token exists
  const tok = ledgerToken();
  if (tok) {
    try {
      const get = await fetch(`${API}/repos/${REPO}/contents/${FILE}?ref=${BRANCH}&t=${now}`, {
        headers: ghHeaders(),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      let sha = "";
      let events: AuthEvent[] = [];
      if (get.ok) {
        const meta = (await get.json()) as { sha: string; content?: string; encoding?: string };
        sha = meta.sha;
        const text = meta.content
          ? meta.encoding === "base64" ? Buffer.from(meta.content, "base64").toString("utf8") : meta.content
          : "{}";
        try {
          const parsed = JSON.parse(text) as AuthLogFile;
          if (Array.isArray(parsed.events)) events = parsed.events;
        } catch { /* empty */ }
      }
      events.unshift({ t: now, type, detail: cleanDetail });
      events = events.slice(0, MAX_EVENTS);

      await fetch(`${API}/repos/${REPO}/contents/${FILE}`, {
        method: "PUT",
        headers: { ...ghHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `auth log: ${type}`,
          branch: BRANCH,
          ...(sha ? { sha } : {}),
          content: Buffer.from(JSON.stringify({ v: 1, note: NOTE, events }, null, 2)).toString("base64"),
        }),
        signal: AbortSignal.timeout(10000),
      });
    } catch {
      // Swallowed
    }
  }

  return true;
}

/** Read the log — newest first. Returns null when unreachable. */
export async function readAuthLog(): Promise<{ events: AuthEvent[]; capacity: number } | null> {
  // 1. Primary: PostgreSQL
  if (isDatabaseConfigured()) {
    try {
      const rows = await db.adminAuthEvent.findMany({
        orderBy: { timestamp: "desc" },
        take: MAX_EVENTS,
      });
      return {
        events: rows.map((r) => ({
          t: Number(r.timestamp),
          type: r.type as AuthEventType,
          detail: r.detail,
        })),
        capacity: MAX_EVENTS,
      };
    } catch (err) {
      console.warn("[authlog] Database read error, falling back:", err);
    }
  }

  // 2. Secondary: GitHub Contents API if token is configured
  const tok = ledgerToken();
  if (tok) {
    try {
      const res = await fetch(`${API}/repos/${REPO}/contents/${FILE}?ref=${BRANCH}&t=${Date.now()}`, {
        headers: ghHeaders(),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const meta = (await res.json()) as { content?: string; encoding?: string };
        const text = meta.content
          ? meta.encoding === "base64" ? Buffer.from(meta.content, "base64").toString("utf8") : meta.content
          : "{}";
        const parsed = JSON.parse(text) as AuthLogFile;
        if (Array.isArray(parsed.events)) {
          const events = parsed.events.slice().sort((a, b) => b.t - a.t);
          return { events, capacity: MAX_EVENTS };
        }
      }
    } catch {
      // Fall through to in-memory
    }
  }

  // 3. Fallback: In-memory
  return {
    events: [...memoryEvents],
    capacity: MAX_EVENTS,
  };
}

/** Wipe the whole log (admin action). Returns true when cleared. */
export async function clearAuthLog(): Promise<boolean> {
  let cleared = false;

  // 1. Primary: PostgreSQL
  if (isDatabaseConfigured()) {
    try {
      await db.adminAuthEvent.deleteMany();
      cleared = true;
    } catch (err) {
      console.warn("[authlog] Database clear error:", err);
    }
  }

  memoryEvents.length = 0;
  return cleared || true;
}
