import { randomUUID } from "crypto";
import { db } from "@/lib/db";
import { getCachedOfficialOrders } from "@/app/api/official-orders/route";
import { academyDocs, circularDocs, verifiedDataDocs } from "./corpus";
import { fetchAllOfficialPages } from "./officialPages";
import { manualDocs } from "./manuals";
import { backfillEmbeddings, ingestDoc, type IngestOutcome } from "./ingest";
import type { KnowledgeDoc } from "./types";

export type RefreshScope = "all" | "official" | "builtin" | "circulars";

export interface RefreshSummary {
  runId: string;
  scope: RefreshScope;
  counts: Record<IngestOutcome, number>;
  officialPages: { checked: number; failed: { path: string; error: string }[] };
  circulars: number;
  embeddingsFilled: number;
  durationMs: number;
}

export async function runKnowledgeRefresh(trigger: "cron" | "admin", scope: RefreshScope = "all"): Promise<RefreshSummary> {
  const started = Date.now();
  const runId = randomUUID();
  await db.knowledgeRefreshRun.create({ data: { id: runId, trigger } });

  const counts: Record<IngestOutcome, number> = { created: 0, updated: 0, unchanged: 0, failed: 0 };
  const failedPages: { path: string; error: string }[] = [];
  let checked = 0;
  let circulars = 0;

  const ingestAll = async (docs: KnowledgeDoc[]) => {
    for (const d of docs) {
      try {
        counts[await ingestDoc(d)]++;
      } catch {
        counts.failed++;
      }
    }
  };

  try {
    if (scope === "all" || scope === "builtin") {
      await ingestAll([...verifiedDataDocs(), ...academyDocs()]);
      // Manuals are large: insert text now, let backfillEmbeddings fill vectors over runs.
      for (const d of manualDocs()) {
        try {
          counts[await ingestDoc(d, { embed: false })]++;
        } catch {
          counts.failed++;
        }
      }
    }
    if (scope === "all" || scope === "official") {
      const pages = await fetchAllOfficialPages();
      checked = pages.length;
      for (const p of pages) if (!p.ok) failedPages.push({ path: p.path, error: p.error ?? "failed" });
      // Failed pages are simply skipped: their last good version stays
      // current with its original retrieved_at — never falsely "fresh".
      await ingestAll(pages.filter((p) => p.ok && p.doc).map((p) => p.doc!));
    }
    if (scope === "all" || scope === "circulars") {
      const orders = await getCachedOfficialOrders().catch(() => []);
      circulars = orders.length;
      await ingestAll(circularDocs(orders));
    }
    const embeddingsFilled = await backfillEmbeddings().catch(() => 0);

    const summary: RefreshSummary = {
      runId,
      scope,
      counts,
      officialPages: { checked, failed: failedPages },
      circulars,
      embeddingsFilled,
      durationMs: Date.now() - started,
    };
    await db.knowledgeRefreshRun.update({
      where: { id: runId },
      data: { finishedAt: new Date(), ok: counts.failed === 0, summary: summary as object },
    });
    return summary;
  } catch (e) {
    await db.knowledgeRefreshRun
      .update({
        where: { id: runId },
        data: { finishedAt: new Date(), ok: false, summary: { error: e instanceof Error ? e.message : "refresh failed" } },
      })
      .catch(() => {});
    throw e;
  }
}

export async function knowledgeStatus() {
  const [bySource, chunks, embedded, lastRun] = await Promise.all([
    db.knowledgeSource.groupBy({ by: ["sourceType", "status"], _count: { _all: true } }),
    db.knowledgeChunk.count(),
    db
      .$queryRawUnsafe<{ n: bigint }[]>(`SELECT count(*) AS n FROM knowledge_chunks WHERE embedding IS NOT NULL`)
      .catch(() => [{ n: BigInt(0) }]),
    db.knowledgeRefreshRun.findFirst({ orderBy: { startedAt: "desc" } }),
  ]);
  return {
    sources: bySource.map((r) => ({ type: r.sourceType, status: r.status, count: r._count._all })),
    chunks,
    embeddedChunks: Number(embedded[0]?.n ?? 0),
    lastRun,
  };
}
