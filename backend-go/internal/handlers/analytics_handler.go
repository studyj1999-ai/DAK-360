// Package handlers contains HTTP handlers for the DAK 360 API analytics dashboard.
// This handler provides aggregated API usage statistics for the admin panel,
// including request counts, latency percentiles, error rates, top endpoints,
// and hourly traffic patterns.
package handlers

import (
	"math"
	"net/http"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/models"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	"go.uber.org/zap"
)

// AnalyticsHandler provides API monitoring and analytics dashboard data.
type AnalyticsHandler struct {
	db     *sqlx.DB
	logger *zap.Logger
	start  time.Time
}

// NewAnalyticsHandler creates a new AnalyticsHandler.
func NewAnalyticsHandler(db *sqlx.DB, logger *zap.Logger, startTime time.Time) *AnalyticsHandler {
	return &AnalyticsHandler{db: db, logger: logger, start: startTime}
}

// Overview returns the full analytics dashboard payload in a single response.
//
//	@Summary     API Analytics Dashboard
//	@Description Returns aggregated API usage statistics (total requests, latency, errors, top endpoints, hourly traffic)
//	@Tags        admin
//	@Produce     json
//	@Success     200 {object} models.AnalyticsOverview
//	@Router      /admin/analytics [get]
func (h *AnalyticsHandler) Overview(c *gin.Context) {
	overview := models.AnalyticsOverview{
		UptimeSeconds: int64(time.Since(h.start).Seconds()),
		TopEndpoints:  []models.EndpointStats{},
		HourlyToday:   []models.HourlyStats{},
		RecentErrors:  []models.AnalyticsLog{},
	}

	// --- 1. Total requests (all time) ---
	h.db.Get(&overview.TotalRequests,
		`SELECT COUNT(*) FROM api_logs`)

	// --- 2. Today's request count ---
	h.db.Get(&overview.TodayRequests,
		`SELECT COUNT(*) FROM api_logs WHERE created_at >= CURRENT_DATE`)

	// --- 3. Average response time (last 7 days for relevance) ---
	h.db.Get(&overview.AvgResponseMs,
		`SELECT COALESCE(AVG(response_time_ms), 0) FROM api_logs WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'`)

	// --- 4. P50 and P99 latency (percentile via OFFSET) ---
	h.db.Get(&overview.P50Ms,
		`SELECT COALESCE(response_time_ms, 0) FROM api_logs
		 WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
		 ORDER BY response_time_ms
		 OFFSET (SELECT COUNT(*)::int / 2 FROM api_logs WHERE created_at >= CURRENT_DATE - INTERVAL '7 days')
		 LIMIT 1`)

	h.db.Get(&overview.P99Ms,
		`SELECT COALESCE(response_time_ms, 0) FROM api_logs
		 WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
		 ORDER BY response_time_ms
		 OFFSET (SELECT (COUNT(*)::float * 0.99)::int FROM api_logs WHERE created_at >= CURRENT_DATE - INTERVAL '7 days')
		 LIMIT 1`)

	// --- 5. Error rate (last 7 days) ---
	var total7d, errors7d int64
	h.db.Get(&total7d, `SELECT COUNT(*) FROM api_logs WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'`)
	h.db.Get(&errors7d, `SELECT COUNT(*) FROM api_logs WHERE created_at >= CURRENT_DATE - INTERVAL '7 days' AND status_code >= 400`)
	if total7d > 0 {
		overview.ErrorRate = math.Round(float64(errors7d)/float64(total7d)*10000) / 100
	}

	// --- 6. Top 10 endpoints by request count (last 7 days) ---
	_ = h.db.Select(&overview.TopEndpoints,
		`SELECT method, path, COUNT(*) as count,
		        ROUND(AVG(response_time_ms)::numeric, 1) as avg_ms,
		        ROUND(COUNT(*) FILTER (WHERE status_code >= 400)::float / NULLIF(COUNT(*), 0) * 100, 1) as error_rate
		 FROM api_logs
		 WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
		 GROUP BY method, path
		 ORDER BY count DESC
		 LIMIT 10`)

	// --- 7. Hourly traffic today (24 bars for the chart) ---
	_ = h.db.Select(&overview.HourlyToday,
		`SELECT EXTRACT(HOUR FROM created_at)::int AS hour,
		        COUNT(*) as count,
		        ROUND(AVG(response_time_ms)::numeric, 1) as avg_ms
		 FROM api_logs
		 WHERE created_at >= CURRENT_DATE
		 GROUP BY hour
		 ORDER BY hour`)

	// --- 8. Recent 20 error requests (4xx/5xx) ---
	_ = h.db.Select(&overview.RecentErrors,
		`SELECT id, method, path, status_code, response_time_ms, ip_address, user_agent, user_role, created_at
		 FROM api_logs
		 WHERE status_code >= 400
		 ORDER BY created_at DESC
		 LIMIT 20`)

	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   overview,
	})
}

// Cleanup purges api_logs older than 30 days to keep the table lean
// on Supabase's free 500MB tier. Called by the admin or a cron job.
//
//	@Summary     Cleanup old analytics logs
//	@Description Deletes api_logs older than 30 days
//	@Tags        admin
//	@Produce     json
//	@Router      /admin/analytics/cleanup [post]
func (h *AnalyticsHandler) Cleanup(c *gin.Context) {
	result, err := h.db.Exec(
		`DELETE FROM api_logs WHERE created_at < CURRENT_DATE - INTERVAL '30 days'`)
	if err != nil {
		h.logger.Error("Analytics cleanup failed", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Cleanup failed"})
		return
	}

	deleted, _ := result.RowsAffected()
	h.logger.Info("Analytics cleanup completed", zap.Int64("deleted", deleted))

	c.JSON(http.StatusOK, gin.H{
		"status":  "success",
		"message": "Old logs purged",
		"deleted": deleted,
	})
}
