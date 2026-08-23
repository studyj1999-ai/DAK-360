package handlers

import (
	"database/sql"
	"net/http"
	"strings"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/intelligence"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	"go.uber.org/zap"
)

type EligibilityHandler struct {
	db     *sqlx.DB
	logger *zap.Logger
	now    func() time.Time
}

type eligibilityRequest struct {
	Domain      string `json:"domain"`
	DateOfBirth string `json:"dateOfBirth"`
}

type storedRule struct {
	ID               string     `db:"id"`
	RuleType         string     `db:"rule_type"`
	ConditionText    string     `db:"condition_text"`
	SourceDocumentID *string    `db:"source_document_id"`
	SourceExcerpt    string     `db:"source_excerpt"`
	SourcePage       *string    `db:"source_page"`
	EffectiveFrom    *time.Time `db:"effective_from"`
}

func NewEligibilityHandler(db *sqlx.DB, logger *zap.Logger) *EligibilityHandler {
	return &EligibilityHandler{db: db, logger: logger, now: time.Now}
}

// Check confirms whether the backend has current, verified structured rules to assess a scheme or insurance request.
// It intentionally does not guess any eligibility outcome when no such rule exists.
func (h *EligibilityHandler) Check(c *gin.Context) {
	var request eligibilityRequest
	if err := c.ShouldBindJSON(&request); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "A JSON body with domain and dateOfBirth is required"})
		return
	}
	request.Domain = strings.ToLower(strings.TrimSpace(request.Domain))
	if request.Domain != "scheme" && request.Domain != "insurance" {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "domain must be scheme or insurance"})
		return
	}
	age, err := intelligence.AgeOn(strings.TrimSpace(request.DateOfBirth), h.now())
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": err.Error()})
		return
	}

	var rules []storedRule
	err = h.db.SelectContext(c.Request.Context(), &rules, `
		SELECT id, rule_type, condition_text, source_document_id, source_excerpt, source_page, effective_from
		FROM knowledge_structured_rules
		WHERE domain = $1
		  AND rule_status = 'active'
		  AND verification_status = 'verified'
		  AND (effective_from IS NULL OR effective_from <= CURRENT_DATE)
		  AND (effective_until IS NULL OR effective_until >= CURRENT_DATE)
		ORDER BY effective_from DESC NULLS LAST`, request.Domain)
	if err != nil && err != sql.ErrNoRows {
		h.logger.Error("load eligibility rules", zap.Error(err), zap.String("domain", request.Domain))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Unable to load official eligibility rules"})
		return
	}
	if len(rules) == 0 {
		c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{
			"domain": request.Domain, "age": age, "determination": "official_information_unavailable",
			"message": "No current verified structured rules are available. DAK OS will not infer eligibility.",
		}})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{
		"domain": request.Domain, "age": age, "determination": "rules_available", "rules": rules,
	}})
}
