# ═══════════════════════════════════════════════════════════════════
# DAK OS Go Backend — Multi-Stage Dockerfile
# ═══════════════════════════════════════════════════════════════════
# Stage 1: Build the Go binary
# Stage 2: Create a minimal production image (~15MB)
# ═══════════════════════════════════════════════════════════════════

# ─── Stage 1: Builder ───────────────────────────────────────────────
FROM golang:1.22-alpine AS builder

# Install git (needed for go mod download) and ca-certificates (for HTTPS)
RUN apk add --no-cache git ca-certificates

WORKDIR /build

# Copy go.mod and go.sum first for better layer caching
COPY go.mod go.sum ./
RUN go mod download

# Copy source code
COPY . .

# Build the binary as a static binary (no CGO for smaller image)
# CGO_ENABLED=0 → static binary, no libc dependency
# GOOS=linux → Linux binary for Docker
# GOARCH=amd64 → x86_64 (change to arm64 for Apple Silicon / AWS Graviton)
# -ldflags="-s -w" → strip debug info and symbol table for smaller binary
# -trimpath → remove file system paths from binary for reproducibility
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -ldflags="-s -w" -trimpath \
    -o /dakos-server \
    ./cmd/server/

# ─── Stage 2: Production ────────────────────────────────────────────
FROM alpine:3.20

# Install ca-certificates for HTTPS calls to external APIs
# Install tzdata for timezone support
RUN apk add --no-cache ca-certificates tzdata

# Create a non-root user for security
RUN addgroup -S dakos && adduser -S dakos -G dakos

# Copy the binary from the builder stage
COPY --from=builder /dakos-server /app/dakos-server

# Set ownership
RUN chown -R dakos:dakos /app

# Switch to non-root user
USER dakos

WORKDIR /app

# Expose the API port
EXPOSE 8080

# Health check — hit the health endpoint every 30 seconds
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080/api/v1/health || exit 1

# Run the server
ENTRYPOINT ["/app/dakos-server"]
