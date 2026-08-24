# DAK 360 Go Backend

> **Postal Knowledge, Services & Learning** — Go backend built with Gin, PostgreSQL (Supabase), and Clean Architecture.

## Overview

This is the Go backend for DAK 360, migrated from the original TypeScript/Next.js API routes. It follows enterprise-grade Go practices similar to those used by CEPT (Centre for Excellence in Postal Technology).

## Tech Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Web Framework | Gin | HTTP routing, middleware, JSON |
| Database | Supabase (PostgreSQL) | Persistent storage (free 500MB) |
| SQL Toolkit | sqlx | Type-safe SQL queries |
| Auth | JWT (golang-jwt) | Stateless authentication |
| Config | envconfig | Environment variable loading |
| Logging | Zap | Structured logging |
| Container | Docker | Multi-stage build (~15MB) |
| CI/CD | GitHub Actions + Render | Lint → Test → Build → Auto-deploy |
| Deployment | Render (free) | Docker container hosting |

## Deployment: $0/month

```
GitHub → Render (Go backend, free) → Supabase (PostgreSQL, free)
      → Vercel (Next.js frontend, free)
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the complete step-by-step guide.

## Quick Start

```bash
# 1. Copy environment file
cp .env.example .env
# Edit .env with your values

# 2. Start all services (PostgreSQL + Redis + Go backend)
make up

# 3. Or run locally without Docker
make run

# 4. Verify health
curl http://localhost:8080/api/v1/health
```

## API Endpoints

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| GET | `/api/v1/health` | Health check | No |
| POST | `/api/v1/auth/login` | Admin login (password → OTP) | No |
| POST | `/api/v1/auth/verify` | Verify OTP → JWT token | No |
| GET | `/api/v1/auth/me` | Get current user | JWT |
| POST | `/api/v1/chat` | DAK AI chat (3-layer fallback) | No |
| POST | `/api/v1/knowledge/query` | Search knowledge layer (RAG) | No |
| GET | `/api/v1/knowledge/live` | Live web search | No |
| GET | `/api/v1/external/pincode` | India Post pincode lookup | No |
| GET | `/api/v1/external/weather` | Weather by place or coordinates | No |
| GET | `/api/v1/external/geocode` | Geocoding (place ↔ coordinates) | No |
| GET | `/api/v1/external/holidays` | Indian public holidays | No |
| GET | `/api/v1/external/ifsc` | Bank branch details by IFSC code | No |
| GET | `/api/v1/calculators/postage` | India Post postage calculator | No |
| POST | `/api/v1/knowledge/ingest` | Upload PDF to knowledge layer | JWT + Admin |

## Architecture

```
backend-go/
├── cmd/server/main.go          # Entry point with graceful shutdown
├── internal/
│   ├── config/                 # Environment variable configuration (envconfig)
│   ├── database/               # PostgreSQL + Redis connections
│   ├── handlers/               # HTTP handlers (health, auth, chat, external APIs, knowledge, calculator)
│   ├── services/               # Business logic (AI with 3-layer fallback, 6 external APIs)
│   ├── models/                 # Request/response data structures
│   ├── middleware/             # CORS, JWT auth, logging, rate limit, recovery
│   ├── routes/                 # Gin router setup (13 endpoints)
│   └── utils/                  # JWT, password hashing, OTP, string utilities
├── Dockerfile                  # Multi-stage build (~15MB image)
├── docker-compose.yml          # Go + PostgreSQL + Redis
├── Makefile                    # Dev commands
└── .github/workflows/          # CI/CD pipeline
```

## Key Features

### 3-Layer AI Fallback Chain
1. **Layer 1:** ZAI Direct REST (GLM-4.5) — primary
2. **Layer 2:** OpenRouter free tier (Llama 3.1 8B) — fallback
3. **Layer 3:** Knowledge layer retrieval — never fails

### 7 Free External APIs (No Keys Required)
- India Post Pincode API (1.55 lakh post offices)
- Open-Meteo Weather (current conditions + forecast)
- Nominatim/OpenStreetMap (geocoding + maps)
- Nager.Date (Indian public holidays)
- Razorpay IFSC (bank branch details by 11-character code)
- Frankfurter (forex exchange rates)

### Clean Architecture
- **Handlers** — HTTP request/response handling (health, auth, chat, external, knowledge, calculator)
- **Services** — Business logic and external API calls (AI service, external API service)
- **Database** — PostgreSQL connection management, auto-migrations, query helpers
- **Models** — Shared request/response data structures
- **Middleware** — Cross-cutting concerns (JWT auth, CORS, rate limiting, structured logging, panic recovery)
- **Utils** — JWT generation, password hashing, OTP generation, string utilities

### Docker & CI/CD
- Multi-stage Dockerfile (Alpine, ~15MB final image)
- docker-compose with PostgreSQL 16 + Redis 7
- GitHub Actions: lint → test → build → push → deploy
- Makefile for common dev commands

## Development

```bash
make run          # Start server locally
make test         # Run tests with race detection
make lint         # Run golangci-lint
make fmt          # Format code
make docker       # Build Docker image
make up           # Start all services
make down         # Stop all services
make psql         # Connect to PostgreSQL
make help         # Show all commands
```

## Author

**Shankar Jadhav** — Full-Stack Developer
GitHub: [@studyj1999-ai](https://github.com/studyj1999-ai)
