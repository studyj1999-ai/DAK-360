// Package routes sets up the Gin router with all API endpoints.
// This is the single source of truth for all API routes in DAK OS.
package routes

import (
        "time"

        "github.com/studyj1999-ai/dak-os/backend-go/internal/config"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/database"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/handlers"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/knowledge"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/middleware"

        "github.com/gin-gonic/gin"
        "github.com/jmoiron/sqlx"
        "go.uber.org/zap"
)

// SetupRouter creates and configures the Gin router with all routes,
// middleware, and handler dependencies.
func SetupRouter(
        cfg *config.Config,
        db *sqlx.DB,
        redis *database.RedisClient,
        logger *zap.Logger,
) *gin.Engine {
        if cfg.IsProduction() {
                gin.SetMode(gin.ReleaseMode)
        }

        router := gin.New()

        // Global middleware: recovery, structured logging, CORS, rate limiting, analytics.
        // Analytics is placed after Logger so it captures response status/latency.
        router.Use(middleware.Recovery(logger))
        router.Use(middleware.Logger(logger))
        router.Use(middleware.CORS(cfg))
        router.Use(middleware.RateLimit(100, 60*time.Second))
        router.Use(middleware.Analytics(db, logger))

        // Initialize all handlers.
        healthHandler := handlers.NewHealthHandler(db, logger)
        authHandler := handlers.NewAuthHandler(cfg, db, logger)
        chatHandler := handlers.NewChatHandler(cfg, db, logger)
        knowledgeHandler := handlers.NewKnowledgeHandler(cfg, db, logger)
        pincodeHandler := handlers.NewPincodeHandler(logger)
        weatherHandler := handlers.NewWeatherHandler(logger)
        geocodeHandler := handlers.NewGeocodeHandler(logger)
        holidaysHandler := handlers.NewHolidaysHandler(logger)
        ifscHandler := handlers.NewIFSCHandler(logger)
        calcHandler := handlers.NewCalculatorHandler(logger)
        analyticsHandler := handlers.NewAnalyticsHandler(db, logger, time.Now())

        // API v1 route group.
        v1 := router.Group("/api/v1")
        {
                // System
                v1.GET("/health", healthHandler.Health)

                // Authentication (public for login/verify, JWT-protected for /me)
                auth := v1.Group("/auth")
                {
                        auth.POST("/login", authHandler.Login)
                        auth.POST("/verify", authHandler.VerifyOTP)
                        auth.GET("/me", middleware.AuthRequired(cfg), authHandler.Me)
                }

                // DAK AI Chat (public access)
                v1.POST("/chat", chatHandler.Chat)

                // Knowledge Layer (RAG + live search)
                knowledgeGroup := v1.Group("/knowledge")
                {
                        knowledgeGroup.POST("/query", knowledgeHandler.Query)
                        knowledgeGroup.GET("/live", knowledgeHandler.LiveSearch)
                        knowledgeGroup.POST("/ingest", middleware.AuthRequired(cfg), knowledgeHandler.Ingest)
                }

                // Academy — Exam Study System (knowledge brain powered)
                academyHandler := knowledge.NewAcademyHandler()
                academy := v1.Group("/academy")
                {
                        academy.GET("/syllabus", academyHandler.GetSyllabus)
                        academy.GET("/chapters", academyHandler.ListChapters)
                        academy.GET("/chapters/:id", academyHandler.GetChapter)
                        academy.GET("/questions", academyHandler.GetQuestions)
                        academy.POST("/mock-test/start", academyHandler.StartMockTest)
                        academy.POST("/mock-test/submit", academyHandler.SubmitMockTest)
                        academy.GET("/search", academyHandler.SearchKnowledge)
                        academy.GET("/brain/stats", academyHandler.BrainStats)
                }

                // External APIs (all free, no API keys required — public access)
                external := v1.Group("/external")
                {
                        external.GET("/pincode", pincodeHandler.Lookup)
                        external.GET("/weather", weatherHandler.Get)
                        external.GET("/geocode", geocodeHandler.Lookup)
                        external.GET("/holidays", holidaysHandler.List)
                        external.GET("/ifsc", ifscHandler.Lookup)
                }

                // Postal Calculators (public access)
                v1.GET("/calculators/postage", calcHandler.Postage)

                // Admin-only routes (JWT + role-protected)
                admin := v1.Group("/admin")
                admin.Use(middleware.AuthRequired(cfg))
                admin.Use(middleware.RoleRequired("ADMINISTRATOR", "SUPER_ADMIN"))
                {
                        admin.GET("/analytics", analyticsHandler.Overview)
                        admin.POST("/analytics/cleanup", analyticsHandler.Cleanup)
                }
        }

        // Root route — service metadata.
        router.GET("/", func(c *gin.Context) {
                c.JSON(200, gin.H{
                        "name":    "DAK OS Go Backend",
                        "version": "1.0.0",
                        "status":  "running",
                        "docs":    "/api/v1/health",
                        "api":     "/api/v1",
                })
        })

        logger.Info("Routes configured",
                zap.Int("endpoints", 24),
                zap.String("base", "/api/v1"),
                zap.String("academy", "/api/v1/academy/*"),
        )

        return router
}