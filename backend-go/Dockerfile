# ═══════════════════════════════════════════════════════════════════
# DAK OS Go Backend — Multi-Stage Dockerfile
# ═══════════════════════════════════════════════════════════════════
# Compatible with: Render, Fly.io, Docker Compose, Kubernetes, VPS
# ═══════════════════════════════════════════════════════════════════

# ─── Stage 1: Builder ───────────────────────────────────────────────
FROM golang:1.22-alpine AS builder

RUN apk add --no-cache git ca-certificates

WORKDIR /build

# Copy the entire backend-go directory (includes go.mod, source, etc.)
COPY . .

# Download all dependencies — this creates go.sum automatically
RUN go mod download && go mod verify

# Build the binary
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -ldflags="-s -w" -trimpath \
    -o /dakos-server \
    ./cmd/server/

# ─── Stage 2: Production (~15MB) ────────────────────────────────────
FROM alpine:3.20

RUN apk add --no-cache ca-certificates tzdata wget

RUN addgroup -S dakos && adduser -S dakos -G dakos

COPY --from=builder /dakos-server /app/dakos-server

RUN chown -R dakos:dakos /app

USER dakos
WORKDIR /app

EXPOSE 8080 10000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider \
    http://localhost:${SERVER_PORT:-8080}/api/v1/health || exit 1

ENTRYPOINT ["/app/dakos-server"]
