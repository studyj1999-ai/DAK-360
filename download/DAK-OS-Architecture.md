# DAK OS — Architecture & Delivery Document
**Postal Intelligence & Learning Operating System**
**Tagline: THE DIGITAL BRAIN OF INDIA POST**

---

## 1. VISION

Transform scattered postal knowledge into searchable, explainable, intelligent digital infrastructure — a unified platform serving aspirants, employees, trainers, administrators, and knowledge managers.

**Core Product Philosophy:**
- Every document should become intelligence
- Every circular should become knowledge
- Every question should become learning
- Every rule should become searchable
- Every answer should be traceable to source

This is **NOT** an exam website. This is **NOT** a PDF repository. This is a **Postal Intelligence Operating System**.

---

## 2. SYSTEM ARCHITECTURE (6 ENGINES)

### SYSTEM 1 — DAK ASSISTANT (Unified AI Interface)
- Single search box + chat interface
- Action routing: search / exam / rule / circular / learning / procedure
- Built on z-ai-web-dev-sdk with role-aware system prompt
- Capabilities: conversational search, exam support, rule assistance, circular assistance, learning assistance

### SYSTEM 2 — KNOWLEDGE ENGINE
- Semantic search across 12 manuals, 10 rules, all sections
- Source citation on every result (PO Guide sections, Rule IDs, Manual codes)
- Relevance scoring (0-100%)
- Filter by type: Manuals / Rules / Sections
- Modal detail view with full content + linked metadata

### SYSTEM 3 — EXAM INTELLIGENCE ENGINE
- 9 exams: MTS, Postman, Mail Guard, PA, SA, IP, PS Group B, AAO, ASP
- PYQ repository with full schema (exam, circle, year, difficulty, frequency/importance/probability scores)
- Topic weightage analysis with trend (up/stable/down)
- Mock test generator with timer, explanations, XP rewards
- Topic analytics across exam-topic coverage matrix

### SYSTEM 4 — LEARNING ENGINE
- AI Study Planner: target exam + weeks + hours/day → weighted plan
- Flashcards: 15 cards with spaced repetition (Got It / Review Later)
- AI Tutor: weak topic detection with personalized recommendations
- Study Tips: 10 expert tips filtered by category and exam

### SYSTEM 5 — CIRCULAR INTELLIGENCE ENGINE
- Upload PDF → AI pipeline (OCR → text extraction → chunking → embeddings → summary → impact analysis → graph linking)
- For each circular: AI summary, key changes, action required, affected rules, affected manuals
- Library view with category filter
- Demo simulation shows full pipeline stages

### SYSTEM 6 — ANALYTICS ENGINE
- Role-aware KPIs (different for Aspirant vs Admin)
- Charts: AI usage trend (area), difficulty distribution (pie), questions per exam (bar), subject coverage (bar), top circles (bar), system health
- Built with Recharts (Bar/Line/Area/Pie/Radial charts)
- Recent circular activity feed

### BONUS SYSTEMS
- **Postal Calculators Hub**: 11 calculators (RD, TD, MIS, SCSS, NSC, KVP, PPF, SSY, SB, PLI, RPLI) with real interest math
- **Knowledge Graph Explorer**: SVG-based interactive graph (32 nodes, 22 edges, 7 relationship types)
- **Admin Control Center**: Users, Content Governance, Audit Logs, AI Configuration, System Health

---

## 3. FOLDER STRUCTURE

```
DAK-OS/
├── backend-go/                        # Go backend (Gin + PostgreSQL + Clean Architecture)
│   ├── cmd/server/main.go             # Entry point with graceful shutdown
│   ├── internal/
│   │   ├── config/                    # Environment variable loading (envconfig)
│   │   ├── database/                  # PostgreSQL connection, auto-migrations, query helpers
│   │   ├── handlers/                  # HTTP handlers (health, auth, chat, external APIs, knowledge, calculator)
│   │   ├── services/                  # Business logic (AI with 3-layer fallback, 6 external APIs)
│   │   ├── models/                    # Request/response data structures
│   │   ├── middleware/                # CORS, JWT auth, rate limiting, structured logging, recovery
│   │   ├── routes/                    # Gin router setup (13 endpoints)
│   │   └── utils/                     # JWT, password hashing, OTP, string utilities
│   ├── Dockerfile                     # Multi-stage build (~15MB image)
│   ├── docker-compose.yml             # Local dev: Go + PostgreSQL 16 + Redis 7
│   ├── render.yaml                    # Render deployment config
│   └── go.mod                         # Go 1.22 module
├── src/                               # Next.js 16 frontend (Vercel)
│   ├── app/
│   │   ├── layout.tsx                 # Root layout (DAK OS metadata, PWA)
│   │   ├── page.tsx                   # Main shell with role-based nav, XP, streak
│   │   ├── globals.css                # India Post red-orange theme
│   │   └── api/                       # Next.js API routes (study-assistant, question-intelligence, etc.)
│   ├── components/
│   │   ├── dakos/                     # 35+ core application components
│   │   └── ui/                        # 38 shadcn/ui components
│   ├── data/                          # 11 data files (exams, products, claims, materials, rates)
│   ├── hooks/                         # Custom React hooks
│   └── lib/                           # Utilities, external API helpers, auth
├── knowledge/                         # 22 pre-chunked RAG documents
│   ├── manuals/                       # Postal Manual Volumes
│   ├── postal-guides/                 # PO Guide documents
│   ├── circulars/                     # Postal circulars
│   └── examinations/                  # Past exam papers with answer keys
├── prisma/                            # Legacy schema (kept for reference — NOT used in production)
├── vercel.json                        # Vercel deployment (rewrites /api/v1/* to Render)
├── render.yaml                        # Root Render deployment config
├── package.json                       # Frontend dependencies
└── README.md
```

---

## 4. DATABASE SCHEMA (Legacy Prisma Models — Reference Only)

> **Note**: The Prisma schema below was designed for a future full-featured database. The current production backend uses raw PostgreSQL via `sqlx` with auto-migrations. The Prisma schema is retained for reference and future implementation.

### Foundation
- **User** (id, employeeCode, email, phone, name, passwordHash, role, circle, region, division, office, cadre, xp, level, streak, lastVisit, isActive, isVerified, timestamps)
- **UserRole** enum: ASPIRANT | EMPLOYEE | TRAINER | ADMINISTRATOR | KNOWLEDGE_MANAGER | SUPER_ADMIN
- **Permission** (id, name, description)
- **RolePermission** (roleId, permissionId, role)

### Knowledge Universe
- **Manual** (code, title, shortTitle, description, category, volume, sections[JSON], relevance[JSON], sourceUrl)
- **Rule** (ruleNumber, title, manualId, content, summary, tags, relatedRuleIds)
- **Circular** (circularNo, title, issueDate, subject, category, circle, content, summary, impactAnalysis[JSON], fileUrl, uploadedById, relatedRules)
- **Notification** (title, body, category, priority, publishedAt, expiresAt, audience)

### Exam Intelligence
- **Exam** (code, name, fullName, description, eligibility, pattern[JSON], syllabus[JSON], salary, difficulty)
- **Subject** (name, exams[JSON])
- **Topic** (subjectId, name, description, weightage)
- **Question** (questionId, question, questionType, options[JSON], correctAnswer, explanation, referenceSource, sourceRuleId, sourceManualId, subjectId, topicId, examId, circle, year, difficulty, tags[JSON], language, frequencyScore, importanceScore, examProbability, similarQuestionIds, contributedById, isApproved)

### Learning Engine
- **MockTest** (title, examId, questionIds[JSON], duration, maxMarks, negativeMarking, isGenerated)
- **MockAttempt** (userId, mockTestId, answers[JSON], score, maxScore, accuracy, timeTaken, weakTopics[JSON])
- **StudyPlan** (userId, title, targetExam, startDate, endDate, dailyHours, milestones[JSON], progress, isActive)
- **Bookmark** (userId, questionId, manualId, circularId, note, tags)

### Knowledge Graph
- **KnowledgeNode** (type, refId, label, properties[JSON], manualId, ruleId, topicId, questionId)
- **KnowledgeEdge** (sourceId, targetId, relation, weight)
  - Relations: CONTAINS | REFERENCED_IN | APPEARS_IN | BELONGS_TO | UPDATES | RELATED_TO | SIMILAR_TO

### AI & Audit
- **AIConversation** (userId, title, messages[JSON], actionType, sourceCitations[JSON])
- **AuditLog** (userId, action, resource, resourceId, metadata[JSON], ipAddress, userAgent)
- **SchemeConfig** (code, name, interestRate, minAmount, maxAmount, minTenureMonths, maxTenureMonths, compounding, taxBenefit)

### Current Production Tables (PostgreSQL via sqlx)
- `knowledge_memory` — RAG knowledge entries (content, topic, summary, manual, source_url, metadata JSONB)
- `chat_history` — AI chat logs (user_role, user_message, ai_reply, action_type, ai_provider)
- `otp_store` — OTP records for admin authentication (identifier, otp, attempts, expires_at)
- `users` — User accounts (id, email, role, created_at, updated_at)

**Total Prisma models: 21 (reference only — not used in current production backend)**

---

## 5. API DESIGN

### Implemented (Next.js Route Handlers)
- `POST /api/study-assistant` — DAK Mitra AI chat
  - Request: `{ message: string, history: Message[], role: UserRole }`
  - Response: `{ reply: string, actionType: 'rule'|'circular'|'exam'|'learning'|'procedure'|'search'|'general', ts: number }`

### Implemented (Go Backend on Render — 13 endpoints)

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/api/v1/health` | Health check (DB + uptime) | No |
| POST | `/api/v1/auth/login` | Admin login (password → OTP) | No |
| POST | `/api/v1/auth/verify` | Verify OTP → JWT token | No |
| GET | `/api/v1/auth/me` | Get current authenticated user | JWT |
| POST | `/api/v1/chat` | DAK AI chat (3-layer RAG fallback) | No |
| POST | `/api/v1/knowledge/query` | Search knowledge layer | No |
| GET | `/api/v1/knowledge/live` | Live web search | No |
| POST | `/api/v1/knowledge/ingest` | Upload PDF to knowledge layer | JWT + Admin |
| GET | `/api/v1/external/pincode` | India Post pincode lookup | No |
| GET | `/api/v1/external/weather` | Weather by place/coordinates | No |
| GET | `/api/v1/external/geocode` | Geocoding | No |
| GET | `/api/v1/external/holidays` | Indian public holidays | No |
| GET | `/api/v1/external/ifsc` | Bank branch by IFSC code | No |
| GET | `/api/v1/calculators/postage` | Postage calculator | No |

### Planned (Future Expansion)
```
# Knowledge Engine (full-text search + vector search)
GET    /api/v1/knowledge/search?q=...&type=...&page=...
GET    /api/v1/manuals
GET    /api/v1/rules

# Circular Intelligence
GET    /api/v1/circulars
POST   /api/v1/circulars/upload
POST   /api/v1/circulars/:id/reprocess

# Exam Intelligence
GET    /api/v1/exams
GET    /api/v1/questions
POST   /api/v1/mock-tests/generate
POST   /api/v1/mock-tests/:id/attempt

# Learning Engine
GET    /api/v1/study-plans
POST   /api/v1/study-plans
GET    /api/v1/flashcards

# Knowledge Graph
GET    /api/v1/graph
GET    /api/v1/graph/node/:id

# Analytics
GET    /api/v1/analytics/overview
GET    /api/v1/analytics/exam/:code

# Admin
GET    /api/v1/admin/users
GET    /api/v1/admin/audit-logs
PATCH  /api/v1/admin/ai-config
```

---

## 6. KNOWLEDGE GRAPH DESIGN

### Nodes (7 types)
1. **Manual** — PO Guide I/II, Volumes V-VIII, IT Mod, FR-SR, SB Manual, PLI Rules, Mail Ops, Parcel Ops
2. **Rule** — Rule 38, FR 22-B, PO Guide I §127/§168/§195, CCS Pen. R.49, CCS Conduct R.5, SB R.7, MIS R.4, RD R.7
3. **Circular** — SB Order 17/2025, Estt. 12/2025, IT 23/2025, Mail 09/2025, TN/PLI/05/2025
4. **Topic** — Parcels, Registration, Pension, Savings Bank, MNOP, etc.
5. **Question** — DAK-Q-2025-0001 through 0020
6. **Exam** — MTS, Postman, MG, PA, SA, IP, PS_GROUP_B, AAO, ASP
7. **Notification** — exam/circular/training notifications

### Relationships (7 types)
- **CONTAINS** — Manual → Rule, Manual → Topic
- **REFERENCED_IN** — Rule → Circular
- **APPEARS_IN** — Rule → Question
- **BELONGS_TO** — Question → Topic, Question → Exam
- **UPDATES** — Circular → Rule
- **RELATED_TO** — Rule → Rule, Circular → Exam
- **SIMILAR_TO** — Question → Question

### Visual Explorer
- SVG-based, 32 sample nodes, 22 edges
- Concentric ring layout by node type (Manuals center, then Rules, Topics, Questions, Exams, Circulars)
- Color-coded by type, dashed lines for UPDATES relation
- Click node → side panel shows all relationships with relation type badges
- Filter by type, zoom controls (50%-200%)

---

## 7. UI/UX DESIGN SYSTEM

### Color Palette (India Post brand)
- **Primary**: Red-Orange (#dc2626 → #ea580c → #f59e0b gradient)
- **Background**: Warm off-white (oklch(0.99 0.005 30))
- **Card**: Pure white / dark mode slate
- **Accent**: Yellow (#fbbf24) for CTAs/highlights
- **Charts**: 8-color palette (red, orange, amber, yellow, rose, brown)

### Typography
- Sans: Geist Sans (variable, Latin)
- Mono: Geist Mono (for codes, IDs, dates)

### Components (shadcn/ui — 50+ components available)
- Cards, Badges, Buttons, Inputs, Labels, Progress, Tabs, Dialog, Dropdown, Tooltip, Toast, Sheet, Accordion, Avatar, etc.

### Layout Principles
- Sticky header with logo, XP/streak stats, notifications, role switcher, mobile toggle
- Desktop horizontal scrollable nav; mobile slide-out sheet
- Footer: brand, version, status indicator (sticky bottom)
- Max-width 1600px, responsive grid (2 cols mobile → 5 cols desktop)
- Framer Motion animations on section transitions, list items, modals

### Accessibility
- ARIA labels on icon buttons
- Semantic HTML (header, nav, main, footer, article, section)
- Keyboard navigable (tabindex, Escape closes modals)
- Color contrast meets WCAG AA

---

## 8. ADMIN PANEL DESIGN

6 tabs:
1. **Overview** — KPIs, top circles, AI engine stats, recent audit log
2. **Users & Roles** — Searchable user table with role/circle/cadre/XP/status + role distribution cards
3. **Content Governance** — Question approval queue (approve/reject), content stats
4. **Audit Logs** — Filterable trail (user, action, resource, timestamp)
5. **AI Configuration** — Model, temperature, max tokens, RAG settings, KB stats
6. **System Health** — API latency, uptime, error rate, sessions, infrastructure component status (Next.js, PostgreSQL, Qdrant, Neo4j, Elasticsearch, Redis, MinIO, Z.ai)

---

## 9. DEVELOPMENT ROADMAP (MVP → Production)

### Phase 1: MVP (DONE — current state)
- Next.js 16 shell with role-based access (5 roles)
- All 6 systems functional with seed data
- AI Assistant with action routing
- Knowledge graph visual explorer
- 11 calculators with real math
- Admin Control Center
- Prisma schema designed for future use (21 models, reference only)

### Phase 2: Go Backend Hardening (DONE — current production state)
- Go 1.22 backend with Gin framework and Clean Architecture
- PostgreSQL via Supabase (connection pooler on port 6543)
- JWT auth + role-based middleware
- 3-layer AI fallback chain (ZAI → OpenRouter → Knowledge Layer)
- 7 free external APIs (pincode, weather, geocode, holidays, IFSC, forex, web search)
- Docker multi-stage build (~15MB image) deployed on Render free tier
- Vercel rewrites proxy `/api/v1/*` to Render backend

### Phase 3: AI Infrastructure (4 weeks)
- Integrate Qdrant for vector search (replace mock search)
- Real embeddings via BGE-small-Indic
- Neo4j for knowledge graph storage
- Elasticsearch for full-text search
- Redis for caching AI responses

### Phase 4: Scale & Observability (4 weeks)
- Docker containerization
- Kubernetes deployment on AWS EKS
- GitHub Actions CI/CD
- Prometheus + Grafana monitoring
- Sentry error tracking
- ELK stack for logs

### Phase 5: Nationwide Rollout (8 weeks)
- Production integration
- Multi-tenant per-circle isolation
- Bulk user import from HRMS
- Training content localization (18 languages)
- Mobile-responsive PWA
- Offline-first DARPAN integration

---

## 10. PHASE-WISE IMPLEMENTATION

| Phase | Duration | Key Deliverable |
|-------|----------|----------------|
| 1. MVP | Done | Working demo on Next.js |
| 2. Go Backend | Done | Go 1.22 + Gin + PostgreSQL + JWT + Docker + Render deployment |
| 3. AI Infra | 4 wk | Qdrant + Neo4j + real embeddings |
| 4. Scale | 4 wk | K8s + CI/CD + monitoring |
| 5. Rollout | 8 wk | Production hardening, multi-tenant, PWA |
| **Total** | **5-6 months** | **Production-ready nationwide platform** |

---

## 11. DEPLOYMENT ARCHITECTURE

### Sandbox (current — $0/month production)
- Next.js 16 on Vercel (auto-deploy from GitHub)
- Go 1.22 backend on Render (Docker, free tier)
- PostgreSQL via Supabase (free 500MB, connection pooler port 6543)
- z-ai-web-dev-sdk for AI (server-side, GLM-4.5)

### Production (target — when scaling is needed)
```
[User Browser]
    ↓ HTTPS (Caddy / AWS ALB)
[Kubernetes Cluster - AWS EKS or DigitalOcean]
    ├── Next.js Frontend (3 replicas, autoscaled)
    ├── Go Backend (5 replicas, autoscaled)
    ├── PostgreSQL Aurora (multi-AZ) or managed PostgreSQL
    ├── Qdrant Vector DB (3-node cluster)
    ├── Neo4j Cluster (3 nodes)
    ├── Redis Cluster (3 nodes)
    └── Z.ai LLM Gateway
[Monitoring: Prometheus + Grafana + Sentry]
[CI/CD: GitHub Actions → Container Registry → K8s]
```

---

## 12. DOCKER SETUP

Docker is **actively used** in the current production deployment:

- **Multi-stage Dockerfile** (`backend-go/Dockerfile`): Builds from `golang:1.22-alpine` (compile) to `alpine:3.20` (runtime), producing a ~15MB final image.
- **Render deployment**: Render's free tier builds this Dockerfile on every push to `main` and runs it as a web service.
- **Local development** (`backend-go/docker-compose.yml`): Spins up PostgreSQL 16 + Redis 7 + Go backend for local dev.

```yaml
# docker-compose.yml (simplified)
services:
  postgres:
    image: postgres:16-alpine
    ports: ["5432:5432"]
    volumes: [postgres_data:/var/lib/postgresql/data]
  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
  backend:
    build: .
    ports: ["8080:8080"]
    depends_on: [postgres, redis]
volumes:
  postgres_data:
```

### Kubernetes: Future Consideration

Kubernetes is **not currently used**. The Docker image is already K8s-ready — when scaling is needed, creating Deployment/Service/Ingress manifests would require no code changes, only infrastructure configuration.

---

## 13. CI/CD SETUP (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy DAK OS
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run lint
      - run: npm run test
  build-push:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4
      - uses: aws-actions/amazon-ecr-login@v2
      - run: docker build -t dak-os:${{ github.sha }} .
      - run: docker push $ECR/dak-os:${{ github.sha }}
  deploy:
    needs: build-push
    runs-on: ubuntu-latest
    steps:
      - uses: aws-actions/configure-aws-credentials@v4
      - run: aws eks update-kubeconfig --name dak-os-prod
      - run: kubectl set image deployment/dak-os dak-os=$ECR/dak-os:${{ github.sha }}
      - run: kubectl rollout status deployment/dak-os
```

---

## 14. SECURITY ARCHITECTURE

### Authentication
- JWT-based with refresh tokens (15-min access + 7-day refresh)
- bcrypt password hashing
- Optional 2FA TOTP for admin roles

### Authorization (RBAC)
- 6 roles: ASPIRANT, EMPLOYEE, TRAINER, ADMINISTRATOR, KNOWLEDGE_MANAGER, SUPER_ADMIN
- Permission table: e.g., `questions.create`, `circulars.publish`, `users.role_change`
- Server-side enforcement on every API endpoint

### Data Protection
- All PII encrypted at rest (AES-256)
- TLS 1.3 in transit
- Audit log on every state-changing action
- GDPR/DPDP Act compliant (right to access, right to be forgotten)

### AI Safety
- Input sanitization (XSS, prompt injection)
- Output filtering (no PII leak in AI responses)
- Rate limiting (100 req/min per user)
- Source citation required for all factual claims

### Infrastructure
- WAF (AWS WAF) in front of ALB
- DDoS protection (AWS Shield)
- Secrets in AWS Secrets Manager (not env files)
- VPC isolation, private subnets for DBs

---

## 15. SCALING STRATEGY

### Horizontal Scaling
- Stateless API → autoscale on CPU/RPS (3-20 replicas)
- Read replicas for PostgreSQL (1 writer + 3 readers)
- Qdrant shard by `circle` (18 shards)
- Neo4j causal cluster (1 leader + 2 followers)
- Redis cluster (3 master + 3 replica)

### Caching Strategy
- L1: In-memory (LRU, 5 min TTL) — per-instance
- L2: Redis (1 hour TTL) — shared across instances
- L3: CDN (CloudFront) for static assets and immutable API responses
- Cache invalidation: event-driven via Redis pub/sub

### Performance Targets
| Metric | Target |
|--------|--------|
| API p50 latency | < 100ms |
| API p99 latency | < 500ms |
| AI response p95 | < 5s |
| Search p95 | < 200ms |
| Uptime SLA | 99.9% |
| Concurrent users | 50,000 |

---

## 16. PRODUCTION READINESS CHECKLIST

### Code Quality
- [x] TypeScript strict mode
- [x] ESLint passes (0 errors)
- [x] Prettier formatting
- [ ] 80%+ test coverage (target Phase 2)
- [ ] E2E tests with Playwright

### Security
- [x] No secrets in code (use env)
- [x] Input validation on all forms
- [ ] OWASP top 10 audit
- [ ] Penetration testing
- [ ] SAST/DAST scanning in CI

### Performance
- [x] Code splitting (lazy routes)
- [x] Image optimization (next/image)
- [x] Bundle size < 500KB initial
- [ ] Lighthouse 90+ on all pages
- [ ] LCP < 2.5s on 3G

### Observability
- [x] Console logging
- [ ] Structured logging (Winston/Pino)
- [ ] Distributed tracing (OpenTelemetry)
- [ ] Metrics (Prometheus)
- [ ] Error tracking (Sentry)
- [ ] Uptime monitoring (PagerDuty)

### Operations
- [x] Health check endpoint
- [x] Graceful shutdown
- [ ] Blue-green deployment
- [ ] Database backups (daily + PITR)
- [ ] Disaster recovery plan (RTO 4h, RPO 1h)

### Compliance
- [ ] DPDP Act 2023 compliance
- [ ] ISO 27001 certification
- [ ] NIC eMail security guidelines
- [ ] Production security audit

---

## 17. TECH STACK SUMMARY

| Layer | Tech | Status |
|-------|------|--------|
| Frontend | Next.js 16, TypeScript, Tailwind 4, shadcn/ui | Done (Vercel) |
| Animations | Framer Motion | Done |
| Charts | Recharts | Done |
| AI Layer | ZAI GLM-4.5 + OpenRouter fallback | Done (Go backend) |
| Backend | Go 1.22 + Gin + sqlx | Done (Render Docker) |
| Database | PostgreSQL (Supabase, port 6543) | Done |
| Auth | JWT + OTP (Go backend) | Done |
| Container | Docker (multi-stage, ~15MB) | Done |
| Deployment | Vercel + Render + Supabase ($0/mo) | Done |

---

## 18. POSTAL KNOWLEDGE UNIVERSE COVERAGE

The platform indexes the following knowledge domains:

| Domain | Manuals/Docs | Status |
|--------|--------------|--------|
| PO Guide Part I (Inland Post) | 1 manual, 8 sections | ✅ Indexed |
| PO Guide Part II (Foreign Post) | 1 manual, 6 sections | ✅ Indexed |
| Postal Manual Vol V (General Regs) | 1 manual, 6 sections | ✅ Indexed |
| Postal Manual Vol VI (HO/SO/BO) | 1 manual, 7 sections | ✅ Indexed |
| Postal Manual Vol VII (RMS) | 1 manual, 5 sections | ✅ Indexed |
| Postal Manual Vol VIII (Establishment) | 1 manual, 5 sections | ✅ Indexed |
| IT Modernization 2.0 (CSI, DARPAN, IPPB) | 1 manual, 6 sections | ✅ Indexed |
| FR-SR (Fundamental Rules) | 1 manual, 5 sections | ✅ Indexed |
| SB Manual (9 small savings schemes) | 1 manual, 9 sections | ✅ Indexed |
| PLI Rules (PLI 1884 + RPLI) | 1 manual, 5 sections | ✅ Indexed |
| Mail Operations Manual (MNOP) | 1 manual, 6 sections | ✅ Indexed |
| Parcel Operations (Logistics Post) | 1 manual, 6 sections | ✅ Indexed |
| **TOTAL** | **12 manuals, 74 sections** | ✅ |

### Rules Indexed (sample of 10)
- Rule 38 (Transfer on own request) — PM Vol VIII
- FR 22-B (Pay protection on transfer) — FR-SR
- PO Guide I §127 (Registration procedure) — PO Guide I
- PO Guide I §168 (Max parcel weight 20kg) — PO Guide I
- PO Guide I §195 (Compensation ₹100) — PO Guide I
- CCS Pension Rule 49 (Min 20 yrs full pension) — PM Vol VIII
- CCS Conduct Rule 5 (No politics) — PM Vol VIII
- SB Rule 7 (4% interest) — SB Manual
- MIS Rule 4 (Max ₹9L, 7.4%) — SB Manual
- RD Rule 7 (5-yr, 6.7%, ₹100/mo min) — SB Manual

### Question Bank Coverage
- **20 enterprise-grade questions** with full schema
- Each Q has: questionId, exam codes, circle, year, difficulty, frequencyScore, importanceScore, examProbability, sourceRuleId, sourceManualCode, tags, similarQuestionIds
- Covers all 9 exams across 6 subjects
- All circles (TN, KL, KA, AP, TS, MH, PJ, RJ, UP, BR, WB, NE, DL, GJ, MP, OD, JNK, AS)

### Circular Library (5 sample circulars)
- SB Order 17/2025 — Q2 FY26 interest rates
- Estt. 12/2025 — NPS Lite for new GDS
- IT 23/2025 — DARPAN 2.0 Phase 4
- Mail 09/2025 — MNOP Phase 3 (15 Speed Post corridors)
- TN/PLI/05/2025 — PLI bonus rates TN circle

---

## 19. CONTACT & DEPLOYMENT

**Designed by**: Shankar Jadhav (independent project)
**Deployment target**: Nationwide (1.55 lakh post offices, 4 lakh+ employees)
**Maintenance**: DAK OS Team
**Documentation**: This file + worklog.md + inline code comments

**Jai Hind 🇮🇳**
