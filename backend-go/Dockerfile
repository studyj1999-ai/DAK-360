# ═══════════════════════════════════════════════════════════════════
# DAK OS Go Backend — Multi-Stage Dockerfile
# ═══════════════════════════════════════════════════════════════════
# Compatible with: Render, Fly.io, Docker Compose, Kubernetes, VPS
# 
# IMPORTANT: This Dockerfile lives at backend-go/Dockerfile but Render
# uses the REPO ROOT as the Docker build context. So we must
# COPY backend-go/ ./ to get just the Go source code.
# ═══════════════════════════════════════════════════════════════════

# ─── Stage 1: Builder ───────────────────────────────────────────────
FROM golang:1.22-alpine AS builder

RUN apk add --no-cache git ca-certificates

WORKDIR /build

# Copy ONLY the backend-go directory (not the entire repo)
# Render uses repo root as build context, so go.mod is at backend-go/go.mod
COPY backend-go/ ./

# Resolve all dependencies (direct + indirect) and create go.sum
# go mod tidy adds missing indirect deps that go mod download doesn't
RUN go mod tidy

# Verify all dependencies are downloaded correctly
RUN go mod download

# Build the binary (verbose output for debugging)
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -v -ldflags="-s -w" -trimpath \
    -o /dakos-server \
    cmd/server/main.go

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
