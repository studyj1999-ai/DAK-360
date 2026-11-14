# DAK 360 — Postal Knowledge, Services & Learning

### Postal Knowledge, Services & Learning

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Go](https://img.shields.io/badge/Go-1.22-00ADD8?logo=go)](https://go.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-336791?logo=postgresql)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-blue?logo=tailwindcss)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Multi--stage-2496ED?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**Live**: [dak-360.vercel.app](https://dak-360.vercel.app) | **API (current working host)**: [dak-os-backend.onrender.com](https://dak-os-backend.onrender.com)

---

## Overview

**DAK 360** is a complete Postal Knowledge, Services & Learning platform built for India Post employees, aspirants, trainers, and administrators. It transforms scattered postal knowledge into searchable, explainable, intelligent digital infrastructure — with a production-deployed Go backend, PostgreSQL database, and Next.js frontend, all running for **$0/month**.

This is **not** just an exam website. This is **not** a PDF repository. This is one platform for the whole postal world — rules, products, claims, exams and daily operations.

### Developer

**Shankar Jadhav** — Sole developer, architect, and designer. Conceived, designed, and built from scratch.

---

## Deployment Architecture ($0/month)

```
GitHub (push to main)
    |
    +---> Vercel (auto-deploy) ---> Next.js 16 PWA Frontend
    |                               dak-360.vercel.app
    |
    +---> Render (auto-deploy) ---> Go Backend (Docker, ~15MB image)
    |                               dak-os-backend.onrender.com
    |                                    |
    |                                    +---> Supabase PostgreSQL (Connection Pooler :6543)
    |                                         db.xxx.supabase.co
    |
Total cost: $0/month (Vercel free + Render free + Supabase free 500MB)
```

- **Vercel** proxies all `/api/v1/*` requests to the Go backend via `vercel.json` rewrites
- **Render** builds the Go backend from a multi-stage Dockerfile (golang:1.22-alpine → alpine:3.20)
- **Supabase** provides managed PostgreSQL with connection pooling on port 6543

---

## Tech Stack

### Frontend (Vercel)
| Technology | Purpose |
|-----------|---------|
| Next.js 16 | App Router, Turbopack, standalone output |
| TypeScript 5 | Strict mode, type safety |
| Tailwind CSS 4 | Custom India Post theme |
| shadcn/ui | 50+ UI components (new-york style) |
| Framer Motion | Animations and page transitions |
| Recharts | Data visualization (area, pie, bar charts) |
| Lucide React | Icon system |

### Backend (Render)
| Technology | Purpose |
|-----------|---------|
| Go 1.22 | Core language |
| Gin | HTTP framework, routing, middleware |
| sqlx | Type-safe PostgreSQL queries |
| Zap | Structured JSON logging |
| golang-jwt | Stateless JWT authentication |
| Docker | Multi-stage build (~15MB final image) |

### Database (Supabase)
| Technology | Purpose |
|-----------|---------|
| PostgreSQL 16 | Persistent storage (free 500MB) |
| Connection Pooler | Port 6543 for managed connections |
| SSL/TLS | All connections encrypted |

### AI & External APIs
| Service | Purpose |
|---------|---------|
| ZAI (GLM-4.5) | Primary AI — DAK Mitra chat assistant |
| OpenRouter (Llama 3.1 8B) | Fallback AI when ZAI is unavailable |
| India Post Pincode API | 1.55 lakh post offices lookup |
| Open-Meteo | Weather data (no API key) |
| Nominatim / OSM | Geocoding (place to coordinates) |
| Nager.Date | Indian public holidays |
| Razorpay | IFSC bank branch lookup |
| Frankfurter | Forex exchange rates |

---

## 6 Core Systems

| # | System | Description |
|---|--------|-------------|
| 1 | **DAK Assistant** | Unified AI chat with 3-layer RAG fallback (AI → Knowledge Base → Live Web), action routing (rule, circular, exam, learning, advisory, comparison) |
| 2 | **Knowledge Engine** | Semantic search across 12 manuals, 10 rules, 74 sections with source citations and relevance scoring |
| 3 | **Exam Intelligence** | 8 exams (MTS, Postman/Mail Guard, PA/SA, IP, PS Group B, AAO, ASP) with PYQ repository, mock tests, topic analytics, question intelligence |
| 4 | **Learning Engine** | AI study planner, flashcards with spaced repetition, AI tutor with weak topic detection, study tips |
| 5 | **Circular Intelligence** | AI-powered circular ingestion pipeline (OCR → extract → summarize → detect changes → link to rules) |
| 6 | **Analytics Engine** | Role-aware KPIs with Recharts visualizations for AI usage, difficulty distribution, exam coverage |

### Extended Modules

| # | Module | Description |
|---|--------|-------------|
| 7 | **Products & Services Hub** | 12 products (SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PLI, RPLI, IPPB, Postal) with 7-tab detail |
| 8 | **Financial Intelligence** | Calculators with year-by-year projections, 46 quarters of historical rates, scheme comparison |
| 9 | **Postal Advisory Intelligence** | Customer profiling → AI scheme recommendation → visual growth simulator |
| 10 | **Claim Intelligence** | 15 claim procedures across 8 products with eligibility validation |
| 11 | **Knowledge Graph** | Interactive SVG graph with 58 nodes, 55 edges, 9 entity types |
| 12 | **Admin Control Center** | 6-tab admin panel (overview, users, governance, audit, AI config, health) |

---

## API Endpoints (Go Backend — 13 routes)

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/api/v1/health` | Health check (DB connectivity + uptime) | No |
| POST | `/api/v1/auth/login` | Admin login (password → OTP) | No |
| POST | `/api/v1/auth/verify` | Verify OTP → JWT token | No |
| GET | `/api/v1/auth/me` | Get current authenticated user | JWT |
| POST | `/api/v1/chat` | DAK AI chat (3-layer RAG fallback) | No |
| POST | `/api/v1/knowledge/query` | Search knowledge layer (PostgreSQL ILIKE) | No |
| GET | `/api/v1/knowledge/live` | Live web search via Z.ai | No |
| POST | `/api/v1/knowledge/ingest` | Upload PDF to knowledge layer (admin) | JWT + Admin |
| GET | `/api/v1/external/pincode` | India Post pincode / post office lookup | No |
| GET | `/api/v1/external/weather` | Weather by place or coordinates | No |
| GET | `/api/v1/external/geocode` | Geocoding (place name ↔ lat/lon) | No |
| GET | `/api/v1/external/holidays` | Indian public holidays by year | No |
| GET | `/api/v1/external/ifsc` | Bank branch details by IFSC code | No |
| GET | `/api/v1/calculators/postage` | India Post postage calculator | No |

All endpoints are accessible from the frontend at `dak-360.vercel.app/api/v1/*` via Vercel rewrites.

---

## Project Structure

```
DAK 360/
├── backend-go/                        # Go backend (Gin + PostgreSQL)
│   ├── cmd/server/main.go             # Entry point with graceful shutdown
│   ├── internal/
│   │   ├── config/config.go           # Environment configuration (envconfig)
│   │   ├── database/postgres.go       # PostgreSQL connection, migrations, helpers
│   │   ├── handlers/
│   │   │   ├── handlers.go            # Health, Auth (login/verify/me), Chat (RAG)
│   │   │   └── external_handlers.go   # Pincode, Weather, Geocode, Holidays, IFSC, Knowledge, Calculator
│   │   ├── services/
│   │   │   ├── ai_service.go          # OpenAI GPT integration, 3-layer fallback
│   │   │   └── external_apis.go       # 6 free external APIs (pincode, weather, geocode, holidays, IFSC, forex)
│   │   ├── models/models.go           # Request/response data structures
│   │   ├── middleware/middleware.go    # CORS, JWT auth, rate limit, structured logging, recovery
│   │   ├── routes/router.go           # Gin router (13 endpoints)
│   │   └── utils/utils.go             # JWT, password hashing, OTP, string utilities
│   ├── Dockerfile                     # Multi-stage build (~15MB image)
│   ├── docker-compose.yml             # Local dev: Go + PostgreSQL + Redis
│   ├── render.yaml                    # Render deployment config
│   └── go.mod                         # Go 1.22 module
│
├── src/                               # Next.js 16 frontend
│   ├── app/
│   │   ├── layout.tsx                 # Root layout (DAK 360 metadata, PWA)
│   │   ├── page.tsx                   # Main shell (role-based nav, XP, streak)
│   │   ├── globals.css                # India Post red-orange theme
│   │   └── api/                       # Next.js API routes (legacy + proxy)
│   ├── components/
│   │   ├── dakos/                     # 35+ core application components
│   │   └── ui/                        # 38 shadcn/ui components
│   ├── data/                          # 11 data files (exams, products, claims, materials, rates)
│   ├── hooks/                         # Custom React hooks
│   └── lib/                           # Utilities, external API helpers, auth
│
├── knowledge/                         # 22 pre-chunked RAG documents
│   ├── manuals/                       # Postal Manual Volumes I-VII
│   ├── postal-guides/                 # PO Guide Parts I/II
│   ├── circulars/                     # Postal circulars
│   └── examinations/                  # Past exam papers with answer keys
│
├── vercel.json                        # Vercel deployment (rewrites /api/v1/* to Render)
├── render.yaml                        # Root Render deployment config
├── next.config.ts                     # Next.js config (standalone output)
└── package.json                       # Frontend dependencies
```

---

## Platform Stats

| Metric | Count |
|--------|-------|
| Go Backend API Endpoints | 13 |
| Next.js Frontend Components | 35+ (dakos) + 38 (ui) |
| Frontend Data Files | 11 (exams, products, claims, materials, rates) |
| Knowledge Base Documents | 22 (manuals, guides, circulars, exams) |
| Postal Products Covered | 24 |
| Claim Procedures | 15 |
| Exams Covered | 8 |
| Knowledge Graph Nodes | 58 |
| Knowledge Graph Edges | 55 |
| Historical Interest Rate Quarters | 47 (FY16 Q1 — FY27 Q3) |
| Docker Image Size | ~15MB (multi-stage alpine) |
| Total Lines of Code | 26,000+ |

---

## Docker's Role in DAK 360

Docker is **actively used** in DAK 360 for both deployments — the Go backend on Render and the Next.js app itself:

- **Multi-stage Dockerfile**: Builds from `golang:1.22-alpine` (compile stage) to `alpine:3.20` (runtime), producing a ~15MB final image — no build tools, no source code, just the compiled binary and CA certificates.
- **Render Deployment**: Render's free tier natively supports Docker. Every push to `main` triggers Render to build the Docker image and deploy it as a web service on port 10000.
- **Local Development**: `docker-compose.yml` spins up PostgreSQL 16 and Redis 7 alongside the Go backend for local development with full dependency parity.
- **Portability**: The Docker image is fully portable — it can run on any Docker host, any cloud provider, or any orchestrator without code changes.

```dockerfile
# Simplified Dockerfile structure (Go backend)
FROM golang:1.22-alpine AS builder    # Compile Go binary
FROM alpine:3.20                      # Minimal runtime (~15MB)
COPY --from=builder /app/server /server
EXPOSE 10000
CMD ["/server"]
```

### The Next.js app ships its own Dockerfile too

The repo root carries a production multi-stage Dockerfile for this Next.js 16 app
(standalone output, bun install from `bun.lock`, Node 20 runtime, healthcheck on `/`):

```bash
# Build and run the whole app in Docker
docker build -t dak360 .
docker run -p 3000:3000 --env-file .env dak360

# Or with docker compose (reads .env automatically)
docker compose up --build
```

`render.yaml` in the repo root provisions this same Dockerfile as a Render web
service, and `vercel.json` configures the Vercel deployment (framework:
nextjs, `bun install --frozen-lockfile`, Mumbai region, PWA cache headers).
All secrets (`DAKOS_ADMIN_PASSWORD`, `DAKOS_AUTH_SALT`, OTP gateway keys) are
set from the dashboards — `.env` is git-ignored; `.env.example` is the template.

## Kubernetes: Future Consideration

Kubernetes is **not currently used** in the DAK 360 deployment. The current $0/month stack (Vercel + Render + Supabase) is sufficient for development and early production use. Kubernetes would become relevant in a future scaling phase:

- **When to adopt K8s**: When you need always-on backends (Render free tier auto-sleeps), horizontal auto-scaling, or multi-region deployment.
- **The Docker image is already K8s-ready**: Since the Go backend is containerized with a multi-stage Dockerfile, creating Kubernetes manifests (Deployment, Service, Ingress) would be straightforward — no code changes needed.
- **What K8s would add**: Pod auto-scaling, rolling zero-downtime deployments, self-healing, service mesh, and the ability to run on any cloud (AWS EKS, GKE, DigitalOcean Kubernetes).
- **Current recommendation**: Stick with the $0/month stack. Add a cron job (cron-job.org) to ping the health endpoint every 10 minutes to prevent Render from sleeping. Revisit K8s when you have consistent traffic.

---

## Free AI Keys — No Payment Needed

DAK AI works **100% free** with any of these API keys. No credit card required for any of them. The app tries them in order — **Gemini → Groq → OpenRouter** — and each one answers with a real AI model.

### Option 1 — Google Gemini (recommended: best free quality)
1. Open **https://aistudio.google.com/apikey** on your phone and sign in with your Google account.
2. Tap **Create API key** → copy it (no credit card asked).
3. Vercel → your **DAK-360** project → **Settings → Environment Variables**.
4. Add: **Name:** `GEMINI_API_KEY`, **Value:** your key, **Environments:** tick all three.
5. **Deployments → latest → ⋯ → Redeploy** (new env vars only apply after a redeploy).
6. Verify: open **https://dak-360.vercel.app/api/ai-status?ping=true** → `"ping": { "ok": true }` means your free Gemini key is live.

Free limits: ~250 chat requests/day on `gemini-2.5-flash`, ~1000/day on `gemini-2.5-flash-lite` (the fallback chain switches automatically when a quota runs out). That is enough for hundreds of study questions every day.

### Option 2 — Groq (fastest replies)
Same Vercel steps with **`GROQ_API_KEY`**, key from **https://console.groq.com/keys** (free signup).

### Option 3 — OpenRouter free models
Same Vercel steps with **`OPENROUTER_API_KEY`**, key from **https://openrouter.ai/keys** (~50 free requests/day on a new account).

**Tip:** you can add ALL of them. DAK AI automatically uses the first key that works and silently switches when a daily free quota runs out. The paid GLM key (`ZAI_API_KEY`) stays first in the chain and starts working again automatically if you ever recharge it — no code change needed.

---

## Enable DAK AI (GLM API Key — paid option) — How To

DAK AI can also run on the **GLM** model family from **Z.ai** (pay-as-you-go, needs account balance). The backend code is already wired — you only need to add one environment variable. The key stays 100% on the server (Vercel), never in the browser, so it is safe. Prefer not to pay? Use the **free Gemini key** above instead.

### Step 1 — Get your GLM API key (2 minutes)
1. Open **https://z.ai** and sign up / log in.
2. Go to the API console: **https://z.ai/manage-apikey/apikey-list**
3. Click **Create API Key**, copy the key (it looks like `xxxxxxxx.xxxxxxxxxxxx`).

### Step 2 — Add the key on Vercel (dak360.com)
1. Vercel dashboard → your **DAK-360** project.
2. **Settings → Environment Variables**.
3. Add a new variable:
   - **Name:** `ZAI_API_KEY`
   - **Value:** your copied key
   - **Environments:** tick all three (Production, Preview, Development).
4. Optional extras (sensible defaults already built in, override only if needed):
   - `ZAI_MODEL` — default `glm-4.6` (current flagship). Use `glm-4.5-air` for a cheaper/lighter option.
   - `OPENROUTER_API_KEY` — free backup AI layer from https://openrouter.ai/keys

### Step 3 — Redeploy (required!)
Environment variables only apply **after** a redeploy:
Vercel → **Deployments → latest → ⋯ menu → Redeploy**.

### Step 4 — Verify the key is live
Open this URL in any browser (phone is fine):

```
https://dak360.com/api/ai-status?ping=true
```

- `"ping": { "ok": true }` → your GLM key works. DAK AI now answers with GLM-4.6.
- `"ping": { "ok": false }` → check the reason; usually the key was copied incompletely or the Z.ai account has zero balance.
- `/api/ai-status` (without `?ping=true`) → free config check, no tokens spent.

The app NEVER breaks without a key: the fallback chain is **GLM (Z.ai key) → Gemini (free) → Groq (free) → OpenRouter (free) → built-in knowledge bank**, so DAK AI always answers something.

### Local development
```bash
cp .env.example .env.local   # then fill GEMINI_API_KEY="your-free-key" (and/or ZAI_API_KEY)
npm run dev
```

---

## Quick Start

### Prerequisites
- Go 1.22+ (for backend)
- Node.js 20+ / Bun (for frontend)
- Docker (for local PostgreSQL)

### Backend (Go)

```bash
cd backend-go

# Start PostgreSQL locally
docker-compose up -d postgres redis

# Set environment variables
export DB_HOST=localhost DB_PORT=5432 DB_USER=postgres DB_PASSWORD=postgres DB_NAME=postgres DB_SSL_MODE=disable
export JWT_SECRET=dev-secret-change-in-production
export ZAI_API_KEY=your-key

# Run the backend
go run cmd/server/main.go
# Backend: http://localhost:10000
```

### Frontend (Next.js)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Frontend: http://localhost:3000
# API calls to /api/v1/* are proxied to the Go backend
```

---

## User Roles

| Role | Description | Access |
|------|-------------|--------|
| Aspirant | Exam candidate | Exams, Learning, Assistant, Analytics, Products, Finance, Claims, Graph |
| Employee | Working postal staff | Knowledge, Circulars, Products, Finance, Advisory, Claims, Assistant, Graph |
| Trainer | Training academy staff | Exams, Learning, Analytics, Content creation, Advisory |
| Administrator | System governor | Admin panel, Analytics, Circulars, Knowledge, Governance |
| Knowledge Manager | Content curator | Circulars, Knowledge, Graph, Content management |

---

## Current Interest Rates (Q3 FY27 — Oct to Dec 2026)

| Scheme | Rate | Compounding |
|--------|------|-------------|
| Savings Bank | 4.0% p.a. | Yearly |
| RD (5-year) | 6.7% p.a. | Quarterly |
| TD (1/2/3/5-year) | 6.9-7.5% p.a. | Quarterly |
| MIS | 7.4% p.a. | Monthly payout |
| SCSS | 8.2% p.a. | Quarterly payout |
| NSC | 7.7% p.a. | Semi-annual |
| KVP | 7.5% p.a. | Yearly (doubles in 115 months) |
| SSA (SSY) | 8.2% p.a. | Yearly |
| PPF | 7.1% p.a. | Yearly |

---

## License

This project is developed by **Shankar Jadhav** as an independent, ambitious project.

All postal rules, manual references, circular numbers, and exam patterns cited in this platform are publicly available factual information from the Department of Posts, Government of India, used here for educational and exam-preparation purposes.

DAK 360 is not affiliated with, endorsed by, or officially connected to the Department of Posts, Government of India, or any of its subsidiaries.

---

## Author

**Shankar Jadhav** — Developer & Architect, Creator of DAK 360
GitHub: [@studyj1999-ai](https://github.com/studyj1999-ai)

---

*Built with ambition by Shankar Jadhav · (c) 2026*

---

## November 2026 Knowledge Update (S.O. 4241(E))

The verified rate book now carries the **01.08.2026 parcel tariff revision** end-to-end:

| Addition | Where it lives |
|---|---|
| **Speed Post Parcel retail slabs** — ₹28/₹76/₹82/₹90 (≤500 g) up to ₹174/₹361/₹539/₹686 (4–5 kg), additional kg ₹35/₹60/₹95/₹120 | Booking Rate Finder → Speed Post Parcel |
| **Service Standards (booking → delivery)** — Local 1–2 · Metro–Metro 1–3 · State Capital to State Capital 1–4 · Same State 1–4 · Rest of the Country 4–5 days; Branch Offices +1 day; the three official definitions of "Local" | Booking Rate Finder → Service Standards card |
| **Walk-in customer discounts** — 5% on ₹2,000–₹1,00,000 daily revenue, 10% above ₹1,00,000 (same sender's address) | Booking Rate Finder → Discounts card |
| **Contractual discount structure** — 5–15% credit / 7–17% advance by monthly revenue slabs | Booking Rate Finder → Discounts card (expandable) |
| **Speed Post Parcel product entry** — Regulation 99 merchandise declaration, ₹5 lakh insurance, 35 kg cap, compensation rules | Products catalogue |
| **2 new PYQ-style drills** — Metro–Metro service standard · permitted live creatures (bees, leeches, silkworms) | Academy → PYQ bank |

All parcel-family screens cite S.O. 4241(E), Gazette dated 31.07.2026. GST is stated as applicable over all parcel tariffs.

### Pre-publish audit (12 November 2026)

| Addition | Where it lives |
|---|---|
| **Products & Services — official website, word by word** — 9 new chapters (Letter · Letter Card/Post Card/Book Post · Literature for Blind/Periodical/Newspaper/Gyan Post · India Post Parcel Retail & Last Mile · Speed Post Document & Parcel · Contractual & Logistics Post · 24/48 Speed Post · Domestic Tariff & Money Order · International Mail & Retail Post) | Academy → Official Website book |
| **Speed Post Document full tariff** — 3 slabs × 6 distance bands (₹19/₹47 up to 50 g; ₹24–₹77 for 51–250 g; ₹28–₹93 for 251–500 g) with a 6-band distance picker | Booking Rate Finder → Speed Post Document |
| **Gyan Post extended to 5 kg** — seven slabs ₹20/₹25/₹35/₹50/₹65/₹80/₹100 (300 g minimum), replacing the old 500 g cap | Booking Rate Finder → Gyan Post |
| **eMO ceiling corrected to ₹10,000** — per the official Money Remittance Services page (was ₹5,000) | Booking Rate Finder → eMO |
| **Rate reconciliation** — KVP 7.5%, TD headline 7.5%, RD 6.7%, SSY 8.2%, PLI bonus 80/75/70 (RPLI 75/70/65), RPLI max SA ₹5 lakh, registration fee ₹5 (GST extra), parcel ceiling 35 kg, SB Order 09/2026 labels | Rates & products data layer |
| **14 spelling fixes** — circle names in video classes (Gujarat, Rajasthan, West Bengal, Karnataka, Uttar Pradesh, North East, Tamil Nadu), Mahila Samman, PM CARES | Academy video classes |
| **Academy reader decluttered** — "Why this topic exists" and "In plain words" fillers removed; simple professional tint scheme | Academy chapter reader |
| **Developer Console credentials** — password + salt now flow from environment variables (.env locally, dashboards on Vercel/Render) | Settings → Developer |
