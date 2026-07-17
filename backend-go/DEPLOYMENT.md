# ═══════════════════════════════════════════════════════════════════
# DAK OS — Complete Free Deployment Guide
# ═══════════════════════════════════════════════════════════════════
# Deploy the ENTIRE DAK OS stack for $0:
#
#   Frontend  → Vercel (free)
#   Backend   → Fly.io (free — 3 VMs, 256MB each)
#   Database  → Neon PostgreSQL (free — 3GB serverless)
#
# Total cost: $0/month
# ═══════════════════════════════════════════════════════════════════

## Architecture

```
┌─────────────────┐     HTTPS      ┌──────────────────┐     TCP      ┌─────────────────┐
│   Vercel        │ ─────────────→ │   Fly.io         │ ──────────→  │   Neon          │
│   (Frontend)    │   /api/v1/*    │   (Go Backend)   │   5432       │   (PostgreSQL)  │
│   Next.js 16    │                │   Gin + sqlx     │              │   Serverless DB │
│   FREE          │                │   FREE           │              │   FREE (3GB)    │
└─────────────────┘                └──────────────────┘              └─────────────────┘
```

## Step 1: Create Neon PostgreSQL Database (Free)

1. Go to https://neon.tech and sign up (free, no credit card)
2. Create a new project → name it "dak-os"
3. Select region: Mumbai (ap-south-1) or closest to your users
4. Copy the connection string — it looks like:
   ```
   postgresql://dakos:password@ep-xxx.ap-south-1.aws.neon.tech/dakos?sslmode=require
   ```
5. Save this — you'll need it for Fly.io environment variables

## Step 2: Deploy Go Backend to Fly.io (Free)

### Install Fly CLI
```bash
# macOS
brew install flyctl

# Linux
curl -L https://fly.io/install.sh | sh

# Windows
powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"
```

### Login and Create App
```bash
cd backend-go

# Login (opens browser)
flyctl auth login

# Create the app (don't deploy yet)
flyctl apps create dak-os-backend

# Set secrets (environment variables)
flyctl secrets set \
  DB_HOST="ep-xxx.ap-south-1.aws.neon.tech" \
  DB_PORT="5432" \
  DB_USER="dakos" \
  DB_PASSWORD="your-neon-password" \
  DB_NAME="dakos" \
  DB_SSL_MODE="require" \
  JWT_SECRET="your-production-jwt-secret" \
  ZAI_API_KEY="your-zai-api-key" \
  OPENROUTER_API_KEY="your-openrouter-key" \
  DAKOS_ADMIN_PASSWORD_HASH="your-sha256-hash" \
  DAKOS_ADMIN_MOBILE="your-mobile" \
  DAKOS_ADMIN_EMAIL="your-email@gmail.com" \
  EMAIL_USER="your-email@gmail.com" \
  EMAIL_APP_PASSWORD="your-gmail-app-password" \
  MSG91_AUTH_KEY="your-msg91-key" \
  MSG91_TEMPLATE_ID="your-template-id"

# Deploy!
flyctl deploy

# Verify
flyctl status
curl https://dak-os-backend.fly.dev/api/v1/health
```

## Step 3: Connect Frontend to Go Backend

### Option A: Vercel Environment Variable (Recommended)
1. Go to Vercel → your DAK OS project → Settings → Environment Variables
2. Add: `NEXT_PUBLIC_GO_API_URL` = `https://dak-os-backend.fly.dev`
3. Redeploy the frontend

### Option B: Next.js API Proxy (Keeps same-origin)
Create `next.config.ts` rewrite to proxy `/api/v1/*` to Fly.io:

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: 'https://dak-os-backend.fly.dev/api/v1/:path*',
      },
    ];
  },
};
```

This way, the frontend calls `/api/v1/chat` which Vercel proxies to `https://dak-os-backend.fly.dev/api/v1/chat`.

## Step 4: Verify Everything Works

```bash
# Check backend health
curl https://dak-os-backend.fly.dev/api/v1/health

# Test pincode lookup
curl "https://dak-os-backend.fly.dev/api/v1/external/pincode?q=110001"

# Test weather
curl "https://dak-os-backend.fly.dev/api/v1/external/weather?place=Mumbai"

# Test DAK AI chat
curl -X POST https://dak-os-backend.fly.dev/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What are the latest India Post interest rates?"}'
```

## Free Tier Limits

| Service | Free Tier | Limit |
|---------|-----------|-------|
| Vercel | Hobby | 100GB bandwidth, unlimited deploys |
| Fly.io | Free | 3 VMs (256MB), 160GB transfer |
| Neon | Free | 3GB storage, 100 compute hours/month |

All three are generous enough for a production app with moderate traffic.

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

## Troubleshooting

### Backend won't start
```bash
flyctl logs     # Check logs
flyctl status   # Check VM status
```

### Database connection failed
- Verify SSL mode is "require" (Neon requires SSL)
- Check that DB_HOST doesn't include the port
- Ensure Neon project is active (free tier auto-pauses after inactivity)

### Frontend can't reach backend
- Check CORS_ALLOWED_ORIGINS includes your Vercel URL
- If using rewrites, verify the destination URL is correct
- Check browser console for CORS errors
