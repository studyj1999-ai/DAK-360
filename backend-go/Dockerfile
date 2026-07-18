# ═══════════════════════════════════════════════════════════════════
# DAK OS Go Backend — Multi-Stage Dockerfile
# ═══════════════════════════════════════════════════════════════════
# Compatible with: Render, Fly.io, Docker Compose, Kubernetes, VPS
# 
# Render: Uses PORT env var (10000 on free tier)
# Docker: Uses SERVER_PORT env var (default 8080)
# Both: Configured via environment variables in config.go
# ═══════════════════════════════════════════════════════════════════

# ─── Stage 1: Builder ───────────────────────────────────────────────
FROM golang:1.22-alpine AS builder

# Install git (needed for go mod download) and ca-certificates (for HTTPS)
RUN apk add --no-cache git ca-certificates

WORKDIR /build

# Copy go.mod first for layer caching
COPY go.mod ./
# Create empty go.sum if it doesn't exist (go mod download will populate it)
RUN touch go.sum
RUN go mod download
# Download all dependencies and generate go.sum
RUN go mod tidy 2>/dev/null || true

# Copy source code
COPY . .

# Build the binary as a static binary (no CGO for smaller image)
# CGO_ENABLED=0 → static binary, no libc dependency
# GOOS=linux → Linux binary for Docker
# GOARCH=amd64 → x86_64 (change to arm64 for ARM servers)
# -ldflags="-s -w" → strip debug info and symbol table for smaller binary
# -trimpath → remove file system paths from binary for reproducibility
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -ldflags="-s -w" -trimpath \
    -o /dakos-server \
    ./cmd/server/

# ─── Stage 2: Production (~15MB) ────────────────────────────────────
FROM alpine:3.20

# Install ca-certificates for HTTPS calls to external APIs
# Install tzdata for timezone support
# Install wget for health checks
RUN apk add --no-cache ca-certificates tzdata wget

# Create a non-root user for security
RUN addgroup -S dakos && adduser -S dakos -G dakos

# Copy the binary from the builder stage
COPY --from=builder /dakos-server /app/dakos-server

# Set ownership
RUN chown -R dakos:dakos /app

# Switch to non-root user
USER dakos

WORKDIR /app

# Expose port — Render sets PORT env var (10000), Docker uses 8080
# The Go app reads SERVER_PORT from env (set in render.yaml / docker-compose)
EXPOSE 8080 10000

# Health check — works with both Docker Compose (port 8080) and Render (port 10000)
# Render also uses healthCheckPath in render.yaml for its own checks
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider \
    http://localhost:${SERVER_PORT:-8080}/api/v1/health || exit 1

# Run the server — reads PORT/SERVER_PORT from environment
ENTRYPOINT ["/app/dakos-server"]
