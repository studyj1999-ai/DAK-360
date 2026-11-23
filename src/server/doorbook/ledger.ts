/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — the Door Book ledger (SERVER ONLY — never import from a
 * client component; the token must never reach the browser bundle).
 *
 * The register lives as register.json on the private `doorbook` branch
 * of the DAK-360 repository. Every first signature appends one entry;
 * the admin console (Developer section, after admin login) reads the
 * names. Writes go through the GitHub Contents API.
 *
 * ⚠️  The embedded token is the owner's fine-grained PAT and this
 *     repository is PRIVATE. If the repo is ever made public, ROTATE
 *     the token first — set DAK_LEDGER_TOKEN in the environment and
 *     delete the fallback below.
 * ═══════════════════════════════════════════════════════════════════ */

const REPO = 'studyj1999-ai/DAK-360'
const BRANCH = 'doorbook'
const FILE = 'register.json'
const API = 'https://api.github.com'

/** The note carried at the top of the register file. */
const NOTE =
  'DAK 360 Door Book — the visitor register. Appended by POST /api/visit on each first signature; read by the admin console. Names are the owner\'s private data — rotate the ledger token before ever making this repo public.'

function token(): string {
  // Private repo, the owner's own fine-grained PAT — see the warning in
  // the header note above; override with DAK_LEDGER_TOKEN in the env.
  return process.env.DAK_LEDGER_TOKEN
    || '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'
}

/** The GitHub token shared by every server-side ledger (door book register,
 *  auth log, knowledge mirror). Override with DAK_LEDGER_TOKEN in the env. */
export function ledgerToken(): string {
  return token();
}

export interface Signature {
  h: string // non-reversible name hash (dedupe key)
  n: string // the name, normalized
  t: number // first-seen, epoch ms
  /** Device token that signed the entry — the strike credential for
   *  POST /api/visit/forget ("delete my identity"). Older entries that
   *  pre-date device tokens carry no sig. */
  sig?: string
  /** True once the visitor asked to be forgotten: the slot and the
   *  first-seen date stay (the visit count never shrinks), the name
   *  reads "user", and the hash/token are struck — so the same name
   *  signing again counts as a brand-new visitor. */
  anon?: boolean
}

/* ── The in-process first line of dedupe ─────────────────────────────
 * Shared by the visit and forget routes (both import this module, so
 * both see the same set). The forget route strikes marks from here so
 * a visitor it has just anonymised can sign afresh without a restart. */
const seen = new Set<string>()

/** Mark a hash as signed in this process. */
export function markSeen(h: string): void {
  seen.add(h)
}

/** Has this hash already signed in this process? */
export function isSeen(h: string): boolean {
  return seen.has(h)
}

/** Strike the in-process mark — the next sign of this name is new. */
export function unmarkSeen(h: string): void {
  seen.delete(h)
}

interface LedgerFile {
  v: number
  note?: string
  signatures: Signature[]
}

function gh(path: string): string {
  return `${API}/repos/${REPO}/${path}`
}

function headers(extra: Record<string, string> = {}): Record<string, string> {
  return {
    Authorization: `Bearer ${token()}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...extra,
  }
}

/** Read the register — ALWAYS via the contents API (fresh, never the
 *  CDN-cached raw URL — a stale read would break dedupe).
 *  Returns null when the ledger is unreachable. */
export async function readRegister(): Promise<{ signatures: Signature[] } | null> {
  try {
    const res = await fetch(`${gh('contents')}/${FILE}?ref=${BRANCH}&t=${Date.now()}`, {
      headers: headers(), cache: 'no-store', signal: AbortSignal.timeout(9000),
    })
    if (!res.ok) return null
    const j = (await res.json()) as { content?: string; encoding?: string }
    const text = j.content
      ? (j.encoding === 'base64' ? Buffer.from(j.content, 'base64').toString('utf8') : j.content)
      : ''
    return parseLedger(text)
  } catch {
    return null
  }
}

function parseLedger(text: string): { signatures: Signature[] } | null {
  try {
    const j = JSON.parse(text) as LedgerFile
    if (!Array.isArray(j.signatures)) return null
    return { signatures: j.signatures }
  } catch {
    return null
  }
}

/** Does this hash already have a signature? (Cross-restart dedupe.) */
export async function hasSigned(h: string): Promise<boolean | null> {
  const reg = await readRegister()
  if (!reg) return null // unknown — caller treats as new (never blocks the door)
  return reg.signatures.some((s) => s.h === h)
}

/** Append a signature. Retries once on a concurrent-write conflict (409).
 *  Returns true when the entry landed. */
export async function appendSignature(sig: Signature): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      // Read current file + its blob sha (required for the update)
      const get = await fetch(`${gh('contents')}/${FILE}?ref=${BRANCH}&t=${Date.now()}`, {
        headers: headers(), cache: 'no-store', signal: AbortSignal.timeout(9000),
      })
      if (!get.ok) return false
      const meta = (await get.json()) as { sha: string; content?: string; encoding?: string }
      const text = meta.content
        ? (meta.encoding === 'base64' ? Buffer.from(meta.content, 'base64').toString('utf8') : meta.content)
        : '{}'
      const ledger = parseLedger(text) ?? { signatures: [] }

      // Dedupe again inside the write (the source of truth)
      if (ledger.signatures.some((s) => s.h === sig.h)) return true

      ledger.signatures.push(sig)
      const updated: LedgerFile = { v: 1, note: NOTE, signatures: ledger.signatures }

      const put = await fetch(`${gh('contents')}/${FILE}`, {
        method: 'PUT',
        headers: headers({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          message: 'door book: one more name',
          branch: BRANCH,
          sha: meta.sha,
          content: Buffer.from(JSON.stringify(updated, null, 2)).toString('base64'),
        }),
        signal: AbortSignal.timeout(12000),
      })
      if (put.ok) return true
      if (put.status === 409 || put.status === 422) continue // race — retry
      return false
    } catch {
      if (attempt === 1) return false
    }
  }
  return false
}

/* ═══════════════════════════════════════════════════════════════════
 * "Delete my identity" — POST /api/visit/forget.
 *
 * A visitor may strike their own entry. The slot and the first-seen
 * date stay (the visit count on the counter is NEVER touched — it only
 * ever goes up), but the name reads "user" and the dedupe hash +
 * device token are struck, so the same name signing again counts as a
 * brand-new visitor.
 * ═══════════════════════════════════════════════════════════════════ */

/** Find a live (non-anonymised) entry by hash. Returns the entry —
 *  with its device token when it has one, the caller checks the
 *  credential — and its 1-based register number. Null when the hash
 *  never signed, was already struck, or the register is unreachable. */
export async function findSignature(
  h: string,
): Promise<{ entry: Signature; no: number } | null> {
  const reg = await readRegister()
  if (!reg) return null
  const idx = reg.signatures.findIndex((s) => s.h === h && !s.anon)
  if (idx === -1) return null
  return { entry: reg.signatures[idx], no: idx + 1 }
}

/** Strike an entry at its owner's request: n → "user", h and sig struck,
 *  anon: true, t kept (the count never shrinks). Returns 'struck' when
 *  the entry was rewritten, 'missing' when no live entry holds the
 *  hash (or a race struck it first — the visitor's view: done), and
 *  'error' when the register could not be updated. */
export async function anonymizeSignature(
  h: string,
): Promise<'struck' | 'missing' | 'error'> {
  try {
    const get = await fetch(`${gh('contents')}/${FILE}?ref=${BRANCH}&t=${Date.now()}`, {
      headers: headers(), cache: 'no-store', signal: AbortSignal.timeout(9000),
    })
    if (!get.ok) return 'error'
    const meta = (await get.json()) as { sha: string; content?: string; encoding?: string }
    const text = meta.content
      ? (meta.encoding === 'base64' ? Buffer.from(meta.content, 'base64').toString('utf8') : meta.content)
      : '{}'
    const ledger = parseLedger(text) ?? { signatures: [] }
    const idx = ledger.signatures.findIndex((s) => s.h === h && !s.anon)
    if (idx === -1) return 'missing'

    const original = ledger.signatures[idx]
    ledger.signatures[idx] = { h: '', n: 'user', t: original.t, anon: true }

    const updated: LedgerFile = { v: 1, note: NOTE, signatures: ledger.signatures }
    const put = await fetch(`${gh('contents')}/${FILE}`, {
      method: 'PUT',
      headers: headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        message: 'door book: one name struck at its owner\'s request',
        branch: BRANCH,
        sha: meta.sha,
        content: Buffer.from(JSON.stringify(updated, null, 2)).toString('base64'),
      }),
      signal: AbortSignal.timeout(12000),
    })
    if (put.ok) return 'struck'
    if (put.status === 409 || put.status === 422) return 'missing' // raced — already struck
    return 'error'
  } catch {
    return 'error'
  }
}

/* ═══════════════════════════════════════════════════════════════════
 * Data retention — owner-requested clearing options.
 *
 * The VISITOR COUNT lives on the external Abacus counter and is NEVER
 * touched here: it only ever goes up as new visitors sign. Only the
 * register (the stored records) is cleared.
 *
 *  • clearRegister("names") — privacy wipe: every stored name is
 *    blanked while the non-reversible hashes + timestamps stay, so
 *    already-signed visitors are still deduped and cannot double-count.
 *  • clearRegister("all")   — full wipe: the register is emptied
 *    completely. The permanent count still stands, but previously
 *    signed visitors could sign again (their dedupe hashes are gone).
 * ═══════════════════════════════════════════════════════════════════ */
export type ClearMode = "names" | "all";

export async function clearRegister(mode: ClearMode): Promise<
  | { ok: true; namesCleared: number; hashesKept: number }
  | { ok: false }
> {
  try {
    const get = await fetch(`${gh('contents')}/${FILE}?ref=${BRANCH}&t=${Date.now()}`, {
      headers: headers(), cache: 'no-store', signal: AbortSignal.timeout(9000),
    });
    if (!get.ok) return { ok: false };
    const meta = (await get.json()) as { sha: string; content?: string; encoding?: string };
    const text = meta.content
      ? (meta.encoding === 'base64' ? Buffer.from(meta.content, 'base64').toString('utf8') : meta.content)
      : '{}';
    const ledger = parseLedger(text) ?? { signatures: [] };
    const namesCleared = ledger.signatures.filter((s) => s.n).length;
    const hashesKept = mode === 'names' ? ledger.signatures.length : 0;

    const updated: LedgerFile = {
      v: 1,
      note: NOTE,
      signatures:
        mode === 'names'
          ? ledger.signatures.map((s) => ({ h: s.h, n: '', t: s.t }))
          : [],
    };

    const put = await fetch(`${gh('contents')}/${FILE}`, {
      method: 'PUT',
      headers: headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        message: mode === 'names'
          ? 'door book: names cleared (hashes kept, count untouched)'
          : 'door book: register wiped (count untouched)',
        branch: BRANCH,
        sha: meta.sha,
        content: Buffer.from(JSON.stringify(updated, null, 2)).toString('base64'),
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!put.ok) return { ok: false };
    return { ok: true, namesCleared, hashesKept };
  } catch {
    return { ok: false };
  }
}
