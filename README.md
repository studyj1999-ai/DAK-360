# DAK 360 — Postal Knowledge, Services & Learning Platform

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python)](https://www.python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-Installable-blueviolet?logo=pwa)](https://web.dev/progressive-web-apps/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**DAK 360** is an open, modern postal knowledge, operations, and exam learning platform built for Department of Posts (India Post) personnel, departmental exam aspirants (MTS, Postman, Mail Guard, Postal Assistant / Sorting Assistant), trainers, and citizens.

It consolidates scattered postal manuals, gazette notifications, tariff orders, and CBS guidelines into an intuitive, responsive digital operating environment (DakOS) with clause-level citations, accurate mathematical calculators, and a high-performance Python/FastAPI service.

---

## Key Features

### 1. Digital Postal Academy (Syllabus-First Learning)
- **Strict Syllabus Structure**: Organized by **Paper I** (Basic Postal Knowledge & General Studies) and **Paper II** (Operational Rules, Delivery & Foreign Post).
- **Primary Source Grounding**: Every rule and lesson directly cites official manuals:
  - *Post Office Guide Part I* (Clauses 1–399)
  - *Postal Manual Volume V* (Statutory Definitions & Dispatch Rules)
  - *Postal Manual Volume VI Part III* (Postman & Delivery Operations)
  - *Postal Manual Volume VII* (Railway Mail Service & Transit Mail)
  - *POSB CBS Manual* (Small Savings Schemes & Core Banking)
- **Advanced Chapter Reader**:
  - Non-clipping, responsive layout tailored for mobile and desktop screens.
  - Synchronized page-shift controls and an auto-fading HUD for distraction-free reading.
  - High-contrast SVG command-trees and infographics (administrative hierarchy, prohibited articles, mail processing cycle).
  - Multi-circle solved questions and explicit examiner traps to prevent common exam pitfalls.

### 2. Operational Postal Calculators
- **Domestic Mail & Speed Post**: Base tariffs, weight slabs, distance matrices (Local, D-1, D-2, National), registration fees, and GST calculations.
- **Parcels & Packets**: Weight limits (up to 4 kg for BOs, 20 kg for unregistered, 35 kg registered), dimensions, and packing conditions.
- **Value Payable (VP) & Insurance**: Value limits, insurance percentages, and claim eligibility rules.

### 3. POSB & Insurance Scheme Intelligence
- **Post Office Savings Bank (POSB)**: Interest calculations and rules for SB, RD, TD (1/2/3/5 yr), MIS, SCSS, PPF, SSA (Sukanya Samriddhi), KVP, and NSC.
- **Postal Life Insurance (PLI / RPLI)**: Surrender rules, loan allowances, bonus rates, and maturity projections.

### 4. PostGPT & Search Intelligence
- **Clause-Grounded Knowledge**: Instant answers backed by statutory manual references with zero hallucinations.
- **Global Command Search (`Cmd+K`)**: Rapid navigation across chapters, rules, tariff slabs, PIN codes, and forms.
- **PIN Code Directory**: Offline-first PIN code resolution and circle/division mapping.

---

## Architecture Overview

DAK 360 combines a **Next.js 16 PWA** frontend with a modular **FastAPI** backend service:

```
┌────────────────────────────────────────────────────────┐
│               Client Browser / Mobile PWA              │
└───────────────────────────┬────────────────────────────┘
                            │ HTTPS / REST
                            ▼
┌────────────────────────────────────────────────────────┐
│               Next.js 16 Web Application              │
│  - App Shell & Navigation (DakOSDesktop / Landing)     │
│  - Academy Reader & Infographics (ChapterDiagrams)     │
│  - Sourced Knowledge Bank (src/data/academySections)   │
│  - Edge API Routes for Search & Local Intelligence    │
└───────────────────────────┬────────────────────────────┘
                            │ HTTP / JSON
                            ▼
┌────────────────────────────────────────────────────────┐
│               FastAPI Python Service (backend/)        │
│  - Tariff & Surcharge Calculation Engine               │
│  - POSB Slabs & Scheme Intelligence Rules              │
│  - Structured Syllabus & Paper Navigation Endpoints    │
└────────────────────────────────────────────────────────┘
```

For detailed architectural diagrams, component boundaries, and data pipelines, see [**ARCHITECTURE.md**](./ARCHITECTURE.md).

---

## Tech Stack

- **Frontend**: Next.js 16 (Turbopack, App Router), React 19, TypeScript 5, Tailwind CSS v4, Lucide Icons, Framer Motion, Radix UI.
- **Backend**: Python 3.11+, FastAPI, Pydantic v2, Uvicorn.
- **Data & Knowledge**: Sourced TypeScript data models, vector search, official gazette records.
- **Styling & Theme**: Responsive mobile-first layout with dark/light theme support (`next-themes`) and India Post navy (`#0A1F44`) / gold accents.
- **Containerization & Deployment**: Docker multi-stage builds, Docker Compose, Render / Vercel cloud deployment.

---

## Repository Structure

```
.
├── ARCHITECTURE.md            # In-depth architectural specification
├── Dockerfile                 # Multi-stage production container build for Next.js
├── README.md                  # Project overview and run guide
├── backend/                   # Python FastAPI service
│   ├── Dockerfile             # Container configuration for Python backend
│   ├── main.py                # FastAPI routes (tariffs, schemes, syllabus)
│   └── requirements.txt       # Python dependencies (fastapi, uvicorn, pydantic)
├── docker-compose.yml         # Unified local dev environment (frontend + backend)
├── package.json               # Node.js dependencies and build scripts
├── public/                    # Static assets, branding, PWA icons, manifest.json
├── render.yaml                # Render deployment blueprint
├── scripts/                   # Auxiliary data extraction and verification scripts
└── src/
    ├── app/                   # Next.js 16 App Router (pages, layout, API routes)
    ├── components/
    │   ├── dakos/             # Core DakOS domain components (Academy, Calcs, Hubs)
    │   └── ui/                # Radix UI primitive design components
    ├── data/                  # Official sourced postal rules, schemes, and manuals
    │   └── academySections/   # 45 modular, syllabus-aligned chapter files
    ├── hooks/                 # Custom React state and viewport hooks
    ├── lib/                   # Utility helpers and calculation engines
    ├── server/                # Server-side knowledge grounding and search store
    └── types/                 # Shared TypeScript interfaces
```

---

## Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (recommended) or Node.js 20+
- [Python 3.11+](https://www.python.org/)

### 1. Run the Frontend (Next.js)

```bash
# Install dependencies
bun install

# Start local development server
bun run dev

# Open in browser: http://localhost:3000
```

To run a production build and type check:
```bash
bunx tsc --noEmit
bun run build
```

### 2. Run the Backend (FastAPI)

```bash
cd backend

# Create and activate virtual environment
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload --port 8000

# Open API documentation: http://localhost:8000/docs
```

### 3. Run with Docker Compose

To spin up both the Next.js frontend and FastAPI backend together:

```bash
docker-compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API & Interactive Docs: `http://localhost:8000/docs`

---

## FastAPI Backend Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Service health status |
| `GET` | `/api/v1/tariffs` | Master tariff tables for domestic postal services |
| `POST` | `/api/v1/calculate-postage` | Calculates postage, distance surcharge, insurance, and GST |
| `GET` | `/api/v1/schemes` | All POSB savings schemes and interest rates |
| `GET` | `/api/v1/schemes/{code}` | Specific savings scheme rules and limits (e.g. `SB`, `PPF`, `SSA`) |
| `GET` | `/api/v1/syllabus` | Structured Paper I & Paper II exam syllabus mapping |

---

## Author & Acknowledgements

**Shankar Jadhav** — Architect & Developer.

Built with dedication to India Post staff, rural postal employees (GDS), and departmental exam aspirants across all 23 Postal Circles.

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
