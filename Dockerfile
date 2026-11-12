# syntax=docker/dockerfile:1
# ═══════════════════════════════════════════════════════════════════════════
# DAK 360 — production image (Next.js standalone)
# Build:  docker build -t dak360 .
# Run:    docker run -p 3000:3000 --env-file .env dak360
# Compose: docker compose up --build
# ═══════════════════════════════════════════════════════════════════════════

# ── Stage 1 — dependencies (bun, matching bun.lock) ──────────────────────
FROM oven/bun:1 AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ── Stage 2 — build the standalone output ─────────────────────────────────
FROM oven/bun:1 AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# package.json build = next build + copy static & public into standalone
RUN bun run build

# ── Stage 3 — minimal Node runtime ────────────────────────────────────────
FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN apt-get update -y \
 && apt-get install -y --no-install-recommends curl \
 && rm -rf /var/lib/apt/lists/*
# Standalone already bundles its traced node_modules; static + public were
# copied into it by the build script — copy the whole tree explicitly so
# the image is correct even if that script changes.
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=25s --retries=3 \
  CMD curl -f http://localhost:3000/ || exit 1
CMD ["node", "server.js"]
