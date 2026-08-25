# ═══════════════════════════════════════════════════════════════════
# DAK 360 — Complete Free Deployment Guide (Render + Supabase + Vercel)
# ═══════════════════════════════════════════════════════════════════
# Deploy the ENTIRE DAK 360 stack for $0/month:
#
#   Frontend  → Vercel (free — Next.js PWA)
#   Backend   → Render (free — Go Docker container)
#   Database  → Supabase (free — PostgreSQL + Auth + Storage)
#
# Total cost: $0/month
# ═══════════════════════════════════════════════════════════════════

## Architecture

```
┌─────────────────┐     HTTPS      ┌──────────────────┐     TCP      ┌─────────────────┐
│   Vercel        │ ─────────────→ │   Render         │ ──────────→  │   Supabase      │
│   (Frontend)    │   /api/v1/*    │   (Go Backend)   │   6543       │   (PostgreSQL)  │
│   Next.js 16    │                │   Gin + sqlx     │   SSL        │   + Auth + API  │
│   dak-360.vercel│                │   .onrender.com  │              │   .supabase.co  │
│   FREE          │                │   FREE           │              │   FREE (500MB)  │
└─────────────────┘                └──────────────────┘              └─────────────────┘
```

## Deployment Flow: GitHub → Render → Supabase → Vercel

```
1. Push code to GitHub (main branch)
       │
       ├──→ Vercel detects push → auto-builds Next.js → deploys frontend
       │                                          dak-360.vercel.app
       │
       └──→ Render detects push → builds Docker → deploys Go backend
                                                dak-os-backend.onrender.com
                                                         │
                                                         └──→ Connects to Supabase PostgreSQL
                                                              db.xxx.supabase.co
```

## Step 1: Create Supabase PostgreSQL Database (Free)

1. Go to https://supabase.com and sign up (free, no credit card)
2. Create a new project → name it "dak-os"
3. Select region: Singapore or Mumbai (closest to your users)
4. Set a strong database password — save it securely
5. Wait ~2 minutes for the project to provision
6. Go to Settings → Database → Connection string → URI
7. Copy the connection string — it looks like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxx.supabase.co:5432/postgres
   ```
   > **Important**: Use the **Connection Pooler** settings instead of the direct connection above.
   > Go to Supabase → Settings → Database → Connection Pooling for the correct host and port 6543.
8. Parse the pooler connection to get individual values:
   - **DB_HOST**: `aws-0-ap-southeast-1.pooler.supabase.com` (Connection Pooler hostname)
   - **DB_PORT**: `6543` (Supabase Connection Pooler port — NOT 5432)
   - **DB_USER**: `postgres`
   - **DB_PASSWORD**: `[YOUR-PASSWORD]`
   - **DB_NAME**: `postgres`
   - **DB_SSL_MODE**: `require` (Supabase requires SSL)

## Step 2: Deploy Go Backend to Render (Free)

### 2a. Connect GitHub Repository to Render

1. Go to https://render.com and sign up (free, no credit card)
2. Click "New +" → "Web Service"
3. Connect your GitHub account → select the `studyj1999-ai/DAK 360` repository
4. Render will detect the `render.yaml` file in `backend-go/` — confirm the configuration
5. Or manually configure:
   - **Name**: `dak-os-backend`
   - **Runtime**: Docker
   - **Dockerfile Path**: `backend-go/Dockerfile`
   - **Instance Type**: Free (512MB RAM, 0.1 CPU)

### 2b. Set Environment Variables in Render Dashboard

Go to your service → Environment → add the following variables:

| Key | Value | Notes |
|-----|-------|-------|
| `APP_ENV` | `production` | |
| `GIN_MODE` | `release` | Disable debug output |
| `SERVER_PORT` | `10000` | Render's default port |
| `CORS_ALLOWED_ORIGINS` | `https://dak-360.vercel.app` | Your Vercel URL |
| `DB_HOST` | `aws-0-ap-southeast-1.pooler.supabase.com` | From Supabase → Settings → Database → Connection Pooler |
| `DB_PORT` | `6543` | Supabase Connection Pooler port (NOT 5432) |
| `DB_USER` | `postgres` | |
| `DB_PASSWORD` | `[YOUR-SUPABASE-PASSWORD]` | |
| `DB_NAME` | `postgres` | |
| `DB_SSL_MODE` | `require` | Supabase requires SSL |
| `JWT_SECRET` | `[strong-random-string]` | Generate with: `openssl rand -hex 32` |
| `ZAI_API_KEY` | `[your-zai-key]` | From z.ai |
| `OPENROUTER_API_KEY` | `[your-openrouter-key]` | From openrouter.ai |
| `DAKOS_ADMIN_PASSWORD_HASH` | `[sha256-hash]` | Generate with the Go utils |
| `DAKOS_ADMIN_MOBILE` | `[your-mobile]` | For SMS OTP |
| `DAKOS_ADMIN_EMAIL` | `[your-email]` | For email OTP |
| `EMAIL_USER` | `[gmail-address]` | For SMTP |
| `EMAIL_APP_PASSWORD` | `[gmail-app-password]` | From Google Account |
| `MSG91_AUTH_KEY` | `[msg91-key]` | From msg91.com |
| `MSG91_TEMPLATE_ID` | `[template-id]` | From MSG91 dashboard |

### 2c. Set Health Check

In Render dashboard → Settings:
- **Health Check Path**: `/api/v1/health`
- Render will ping this every 30 seconds. If it returns 200, the service is healthy.

### 2d. Deploy!

Click "Create Web Service" → Render will:
1. Clone your GitHub repo
2. Build the Docker image (multi-stage: golang:1.22-alpine → alpine:3.20)
3. Run the container on port 10000
4. Run database migrations automatically (on first startup)
5. Start health checks

**Your backend URL**: `https://dak-os-backend.onrender.com`

### 2e. Verify

```bash
# Check health
curl https://dak-os-backend.onrender.com/api/v1/health

# Test pincode lookup
curl "https://dak-os-backend.onrender.com/api/v1/external/pincode?q=110001"

# Test weather
curl "https://dak-os-backend.onrender.com/api/v1/external/weather?place=Mumbai"

# Test IFSC lookup
curl "https://dak-os-backend.onrender.com/api/v1/external/ifsc?code=SBIN0001234"

# Test DAK AI chat
curl -X POST https://dak-os-backend.onrender.com/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What are the latest India Post interest rates?"}'
```

## Step 3: Connect Vercel Frontend to Render Backend

### Option A: Next.js API Proxy (Recommended — keeps same-origin)

Add rewrite rules to `next.config.ts` so all `/api/v1/*` requests are proxied to Render:

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: 'https://dak-os-backend.onrender.com/api/v1/:path*',
      },
    ];
  },
};

export default nextConfig;
```

**Benefits:**
- Frontend code doesn't change — still calls `/api/v1/chat`, `/api/v1/external/pincode`, etc.
- No CORS issues (requests are same-origin from browser's perspective)
- Vercel handles the proxying at the edge

### Option B: Direct API URL (for client-side calls)

Set a Vercel environment variable:
1. Vercel → Project → Settings → Environment Variables
2. Add: `NEXT_PUBLIC_API_URL` = `https://dak-os-backend.onrender.com`
3. Update frontend fetch calls to use `${process.env.NEXT_PUBLIC_API_URL}/api/v1/chat`

## Step 4: Verify Everything Works

```bash
# 1. Backend health
curl https://dak-os-backend.onrender.com/api/v1/health
# Expected: {"status":"healthy","service":"DAK 360 Go Backend",...}

# 2. Frontend loads
open https://dak-360.vercel.app

# 3. API proxy works (via Vercel)
curl https://dak-360.vercel.app/api/v1/health
# Should return same as #1

# 4. DAK AI chat works
curl -X POST https://dak-360.vercel.app/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is PIN code 560001?"}'
```

## Free Tier Limits & Optimization

| Service | Free Tier | Limit | Optimization |
|---------|-----------|-------|--------------|
| Vercel | Hobby | 100GB bandwidth, unlimited deploys | Always-on, no spin-down |
| Render | Free | 750 hrs/month, 512MB RAM | Auto-spins down after 15 min inactivity |
| Supabase | Free | 500MB database, 1GB storage | Auto-pauses after 1 week inactivity |

### Render Free Tier Behavior
- **Auto-spin-down**: After 15 minutes of no inbound requests, Render puts the service to sleep
- **Spin-up time**: First request after sleep takes ~30-50 seconds (container restart)
- **Solution**: Use a cron job (like cron-job.org) to ping `/api/v1/health` every 10 minutes
- Or upgrade to Render Starter ($7/month) for always-on

### Supabase Free Tier Behavior
- **Auto-pause**: After 1 week of no activity, Supabase pauses the database
- **Resume**: First query after pause takes ~2-3 seconds to wake up
- **No data loss**: Pausing doesn't delete data

## Local Development

```bash
# Start PostgreSQL + Redis locally
cd backend-go
docker-compose up -d postgres redis

# Run Go backend
make run

# Run Next.js frontend (separate terminal)
cd ..
npm run dev

# Frontend: http://localhost:3000
# Backend:  http://localhost:8080
```

## Portability (Future Deployment)

The Docker image is fully portable — deploy anywhere without code changes:

```bash
# Build the image
docker build -t dakos-backend ./backend-go/

# Run locally
docker run -p 8080:8080 --env-file .env dakos-backend

# Push to any registry
docker tag dakos-backend your-registry/dakos-backend:latest
docker push your-registry/dakos-backend:latest

# Deploy on Kubernetes
kubectl apply -f k8s/deployment.yaml  # (create manifest)

# Deploy on VPS (SSH + docker run)
ssh user@vps "docker pull your-registry/dakos-backend && docker run -d -p 80:8080 ..."
```

## Troubleshooting

### Backend won't start on Render
```bash
# Check Render logs (dashboard → Logs tab)
# Common issues:
# - Database connection: verify DB_SSL_MODE=require
# - Port mismatch: ensure SERVER_PORT=10000
# - Missing env vars: check all required secrets are set
```

### Supabase connection failed
- Verify SSL mode is `require` (Supabase rejects non-SSL connections)
- Check that DB_HOST doesn't include the port or protocol
- Ensure Supabase project is active (not paused after 1 week inactivity)
- Test connection: `psql "postgresql://postgres:PASSWORD@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?sslmode=require"`

### Render service keeps spinning down
- Free tier auto-sleeps after 15 min of no traffic
- Set up a health-check ping every 10 minutes using:
  - cron-job.org (free)
  - uptime-robot.com (free)
  - GitHub Actions (cron schedule)
- Or upgrade to Render Starter ($7/month) for always-on

### Frontend can't reach backend
- Check `CORS_ALLOWED_ORIGINS` includes your Vercel URL
- If using rewrites, verify the destination URL is `https://dak-os-backend.onrender.com`
- Check Render service is awake (first request takes ~30s if sleeping)
- Check browser console for CORS or timeout errors
