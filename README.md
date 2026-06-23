# DAK OS — Postal Intelligence & Learning Operating System

### The Digital Brain of India Post

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-teal?logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-blue?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## Overview

**DAK OS** is an independent, ambitious project — a complete Postal Intelligence Operating System built for India Post employees, aspirants, trainers, and administrators. It transforms scattered postal knowledge into searchable, explainable, intelligent digital infrastructure.

This is **not** an exam website. This is **not** a PDF repository. This is **not** a notes portal. This is a complete operating system for postal knowledge.

### Developer

**Shankar Jadhav** — Sole developer, architect, and designer. Conceived, designed, and built from scratch.

---

## What's Inside

### 6 Core Systems

| # | System | Description |
|---|--------|-------------|
| 1 | **DAK Assistant** | Unified AI chat interface with action routing (rule, circular, exam, learning, advisory, comparison) powered by GLM-4 |
| 2 | **Knowledge Engine** | Semantic search across 12 manuals, 10 rules, and all sections with source citations and relevance scoring |
| 3 | **Exam Intelligence** | 8 exams (MTS, Postman/Mail Guard, PA/SA, IP, PS Group B, AAO, ASP) with PYQ repository, mock tests, topic analytics, question intelligence, and study materials |
| 4 | **Learning Engine** | AI study planner, flashcards with spaced repetition, AI tutor with weak topic detection, study tips |
| 5 | **Circular Intelligence** | AI-powered circular ingestion pipeline (OCR → extract → summarize → detect changes → link to rules) with impact analysis |
| 6 | **Analytics Engine** | Role-aware KPIs with Recharts visualizations (area, pie, bar charts) for AI usage, difficulty distribution, exam coverage, topic analytics, system health |

### Extended Modules

| # | Module | Description |
|---|--------|-------------|
| 7 | **Products & Services Hub** | 12 products (SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PLI, RPLI, IPPB, Postal) with 7-tab detail (overview, eligibility, documents, rates, claim process, FAQs, references) |
| 8 | **Financial Intelligence** | Advanced calculators with year-by-year growth projections, 46 quarters of historical interest rates (2015-2026), scheme comparison engine |
| 9 | **Postal Advisory Intelligence** | Customer profiling → AI scheme recommendation → visual growth simulator → customer-friendly explanation generator |
| 10 | **Claim Intelligence** | 15 claim procedures across 8 products with eligibility validation, document checklists, process timelines, forms, and related circulars |
| 11 | **Knowledge Graph** | Interactive SVG graph explorer with 58 nodes and 55 edges across 9 entity types (Manual, Rule, Circular, Topic, Question, Exam, Product, Claim, Notification) and 12 relationship types |
| 12 | **Admin Control Center** | 6-tab admin panel (overview, users & roles, content governance, audit logs, AI configuration, system health) |

### Question Intelligence Engine

Every question is AI-scored on 4 dimensions (0-100):
- **Difficulty Score** — how hard for an average aspirant
- **Frequency Score** — how often asked in past exams
- **Importance Score** — strategic importance for exam success
- **Exam Probability** — AI-predicted probability of appearing in next exam

Each question links to its **source rule** and **source circular** for full traceability. AI rescoring is triggered when new circulars arrive, with full audit trail.

---

## Platform Stats

| Metric | Count |
|--------|-------|
| Total Questions (with AI intelligence scores) | 60 |
| Exams Covered | 8 |
| Postal Products | 12 |
| Claim Procedures | 15 |
| Flashcards | 30 |
| Study Tips | 20 |
| Study Materials (extracted from real notes) | 4 (112K+ characters) |
| Knowledge Graph Nodes | 58 |
| Knowledge Graph Edges | 55 |
| Historical Interest Rate Quarters | 46 (2015-2026) |
| Postal Manuals | 12 |
| Postal Rules | 10 |
| Circulars with Impact Analysis | 7 |
| User Roles | 5 (+ Super Admin) |
| Prisma Models | 21 |
| API Routes | 6 |
| React Components | 18 |
| Total Lines of Code | 26,000+ |

---

## Tech Stack

### Frontend
- **Next.js 16** (App Router, Turbopack)
- **TypeScript 5** (strict mode)
- **Tailwind CSS 4** (custom India Post theme)
- **shadcn/ui** (50+ components)
- **Framer Motion** (animations & transitions)
- **Recharts** (data visualization)
- **Lucide React** (icon system)

### Backend & Data
- **Prisma ORM** (21 models, SQLite → PostgreSQL ready)
- **Next.js API Routes** (serverless endpoints)
- **z-ai-web-dev-sdk** (GLM-4 AI backend — DAK Mitra assistant)

### AI & Intelligence
- **GLM-4 (Z.ai)** — DAK Mitra AI assistant with action routing
- **Question Intelligence** — AI-computed difficulty/frequency/importance/probability scores
- **Advisory Engine** — Customer profiling + scheme recommendation
- **Projection Engine** — Year-by-year growth calculations with proper compounding

### Planned (Production)
- PostgreSQL, Qdrant (vector DB), Neo4j (graph DB)
- Elasticsearch, Redis, MinIO
- Docker + Kubernetes, GitHub Actions CI/CD

---

## Project Structure

```
dak-os/
├── prisma/
│   └── schema.prisma                    # 21 Prisma models
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── study-assistant/         # DAK Mitra AI endpoint
│   │   │   ├── question-intelligence/   # Intelligence analytics + AI rescoring
│   │   │   └── advisory/recommend/      # AI scheme recommendation
│   │   ├── layout.tsx                   # Root layout
│   │   ├── page.tsx                     # Main shell — role-based nav, XP, streak
│   │   └── globals.css                  # India Post theme
│   ├── data/
│   │   ├── dakOSData.ts                 # Core data: exams, questions, manuals, rules, circulars, graph
│   │   ├── productsData.ts              # 12 products + historical rates + projection engine
│   │   ├── claimIntelligenceData.ts     # 15 claim procedures
│   │   └── studyMaterialsData.ts        # Extracted study notes (112K+ chars)
│   ├── components/
│   │   └── dakos/                       # 18 modular components
│   │       ├── DashboardHome.tsx        # Role-aware dashboard
│   │       ├── DakAssistant.tsx         # AI chat (System 1)
│   │       ├── KnowledgeEngine.tsx      # Semantic search (System 2)
│   │       ├── ExamIntelligence.tsx     # Exams, PYQ, mock, analytics, intelligence, materials
│   │       ├── LearningEngine.tsx       # Planner, flashcards, tutor, tips
│   │       ├── CircularIntelligence.tsx # Circular ingestion pipeline
│   │       ├── AnalyticsEngine.tsx      # Charts & insights
│   │       ├── ProductsServicesHub.tsx  # 12 products with 7-tab detail
│   │       ├── FinancialIntelligence.tsx# Calculators, historical rates, comparison
│   │       ├── PostalAdvisoryIntelligence.tsx # Customer profiling & recommendations
│   │       ├── ClaimIntelligence.tsx    # Claim procedures & eligibility validation
│   │       ├── KnowledgeGraphExplorer.tsx# Interactive SVG graph
│   │       ├── QuestionIntelligence.tsx # AI scoring & audit trail
│   │       ├── StudyMaterials.tsx       # Topic-wise study notes reader
│   │       ├── AdminControlCenter.tsx   # Admin panel
│   │       ├── SettingsPage.tsx         # About, developer, credits
│   │       └── RoleSwitcher.tsx         # 5-role switcher
│   └── components/ui/                   # shadcn/ui components
├── prisma/schema.prisma                 # 21 models (User, Question, Manual, Rule, Circular, etc.)
├── package.json
└── README.md
```

---

## User Roles

| Role | Icon | Description | Access |
|------|------|-------------|--------|
| Aspirant | 🎓 | Exam candidate | Exams, Learning, Assistant, Analytics, Products, Finance, Claims, Graph |
| Employee | 🩺 | Working postal staff | Knowledge, Circulars, Products, Finance, Advisory, Claims, Assistant, Graph |
| Trainer | 👩‍🏫 | Training academy staff | Exams, Learning, Analytics, Content creation, Advisory |
| Administrator | 🏛️ | System governor | Admin panel, Analytics, Circulars, Knowledge, Governance |
| Knowledge Manager | 📚 | Content curator | Circulars, Knowledge, Graph, Content management |

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/dak-os.git
cd dak-os

# Install dependencies
bun install

# Set up the database
bun run db:push

# Start the development server
bun run dev

# Open http://localhost:3000
```

### Environment Variables

```env
DATABASE_URL="file:./db/custom.db"
# For production (PostgreSQL):
# DATABASE_URL="postgresql://user:password@localhost:5432/dak_os"
```

---

## Key Features

### AI-Powered DAK Mitra Assistant
- One chat interface for all queries
- Action routing: rule, circular, exam, learning, advisory, comparison, historical, calculator
- Source-cited responses with manual/circular references
- Role-aware responses (Aspirant gets exam-focused, Employee gets operational)

### Question Intelligence
- 4 AI-computed scores per question (0-100 each)
- Source traceability: every question links to source rule + source circular
- AI rescoring triggered by new circulars (with full audit trail)
- Top-N ranking by combined intelligence score
- Per-exam, per-circle, per-topic intelligence matrices

### Financial Intelligence
- Year-by-year growth projection with proper compounding (quarterly for RD/TD, semi-annual for NSC, yearly for SSA/KVP)
- 46 quarters of historical interest rates (Q1 FY16 — Q1 FY27)
- Side-by-side scheme comparison (up to 5 schemes)
- Interest rate trend charts with multi-scheme overlay

### Postal Advisory Intelligence
- Customer profile form (age, goal, monthly investment, duration, risk tolerance, tax bracket, girl child, senior citizen)
- Rule-based scheme recommendation engine with match scores
- Visual growth simulator comparing top 3 schemes
- AI-generated customer-friendly explanation (postal employees can read directly to customers)

### Claim Intelligence
- 15 claim procedures across 8 products (SB, RD, TD, MIS, NSC, KVP, PLI, RPLI)
- Interactive eligibility validation with real-time feedback
- Document checklists with required/optional badges
- Step-by-step process with duration and responsible party
- Forms with form numbers (PLI-41, SB-7A, NC-Discharge, etc.)

### Knowledge Graph
- 58 nodes across 9 entity types
- 55 edges with 12 relationship types
- Interactive SVG visualization with zoom/pan
- Filter by entity type
- Click any node to explore relationships
- Color-coded by type and relationship

### Study Materials (from real notes)
- Extracted from 210-page user-uploaded notes PDF (335K+ characters)
- Organized by topic: Postal Manual Vol VI, PO Guide Part I, Savings Schemes, PLI/RPLI
- Searchable content with expandable reader
- Source attribution for each material

---

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/study-assistant` | POST | DAK Mitra AI chat with action routing |
| `/api/question-intelligence` | GET | Aggregate intelligence analytics (matrix, circles, topics, logs) |
| `/api/question-intelligence/rescore` | POST | AI-powered rescoring of a question (GLM-4) |
| `/api/question-intelligence/[id]` | GET | Full intelligence profile for a single question |
| `/api/advisory/recommend` | POST | AI-powered customer-friendly explanation generator |

---

## Database Schema

21 Prisma models including:
- User, UserRole (6 enum values), Permission, RolePermission
- Manual, Rule, Circular, Notification
- Exam, Subject, Topic, Question (with intelligence fields)
- MockTest, MockAttempt, StudyPlan, Bookmark
- KnowledgeNode, KnowledgeEdge (12 relation types)
- AIConversation, AuditLog, SchemeConfig
- QuestionIntelligenceLog (audit trail for AI scoring changes)

---

## Current Interest Rates (Q1 FY27 — April-June 2026)

| Scheme | Rate | Compounding |
|--------|------|-------------|
| Savings Bank | 4.0% p.a. | Yearly |
| RD (5-year) | 6.8% p.a. | Quarterly |
| TD (1/2/3/5-year) | 7.0-7.6% p.a. | Quarterly |
| MIS | 7.5% p.a. | Monthly payout |
| SCSS | 8.2% p.a. | Quarterly payout |
| NSC | 7.7% p.a. | Semi-annual |
| KVP | 7.5% p.a. | Yearly (doubles in 115 months) |
| SSA (SSY) | 8.3% p.a. | Yearly |
| PPF | 7.1% p.a. | Yearly |

### PLI/RPLI Bonus 2025-26

| Policy | PLI (per ₹1000 SA) | RPLI (per ₹1000 SA) |
|--------|-------------------|-------------------|
| Whole Life Assurance (WLA) | ₹85 | ₹80 |
| Endowment Assurance (EA) | ₹80 | ₹75 |
| Anticipated Endowment (AEA) | ₹75 | ₹70 |

---

## License

This project is developed by **Shankar Jadhav** as an independent, ambitious project.

All postal rules, manual references, circular numbers, and exam patterns cited in this platform are publicly available factual information from the Department of Posts, Government of India, used here for educational and exam-preparation purposes.

DAK OS is not affiliated with, endorsed by, or officially connected to the Department of Posts, Government of India, or any of its subsidiaries.

---

## Author

**Shankar Jadhav**
Developer & Architect
Creator of DAK OS

> "DAK OS is my ambitious attempt to bring modern AI-powered infrastructure to India Post's knowledge ecosystem. Every line of code, every data model, every UI component was built with the belief that postal employees and aspirants deserve better tools. This is just the beginning."

---

## Acknowledgments

- **India Post** — for 170 years of postal service to the nation (est. 1854)
- **Postal Manuals** — PO Guide Part I & II, Postal Manual Volumes V-VIII
- **Department of Posts** — for publicly available circulars, notifications, and exam patterns
- **GLM-4 (Z.ai)** — for powering the DAK Mitra AI assistant

---

*Built with ambition by Shankar Jadhav · © 2026 · Jai Hind 🇮🇳*
