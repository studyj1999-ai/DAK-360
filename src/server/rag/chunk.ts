import type { KnowledgeSection } from "./types";

/** Target passage size: big enough to keep a rule with its exceptions,
 *  small enough that several fit in one prompt. */
const MAX_CHARS = 1400;

export interface Chunk {
  heading: string | null;
  content: string;
}

/** Split sections into passages on paragraph/sentence boundaries,
 *  keeping each passage's heading so it stays meaningful alone. */
export function chunkSections(title: string, sections: KnowledgeSection[]): Chunk[] {
  const out: Chunk[] = [];
  for (const s of sections) {
    const text = s.text.replace(/[ \t]+/g, " ").trim();
    if (!text) continue;
    // Long "headings" (a section's opening paragraph) would swamp ranking
    // and the prompt; keep them short.
    const sub = s.heading ? (s.heading.length > 100 ? `${s.heading.slice(0, 97).trimEnd()}…` : s.heading) : null;
    const heading = sub && sub !== title ? `${title} — ${sub}` : title;
    if (text.length <= MAX_CHARS) {
      out.push({ heading, content: text });
      continue;
    }
    // Split on lines first (keeps table rows and list items whole), then
    // on sentences for any line that is itself too long.
    const pieces = text
      .split(/\n+/)
      .flatMap((line) => (line.length > MAX_CHARS ? line.split(/(?<=[.;])\s+(?=[A-Z0-9("•\-])/) : [line]));
    let buf = "";
    for (const p of pieces) {
      if (buf && buf.length + p.length + 1 > MAX_CHARS) {
        out.push({ heading, content: buf.trim() });
        buf = "";
      }
      if (p.length > MAX_CHARS) {
        for (let i = 0; i < p.length; i += MAX_CHARS) out.push({ heading, content: p.slice(i, i + MAX_CHARS) });
        continue;
      }
      buf += (buf ? "\n" : "") + p;
    }
    if (buf.trim()) out.push({ heading, content: buf.trim() });
  }
  return out;
}
