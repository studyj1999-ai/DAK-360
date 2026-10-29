// Package main is the entry point for the DAK 360 Go backend.
// It initializes configuration, knowledge brain, database, routes, and
// starts the HTTP server with graceful shutdown support.
package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/academy"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/database"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/knowledge"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/routes"

	"go.uber.org/zap"
)

// @title           DAK 360 Go Backend API
// @version         1.0.0
// @description     Postal Knowledge, Services & Learning — Go backend
// @host            localhost:8080
// @BasePath        /api/v1
func main() {
	// ─── Initialize Logger ───────────────────────────────────────────
	var logger *zap.Logger
	var err error

	if os.Getenv("GIN_MODE") == "release" {
		logger, err = zap.NewProduction()
	} else {
		logger, err = zap.NewDevelopment()
	}
	if err != nil {
		log.Fatalf("Failed to initialize logger: %v", err)
	}
	defer logger.Sync()

	logger.Info("╔══════════════════════════════════════════════════════╗")
	logger.Info("║  DAK 360 Go Backend — Postal Knowledge & Learning          ║")
	logger.Info("║  Built with Gin + PostgreSQL + Clean Architecture    ║")
	logger.Info("╚══════════════════════════════════════════════════════╝")

	// ─── Load Configuration ──────────────────────────────────────────
	cfg, err := config.Load()
	if err != nil {
		logger.Fatal("Failed to load configuration", zap.Error(err))
	}
	// Initialize Knowledge Brain (BEFORE database - works offline)
	knowledge.InitStore()
	logger.Info("Knowledge brain initialized",
		zap.Int("chapters", len(knowledge.GlobalStore.Chapters)),
		zap.Int("questions", len(knowledge.GlobalStore.Questions)),
	)

	logger.Info("Configuration loaded",
		zap.String("env", cfg.AppEnv),
		zap.String("port", cfg.ServerPort),
		zap.String("db_host", cfg.DBHost),
	)

	// ─── Open PostgreSQL (lazy handle) ────────────────────────────────
	// The server must boot even when the database is unreachable (paused
	// Supabase project, dashboard env vars not set yet, transient DNS).
	// The old code retried 5 times and exited — the container died, the
	// health check never answered, and Render marked every deploy failed.
	// Now the server starts immediately, /api/v1/health reports
	// "degraded", and the background loop below connects + migrates +
	// seeds as soon as the database comes back.
	db, err := database.OpenPostgres(cfg)
	if err != nil {
		logger.Fatal("Failed to open PostgreSQL handle", zap.Error(err))
	}
	defer db.Close()

	go func() {
		for attempt := 1; ; attempt++ {
			ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
			pingErr := db.PingContext(ctx)
			cancel()
			if pingErr == nil {
				if migErr := database.RunMigrations(db, logger); migErr != nil {
					logger.Warn("Database migrations failed — retrying in background", zap.Error(migErr))
				} else if seedErr := academy.Seed(db); seedErr != nil {
					logger.Warn("Academy seed failed — retrying in background", zap.Error(seedErr))
				} else {
					logger.Info("Database ready — migrations and academy seed complete",
						zap.String("host", cfg.DBHost),
						zap.String("database", cfg.DBName))
					return
				}
			} else if attempt <= 3 || attempt%20 == 0 {
				// First attempts, then a heartbeat roughly every five minutes.
				logger.Warn("PostgreSQL unreachable — serving in degraded mode (knowledge endpoints stay live); retrying in background",
					zap.Int("attempt", attempt),
					zap.String("db_host", cfg.DBHost),
					zap.String("hint", "Check Render dashboard env vars (DB_HOST / DB_USER / DB_PASSWORD / DB_NAME) and that the Supabase project is unpaused"),
					zap.Error(pingErr))
			}
			time.Sleep(15 * time.Second)
		}
	}()

	// ─── Initialize Redis (optional, for caching) ────────────────────
	var redisClient *database.RedisClient
	if cfg.RedisURL != "" {
		redisClient, err = database.ConnectRedis(cfg)
		if err != nil {
			logger.Warn("Redis connection failed (caching disabled)", zap.Error(err))
		} else {
			logger.Info("Redis connected successfully")
			defer redisClient.Close()
		}
	}

	// ─── Initialize Router ───────────────────────────────────────────
	router := routes.SetupRouter(cfg, db, redisClient, logger)

	// ─── Start HTTP Server with Graceful Shutdown ────────────────────
	srv := &http.Server{
		Addr:         fmt.Sprintf(":%s", cfg.ServerPort),
		Handler:      router,
		ReadTimeout:  30 * time.Second,
		WriteTimeout: 90 * time.Second, // Long timeout for AI calls
		IdleTimeout:  120 * time.Second,
	}

	// Start server in a goroutine
	go func() {
		logger.Info("HTTP server starting",
			zap.String("addr", srv.Addr),
			zap.String("mode", cfg.GinMode),
		)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			logger.Fatal("Server failed to start", zap.Error(err))
		}
	}()

	// ─── Graceful Shutdown ───────────────────────────────────────────
	// Wait for interrupt signal (SIGINT, SIGTERM)
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	logger.Info("Shutting down server...")

	// Give outstanding requests 30 seconds to complete
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := srv.Shutdown(ctx); err != nil {
		logger.Fatal("Server forced to shutdown", zap.Error(err))
	}

	logger.Info("Server exited gracefully. Goodbye! 👋")
}
