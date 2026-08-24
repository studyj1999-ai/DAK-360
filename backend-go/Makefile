# ═══════════════════════════════════════════════════════════════════
# DAK 360 Go Backend — Makefile
# ═══════════════════════════════════════════════════════════════════
# Common development commands for building, testing, and deploying
# the DAK 360 Go backend.
#
# Usage:
#   make run          — Start the server locally
#   make build        — Build the binary
#   make test         — Run all tests
#   make lint         — Run golangci-lint
#   make docker       — Build Docker image
#   make up           — Start all services (docker-compose)
#   make down         — Stop all services
#   make migrate      — Run database migrations
#   make swagger      — Generate Swagger docs
#   make clean        — Clean build artifacts
# ═══════════════════════════════════════════════════════════════════

# ─── Variables ──────────────────────────────────────────────────────
BINARY=dakos-server
MAIN=./cmd/server/
DOCKER_IMAGE=dakos/backend:latest
GO=go
GOFLAGS=-v

# ─── Default Target ─────────────────────────────────────────────────
.PHONY: all
all: clean build

# ─── Development ────────────────────────────────────────────────────

.PHONY: run
run: ## Start the Go server locally
	$(GO) run $(MAIN)

.PHONY: dev
dev: ## Start with hot reload (requires air: go install github.com/air-verse/air@latest)
	air -c .air.toml

.PHONY: build
build: ## Build the production binary
	$(GO) build $(GOFLAGS) -ldflags="-s -w" -trimpath -o $(BINARY) $(MAIN)

.PHONY: clean
clean: ## Clean build artifacts
	rm -f $(BINARY) coverage.out coverage.html
	$(GO) clean -cache 2>/dev/null || true

# ─── Testing ────────────────────────────────────────────────────────

.PHONY: test
test: ## Run all tests
	$(GO) test -v -race -cover ./...

.PHONY: test-short
test-short: ## Run only short tests (skip integration)
	$(GO) test -v -short ./...

.PHONY: coverage
coverage: ## Generate test coverage report
	$(GO) test -race -coverprofile=coverage.out ./...
	$(GO) tool cover -html=coverage.out -o coverage.html
	@echo "Coverage report: coverage.html"

.PHONY: bench
bench: ## Run benchmarks
	$(GO) test -bench=. -benchmem ./...

# ─── Linting ────────────────────────────────────────────────────────

.PHONY: lint
lint: ## Run golangci-lint (install: go install github.com/golangci/golangci-lint/cmd/golangci-lint@latest)
	golangci-lint run --timeout 5m ./...

.PHONY: fmt
fmt: ## Format Go code
	$(GO) fmt ./...
	@gofmt -s -w .

.PHONY: vet
vet: ## Run go vet
	$(GO) vet ./...

# ─── Dependencies ──────────────────────────────────────────────────

.PHONY: deps
deps: ## Download and tidy dependencies
	$(GO) mod download
	$(GO) mod tidy

.PHONY: deps-update
deps-update: ## Update all dependencies
	$(GO) get -u ./...
	$(GO) mod tidy

# ─── Docker ─────────────────────────────────────────────────────────

.PHONY: docker
docker: ## Build the Docker image
	docker build -t $(DOCKER_IMAGE) .

.PHONY: docker-run
docker-run: ## Run the Docker image
	docker run --rm -p 8080:8080 --env-file .env $(DOCKER_IMAGE)

.PHONY: up
up: ## Start all services with docker-compose
	docker-compose up -d
	@echo "Backend: http://localhost:8080"
	@echo "Health:  http://localhost:8080/api/v1/health"

.PHONY: down
down: ## Stop all services
	docker-compose down

.PHONY: up-fullstack
up-fullstack: ## Start all services including frontend
	docker-compose --profile fullstack up -d

.PHONY: logs
logs: ## View backend logs
	docker-compose logs -f backend

.PHONY: ps
ps: ## List running containers
	docker-compose ps

# ─── Database ───────────────────────────────────────────────────────

.PHONY: migrate
migrate: ## Run database migrations (auto-runs on server start)
	@echo "Migrations run automatically on server startup."

.PHONY: psql
psql: ## Connect to PostgreSQL via psql
	docker-compose exec postgres psql -U dakos -d dakos

.PHONY: redis-cli
redis-cli: ## Connect to Redis via redis-cli
	docker-compose exec redis redis-cli

# ─── Swagger / Documentation ───────────────────────────────────────

.PHONY: swagger
swagger: ## Generate Swagger docs (requires swag: go install github.com/swaggo/swag/cmd/swag@latest)
	swag init -g cmd/server/main.go -o docs/swagger --parseDependency --parseInternal

# ─── CI/CD ─────────────────────────────────────────────────────────

.PHONY: ci
ci: fmt lint vet test ## Run all CI checks locally
	@echo "✓ All CI checks passed"

# ─── Help ──────────────────────────────────────────────────────────

.PHONY: help
help: ## Show this help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'
