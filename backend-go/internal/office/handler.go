package office

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

const sourceAttachmentRequired = "SOURCE_ATTACHMENT_REQUIRED"

type RuleReference struct {
	ID           string   `json:"id"`
	ManualCode   string   `json:"manualCode"`
	RuleNumber   string   `json:"ruleNumber"`
	Tags         []string `json:"tags"`
	SourceStatus string   `json:"sourceStatus"`
}

type CircularReference struct {
	ID           string `json:"id"`
	CircularNo   string `json:"circularNo"`
	Category     string `json:"category"`
	Circle       string `json:"circle,omitempty"`
	SourceStatus string `json:"sourceStatus"`
}

// These legacy reference identifiers are intentionally backend-owned metadata only.
// The former frontend titles, narrative text, dates, rates, eligibility, impact and
// action fields are not served because their original primary sources are unavailable.
var ruleReferences = []RuleReference{
	{ID: "rule-1", ManualCode: "PM_VOL_VIII", RuleNumber: "Rule 38", Tags: []string{"transfer", "establishment", "seniority"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-2", ManualCode: "FR_SR", RuleNumber: "FR 22-B", Tags: []string{"pay", "transfer", "fixation"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-3", ManualCode: "PO_GUIDE_1", RuleNumber: "PO Guide I §127", Tags: []string{"registration", "mail", "procedure"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-4", ManualCode: "PO_GUIDE_1", RuleNumber: "PO Guide I §195", Tags: []string{"compensation", "registration", "claim"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-5", ManualCode: "PO_GUIDE_1", RuleNumber: "PO Guide I §168", Tags: []string{"parcel", "weight", "limit"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-6", ManualCode: "PM_VOL_VIII", RuleNumber: "CCS Pension Rule 49", Tags: []string{"pension", "retirement", "service"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-7", ManualCode: "PM_VOL_VIII", RuleNumber: "CCS Conduct Rule 5", Tags: []string{"conduct", "politics", "restriction"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-8", ManualCode: "SB_MANUAL", RuleNumber: "SB Rule 7", Tags: []string{"savings bank", "interest", "scheme"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-9", ManualCode: "SB_MANUAL", RuleNumber: "MIS Rule 4", Tags: []string{"MIS", "scheme", "interest"}, SourceStatus: sourceAttachmentRequired},
	{ID: "rule-10", ManualCode: "SB_MANUAL", RuleNumber: "RD Rule 7", Tags: []string{"RD", "scheme", "deposit"}, SourceStatus: sourceAttachmentRequired},
}

var circularReferences = []CircularReference{
	{ID: "cir-1", CircularNo: "SB Order 09/2026", Category: "SB Order", SourceStatus: sourceAttachmentRequired},
	{ID: "cir-2", CircularNo: "Estt. 12/2025", Category: "Establishment", SourceStatus: sourceAttachmentRequired},
	{ID: "cir-3", CircularNo: "IT 23/2025", Category: "IT", SourceStatus: sourceAttachmentRequired},
	{ID: "cir-4", CircularNo: "Mail 09/2025", Category: "Mail Operations", SourceStatus: sourceAttachmentRequired},
	{ID: "cir-5", CircularNo: "TN/PLI/05/2025", Category: "PLI", Circle: "TN", SourceStatus: sourceAttachmentRequired},
	{ID: "cir-6", CircularNo: "RE/1-12/2026", Category: "Recruitment", Circle: "KA", SourceStatus: sourceAttachmentRequired},
}

type Handler struct{}

func NewHandler() *Handler { return &Handler{} }

func includes(value, query string) bool {
	return query == "" || strings.Contains(strings.ToLower(value), strings.ToLower(query))
}

func (h *Handler) ListRuleReferences(c *gin.Context) {
	query := c.Query("q")
	results := make([]RuleReference, 0, len(ruleReferences))
	for _, record := range ruleReferences {
		if includes(strings.Join(append([]string{record.RuleNumber, record.ManualCode}, record.Tags...), " "), query) {
			results = append(results, record)
		}
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": results})
}

func (h *Handler) ListCircularReferences(c *gin.Context) {
	query, category := c.Query("q"), c.Query("category")
	results := make([]CircularReference, 0, len(circularReferences))
	for _, record := range circularReferences {
		if (category == "" || strings.EqualFold(category, record.Category)) && includes(strings.Join([]string{record.CircularNo, record.Category, record.Circle}, " "), query) {
			results = append(results, record)
		}
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": results})
}
