// Package middleware provides HTTP middleware for the Gin router.
// This file implements the API request analytics middleware that records
// every request to PostgreSQL for monitoring and dashboard visualization.
package middleware

import (
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	"go.uber.org/zap"
)

// Analytics returns a middleware that records every API request to the
// api_logs table for monitoring. The DB insert is fire-and-forget
// (non-blocking) so it never slows down the response.
//
// Paths under /api/v1/health are skipped to avoid flooding logs with
// health-check pings from Render, Vercel, and monitoring services.
func Analytics(db *sqlx.DB, logger *zap.Logger) gin.HandlerFunc {
	// Pre-compile the insert statement for efficiency.
	insertSQL := `INSERT INTO api_logs (method, path, status_code, response_time_ms, ip_address, user_agent, user_role)
	              VALUES ($1, $2, $3, $4, $5, $6, $7)`

	return func(c *gin.Context) {
		start := time.Now()
		path := c.Request.URL.Path
		method := c.Request.Method

		// Process the request normally.
		c.Next()

		// Skip health-check pings from Render/Vercel/uptime monitors.
		if path == "/api/v1/health" || path == "/" {
			return
		}

		latencyMs := time.Since(start).Milliseconds()
		status := c.Writer.Status()

		// Extract user role from JWT context (set by AuthRequired middleware).
		userRole := "anonymous"
		if role, exists := c.Get("user_role"); exists {
			userRole = strings.TrimSpace(strings.ToLower(role.(string)))
		}

		// Truncate user agent to 500 chars to stay within column limit.
		ua := c.Request.UserAgent()
		if len(ua) > 500 {
			ua = ua[:500]
		}

		// Fire-and-forget: insert in a goroutine so we never block the response.
		go func() {
			_, err := db.Exec(insertSQL,
				method, path, status, latencyMs,
				c.ClientIP(), ua, userRole,
			)
			if err != nil {
				// Only log at debug level — analytics should never crash the app.
				logger.Debug("Analytics log insert failed", zap.Error(err))
			}
		}()
	}
}
