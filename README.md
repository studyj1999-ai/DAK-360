# DAK 360 — India Post Knowledge & Learning App

A production-ready study companion and counter-assistant for **India Post** staff, exam aspirants (MTS, Postman, PA/SA, GDS) and customers — every rate, rule and scheme in one place, verified against official sources.

## What's inside

| Module | Contents |
|---|---|
| **Rate Book** | Domestic tariff (Schedule I, Post Office Regulations 2024) · Speed Post documents (effective 01.10.2025) · 24/48 Speed Post · India Post Parcel & Speed Post Parcel zonal tariffs (S.O. 4241(E), effective 01.08.2026) · Last Mile · VAS fees · remittance · international |
| **Small Savings** | All 9 POSB schemes (SB, TD, RD, NSC, KVP, MIS, SCSS, SSA, MSSC) with Q3 FY 2026-27 rates, rules and calculators |
| **IPPB** | Complete India Post Payments Bank module — accounts, doorstep banking, services, charges |
| **PLI / RPLI** | All 6 policies, FY 2026-27 bonus rates, eligibility, claims process, maturity estimator |
| **Products** | The full India Post catalogue — mail, parcels, international, business, financial, citizen services |
| **Academy** | 17 study manuals across 4 subjects, mapped to 3 exam tracks |
| **DAK AI** | Chat assistant grounded on the same verified knowledge base — it cannot quote rates that aren't in the book |
| **Practice** | 62 PYQ-style drills with explanations |

## Architecture

```
src/
├── server/knowledge/     # THE KNOWLEDGE BRAIN (backend, server-only)
│   ├── mail.ts           #   domestic tariff, Speed Post, VAS, remittance
│   ├── parcels.ts        #   parcel tariffs, zones, discounts, service standards
│   ├── savings.ts        #   POSB schemes & rates
│   ├── ippb.ts           #   IPPB module
│   ├── pli.ts            #   PLI/RPLI policies & bonus
│   ├── products.ts       #   product catalogue
│   ├── rules.ts          #   Acts, Regulations, prohibited items, grievance
│   ├── study.ts          #   study chapters
│   ├── quiz.ts           #   question bank
│   ├── brain.ts          #   DAK AI grounding prompt builder
│   └── index.ts          #   assembler → KnowledgeBase
├── app/api/knowledge/    # GET /api/knowledge — serves the brain as JSON
├── app/api/ai/           # DAK AI endpoint (grounded on the brain)
└── components/dak/       # frontend views (fetch from the API — no data in client)
```

**One source of truth:** every fact lives in the backend knowledge folder. The API, the UI and DAK AI all read from it — edit a module once and the whole app updates.

## Data integrity

- Tariffs cross-verified against the official India Post tariff pages, Gazette notifications (S.O. 4241(E) dated 31.07.2026; No. 4256 dated 25.09.2025) and PIB releases.
- Knowledge base version: **2.1.0** (see `meta.version` — the client auto-invalidates its cache when this bumps).
- Sources for every rate are linked in-app (India Post, PIB, IPPB, PLI portal).

## Getting started

```bash
bun install
bun run db:push     # create the SQLite database (Prisma)
bun run dev         # http://localhost:3000
```

## Stack

Next.js 16 (App Router) · TypeScript 5 · Tailwind CSS 4 · shadcn/ui · Prisma (SQLite) · Framer Motion

---

*Educational reference. For authoritative current rates always confirm at [indiapost.gov.in](https://www.indiapost.gov.in).*
