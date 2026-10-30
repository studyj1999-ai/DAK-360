// Package middleware contains HTTP middleware for the Gin router.
// Includes CORS, JWT authentication, request logging, rate limiting,
// and panic recovery.
package middleware

import (
	"fmt"
	"net/http"
	"strings"
	"sync"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/utils"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

// ─── CORS Middleware ─────────────────────────────────────────────────

// CORS returns a middleware that handles Cross-Origin Resource Sharing.
// It allows the Next.js frontend (localhost:3000) to call the Go backend.
func CORS(cfg *config.Config) gin.HandlerFunc {
	origins := cfg.CORSOrigins()
	originSet := make(map[string]bool)
	for _, o := range origins {
		originSet[strings.TrimSpace(o)] = true
	}

	return func(c *gin.Context) {
		origin := c.Request.Header.Get("Origin")
		if originSet[origin] || originSet["*"] {
			c.Header("Access-Control-Allow-Origin", origin)
			c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
			c.Header("Access-Control-Allow-Headers", "Origin, Content-Type, Authorization, X-Requested-With")
			c.Header("Access-Control-Allow-Credentials", "true")
			c.Header("Access-Control-Max-Age", "86400")
		}

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(http.StatusNoContent)
			return
		}

		c.Next()
	}
}

// ─── JWT Auth Middleware ─────────────────────────────────────────────

// AuthRequired returns a middleware that verifies JWT tokens.
// It extracts the Bearer token from the Authorization header,
// verifies it, and sets the user ID and role in the context.
func AuthRequired(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, gin.H{
				"status": "error",
				"error":  "Authorization header required",
			})
			c.Abort()
			return
		}

		// Extract Bearer token
		parts := strings.SplitN(authHeader, " ", 2)
		if len(parts) != 2 || parts[0] != "Bearer" {
			c.JSON(http.StatusUnauthorized, gin.H{
				"status": "error",
				"error":  "Invalid authorization format. Use: Bearer <token>",
			})
			c.Abort()
			return
		}

		tokenString := parts[1]
		claims, err := utils.VerifyJWT(tokenString, cfg.JWTSecret)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{
				"status":  "error",
				"error":   "Invalid or expired token",
				"details": err.Error(),
			})
			c.Abort()
			return
		}

		// Set user info in context for downstream handlers
		c.Set("user_id", claims.UserID)
		c.Set("user_role", claims.Role)
		c.Set("user_email", claims.Email)

		c.Next()
	}
}

// RoleRequired returns a middleware that checks if the user has the required role.
// Must be used after AuthRequired.
func RoleRequired(roles ...string) gin.HandlerFunc {
	roleSet := make(map[string]bool)
	for _, r := range roles {
		roleSet[r] = true
	}

	return func(c *gin.Context) {
		userRole, exists := c.Get("user_role")
		if !exists {
			c.JSON(http.StatusUnauthorized, gin.H{
				"status": "error",
				"error":  "Authentication required",
			})
			c.Abort()
			return
		}

		roleStr := fmt.Sprintf("%v", userRole)
		if !roleSet[roleStr] && !roleSet["SUPER_ADMIN"] {
			c.JSON(http.StatusForbidden, gin.H{
				"status":         "error",
				"error":          "Insufficient permissions",
				"required_roles": roles,
			})
			c.Abort()
			return
		}

		c.Next()
	}
}

// ─── Logger Middleware ───────────────────────────────────────────────

// Logger returns a middleware that logs each request using structured logging.
func Logger(logger *zap.Logger) gin.HandlerFunc {
	return func(c *gin.Context) {
		start := time.Now()
		path := c.Request.URL.Path
		method := c.Request.Method

		c.Next()

		latency := time.Since(start)
		status := c.Writer.Status()
		size := c.Writer.Size()

		// Log based on status code
		if status >= 500 {
			logger.Error("HTTP Request",
				zap.String("method", method),
				zap.String("path", path),
				zap.Int("status", status),
				zap.Duration("latency", latency),
				zap.Int("size", size),
				zap.String("ip", c.ClientIP()),
			)
		} else if status >= 400 {
			logger.Warn("HTTP Request",
				zap.String("method", method),
				zap.String("path", path),
				zap.Int("status", status),
				zap.Duration("latency", latency),
				zap.Int("size", size),
				zap.String("ip", c.ClientIP()),
			)
		} else {
			logger.Info("HTTP Request",
				zap.String("method", method),
				zap.String("path", path),
				zap.Int("status", status),
				zap.Duration("latency", latency),
				zap.Int("size", size),
				zap.String("ip", c.ClientIP()),
			)
		}
	}
}

// ─── Rate Limiting (Simple In-Memory) ───────────────────────────────

// rateLimitEntry tracks request count and reset time for a client.
type rateLimitEntry struct {
	count   int
	resetAt time.Time
}

// RateLimit returns a middleware that limits requests per IP.
// maxRequests per window duration. Simple in-memory implementation.
// For production, use Redis-based rate limiting.
func RateLimit(maxRequests int, window time.Duration) gin.HandlerFunc {
	var (
		mu      sync.Mutex
		clients = make(map[string]*rateLimitEntry)
	)

	return func(c *gin.Context) {
		ip := c.ClientIP()

		mu.Lock()
		entry, exists := clients[ip]
		now := time.Now()

		if !exists || now.After(entry.resetAt) {
			clients[ip] = &rateLimitEntry{
				count:   1,
				resetAt: now.Add(window),
			}
			mu.Unlock()
			c.Next()
			return
		}

		entry.count++
		if entry.count > maxRequests {
			mu.Unlock()
			c.JSON(http.StatusTooManyRequests, gin.H{
				"status":  "error",
				"error":   "Rate limit exceeded",
				"details": fmt.Sprintf("Max %d requests per %v", maxRequests, window),
			})
			c.Abort()
			return
		}

		mu.Unlock()
		c.Next()
	}
}

// ─── Recovery Middleware ─────────────────────────────────────────────

// Recovery returns a middleware that recovers from panics and returns 500.
func Recovery(logger *zap.Logger) gin.HandlerFunc {
	return func(c *gin.Context) {
		defer func() {
			if err := recover(); err != nil {
				logger.Error("Panic recovered",
					zap.Any("error", err),
					zap.String("path", c.Request.URL.Path),
					zap.String("method", c.Request.Method),
				)
				c.JSON(http.StatusInternalServerError, gin.H{
					"status": "error",
					"error":  "Internal server error",
				})
				c.Abort()
			}
		}()
		c.Next()
	}
}
