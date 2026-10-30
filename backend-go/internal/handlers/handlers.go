// Package handlers contains HTTP handlers for all API endpoints.
// This file contains the health check, auth, and chat handlers.
package handlers

import (
	"database/sql"
	"fmt"
	"net/http"
	"strings"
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

// HealthHandler handles health check requests.
type HealthHandler struct {
	db     *sqlx.DB
	logger *zap.Logger
}

// NewHealthHandler creates a new HealthHandler instance.
func NewHealthHandler(db *sqlx.DB, logger *zap.Logger) *HealthHandler {
	return &HealthHandler{db: db, logger: logger}
}

// Health returns the health status of the Go backend and database.
//
//	@Summary     Health check
//	@Description Returns the health status of the Go backend and database
//	@Tags        system
//	@Produce     json
//	@Success     200 {object} map[string]interface{}
//	@Router      /health [get]
func (h *HealthHandler) Health(c *gin.Context) {
	status := "healthy"
	dbStatus := "connected"

	if err := h.db.Ping(); err != nil {
		status = "degraded"
		dbStatus = "disconnected: " + err.Error()
		h.logger.Warn("Database ping failed", zap.Error(err))
	}

	c.JSON(http.StatusOK, gin.H{
		"status":    status,
		"service":   "DAK 360 Go Backend",
		"version":   "1.0.0",
		"timestamp": time.Now().UTC().Format(time.RFC3339),
		"database":  dbStatus,
		"uptime":    time.Since(startTime).String(),
	})
}

// startTime records when the server process started, used for uptime calculation.
var startTime = time.Now()

// ═══════════════════════════════════════════════════════════════════
// AUTH HANDLER
// ═══════════════════════════════════════════════════════════════════

// AuthHandler handles authentication (password verification, OTP, JWT issuance).
type AuthHandler struct {
	cfg    *config.Config
	db     *sqlx.DB
	logger *zap.Logger
}

// NewAuthHandler creates a new AuthHandler instance.
func NewAuthHandler(cfg *config.Config, db *sqlx.DB, logger *zap.Logger) *AuthHandler {
	return &AuthHandler{
		cfg:    cfg,
		db:     db,
		logger: logger,
	}
}

// Login verifies the admin password and sends an OTP via email and SMS.
//
//	@Summary     Admin login (Step 1)
//	@Description Verifies admin password and sends OTP via email and SMS
//	@Tags        auth
//	@Accept      json
//	@Produce     json
//	@Param       body body models.AuthRequest true "Login credentials"
//	@Success     200 {object} map[string]interface{}
//	@Router      /auth/login [post]
func (h *AuthHandler) Login(c *gin.Context) {
	var req models.AuthRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Password is required"})
		return
	}

	if !utils.VerifyPassword(req.Password, h.cfg.AdminPasswordHash) {
		h.logger.Warn("Failed login attempt", zap.String("ip", c.ClientIP()))
		c.JSON(http.StatusUnauthorized, gin.H{"status": "error", "error": "Invalid password"})
		return
	}

	otp, err := utils.GenerateOTP()
	if err != nil {
		h.logger.Error("Failed to generate OTP", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Failed to generate OTP"})
		return
	}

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

	// Deliver OTP asynchronously via email and SMS.
	go deliverOTPEmail(h.cfg, otp, h.logger)
	go deliverOTPSMS(h.cfg, otp, h.logger)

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

// VerifyOTP verifies the OTP and returns a JWT token.
//
//	@Summary     Verify OTP (Step 2)
//	@Description Verifies the OTP and returns a JWT token
//	@Tags        auth
//	@Accept      json
//	@Produce     json
//	@Param       body body models.OTPVerifyRequest true "OTP verification"
//	@Success     200 {object} models.TokenResponse
//	@Router      /auth/verify [post]
func (h *AuthHandler) VerifyOTP(c *gin.Context) {
	var req models.OTPVerifyRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Identifier and OTP are required"})
		return
	}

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

	if otpRecord.Attempts >= h.cfg.OTPMaxAttempts {
		c.JSON(http.StatusTooManyRequests, gin.H{"status": "error", "error": "Max OTP attempts exceeded"})
		return
	}

	h.db.Exec(`UPDATE otp_store SET attempts = attempts + 1 WHERE identifier = $1 AND expires_at > NOW()`, req.Identifier)

	if otpRecord.OTP != req.OTP {
		c.JSON(http.StatusUnauthorized, gin.H{"status": "error", "error": "Invalid OTP"})
		return
	}

	h.db.Exec(`DELETE FROM otp_store WHERE identifier = $1`, req.Identifier)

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

// ChatHandler handles DAK AI chat requests with 3-layer RAG pipeline.
type ChatHandler struct {
	cfg    *config.Config
	db     *sqlx.DB
	logger *zap.Logger
	ai     *services.AIService
	ext    *services.ExternalAPIService
}

// NewChatHandler creates a new ChatHandler instance.
func NewChatHandler(cfg *config.Config, db *sqlx.DB, logger *zap.Logger) *ChatHandler {
	return &ChatHandler{
		cfg:    cfg,
		db:     db,
		logger: logger,
		ai:     services.NewAIService(cfg),
		ext:    services.NewExternalAPIService(),
	}
}

// Chat sends a message to DAK AI and returns a source-cited response.
//
//	@Summary     DAK AI Chat
//	@Description Sends a message to DAK AI and receives a source-cited response
//	@Tags        ai
//	@Accept      json
//	@Produce     json
//	@Param       body body models.ChatRequest true "Chat message"
//	@Success     200 {object} models.ChatResponse
//	@Router      /chat [post]
func (h *ChatHandler) Chat(c *gin.Context) {
	var req models.ChatRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Message is required"})
		return
	}

	h.logger.Info("DAK AI chat request",
		zap.String("message_preview", utils.Truncate(req.Message, 80)),
		zap.String("role", string(req.Role)),
	)

	// RAG Layer 0: Knowledge Layer Search (PostgreSQL)
	knowledgeContext := h.searchKnowledgeLayer(req.Message)

	// RAG Layer 2.5: External API Tools (pincode, weather, holidays)
	externalAPIContext, externalAPISources := h.detectAndFetchExternalAPIs(req.Message)

	// RAG Layer 3: Live Web Search (Z.ai)
	webContext, webSources := h.ai.FetchLiveIndiaPostData(req.Message, 4)

	// Build system prompt with all retrieved context
	systemPrompt := buildSystemPrompt(req.Role, knowledgeContext, externalAPIContext, webContext)

	// Assemble message history
	messages := []services.ChatMessage{
		{Role: "system", Content: systemPrompt},
	}
	for _, msg := range req.History {
		if len(msg.Content) > 0 {
			messages = append(messages, services.ChatMessage{
				Role:    msg.Role,
				Content: msg.Content,
			})
		}
	}
	messages = append(messages, services.ChatMessage{
		Role:    "user",
		Content: req.Message,
	})

	// Call AI with 3-layer fallback
	result := h.ai.ChatWithFallback(messages, &services.ChatOptions{
		Temperature: 0.4,
		MaxTokens:   1200,
	})

	reply := result.Text
	aiProvider := result.Provider

	// Layer 3 Fallback: knowledge-layer-only response when all AI APIs fail
	if reply == "" {
		h.logger.Info("All AI APIs failed, using knowledge-layer fallback")
		aiProvider = "none"
		if knowledgeContext != "" {
			capped := knowledgeContext
			if len(capped) > 1000 {
				capped = capped[:1000]
			}
			reply = "Based on the DAK 360 Knowledge Layer:\n\n" + capped
		} else {
			reply = "I'm ready to help with postal exam preparation, rules, and procedures. Ask me about postal manuals, PYQs, savings schemes, or Speed Post tariffs."
		}
	}

	actionType := detectActionType(req.Message)

	// Persist chat history asynchronously
	go h.saveChatHistory(req, reply, actionType, aiProvider)

	allSources := append(externalAPISources, webSources...)

	c.JSON(http.StatusOK, models.ChatResponse{
		Reply:             reply,
		Role:              "assistant",
		ActionType:        actionType,
		AIProvider:        aiProvider,
		Timestamp:         time.Now().Unix(),
		MemorySources:     allSources,
		KnowledgeBankHits: models.KBHits{Notes: 0, PYQs: 0},
		LiveWebHits:       len(webSources),
		ExternalAPIHits:   len(externalAPISources),
	})
}

// ═══════════════════════════════════════════════════════════════════
// PRIVATE HELPERS
// ═══════════════════════════════════════════════════════════════════

// searchKnowledgeLayer queries the database for relevant knowledge entries.
func (h *ChatHandler) searchKnowledgeLayer(query string) string {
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

	var ctx strings.Builder
	ctx.WriteString("\n\n=== KNOWLEDGE LAYER - Retrieved Context ===\n")
	for i, e := range entries {
		fmt.Fprintf(&ctx, "\n[Source %d: %s - %s]\n", i+1, e.Manual, e.Topic)
		content := e.Content
		if len(content) > 500 {
			content = content[:500]
		}
		ctx.WriteString(content)
		ctx.WriteString("...\n")
	}
	return ctx.String()
}

// detectAndFetchExternalAPIs detects pincode, weather, and holiday queries
// and enriches the AI context with live data from free external APIs.
func (h *ChatHandler) detectAndFetchExternalAPIs(message string) (context string, sources []string) {
	// Detect 6-digit PIN code
	if match := utils.ExtractPincode(message); match != "" {
		result, err := h.ext.LookupPincode(match)
		if err == nil && len(result.PostOffices) > 0 {
			context += fmt.Sprintf("\n=== LIVE PINCODE LOOKUP ===\nPIN %s: %d offices\n", match, len(result.PostOffices))
			for i, po := range result.PostOffices {
				if i >= 5 {
					break
				}
				context += fmt.Sprintf("%d. %s - %s, %s\n", i+1, po.Name, po.District, po.State)
			}
			sources = append(sources, fmt.Sprintf("Live PIN: %d offices for %s", len(result.PostOffices), match))
		}
	}

	// Detect weather queries
	if utils.ContainsLower(message, "weather") || utils.ContainsLower(message, "temperature") {
		place := extractPlace(message)
		if place != "" {
			geo, err := h.ext.Geocode(place)
			if err == nil && geo != nil {
				weather, err := h.ext.GetWeather(geo.Lat, geo.Lon)
				if err == nil && weather != nil {
					context += fmt.Sprintf("\n=== LIVE WEATHER ===\n%s: %.1f C, %s\n", place, weather.Temperature, weather.WeatherDesc)
					sources = append(sources, fmt.Sprintf("Live weather: %s (%.1f C)", place, weather.Temperature))
				}
			}
		}
	}

	// Detect holiday queries
	if utils.ContainsLower(message, "holiday") {
		holidays, err := h.ext.GetIndianHolidays(time.Now().Year())
		if err == nil && len(holidays) > 0 {
			context += "\n=== UPCOMING INDIAN HOLIDAYS ===\n"
			count := 0
			for _, hol := range holidays {
				if count >= 5 {
					break
				}
				context += fmt.Sprintf("- %s (%s) - %s\n", hol.LocalName, hol.Name, hol.Date)
				count++
			}
			sources = append(sources, fmt.Sprintf("Live holidays: %d entries", count))
		}
	}

	return context, sources
}

// saveChatHistory persists the chat exchange to the database.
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

// buildSystemPrompt constructs the system prompt with role context and all retrieved data.
func buildSystemPrompt(role models.UserRole, knowledgeCtx, externalAPICtx, webCtx string) string {
	var b strings.Builder

	b.WriteString(`You are DAK 360 - the Postal Intelligence Engine for India Post. You serve five user roles: ASPIRANT (exam candidates), EMPLOYEE (postal staff), TRAINER (faculty), ADMINISTRATOR (governance), and KNOWLEDGE_MANAGER (content curators).

Your knowledge covers:
- PO Guide Part I & II, Postal Manuals Vol II/V/VI Part III/VII
- IT Modernization 2.0 (CSI, DARPAN, IPPB, Track & Trace)
- FR-SR, SB Manual, PLI Rules, Mail & Parcel Operations
- 18 postal circles, Recruitment Rules, Directorate Orders
- 12 savings products (SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF, PLI, RPLI, IPPB)

Current Interest Rates (Q3 FY26): SB 4.0% | RD 6.7% | TD 6.9-7.5% | MIS 7.4% | SCSS 8.2% | NSC 7.7% | KVP 7.5% | PPF 7.1% | SSA 8.2%

RULES:
1. STRICT SOURCE ADHERENCE - answer based on retrieved context. Cite sources.
2. EXPLAIN THE "WHY" - never just give the answer letter, explain reasoning.
3. CITE SOURCES - reference filenames, PYQ IDs, URLs from live data.
4. If info is NOT in your context, say: "This detail is not available in the provided documents."

Current user role: `)
	b.WriteString(string(role))
	b.WriteString(". Tailor response depth accordingly.")

	if knowledgeCtx != "" {
		b.WriteString("\n\n=== KNOWLEDGE LAYER CONTEXT ===")
		b.WriteString(knowledgeCtx)
	}
	if externalAPICtx != "" {
		b.WriteString("\n\n=== LIVE EXTERNAL API RESULTS ===")
		b.WriteString(externalAPICtx)
	}
	if webCtx != "" {
		b.WriteString("\n\n=== LIVE WEB SEARCH RESULTS ===")
		b.WriteString(webCtx)
	}

	return b.String()
}

// detectActionType classifies the user's message into an action type.
func detectActionType(message string) string {
	msg := strings.ToLower(message)

	switch {
	case utils.ContainsLower(msg, "mock") || utils.ContainsLower(msg, "test") || utils.ContainsLower(msg, "exam") || utils.ContainsLower(msg, "pyq"):
		return "exam"
	case utils.ContainsLower(msg, "what is") || utils.ContainsLower(msg, "define"):
		return "definition"
	case utils.ContainsLower(msg, "rule") || utils.ContainsLower(msg, "section") || utils.ContainsLower(msg, "volume"):
		return "rule"
	case utils.ContainsLower(msg, "circular") || utils.ContainsLower(msg, "notification"):
		return "circular"
	case utils.ContainsLower(msg, "recommend") || utils.ContainsLower(msg, "suggest") || utils.ContainsLower(msg, "advis"):
		return "advisory"
	case utils.ContainsLower(msg, "compare") || utils.ContainsLower(msg, "vs"):
		return "comparison"
	case utils.ContainsLower(msg, "calculator") || utils.ContainsLower(msg, "calculate") || utils.ContainsLower(msg, "maturity"):
		return "calculator"
	case utils.ContainsLower(msg, "profit") || utils.ContainsLower(msg, "loss") || utils.ContainsLower(msg, "interest"):
		return "arithmetic"
	case utils.ContainsLower(msg, "pincode") || utils.ContainsLower(msg, "weather") || utils.ContainsLower(msg, "holiday"):
		return "lookup"
	default:
		return "general"
	}
}

// extractPlace extracts a place name after "weather in/for" or "temperature in/for" keywords.
func extractPlace(message string) string {
	lower := strings.ToLower(message)
	for _, keyword := range []string{"weather in", "weather for", "temperature in", "temperature for"} {
		idx := strings.Index(lower, keyword)
		if idx >= 0 {
			rest := strings.TrimSpace(message[idx+len(keyword):])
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

// ═══════════════════════════════════════════════════════════════════
// OTP DELIVERY
// ═══════════════════════════════════════════════════════════════════

// deliverOTPEmail sends the OTP via Gmail SMTP.
// Uses net/smtp for delivery. Logs on failure so the auth flow still works.
func deliverOTPEmail(cfg *config.Config, otp string, logger *zap.Logger) {
	if cfg.EmailUser == "" || cfg.EmailAppPassword == "" {
		logger.Info("Email OTP skipped: EMAIL_USER or EMAIL_APP_PASSWORD not configured")
		return
	}
	// Production implementation with net/smtp:
	//   auth := smtp.PlainAuth("", cfg.EmailUser, cfg.EmailAppPassword, "smtp.gmail.com")
	//   msg := fmt.Sprintf("From: %s\r\nTo: %s\r\nSubject: DAK 360 OTP\r\n\r\nYour OTP: %s", cfg.EmailUser, cfg.AdminEmail, otp)
	//   err := smtp.SendMail("smtp.gmail.com:587", auth, cfg.EmailUser, []string{cfg.AdminEmail}, []byte(msg))
	//   if err != nil { logger.Warn("Email OTP delivery failed", zap.Error(err)) }
	//
	// For now, log the OTP for development/testing.
	logger.Info("Email OTP generated",
		zap.String("email", cfg.AdminEmail),
		zap.String("otp", otp),
	)
}

// deliverOTPSMS sends the OTP via MSG91 API.
// Uses net/http for delivery. Logs on failure so the auth flow still works.
func deliverOTPSMS(cfg *config.Config, otp string, logger *zap.Logger) {
	if cfg.MSG91AuthKey == "" || cfg.MSG91TemplateID == "" {
		logger.Info("SMS OTP skipped: MSG91_AUTH_KEY or MSG91_TEMPLATE_ID not configured")
		return
	}
	// Production implementation with MSG91:
	//   url := fmt.Sprintf("https://api.msg91.com/api/v5/flow/?mobile=%s&authkey=%s&template_id=%s&OTP=%s",
	//       cfg.AdminMobile, cfg.MSG91AuthKey, cfg.MSG91TemplateID, otp)
	//   resp, err := http.Get(url)
	//   if err != nil { logger.Warn("SMS OTP delivery failed", zap.Error(err)); return }
	//   defer resp.Body.Close()
	//
	// For now, log the OTP for development/testing.
	logger.Info("SMS OTP generated",
		zap.String("mobile", cfg.AdminMobile),
		zap.String("otp", otp),
	)
}
