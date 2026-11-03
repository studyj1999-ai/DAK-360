# Task 2-a — Academy study flow (views)

**Agent:** view-builder (Academy / ChapterReader / Quiz)
**Status:** ✅ Complete — 3 files created, ESLint clean, tsc clean (no errors in these files)

## Files created (nothing else touched)

1. `src/components/dak/views/AcademyView.tsx`
2. `src/components/dak/views/ChapterReaderView.tsx`
3. `src/components/dak/views/QuizView.tsx`

## Contracts implemented (for later agents wiring the router)

### AcademyView
- `export default function AcademyView({ navigate, initialSubject, progress }: { navigate: Navigate; initialSubject?: string; progress: ProgressApi })`
- AppShell title "Academy" / subtitle "Study manuals · MTS · Postman · PA/GDS", `onBack` → dashboard.
- Overall progress card: big `progress.pct` %, `readSet.size / CHAPTER_COUNT`, `streak.days` with Flame, gradient bar, gold "Resume · {title}" button → `navigate({ name: 'chapter', chapterId: progress.resumeChapter.id })`.
- 3 TRACKS cards (accent gradient tile bar, pattern, eligibility) — radio-like visual highlight via local `trackId` state, purely informational.
- 4 SUBJECTS cards: icon map (`package`→Package, `landmark`→Landmark, `building`→Building2, `clipboard`→ClipboardList), accent gradient tile, `{done}/{total} read` Pill, "Open manual" (selects subject) + "Practice" (`navigate({ name:'quiz', subjectId })`) buttons.
- Subject pill/tab row (role=tablist) selects subject (default `initialSubject ?? SUBJECTS[0].id`); chapter rows (number tile, title, Clock minutes, line-clamp summary, green Check when read, chevron) → `navigate({ name:'chapter', chapterId })`. List header shows total chapters + minutes.

### ChapterReaderView
- `export default function ChapterReaderView({ chapterId, navigate, progress }: { chapterId: string; navigate: Navigate; progress: ProgressApi })`
- `getChapter(chapterId)`; not-found → AppShell "Chapter not found" + in-content gold "Back to Academy" button → `navigate({ name:'academy' })`.
- Hero card: gradient top rule, subject Pill (red) + read-status Pill, title, summary, "Chapter {idx+1} of {CHAPTER_COUNT}", minutes, big padded chapter number tile.
- Block renderer switch: `h` (gold bar heading), `p`, `list` (gold ChevronRight bullets), `table` (shared `RateTable`), `note` (shared `Note`), `qa` (shadcn `Collapsible` Q./A. card, per-item useState, rotating chevron).
- Sticky bottom action bar: Prev/Next with truncated titles (disabled at ends), "Mark as read ✓"/"Mark unread" toggle (`markRead`/`unmarkRead`), "Practice questions for this subject" → `navigate({ name:'quiz', subjectId })`.

### QuizView
- `export default function QuizView({ navigate, initialSubject, progress }: { navigate: Navigate; initialSubject?: string; progress: ProgressApi })`
- AppShell "Practice" / "PYQ-style drills · instant feedback"; ViewHeader; all-time stats strip (answered / correct / accuracy %) from `progress.stats`.
- Filter pills "All · n" + each subject with count (default `initialSubject ?? 'all'`); changing filter resets to setup.
- Setup: "Full set ({pool.length} questions)" (disabled if pool empty) + "Today's drill (5)" via `dailyDrill(5)` — drill is intentionally mixed-subject.
- Active flow: shadcn `Progress` bar (gold indicator via `[&>div]:bg-[#F5C542]`), question, A–D option buttons (min-h-[48px]); on pick: lock, correct green + picked-wrong red, verdict + `explain` box, "Next question"/"See results"; `progress.recordQuiz(correct)` per answer; running score Pill.
- End screen: trophy, % score, verdict line, StatTiles (correct/missed/score), scrollable breakdown (max-h-72, custom scrollbar), "Practice again" (reset) + "Back to Academy" (`navigate({ name:'academy', subjectId: filter })` when filtered).

## Design-system compliance
- Navy #061029 via AppShell; cards `rounded-2xl border border-white/8 bg-white/[0.04] p-5`; gold #F5C542 primary, red #C8102E accent; no blue/indigo.
- framer-motion `fadeUp` on all major sections; mobile-first (`sm:`/`lg:` grids); primary buttons min-h-[44px]; real `<button>` everywhere with aria labels/pressed/selected.
- Icons verified to exist in lucide-react (Play, Layers, Trophy, Zap, etc.).

## Deviations / notes for wiring agent
- All three views use `onBack={() => navigate({ name: 'dashboard' })}` per design-system spec (in-content buttons handle academy/back flows).
- Quiz "Today's drill" always draws from the full bank (dailyDrill is date-seeded, not subject-filtered) — labeled "mixed".
- ESLint: 0 errors/warnings on all 3 files. `bunx tsc --noEmit` shows no errors in these files (remaining project errors are pre-existing in `examples/` and `skills/` only).
- dev.log clean (GET / 200, no compile errors).
