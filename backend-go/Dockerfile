# ═══════════════════════════════════════════════════════════════════
# DAK 360 Go Backend — Multi-Stage Dockerfile
# ═══════════════════════════════════════════════════════════════════

# ─── Stage 1: Builder ───────────────────────────────────────────────
FROM golang:1.22-alpine AS builder

RUN apk add --no-cache git ca-certificates

WORKDIR /build

# Cache-bust layer — forces Docker to invalidate all subsequent layers
# This ensures the Go binary is recompiled with the latest source code
ARG CACHEBUST=1
RUN echo "Build timestamp: ${CACHEBUST}"

# The Docker build context is backend-go in both Render blueprints and CI.
# Keep this relative so `go.mod` and the server source are always present.
COPY . ./

# Resolve all dependencies
RUN go mod tidy && go mod download

# Build the binary. -p=2 caps parallel package compilation so peak memory
# stays well inside Render's free-tier builder (512MB).
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -v -p=2 -ldflags="-s -w" -trimpath \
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
