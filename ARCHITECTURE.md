# DAK 360 — Architecture Guide

DAK 360 is a modern, offline-capable postal knowledge, services, and exam learning platform for Department of Posts (India Post) personnel and aspirants. This guide outlines the system architecture across the Next.js frontend, shared domain components, and the FastAPI backend service.

---

## 1. High-Level Architecture Overview

```
                          ┌──────────────────────────────────────┐
                          │         Client (Browser / PWA)       │
                          └──────────────────┬───────────────────┘
                                             │ HTTPS / JSON
                                             ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             Next.js 16 Web Application                           │
│                                                                                  │
│  ┌───────────────────────┐  ┌─────────────────────────┐  ┌───────────────────┐  │
│  │     App Shell &       │  │    Shared UI & DakOS     │  │  Next.js API      │  │
│  │   Desktop Container   │  │   Domain Components      │  │  Edge / Node      │  │
│  │ (DakOSDesktop/Landing)│  │ (Academy, Calcs, Search) │  │  Routes (/api/*)  │  │
│  └───────────┬───────────┘  └────────────┬────────────┘  └─────────┬─────────┘  │
│              │                           │                         │            │
│              └───────────────────────────┼─────────────────────────┘            │
│                                          ▼                                      │
│                         ┌──────────────────────────────────┐                    │
│                         │   Static Knowledge & Tariffs     │                    │
│                         │ (src/data/*, src/server/knowl/*) │                    │
│                         └────────────────┬─────────────────┘                    │
└──────────────────────────────────────────┼──────────────────────────────────────┘
                                           │ HTTP / REST
                                           ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                            FastAPI Backend Service                               │
│                                 (backend/)                                       │
│                                                                                  │
│  ┌───────────────────────┐  ┌─────────────────────────┐  ┌───────────────────┐  │
│  │    Tariff & Postage   │  │   POSB Scheme Intel     │  │  Official Syllabus│  │
│  │    Calculation Engine │  │   & Interest Slabs      │  │  & Paper Mapping  │  │
│  │ (/api/v1/tariffs,calc)│  │  (/api/v1/schemes)      │  │  (/api/v1/syllabus)│ │
│  └───────────────────────┘  └─────────────────────────┘  └───────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Next.js Frontend Application (`src/app`)

Built with **Next.js 16 (App Router)**, **React 19**, and **Tailwind CSS v4**:

* **Root Layout & Metadata (`src/app/layout.tsx`)**: Configures standard fonts, viewport responsiveness, theme providers (`next-themes`), and PWA meta tags (`manifest.json`, Apple touch icons, theme colors `#0A1F44`).
* **Interactive App Shell (`src/app/page.tsx`)**: Renders the responsive desktop environment (`DakOSDesktop`), landing view (`DakOSLanding`), or dashboard home (`DashboardHome`). State is preserved in memory with persistent tab switching.
* **Internal API Routes (`src/app/api/`)**:
  * `/api/ai` & `/api/study-assistant`: Clause-grounded query pipeline backed by the postal knowledge base.
  * `/api/knowledge/query` & `/api/knowledge/ingest`: Full-text & vector similarity search over official manuals.
  * `/api/pincode` & `/api/geocode`: PIN code lookup and circular distance calculator for speed post / parcel slabs.
  * `/api/official-orders`: Circulars and Directorate notifications tracking.

---

## 3. Shared Components & Modules (`src/components/dakos`)

The domain interface is organized into modular components under `src/components/dakos`:

### 3.1 Academy Learning System
* **`AcademyView.tsx`**: Main study portal organized strictly around the official syllabus (Paper I & Paper II).
* **`AcademyChapterReader.tsx`**: Responsive reader with synchronized page-shift controls, auto-hiding HUD, clause badges, and mobile-friendly responsive card views for tables and matrices.
* **`academySections/`**: 45 modular chapter files containing syllabus-mapped rules, visual comparison matrices, statutory vaults, and multi-circle solved questions.
* **`ChapterDiagrams.tsx`**: SVG infographics (administrative hierarchy, mail flow, prohibited articles) using high-contrast navy, teal, and slate color palettes.

### 3.2 Postal Operations & Calculators
* **`PostalCalculators.tsx`**: Combined suite for Inland Letters, Book Packets, Speed Post, Parcels, and Customs fees.
* **`postalCalculator.ts` & `bookingRates.ts`**: Pure calculation logic adhering to official Directorate tariff orders.
* **`ArticleTrackingModal.tsx`**: Article barcode validation with direct deep links to the official India Post tracking portal.
* **`PincodeDirectory.tsx`**: Searchable offline/online PIN code directory.

### 3.3 Savings & Insurance Intelligence
* **`SavingsSchemeIntelligence.tsx`**: Compares Post Office Savings Bank (POSB) schemes (SB, RD, TD, MIS, SCSS, PPF, SSA, KVP, NSC) with real-time interest calculators.
* **`src/data/pli.ts` & `src/data/posb.ts`**: Sourced policy rules, max sum assured, surrender values, and eligibility criteria.

### 3.4 Search & UI Primitives
* **`GlobalSearch.tsx`**: Instant command palette (`Cmd+K`) searching across chapters, schemes, rates, and forms.
* **`src/components/ui/`**: Accessible, unstyled primitives based on Radix UI (dialogs, tabs, popovers, tooltips).

---

## 4. FastAPI Backend Service (`backend/`)

The Python backend delivers high-performance rate calculations, statutory rule lookups, and machine-learning readiness:

* **Entrypoint (`backend/main.py`)**:
  * Built with **FastAPI** and **Pydantic v2** validation.
  * Configured with CORS middleware for frontend communication.
* **Endpoints**:
  * `GET /health`: Health-check endpoint for container orchestration.
  * `GET /api/v1/tariffs`: Master tariff tables for domestic mail services.
  * `POST /api/v1/calculate-postage`: Exact calculation of base tariff, distance slab surcharge, registration fee, insurance, and GST.
  * `GET /api/v1/schemes`: Comprehensive POSB interest rates and rules.
  * `GET /api/v1/syllabus`: Structured syllabus breakdown for MTS, Postman, Mail Guard, and Postal Assistant exams.
* **Containerization (`backend/Dockerfile`)**:
  * Lightweight `python:3.11-slim` image running Uvicorn.
  * Integrated in `docker-compose.yml` for unified local development alongside Next.js.
  * Pre-configured in `render.yaml` for zero-maintenance cloud deployment.

---

## 5. Sourced Data & Knowledge Architecture (`src/data/`)

All postal data in DAK 360 is grounded in official public manuals and gazette notifications:

* **`academyLibrary.ts`**: Master catalogue of official books:
  * Post Office Guide Part I (Rules relating to the Inland Post)
  * Postal Manual Volume V (Definitions & Dispatching Rules)
  * Postal Manual Volume VI Part III (Postman & Delivery Operations)
  * Postal Manual Volume VII (Railway Mail Service)
  * POSB CBS Manual (2026 Edition)
* **`src/server/knowledge/`**: Structured knowledge chunks with clause-level provenance metadata for zero-hallucination AI search and question answering.

---

## 6. Development & Build Commands

```bash
# Frontend Development (Bun)
bun install
bun run dev           # Start Next.js dev server (localhost:3000)
bun run build         # Production build & static generation
bunx tsc --noEmit     # TypeScript type-safety check

# Backend Development (Python)
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Containerized Run (Docker Compose)
docker-compose up --build
```
