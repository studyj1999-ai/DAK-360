# ═══════════════════════════════════════════════════════════════════
# DAK OS — Complete Fly.io + Supabase + GitHub Deployment Guide
# ═══════════════════════════════════════════════════════════════════
#
# Deploy the Go backend on Fly.io (free) with Supabase PostgreSQL (free)
# and GitHub auto-deploy — total cost $0/month.
#
# This guide assumes you already have:
#   ✅ DAK OS code pushed to GitHub (studyj1999-ai/DAK-OS)
#   ✅ Vercel frontend deployed (dak-os.vercel.app)
#
# ═══════════════════════════════════════════════════════════════════

## FINAL ARCHITECTURE

```
┌─────────────────┐     HTTPS      ┌──────────────────┐     TCP      ┌─────────────────┐
│   Vercel        │ ─────────────→ │   Fly.io         │ ──────────→  │   Supabase      │
│   (Frontend)    │   /api/v1/*    │   (Go Backend)   │   5432       │   (PostgreSQL)  │
│   Next.js 16    │                │   Gin + sqlx     │   SSL        │   500MB free    │
│   FREE          │                │   FREE (3 VMs)   │              │   FREE          │
│   Always-on     │                │   256MB RAM each │              │   Auto-pause    │
└─────────────────┘                └──────────────────┘              └─────────────────┘
                                          ↑
                                   GitHub auto-deploy
                                   (push to main → deploy)
```

## ═══════════════════════════════════════════════════════════════════
## STEP 1: Create Supabase PostgreSQL Database (5 minutes)
## ═══════════════════════════════════════════════════════════════════

Supabase gives you a free PostgreSQL database (500MB storage) with
auto-pause after 1 week of inactivity. No credit card required.

### 1.1 Sign Up
1. Open https://supabase.com in your browser
2. Click "Start your project"
3. Sign in with GitHub (or email)
4. Accept the terms

### 1.2 Create a New Project
1. Click "New Project"
2. Fill in:
   - **Name**: `dak-os`
   - **Database Password**: Create a strong password
     (IMPORTANT: Write this down — you CANNOT view it later!)
   - **Region**: Select the closest to India
     - Recommended: Singapore (Southeast Asia)
     - Or: Mumbai (if available on your plan)
   - **Pricing Plan**: Free ($0/month)
3. Click "Create new project"
4. Wait ~2 minutes for provisioning to complete
   (You'll see a progress bar)

### 1.3 Get the Connection String
1. In your Supabase dashboard, go to:
   ```
   Left sidebar → Project Settings (gear icon) → Database
   ```
2. Scroll down to "Connection string"
3. You'll see two formats — use the **URI** format:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxyyyyzzzz.supabase.co:5432/postgres
   ```
4. Parse this URL to extract individual values:

   | Field | Example Value | What to Save |
   |-------|---------------|-------------|
   | DB_HOST | `db.xxxxxyyyyzzzz.supabase.co` | Copy this |
   | DB_PORT | `5432` | Always 5432 |
   | DB_USER | `postgres` | Always postgres |
   | DB_PASSWORD | `[YOUR-PASSWORD]` | The password you set in step 1.2 |
   | DB_NAME | `postgres` | Always postgres |
   | DB_SSL_MODE | `require` | Supabase requires SSL |

### 1.4 Verify the Database
Test the connection from your terminal:

```bash
# Install psql (if not already installed)
# macOS:  brew install postgresql
# Linux:  sudo apt install postgresql-client
# Windows: Download from postgresql.org

# Test connection (replace with your actual values)
psql "postgresql://postgres:YOUR_PASSWORD@db.xxxxxyyyyzzzz.supabase.co:5432/postgres?sslmode=require"

# If successful, you'll see:
# psql (16.x)
# Type "help" for help.
#
# postgres=#

# Type \q to exit
```

✅ **If you see the `postgres=#` prompt, Supabase is ready!**

## ═══════════════════════════════════════════════════════════════════
## STEP 2: Install Fly.io CLI (2 minutes)
## ═══════════════════════════════════════════════════════════════════

Fly.io CLI (flyctl) is the command-line tool to manage your Fly.io
deployment. You need it to create and deploy your Go backend.

### 2.1 Install flyctl

**macOS (Apple Silicon / Intel):**
```bash
brew install flyctl
```

**Linux (Ubuntu/Debian):**
```bash
curl -L https://fly.io/install.sh | sh
# Add to PATH (add to ~/.bashrc or ~/.zshrc):
export FLYCTL_INSTALL="/home/$USER/.fly"
export PATH="$FLYCTL_INSTALL/bin:$PATH"
source ~/.bashrc  # or ~/.zshrc
```

**Windows (PowerShell):**
```powershell
iwr https://fly.io/install.ps1 -useb | iex
```

### 2.2 Verify Installation
```bash
flyctl version
# Should print something like: flyctl v0.3.x
```

### 2.3 Sign Up / Login to Fly.io
```bash
# This opens your browser for authentication
flyctl auth login

# If you don't have a Fly.io account:
# 1. The browser will show a sign-up page
# 2. Sign up with GitHub or email (no credit card needed for free tier)
# 3. After signing up, the terminal will show:
#    "successfully logged in as <your-email>"
```

✅ **If you see "successfully logged in", Fly.io is ready!**

## ═══════════════════════════════════════════════════════════════════
## STEP 3: Create the Fly.io App (3 minutes)
## ═══════════════════════════════════════════════════════════════════

### 3.1 Navigate to Your Backend Directory
```bash
cd /path/to/DAK-OS/backend-go
# Make sure you're in the directory containing:
#   - Dockerfile
#   - go.mod
#   - cmd/server/main.go
```

### 3.2 Create a New Fly.io App
```bash
flyctl apps create dak-os-backend
```

Output:
```
Your app (dak-os-backend) is ready.
Deploy with `flyctl deploy`
```

If the name is taken, Fly.io will suggest alternatives:
```
Warning: app name "dak-os-backend" is already taken
Suggested names:
  dak-os-backend-1234
  dak-os-backend-5678
```
Choose one and remember it — you'll use it in all subsequent commands.

### 3.3 Verify the App Was Created
```bash
flyctl apps list
# Should show:
# NAME              OWNER    STATUS  LATEST DEPLOY
# dak-os-backend    personal
```

## ═══════════════════════════════════════════════════════════════════
## STEP 4: Set Environment Variables / Secrets (5 minutes)
## ═══════════════════════════════════════════════════════════════════

Fly.io calls environment variables "secrets". They're encrypted at rest
and injected into your container at runtime. Set them one by one or all
at once.

### 4.1 Set All Secrets (Copy-Paste Block)

Replace the placeholder values with YOUR actual values, then run:

```bash
flyctl secrets set \
  APP_ENV="production" \
  GIN_MODE="release" \
  SERVER_PORT="8080" \
  CORS_ALLOWED_ORIGINS="https://dak-os.vercel.app,http://localhost:3000" \
  DB_HOST="db.xxxxxyyyyzzzz.supabase.co" \
  DB_PORT="5432" \
  DB_USER="postgres" \
  DB_PASSWORD="YOUR_SUPABASE_PASSWORD" \
  DB_NAME="postgres" \
  DB_SSL_MODE="require" \
  JWT_SECRET="GENERATE_A_RANDOM_STRING_HERE" \
  JWT_EXPIRY_HOURS="1" \
  ZAI_API_KEY="YOUR_ZAI_API_KEY" \
  ZAI_BASE_URL="https://api.z.ai/api/paas/v1" \
  ZAI_MODEL="glm-4.5" \
  OPENROUTER_API_KEY="YOUR_OPENROUTER_API_KEY" \
  DAKOS_ADMIN_PASSWORD_HASH="YOUR_SHA256_HASH" \
  DAKOS_ADMIN_MOBILE="YOUR_MOBILE_NUMBER" \
  DAKOS_ADMIN_EMAIL="YOUR_EMAIL@gmail.com" \
  DAKOS_OTP_EXPIRY_MINUTES="5" \
  DAKOS_OTP_MAX_ATTEMPTS="3" \
  EMAIL_USER="YOUR_EMAIL@gmail.com" \
  EMAIL_APP_PASSWORD="YOUR_GMAIL_APP_PASSWORD" \
  MSG91_AUTH_KEY="YOUR_MSG91_KEY" \
  MSG91_TEMPLATE_ID="YOUR_MSG91_TEMPLATE_ID"
```

### 4.2 Generate a JWT Secret
If you need a random JWT secret:
```bash
openssl rand -hex 32
# Output: a1b2c3d4e5f6... (64 characters)
# Use this as your JWT_SECRET value
```

### 4.3 Generate Admin Password Hash
```bash
# The hash is SHA-256 with double-salt:
# salt + password + salt → SHA-256 → hex

# Quick way (run in the backend-go directory):
go run -mod=mod ./cmd/tools/hash-password/ "your-admin-password"
# Output: f88a6f66801b8f23...
# Use this as DAKOS_ADMIN_PASSWORD_HASH

# Or use Python:
python3 -c "import hashlib; salt='dak-os-fixed-salt-2026-change-in-production'; print(hashlib.sha256((salt + 'your-password' + salt).encode()).hexdigest())"
```

### 4.4 Verify Secrets Are Set
```bash
flyctl secrets list
# Should show all your secrets (names only, values are hidden):
# NAME                       DIGEST         CREATED AT
# APP_ENV                    abc123...      1m ago
# DB_HOST                    def456...      1m ago
# DB_PASSWORD                ghi789...      1m ago
# ... (all others)
```

## ═══════════════════════════════════════════════════════════════════
## STEP 5: Configure fly.toml (2 minutes)
## ═══════════════════════════════════════════════════════════════════

The `fly.toml` file tells Fly.io how to build and run your app.
A `fly.toml` was already created in Step 3, but let's verify it.

### 5.1 Check fly.toml Exists
```bash
cat fly.toml
```

It should look like this (if not, create it):

```toml
# fly.toml — DAK OS Go Backend

app = "dak-os-backend"
primary_region = "bom"  # Mumbai — closest to India

[build]
  dockerfile = "Dockerfile"

[env]
  APP_ENV = "production"
  GIN_MODE = "release"
  SERVER_PORT = "8080"
  CORS_ALLOWED_ORIGINS = "https://dak-os.vercel.app,http://localhost:3000"

# HTTP Service
[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = false
  auto_start_machines = true
  min_machines_running = 0

  [http_service.concurrency]
    type = "requests"
    hard_limit = 250
    soft_limit = 100

# Health Check
[[http_service.checks]]
  interval = "30s"
  timeout = "5s"
  grace_period = "10s"
  method = "GET"
  path = "/api/v1/health"

# VM Configuration (Free Tier)
[[vm]]
  size = "shared-cpu-1x"
  memory = "256mb"

# Auto-scaling
[[scale]]
  min = 0
  max = 1
```

### 5.2 Choose Your Region
Change `primary_region` to the closest to India:

| Region Code | Location | Code |
|-------------|----------|------|
| `bom` | Mumbai, India | ✅ Recommended |
| `sin` | Singapore | Good alternative |
| `hkg` | Hong Kong | Acceptable |

To see all available regions:
```bash
flyctl platform regions
```

## ═══════════════════════════════════════════════════════════════════
## STEP 6: Deploy to Fly.io (5 minutes)
## ═══════════════════════════════════════════════════════════════════

### 6.1 First Deployment
```bash
flyctl deploy
```

Fly.io will:
1. Upload your code to the Fly.io builder
2. Build the Docker image (multi-stage: golang:1.22-alpine → alpine:3.20)
3. Create a VM with your secrets injected
4. Start the container on port 8080
5. Run health checks on /api/v1/health

Output you'll see:
```
==> Building image
==> Pushing image to fly.io
==> Creating release
--> release v1 created

--> v1 deployed successfully
--> Your app is running at https://dak-os-backend.fly.dev
```

### 6.2 Verify the Deployment
```bash
# Check app status
flyctl status

# Expected output:
# App
#   Name     = dak-os-backend
#   Owner    = your-email
#   Status   = running
#   Hostname = dak-os-backend.fly.dev
#   Image    = dakos-backend:latest
#
# Machines
#   ID              STATE   REGION  MEMORY  CPU
#   abc1234567890   started bom     256MB   1

# Test health endpoint
curl https://dak-os-backend.fly.dev/api/v1/health

# Expected response:
# {
#   "status": "healthy",
#   "service": "DAK OS Go Backend",
#   "version": "1.0.0",
#   "database": "connected",
#   ...
# }

# Test pincode lookup
curl "https://dak-os-backend.fly.dev/api/v1/external/pincode?q=110001"

# Test weather
curl "https://dak-os-backend.fly.dev/api/v1/external/weather?place=Mumbai"

# Test DAK AI chat
curl -X POST https://dak-os-backend.fly.dev/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is pincode 560001?"}'
```

✅ **If health returns "healthy" with "database": "connected", everything works!**

### 6.3 If Deployment Fails

Check the logs:
```bash
flyctl logs
```

Common issues and fixes:

| Error | Cause | Fix |
|-------|-------|-----|
| `connection refused` on DB | Wrong DB_HOST or password | Verify Supabase connection string |
| `SSL required` | DB_SSL_MODE not set | Set DB_SSL_MODE=require |
| `port 8080 not responding` | Wrong SERVER_PORT | Set SERVER_PORT=8080 |
| `CORS error` in browser | Missing CORS_ALLOWED_ORIGINS | Add your Vercel URL |
| `build failed` | Go compilation error | Run `go build ./cmd/server/` locally first |

## ═══════════════════════════════════════════════════════════════════
## STEP 7: Connect GitHub for Auto-Deploy (3 minutes)
## ═══════════════════════════════════════════════════════════════════

Fly.io can auto-deploy on every push to GitHub using GitHub Actions.
This way, every time you push to `main`, Fly.io automatically builds
and deploys the new version.

### 7.1 Get Your Fly.io API Token
```bash
flyctl tokens create deploy -a dak-os-backend
```
Copy the output token (it looks like: `FlyV1 abc123...`)

### 7.2 Add Token to GitHub
1. Go to your GitHub repository:
   ```
   https://github.com/studyj1999-ai/DAK-OS
   ```
2. Navigate to:
   ```
   Settings → Secrets and variables → Actions → New repository secret
   ```
3. Add:
   - **Name**: `FLY_API_TOKEN`
   - **Value**: Paste the token from step 7.1
4. Click "Add secret"

### 7.3 Create GitHub Actions Workflow for Fly.io Deploy

Create the file `.github/workflows/fly-deploy.yml` in your repository:

```yaml
name: Deploy to Fly.io

on:
  push:
    branches: [main]
    paths:
      - "backend-go/**"

jobs:
  deploy:
    name: Deploy Go Backend
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: superfly/flyctl-actions/setup-flyctl@master

      - name: Deploy to Fly.io
        working-directory: backend-go
        run: flyctl deploy --remote-only
        env:
          FLY_API_TOKEN: ${{ secrets.FLY_API_TOKEN }}
```

### 7.4 Test Auto-Deploy
```bash
# Make a small change (e.g., update README)
cd backend-go
echo "# Auto-deploy test" >> README.md
git add README.md
git commit -m "test: verify Fly.io auto-deploy"
git push origin main

# Go to GitHub → Actions tab
# You should see "Deploy to Fly.io" running
# When it completes, the new version is live!
```

## ═══════════════════════════════════════════════════════════════════
## STEP 8: Connect Vercel Frontend to Fly.io Backend (2 minutes)
## ═══════════════════════════════════════════════════════════════════

The Next.js frontend on Vercel needs to proxy API calls to Fly.io.

### 8.1 Update next.config.ts

In the root of your project (not backend-go), edit `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: false,
  typescript: {
    ignoreBuildErrors: true,
  },

  // Proxy /api/v1/* requests to Fly.io Go backend
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: "https://dak-os-backend.fly.dev/api/v1/:path*",
      },
    ];
  },
};

export default nextConfig;
```

### 8.2 Deploy to Vercel
```bash
# Push the next.config.ts change
git add next.config.ts
git commit -m "feat: proxy API calls to Fly.io Go backend"
git push origin main

# Vercel auto-deploys on push to main
# Wait ~1 minute for deployment
```

### 8.3 Verify Full Stack
```bash
# Frontend loads
open https://dak-os.vercel.app

# API works through Vercel proxy
curl https://dak-os.vercel.app/api/v1/health
# Should return the same as:
# curl https://dak-os-backend.fly.dev/api/v1/health

# DAK AI chat works through Vercel proxy
curl -X POST https://dak-os.vercel.app/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is pincode 560001?"}'
```

✅ **Full stack is live: Vercel → Fly.io → Supabase**

## ═══════════════════════════════════════════════════════════════════
## STEP 9: Keep App Alive (Prevent Spin-Down) (Optional)
## ═══════════════════════════════════════════════════════════════════

Fly.io free tier may auto-stop your VM after inactivity.
To keep it always-on, set up a health-check ping every 10 minutes.

### Option A: UptimeRobot (Free, Easiest)
1. Go to https://uptimerobot.com and sign up (free)
2. Add a new monitor:
   - **Monitor Type**: HTTP(s)
   - **URL**: `https://dak-os-backend.fly.dev/api/v1/health`
   - **Monitoring Interval**: 10 minutes
3. Save

### Option B: GitHub Actions Cron (Free)
Create `.github/workflows/keepalive.yml`:

```yaml
name: Keep Fly.io Awake

on:
  schedule:
    - cron: "*/10 * * * *"  # Every 10 minutes

jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - name: Ping health endpoint
        run: |
          curl -s https://dak-os-backend.fly.dev/api/v1/health > /dev/null
          echo "Ping sent at $(date)"
```

## ═══════════════════════════════════════════════════════════════════
## STEP 10: Useful Fly.io Commands
## ═══════════════════════════════════════════════════════════════════

```bash
# Check app status
flyctl status

# View real-time logs
flyctl logs

# SSH into the container (for debugging)
flyctl ssh console

# Update a single secret
flyctl secrets set ZAI_API_KEY="new-key-value"

# List all secrets
flyctl secrets list

# Scale up (paid plans only)
flyctl scale memory 512
flyctl scale count 2

# Restart the app
flyctl apps restart dak-os-backend

# Destroy the app (delete everything)
flyctl apps destroy dak-os-backend

# Open the app in browser
flyctl open

# View machine details
flyctl machine list
```

## ═══════════════════════════════════════════════════════════════════
## VERIFICATION CHECKLIST
## ═══════════════════════════════════════════════════════════════════

Run through this checklist after completing all steps:

- [ ] Supabase project created at supabase.com
- [ ] Connection string saved (DB_HOST, DB_PASSWORD, etc.)
- [ ] `psql` connection test passed
- [ ] Fly.io CLI installed (`flyctl version` works)
- [ ] Fly.io account created (`flyctl auth login` succeeded)
- [ ] Fly.io app created (`flyctl apps create dak-os-backend`)
- [ ] All secrets set (`flyctl secrets list` shows them)
- [ ] `fly.toml` configured with correct region
- [ ] First deploy succeeded (`flyctl deploy`)
- [ ] Health check returns "healthy"
- [ ] Pincode API works (`curl .../api/v1/external/pincode?q=110001`)
- [ ] Weather API works (`curl .../api/v1/external/weather?place=Mumbai`)
- [ ] DAK AI chat works (`curl -X POST .../api/v1/chat`)
- [ ] GitHub secret `FLY_API_TOKEN` added
- [ ] GitHub Actions workflow created (fly-deploy.yml)
- [ ] Auto-deploy tested (push → Actions → Fly.io deploys)
- [ ] Vercel `next.config.ts` updated with rewrite rules
- [ ] Frontend can call API through Vercel proxy
- [ ] Keep-alive monitor set up (UptimeRobot or GitHub Actions cron)

## ═══════════════════════════════════════════════════════════════════
## ARCHITECTURE SUMMARY
## ═══════════════════════════════════════════════════════════════════

```
DEVELOPER                    GITHUB                     CLOUD
─────────                    ──────                     ─────
  │                            │                          │
  │ git push origin main       │                          │
  │───────────────────────────→│                          │
  │                            │                          │
  │                   ┌────────┴────────┐                 │
  │                   │                 │                 │
  │                   ▼                 ▼                 │
  │              Vercel            GitHub Actions         │
  │              (Next.js)         (flyctl deploy)        │
  │              Builds            ──────────→            │
  │              Deploys                  │               │
  │                  │                   │               │
  │                  ▼                   ▼               │
  │           dak-os.vercel.app   Fly.io (Go)            │
  │                  │            dak-os-backend.fly.dev  │
  │                  │                   │               │
  │                  │   /api/v1/*       │               │
  │                  ───────────────────→│               │
  │                                      │               │
  │                                      ▼               │
  │                               Supabase (PostgreSQL)   │
  │                               db.xxx.supabase.co     │
  │                                      │               │
  │                                      ▼               │
  │                               Database tables:        │
  │                               • knowledge_memory     │
  │                               • question_intelligence│
  │                               • otp_store            │
  │                               • chat_history         │
  │                               • notifications        │
  │                                                      │
  │                                                      │
  USER (browser)                                        │
  │                                                      │
  │ opens dak-os.vercel.app                              │
  │─────────────────────────────────────────────────────→│
  │ Vercel serves Next.js PWA                            │
  │ Frontend calls /api/v1/chat                          │
  │ Vercel rewrites → Fly.io Go backend                  │
  │ Go backend queries Supabase PostgreSQL               │
  │ Go backend calls external APIs (India Post, etc.)    │
  │ Go backend calls AI providers (ZAI, OpenRouter)      │
  │ Response flows back: Supabase → Go → Vercel → User   │
  │←─────────────────────────────────────────────────────│
```

## ═══════════════════════════════════════════════════════════════════
## COST BREAKDOWN
## ═══════════════════════════════════════════════════════════════════

| Service   | Free Tier                    | Monthly Cost |
|-----------|------------------------------|-------------|
| Vercel    | 100GB bandwidth, unlimited deploys | $0    |
| Fly.io    | 3 VMs (256MB), 160GB transfer     | $0    |
| Supabase  | 500MB database, 1GB storage       | $0    |
| GitHub    | Unlimited private repos           | $0    |
| UptimeRobot | 50 monitors, 5-min interval     | $0    |
| **TOTAL** |                                  | **$0** |

## ═══════════════════════════════════════════════════════════════════
## TROUBLESHOOTING
## ═══════════════════════════════════════════════════════════════════

### "database connection failed"
```bash
# Check if DB_HOST is correct
flyctl secrets list | grep DB_HOST

# Verify the Supabase URL format:
# CORRECT:   db.xxxxxyyyyzzzz.supabase.co
# WRONG:     https://db.xxx.supabase.co:5432
# WRONG:     postgres://postgres:pass@db.xxx.supabase.co

# Test connection from your local machine:
psql "postgresql://postgres:PASSWORD@db.xxx.supabase.co:5432/postgres?sslmode=require"
```

### "CORS error" in browser
```bash
# Check CORS_ALLOWED_ORIGINS includes your Vercel URL
flyctl secrets set CORS_ALLOWED_ORIGINS="https://dak-os.vercel.app,https://dak-os-git-main.vercel.app"

# Or set it to * for testing (NOT for production):
flyctl secrets set CORS_ALLOWED_ORIGINS="*"
```

### "Fly.io app is sleeping"
```bash
# Free tier auto-stops after 15 min of no traffic
# First request takes ~5-10 seconds to wake up

# Check status:
flyctl status

# If STATUS is "stopped", wake it up:
curl https://dak-os-backend.fly.dev/api/v1/health
# This will wake the VM and return the health response
```

### "Build failed" on Fly.io
```bash
# Test the build locally first:
cd backend-go
docker build -t dakos-test .

# If local build works but Fly.io fails:
# 1. Make sure go.mod and go.sum are committed
# 2. Make sure Dockerfile is in backend-go/ directory
# 3. Check that the Dockerfile path in fly.toml is correct:
#    [build]
#      dockerfile = "Dockerfile"
```

### "GitHub Actions deploy failed"
```bash
# Check if FLY_API_TOKEN is set:
# GitHub → Settings → Secrets and variables → Actions

# Verify the token is valid:
flyctl tokens create deploy -a dak-os-backend
# If the old token is expired, update it in GitHub secrets

# Check Actions logs:
# GitHub → Actions tab → click the failed run → expand logs
```
