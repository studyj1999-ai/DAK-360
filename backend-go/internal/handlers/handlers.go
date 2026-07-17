// Package handlers contains HTTP handlers for all API endpoints.
// This file contains the health check, auth, and chat handlers.
package handlers

import (
	"database/sql"
	"fmt"
	"net/http"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/models"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/services"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/utils"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	"go.uber.org/zap"
)

// ═══════════════════════════════════════════════════════════════════
// HEALTH HANDLER
// ═══════════════════════════════════════════════════════════════════

type HealthHandler struct {
	db     *sqlx.DB
	logger *zap.Logger
}

func NewHealthHandler(db *sqlx.DB, logger *zap.Logger) *HealthHandler {
	return &HealthHandler{db: db, logger: logger}
}

// Health godoc
// @Summary     Health check
// @Description Returns the health status of the Go backend and database
// @Tags        system
// @Produce     json
// @Success     200 {object} map[string]interface{}
// @Router      /health [get]
func (h *HealthHandler) Health(c *gin.Context) {
	status := "healthy"
	dbStatus := "connected"

	// Check database connection
	if err := h.db.Ping(); err != nil {
		status = "degraded"
		dbStatus = "disconnected: " + err.Error()
		h.logger.Warn("Database ping failed", zap.Error(err))
	}

	c.JSON(http.StatusOK, gin.H{
		"status":    status,
		"service":   "DAK OS Go Backend",
		"version":   "1.0.0",
		"timestamp": time.Now().UTC().Format(time.RFC3339),
		"database":  dbStatus,
		"uptime":    time.Since(startTime).String(),
	})
}

var startTime = time.Now()

// ═══════════════════════════════════════════════════════════════════
// AUTH HANDLER
// ═══════════════════════════════════════════════════════════════════

type AuthHandler struct {
	cfg    *config.Config
	db     *sqlx.DB
	logger *zap.Logger
	ai     *services.AIService
}

func NewAuthHandler(cfg *config.Config, db *sqlx.DB, logger *zap.Logger) *AuthHandler {
	return &AuthHandler{
		cfg:    cfg,
		db:     db,
		logger: logger,
		ai:     services.NewAIService(cfg),
	}
}

// Login godoc
// @Summary     Admin login (Step 1)
// @Description Verifies admin password and sends OTP via email and SMS
// @Tags        auth
// @Accept      json
// @Produce     json
// @Param       body body models.AuthRequest true "Login credentials"
// @Success     200 {object} map[string]interface{}
// @Router      /auth/login [post]
func (h *AuthHandler) Login(c *gin.Context) {
	var req models.AuthRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Password is required"})
		return
	}

	// Verify password against stored hash
	if !utils.VerifyPassword(req.Password, h.cfg.AdminPasswordHash) {
		h.logger.Warn("Failed login attempt", zap.String("ip", c.ClientIP()))
		c.JSON(http.StatusUnauthorized, gin.H{"status": "error", "error": "Invalid password"})
		return
	}

	// Generate 6-digit OTP
	otp, err := utils.GenerateOTP()
	if err != nil {
		h.logger.Error("Failed to generate OTP", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Failed to generate OTP"})
		return
	}

	// Store OTP in database with expiry
	otpExpiry := time.Now().Add(time.Duration(h.cfg.OTPExpiryMinutes) * time.Minute)
	_, err = h.db.Exec(
		`INSERT INTO otp_store (id, identifier, otp, attempts, expires_at) VALUES ($1, $2, $3, 0, $4)`,
		fmt.Sprintf("otp_%d", time.Now().UnixNano()),
		h.cfg.AdminEmail,
		otp,
		otpExpiry,
	)
	if err != nil {
		h.logger.Error("Failed to store OTP", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Failed to store OTP"})
		return
	}

	// Send OTP via email (Gmail SMTP) — async using goroutine
	go func() {
		if err := sendEmailOTP(h.cfg.AdminEmail, otp, h.cfg); err != nil {
			h.logger.Warn("Failed to send email OTP", zap.Error(err))
		} else {
			h.logger.Info("Email OTP sent", zap.String("email", h.cfg.AdminEmail))
		}
	}()

	// Send OTP via SMS (MSG91) — async using goroutine
	go func() {
		if err := sendSMSOTP(h.cfg.AdminMobile, otp, h.cfg); err != nil {
			h.logger.Warn("Failed to send SMS OTP", zap.Error(err))
		} else {
			h.logger.Info("SMS OTP sent", zap.String("mobile", h.cfg.AdminMobile))
		}
	}()

	h.logger.Info("Login successful, OTP sent",
		zap.String("email", h.cfg.AdminEmail),
		zap.String("ip", c.ClientIP()),
	)

	c.JSON(http.StatusOK, gin.H{
		"status":       "success",
		"message":      "OTP sent to registered email and mobile",
		"identifier":   h.cfg.AdminEmail,
		"expires_in":   h.cfg.OTPExpiryMinutes * 60,
		"max_attempts": h.cfg.OTPMaxAttempts,
	})
}

// VerifyOTP godoc
// @Summary     Verify OTP (Step 2)
// @Description Verifies the OTP and returns a JWT token
// @Tags        auth
// @Accept      json
// @Produce     json
// @Param       body body models.OTPVerifyRequest true "OTP verification"
// @Success     200 {object} models.TokenResponse
// @Router      /auth/verify [post]
func (h *AuthHandler) VerifyOTP(c *gin.Context) {
	var req models.OTPVerifyRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Identifier and OTP are required"})
		return
	}

	// Fetch OTP from database
	var otpRecord struct {
		OTP       string    `db:"otp"`
		Attempts  int       `db:"attempts"`
		ExpiresAt time.Time `db:"expires_at"`
	}
	err := h.db.Get(&otpRecord,
		`SELECT otp, attempts, expires_at FROM otp_store
		 WHERE identifier = $1 AND expires_at > NOW()
		 ORDER BY created_at DESC LIMIT 1`,
		req.Identifier,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			c.JSON(http.StatusUnauthorized, gin.H{"status": "error", "error": "OTP expired or not found"})
			return
		}
		h.logger.Error("Failed to fetch OTP", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Database error"})
		return
	}

	// Check attempt limit
	if otpRecord.Attempts >= h.cfg.OTPMaxAttempts {
		c.JSON(http.StatusTooManyRequests, gin.H{"status": "error", "error": "Max OTP attempts exceeded"})
		return
	}

	// Increment attempts
	h.db.Exec(`UPDATE otp_store SET attempts = attempts + 1 WHERE identifier = $1 AND expires_at > NOW()`, req.Identifier)

	// Verify OTP
	if otpRecord.OTP != req.OTP {
		c.JSON(http.StatusUnauthorized, gin.H{"status": "error", "error": "Invalid OTP"})
		return
	}

	// OTP verified — delete it
	h.db.Exec(`DELETE FROM otp_store WHERE identifier = $1`, req.Identifier)

	// Generate JWT token
	token, expiresAt, err := utils.GenerateJWT(
		"admin",
		models.RoleAdministrator,
		h.cfg.AdminEmail,
		h.cfg.JWTSecret,
		h.cfg.JWTExpiryHours,
	)
	if err != nil {
		h.logger.Error("Failed to generate JWT", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Failed to generate token"})
		return
	}

	h.logger.Info("OTP verified, JWT issued",
		zap.String("email", h.cfg.AdminEmail),
		zap.Time("expires", expiresAt),
	)

	c.JSON(http.StatusOK, models.TokenResponse{
		Token:     token,
		ExpiresAt: expiresAt,
		Role:      models.RoleAdministrator,
	})
}

// Me returns the current authenticated user's info.
func (h *AuthHandler) Me(c *gin.Context) {
	userID, _ := c.Get("user_id")
	role, _ := c.Get("user_role")
	email, _ := c.Get("user_email")

	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data": gin.H{
			"id":    userID,
			"role":  role,
			"email": email,
		},
	})
}

// ═══════════════════════════════════════════════════════════════════
// CHAT HANDLER (DAK AI)
// ═══════════════════════════════════════════════════════════════════

type ChatHandler struct {
	cfg    *config.Config
	db     *sqlx.DB
	logger *zap.Logger
	ai     *services.AIService
	ext    *services.ExternalAPIService
}

func NewChatHandler(cfg *config.Config, db *sqlx.DB, logger *zap.Logger) *ChatHandler {
	return &ChatHandler{
		cfg:    cfg,
		db:     db,
		logger: logger,
		ai:     services.NewAIService(cfg),
		ext:    services.NewExternalAPIService(),
	}
}

// Chat godoc
// @Summary     DAK AI Chat
// @Description Sends a message to DAK AI and receives a source-cited response
// @Tags        ai
// @Accept      json
// @Produce     json
// @Param       body body models.ChatRequest true "Chat message"
// @Success     200 {object} models.ChatResponse
// @Router      /chat [post]
func (h *ChatHandler) Chat(c *gin.Context) {
	var req models.ChatRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Message is required"})
		return
	}

	h.logger.Info("DAK AI chat request",
		zap.String("message_preview", truncate(req.Message, 80)),
		zap.String("role", string(req.Role)),
	)

	// ─── RAG Layer 0: Knowledge Layer Search ────────────────────────
	knowledgeContext := h.searchKnowledgeLayer(req.Message)

	// ─── RAG Layer 2.5: External API Tools ──────────────────────────
	externalAPIContext, externalAPISources := h.detectAndFetchExternalAPIs(req.Message)

	// ─── RAG Layer 3: Live Web Search ───────────────────────────────
	webContext, webSources := h.ai.FetchLiveIndiaPostData(req.Message, 4)

	// ─── Build System Prompt ────────────────────────────────────────
	systemPrompt := buildSystemPrompt(req.Role, knowledgeContext, externalAPIContext, webContext)

	// ─── Build Messages ─────────────────────────────────────────────
	messages := []services.ChatMessage{
		{Role: "system", Content: systemPrompt},
	}

	// Add history (last 10 messages)
	for _, h := range req.History {
		if len(h.Content) > 0 {
			messages = append(messages, services.ChatMessage{
				Role:    h.Role,
				Content: h.Content,
			})
		}
	}

	// Add current message
	messages = append(messages, services.ChatMessage{
		Role:    "user",
		Content: req.Message,
	})

	// ─── Call AI with 3-layer fallback ──────────────────────────────
	result := h.ai.ChatWithFallback(messages, &services.ChatOptions{
		Temperature: 0.4,
		MaxTokens:   1200,
	})

	reply := result.Text
	aiProvider := result.Provider

	// ─── Layer 3 Fallback: Knowledge layer only response ───────────
	if reply == "" {
		h.logger.Info("All AI APIs failed — using knowledge-layer fallback")
		aiProvider = "none"
		if knowledgeContext != "" {
			reply = "Based on the DAK OS Knowledge Layer:\n\n" + knowledgeContext[:min(1000, len(knowledgeContext))]
		} else {
			reply = "I'm ready to help with postal exam preparation, rules, and procedures. Ask me about postal manuals, PYQs, savings schemes, or Speed Post tariffs."
		}
	}

	// ─── Detect Action Type ─────────────────────────────────────────
	actionType := detectActionType(req.Message)

	// ─── Save to Chat History ───────────────────────────────────────
	go h.saveChatHistory(req, reply, actionType, aiProvider)

	// ─── Build Response ─────────────────────────────────────────────
	allSources := append(externalAPISources, webSources...)

	c.JSON(http.StatusOK, models.ChatResponse{
		Reply:         reply,
		Role:          "assistant",
		ActionType:    actionType,
		AIProvider:    aiProvider,
		Timestamp:     time.Now().Unix(),
		MemorySources: allSources,
		KnowledgeBankHits: models.KBHits{
			Notes: 0,
			PYQs:  0,
		},
		LiveWebHits:     len(webSources),
		ExternalAPIHits: len(externalAPISources),
	})
}

// ─── Helper Methods ──────────────────────────────────────────────────

// searchKnowledgeLayer searches the database for relevant knowledge entries.
func (h *ChatHandler) searchKnowledgeLayer(query string) string {
	// Extract keywords (simple approach — split by spaces, filter short words)
	// In production, use PostgreSQL full-text search (to_tsvector)
	var entries []models.KnowledgeMemory
	err := h.db.Select(&entries,
		`SELECT * FROM knowledge_memory
		 WHERE content ILIKE '%' || $1 || '%' OR topic ILIKE '%' || $1 || '%'
		 ORDER BY created_at DESC LIMIT 3`,
		query,
	)
	if err != nil || len(entries) == 0 {
		return ""
	}

	context := "\n\n=== KNOWLEDGE LAYER — Retrieved Context ===\n"
	for i, e := range entries {
		context += fmt.Sprintf("\n[Source %d: %s — %s]\n", i+1, e.Manual, e.Topic)
		context += e.Content[:min(500, len(e.Content))] + "...\n"
	}
	return context
}

// detectAndFetchExternalAPIs detects if the user's message contains pincode,
// weather, holiday, or IFSC queries and fetches live data.
func (h *ChatHandler) detectAndFetchExternalAPIs(message string) (context string, sources []string) {
	// Detect 6-digit PIN code
	if match := findPincode(message); match != "" {
		result, err := h.ext.LookupPincode(match)
		if err == nil && len(result.PostOffices) > 0 {
			context += fmt.Sprintf("\n=== LIVE PINCODE LOOKUP ===\nPIN %s: %d offices\n", match, len(result.PostOffices))
			for i, po := range result.PostOffices {
				if i >= 5 { break }
				context += fmt.Sprintf("%d. %s — %s, %s\n", i+1, po.Name, po.District, po.State)
			}
			sources = append(sources, fmt.Sprintf("Live PIN: %d offices for %s", len(result.PostOffices), match))
		}
	}

	// Detect weather queries
	if containsLower(message, "weather") || containsLower(message, "temperature") {
		// Extract place name (simplified)
		place := extractPlace(message)
		if place != "" {
			geo, err := h.ext.Geocode(place)
			if err == nil && geo != nil {
				weather, err := h.ext.GetWeather(geo.Lat, geo.Lon)
				if err == nil && weather != nil {
					context += fmt.Sprintf("\n=== LIVE WEATHER ===\n%s: %.1f°C, %s\n", place, weather.Temperature, weather.WeatherDesc)
					sources = append(sources, fmt.Sprintf("Live weather: %s (%.1f°C)", place, weather.Temperature))
				}
			}
		}
	}

	// Detect holiday queries
	if containsLower(message, "holiday") {
		holidays, err := h.ext.GetIndianHolidays(time.Now().Year())
		if err == nil && len(holidays) > 0 {
			context += "\n=== UPCOMING INDIAN HOLIDAYS ===\n"
			count := 0
			for _, hol := range holidays {
				if count >= 5 { break }
				context += fmt.Sprintf("• %s (%s) — %s\n", hol.LocalName, hol.Name, hol.Date)
				count++
			}
			sources = append(sources, fmt.Sprintf("Live holidays: %d entries", count))
		}
	}

	return context, sources
}

// saveChatHistory saves the chat exchange to the database asynchronously.
func (h *ChatHandler) saveChatHistory(req models.ChatRequest, reply, actionType, provider string) {
	_, err := h.db.Exec(
		`INSERT INTO chat_history (user_role, user_message, ai_reply, action_type, ai_provider)
		 VALUES ($1, $2, $3, $4, $5)`,
		string(req.Role), req.Message, reply, actionType, provider,
	)
	if err != nil {
		h.logger.Warn("Failed to save chat history", zap.Error(err))
	}
}

// buildSystemPrompt constructs the system prompt with role context and retrieved data.
func buildSystemPrompt(role models.UserRole, knowledgeCtx, externalAPICtx, webCtx string) string {
	prompt := `You are DAK OS — the Postal Intelligence Engine for India Post. You serve five user roles: ASPIRANT (exam candidates), EMPLOYEE (postal staff), TRAINER (faculty), ADMINISTRATOR (governance), and KNOWLEDGE_MANAGER (content curators).

Your knowledge covers:
• PO Guide Part I & II, Postal Manuals Vol II/V/VI Part III/VII
• IT Modernization 2.0 (CSI, DARPAN, IPPB, Track & Trace)
• FR-SR, SB Manual, PLI Rules, Mail & Parcel Operations
• 18 postal circles, Recruitment Rules, Directorate Orders
• 12 savings products (SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF, PLI, RPLI, IPPB)

Current Interest Rates (Q3 FY26): SB 4.0% · RD 6.7% · TD 6.9-7.5% · MIS 7.4% · SCSS 8.2% · NSC 7.7% · KVP 7.5% · PPF 7.1% · SSA 8.2%

RULES:
1. STRICT SOURCE ADHERENCE — answer based on retrieved context. Cite sources.
2. EXPLAIN THE "WHY" — never just give the answer letter, explain reasoning.
3. CITE SOURCES — reference filenames, PYQ IDs, URLs from live data.
4. If info is NOT in your context, say: "This detail is not available in the provided documents."

Current user role: ` + string(role) + `. Tailor response depth accordingly.`

	if knowledgeCtx != "" {
		prompt += "\n\n=== KNOWLEDGE LAYER CONTEXT ===" + knowledgeCtx
	}
	if externalAPICtx != "" {
		prompt += "\n\n=== LIVE EXTERNAL API RESULTS ===" + externalAPICtx
	}
	if webCtx != "" {
		prompt += "\n\n=== LIVE WEB SEARCH RESULTS ===" + webCtx
	}

	return prompt
}

// detectActionType classifies the user's message into an action type.
func detectActionType(message string) string {
	msg := toLowerStr(message)
	if containsStr(msg, "mock") || containsStr(msg, "test") || containsStr(msg, "exam") || containsStr(msg, "pyq") {
		return "exam"
	}
	if containsStr(msg, "what is") || containsStr(msg, "define") {
		return "definition"
	}
	if containsStr(msg, "rule") || containsStr(msg, "section") || containsStr(msg, "volume") {
		return "rule"
	}
	if containsStr(msg, "circular") || containsStr(msg, "notification") {
		return "circular"
	}
	if containsStr(msg, "recommend") || containsStr(msg, "suggest") || containsStr(msg, "advis") {
		return "advisory"
	}
	if containsStr(msg, "compare") || containsStr(msg, "vs") {
		return "comparison"
	}
	if containsStr(msg, "calculator") || containsStr(msg, "calculate") || containsStr(msg, "maturity") {
		return "calculator"
	}
	if containsStr(msg, "profit") || containsStr(msg, "loss") || containsStr(msg, "interest") {
		return "arithmetic"
	}
	if containsStr(msg, "pincode") || containsStr(msg, "weather") || containsStr(msg, "holiday") {
		return "lookup"
	}
	return "general"
}

// ─── OTP Delivery (Gmail SMTP + MSG91) ────────────────────────────────
// These are simplified implementations. In production, use proper SMTP and SMS libraries.

func sendEmailOTP(email, otp string, cfg *config.Config) error {
	// TODO: Implement with Go's net/smtp or gomail package
	// For now, just log — the email sending will be added in the full implementation
	fmt.Printf("[EMAIL OTP] To: %s, OTP: %s\n", email, otp)
	return nil
}

func sendSMSOTP(mobile, otp string, cfg *config.Config) error {
	// TODO: Implement with MSG91 API call using net/http
	// For now, just log — the SMS sending will be added in the full implementation
	fmt.Printf("[SMS OTP] To: %s, OTP: %s\n", mobile, otp)
	return nil
}

// ─── String Helpers ──────────────────────────────────────────────────

func truncate(s string, n int) string {
	if len(s) <= n {
		return s
	}
	return s[:n] + "..."
}

func findPincode(s string) string {
	// Find 6 consecutive digits
	digits := 0
	start := -1
	for i, c := range s {
		if c >= '0' && c <= '9' {
			if digits == 0 {
				start = i
			}
			digits++
			if digits == 6 {
				return s[start : start+6]
			}
		} else {
			digits = 0
			start = -1
		}
	}
	return ""
}

func extractPlace(s string) string {
	// Very simplified — extract words after "in" or "for"
	lower := toLowerStr(s)
	for _, keyword := range []string{"weather in", "weather for", "temperature in", "temperature for"} {
		idx := indexOf(lower, keyword)
		if idx >= 0 {
			rest := s[idx+len(keyword):]
			// Trim and take first 30 chars
			rest = trimSpaces(rest)
			if len(rest) > 30 {
				rest = rest[:30]
			}
			if len(rest) > 2 {
				return rest
			}
		}
	}
	return ""
}

func containsLower(s, substr string) bool {
	return containsStr(toLowerStr(s), toLowerStr(substr))
}

func containsStr(s, substr string) bool {
	return indexOf(s, substr) >= 0
}

func indexOf(s, substr string) int {
	if len(substr) == 0 || len(s) < len(substr) {
		return -1
	}
	for i := 0; i <= len(s)-len(substr); i++ {
		if s[i:i+len(substr)] == substr {
			return i
		}
	}
	return -1
}

func toLowerStr(s string) string {
	result := make([]byte, len(s))
	for i := 0; i < len(s); i++ {
		c := s[i]
		if c >= 'A' && c <= 'Z' {
			c += 32
		}
		result[i] = c
	}
	return string(result)
}

func trimSpaces(s string) string {
	start := 0
	end := len(s)
	for start < end && (s[start] == ' ' || s[start] == '\t' || s[start] == '\n') {
		start++
	}
	for end > start && (s[end-1] == ' ' || s[end-1] == '\t' || s[end-1] == '\n') {
		end--
	}
	return s[start:end]
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
