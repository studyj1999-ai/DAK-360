// Package routes sets up the Gin router with all API endpoints.
// It mirrors the Next.js API routes and adds versioning (/api/v1/).
package routes

import (
        "time"

        "github.com/studyj1999-ai/dak-os/backend-go/internal/config"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/database"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/handlers"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/middleware"

        "github.com/gin-gonic/gin"
        "github.com/jmoiron/sqlx"
        "go.uber.org/zap"
)

// SetupRouter creates and configures the Gin router with all routes.
// This is the single source of truth for all API endpoints.
func SetupRouter(
        cfg *config.Config,
        db *sqlx.DB,
        redis *database.RedisClient,
        logger *zap.Logger,
) *gin.Engine {
        // Set Gin mode based on config
        if cfg.IsProduction() {
                gin.SetMode(gin.ReleaseMode)
        }

        router := gin.New()

        // ─── Global Middleware ───────────────────────────────────────────
        router.Use(middleware.Recovery(logger))
        router.Use(middleware.Logger(logger))
        router.Use(middleware.CORS(cfg))
        router.Use(middleware.RateLimit(100, 60*time.Second)) // 100 req/min per IP

        // ─── Initialize Handlers ─────────────────────────────────────────
        healthHandler := handlers.NewHealthHandler(db, logger)
        authHandler := handlers.NewAuthHandler(cfg, db, logger)
        chatHandler := handlers.NewChatHandler(cfg, db, logger)
        knowledgeHandler := handlers.NewKnowledgeHandler(cfg, db, logger)
        pincodeHandler := handlers.NewPincodeHandler(logger)
        weatherHandler := handlers.NewWeatherHandler(logger)
        geocodeHandler := handlers.NewGeocodeHandler(logger)
        holidaysHandler := handlers.NewHolidaysHandler(logger)
        calcHandler := handlers.NewCalculatorHandler(logger)

        // ─── API v1 Group ────────────────────────────────────────────────
        v1 := router.Group("/api/v1")
        {
                // Health check (no auth required)
                v1.GET("/health", healthHandler.Health)

                // Authentication (no auth required for login/verify)
                auth := v1.Group("/auth")
                {
                        auth.POST("/login", authHandler.Login)       // Step 1: password → OTP
                        auth.POST("/verify", authHandler.VerifyOTP)   // Step 2: OTP → JWT
                        auth.GET("/me", middleware.AuthRequired(cfg), authHandler.Me) // Get current user
                }

                // DAK AI Chat (no auth required — public access)
                v1.POST("/chat", chatHandler.Chat)

                // Knowledge Layer
                knowledge := v1.Group("/knowledge")
                {
                        knowledge.POST("/query", knowledgeHandler.Query)           // Search knowledge layer
                        knowledge.GET("/live", knowledgeHandler.LiveSearch)        // Live web search
                        knowledge.POST("/ingest", middleware.AuthRequired(cfg), knowledgeHandler.Ingest) // Upload PDFs (auth)
                }

                // External APIs (all free, no keys — public access)
                external := v1.Group("/external")
                {
                        external.GET("/pincode", pincodeHandler.Lookup)   // India Post pincode
                        external.GET("/weather", weatherHandler.Get)      // Open-Meteo weather
                        external.GET("/geocode", geocodeHandler.Lookup)   // Nominatim geocoding
                        external.GET("/holidays", holidaysHandler.List)   // Indian holidays
                }

                // Postal Calculators (public access)
                v1.GET("/calculators/postage", calcHandler.Postage)

                // Admin-only routes
                admin := v1.Group("/admin")
                admin.Use(middleware.AuthRequired(cfg))
                admin.Use(middleware.RoleRequired("ADMINISTRATOR", "SUPER_ADMIN"))
                {
                        // Question rescoring, user management, etc.
                        // (implement as needed)
                }
        }

        // ─── Root Route ──────────────────────────────────────────────────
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
                zap.Int("endpoints", 12),
                zap.String("base", "/api/v1"),
        )

        return router
}
