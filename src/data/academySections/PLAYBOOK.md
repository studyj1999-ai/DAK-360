# DAK 360 Academy — Chapter Authoring Playbook (v2, premium chapters)

This is the binding authoring guide for rewriting every Academy chapter into a
premium, properly-ordered, woven presentation. Read it fully before writing.

## The mission

The owner's instruction, verbatim in spirit:

> Multiple unlinked separate headings and content in proper order wherever
> necessary content fit u have add and reframe the meaning and chapter properly
> in a order. Add those details where actually they fit and useful and avoid
> repeating. If textbook content is outdated replace the content u extracted
> from other sources. Proper cards for sub headings inside chapters and explain
> them. Every chapter must be reexamined and properly written. Think as a
> postal department expert and examination authority. Premium beautiful way.

## The seven laws

1. **ORDER — follow the source's own logic.** Sections follow the syllabus
   topic's natural order (usually the manual's own clause order). Blocks inside
   a section flow: narrative first, then each sub-topic as a proper card, then
   the examiner's view. Never dump "website content" as its own section —
   website material goes INTO the exact concept card it belongs to.

2. **REPLACE OUTDATED — today's fact is the primary story.** When the book
   (e.g. the 1985 Guide) and today's official website differ, today's official
   position is the main narrative. The book's version survives ONLY as a
   `compare` block (book vs today, with an `examAnswer` line stating which one
   the exam expects) or as a clearly-labelled printed-table quote. Never
   present the outdated figure as current, never hide the exam's answer.

3. **WEAVE, NEVER APPEND.** The chapter's study pack (official extracts,
   tables) and enrichment (Manual Vault entries, fact tables, case studies,
   exam traps, rapid-fire oneliners) must be MIGRATED into the sections as the
   right blocks at the right positions: Manual Vault entries become `quote`
   blocks; fact tables become `table` blocks; case studies become `callout`
   (tone "insight") blocks; exam traps become `callout` (tone "exam") blocks
   or points inside the relevant concept card; rapid-fire oneliners become
   `definition` blocks or points. After the rewrite, NOTHING of value may
   remain homeless — the structured chapter's reader does not render the
   legacy study-pack pages.

4. **NO REPETITION.** Each fact appears once, in its best home. Where the
   chapter prose, study pack and enrichment overlap, choose the single best
   presentation and drop the rest. The verbatim rule (`quote`) may coexist
   with its explanation cards — the quote carries the book's words, the cards
   carry the teaching — but the cards must not restate the quote verbatim.

5. **CARDS FOR SUB-HEADINGS.** Every sub-topic is a `concept` card:
   a crisp title, a one-line `lead`, 1-3 `body` paragraphs (2-4 sentences
   each), 2-5 `points` where lists aid memory, a `source`, and an `origin`
   chip (book / website / manual / current / exam). Processes become `steps`
   blocks. Terms become `definition` blocks. Quick figures become `factgrid`.

6. **FACTS POLICY — verifiable or nothing.** Only use facts present in the
   existing data files (the chapter entry in academyChapters.ts, its study
   pack, its enrichment) or standard, well-established postal knowledge.
   NEVER invent numbers, dates, rates, designations or clause numbers. When
   the source does not give a figure, write without the figure.

7. **VOICE — a dignified textbook, plain English.** Written for a
   zero-knowledge candidate: short sentences, concrete scenes, the examiner's
   lens always visible. No emoji. English only. Never playful, never dry.

## Structure of a chapter file

```ts
import type { ChapterBrief, ChapterSection } from "../academyChapters";

export const brief: ChapterBrief = { lead, why, example };
// lead: 2-3 sentences — what this chapter is, in the syllabus's own terms.
// why: 1-2 sentences — why the syllabus carries it.
// example: one concrete at-the-counter scene that anchors the topic.

export const sections: ChapterSection[] = [
  { heading: "<from syllabus / manual / website — never invented>",
    source: "<provenance>", blocks: [ ... ] },
  ...
];
```

- 2-5 sections per chapter (match the topic's own structure, do not pad).
- 4-12 blocks per section, mixing kinds so the page breathes.
- Section `source` format: "Syllabus topic · PO Guide Part I, Section I" or
  "India Post website — <page title>".
- `heading` MUST come from the syllabus topic list, the manual's own section
  title, or the official website's page title — never invented.
- A diagram block `{ kind: "diagram", diagramId }` may be used ONLY with ids
  that exist in the chapter's visual pack (check the academyDiagrams*.ts
  files for the chapter's pack).
- `{ kind: "stats" }` renders the visual pack's official-data strip — use it
  once, where the official figures belong.
- POSB scheme chapters: today's rates from the enrichment/study pack are the
  primary story; the book's historical rate (where different) becomes a
  `compare` block with the exam answer spelled out.

## Block kinds (exact TypeScript shapes)

```ts
{ kind: "para"; text: string }
{ kind: "card"; title: string; text: string; source?: string }          // legacy — avoid in new writing
{ kind: "list"; title?: string; items: string[]; ordered?: boolean }
{ kind: "table"; title: string; columns: string[]; rows: string[][]; source?: string; note?: string }
{ kind: "diagram"; diagramId: string }
{ kind: "stats" }
{ kind: "concept"; title: string; lead?: string; body: string[]; points?: string[];
  source?: string; origin?: "book" | "website" | "manual" | "current" | "exam" }
{ kind: "steps"; title?: string; items: { title: string; text: string }[]; source?: string }
{ kind: "definition"; term: string; text: string; source?: string }
{ kind: "compare"; title: string; book: string; today: string; examAnswer?: string; source?: string }
{ kind: "callout"; tone: "exam" | "caution" | "insight"; title: string; text: string }
{ kind: "factgrid"; title?: string; facts: { label: string; value: string }[]; source?: string }
{ kind: "quote"; label: string; text: string; decode: string; source: string }
```

## The gold standard

`ch-01-organization-types-of-offices.ts` is the reference chapter — read it
before writing. Note how it opens each section with one short para, prints the
rule as a `quote`, then explains each sub-topic as a `concept` card, weaves
website and manual material into the flow, uses `compare` for the 16-vs-23
circles replacement, and closes with the examiner's callouts.

## What stays behind

Do NOT edit academyChapters.ts — your chapter's legacy entry (its prose
fields, importantRules, pyqs, examFocus, memoryTricks) stays exactly as it
is: it feeds the AI study assistant and the Points-to-remember / PYQ / Memory
pages, which render after your sections. Your sections replace only the
lesson body. The registry (index.ts) attaches your file automatically.
