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
