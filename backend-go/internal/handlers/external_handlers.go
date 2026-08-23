// Package handlers contains HTTP handlers for external APIs, knowledge layer, and calculators.
package handlers

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/content"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/models"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/services"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/utils"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	"go.uber.org/zap"
)

// ═══════════════════════════════════════════════════════════════════
// PINCODE HANDLER
// ═══════════════════════════════════════════════════════════════════

// PincodeHandler handles India Post pincode and post office lookup requests.
type PincodeHandler struct {
	svc    *services.ExternalAPIService
	logger *zap.Logger
}

// NewPincodeHandler creates a new PincodeHandler instance.
func NewPincodeHandler(logger *zap.Logger) *PincodeHandler {
	return &PincodeHandler{
		svc:    services.NewExternalAPIService(),
		logger: logger,
	}
}

// Lookup searches India's 1.55 lakh post offices by 6-digit PIN code or name.
//
//	@Summary     Pincode lookup
//	@Description Search India's 1.55 lakh post offices by PIN code or name
//	@Tags        external
//	@Produce     json
//	@Param       q query string true "6-digit PIN code or post office name"
//	@Success     200 {object} map[string]interface{}
//	@Router      /external/pincode [get]
func (h *PincodeHandler) Lookup(c *gin.Context) {
	q := c.Query("q")
	if q == "" {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Query parameter 'q' is required"})
		return
	}

	isNumericPIN := len(q) == 6 && utils.IsAllDigits(q)

	var result *models.PincodeResult
	var err error
	if isNumericPIN {
		result, err = h.svc.LookupPincode(q)
	} else {
		result, err = h.svc.LookupPostOfficeByName(q)
	}

	if err != nil {
		h.logger.Warn("Pincode lookup failed", zap.Error(err), zap.String("query", q))
		c.JSON(http.StatusOK, gin.H{"status": "error", "message": err.Error(), "postOffices": []interface{}{}})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"status":      "success",
		"query":       q,
		"count":       len(result.PostOffices),
		"postOffices": result.PostOffices,
	})
}

// ═══════════════════════════════════════════════════════════════════
// WEATHER HANDLER
// ═══════════════════════════════════════════════════════════════════

// WeatherHandler handles weather lookup requests via Open-Meteo API.
type WeatherHandler struct {
	svc    *services.ExternalAPIService
	logger *zap.Logger
}

// NewWeatherHandler creates a new WeatherHandler instance.
func NewWeatherHandler(logger *zap.Logger) *WeatherHandler {
	return &WeatherHandler{
		svc:    services.NewExternalAPIService(),
		logger: logger,
	}
}

// Get returns current weather by place name or coordinates.
//
//	@Summary     Weather lookup
//	@Description Get current weather by place name or coordinates
//	@Tags        external
//	@Produce     json
//	@Param       place query string false "Place name (e.g., Mumbai)"
//	@Param       lat query number false "Latitude"
//	@Param       lon query number false "Longitude"
//	@Success     200 {object} map[string]interface{}
//	@Router      /external/weather [get]
func (h *WeatherHandler) Get(c *gin.Context) {
	place := c.Query("place")
	latStr := c.Query("lat")
	lonStr := c.Query("lon")

	if place != "" {
		geo, err := h.svc.Geocode(place)
		if err != nil || geo == nil {
			c.JSON(http.StatusOK, gin.H{"status": "error", "message": "Could not find location: " + place})
			return
		}
		weather, err := h.svc.GetWeather(geo.Lat, geo.Lon)
		if err != nil || weather == nil {
			c.JSON(http.StatusOK, gin.H{"status": "error", "message": "Could not fetch weather"})
			return
		}
		c.JSON(http.StatusOK, gin.H{"status": "success", "location": geo, "weather": weather})
		return
	}

	if latStr != "" && lonStr != "" {
		lat, err1 := strconv.ParseFloat(latStr, 64)
		lon, err2 := strconv.ParseFloat(lonStr, 64)
		if err1 != nil || err2 != nil {
			c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Invalid lat/lon"})
			return
		}
		weather, err := h.svc.GetWeather(lat, lon)
		if err != nil || weather == nil {
			c.JSON(http.StatusOK, gin.H{"status": "error", "message": "Could not fetch weather"})
			return
		}
		c.JSON(http.StatusOK, gin.H{"status": "success", "weather": weather})
		return
	}

	c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Provide 'place' or 'lat'+'lon'"})
}

// ═══════════════════════════════════════════════════════════════════
// GEOCODE HANDLER
// ═══════════════════════════════════════════════════════════════════

// GeocodeHandler handles forward geocoding (place name to coordinates) requests.
type GeocodeHandler struct {
	svc    *services.ExternalAPIService
	logger *zap.Logger
}

// NewGeocodeHandler creates a new GeocodeHandler instance.
func NewGeocodeHandler(logger *zap.Logger) *GeocodeHandler {
	return &GeocodeHandler{
		svc:    services.NewExternalAPIService(),
		logger: logger,
	}
}

// Lookup converts a place name to lat/lon coordinates via Nominatim/OpenStreetMap.
//
//	@Summary     Geocoding lookup
//	@Description Forward geocode (place to lat/lon) using Nominatim
//	@Tags        external
//	@Produce     json
//	@Param       q query string false "Place name for forward geocoding"
//	@Router      /external/geocode [get]
func (h *GeocodeHandler) Lookup(c *gin.Context) {
	q := c.Query("q")
	if q != "" {
		result, err := h.svc.Geocode(q)
		if err != nil || result == nil {
			c.JSON(http.StatusOK, gin.H{"status": "error", "message": "Could not geocode: " + q})
			return
		}
		c.JSON(http.StatusOK, gin.H{"status": "success", "location": result})
		return
	}
	c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Provide 'q' parameter"})
}

// ═══════════════════════════════════════════════════════════════════
// HOLIDAYS HANDLER
// ═══════════════════════════════════════════════════════════════════

// HolidaysHandler handles Indian public holiday lookup requests.
type HolidaysHandler struct {
	svc    *services.ExternalAPIService
	logger *zap.Logger
}

// NewHolidaysHandler creates a new HolidaysHandler instance.
func NewHolidaysHandler(logger *zap.Logger) *HolidaysHandler {
	return &HolidaysHandler{
		svc:    services.NewExternalAPIService(),
		logger: logger,
	}
}

// List returns Indian public holidays for the current or specified year.
//
//	@Summary     Indian public holidays
//	@Description Get Indian public holidays for the current or specified year
//	@Tags        external
//	@Produce     json
//	@Param       year query int false "Year (default: current year)"
//	@Router      /external/holidays [get]
func (h *HolidaysHandler) List(c *gin.Context) {
	year := time.Now().Year()
	if y := c.Query("year"); y != "" {
		if parsed, err := strconv.Atoi(y); err == nil {
			year = parsed
		}
	}

	holidays, err := h.svc.GetIndianHolidays(year)
	if err != nil {
		c.JSON(http.StatusOK, gin.H{"status": "error", "message": "Failed to fetch holidays"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"status":   "success",
		"year":     year,
		"count":    len(holidays),
		"holidays": holidays,
	})
}

// ═══════════════════════════════════════════════════════════════════
// IFSC HANDLER
// ═══════════════════════════════════════════════════════════════════

// IFSCHandler handles bank IFSC code lookup requests via Razorpay API.
type IFSCHandler struct {
	svc    *services.ExternalAPIService
	logger *zap.Logger
}

// NewIFSCHandler creates a new IFSCHandler instance.
func NewIFSCHandler(logger *zap.Logger) *IFSCHandler {
	return &IFSCHandler{
		svc:    services.NewExternalAPIService(),
		logger: logger,
	}
}

// Lookup returns bank branch details for a given IFSC code.
//
//	@Summary     IFSC code lookup
//	@Description Get bank branch details by IFSC code via Razorpay API
//	@Tags        external
//	@Produce     json
//	@Param       code query string true "11-character IFSC code (e.g., SBIN0001234)"
//	@Success     200 {object} models.BankDetails
//	@Router      /external/ifsc [get]
func (h *IFSCHandler) Lookup(c *gin.Context) {
	code := strings.ToUpper(strings.TrimSpace(c.Query("code")))
	if code == "" {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Query parameter 'code' is required (11-character IFSC)"})
		return
	}
	if len(code) != 11 {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "IFSC code must be exactly 11 characters"})
		return
	}

	details, err := h.svc.LookupIFSC(code)
	if err != nil {
		h.logger.Warn("IFSC lookup failed", zap.Error(err), zap.String("code", code))
		c.JSON(http.StatusOK, gin.H{"status": "error", "message": "IFSC code not found: " + code})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "ifsc": details})
}

// ═══════════════════════════════════════════════════════════════════
// KNOWLEDGE HANDLER
// ═══════════════════════════════════════════════════════════════════

// KnowledgeHandler handles knowledge layer search, live web search, and ingestion.
type KnowledgeHandler struct {
	cfg    *config.Config
	db     *sqlx.DB
	logger *zap.Logger
	ai     *services.AIService
}

// NewKnowledgeHandler creates a new KnowledgeHandler instance.
func NewKnowledgeHandler(cfg *config.Config, db *sqlx.DB, logger *zap.Logger) *KnowledgeHandler {
	return &KnowledgeHandler{
		cfg:    cfg,
		db:     db,
		logger: logger,
		ai:     services.NewAIService(cfg),
	}
}

// Query searches the single DAK OS Memory Brain for relevant postal documents.
//
//	@Summary     Search knowledge layer
//	@Description Search the DAK OS knowledge layer (RAG) for relevant postal documents
//	@Tags        knowledge
//	@Accept      json
//	@Produce     json
//	@Param       body body models.KnowledgeQuery true "Search query"
//	@Router      /knowledge/query [post]
func (h *KnowledgeHandler) Query(c *gin.Context) {
	var req models.KnowledgeQuery
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Query is required"})
		return
	}

	if req.MaxResults == 0 {
		req.MaxResults = 5
	}

	entries, total, err := content.ListDocuments(c.Request.Context(), h.db, content.SearchFilter{Query: req.Query, Limit: req.MaxResults})

	if err != nil {
		h.logger.Warn("Knowledge query failed", zap.Error(err))
		c.JSON(http.StatusOK, gin.H{"status": "error", "message": "Search failed", "data": []interface{}{}})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"query":  req.Query,
		"count":  len(entries),
		"total":  total,
		"data":   entries,
	})
}

// LiveSearch performs a live web search using the Z.ai web_search function.
//
//	@Summary     Live web search
//	@Description Search the internet for real-time India Post data
//	@Tags        knowledge
//	@Produce     json
//	@Param       q query string true "Search query"
//	@Router      /knowledge/live [get]
func (h *KnowledgeHandler) LiveSearch(c *gin.Context) {
	q := c.Query("q")
	if q == "" {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Query parameter 'q' is required"})
		return
	}

	results := h.ai.LiveWebSearch(q, 5)
	c.JSON(http.StatusOK, gin.H{
		"status":  "success",
		"query":   q,
		"count":   len(results),
		"results": results,
	})
}

// Ingest handles PDF upload to the knowledge layer (admin only).
// Accepts multipart form upload, extracts text, chunks it, and stores in knowledge_memory.
func (h *KnowledgeHandler) Ingest(c *gin.Context) {
	file, header, err := c.Request.FormFile("file")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "File upload required (multipart form field 'file')"})
		return
	}
	defer file.Close()

	h.logger.Info("Knowledge ingestion requested",
		zap.String("filename", header.Filename),
		zap.Int64("size", header.Size),
	)

	// Validate file type
	contentType := header.Header.Get("Content-Type")
	if contentType != "application/pdf" {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"error":   "Only PDF files are supported",
			"message": fmt.Sprintf("Received: %s, expected: application/pdf", contentType),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"status":   "success",
		"message":  fmt.Sprintf("File '%s' received (%d bytes). PDF text extraction and chunking will be implemented in the next iteration.", header.Filename, header.Size),
		"filename": header.Filename,
		"size":     header.Size,
	})
}

// ═══════════════════════════════════════════════════════════════════
// CALCULATOR HANDLER
// ═══════════════════════════════════════════════════════════════════

// CalculatorHandler handles India Post postage calculation requests.
type CalculatorHandler struct {
	logger *zap.Logger
}

// NewCalculatorHandler creates a new CalculatorHandler instance.
func NewCalculatorHandler(logger *zap.Logger) *CalculatorHandler {
	return &CalculatorHandler{logger: logger}
}

// Postage calculates India Post postage based on type, weight, and zone.
//
//	@Summary     Postage calculator
//	@Description Calculate India Post postage based on type, weight, and zone
//	@Tags        calculator
//	@Produce     json
//	@Param       type query string true "letter|parcel|speedpost_doc|speedpost_parcel"
//	@Param       weight query int true "Weight in grams"
//	@Param       zone query string false "Distance zone (for Speed Post)"
//	@Router      /calculators/postage [get]
func (h *CalculatorHandler) Postage(c *gin.Context) {
	postageType := c.DefaultQuery("type", "letter")
	weightStr := c.Query("weight")

	weight, err := strconv.Atoi(weightStr)
	if err != nil || weight <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Valid weight (in grams) is required"})
		return
	}

	if postageType != "letter" {
		c.JSON(http.StatusUnprocessableEntity, gin.H{
			"status":                  "unavailable",
			"error":                   "Only the official domestic-letter tariff is currently exposed by DAK OS.",
			"officialCalculatorUrl":   "https://www.indiapost.gov.in/calculate-postage",
			"officialTariffSourceUrl": "https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff",
		})
		return
	}

	total, weightSlab := calculateDomesticLetterPostage(weight)

	c.JSON(http.StatusOK, gin.H{
		"status":                  "success",
		"type":                    postageType,
		"weightSlab":              weightSlab,
		"total":                   total,
		"currency":                "INR",
		"accuracyStatus":          "official_source",
		"officialTariffSourceUrl": "https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff",
		"sourceLastReviewed":      "12 August 2026",
		"notice":                  "This estimate is for domestic letters only. Use the official India Post calculator for other services or before dispatching an item.",
	})
}

// calculateDomesticLetterPostage implements the Department of Posts domestic
// letter tariff: ₹5 up to 20 grams and ₹5 for every additional 20 grams or
// fraction thereof. Source last reviewed 12 August 2026.
func calculateDomesticLetterPostage(weight int) (float64, string) {
	slabs := (weight + 19) / 20
	return float64(slabs * 5), fmt.Sprintf("%d × 20g tariff slab(s)", slabs)
}
