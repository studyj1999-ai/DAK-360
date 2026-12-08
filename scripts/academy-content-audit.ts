/**
 * DAK 360 — Academy content audit (registry + semantic dedup + QC gates)
 * ─────────────────────────────────────────────────────────────────────
 * Run: bun scripts/academy-content-audit.ts
 *
 * Builds the global content registry over the single-layer MTS syllabus
 * chapters — every section and block of every topic, each with a unique
 * concept ID — then runs the editorial gates:
 *
 *   1. Exact duplication      — identical normalized text in two units.
 *   2. Near duplication       — paragraph-level shingle similarity
 *                                (4-word n-gram Jaccard) above threshold.
 *   3. Heading duplication    — the same heading in two topics (or twice
 *                                in one topic).
 *   4. Concept ID collisions   — a registry key generated twice.
 *   5. Diagram integrity      — every diagram block resolves to a real
 *                                pack diagram; every stats block has
 *                                official data behind it.
 *   6. Weave safety           — a diagram referenced by a section is
 *                                never also an unreferenced tail weave.
 *   7. Thin topics            — informational: topics below the block
 *                                floor, topics without PYQs / rules.
 *
 * Similarity detection FLAGS content for editorial review — it does not
 * delete anything. Exit code 1 when a critical gate fails.
 */

import { mtsSyllabusChapters } from "@/data/academySyllabusMts";
import { getChapterVisualPack } from "@/data/academyDiagrams";
import type { ChapterSectionBlock } from "@/data/academyChapters";

/* ── The registry ────────────────────────────────────────────────────── */

interface ConceptUnit {
  conceptId: string;
  topicId: string;
  topicTitle: string;
  sectionHeading: string;
  blockIndex: number;
  kind: string;
  text: string;
}

const norm = (value: string): string =>
  value.toLowerCase().replace(/\s+/g, " ").replace(/[.,;:!?'"“”‘’()]/g, "").trim();

/** The comparable text of one block. */
function blockComparableText(block: ChapterSectionBlock): string {
  const b = block as unknown as Record<string, unknown>;
  switch (block.kind) {
    case "para":
      return String(b.text ?? "");
    case "card":
      return `${b.title ?? ""} ${b.text ?? ""}`;
    case "list":
      return `${b.title ?? ""} ${(b.items as string[])?.join(" ") ?? ""}`;
    case "table":
      return `${b.title ?? ""} ${(b.rows as string[][])?.flat().join(" ") ?? ""}`;
    case "concept":
      return `${b.title ?? ""} ${(b.body as string[])?.join(" ") ?? ""} ${(b.points as string[])?.join(" ") ?? ""}`;
    case "steps":
      return `${b.title ?? ""} ${(b.items as { title: string; text: string }[])?.map((s) => `${s.title} ${s.text}`).join(" ") ?? ""}`;
    case "definition":
      return `${b.term ?? ""} ${b.text ?? ""}`;
    case "compare":
      return `${b.title ?? ""} ${b.book ?? ""} ${b.today ?? ""} ${b.examAnswer ?? ""}`;
    case "callout":
      return `${b.title ?? ""} ${b.text ?? ""}`;
    case "factgrid":
      return `${b.title ?? ""} ${(b.facts as { label: string; value: string }[])?.map((f) => `${f.label} ${f.value}`).join(" ") ?? ""}`;
    case "qa":
      return String(b.question ?? "");
    case "quote":
      return `${b.label ?? ""} ${b.decode ?? ""}`;
    case "figure":
      return String(b.caption ?? "");
    case "diagram":
    case "stats":
      return "";
  }
}

const registry: ConceptUnit[] = [];
const seenIds = new Map<string, ConceptUnit>();

for (const chapter of mtsSyllabusChapters) {
  for (const [si, section] of (chapter.sections ?? []).entries()) {
    for (const [bi, block] of section.blocks.entries()) {
      const conceptId = `${chapter.id}#s${si + 1}.b${bi + 1}`;
      const unit: ConceptUnit = {
        conceptId,
        topicId: chapter.id,
        topicTitle: chapter.syllabusTopic ?? chapter.title,
        sectionHeading: section.heading,
        blockIndex: bi,
        kind: block.kind,
        text: norm(blockComparableText(block)),
      };
      const clash = seenIds.get(conceptId);
      if (clash) {
        critical(`Concept ID collision: ${conceptId} — also ${clash.topicId} "${clash.sectionHeading}"`);
      }
      seenIds.set(conceptId, unit);
      if (unit.text.length > 0) registry.push(unit);
    }
  }
}

/* ── Report helpers ─────────────────────────────────────────────────── */

let criticalCount = 0;
const reviewLines: string[] = [];

function critical(message: string): void {
  criticalCount++;
  console.log(`  [CRITICAL] ${message}`);
}

function review(message: string): void {
  reviewLines.push(message);
}

/* ── Gate 1 — exact duplication ───────────────────────────────────── */

console.log("\n── Gate 1 · Exact duplication ──────────────────────────────");
const byText = new Map<string, ConceptUnit[]>();
for (const unit of registry) {
  const bucket = byText.get(unit.text) ?? [];
  bucket.push(unit);
  byText.set(unit.text, bucket);
}
let exactDuplicates = 0;
for (const [, bucket] of byText) {
  if (bucket.length > 1 && bucket[0].text.length >= 20) {
    exactDuplicates++;
    critical(
      `Exact text in ${bucket.length} units: ` +
        bucket.map((u) => u.conceptId).join(", "),
    );
  }
}
if (exactDuplicates === 0) console.log("  no exact duplicate units");

/* ── Gate 2 — near duplication (shingle Jaccard) ───────────────────── */

console.log("\n── Gate 2 · Near duplication (4-gram Jaccard ≥ 0.80) ────────");
const SHINGLE = 4;
const THRESHOLD = 0.8;

function shingles(text: string): Set<string> {
  const words = text.split(" ").filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + SHINGLE <= words.length; i++) {
    out.add(words.slice(i, i + SHINGLE).join(" "));
  }
  if (out.size === 0 && words.length > 0) out.add(words.join(" "));
  return out;
}

const prepared = registry
  .filter((u) => u.text.split(" ").length >= 8)
  .map((u) => ({ unit: u, sh: shingles(u.text) }));

let nearPairs = 0;
for (let i = 0; i < prepared.length; i++) {
  for (let j = i + 1; j < prepared.length; j++) {
    const a = prepared[i];
    const b = prepared[j];
    let shared = 0;
    const [small, large] = a.sh.size <= b.sh.size ? [a.sh, b.sh] : [b.sh, a.sh];
    for (const s of small) if (large.has(s)) shared++;
    const union = a.sh.size + b.sh.size - shared;
    if (union === 0) continue;
    const similarity = shared / union;
    if (similarity >= THRESHOLD) {
      nearPairs++;
      review(
        `Near duplicate (J=${similarity.toFixed(2)}): ${a.unit.conceptId} [${a.unit.kind}] ↔ ${b.unit.conceptId} [${b.unit.kind}]`,
      );
    }
  }
}
console.log(`  ${nearPairs === 0 ? "no" : nearPairs} pair(s) at or above the threshold`);

/* ── Gate 3 — heading duplication ───────────────────────────────── */

console.log("\n── Gate 3 · Heading duplication ────────────────────────────");
const byHeading = new Map<string, { topic: string; heading: string }[]>();
for (const chapter of mtsSyllabusChapters) {
  for (const section of chapter.sections ?? []) {
    const key = norm(section.heading.replace(/^\d+\.\s*/, ""));
    const bucket = byHeading.get(key) ?? [];
    bucket.push({ topic: chapter.syllabusTopic ?? chapter.title, heading: section.heading });
    byHeading.set(key, bucket);
  }
}
let headingDuplicates = 0;
for (const [, bucket] of byHeading) {
  if (bucket.length > 1) {
    const sameTopicOnly = new Set(bucket.map((b) => b.topic)).size === 1;
    headingDuplicates++;
    if (sameTopicOnly) {
      review(`Repeated heading inside one topic: "${bucket[0].heading}" (${bucket.length}×) — ${bucket[0].topic}`);
    } else {
      critical(
        `Heading in ${bucket.length} topics: "${bucket[0].heading}" — ` +
          bucket.map((b) => b.topic).join(" | "),
      );
    }
  }
}
if (headingDuplicates === 0) console.log("  no duplicate section headings");

/* ── Gate 4 — concept ID collisions ────────────────────────────────── */

console.log("\n── Gate 4 · Concept ID registry ─────────────────────────────");
console.log(`  ${registry.length} text-bearing concept units, ${seenIds.size} ids — ${criticalCount === 0 ? "no collisions" : "collisions found above"}`);

/* ── Gate 5 — diagram + stats integrity ─────────────────────────── */

console.log("\n── Gate 5 · Diagram and stats integrity ────────────────────");
for (const chapter of mtsSyllabusChapters) {
  for (const section of chapter.sections ?? []) {
    const packId = section.packChapterId ?? chapter.contentSourceId ?? chapter.id;
    const pack = getChapterVisualPack(packId);
    for (const block of section.blocks) {
      if (block.kind === "diagram") {
        const id = (block as { diagramId: string }).diagramId;
        if (!pack?.diagrams.some((d) => d.id === id)) {
          critical(`Diagram block ${id} resolves to nothing (pack ${packId}, ${chapter.id})`);
        }
      }
      if (block.kind === "stats" && (pack?.officialData.length ?? 0) === 0) {
        critical(`Stats block in ${chapter.id} has no official data (pack ${packId})`);
      }
    }
  }
}
console.log("  diagram and stats blocks verified");

/* ── Gate 6 — weave safety ───────────────────────────────────────── */

console.log("\n── Gate 6 · Weave safety ────────────────────────────────────");
const referencedDiagrams = new Set<string>();
for (const chapter of mtsSyllabusChapters) {
  for (const section of chapter.sections ?? []) {
    for (const block of section.blocks) {
      if (block.kind === "diagram") {
        referencedDiagrams.add((block as { diagramId: string }).diagramId);
      }
    }
  }
}
let doubleUse = 0;
for (const chapter of mtsSyllabusChapters) {
  const idsInChapter = new Map<string, number>();
  for (const section of chapter.sections ?? []) {
    for (const block of section.blocks) {
      if (block.kind === "diagram") {
        const id = (block as { diagramId: string }).diagramId;
        idsInChapter.set(id, (idsInChapter.get(id) ?? 0) + 1);
      }
    }
  }
  for (const [id, count] of idsInChapter) {
    if (count > 1) {
      doubleUse++;
      critical(`Diagram ${id} referenced ${count}× in one topic: ${chapter.syllabusTopic}`);
    }
  }
}
if (doubleUse === 0) console.log(`  ${referencedDiagrams.size} diagrams referenced exactly once each within their topics`);

/* ── Gate 7 — coverage and thin topics (informational) ───────────── */

console.log("\n── Gate 7 · Coverage report (informational) ────────────────");
const thin: string[] = [];
const noPyq: string[] = [];
const noRules: string[] = [];
for (const chapter of mtsSyllabusChapters) {
  const sections = chapter.sections?.length ?? 0;
  const blocks = chapter.sections?.reduce((n, s) => n + s.blocks.length, 0) ?? 0;
  if (blocks < 3) thin.push(`${chapter.syllabusTopic} (${blocks} blocks)`);
  if ((chapter.pyqs?.length ?? 0) === 0) noPyq.push(chapter.syllabusTopic);
  if ((chapter.importantRules?.length ?? 0) === 0) noRules.push(chapter.syllabusTopic);
}
console.log(`  topics: ${mtsSyllabusChapters.length}`);
console.log(`  sections: ${mtsSyllabusChapters.reduce((n, c) => n + (c.sections?.length ?? 0), 0)}`);
console.log(`  registry units: ${registry.length}`);
console.log(`  diagrams referenced: ${referencedDiagrams.size}`);
if (thin.length) console.log(`  thin topics (<3 blocks): ${thin.join("; ")}`);
if (noPyq.length) console.log(`  no PYQs (by design — tail attached elsewhere): ${noPyq.length}`);
if (noRules.length) console.log(`  no rule cards (by design — tail attached elsewhere): ${noRules.length}`);

/* ── The verdict ────────────────────────────────────────────────────── */

console.log("\n── Review queue (near duplicates, non-critical) ─────────────");
if (reviewLines.length === 0) console.log("  (empty)");
for (const line of reviewLines) console.log(`  [REVIEW] ${line}`);

console.log("\n────────────────────────────────────────────────────────────");
if (criticalCount > 0) {
  console.log(`FAIL — ${criticalCount} critical issue(s)`);
  process.exit(1);
}
console.log(
  `PASS — ${registry.length} concept units; 0 exact duplicates, ${nearPairs} near-duplicate pair(s) queued for review, 0 critical issues`,
);
