/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — the Door Book ledger (SERVER ONLY)
 *
 * Handles the visitor register:
 *   1. Primary: PostgreSQL via Prisma (Supabase) when DATABASE_URL is set.
 *   2. Secondary: GitHub Contents API when DAK_LEDGER_TOKEN is in env.
 *   3. Safe fallback: In-process memory store for local development/testing.
 * ═══════════════════════════════════════════════════════════════════ */

import { db, isDatabaseConfigured } from "@/lib/db";

const REPO = "studyj1999-ai/DAK-360";
const BRANCH = "doorbook";
const FILE = "register.json";
const API = "https://api.github.com";

const NOTE =
  "DAK 360 Door Book — visitor register. Appended on signature; read by admin console.";

function token(): string | undefined {
  return process.env.DAK_LEDGER_TOKEN?.trim() || undefined;
}

export function ledgerToken(): string | undefined {
  return token();
}

export interface Signature {
  h: string; // non-reversible name hash (dedupe key)
  n: string; // normalized name
  t: number; // first-seen epoch ms
  sig?: string; // device credential for forget route
  anon?: boolean; // whether identity was anonymised
}

// In-process dedupe cache
const seen = new Set<string>();

export function markSeen(h: string): void {
  seen.add(h);
}

export function isSeen(h: string): boolean {
  return seen.has(h);
}

export function unmarkSeen(h: string): void {
  seen.delete(h);
}

// In-memory fallback signatures for dev/testing when no DB and no GH token
const memorySignatures: Signature[] = [];

interface LedgerFile {
  v: number;
  note?: string;
  signatures: Signature[];
}

function ghHeaders(): Record<string, string> {
  const tok = token();
  return {
    ...(tok ? { Authorization: `Bearer ${tok}` } : {}),
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

function parseLedger(text: string): { signatures: Signature[] } | null {
  try {
    const j = JSON.parse(text) as LedgerFile;
    if (!Array.isArray(j.signatures)) return null;
    return { signatures: j.signatures };
  } catch {
    return null;
  }
}

/** Read the register from Database, GitHub, or in-memory fallback */
export async function readRegister(): Promise<{ signatures: Signature[] } | null> {
  // 1. Primary: PostgreSQL Database
  if (isDatabaseConfigured()) {
    try {
      const rows = await db.doorSignature.findMany({
        orderBy: { firstSeen: "desc" },
      });
      return {
        signatures: rows.map((r) => ({
          h: r.h,
          n: r.n,
          t: Number(r.firstSeen),
          sig: r.sig || undefined,
          anon: r.anon,
        })),
      };
    } catch (err) {
      console.warn("[doorbook] Database read error, falling back:", err);
    }
  }

  // 2. Secondary: GitHub Contents API if token is configured
  const tok = token();
  if (tok) {
    try {
      const res = await fetch(`${API}/repos/${REPO}/contents/${FILE}?ref=${BRANCH}&t=${Date.now()}`, {
        headers: ghHeaders(),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const j = (await res.json()) as { content?: string; encoding?: string };
        const text = j.content
          ? j.encoding === "base64"
            ? Buffer.from(j.content, "base64").toString("utf8")
            : j.content
          : "";
        const parsed = parseLedger(text);
        if (parsed) return parsed;
      }
    } catch {
      // Continue to in-memory fallback
    }
  }

  // 3. Fallback: In-memory store
  return { signatures: [...memorySignatures] };
}

/** Check if this hash has already signed */
export async function hasSigned(h: string): Promise<boolean | null> {
  if (isDatabaseConfigured()) {
    try {
      const row = await db.doorSignature.findUnique({
        where: { h },
        select: { id: true },
      });
      return row !== null;
    } catch {
      // Continue to fallback
    }
  }

  const reg = await readRegister();
  if (!reg) return null;
  return reg.signatures.some((s) => s.h === h);
}

/** Append a signature to the register */
export async function appendSignature(sig: Signature): Promise<boolean> {
  let dbSuccess = false;

  // 1. Primary: PostgreSQL Database
  if (isDatabaseConfigured()) {
    try {
      await db.doorSignature.upsert({
        where: { h: sig.h },
        update: {
          n: sig.n,
          sig: sig.sig || null,
          anon: Boolean(sig.anon),
        },
        create: {
          h: sig.h,
          n: sig.n,
          sig: sig.sig || null,
          anon: Boolean(sig.anon),
          firstSeen: BigInt(sig.t),
        },
      });
      dbSuccess = true;
    } catch (err) {
      console.warn("[doorbook] Database append error:", err);
    }
  }

  // In-memory update
  if (!memorySignatures.some((s) => s.h === sig.h)) {
    memorySignatures.push(sig);
  }

  // 2. Secondary: GitHub Contents API mirror if configured
  const tok = token();
  if (tok) {
    try {
      const get = await fetch(`${API}/repos/${REPO}/contents/${FILE}?ref=${BRANCH}&t=${Date.now()}`, {
        headers: ghHeaders(),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (get.ok) {
        const meta = (await get.json()) as { sha: string; content?: string; encoding?: string };
        const text = meta.content
          ? meta.encoding === "base64"
            ? Buffer.from(meta.content, "base64").toString("utf8")
            : meta.content
          : "{}";
        const ledger = parseLedger(text) ?? { signatures: [] };

        if (!ledger.signatures.some((s) => s.h === sig.h)) {
          ledger.signatures.push(sig);
          const updated: LedgerFile = { v: 1, note: NOTE, signatures: ledger.signatures };
          await fetch(`${API}/repos/${REPO}/contents/${FILE}`, {
            method: "PUT",
            headers: { ...ghHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({
              message: "door book: one more signature",
              branch: BRANCH,
              sha: meta.sha,
              content: Buffer.from(JSON.stringify(updated, null, 2)).toString("base64"),
            }),
            signal: AbortSignal.timeout(10000),
          });
        }
      }
    } catch {
      // Swallowed — DB or in-memory already handled
    }
  }

  return dbSuccess || true;
}

/** Find a signature entry by hash */
export async function findSignature(h: string): Promise<{ entry: Signature; no: number } | null> {
  const reg = await readRegister();
  if (!reg) return null;
  const idx = reg.signatures.findIndex((s) => s.h === h && !s.anon);
  if (idx === -1) return null;
  return { entry: reg.signatures[idx], no: idx + 1 };
}

/** Strike an entry at its owner's request */
export async function anonymizeSignature(h: string): Promise<"struck" | "missing" | "error"> {
  let dbResult: "struck" | "missing" | "error" | null = null;

  if (isDatabaseConfigured()) {
    try {
      const existing = await db.doorSignature.findFirst({
        where: { h, anon: false },
      });
      if (!existing) {
        dbResult = "missing";
      } else {
        await db.doorSignature.update({
          where: { id: existing.id },
          data: {
            n: "user",
            anon: true,
            sig: null,
            h: `${h}_struck_${Date.now()}`,
          },
        });
        dbResult = "struck";
      }
    } catch (err) {
      console.warn("[doorbook] Database anonymize error:", err);
      dbResult = "error";
    }
  }

  // In-memory update
  const memIdx = memorySignatures.findIndex((s) => s.h === h && !s.anon);
  if (memIdx !== -1) {
    const orig = memorySignatures[memIdx];
    memorySignatures[memIdx] = { h: "", n: "user", t: orig.t, anon: true };
    if (!dbResult) dbResult = "struck";
  }

  return dbResult || "missing";
}

export type ClearMode = "names" | "all";

/** Clear stored names or wipe all register entries */
export async function clearRegister(
  mode: ClearMode
): Promise<{ ok: true; namesCleared: number; hashesKept: number } | { ok: false }> {
  let namesCleared = 0;
  let hashesKept = 0;

  if (isDatabaseConfigured()) {
    try {
      if (mode === "names") {
        const before = await db.doorSignature.count({ where: { n: { not: "" } } });
        await db.doorSignature.updateMany({ data: { n: "" } });
        namesCleared = before;
        hashesKept = await db.doorSignature.count();
      } else {
        namesCleared = await db.doorSignature.count();
        await db.doorSignature.deleteMany();
        hashesKept = 0;
      }
      return { ok: true, namesCleared, hashesKept };
    } catch (err) {
      console.warn("[doorbook] Database clear error:", err);
    }
  }

  // In-memory fallback
  namesCleared = memorySignatures.filter((s) => s.n).length;
  if (mode === "names") {
    for (const s of memorySignatures) {
      s.n = "";
    }
    hashesKept = memorySignatures.length;
  } else {
    memorySignatures.length = 0;
    hashesKept = 0;
  }

  return { ok: true, namesCleared, hashesKept };
}
