import { BookOpen, ChevronRight, LibraryBig } from "lucide-react";
import type { AcademyPaper, AcademyTopic } from "@/lib/academy";

export const academyBookIndexReaderSummary = "Each reader presents complete official source text in syllabus order. No assistant explanation, visual study map, or practice block is shown unless specifically requested later.";

export function AcademyBookIndex({ paper, topics, onSelect }: { paper: AcademyPaper; topics: AcademyTopic[]; onSelect: (topic: AcademyTopic) => void }) {
  const groups = topics.reduce<Record<string, AcademyTopic[]>>((all, topic) => {
    const key = topic.sourceLabel || "Syllabus requirements";
    (all[key] ||= []).push(topic);
    return all;
  }, {});

  return (
    <>
      <header className="rounded-2xl border bg-card p-5 shadow-sm">
        <p className="text-[10px] font-black uppercase tracking-[0.15em] text-primary">{paper.code.replace("_", " ")} · Contents / Book Index</p>
        <h1 className="mt-1 text-2xl font-black">{paper.title.replace(/^Paper (I|II) — /, "")}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Choose an official guide or volume first, then open one chapter. Syllabus Copy remains read-only.</p>
      </header>
      <div className="mt-4 space-y-3">
        {Object.entries(groups).map(([source, chapters]) => (
          <section key={source} className="rounded-2xl border bg-card p-3 shadow-sm">
            <div className="flex items-center gap-2 border-b border-border pb-2">
              <LibraryBig className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-black">{source}</h2>
            </div>
            <div className="mt-2 space-y-1">
              {chapters.map((topic, index) => (
                <button key={topic.id} onClick={() => onSelect(topic)} className="group flex w-full items-center gap-3 rounded-lg p-2 text-left transition hover:bg-muted">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary/10 text-[10px] font-black text-primary">{index + 1}</span>
                  <span className="min-w-0 flex-1">
                    <strong className="block text-sm">{topic.title}</strong>
                    <span className="block text-[11px] text-muted-foreground">{topic.sourceSection || topic.sectionLabel}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-dashed px-3 py-2 text-xs font-semibold text-muted-foreground">
        <BookOpen className="h-4 w-4" /> {academyBookIndexReaderSummary}
      </div>
    </>
  );
}
