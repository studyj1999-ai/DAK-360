# DAK 360 — Feature Cleanup (2026-09)

Removed 26,458 lines of dead, unreachable, duplicate or fake features and replaced
the salvageable ones with working wiring. Everything below was verified by import
tracing before deletion; TypeScript, the full vitest suite and the production build
pass after the cleanup.

## Removed — with reasons

| # | What | Reason |
|---|------|--------|
| 1 | `src/components/dak/` — entire folder (11 components, ~2,600 lines: ExamHub, MockTest, PYQBank, Flashcards, VideoLibrary, CareerPath, StudyTips, CurrentAffairs, StudyAssistant, ManualsLibrary, HeroSection) | The pre-DakOS UI generation. Zero importers anywhere — nothing could ever render them. |
| 2 | `src/data/digitalNotesData.ts` (4,272) + `studyMaterialsData.ts` (2,474) | Zero importers. Pure dead weight in the repo. |
| 3 | `src/data/tariffData.ts` (299) + dead exports of `postalData.ts` (kept only `postalManuals`) and `dakOSData.ts` (3,381 → 873 lines) | Data attached only to dead components (pyqBank duplicates, career path, flashcards, mock tests, exam intelligence, knowledge-graph nodes). |
| 4 | `CalculusLab.tsx` (1,143) + `BoutiqueLanding.tsx` (860) + their GlobalSearch entries | Off-domain features (calculus visualizer and a "yoga sanctuary" marketing page) reachable only through a search easter egg. Removing them drops the `katex` and `slider` dependencies. |
| 5 | Unreachable hidden sections in `page.tsx` and their components: `KnowledgeEngine`, `AnalyticsEngine`, `KnowledgeGraphExplorer`, `AdminControlCenter`, `KnowledgeReader`, `QuestionIntelligence`, `GitHubPushPage` | No navigation target existed for any of them — users could never reach these screens. Business already renders the duplicated tools; the GitHub tab already lives in the Developer Console. |
| 6 | `ProductsServicesHub.tsx`, `RoleSwitcher.tsx`, `InstallAppCard.tsx`, `LiveOrbBackdrop.tsx` | Never imported; superseded by BusinessWorkspace split features, Settings' own role UI, and the real PWA wiring. |
| 7 | API routes: `GET /api` (hello-world scaffold), `/api/knowledge/live` (no caller), `/api/question-intelligence` (all 3 routes, no caller), `/api/knowledge-memory/search` (no caller, only Prisma usage in the app) | Dead endpoints. Closing them removes five broken/orphaned API surfaces. |
| 8 | Prisma layer: `lib/db.ts`, `prisma/schema.prisma`, `@prisma/client`, `prisma` deps, `db:*` scripts, dead "RAG Layer 2" block in study-assistant | One never-called endpoint dragged a whole database stack into a file-based app. The table was never seeded — the code always returned nothing. |
| 9 | 44 unused shadcn/ui primitives + 54 npm dependencies (dnd-kit, react-query, react-table, next-auth, next-intl, mdxeditor, date-fns, zustand, uuid, sonner, vaul, cmdk, input-otp, recharts, sharp, react-hook-form, …) | Zero source references. Faster installs, smaller builds, less audit surface. |
| 10 | Developer Console "Self-Repair" tab and "Deployment Logs" tab | Pure theater: Self-Repair ran `setTimeout(1500)` and claimed success; Deployment Logs fetched a nonexistent `/api/admin/logs` and fell back to fabricated log lines. |
| 11 | Fake diagnostics lines ("Database: pass — SQLite connected", hardcoded "PWA Manifest: pass", Admin-Auth "pass" even on 401, "Exam Tutor API" check against a route that never existed) | Dishonest health reporting. Replaced with real checks (see below). |

## Replaced / repaired — instead of removed

| What was broken | What it is now |
|---|---|
| `PostalCalendar` was imported but never rendered (blank screen if reached) | Wired for real: render branch in `page.tsx`, a dashboard workspace card, and a GlobalSearch entry. |
| Knowledge search (`/api/knowledge/query`) operated on an empty store — GlobalSearch and DAK AI knowledge retrieval always returned 0 results | Falls back to the built-in Exam Knowledge Bank (131 verified PYQs + study notes) when no PDFs have been uploaded, so search results are never blank. |
| `/api/advisory/recommend` — working AI endpoint whose only caller was a health check | Wired into Customer Advisor: "Generate customer-friendly explanation" turns the scheme comparison into a warm script the counter official can read out. |
| PWA claimed but never wired (manifest never linked, service worker never registered) | `manifest.json` linked in metadata, theme color set, `sw.js` registered on load (cache-first only for fingerprinted static assets — API always live). |
| Diagnostics panel fiction | Real checks: manifest fetch, honest HTTP-status reporting for Admin Auth / Advisory / Knowledge endpoints. API Configuration tab now lists only routes that exist. |

## Architecture after cleanup

Landing → Dashboard → **Academy** (Go backend) · **Business** (6 tools) · **Citizen** · **Calculators** (11) · **DAK AI** · Circulars (bell) · Calendar · Settings → Developer Console (9 real tabs).

Kept intentionally: `/academy-preview` (owner's Academy approval mockup) and the `download/` Academy Study Manual book PDFs.

## Suggested next replacements (not implemented yet)

1. **Academy mock tests** — the Go endpoints are stubs ("PracticeUnavailable"). A real mock-test view inside AcademyWorkspace fed by `/api/v1/academy/questions` would replace the deleted `dak/MockTest.tsx` for good.

## Fixed since this cleanup (2026-09 follow-ups)

2. ~~**GlobalSearch deep links**~~ — **done.** Chapter results now open the exact lesson
   inside the Academy reader (`initialChapterId` keyed remount); PYQ results open the
   PYQ bank directly. Verified by browser QA.
3. ~~**Notification bell**~~ — **made honest.** The feed is still curated, but the bell
   now behaves like a real one: an unread-count badge (persisted read state in
   `lib/notificationStore.ts`), mark-all-read, per-item dismiss with restore, and
   All/New filters. No more always-on red dot.
