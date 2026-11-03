# Task 2-b — Rates & Financial Views (DAK 360)

**Agent:** 2-b (rates & financial views)
**Status:** ✅ Complete — ESLint clean (exit 0), `tsc --noEmit` clean for these files (only pre-existing errors in `examples/` + `skills/` remain project-wide)

## Files created (exactly 3, no other files touched)

1. `src/components/dak/views/RatesView.tsx` — `RatesView({ navigate, initialTab? })`
2. `src/components/dak/views/SavingsView.tsx` — `SavingsView({ navigate, initialSchemeId? })`
3. `src/components/dak/views/PliView.tsx` — `PliView({ navigate })`

All three wrap in `AppShell` (title/subtitle/onBack→dashboard), use the shared bits
(`ViewHeader, Card, Kicker, Pill, RateTable, Note, SourceLink, StatTile, InfoRow, fadeUp`),
shadcn components (`tabs, select, input, label, switch`), framer-motion, lucide icons,
gold `#F5C542` / red `#C8102E` on navy `#061029`. No blue/indigo primaries. All
buttons/inputs ≥44px. `'use client'` at top. Strict-safe TS, zero `any`, no unused imports.

## RatesView highlights
- 6 shadcn tabs (domestic | speed | parcel | vas | intl | calculators), sticky tab bar
  under the AppShell header (`sticky top-14`), `initialTab` validated against the tab
  list with fallback `'domestic'`.
- Domestic: per-item cards from `DOMESTIC_TARIFF` (Gyan Post included) with slab
  RateTables + notes, 2-col grid on lg.
- Speed Post: 7-column zone table from `SPEED_POST_DOCS` (caption "Effective 1 October
  2025 · GST extra"), facts card with InfoRows, features, gold discount highlight lines,
  VAS fee table.
- Parcel: zone chips, 4-table pill selector over `PARCEL_TABLES` (+ "Each additional kg"
  row from `addlPerKg`, caption "Effective 01.08.2026 … GST extra"), Last Mile card
  (intro + rules + 3-col table), discounts table, rules list.
- VAS: `VAS_DOMESTIC` table + `REMITTANCE` cards (name / max Pill / how).
- Intl: StatTile "219 destinations", weight/size limit lists, fees table, compensation
  list, note, SourceLink to official calculator.
- Calculators (interactive): postage calc (product Select: Letter/Book Post/Speed Post +
  weight Input + conditional Speed zone Select → `letterPostage/bookPostage/speedPostDoc`,
  red warn box when >500 g "book as parcel product"); parcel calc (table/zone Selects +
  weight → `parcelRate`, warn box >20 kg); VAS minis (insurance → `insuranceFee`, COD →
  `codFee`); cross-link button → `{ name: 'savings' }`.
- Footer: all `RATE_SOURCES` as SourceLinks.

## SavingsView highlights
- Full POSB rate card (`POSB_RATE_TABLE`, caption "Rates for Q3 FY 2026-27 — unchanged
  since 1 April 2021").
- Scheme explorer grid (short Pill, name, headline, rate big gold, tenure w/ icon);
  click selects; selected card gets gold border/glow; `aria-pressed` on all cards.
- Detail panel (keyed motion.div, animates on switch): InfoRows (rate, tenure, min, max,
  who, interest, tax), features + rules lists, `goodToKnow` as `Note` with auto tone
  (`exam` if text mentions exam/examiner/MCQ/aspirant, else `trick`).
- Per-scheme mini calculator (`SchemeCalc`, remounts per scheme): td (amount + tenure
  Select 1/2/3/5 → 6.9/7.0/7.1/7.5 → `tdMaturity`), nsc (`nscMaturity`), kvp (doubles in
  115 months via `KVP_MONTHS`), mis (`misMonthly`), scss (`scssQuarterly`), ppf & ssa
  (`ppfProjection`/`ssaProjection` total + interest), rd (`rdMaturity(120, 6.7)`),
  sb (4% yearly preview). Results as gold strip with `inr()`, inputs `inputMode="decimal"`.
- Footer cites `POSB_SOURCE` (rates + rules provenance).

## PliView highlights
- Header sub = `PLI_INTRO.history` truncated at a word boundary (~195 chars).
- PLI vs RPLI strip: two cards with StatTiles (1884/₹50 L/6 plans vs 1995/₹10 L/6 plans),
  blurbs from `PLI_INTRO.admin` / `rpliHistory`.
- Plans: segmented PLI|RPLI control (aria-pressed) → policy card grid (name + hindiName,
  plan Pill, entryAge/maxSa/term InfoRows, bonus in gold box, features list), animated
  re-mount on family switch.
- Bonus card: `PLI_BONUS_TABLE.pli` + `.rpli` RateTables (head Plan/Bonus rate) + note.
- Maturity estimator: SA / bonus-per-₹1,000 (default 52) / years inputs + enlarged
  44px-gold Switch for terminal bonus → `pliEstimate`; "Estimated maturity ≈ ₹X" strip +
  not-guaranteed caption.
- Eligibility: PLI list (+ pliMax/minSa InfoRows) vs RPLI list — the Aug 2026
  savings-account route is gold-highlighted with a "New route · 14 Aug 2026" Pill.
- Claims journey: 4 numbered step cards from `PLI_CLAIMS`.
- Operations: `PLI_OPERATIONS` in a 2-col list card.
- Exam facts: exam-tone tinted panel (border/bg `#F5C542`) with a gold Target icon per line.
- Footer SourceLink → https://pli.indiapost.gov.in/CustomerPortal/ ("PLI Customer Portal").

## Notes for other agents
- Dispatcher wiring (suggested): `view.name === 'rates'` → `<RatesView navigate={navigate}
  initialTab={view.tab} />`; `'savings'` → `<SavingsView navigate={navigate}
  initialSchemeId={view.schemeId} />`; `'pli'` → `<PliView navigate={navigate} />`.
- Valid `initialTab` values: domestic | speed | parcel | vas | intl | calculators
  (anything else falls back to domestic). Valid `initialSchemeId`: any `POSB_SCHEMES`
  id (sb, rd, td, nsc, kvp, mis, scss, ppf, ssa), falls back to first scheme.
- RatesView calculators tab includes a button that navigates to `{ name: 'savings' }`.
- shadcn Select/Trigger styling is explicitly overridden navy (content bg `#0B1B3F`)
  because the app runs without the `dark` class; same for gold active tab triggers.
