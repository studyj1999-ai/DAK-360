/* ═══════════════════════════════════════════════════════════════════
 * Versioned ingestion.
 *
 * For each doc: hash its content. Same hash as the current version →
 * only touch retrieved_at (it was re-checked). New hash → insert a new
 * version, mark the previous one 'superseded'. History is kept; search
 * only ever returns 'current' rows unless asked for history.
 * ═══════════════════════════════════════════════════════════════════ */

import { createHash, randomUUID } from "crypto";
import { db } from "@/lib/db";
import { chunkSections } from "./chunk";
import { embedBatch, embeddingsEnabled, toVectorLiteral } from "./embed";
import type { KnowledgeDoc } from "./types";

export type IngestOutcome = "created" | "updated" | "unchanged" | "failed";

function hashDoc(doc: KnowledgeDoc): string {
  return createHash("sha256")
    .update(JSON.stringify([doc.title, doc.url ?? "", doc.issuedOn ?? "", doc.sections]))
    .digest("hex");
}

export async function ingestDoc(doc: KnowledgeDoc, opts: { embed?: boolean } = {}): Promise<IngestOutcome> {
  const hash = hashDoc(doc);
  const current = await db.knowledgeSource.findFirst({
    where: { slug: doc.slug, status: "current" },
    orderBy: { version: "desc" },
    select: { id: true, version: true, contentHash: true },
  });

  if (current && current.contentHash === hash) {
    await db.knowledgeSource.update({ where: { id: current.id }, data: { retrievedAt: new Date() } });
    return "unchanged";
  }

  const chunks = chunkSections(doc.title, doc.sections);
  if (chunks.length === 0) return "failed";

  const latest = await db.knowledgeSource.findFirst({
    where: { slug: doc.slug },
    orderBy: { version: "desc" },
    select: { version: true },
  });
  const sourceId = randomUUID();
  const chunkRows = chunks.map((c, i) => ({ id: randomUUID(), sourceId, ordinal: i, heading: c.heading, content: c.content }));

  await db.$transaction([
    ...(current
      ? [db.knowledgeSource.update({ where: { id: current.id }, data: { status: "superseded" } })]
      : []),
    db.knowledgeSource.create({
      data: {
        id: sourceId,
        slug: doc.slug,
        title: doc.title,
        category: doc.category,
        sourceType: doc.sourceType,
        corpus: doc.corpus,
        url: doc.url ?? null,
        authority: doc.authority ?? null,
        issuedOn: doc.issuedOn ? new Date(doc.issuedOn) : null,
        effectiveFrom: doc.effectiveFrom ? new Date(doc.effectiveFrom) : null,
        status: "current",
        version: (latest?.version ?? 0) + 1,
        contentHash: hash,
      },
    }),
    db.knowledgeChunk.createMany({ data: chunkRows }),
  ]);

  // Optional meaning-based layer. Failure here never loses the text index.
  // Large uploads skip this and let backfillEmbeddings fill vectors in batches.
  if (opts.embed !== false && embeddingsEnabled()) {
    const vectors = await embedBatch(
      chunkRows.map((c) => `${c.heading ?? ""}\n${c.content}`),
      "RETRIEVAL_DOCUMENT",
    ).catch(() => null);
    if (vectors) {
      for (let i = 0; i < chunkRows.length; i++) {
        await db.$executeRawUnsafe(
          `UPDATE knowledge_chunks SET embedding = $1::vector WHERE id = $2`,
          toVectorLiteral(vectors[i]),
          chunkRows[i].id,
        );
      }
    }
  }

  return current ? "updated" : "created";
}

/** Fill embeddings for chunks that have none (e.g. key added later). */
export async function backfillEmbeddings(limit = 300): Promise<number> {
  if (!embeddingsEnabled()) return 0;
  const rows = await db.$queryRawUnsafe<{ id: string; heading: string | null; content: string }[]>(
    `SELECT c.id, c.heading, c.content FROM knowledge_chunks c
       JOIN knowledge_sources s ON s.id = c.source_id
      WHERE c.embedding IS NULL AND s.status = 'current'
      LIMIT $1`,
    limit,
  );
  if (!rows.length) return 0;
  const vectors = await embedBatch(rows.map((r) => `${r.heading ?? ""}\n${r.content}`), "RETRIEVAL_DOCUMENT");
  if (!vectors) return 0;
  for (let i = 0; i < rows.length; i++) {
    await db.$executeRawUnsafe(
      `UPDATE knowledge_chunks SET embedding = $1::vector WHERE id = $2`,
      toVectorLiteral(vectors[i]),
      rows[i].id,
    );
  }
  return rows.length;
}
