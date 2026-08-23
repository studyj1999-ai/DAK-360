// Package main is the entry point for the DAK OS Go backend.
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

        "github.com/studyj1999-ai/dak-os/backend-go/internal/config"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/database"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/knowledge"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/routes"

        "github.com/jmoiron/sqlx"
        "go.uber.org/zap"
)

// @title           DAK OS Go Backend API
// @version         1.0.0
// @description     Postal Intelligence Operating System — Go backend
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
        logger.Info("║  DAK OS Go Backend — Postal Intelligence OS          ║")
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

        // ─── Initialize Database (with retry) ────────────────────────────
        var db *sqlx.DB
        maxRetries := 5
        for i := 0; i < maxRetries; i++ {
                db, err = database.ConnectPostgres(cfg)
                if err == nil {
                        break
                }
                logger.Warn("PostgreSQL connection attempt failed, retrying...",
                        zap.Int("attempt", i+1),
                        zap.Int("max", maxRetries),
                        zap.String("db_host", cfg.DBHost),
                        zap.Error(err),
                )
                time.Sleep(5 * time.Second)
        }
        if err != nil {
                logger.Fatal("Failed to connect to PostgreSQL after retries",
                        zap.String("db_host", cfg.DBHost),
                        zap.String("hint", "Check: 1) DB_HOST is correct 2) DB_PASSWORD is correct 3) Supabase project is active (not paused) 4) IPv4/IPv6 issue — Render free tier doesn't support IPv6"),
                        zap.Error(err),
                )
        }
        defer db.Close()
        logger.Info("PostgreSQL connected successfully",
                zap.String("host", cfg.DBHost),
                zap.String("database", cfg.DBName),
        )

        // Run migrations
        if err := database.RunMigrations(db, logger); err != nil {
                logger.Fatal("Failed to run migrations", zap.Error(err))
        }
        logger.Info("Database migrations completed")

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
