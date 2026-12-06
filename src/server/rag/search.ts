/* ═══════════════════════════════════════════════════════════════════
 * Hybrid retrieval for DAK AI.
 *
 *   1. Postgres full-text (always on) — weighted heading + content.
 *   2. pgvector similarity (when embeddings are configured).
 *   3. Reciprocal-rank fusion, then source-type priority:
 *        official page / verified data  >  circular titles  >  Academy notes
 *      for operational questions (reversed for the Academy corpus).
 *   4. Only status='current' versions — superseded text never answers.
 *
 * If the database is unreachable, an in-memory search over the built-in
 * corpus keeps DAK AI grounded instead of failing.
 * ═══════════════════════════════════════════════════════════════════ */

import { db, isDatabaseConfigured } from "@/lib/db";
import { embedQuery, toVectorLiteral } from "./embed";
import { academyDocs, verifiedDataDocs } from "./corpus";
import { chunkSections } from "./chunk";
import type { Corpus, RetrievedPassage, SourceType } from "./types";

/** Postal shorthand → words the documents actually use. */
const SYNONYMS: Record<string, string[]> = {
  scss: ["senior", "citizen", "savings"],
  mis: ["monthly", "income"],
  rd: ["recurring", "deposit"],
  td: ["time", "deposit"],
  fd: ["time", "deposit"],
  sb: ["savings", "account"],
  ppf: ["public", "provident", "fund"],
  ssa: ["sukanya", "samriddhi"],
  ssy: ["sukanya", "samriddhi"],
  kvp: ["kisan", "vikas", "patra"],
  nsc: ["national", "savings", "certificate"],
  mssc: ["mahila", "samman"],
  mo: ["money", "order"],
  emo: ["money", "order"],
  vpp: ["value", "payable"],
  cod: ["cash", "delivery"],
  ippb: ["payments", "bank"],
  pli: ["postal", "life", "insurance"],
  rpli: ["rural", "postal", "life", "insurance"],
  bo: ["branch", "office"],
  so: ["sub", "office"],
  ho: ["head", "office"],
  gds: ["gramin", "dak", "sevak"],
  mts: ["multi", "tasking"],
  rl: ["registered"],
  rpad: ["registered", "acknowledgement"],
  ems: ["international", "speed"],
  pin: ["pincode"],
  claim: ["claim", "deceased", "nominee", "death"],
  died: ["death", "deceased", "claim"],
  death: ["deceased", "claim", "nominee"],
  interest: ["interest", "rate"],
  postage: ["tariff", "postage"],
  charges: ["tariff", "fee"],
  charge: ["tariff", "fee"],
  cost: ["tariff", "fee"],
  price: ["tariff"],
  fees: ["fee", "tariff"],
};

const STOP = new Set(
  "a an the is are was were be to of in on for and or with what which how when where who why can do does did i my me we you your it this that from by at as about tell please give much many any there their have has".split(
    " ",
  ),
);

function terms(q: string): string[] {
  const base = q
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
  const out = new Set<string>();
  for (const w of base) {
    out.add(w);
    for (const s of SYNONYMS[w] ?? []) out.add(s);
  }
  return [...out].slice(0, 24);
}

const PRIORITY_OPS: Record<SourceType, number> = {
  "official-page": 1.25,
  "verified-data": 1.25,
  uploaded: 1.15,
  "official-manual": 1.1,
  "official-circular": 0.9,
  "academy-notes": 0.85,
};
const PRIORITY_ACADEMY: Record<SourceType, number> = {
  "academy-notes": 1.3,
  "official-page": 1.0,
  "verified-data": 1.0,
  uploaded: 1.0,
  "official-manual": 1.2,
  "official-circular": 0.8,
};

type Row = Omit<RetrievedPassage, "score" | "issuedOn" | "retrievedAt"> & {
  issued_on: Date | null;
  retrieved_at: Date | null;
  rank: number;
};

const SELECT = `
  SELECT c.id AS "chunkId", c.source_id AS "sourceId", s.slug, s.title, c.heading, c.content,
         s.category, s.source_type AS "sourceType", s.url, s.authority,
         s.issued_on, s.retrieved_at, s.status`;

export interface SearchOptions {
  limit?: number;
  corpus?: Corpus;
  categories?: string[];
}

export async function searchKnowledgeBase(query: string, opts: SearchOptions = {}): Promise<RetrievedPassage[]> {
  const limit = opts.limit ?? 8;
  const t = terms(query);
  if (!t.length) return [];

  if (!isDatabaseConfigured()) return memorySearch(t, opts);

  try {
    const tsq = t.map((w) => w.replace(/'/g, "")).join(" | ");
    const params: unknown[] = [tsq];
    let filter = `s.status = 'current'`;
    if (opts.categories?.length) {
      params.push(opts.categories);
      filter += ` AND s.category = ANY($${params.length})`;
    }

    // Coverage first: a passage matching more of the question's distinct
    // terms beats one repeating a single common word ("account") many
    // times. ts_rank_cd (length-normalised) breaks ties.
    const termBase = params.length;
    const coverage = t
      .map((w, i) => `(c.tsv @@ plainto_tsquery('english', $${termBase + i + 1}))::int`)
      .join(" + ");
    params.push(...t);
    const textRows = await db.$queryRawUnsafe<Row[]>(
      `${SELECT}, (${coverage}) + ts_rank_cd(c.tsv, q, 1) AS rank
         FROM knowledge_chunks c
         JOIN knowledge_sources s ON s.id = c.source_id,
              to_tsquery('english', $1) q
        WHERE ${filter} AND c.tsv @@ q
        ORDER BY rank DESC
        LIMIT 40`,
      ...params,
    );

    let vectorRows: Row[] = [];
    const qv = await embedQuery(query).catch(() => null);
    if (qv) {
      const vp: unknown[] = [toVectorLiteral(qv)];
      let vfilter = `s.status = 'current' AND c.embedding IS NOT NULL`;
      if (opts.categories?.length) {
        vp.push(opts.categories);
        vfilter += ` AND s.category = ANY($${vp.length})`;
      }
      vectorRows = await db
        .$queryRawUnsafe<Row[]>(
          `${SELECT}, 1 - (c.embedding <=> $1::vector) AS rank
             FROM knowledge_chunks c JOIN knowledge_sources s ON s.id = c.source_id
            WHERE ${vfilter}
            ORDER BY c.embedding <=> $1::vector
            LIMIT 40`,
          ...vp,
        )
        .catch(() => []);
    }

    if (!textRows.length && !vectorRows.length) return memorySearch(t, opts);
    return fuse([textRows, vectorRows], opts, limit);
  } catch {
    return memorySearch(t, opts);
  }
}

function fuse(lists: Row[][], opts: SearchOptions, limit: number): RetrievedPassage[] {
  const prio = opts.corpus === "academy" ? PRIORITY_ACADEMY : PRIORITY_OPS;
  const byId = new Map<string, { row: Row; score: number }>();
  for (const list of lists) {
    list.forEach((row, i) => {
      const add = 1 / (60 + i);
      const cur = byId.get(row.chunkId);
      if (cur) cur.score += add;
      else byId.set(row.chunkId, { row, score: add });
    });
  }
  const scored = [...byId.values()]
    .map(({ row, score }) => ({ row, score: score * (prio[row.sourceType] ?? 1) }))
    .sort((a, b) => b.score - a.score);

  // At most 3 passages per source so one long page cannot crowd others out.
  const perSource = new Map<string, number>();
  const out: RetrievedPassage[] = [];
  for (const { row, score } of scored) {
    const n = perSource.get(row.sourceId) ?? 0;
    if (n >= 3) continue;
    perSource.set(row.sourceId, n + 1);
    out.push({
      chunkId: row.chunkId,
      sourceId: row.sourceId,
      slug: row.slug,
      title: row.title,
      heading: row.heading,
      content: row.content,
      category: row.category,
      sourceType: row.sourceType,
      url: row.url,
      authority: row.authority,
      issuedOn: row.issued_on ? new Date(row.issued_on).toISOString().slice(0, 10) : null,
      retrievedAt: row.retrieved_at ? new Date(row.retrieved_at).toISOString() : null,
      status: row.status,
      score: Number(score.toFixed(5)),
    });
    if (out.length >= limit) break;
  }
  return out;
}

/* ── In-memory fallback over the built-in corpus ───────────────────── */
let memoryIndex: { p: Omit<RetrievedPassage, "score">; text: string }[] | null = null;

function buildMemoryIndex() {
  const idx: { p: Omit<RetrievedPassage, "score">; text: string }[] = [];
  for (const d of [...verifiedDataDocs(), ...academyDocs()]) {
    chunkSections(d.title, d.sections).forEach((c, i) => {
      idx.push({
        p: {
          chunkId: `${d.slug}#${i}`,
          sourceId: d.slug,
          slug: d.slug,
          title: d.title,
          heading: c.heading,
          content: c.content,
          category: d.category,
          sourceType: d.sourceType,
          url: d.url ?? null,
          authority: d.authority ?? null,
          issuedOn: null,
          retrievedAt: null,
          status: "current",
        },
        text: `${c.heading ?? ""} ${c.content}`.toLowerCase(),
      });
    });
  }
  return idx;
}

function memorySearch(t: string[], opts: SearchOptions): RetrievedPassage[] {
  memoryIndex ??= buildMemoryIndex();
  const prio = opts.corpus === "academy" ? PRIORITY_ACADEMY : PRIORITY_OPS;
  const scored = memoryIndex
    .filter((e) => !opts.categories?.length || opts.categories.includes(e.p.category))
    .map((e) => {
      let s = 0;
      for (const w of t) if (e.text.includes(w)) s += 1 + (e.p.heading?.toLowerCase().includes(w) ? 0.5 : 0);
      return { e, s: (s / Math.sqrt(t.length)) * (prio[e.p.sourceType] ?? 1) };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  const perSource = new Map<string, number>();
  const out: RetrievedPassage[] = [];
  for (const { e, s } of scored) {
    const n = perSource.get(e.p.sourceId) ?? 0;
    if (n >= 3) continue;
    perSource.set(e.p.sourceId, n + 1);
    out.push({ ...e.p, score: Number(s.toFixed(4)) });
    if (out.length >= (opts.limit ?? 8)) break;
  }
  return out;
}
