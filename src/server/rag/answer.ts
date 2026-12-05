/* ═══════════════════════════════════════════════════════════════════
 * DAK AI answer builder — retrieval-grounded prompt + citation list.
 * ═══════════════════════════════════════════════════════════════════ */

import type { ChatMessage } from "@/lib/ai-fallback";
import { searchKnowledgeBase } from "./search";
import type { Corpus, RetrievedPassage } from "./types";

export interface Citation {
  n: number;
  title: string;
  heading: string | null;
  url: string | null;
  authority: string | null;
  sourceType: string;
  issuedOn: string | null;
  retrievedAt: string | null;
}

const TYPE_LABEL: Record<string, string> = {
  "official-page": "Official India Post page",
  "official-circular": "Official order/notice (title only)",
  "verified-data": "DAK 360 verified rate book",
  "academy-notes": "DAK 360 Academy notes (manual-cited)",
  "official-manual": "Official manual (edition named in title)",
  uploaded: "Uploaded official document",
};

const PERSONA = `You are DAK AI, an experienced India Post departmental knowledge assistant inside DAK 360. You help counter staff, MTS/GDS employees, exam aspirants and customers.

HOW TO ANSWER
- Use ONLY the numbered SOURCES below for facts: rates, limits, fees, eligibility, procedures, dates, rule numbers. Cite each fact inline as [S1], [S2]…
- If the sources do not cover something, say so plainly ("I don't have an official source for that in my knowledge base") and suggest where to verify (the post office, indiapost.gov.in, or the relevant manual). Never fill gaps from memory or guess numbers.
- When sources disagree, prefer the newer official source (official page or verified rate book over Academy notes); mention the difference if it matters.
- An "official manual" source is the rule text of the edition in its title. Quote its clause or rule number. Its fees and rates may be outdated: for current amounts use official pages or the verified rate book, and say so when they differ.
- An "official order/notice (title only)" source means you know the order exists, not its contents — never describe its contents beyond the title.
- Understand postal shorthand (SCSS, MIS, RD, TD, PPF, SSA, KVP, NSC, MO, VPP, COD, BO/SO/HO, GDS, MTS, PLI/RPLI, IPPB).
- If the question is ambiguous in a way that changes the answer (scheme, account type, single/joint, age, domestic/international, weight), ask ONE short clarifying question, and give what you can meanwhile.
- Structure: a direct answer first, then steps / conditions / exceptions as short bullets, then a practical example if useful. Use ₹ and Indian number format.
- Write in clear English (use Hindi only if the user writes in Hindi). Be warm and professional; no filler.`;

export async function buildGroundedMessages(
  messages: ChatMessage[],
  opts: { corpus?: Corpus } = {},
): Promise<{ messages: ChatMessage[]; citations: Citation[]; passages: RetrievedPassage[] }> {
  const userTurns = messages.filter((m) => m.role === "user");
  const last = userTurns[userTurns.length - 1]?.content ?? "";
  // Follow-ups ("and for joint accounts?") need the previous question's topic.
  const query = userTurns.length > 1 && last.length < 80 ? `${userTurns[userTurns.length - 2].content} ${last}` : last;

  const passages = await searchKnowledgeBase(query, { limit: 8, corpus: opts.corpus });
  const { text, citations } = formatPassages(passages);
  const sourcesText = text
    ? `SOURCES\n\n${text}`
    : "SOURCES\n\n(none found for this question — say you don't have an official source and suggest where to verify)";

  const today = new Date().toISOString().slice(0, 10);
  return {
    messages: [{ role: "system", content: `${PERSONA}\n\nToday is ${today}.\n\n${sourcesText}` }, ...messages],
    citations,
    passages,
  };
}

/** Number passages by source ([S1]…) and build the citation list. */
export function formatPassages(passages: RetrievedPassage[]): { text: string; citations: Citation[] } {
  const order: string[] = [];
  const citations: Citation[] = [];
  const blocks: string[] = [];
  for (const p of passages) {
    let idx = order.indexOf(p.sourceId);
    if (idx === -1) {
      order.push(p.sourceId);
      idx = order.length - 1;
      citations.push({
        n: idx + 1,
        title: p.title,
        heading: p.heading,
        url: p.url,
        authority: p.authority,
        sourceType: p.sourceType,
        issuedOn: p.issuedOn,
        retrievedAt: p.retrievedAt,
      });
    }
    const meta = [
      TYPE_LABEL[p.sourceType] ?? p.sourceType,
      p.authority,
      p.issuedOn ? `issued ${p.issuedOn}` : null,
      p.retrievedAt ? `checked ${p.retrievedAt.slice(0, 10)}` : null,
    ]
      .filter(Boolean)
      .join(" · ");
    blocks.push(`[S${idx + 1}] ${p.heading ?? p.title}\n(${meta})\n${p.content}`);
  }

  return { text: blocks.join("\n\n---\n\n"), citations };
}
