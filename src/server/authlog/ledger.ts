/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — Admin Auth Event Log (SERVER ONLY)
 *
 * Every admin login step (password checks, OTP issues, successes and
 * failures) is recorded as one small event. The log lives as authlog.json
 * on the private `doorbook` branch of the DAK-360 repository — the same
 * private, admin-only store as the visitor register — so it persists on
 * every host (including serverless).
 *
 * Storage discipline (owner request):
 *  • The log is CAPPED — only the most recent MAX_EVENTS events are kept,
 *    so it can never grow unbounded.
 *  • The admin can clear it at any time from the Developer section
 *    (Data Manager → Admin login activity → Clear login log).
 *  • Logging is fire-and-forget: a log write NEVER blocks a login.
 * ═══════════════════════════════════════════════════════════════════ */

import { ledgerToken } from "@/server/doorbook/ledger";

const REPO = "studyj1999-ai/DAK-360";
const BRANCH = "doorbook";
const FILE = "authlog.json";
const API = "https://api.github.com";

/** How many events the log keeps before trimming the oldest. */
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
  "DAK 360 admin auth log — capped record of admin login steps. Clearable by the admin from the Developer section at any time.";

function headers(extra: Record<string, string> = {}): Record<string, string> {
  return {
    Authorization: `Bearer ${ledgerToken()}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...extra,
  };
}

function gh(path: string): string {
  return `${API}/repos/${REPO}/${path}`;
}

function parseLog(text: string): AuthLogFile | null {
  try {
    const j = JSON.parse(text) as AuthLogFile;
    if (!Array.isArray(j.events)) return null;
    return j;
  } catch {
    return null;
  }
}

async function readRaw(): Promise<{ sha: string; log: AuthLogFile } | null> {
  try {
    const res = await fetch(`${gh("contents")}/${FILE}?ref=${BRANCH}&t=${Date.now()}`, {
      headers: headers(), cache: "no-store", signal: AbortSignal.timeout(9000),
    });
    if (res.status === 404) return { sha: "", log: { v: 1, events: [] } };
    if (!res.ok) return null;
    const meta = (await res.json()) as { sha: string; content?: string; encoding?: string };
    const text = meta.content
      ? meta.encoding === "base64" ? Buffer.from(meta.content, "base64").toString("utf8") : meta.content
      : "{}";
    return { sha: meta.sha, log: parseLog(text) ?? { v: 1, events: [] } };
  } catch {
    return null;
  }
}

async function writeRaw(sha: string, log: AuthLogFile, message: string): Promise<boolean> {
  try {
    const put = await fetch(`${gh("contents")}/${FILE}`, {
      method: "PUT",
      headers: headers({ "Content-Type": "application/json" }),
      body: JSON.stringify({
        message,
        branch: BRANCH,
        ...(sha ? { sha } : {}),
        content: Buffer.from(JSON.stringify({ v: 1, note: NOTE, events: log.events }, null, 2)).toString("base64"),
      }),
      signal: AbortSignal.timeout(12000),
    });
    return put.ok;
  } catch {
    return false;
  }
}

/** Record one auth event (fire-and-forget — failures are swallowed).
 *  Trims the log to MAX_EVENTS, newest kept. */
export async function logAuthEvent(type: AuthEventType, detail: string): Promise<boolean> {
  const raw = await readRaw();
  if (!raw) return false;
  const events = [...raw.log.events, { t: Date.now(), type, detail: detail.slice(0, 200) }];
  events.sort((a, b) => b.t - a.t);
  const trimmed = events.slice(0, MAX_EVENTS);
  return writeRaw(raw.sha, { v: 1, events: trimmed }, `auth log: ${type}`);
}

/** Read the log — newest first. Returns null when unreachable. */
export async function readAuthLog(): Promise<{ events: AuthEvent[]; capacity: number } | null> {
  const raw = await readRaw();
  if (!raw) return null;
  const events = raw.log.events.slice().sort((a, b) => b.t - a.t);
  return { events, capacity: MAX_EVENTS };
}

/** Wipe the whole log (admin action). Returns true when cleared. */
export async function clearAuthLog(): Promise<boolean> {
  const raw = await readRaw();
  if (!raw) return false;
  return writeRaw(raw.sha, { v: 1, events: [] }, "auth log: cleared by admin");
}
