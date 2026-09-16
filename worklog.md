# DAK-360 Worklog

> Note: the original worklog (Tasks 1–18) was lost in a sandbox reset on
> 2026-09-14. The repository itself was recovered intact from GitHub
> (HEAD `ef24184`). Historical task records are reconstructable from
> `git log` — commit messages carry the full detail. New entries follow
> the original append-only protocol.

---
Task ID: 19
Agent: Super Z (main agent)
Task: Citizen refinement pass from user feedback — (1) delete Send Checker search
option, (2) Article Decoder becomes Barcode Scan with camera scanning and the
number shown big on screen, (3) Booking Rates moves fully inside Citizen under an
Article & Booking section instead of redirecting to Business, (4) every explained
feature gets click-to-expand study blocks, (5) Health Cover rebuilt with IPPB-resource
content in a colourful rich infographic style.

Work Log:
- Sandbox had reset: re-initialised environment, cloned repo with PAT, `npm ci`,
  217 baseline tests green (434 before removing the duplicate `.restore` copy).
- Web-searched IPPB health-insurance facts (ippbonline.bank.in, TOI, PIB):
  Niva Bupa Super Top-Up ₹15 L over ₹2 L deductible from ₹899/yr GST incl.
  (slabs ₹899/₹1,399/₹1,799); Group Advanced Top-Up ₹15 L/₹5 L; Tata AIG Medicare
  100% Restore Benefit + 36-month PED; postal personal accident ₹549 (₹10 L) /
  ₹749 (₹15 L); ASSY ₹289 (₹5 L) / ₹499 (₹10 L); IRDAI 2024 PED cap 3 years.
- NEW `src/lib/articleNumber.ts` + 10 unit tests: S10 decode moved out of the
  component, UPU S10 check-digit algorithm (weights 8-6-4-2-3-5-9-7),
  classifyScannedText (article / EAN / UPI / URL / other).
- NEW `StudyExpand.tsx` shared accordion (6 colour accents, aria-expanded,
  framer-motion unfold) — the app-wide "expanded study" pattern + tests.
- NEW `PostOfficeLookup.tsx` extracted from CitizenWorkspace (kills the
  CitizenWorkspace → BookingRateFinder → CitizenWorkspace circular import);
  Citizen re-exports it so old imports keep working.
- REWROTE `ArticleDecoder.tsx` as Barcode Scan: BarcodeDetector live camera
  scanning (torch toggle, scan-line overlay, vibrate on hit), the scanned/typed
  number shown BIG with copy button + "via camera scan / typed" chip, S10
  anatomy with check-digit verdict chip, Track handoff, EAN/UPI/URL honest
  notes, session scan history, manual entry always available, 3 study topics.
- SendChecker: search box deleted (no Input import at all); verdict chips
  remain the browse control; 3 study topics on the legal spine of the rules.
- CitizenWorkspace: home now sectioned — Virtual Counter flagship, ARTICLE &
  BOOKING grid (Barcode Scan, Send Checker, Booking Rates, Find Post Office),
  KNOW THE POST grid (Delivery Clock, Customs Desk, Health Cover); new
  `booking` feature mounts BookingRateFinder inline with an intro card;
  `onOpenBooking` prop and the page.tsz business deep-link removed.
- HealthCoverGuide rebuilt around the real IPPB shelf: 4-stat strip, plan
  shelf cards (Niva Bupa / Tata AIG / accident / Shramik), coverage spectrum
  (8 tiles), deductible picture bar, claims two-doors, why-chips, honest
  corner (PED 36 mo + IRDAI 3-year cap, restore-once, premiums revisable),
  4 expanded-study topics incl. worked deductible math, 10 exam one-liners,
  social-security trio strip, IPPB health page footer link.
- DeliveryClockGuide + CustomsDeskGuide: added 3 study topics each (how a
  guarantee is engineered / price ladder reading / beyond metros; inside the
  FPO / CN22 vs CN23 depth / duty toolbox); cross-reference renamed to
  "Barcode Scan".
- Tests updated: CitizenDeskRewrite (barcode + no-search + sections + study
  blocks), CitizenBookingRouting (in-Citizen booking, no redirect), Citizen-
  PostOfficeSource (lookup module boundary), HealthCoverGuide (IPPB shelf
  facts), CalculatorNavigation (tracking handoff now in the lib).
- Verified: 239 tests green, eslint clean, `npm run build` + `tsc --noEmit`
  clean. Agent Browser end-to-end: dashboard → Citizen → all four Article &
  Booking tools + three guides render and interact (number shows on screen,
  check-digit chip, study topics unfold, no search inputs, no console errors).
- Committed as `a1fe554` under owner identity, pushed to main, deployment
  verified on dak-360.vercel.app — 8 distinctive new-feature strings found in
  the live JS chunk (Article & Booking, Super Top-Up, 100% Restore Benefit,
  Scan barcode / QR, Antyodaya Shramik, tariff counter inside Citizen, etc.).

Stage Summary:
- Deliverable live: Citizen desk now has the Article & Booking workbench with
  in-Citizen booking rates, a real on-device Barcode/QR scanner that shows the
  number big when print is worn, a browse-only Send Checker, a five-feature
  expanded-study pattern, and a fact-anchored colourful IPPB Health Cover.
- Key decisions: BarcodeDetector (native, zero-dependency) + manual-entry
  fallback instead of bundling a scanner library; PostOfficeLookup extraction
  to break the import cycle; IPPB facts from public resources with our own
  wording and honest-corner caveats (premiums revisable, shelf changes).
- Next in queue (user's standing list): live notifications feature.

---
Task ID: 20
Agent: Super Z (main agent)
Task: Citizen refinement pass 2 — (1) no separate calculator per scheme,
inline calculation options with rich colourful results, (2) remove the Virtual
Counter, (3) Send Checker items/prohibited list + rate finder inside the
Article & Booking section, (4) health schemes as expandable rows that explain
themselves, (5) customs form to fill items in collapsed expandable format,
(6) small name cards in Article & Booking, plus finishing all standing work
and pushing.

Work Log:
- REWROTE `SendChecker.tsx` as the expandable rule book: every one of the 15
  items is a collapsed row (verdict icon + name + verdict chip); a tap unfolds
  the rule and the route. Verdict filter chips stay; no search box; footer now
  points at the Academy drills.
- REWROTE `BookingRateFinder.tsx` as the Article & Booking desk: nine booking
  types (Letter Card + Post Card added as flat-price rows alongside Letter,
  Book Post, Gyan Post, Parcel, Speed Doc, Speed Parcel, eMO) each an accordion
  row carrying its own inline rate finder — weight + chips, destination bands,
  POD toggle, volumetric sub-panel, slab-table sub-panel, live ₹ result with
  method/effective notes. The Send Checker list is embedded in the same section
  ("What can you post?"), and a `focus="items"` prop scrolls the Send Checker
  card straight to it. International 2026 folds into a collapsible card.
- REWROTE `CitizenWorkspace.tsx`: Virtual Counter fully removed; home is two
  sections of SmallCards (icon + label only, grid-cols-4 / grid-cols-3 tight
  grids) — Barcode Scan, Booking Rates, Send Checker, Find Post Office +
  Delivery Clock, Customs Desk, Health Cover; Ask DAK AI hand-off kept;
  PostOfficeLookup re-export kept.
- REWROTE `HealthCoverGuide.tsx` around expandable scheme rows (card grid
  removed): each scheme (Niva Bupa Super Top-Up / Tata AIG Medicare / Personal
  Accident / Shramik Suraksha) unfolds with its facts and its OWN inline
  calculator — bill split over the ₹2 L deductible with a colour bar, 100%
  Restore refill demo on a picked sum insured, lump-sum pickers with per-day
  prices (₹1.50/day, 79 paise/day). Shared mechanics (4 steps, coverage
  spectrum, deductible picture, claims two doors, why chips) fold into a
  second expandable TopicRow group. Honest corner, StudyExpand, exam corner,
  social trio and verify footer all kept.
- `CustomsDeskGuide.tsx`: the estimator became a fillable CN22/CN23
  declaration builder inside a collapsed expandable — up to five item rows
  (description/qty/value), live total → SDR → CN22-vs-CN23 verdict badge,
  copyable declaration-line preview; the 10-point checklist also collapses by
  default with its 0/10 progress badge on the spine.
- REMOVED the Virtual Counter: deleted CounterTrainer.tsx, CounterTrainer.test
  .ts and counterScenarios.ts; DeliveryClock/Customs/Health/SendChecker now
  point exam facts at the Academy practice instead of the trainer queue;
  articleNumber.ts header comment updated; DashboardHome's stale Citizen
  description ("Track, find offices, FAQ") became "Scan, rates, rules & guides".
- Tests rewritten for all of it: CitizenDeskRewrite (no-counter assertions,
  small cards, desk structure), CitizenBookingRouting (accordion desk, items
  list in section), HealthCoverGuide (scheme rows + 4 inline calculators,
  counterScenarios import dropped), CustomsDeskGuide (fillable form, collapsed
  defaults), DeliveryClockGuide (Academy pointer), BookingRateFinder (desk
  rows, SendChecker embed, focus jump). 235 tests green, eslint clean, tsc and
  `npm run build` clean.
- Agent-browser end-to-end on the dev server at 390×844: Citizen home shows
  the small cards and no Virtual Counter; desk opens with all 9 type rows;
  Letter 100 g → ₹25 live; Parcel 2000 g Other States → ₹239; eMO ₹501 → ₹26
  commission / ₹527 total; item rows unfold rule + route; Send Checker card
  scrolls to the items section (heading top = 96 px, in viewport); Health
  Cover schemes expand — ₹9 L bill splits ₹2 L / ₹7 L, ₹6 L claim on ₹5 L SI
  fires the restore with ₹4 L standing; Customs checklist and form both
  collapsed, form fills ₹800 + ₹40,000 → CN23 verdict + declaration lines.
  Zero console errors, zero page errors.
- Committed as `38b25d9`, pushed to main. Deployment verified on
  dak-360.vercel.app: live JS chunks contain "What can you post", "tap a name
  — it explains itself", "fill your items", "what a claim pays", "rate finder
  is inside", "Add another item", "Letter Card", "Post Card", "Scan, rates,
  rules" — and contain NO "Virtual Counter" / "CounterTrainer".

Stage Summary:
- Deliverable live: the Citizen desk is now fully expandable-first — booking
  types with rate finders inside each, the items & prohibited list in the same
  section, health schemes that explain themselves with inline calculators, a
  fillable customs declaration form, small name cards, and no Virtual Counter.
- Key decisions: merge the Send Checker list INTO the Article & Booking desk
  (its card becomes a focus jump) rather than keeping two parallel pages;
  inline calculators compute honest quantities only (claim splits, restore
  refills, per-day prices) — no invented premium tables; scheme-row accordions
  replace every card grid the user called confusing.
- Old unfinished tasks from the previous feedback round were verified complete
  (commit a1fe554, live) before this pass started.
- Next in queue: none standing — awaiting the user's next review on mobile.

---
Task ID: 21
Agent: Super Z (main agent)
Task: Savings & Claims inline DOB + amount calculators in expandable format with rich digital visuals — across savings schemes, PLI/RPLI claims, and the IPPB shelf (user's latest feedback round)

Work Log:
- Explored repo state after context handover: read SavingsSchemeIntelligence (card grid + "Open Postal Calculators" redirect — exactly what the user called out), ClaimIntelligence (documents only, no calculation), PostalInsuranceIntelligence (DOB hero + ladder already strong, claims tab had no value estimator), productsData IPPB entry, postalCalculator engine, currentSchemeRates, InfographicKit exports, and the full test landscape (Savings/CalculatorNavigation/ClaimInsuranceHandoff/MobileBusinessContainment assertions).
- Rebuilt SavingsSchemeIntelligence.tsx as expandable-first: a live rate board (HBarList, 9 schemes sorted highest-first with per-scheme colors), 9 scheme rows (name + rate + 80C chip only; tap → overview, glance tiles, the inline calculator, Who-can-open/What-to-bring folds, reference link), and a labeled "IPPB — the payments-bank shelf" group. The onOpenCalculators prop and its CTA are gone — calculatePostalProjection + getCurrentSchemeRate compute inside each row (zero drift with the hub engine).
- Built the per-scheme calculator kit: ResultBanner (gradient CountUp), StatTile, SplitBar (money vs interest), TickStream (RD 60 deposit ticks, MIS 60 monthly-payout ticks, SCSS 20 quarterly ticks), GrowthLadder (PPF/SSA year-by-year bars computed via projection-prefix calls), KVP doubling bar, TD tenure chips with per-tenure rates, cap warnings (MIS 9L, SCSS 30L, PPF/SSA 1.5L/yr), SB min-balance rule card.
- DOB gates: SCSS row carries "Depositor's date of birth" (60+ open / 55-59 defence note / not yet), SSA row carries "Girl child's date of birth" (under-10 verdict) — verdict chips render live under each gate.
- IppbRow: overview, zero-balance/cap/interest/doorstep tiles, IppbCalc (balance + Regular 2.0% / Premium 2.5% toggle → yearly/monthly/daily interest, ₹2 lakh RBI cap meter with over-cap warning), Who-can-open fold, Services & claim-route fold (AePS, DMT, DBT, doorstep ₹5–25, nominee → 7 working days), official IPPB link.
- ClaimIntelligence.tsx: added the expandable "Estimate the claim value" row (collapsed by default, ClaimEstimatorWrapper) → ClaimEstimator: product chips (NSC/TD/RD/KVP/MIS/SB), amount, account-opened date (months-held progress bar + Matured verdict), depositor DOB (age context: senior/minor/adult claim routing), full-term maturity claim banner from the projection engine, and the PREMATURE_RULES door per product — premature values stay rule-bounded (which door opens, never a local amount).
- PostalInsuranceIntelligence.tsx: every policy's Claim Procedure tab now carries ClaimValueEstimator — hero DOB + effective SA + completed-years chips (5/10/15/20/25, filtered by 80 − entry age) → death claim = SA + accrued bonus (yearWise running value), maturity adds terminal bonus at 20+ years, composition DonutChart, claim-value-growth HBarList every 5th year, honest bonus-redeclaration note. Reuses estimateReversionaryBonus — same engine as the Plans tab.
- BusinessWorkspace.tsx: savings call site simplified to onOpenInsurance only.
- Tests: rewrote SavingsSchemeIntelligence.test.ts (inline projection assertions, no-redirect, expandable rows, DOB gates, visuals, IPPB shelf, honest boundary, estimator wiring — 7 cases), updated BusinessProductNavigation (new savings call site), extended ClaimInsuranceHandoff with the insurance claims-estimator case. 240 tests green, eslint clean, tsc clean, production build clean.
- Agent-browser end-to-end at 390×844 (dev server in one-shot scripts because background servers die between calls): dashboard → Business → Savings & Claims — all 10 rows render (9 schemes + IPPB); SCSS row expands, DOB 1962-05-15 set via native-setter eval → "Age 64 — SCSS is open" verdict + ₹20,500 quarterly on ₹10,00,000 (8.2%/4 exact); SSA row expands, child DOB 2018-03-10 → "Child is 8 — under 10" verdict + year-by-year ladder; zero horizontal overflow (scrollWidth 390 = viewport) before and after expansion; Claims view → estimator expands, ₹2,00,000 + opened 2021-01-01 + DOB 1990-06-01 → Matured verdict + Depositor age 36 adult context + premature door; Insurance → hero DOB 1990-06-01 → Santosh row → Claim Procedure tab → year-20 chip → "Death claim in year 20 pays" ₹10,20,000 (SA 5L + bonus ₹5,20,000) + ₹1,000 terminal bonus + growth bars. Zero page errors, zero console errors throughout.
- Committed ad715b6, pushed to main. Deployment verified on dak-360.vercel.app: live chunk 99108833fe014f5d.js contains "Calculate inside the scheme", "payments-bank shelf", "Estimate the claim value", "Claim value estimator", "Claim lands in policy year", "Death claim in year", "Depositor", "Girl child", "Balance, year by year", "one tick per", "premature door", "rates — highest first", "never inferred from the entered date", "nominee claims with the IPPB claim form" — "Open Postal Calculators" remains ONLY in the Customer Advisor's intentional hub link, not in savings.

Stage Summary:
- Deliverable live: savings schemes, claims and the IPPB shelf all follow the expandable pattern with their own inline amount/DOB calculators and digital-infographic visuals; PLI/RPLI policies gained claim-value estimators in their claims tabs driven by the same DOB-first hero and bonus engine.
- Key decisions: SCSS uses the depositor's DOB while SSA uses the girl child's own DOB (both gates live inside their rows — one DOB cannot serve both rules); premature-closure amounts stay rule-bounded (which door opens) while full-term maturity claims ARE computed from the declared rate; the IPPB row joined the savings desk under its own labeled shelf rather than a separate feature.
- Next in queue: live notifications remain the standing backlog item.

---
Task ID: 22
Agent: Super Z (main agent)
Task: Remove MTS/MG/Postman study material from the PA/SA track — PA/SA study materials have not been added yet (user feedback)

Work Log:
- Located every place the PA/SA track borrowed another exam's material: academyLibrary.ts (PA/SA bookIds pointed at the PO Guide/POSB/RMS books built for MTS-PM-MG), AcademyExamHome.tsx (hero claimed "Part A books below already teach the postal-knowledge portion"; Study Materials listed all 31 borrowed chapters via paperStudyGroups; continue-reading surfaced MTS chapters; PYQ door showed the library's 88-question count), AcademyWorkspace.tsx (syllabus sheet claimed "books already on the shelf cover a large share of Part A" and counted 31 chapters), AcademyExamPicker.tsx (card claimed "syllabus and Part A books are usable today" with a 31-chapter chip).
- academyLibrary.ts: PA/SA bookIds emptied to []; description rewritten ("study materials have not been added yet; nothing from the MTS · Postman · Mail Guard shelf is shown inside this track"); added owningTrackOf(bookId) resolver; paperStudyGroups doc updated — a track with no books returns no groups so no other exam's chapters can ever appear inside it.
- AcademyExamHome.tsx: coming-soon tracks render an honest amber "PA/SA study materials not added yet — Nothing is borrowed from another exam's shelf" panel with library stats framed as the complete track's and a "Switch to the complete track" button; header stat reads "Study materials not added yet"; hero copy says no chapters/PYQ/typing guidance exist for this track; continue-reading and the read-progress strip are hidden; PYQ door shows "Not added yet" instead of the MTS question count.
- AcademyWorkspace.tsx: syllabus hero and amber note rewritten honestly; Chapters SheetStat shows "Not added"; deep-link and openChapter now resolve the owning track via owningTrackOf so a chapter can never render under a track that doesn't carry it (also protects the reader's "Part A · PA · SA" badge and track-scoped prev/next); academyWorkspaceLibraryDescription updated.
- AcademyExamPicker.tsx: coming-soon card tagline honest; chips show "Chapters — not added" and "PYQs — with the series" instead of MTS counts; footer notes the PA · SA track carries no chapters.
- Tests: academyLibrary.test.ts — PA/SA bookIds expected empty, paperStudyGroups(PA/SA) expected 0 groups, new owningTrackOf case; AcademyWorkspace.test.ts — new describe with 4 cases locking the honest panel, hidden continue-reading, syllabus copy, picker chips, and ownership guard; old borrowed-material strings asserted absent. 245 tests green, tsc/eslint/build clean.
- Runtime verification (production server after a Turbopack cache corruption forced a clean rebuild): picker card shows the honest chips; PA/SA exam home renders the honest panel with zero MTS chapter rows, zero continue-reading, zero overflow at 390×844, zero page errors; syllabus shows "Not added" + the honest note; PYQ bank shows the honest empty state with no MTS questions.
- Committed 4403cad, pushed to main. Live deployment verified on dak-360.vercel.app: chunk 175e8d5709072fb7.js contains all seven honest strings ("PA/SA study materials not added yet", "Nothing is borrowed from another exam", "Chapters — not added", "PYQs — with the series", "borrows nothing from the MTS", "Switch to the complete track", "not added yet — the exam pattern is ready") and NONE of the old borrowed-material claims ("Part A books are usable today", "already teach the postal-knowledge", "already teach most of Part A", "cover a large share of Part A", "usable today").

Stage Summary:
- Deliverable live: the PA/SA track no longer shows any MTS/Postman/Mail Guard data — it owns no books, lists no chapters, borrows nothing, and every surface (picker card, exam home, syllabus, PYQ door) states plainly that PA/SA study materials have not been added yet, with a one-tap switch to the complete MTS · Postman · Mail Guard track.
- Key decision: keep the PA/SA track visible with its researched single-paper pattern (users can see what the exam looks like) while stripping every material claim — an honest empty state instead of a hidden track; owningTrackOf() guarantees chapters render only under their owning track for deep links and cross-track opens.
- Next in queue: live notifications remain the standing backlog item; the PA/SA chapter series itself is the big content task when the user wants it authored.

---
Task ID: 23
Agent: Super Z (main agent)
Task: Enhance the Academy MTS / Postman / Mail Guard syllabus — every official topic listed word-for-word, arranged with rich digital-infographic visuals and expandable groups, lesson deep-links, then push to GitHub

Work Log:
- Read the current state: academyLibrary.ts exam pattern (flat string-item groups), the inline SyllabusSheet in AcademyWorkspace.tsx (plain static list), ACADEMY_SYLLABUS_SOURCE_EXTRACT.md (official pages 13-15 of 22), the InfographicKit primitives, and the test landscape (academyLibrary.test.ts, AcademyWorkspace.test.ts locks).
- Verified chapter topic coverage with a term-to-chapter mapping script over academyChapters.ts (Letter Box Peon -> ch-27, e-MO / illiterate / minors / receipts -> ch-26, A/B orders + Cage TB -> ch-34 definitions, portfolio/journal/daily report -> ch-24, mail abstract / exchange -> ch-21, transit bags -> ch-25, detention -> ch-05/ch-32, etc.) so every Open lesson link points at a chapter that genuinely teaches the topic.
- academyLibrary.ts: rebuilt the syllabus data as topic-level records — SyllabusTopic { label (exact official wording), note (plain-English scope), chapterIds (verified lessons), marks (Paper III skills) }, SyllabusGroup { source, questions, note }, SyllabusPart for Paper I Part A (60 marks / 30 Qs) and Part B (40 marks / 20 Qs), SyllabusPaper { marksNumeric, minutesNumeric, questionsNumeric }; ALL 75 topics copied word-for-word from the official extract (11 PO Guide + 1 Manual V definitions + 5 GA + 8 arithmetic + 8 Paper II Guide + 18 Manual VI + 12 Manual VII + 7 language-test skills + 1 skill-test requirement); added syllabusTopicCount(); PA/SA pattern upgraded to the same shape (100 marks / 120 min / 100 questions).
- New AcademySyllabusSheet.tsx: the syllabus as a digital-infographic poster — dark hero (papers / chapters stats), 4 StatTiles (225 marks, 165 min, 75 MCQs, 75 topics), marks-by-paper DonutChart with MTS-vs-Postman/MG split note, exam-day ProcessFlow, per-paper cards with MiniStat strip (duration / marks / questions-or-topics / taught-lessons ratio), Part A/B banners, question-allocation HBarList per paper, expandable topic-group accordions (expand-all / collapse-all) with numbered topic rows (exact wording + note + colored Open lesson buttons per book palette), honest "From the syllabus — practice separately" and "Official pattern — practised by writing" chips, Paper III marks HBarList per skill + North-East exception, Paper IV KeyDepressionMeter (600 target, 570-630 pass zone band), and a completeness footer citing the official sources.
- AcademyWorkspace.tsx: replaced the old inline SyllabusSheet with <AcademySyllabusSheet examTrack onOpenChapter={openChapter} /> so every topic deep-links into its chapter lesson; deleted the dead SheetStat.
- Tests: new AcademySyllabusSheet.test.ts (9 cases — every one of the ~66 official topic strings asserted word-for-word, paper structure / question allocations, marks arithmetic 225/165/75, Paper III 50+50 skill sums, all chapterIds resolve to real chapters with >=40 links, scope notes present, infographic + expandable rendering locks, no-emoji, PA/SA single-paper shape); academyLibrary.test.ts gained the topic-detail completeness case; AcademyWorkspace.test.ts updated to the new syllabus wiring while keeping every honest PA/SA boundary lock (now reading AcademySyllabusSheet.tsx). 254 tests green, eslint clean, tsc clean, production build clean.
- Runtime verification (production server + agent-browser at 390x844): dashboard -> Academy -> MTS track -> Syllabus — hero, stat tiles, marks donut, exam-day flow, Part banners, allocation bars, band meter and completeness footer all render; Expand-all opens every group -> 117 Open lesson buttons + 21 honest chips; rare topics verified on screen (Duties of Letter Box Peon, Pardanashin, lunatics, 'A'/'B' order, Cage TB, Mail Abstract, Portfolio, BODMAS, Ethics and morale, deceased, detention); tapping Open lesson opens the chapter reader ("Start here" / "Mark read"); zero horizontal overflow (0px) fully expanded; zero console and page errors; PA/SA track syllabus still shows the honest not-added state with its single-paper pattern. Committed and pushed to main.

Stage Summary:
- Deliverable live: the MTS / Postman / Mail Guard syllabus is now a complete, colorful, expandable infographic sheet — every paper, part, group and all 75 official topics listed word-for-word with plain-English notes, verified lesson deep-links, question-allocation bars, marks donut, exam-day flow and the 600-key-depression pass-zone meter.
- Key decisions: topics link to chapters only where keyword-verified coverage exists (GA / arithmetic / language / skill test carry honest no-lesson chips); Paper I keeps its official Part A / Part B split; PA/SA keeps its honest coming-soon syllabus with the same visual system.
- Next in queue: live notifications remain the standing backlog item.

---
Task ID: 24
Agent: Super Z (main agent)
Task: Visit the shared YouTube playlist's channel (Postoffice Coaching), map the watchable video classes to the Academy MTS/PM/MG syllabus, and present study notes in rich readable typography — then push to GitHub

Work Log:
- Visited the shared playlist (PLqm2ntwvQfWp1-WCW32vYFjQ4Ic6PHF-3): "GDS TO MTS BATCH 02 For Year 2024 | ONLY TO MEMBERS" — 65 lessons, members-only (video list not publicly listable). Extracted its description: channel info, batch pricing, and 6 free demo classes each with youtu.be links + study PDF links.
- Mapped the channel (@postofficecoaching, 413 videos): found the free public twin — "GDS TO MTS EXAM Free Classes ... POSTOFFICE GUIDE PART ONE | POSTAL MANUAL 5 DEFINITIONS | YEAR 2024" (124 videos, free course), Demo Classes 2026 (9 videos), syllabus & eligibility overviews (6 videos), plus 12 more playlists.
- Extracted the full 124-video list with durations via YouTube's InnerTube browse API (two continuation pages; headless-browser page never hydrated the list) + the 9 demo-2026 and 6 eligibility videos; saved the generator script at scripts/gen_video_classes.py.
- New src/data/academyVideoClasses.ts: videoChannel meta, 13 syllabus-route units (intro, organisation+business hours, postage+franking, packing, address, post boxes, official articles+camp, prohibited, Vol V definitions, mails, banking, insurance, business), 58 teaching classes each with cleaned title (emoji stripped), duration, plain-English topics and verified chapter links; 66 PYQ discussion videos grouped by year (2025/2024/2023/2022/2021) with circle names; 3 demo sets (2026 demos, eligibility overviews, the 6 playlist-description demo classes with their 10 PDF links); durationMinutes / youtubeWatchUrl / videoCourseStats helpers.
- New src/components/dakos/AcademyVideoClasses.tsx: hero (channel + course/channel links), 4 StatTiles (58 teaching classes, watch minutes, classes with notes, 66 PYQ videos), the honest members-only note about the shared playlist, the expandable watch route (13 unit cards -> class rows with YouTube thumbnails, duration badges, Watch buttons, Class notes + Open the full lesson buttons), the ClassNotesPanel in rich study typography (lead-paragraph "The idea in plain words", numbered key-rules quotes with "In plain words —" and sources, amber one-minute-revision card, full-lesson CTA), PYQ sets grouped by year, demo sets with PDF buttons, and a how-to-study footer.
- AcademyWorkspace.tsx: new "videoclasses" view (also as initialView deep-link) rendering <AcademyVideoClasses onOpenChapter={openChapter} />; AcademyExamHome.tsx: the exam home now has three doors — Video classes ("Watch + notes"), Syllabus, PYQ practice.
- Tests: new AcademyVideoClasses.test.ts (13 cases — 58+66 counts, valid video ids/durations/URLs, 13 units covering the official syllabus topic names, all chapter links resolve (>=50 classes with notes), PYQ years 2025-2021 with real circle names, demo sets with 6 PDF classes, channel links, no emoji, page rendering locks incl. typography strings, honest members note, wiring + deep-link). 267 tests green, eslint clean, tsc clean, production build clean.
- Runtime verification (production server + agent-browser at 390x844): dashboard -> Academy -> MTS track -> Video classes door opens the route; hero stats (145 free classes, 13 units), honest members note, unit cards with class/duration counts; expanding the Organisation unit shows class rows with thumbnails, 19:35 durations, Watch links resolving to correct youtube.com/watch URLs, Class notes + Open the full lesson buttons; Class notes panel renders "THE IDEA IN PLAIN WORDS" + "KEY RULES TO REMEMBER" (3 rules with plain-words + sources) + "ONE-MINUTE REVISION"; Open the full lesson deep-links into the chapter reader (Chapter 1 of 16, Start here, Mark read); PYQ 2022 set expands with circle-named rows (Punjab, Rajasthan, West Bengal...); Free demo classes with study PDFs expands with 10 tinyurl PDF buttons; zero horizontal overflow (0px) and zero console/page errors throughout. Committed and pushed to main.

Stage Summary:
- Deliverable live: the Academy now has a Video classes door — the free 124-class YouTube course of Postoffice Coaching mapped unit by unit onto the official syllabus, every class with a Watch button, an expandable rich-typography class-notes panel (plain-words lead, key rules, one-minute revision) and a deep link into the full Academy lesson; PYQ videos grouped by year and circle; demo classes with their PDF notes; the shared members-only playlist honestly explained.
- Key decisions: map the channel's free public course instead of the members-only batch (its 65 lessons are not publicly listable) while including the 6 free demo classes + PDFs that playlist's description advertises; notes are composed from the already-verified chapter data rather than re-authored, so video and lesson content can never drift apart.
- Next in queue: live notifications remain the standing backlog item.

---
Task ID: 25
Agent: Super Z (main agent)
Task: User asked "Push to github" — verify the MTS/PM/MG syllabus + video classes work is fully committed, pushed and live

Work Log:
- Checked git state: working tree clean, HEAD 7b04bfe identical to origin/main after fetch — both Task 23 (syllabus, ccb8129) and Task 24 (video classes, 7b04bfe) already pushed.
- Verified the live deployment on dak-360.vercel.app: downloaded the homepage JS chunks and confirmed the syllabus content ("Duties of Letter Box Peon", "Pardanashin", "BODMAS") and the video classes content ("The idea in plain words", "Key rules to remember", "One-minute revision", "Free demo classes") are all served in the live Academy bundle.
- Ran the full test suite as a final sanity check: 36 files, 267 tests, all passed.

Stage Summary:
- Nothing was pending: the syllabus enhancement and video classes work was already committed and pushed; the live site serves it. This pass confirmed push state, live content and test health.
- Next in queue: awaiting the user's mobile review of the enhanced syllabus + video classes; live notifications remain the standing backlog item.

---
Task ID: 26
Agent: Super Z (main agent)
Task: Live notifications backlog — move Circulars, Orders and latest Post Office updates into the notification bell with unread status, connected to a first-party official feed (todo items: bell verification, official-feed research, bell integration)

Work Log:
- Verified the bell's prior state (todo line 7): it showed the curated live feed (relative-dated alerts, daily study digest, verified rate alert) with honest persisted unread counts, but NOT the actual Circular Library items; every click opened the whole Circulars page with no item-level link; the Upload & Process tab is an honest "Manual import is not active yet" placeholder (the old fabricated extraction animation was already removed).
- Researched official feed options (todo line 8): indiapost.gov.in/documents/ordersandnotices is server-rendered Next.js whose raw HTML embeds the complete order list as an escaped JSON array (id, slug, title, dd-mm-yyyy date, size, version, direct /api/documents/file/ PDF url) — first-party, free, no third-party aggregator. CEPT utilities portal (utilities.cept.gov.in/DOP/ViewUploads.aspx?uid=10) carries the granular daily circle-wise orders but was unreachable from this sandbox. PIB RSS works (rss 2.0) for press releases. Decision: parse the India Post orders page.
- NEW src/lib/officialOrders.ts: INDIA_POST_ORDERS_URL/INDIA_POST_ORIGIN constants, OfficialOrder type, parseIndiaPostOrders(html) — balanced-bracket scanner over the escaped \"sectionData\": payload (understands JS string escapes so brackets in titles cannot break it; accepts the plain unescaped form too), ddmmyyyyToIso date conversion, absolute PDF urls, newest-first sort, recentOrdersForBell (2-year window, max 5 — decade-old compilation PDFs stay out of the bell), orderToNotification (stable id n-order-{slug}, department_order category, high priority when <=45 days old, url = official PDF).
- NEW src/app/api/official-orders/route.ts: GET fetches the official page with a browser UA + 15s timeout and a 30-minute server cache (next.revalidate 1800); every failure mode answers 200 with items:[] plus a human note so the client degrades gracefully.
- NEW src/lib/useOfficialOrders.ts: shared client hook (module-level cache + in-flight dedup so the bell and the Circulars panel never double-fetch), 15-minute poll, keeps the last good list on a failed poll, status loading/live/offline.
- page.tsx bell: useOfficialOrders() merged into bellNotifications (curated + official orders, sorted newest first); unread/dismiss state persists by the stable order ids; tapping an official order marks read, closes the panel and opens the official PDF in a new tab (noopener) with an ExternalLink marker on the item; curated items keep the circulars navigation; panel note now reads "official orders from indiapost.gov.in".
- CircularIntelligence.tsx: new "Live official feed" expandable card at the top of the library — emerald live chip, indiapost.gov.in badge, live document count, fetched-at stamp, honest loading/offline states, 22 document rows (date badge, title, size/version, PDF button) and the official source link; header subtitle updated to the connected truth; Upload & Process placeholder untouched.
- Tests: NEW src/lib/officialOrders.test.ts (9 cases — escaped RSC payload parse + newest-first sort, brackets-in-titles scanner safety, plain payload form, garbage/malformed → [], partial entries dropped, dd-mm-yyyy conversion + impossible dates, bell window/limit, notification mapping ids/priority/url/body, official URL constant) and NEW src/components/dakos/CircularIntelligence.test.ts (10 cases — hook mounted with all three statuses, live panel strings, no fetch( in the component, honest placeholder kept, subtitle truth, bell merge + window.open PDF routing + read/dismiss persistence, route first-party UA + 30-min cache + soft failure). 286 tests green (267 before), tsc clean, eslint clean, production build clean with /api/official-orders registered.
- Runtime verification (production server + agent-browser at 390x844): /api/official-orders returns the 22 real documents (SB Orders 2026 dated 08-09-2026 first); the bell shows 14 unread (10 curated + 4 official orders) with correct titles and "New on the official site — 22.8 MB · English Version" bodies; tapping SB Orders 2026 marks it read (14 -> 13), closes the panel and opens the real https://www.indiapost.gov.in/api/documents/file/1005niv2... PDF in a new tab; the Circulars page shows the Live official feed card (22 documents, fetched stamp) and expanding it renders all 22 PDF rows plus the official source link; zero horizontal overflow; zero console and page errors.

Stage Summary:
- Deliverable: the notification bell is now a real live-updates centre — official Orders & Notices arrive as unread items straight from indiapost.gov.in (first-party parse, 30-minute cache), tap opens the official PDF, and the Circular Intelligence page gained the matching live feed panel with all documents and honest offline/loading states.
- Key decisions: parse the official page's embedded structured payload instead of any third-party feed; only orders from the last 2 years enter the bell (max 5) while the full list lives in Circulars; ids are stable per document slug so read/dismiss survives refetches; every upstream failure degrades to the curated feed with an honest note.
- Next in queue: awaiting the user's mobile review of the bell + Circulars live feed; the Analytics removal named in the Office discussion still needs the user's final list; CEPT portal integration (granular circle-wise orders) is the natural follow-up when its reachability from Vercel is confirmed.

---
Task ID: 27
Agent: Super Z (main agent)
Task: User uploaded the official LDCE PA/SA 2026 notification (RE-1-12/2026 dated 11-05-2026, Karnataka Circle) and asked for (1) the PA/SA syllabus from it and (2) improved features and appearance of the PLI/RPLI function

Work Log:
- Extracted the 79-page notification PDF (pdfplumber + layout mode); the main notification is pages 1-5, Annexure C (the PA/SA pattern and syllabus) pages 17-19, with amendment letters enclosed (Paper III duration, Paper II syllabus replacement 20-06-2019, PWD/EWS qualifying marks 11-06-2019, North-East language exceptions 28-06-2019, language clarification 11/23-07-2019, DEST parameters 09-09-2021 and 19-12-2022, VH exemption 21-11-2022, North-East language options 14-04-2023, Paper II removal 29-05-2024, PA&SA RR 2022 gazette).
- The scanned annexure OCR was noisy on the question counts, so rendered pages 17-19 and the vacancy table as images and verified every number with vision AI (multiple zoomed re-reads): Part A = 50 marks / 50 questions of 1 mark (PO Guide I 10, PO Guide II 10, IT terminologies + Modernisation one row 10, Products & Services 10, Manual VI Part I + Part III (chapter I and II) + updated SB Orders 5, Manual VII + Foreign Post Manual 5); Part B = 50 marks / 50 questions (GA 10 with two per topic, Arithmetic 20 with two-to-three per topic, Reasoning Non-Verbal/Pictorial 20); DEST = 15 minutes / 25 marks / 1000 key depressions (+5 percent) with 75 percent (Gen/OBC/EWS) and 60 percent (SC/ST/PwBD) qualifying per the 19-12-2022 letter; Paper II (local language) REMOVED by the 29-05-2024 letter; exam 21-06-2026 (Sunday) 10:00 AM; apply by 29-05-2026; vacancies 7 + 198 + 38 = 243 tentative (VLM-verified PwBD columns 2/7/1); eligibility Category A (Level 3 x 3 yrs, Level 2 x 5 yrs, Level 1 x 5 yrs) and Category B (8 yrs incl. GDS, 5 yrs if GDS before 17-06-2022), service counted as on 01-01-2026.
- academyLibrary.ts: replaced the old researched PA/SA pattern with the official one — new SyllabusSkillTest type + skillTest field on SyllabusPaper (MTS Paper IV 600/570/630 and PA/SA DEST 1000/950/1050), full Paper I with parts A/B and all nine topic groups word-for-word (each topic with a plain-English note), the DEST paper, and the new ExamNotification data model (refNo, dated, authority, exam date/time/day, apply-by, centres, six-row schedule, Category A/B eligibility + five notes, three-cadre vacancy table with PwBD detail, Paper I and DEST qualifying marks, four selection rules, the Paper II removal note, four official sources) attached to the PA/SA track; track description and tagline updated to "Official 2026 syllabus in — study materials not added yet". The honest boundary is untouched: bookIds stay empty, no chapterIds on any PA/SA topic, paperStudyGroups still returns nothing.
- AcademySyllabusSheet.tsx: the PA/SA sheet is now a full official poster — emerald notification strip (ref no, exam date with "sharp", apply-by, centres, 243-posts and "1 + DEST" stat tiles), the glance infographic strip un-gated for PA/SA with track-aware donut note (merit from Paper I alone, DEST qualifying) and process-flow note (DEST conducted later, three times the vacancies), expand-all available on both tracks, the parameterized KeyDepressionMeter rendering the 1000/950/1050 band from data (600/570/630 defaults kept for MTS), a new NotificationDetails section (full exam name, centres chips, the amber "No language paper in 2026 — Paper II removed" card, six-step schedule, Category A/B eligibility cards with notes, the vacancy table with an all-cadres totals row, Paper I + DEST qualifying tables, "How selection works" cards), and track-aware completeness footer listing the notification and Directorate letters. All locked honest strings kept ("Study materials not added yet.", "borrows nothing from the MTS", 'comingSoon ? "Not added"', 'label="Chapters"').
- AcademyExamHome.tsx: PA/SA home gains the emerald notification card (ref no chip, exam date, apply-by, centres, tentative posts, "Open syllabus & notification" button) while the hero copy now leads with the official syllabus + exam date; every honest-materials lock preserved. AcademyExamPicker.tsx: PA/SA tagline now "Official 2026 syllabus and notification are in — study materials not added yet" with the "2 papers" chip flowing from data. AcademyWorkspace.tsx: library description updated.
- PostalInsuranceIntelligence.tsx (PLI/RPLI): family-aware hero (PLI keeps the red gradient with "डाक जीवन बीमा / Since 1884"; RPLI gets its own green gradient with "ग्रामीण डाक जीवन बीमा / Since 1995" and a rural-focused subtitle, giant background number follows the family); the family toggle became two rich cards (full names, since-year, SA ceiling, policy count, aria-pressed); every scheme card now carries a policy-type badge (Whole Life / Endowment / Convertible / Money Back / Joint Life / Children), a "pays as it grows" chip on money-back plans, and an entry-window + SA-range line; the Compare Matrix gained a "Starting monthly premium" HBarList (ref-table vs indicative noted per bar) above the bonus bars; the Features tab gained the tax-benefits card (Section 80C deduction, 10(10D) tax-free proceeds); the claim Documents list became a tick-off collection checklist (tap to tick, "N of M ready" counter, strikethrough on collected).
- Tests: academyLibrary.test.ts — the PA/SA pattern lock rewritten for the official shape (2 papers, question arithmetic 10+10+10+10+5+5+10+20+20 = 100, parts 50/50, DEST skillTest 1000/950/1050) plus two new cases locking the notification (ref no, dates, six-row schedule, eligibility headings, 243 vacancies, qualifying marks, paper2Removed, selection rules, sources) and all 25 word-for-word topics with the no-chapter-links guarantee; AcademySyllabusSheet.test.ts — the PA/SA case now locks the DEST band, NotificationDetails wiring, the data-driven meter, un-gated expand-all, and a new case locking the exam-home notification card with the honest strings; PostalInsuranceJourney.test.ts — new describe locking the family heroes, card type labels, premium bars, the collection checklist and the tax card. 294 tests green (286 before), tsc clean, eslint clean, production build clean.
- Runtime verification (production server + agent-browser at 390x844): the PA/SA picker card shows the new tagline with "2 papers"; the exam home renders the notification card (R&E/1-12/2026, Sunday 21 June 2026 10:00 AM sharp, apply by 29 May 2026, centres, tentative posts) above the untouched honest materials panel; the syllabus sheet shows the emerald strip, the PA/SA-aware donut and exam-day notes, Expand-all opening every group (all official wordings verified on screen: "except Telegraphic Money Order", "except British and Irish Postal Orders", "Basic terminologies related to IT", "Modernisation project of Department of Posts", "Foreign Post Manual", "Updated SB Orders issued by Directorate till 31st December...", "Reasoning and Analytical Ability (Non Verbal / Pictorial)"), the 950-1000-1050 DEST meter, and the full notification details (Paper II removal card, schedule, Category A/B, vacancy table with 185/198/38 and the 243 totals row, qualifying marks, how selection works); MTS regression clean (4 papers, 34 chapters, 600-key meter intact); PLI/RPLI: RPLI green hero with the Hindi title and Since 1995, card type badges + entry/SA lines, DOB verdicts working (age 31 eligible), the tax card, the claim checklist ticking (verified "2 OF 6 READY" after two ticks), and the Compare Matrix showing both the Starting-monthly-premium bars and the bonus bars; zero horizontal overflow and zero console/page errors throughout. Committed c41aaa1, pushed to main.
- Live deployment verified on dak-360.vercel.app: the new bundle serves the PA/SA syllabus strings ("except Telegraphic Money Order", "except British and Irish Postal Orders", "Modernisation project of Department of Posts", "Foreign Post Manual", "1000 key depressions", "R&E/1-12/2026", "21-06-2026", "three times the number of notified vacancies"), the Paper II removal, and every PLI/RPLI improvement ("Tick each document", "Tax benefits", "Section 80C", "Starting monthly premium", "pays as it grows", the 1884/1995 heroes).

Stage Summary:
- Deliverable live: the PA/SA track now carries the complete official LDCE 2026 syllabus — Paper I's 100 questions in two parts copied word-for-word from the notification with the corrected pattern (the old researched Part A/B/C split is gone), the qualifying DEST with its 1000-key-depression pass zone, the removed-language-paper notice, and the whole notification in full (exam 21 June 2026, apply by 29 May 2026, eligibility Categories A/B, the 243-post vacancy table, qualifying marks and selection rules) — while keeping the honest no-borrowed-materials boundary. The PLI/RPLI journey gained family-distinct heroes, informative policy cards, premium comparison bars, a tax-benefits card and a tick-off claim checklist.
- Key decisions: the PA/SA syllabus is presented from the notification itself (exam date strip first, then the pattern poster, then the notification in full) so candidates see the actionable dates before the detail; the DEST meter and skill-test data are one shared mechanism for MTS (600) and PA/SA (1000); PA/SA topics deliberately carry no lesson links — the track still borrows nothing from the MTS shelf.
- Next in queue: awaiting the user's mobile review of the PA/SA syllabus + notification and the PLI/RPLI polish; the PA/SA chapter series itself remains the big content task when the user wants it authored.

---
Task ID: 28
Agent: Super Z (main agent)
Task: User asked for a proper next-level redesign of the PLI/RPLI section — size, appearance, typography and presentation upgraded using official data

Work Log:
- Verified the starting state: Task 27's polish (c41aaa1) was live, so this pass is a full presentation redesign, not an increment. The DOB-driven engine (insuranceIntelligence.ts: 12 policies, FY 2026-27 bonus rates, EA reference table, eligibility verdicts, indicative premium engine, maturity ladder, comparison rows) was kept untouched — the redesign is a display-layer rebuild of PostalInsuranceIntelligence.tsx (981 lines changed: +705/-279, now 2,377 lines) that preserves every test-locked string.
- Official data research (web search, cited in-UI): PLI introduced 1 February 1884 and is "the oldest life insurer in India" (indiapost.gov.in / PIB 01.02.2025); RPLI introduced 24 March 1995 after the Malhotra Committee (1993) found only 22% of rural India with life cover; PLI 50 lakh+ policies as on 31.03.2021 and RPLI 146 lakh+ as on 31.03.2017 (India Post); PLI customer portal success rate 99.99% since July 2021 (official brochure); death claims with nomination settled within 30 days (customer portal); official PLI eligibility list (Central/State Govt, Defence & Para-Military, PSUs, banks & FIs, local bodies, aided institutions, professionals, 10%+ Govt/PSU-stake companies, credit co-operative societies) and RPLI list (rural residents, GDS, panchayat staff, RRB staff, contract postal staff, farmers/artisans); max SA ₹50 lakh PLI / ₹10 lakh RPLI.
- Hero band rebuilt as a grand poster: rounded-3xl family gradient (PLI red / RPLI green, locked strings kept), shield icon enlarged to h-14, Hindi title to text-3xl, origin-note line, giant 1884/1995 backdrop enlarged, and a new dark MetricBanner heritage strip (years of trust counted live from 1884/1995, policies in force with as-on caption, max sum assured, bonus range) above the bigger DOB (h-12) / SA (h-9) / frequency controls; result rings enlarged (92px) with the age/schemes-open/Cheapest-cover-from trio and verdict chips.
- New sections: (1) EligibilityPanel — "Who can buy" with the official category grid (icon chips + notes) per family and the official family-page link; (2) TrustBand — "Why families choose postal life insurance" MetricBanner (1 Feb 1884, 99.99% portal success, 30-day claim with nomination, ₹1.5 lakh 80C deduction) with an official-norms caption; (3) HowToBuyBand — six simple steps through the shared ProcessFlow plus customer-portal and Get-an-official-quote buttons; (4) FaqBand — eight-question accordion (who can buy PLI/RPLI, paying premiums, missed premium + 5-year revival, 30-day claims, loans, tax, where to get the exact premium).
- Presentation upgrades throughout: family switcher cards restyled as gradient tiles with since-year badge, policy count, max SA and bonus range; view switcher takes the family accent; policy cards enlarged (Hindi name text-[26px], boxed bonus stat, richer entry/SA line, thicker gradient accent bar); detail-panel tabs, pitch quote-card, DataCells, DocList rows, LadderCard premiums (text-2xl), AgeOptionRow labels, ClaimValueEstimator death value (text-3xl), CompareMatrix headers/table and the footer link pills all moved up one size class; footer gains the "Always confirm figures on the official portal" note.
- Tests: NEW PostalInsuranceRedesign.test.ts (12 cases locking the official heritage facts, as-on dates, 99.99%/30-day service figures, the trust-band metrics, both eligibility lists, the how-to-buy steps, the FAQ content incl. 5-year revival, the grand-poster typography classes, the boxed bonus card element, and the honesty disclosures "Planning reference only" / "the official quote always governs" / "future bonuses are re-declared every year"). Full suite: 306 tests green (294 before), tsc clean, eslint clean, production build clean; tsconfig excludes the local scripts/ workspace.
- Runtime verification (production server + agent-browser at 390x844 + VLM visual QA on 11 screenshots — all PASS): PLI hero renders डाक जीवन बीमा with "142 YEARS OF TRUST · Since 1884", "50 lakh+", "₹50 lakh", "₹48 – ₹76" and the origin note; DOB 15-06-1995 drives the rings (Age today, schemes open, Cheapest cover from) and verdicts (RPLI at 31: five schemes Eligible now, Gram Bal Jeevan Bima correctly "11y past limit" as it is child-age-based); Gram Santosh expands to All-age-options → "Mature at 60" LadderCard (billed monthly, band, maturity composition donut, gain vs outlay, Indicative · ± badge); Features tab (Tax benefits, Section 80C, 10(10D), Surrender, Loan) and Claims tab (Claim value estimator, year chips, death claim, tick-off checklist, SOP PDF button) verified; Compare Matrix shows Starting-monthly-premium bars, FY 2026-27 bonus bars and the full table; FAQ accordion answers carry the 99.99% portal rate and 5-year revival; zero horizontal overflow (scrollWidth exactly 390), zero console and zero page errors.
- Committed ce26209 and pushed to main. Live deployment verified on dak-360.vercel.app: all 31 bundle checks pass (hero origin "Started on 1 February 1884", "the oldest life insurer in India", Malhotra/22%, "50 lakh+" and "1.46 cr+" with as-on dates, the trust band, 99.99%/30-day figures, both eligibility lists, the how-to-buy steps, all FAQ strings, the text-3xl grand-hero class, and the honesty disclosures), and an agent-browser pass on the live site confirms the hero, stat strip, eligibility panel and FAQ render with zero page errors.

Stage Summary:
- Deliverable: the PLI/RPLI section is a next-level product showcase — grand family heroes with official heritage stat strips, an official who-can-buy eligibility panel, a government-trust band, redesigned policy cards with one-tap age/premium ladders, the compare matrix and DOB timeline, a six-step how-to-buy route and an eight-question FAQ, all on larger, cleaner typography — while every number keeps its honest reference/indicative label and the official-quote routing.
- Key decisions: the display layer was rebuilt around the untouched verified data engine, so all 22 pre-existing journey/handoff locks and the DOB-first architecture survive verbatim; heritage numbers are cited with their as-on dates (31.03.2021 / 31.03.2017) rather than blended into marketing claims; eligibility and FAQ answers are stated from the official India Post sources in simple English.
- Next in queue: awaiting the user's mobile review of the redesign; live notifications remain the standing backlog item; the PA/SA chapter series remains the big content task when the user wants it authored.

---
Task ID: 29
Agent: Super Z (main agent)
Task: PLI/RPLI mobile refinement round from the user's live review — (1) open the
section with the PLI/RPLI choosing icons first, (2) make all cards small, (3) fix
the oversized/misplaced DOB row box, (4) add DOB typing with auto-choice
(15071999 → 15-07-1999) alongside the calendar, (5) PLI in orange, RPLI in green.

Work Log:
- Read the full PostalInsuranceIntelligence.tsx (2,377 lines), the Journey /
  Redesign / Handoff test locks, and ageOnDate (expects ISO yyyy-mm-dd).
- Moved the family switcher ABOVE the hero as the first thing in the section and
  rebuilt it as icon-led compact cards (Landmark icon for PLI, Tractor for RPLI,
  ringed icon tile + Since badge + policies/max-SA/bonus stat line).
- Built the dual-mode DOB entry: default typing mode (inputMode numeric,
  formatDobDigits 15071999 → "15-07-1999" progressive dashes, dobTextToIso
  validates real past dates from 1900 and auto-chooses the DOB into the engine,
  amber error line for 8-digit invalid dates, hint "Type 15071999 → 15-07-1999"),
  plus the calendar method behind a CalendarDays/Keyboard mode-toggle button;
  calendar picks mirror back into the typed box via isoToDobText.
- Sized the DOB row like the rest of the entry controls: h-10 box + h-10 toggle
  (was an oversized h-12 full-width input), h-10 SA chips and frequency chips,
  w-full max-w-[230px] placement, labels aligned on lg:items-end.
- Compacted every card: policy rows py-2.5 with 18px Hindi names (was 26px/py-4),
  slimmer type chips and bonus box (rounded-lg, text-base figure), slim w-1
  accent bar, compact chooser cards, bands p-5 → p-4, category tiles and
  DataCells tightened, age rows py-2.5, compare panels p-3.5.
- Re-dressed PLI in orange end-to-end: familyAccent #EA580C, hero gradient
  #C2410C → #7C2D12 → #431407, chooser gradient #EA580C → #9A3412 with
  orange borders/shadows/hovers, active SA+frequency chips text-orange-900, and
  the six PLI scheme accents moved into one orange/amber family (#C2410C, #EA580C,
  #B45309, #D97706, #9A3412, #E67E22) with the "pays as it grows" chip amber.
  RPLI stays green: hero gradient untouched, odd cyan/blue accents unified
  (Gram Priya #2E7D32, Bal Jeevan Bima #16A34A).
- Updated the lock tests: Redesign suite now asserts compact 18px cards plus a
  new "mobile refinement" describe (chooser-before-hero ordering, Landmark/Tractor,
  the three DOB helpers + typed auto-choice, calendar mode behind the toggle,
  h-10 sizing, PLI-orange/RPLI-green identity, no #B91C1C/#991B1B/text-red-900);
  Journey hero test renamed to "PLI orange since 1884".
- npm run build clean; vitest 311/311 green (306 + 5 new locks); committed and
  pushed (6cbeef5) — Vercel auto-deploys to dak-360.vercel.app.

Stage Summary:
- The section now opens on the PLI/RPLI icon chooser, then shows the chosen
  family's DOB hero and compact policy cards exactly as the user described.
- DOB entry is typed-first with automatic 15071999 → 15-07-1999 selection and
  the calendar kept as the second method; the box matches the other controls.
- PLI identity is orange, RPLI green, across hero, chooser, cards and chips.
- Next in queue: awaiting the user's next mobile review round.

---
Task ID: 30
Agent: Super Z (main agent)
Task: User's mobile review round on the PLI/RPLI section — (1) a reset option
just beside the calendar symbol near the DOB box, (2) colours and texts not
properly visible, (3) full freedom on the PLI colour choice.

Work Log:
- Read the current state (Task 29, commit 6cbeef5): dual-mode DOB row (typed +
  calendar toggle), PLI orange #EA580C family, RPLI green.
- Added the reset control: a third h-10 w-10 button with RotateCcw icon placed
  directly after the calendar/keyboard mode toggle inside the DOB row;
  resetDob() clears dobText, dob, dobError and the open policy in one tap;
  title/aria-label "Reset the date of birth".
- Finalized the PLI colour as deep saffron orange: familyAccent #EA580C →
  #C2410C (orange-700, 4.8:1 with white text), chooser active gradient matched
  to the hero (#C2410C → #7C2D12), the lightest scheme text classes lifted
  (orange-600 → orange-700, green-600 → green-700) for AA contrast.
- Readability pass over both family heroes: every faint ghost text raised
  (white/40-55 captions → /60-/80, /60 labels → /75, /85 → /90), placeholders
  at /55, DOB error amber-200 → amber-100, verdict chips emerald-200 and
  amber-200/90 → /100 tones, HeroRing labels /70-/80, death-claim label /80.
- InfographicKit MetricBanner: dark-variant labels switched from gray
  text-muted-foreground to text-white/80 — the heritage stat strip on the deep
  hero now reads in white (only this section uses variant="dark").
- Tests: new "DOB reset + readability pass" describe (4 cases: reset placement
  beside the calendar symbol, full state clear, no faint white/40-60 classes
  with origin-note and hint locked at /80 and /70, MetricBanner dark white/80)
  and the family-identity lock updated to the deep saffron anchor. Full suite
  315/315 green (311 before), tsc clean, eslint clean, production build clean.
- Runtime verification (production server + agent-browser at 390x844 + VLM on
  5 screenshots — all PASS): reset button renders beside the calendar toggle at
  equal h-10 height; typing 15071999 auto-formats to 15-07-1999 and shows the
  rings; tapping reset clears the box and removes the rings; calendar mode
  still toggles and resets cleanly; PLI hero reads as deep orange with no ghost
  text; RPLI green hero, Hindi title and 1995 verified with excellent contrast;
  zero horizontal overflow (scrollWidth exactly 390), zero console/page errors.
- Committed fb66259 and pushed to main — Vercel auto-deploys to
  dak-360.vercel.app.

Stage Summary:
- The DOB row now has three controls: the box, the calendar/keyboard toggle and
  a reset button — one tap clears everything DOB-related.
- PLI colour decision made: deep saffron orange (#C2410C), chosen for clear
  AA-contrast with white text while staying unmistakably orange next to RPLI's
  green.
- Every text on both heroes now sits at /70 opacity or higher (placeholders
  /55), and the heritage stat strip labels render white on the dark bands.
- Next in queue: awaiting the user's next mobile review round; live
  notifications remain the standing backlog item.

---
Task ID: 31
Agent: Super Z (main agent)
Task: User's review round — (1) remove the government-backed trust band from
both PLI and RPLI sections, (2) "Who can buy" in expanded format, (3) "How to
buy — six simple steps" in expanded format, (4) remove the PA/SA exam date
cards because the exam (21-06-2026) is already over and keep only
future-helpful things with the syllabus shown clearly, (5) add topic notes
from the available guides and manuals, (6) add relevant YouTube study
materials.

Work Log:
- PLI/RPLI (PostalInsuranceIntelligence.tsx): the TrustBand component and its
  render block were deleted completely (Why families choose / 99.99% /
  30 days / 80C strip + Official norms caption); the hero heritage strip
  keeps MetricBanner dark. EligibilityPanel expanded: roomy one-per-row
  category cards (13px labels, full-sentence 11px notes, 10px icon tiles)
  and every ELIGIBILITY_CATEGORIES note rewritten as a complete sentence.
  HowToBuyBand expanded: the compact ProcessFlow grid replaced by a vertical
  stepper — six full rows, numbered accent bubbles, complete note sentences;
  step notes enriched (documents list, medical limits, acceptance wording).
- PA/SA data (academyLibrary.ts): ExamNotification / ExamNotificationVacancy
  types and the paSaNotification2026 object deleted (ref R&E/1-12/2026, exam
  date, apply-by, centres, six-row schedule, Category A/B eligibility, 243
  vacancies — all gone). New PaSaPatternFacts interface + paSaPatternFacts
  object keeps only the standing Directorate-letter facts: no-language-paper
  note (Paper II removed 29-05-2024), Paper I qualifying marks (33/37/35/40%),
  DEST qualifying (75/60%), selection rules (merit from Paper I alone, 3x
  shortlisting) and the four standing sources. All 25 topic notes expanded
  into full study-note paragraphs (rulebook framing, what the examiner asks,
  how to prepare) and every topic now carries a videoQuery. SyllabusTopic
  gained the videoQuery field. Track tagline/description/honest copies moved
  to "being added gradually" with notes + YouTube classes mentioned.
- AcademyExamHome.tsx: the emerald notification card deleted; the coming-soon
  hero copy now leads with syllabus + pattern + DEST pass-zone + notes +
  YouTube classes; the honest materials panel says "being added gradually".
- AcademySyllabusSheet.tsx: the emerald notification strip and the whole
  NotificationDetails section (exam name, centres, Paper II card, schedule,
  eligibility, vacancy table, qualifying/selection tables) removed; new
  PatternFactsCard renders the standing pattern (amber no-language-paper
  note, qualifying marks tables, selection rules). TopicRow gained a red
  "Watch on YouTube" chip (youtube.com/results?search_query=<videoQuery>)
  for every topic that has one. Exam-day copy de-dated; footer sources now
  come from pattern.sources; prettyDate helper removed; hero copy explains
  the sheet stays ready for the next cycle.
- AcademyExamPicker tagline and AcademyWorkspace library description updated
  to the gradual-notes story (no 2026/notification mentions).
- Tests: PostalInsuranceRedesign — trust-band locks flipped to removal locks,
  eligibility/how-to-buy locks extended to the expanded formats (13px/11px
  row classes, HOW_TO_BUY_STEPS.map vertical stepper, no ProcessFlow for the
  purchase route). academyLibrary — notification test replaced by the
  pattern-facts + no-notification lock; the word-for-word test extended
  (25 items, every note >= 120 chars, every item has videoQuery).
  AcademySyllabusSheet — PA/SA cases rewritten (no NotificationDetails /
  notification / 21 June 2026; PatternFactsCard + pattern.* maps + YouTube
  chip + search URL locks); exam-home case flipped to removal locks with the
  gradual copy. AcademyWorkspace — honest strings updated. Full suite 316/316
  green, tsc clean, eslint clean, production build clean.
- Runtime verification (production server + agent-browser at 390x844 + VLM on
  6 screenshots — all PASS): PLI shows no trust band, the expanded Who-can-
  buy rows with full sentences and the vertical six-step How-to-buy stepper;
  RPLI same; the PA/SA picker shows the new tagline; the exam home has no
  notification card and the gradual honest panel; the syllabus sheet renders
  PatternFactsCard (qualifying marks 75%/37% verified on screen), Expand-all
  opens every group, 25 YouTube chips with correct search URLs, full study
  notes under every topic; zero horizontal overflow, zero page errors.
- Committed 8cf705c and pushed to main — Vercel auto-deploys to
  dak-360.vercel.app.

Stage Summary:
- The trust band is gone from both insurance families; Who can buy and How
  to buy are now expanded, full-sentence formats.
- The PA/SA section is now cycle-neutral: every date-bound artifact of the
  passed 2026 LDCE is removed, while the standing pattern facts (no language
  paper, qualifying marks, merit rules, DEST band) and the word-for-word
  syllabus remain, each topic carrying a full study note and a YouTube class.
- Next in queue: await the user's mobile review; live notifications remain
  the standing backlog item.

---
Task ID: 31-a
Agent: Super Z (main agent)
Task: Follow-up to Task 31 — sweep the last passed-cycle exam-date artifact.

Work Log:
- Searched the live bundle for leftover 2026-cycle strings; found the
  postal calendar's "LDCE PASA 2026 Exam" entry (21-06-2026, Karnataka) in
  postalCalendarData.ts and removed it — the holiday list is untouched. The
  cir-6 LDCE circular record stays in the Circulars desk: it is a dated
  archive document (issued 11-05-2026), and archives keep past records by
  design.
- 316/316 tests green, tsc clean, production build clean; committed 1a4e802
  and pushed.
- Live verification on dak-360.vercel.app: exam calendar entry gone, trust
  band gone, PatternFactsCard present, YouTube chips present, expanded
  eligibility/how-to-buy notes present, expanded topic notes present.

Stage Summary:
- The PA/SA section is now fully cycle-neutral everywhere a candidate looks:
  Academy exam home, syllabus sheet and the postal calendar. Only the
  circulars archive keeps its dated historical record, as an archive should.
- Next in queue: await the user's mobile review; live notifications remain
  the standing backlog item.

---
Task ID: 32
Agent: Super Z (main agent)
Task: Mobile compactness pass on the big PLI/RPLI lists and cards, and the
PA/SA video-door fix (it opened the MTS video section).

Work Log:
- PostalInsuranceIntelligence.tsx — "Who can buy {family}" rebuilt as a
  compact accordion: heading-only rows (h-7 icon chip, 12px label,
  chevron), all collapsed by default, single-open state, AnimatePresence
  note panel; the header got a "{n} groups · tap to open" counter and the
  old always-visible originNote line was dropped from the panel.
- "How to buy {family} — six simple steps" — same compact accordion
  treatment (h-6.5 number badge, tap to expand the step note).
- Compaction sweep: FAQ band header (h-8 icon, 13px title, tighter rows),
  view-switcher buttons, and the Official India Post resources footer
  card — one uniform small-card rhythm across the section.
- AcademyVideoClasses.tsx — now exam-track aware. The PA/SA track renders
  a dedicated PaSaVideoRoute: compact hero ("PA · SA — video classes"),
  10 syllabus groups as small accordion rows, every topic carrying its
  note and a Watch chip to its YouTube class (25/25), an explicit
  "nothing from the MTS course" line, and expand/collapse-all. The MTS
  route is unchanged in content but compacted: smaller hero, unit
  headers (h-8 badge, 13px label, p-3), thumbnails 96x54, 13px titles,
  tighter PYQ/demo set rows.
- AcademyWorkspace.tsx passes examTrack to AcademyVideoClasses.
- PostalInsuranceRedesign.test.ts — the two "expanded full-sentence
  format" locks rewritten for the compact accordion (aria-expanded,
  single-open null state, tap-to-open counters, note keys kept).
  AcademyVideoClasses.test.ts — wiring lock updated to the examTrack
  prop + a new "PA/SA gets its own video route" lock (317 tests total).
- Full suite 317/317 green, tsc clean, eslint clean, production build
  clean.
- Runtime verification (fresh production server + agent-browser at
  390x844 + VLM on 3 screenshots — all PASS): Who can buy shows 9
  heading-only rows, tap expands the note; How to buy shows 6 collapsed
  step rows, tap expands; the PA/SA video door opens the PA/SA route
  (25 topics, correct YouTube search URL on Watch, zero MTS leakage);
  the MTS video route still renders its course with compact units; zero
  horizontal overflow and zero page errors anywhere.
- Committed 5b5086d and pushed to main — Vercel deployed. Live checks on
  dak-360.vercel.app confirm both the compact eligibility accordion and
  the PA/SA video route (pasaRoute true, mtsLeak false).

Stage Summary:
- The oversized lists are gone: Who can buy and How to buy are now
  heading-first accordions that fit the mobile screen, with the full
  note one tap away, and the whole insurance section shares one compact
  card rhythm.
- The video door is exam-wise: PA/SA opens its own syllabus-mapped video
  route and never the MTS course; the MTS route keeps its full course in
  smaller cards.
- Next in queue: await the user's mobile review; live notifications
  remain the standing backlog item.

---
Task ID: 33
Agent: Super Z (main agent)
Task: Feature restructure — remove Citizen completely; move the booking
related features into a separate file inside Business (article and
bookings, with customs added in bookings only); create an IPPB file
inside Business holding all health content; make the Pincode Finder an
independent feature; make the Barcode Finder independent too (not
supported on iOS); and make Notifications an independent feature that
shows actual India Post official notifications from indiapost.gov.in —
not app-upgrade notices, upload pings or generated data.

Work Log:
- Citizen removed completely: CitizenWorkspace.tsx deleted along with
  its three test files (CitizenDeskRewrite, CitizenBookingRouting,
  CitizenPostOfficeSource); the citizen SectionId, NAV_ITEMS entry,
  DashboardHome tile, landing quick action, GlobalSearch FAQ door and
  Settings copy all cleaned (FAQ results now open DAK AI).
- Business reorganised into separated files: new
  src/components/dakos/business/BookingsDesk.tsx (Booking Rates,
  Send Checker straight at the item list, Customs Desk — customs lives
  in bookings only — and the Delivery Clock, as a small-card desk with
  its own back road) and business/IppbDesk.tsx (all health content —
  the HealthCoverGuide IPPB shelf). BusinessWorkspace now routes five
  tools: insurance, savings, advisory, bookings, ippb; the old flat
  "articles" mount is gone.
- Three new independent top-level features, alongside Business and
  Academy: PincodeFinderPage (PostOfficeLookup with its official-
  verification boundary), BarcodeFinderPage (ArticleDecoder with an
  up-front amber note that iOS does not support live camera scanning —
  typing the number works everywhere), and OfficialNotificationsPage.
- Notifications are now official-only: the bell is built solely from
  the live indiapost.gov.in Orders & Notices feed; liveNotifications.ts
  (study digests, rate alerts, track announcements) and its test are
  deleted. relativeTimeLabel and a new orderNotificationId helper moved
  into officialOrders.ts so the bell and the page share one date
  language and one stable id scheme with the persisted read/dismiss
  store. The new Notifications page shows up to 40 official documents
  with All/New filters, mark-all-read, restore-dismissed and an honest
  offline state; the bell footer opens it directly.
- Landing page: workspace count corrected to 8, the quick action now
  reads "Scan or type an article number" and points at the Barcode
  Finder, hero copy updated to the new structure. DeveloperConsole
  category renamed. dakOSData comment updated.
- Tests: new FeatureRestructure.test.ts (12+ locks: citizen gone,
  three independent sections, iOS note, official-only bell, page
  filters), new business/BookingsDesk.test.ts (16 locks incl. customs-
  in-bookings-only and the guide/send-checker/StudyExpand content
  locks), HealthCoverGuide/DashboardHome/CalculatorNavigation/
  BusinessProductNavigation/CircularIntelligence tests rewritten for
  the new structure, officialOrders.test.ts extended with the id +
  relativeTimeLabel cases. Full suite 316/316 green, tsc clean,
  eslint clean, production build clean.
- Runtime verification (production server + agent-browser at 390x844):
  sidebar reads Dashboard/Academy/Business/Pincode Finder/Barcode
  Finder/Notifications/Calculators/DAK AI/Settings; the Official
  Notifications page lists real orders (SB Orders 2026, POSB Orders,
  Public Notice…) with zero app-generated items; the bell shows only
  official items plus the new footer link; the Article & Bookings desk
  opens all four tools; IPPB renders the full health shelf; the iOS
  note shows on the Barcode Finder; VLM checks on 6 screenshots all
  PASS; zero horizontal overflow and zero console/page errors.
- Committed 6467f92 and pushed to main. Live on dak-360.vercel.app:
  hero copy confirms the new build, the new nav renders, the live
  notifications page fetches official orders, and a live PIN 110001
  search returns all 21 post offices.

Stage Summary:
- The app is restructured as requested: Citizen is gone; Business
  carries its booking desk and IPPB health content in separate files;
  Pincode Finder, Barcode Finder (iOS-honest) and Notifications are
  independent features; notifications show only real India Post
  orders & notices from indiapost.gov.in.
- Next in queue: await the user's mobile review of the new structure.

---
Task ID: 34
Agent: Super Z (main agent)
Task: PLI page rearrangement — when the DOB is entered, the policies and
other related things must show just below it; the "Who can buy" feature,
"How to buy — six simple steps" and "frequently asked questions" move to
the bottom as expanding-format sections: headings only, points appear when
the heading is clicked, and the points themselves are also in expanding
format.

Work Log:
- Reordered the PostalInsuranceIntelligence page: the OFFICIAL ELIGIBILITY
  panel no longer sits between the DOB hero and the policies. The DOB hero
  now flows straight into the view switcher (Policies / Compare Matrix /
  DOB Timeline) and the policy cards — policies and related pricing appear
  immediately below the DOB entry.
- Built a shared CollapseBand section wrapper: a rounded card that renders
  only its heading row (icon + kicker + title + item-count chip + chevron);
  one tap expands the section body with the same smooth height animation
  used elsewhere.
- EligibilityPanel, HowToBuyBand and FaqBand were rebuilt on top of
  CollapseBand and parked together at the bottom of the page under a
  BOTTOM INFO BANDS block (after the views, before the official-resources
  footer). Inside each band the existing heading-only item rows are kept,
  giving the requested nested expanding format: tap a section heading to
  reveal its item headings, tap an item heading to reveal its note.
- FaqBand no longer pre-opens its first answer — every FAQ starts
  collapsed like the other two bands.
- PostalInsuranceRedesign.test.ts updated: the How-to-buy title lock moved
  to the template-literal form; new locks for the FAQ-fully-collapsed
  state, the DOB-hero → view-switcher → bottom-bands → footer source
  order, the three bands parked together at the bottom, the removal of the
  old top eligibility placement, and the CollapseBand collapsed-by-default
  + aria-expanded wiring. Suite now 320/320 green; tsc clean, eslint
  clean, production build clean.
- Runtime verification (fresh production server + agent-browser at
  390x844, plus VLM on the key screenshots): DOB (15071999 → 15-07-1999)
  shows the rings (age 27, 5 of 6 schemes open) and the policy cards right
  below; the three bottom bands show headings only with zero content
  leakage in fresh state; tapping "Who can buy PLI" reveals the 9 group
  headings and a further tap opens the note; "How to buy" reveals the 6
  step rows with the portal buttons; the FAQ band opens with every answer
  collapsed and expands on tap; RPLI family mirrors the same layout; zero
  horizontal overflow and zero page errors.
- Committed d16d8fd and pushed to main. Live on dak-360.vercel.app
  (verified in-browser): DOB flows straight into the policies, the three
  bands sit collapsed at the bottom, and tapping a band heading reveals
  its item rows on the live build.

Stage Summary:
- The PLI page is now DOB-first: enter a date of birth and the policies
  with ages and premiums appear immediately below, with the eligibility,
  how-to-buy and FAQ reference parked at the bottom as heading-only bands
  that expand on demand, item by item.
- Next in queue: await the user's mobile review of the new arrangement.

---
Task ID: 35
Agent: Super Z (main agent)
Task: Article & Bookings redesign — Booking Rates and Send Checker showed
the same features (the Send Checker tool just rendered the rate finder
scrolled to its item list). Rewrite them as separate features with
specific, different services.

Work Log:
- Diagnosed the duplication: the desk's "items" tool mounted
  <BookingRateFinder focus="items" /> — the exact same page as "rates",
  auto-scrolled to the Send Checker section. Both tools therefore showed
  booking types, the item list, the international 2026 card and the
  post-office finder.
- BookingRateFinder.tsx rewritten as the pure pricing page: header now
  reads "Booking Rates — what does it cost?" with a pricing-only
  description that points send questions to the Send Checker. The
  SendChecker embed, the international 2026 card, the post-office
  finder and the focus-prop scroll logic are all removed; the page now
  carries only the booking types with their in-app rate calculators and
  the rate reference sources.
- New business/SendDesk.tsx — the Send Checker's own page with its own
  services: a rules-focused header ("Send Checker — can I post it, and
  how?", SEND RULES · NOT PRICES badge), the SendChecker item list and
  prohibited list, the international "what's live in 2026" card (moved
  from the rates page), and the post-office finder reworded to "Cleared
  to send? Find your post office". No calculators live here.
- SendChecker.tsx: internal card header de-duplicated — it now reads
  "The item list & the prohibited list" instead of repeating the page
  title.
- BookingsDesk.tsx: the items tool now mounts <SendDesk />; the header
  comment and subtitle describe four tools with four clearly different
  services; no focus prop remains anywhere.
- Tests updated and extended: BookingsDesk.test.ts gained a
  "splits the services" lock (rates page has no SendChecker /
  PostOfficeLookup / INTL constants; send desk has no quoteBooking /
  DESK_ROWS) plus separation locks in BookingRateFinder.test.ts and
  AdvisorJourneyRestore.test.ts (the office finder now sits in the send
  desk after the item rules). Full suite 321/321 green, tsc clean,
  eslint clean, production build clean.
- Runtime verification (production server + agent-browser at 390x844 +
  VLM on both pages): Booking Rates shows only booking types with
  working calculators (Letter opens, weight entry and instant rate
  confirmed); Send Checker shows only the rules — verdict chips, item
  expansion (Cash route note opens), international 2026 card (live and
  withdrawn services, PIB source), and the office finder opens its
  lookup. Customs Desk and Delivery Clock untouched and working. Zero
  horizontal overflow, zero console/page errors. VLM confirms the two
  pages read as clearly different services.
- Committed 91d4a61 and pushed to main. Live on dak-360.vercel.app:
  both pages verified in-browser — rates page has Letter Card / eMO and
  no rule lists or office finder; send page has the rules and no
  calculators.

Stage Summary:
- Article & Bookings now has four genuinely separate tools: Booking
  Rates prices (booking types + calculators), Send Checker rules (item
  list, prohibited list, sending abroad 2026, post-office finder),
  Customs Desk paperwork and the Delivery Clock — no two tools share a
  screen anymore.
- Next in queue: await the user's mobile review of the split.

---
Task ID: 36
Agent: Super Z (main agent)
Task: User reported (1) Find post office not working and (2) the rate
finder buried too deep — wanted features named the way everyone knows
them ("Bookings" and such) and the tool cards shown as a vertical list
(column format), not a card grid.

Work Log:
- Diagnosed the Find-post-office failure: PostOfficeLookup fetched
  /api/v1/external/pincode + /geocode, which vercel.json rewrote to the
  Go backend on Render's free tier. That backend sleeps after 15 idle
  minutes, so cold starts hung the fetch and the feature showed
  "failed to fetch". The upstream providers themselves were fine.
- NEW native routes src/app/api/pincode/route.ts + /api/geocode/route.ts
  (nodejs runtime): thin wrappers over the existing shared lib
  (lookupPincode / lookupPostOfficeByName / geocode -> api.postalpincode.in
  + Nominatim, server-side UA + 24 h/1 h caches). Response shapes match
  what the client always consumed; geocode misses answer a soft
  "not_found" so only the map is skipped.
- PostOfficeLookup rewired to /api/pincode + /api/geocode with friendlier
  failure copy ("tap Search again"); vercel.json's Render rewrite removed
  (nothing else used /api/v1); DeveloperConsole API list now advertises
  the native routes.
- Bookings promoted to a TOP-LEVEL section: page.tsx gains the "bookings"
  SectionId + nav item (icon Send) and renders business/BookingsDesk
  directly; the desk dropped its onBack prop ("All booking tools" is its
  own back road). Booking Rates is now sidebar -> Bookings -> rates — one
  list tap instead of Business -> desk -> tool.
- Everyday names: sidebar "Pincode Finder" -> "Find Post Office" (page
  header too), the desk titled simply "Bookings — Post a letter or
  parcel". Business keeps its four money-side tools (insurance, savings,
  advisory, ippb) — bookings removed from its FEATURES and from the
  dashboard's business rows.
- List format everywhere tools are chosen: BookingsDesk home, Business
  home and both DashboardHome sections rebuilt from multi-column card
  grids into single-column full-width rows (gradient icon left, bold
  name + one-line plain-English description, chevron right).
- Landing: quick actions now lead with "Check postage rates" (-> bookings)
  and "Find a post office" (-> pincode); hero copy names Bookings and
  Find Post Office; workspace count stat 8 -> 9.
- Tests: new PostOfficeApi.test.ts (6 locks — native routes exist, wrap
  the lib, lookup calls /api/pincode + /api/geocode with no /api/v1, no
  Render rewrite in vercel.json, console advertises native routes);
  FeatureRestructure / BookingsDesk / BusinessProductNavigation /
  DashboardHome locks updated for the top-level bookings section, the
  rename and the list format. 328/328 green, tsc clean, eslint clean,
  production build clean (new routes visible in the route table).
- Runtime verification (production server + agent-browser at 390x844 +
  VLM): native route 110001 -> 21 offices (name search "Connaught" also
  works), geocode returns coordinates, OSM map renders on select; live
  search 560001 in the Send Desk finder -> 10 offices; sidebar reads
  Dashboard/Academy/Bookings/Business/Find Post Office/Barcode Finder/
  Notifications/Calculators/DAK AI/Settings; Booking Rates opens with
  the Letter calculator live (100 g -> Rs 25); dashboard + business +
  bookings all render as clean vertical rows; landing chips navigate
  correctly; zero horizontal overflow, zero console/page errors; VLM
  confirms all screenshots clean.
- Committed 7c7a985 and pushed to main. LIVE on dak-360.vercel.app:
  /api/pincode?q=411001 returns 8 offices (Pune), the "Check postage
  rates" chip lands on the Bookings list, and the live Find Post Office
  search returns all 21 offices for 110001 with no errors.

Stage Summary:
- Find Post Office works again — and permanently: the lookup now runs
  inside the app on Vercel's own serverless runtime, so there is no
  sleeping backend in the path anymore.
- Bookings is a first-class section under its everyday name; its rate
  finder is one tap off the sidebar; every tool menu is a vertical list
  of full-width named rows.
- Next in queue: await the user's mobile review of the new names and
  lists.

---
Task ID: 36
Agent: Super Z (main)
Task: PLI page — move the DOB / sum-assured / frequency checker out of the dark
hero band into its own separate card, built from small cards (user request).

Work Log:
- PostalInsuranceIntelligence.tsx: the dark gradient HERO BAND now keeps only
  the family identity block (Hindi title, since-year, origin note) and the
  heritage MetricBanner — zero inputs live on the dark surface anymore.
- New "DOB CHECK CARD" sits directly below the hero: one light
  rounded-3xl bg-card with a ClipboardCheck header ("Check premiums for your
  age") and THREE small bordered cards (rounded-2xl bg-muted/50): Date of
  Birth (typed DD-MM-YYYY entry + calendar toggle + reset), Sum assured to
  price (1L/2L/5L/10L/20L + custom ₹), Premium frequency
  (Monthly/Quarterly/Half-yr/Annual). Stacked on mobile, 3-column on lg.
- Active SA/frequency chips are now driven by the family accent via inline
  backgroundColor (saffron #C2410C for PLI, green #15803D for RPLI) with
  white text; inactive chips are quiet light buttons. All controls restyled
  from white-on-dark to light theme (bg-background inputs, muted hints,
  amber-700 error, placeholder:text-muted-foreground).
- Result block moved WITH the inputs: HeroRing renamed CheckRing and
  re-toned for light (track rgba(0,0,0,0.08), muted-foreground labels,
  deeper ring gradients #f59e0b->#d97706 / #10b981->#059669); cheapest
  premium block + verdict chips re-toned (emerald-700 / amber-700).
- Tests: PostalInsuranceRedesign gains a 4-lock "DOB check card" describe
  (hero->check->switcher order, exactly 3 small cards, light controls +
  accent chips + helper sentence, results inside the same card) and updated
  hero-readability/DOB-sizing locks (now prove text-white/70 and
  white-on-white controls are fully gone); journey suite re-locks the
  frequency label and CheckRing. 332/332 green, tsc clean, eslint clean,
  production build clean.
- Runtime verification (prod server + agent-browser 390x844 + VLM): hero
  shows identity+stats only; check card renders 3 small cards; typing
  15071999 formats to 15-07-1999 and lights the rings (age 27, 5 of 6
  schemes, ₹871/month, 5 green + 1 amber verdict chip) INSIDE the check
  card; RPLI toggle flips chips to green; zero horizontal overflow, zero
  console/page errors; VLM confirms clean layout and contrast.
- Committed 9cf18eb, pushed to main. LIVE on dak-360.vercel.app verified:
  check card present with 3 small cards, hero intact, live DOB typing
  works end-to-end with rings + verdicts and no errors.

Stage Summary:
- The PLI checker is now a standalone, obvious card: dark hero = identity,
  light check card = DOB + sum assured + frequency as small cards with
  results appearing right inside it.
- Next in queue: await user's mobile review; older pending ideas
  (article/bookings service split) remain parked.

---
Task ID: 37
Agent: Super Z (main)
Task: "Provide for each thing proper back option" — every tool and hidden
section gets a proper, always-reachable back control.

Work Log:
- Audit found two classes of trouble: (1) Bookings / Business / Academy /
  Calculators had back breadcrumbs only at the TOP of the page — they
  scrolled out of sight on long tool pages (PLI alone scrolls ~3000px);
  (2) the hidden sections (Circular Intelligence, Postal Calendar,
  Developer Console) had NO back at all — they are not in the sidebar.
- New shared component BackBar.tsx: a sticky full-bleed back row. It pins
  flush under the app header using negative top/margin offsets that cancel
  the scroll container's p-4/lg:p-6 padding (-top-4 lg:-top-6 -mx-4
  lg:-mx-6 — same proven pattern as the Academy chapter reader's sticky
  bar), translucent bg + backdrop-blur, back button with aria-label, room
  for the current tool's icon + name.
- Applied: BookingsDesk tools ("All booking tools" + tool icon/name),
  BusinessWorkspace tools ("All tools" + tool icon/name), CalculatorsHub
  active calculator ("Back to all calculators" + calc name), Academy
  non-picker views ("All exams" / "Exam home" — vague fallback "Exam"
  renamed; chapter lessons excluded because the reader keeps its own
  sticky reading bar, so no double bar), CircularIntelligence +
  PostalCalendar ("Dashboard" via new onBack prop), DeveloperConsole
  ("Settings" via its onClose prop, on BOTH the login gate and the
  post-login body).
- page.tsx wires the hidden-section back roads:
  DeveloperConsole onClose -> settings, CircularIntelligence onBack ->
  dashboard, PostalCalendar onBack -> dashboard.
- IppbDesk's redundant static back row retired (the workspace BackBar
  provides the same road) and its onBack prop removed.
- Tests: new BackNavigation.test.ts (9 locks) covering the flush-pin
  class pattern, all four tool-list bars, the academy view logic, the
  hidden-section wiring and both dev-console bars; BusinessProductNavigation
  and HealthCoverGuide locks updated for <IppbDesk />. 341/341 green,
  tsc clean, eslint clean, production build clean.
- Runtime verified at 390x844 (local prod + live): PLI deep-scrolled ->
  bar flush at the header edge (48px) and full 390px wide; back click
  returns to the tool list; Booking Rates, RD Calculator, syllabus sheet,
  Calendar card and Dev Console login all show the pinned back road;
  chapter view shows exactly ONE sticky bar (the reader's); zero
  console/page errors; VLM confirms clean rendering on both Business and
  Calendar screenshots.
- Committed 55414a5 and pushed to main. LIVE on dak-360.vercel.app
  verified: the PLI tool deep-scrolled shows the pinned "All tools" bar,
  click returns to the Business list, no errors.

Stage Summary:
- Every "thing" in the app now has a proper back option that never
  scrolls away: tools return to their lists, hidden sections return to
  Dashboard/Settings, and chapters keep their dedicated reading bar.
- Next in queue: await user's mobile review of the pinned back bars;
  parked: article/bookings service split idea.

---
Task ID: 38
Agent: Super Z (main)
Task: Savings Schemes — the "SAVINGS ONLY" intro text stacked as a narrow
vertical column on phones; make it a full-width horizontal paragraph on every
screen, and apply best reading typography to the study material.

Work Log:
- Diagnosis: the header was one flex row (icon + text block + the
  Schemes/Compare/Claims switcher with shrink-0, ~212px wide). On a 390px
  phone the intro paragraph was squeezed into a ~130px column beside it, so
  it read as a tall 1-3-words-per-line stack.
- Fix: header row is now flex flex-wrap (icon + title + badge, then the
  switcher drops to its own left-aligned row on phones via sm:ml-auto), and
  the "Tap a scheme" intro moved BELOW the row as a full-width paragraph on
  every screen — 332px wide on a 390px phone, 91px tall (~5 lines).
- Study-reading typography across the savings rulebook: reading text moved
  from 10px/16px to 11px with relaxed leading — 1.65 for paragraphs (intro,
  scheme overviews, IPPB overview, SB interest note) and 1.6 for list lines
  (who-can-open / what-to-bring / claim-route folds, DOB verdicts, IPPB cap
  note, counter FAQ) with stronger ink (foreground/85 paragraphs, /75 FAQ
  instead of muted). Fine print (9px hints, captions, empty states) kept.
- Tests: 2 new locks in SavingsSchemeIntelligence.test.ts (full-width
  paragraph pattern + study typography counts 4x leading-[1.65] / 6x
  leading-[1.6]). 343/343 green, tsc clean, eslint clean, prod build clean.
- Runtime verified at 390x844 local prod: header order = title row ->
  switcher row -> full-width paragraph (geometry measured); SCSS row
  expanded — readable text, no overlap/overflow (VLM confirmed both);
  Compare view renders 10-row table; desktop 1280px keeps the switcher
  inline right with a 950px paragraph; zero console/page errors.
- Committed e8cea33 and pushed to main. LIVE on dak-360.vercel.app
  verified in-browser: intro paragraph measures 332px wide, 11px /
  18.15px line-height, foreground/80 ink.

Stage Summary:
- The Savings intro now reads as a proper horizontal paragraph on phones,
  and all study text on the page (overviews, rule folds, verdicts, FAQ)
  uses the relaxed 11px reading style.
- Next in queue: await user's mobile review; parked: article/bookings
  service split idea.
