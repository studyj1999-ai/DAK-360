// Package handlers — external API, knowledge, and calculator handlers.
package handlers

import (
        "fmt"
        "net/http"
        "strconv"
        "time"

        "github.com/studyj1999-ai/dak-os/backend-go/internal/config"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/models"
        "github.com/studyj1999-ai/dak-os/backend-go/internal/services"

        "github.com/gin-gonic/gin"
        "github.com/jmoiron/sqlx"
        "go.uber.org/zap"
)

// ═══════════════════════════════════════════════════════════════════
// PINCODE HANDLER
// ═══════════════════════════════════════════════════════════════════

type PincodeHandler struct {
        svc    *services.ExternalAPIService
        logger *zap.Logger
}

func NewPincodeHandler(logger *zap.Logger) *PincodeHandler {
        return &PincodeHandler{
                svc:    services.NewExternalAPIService(),
                logger: logger,
        }
}

// Lookup godoc
// @Summary     Pincode lookup
// @Description Search India's 1.55 lakh post offices by PIN code or name
// @Tags        external
// @Produce     json
// @Param       q query string true "6-digit PIN code or post office name"
// @Success     200 {object} map[string]interface{}
// @Router      /external/pincode [get]
func (h *PincodeHandler) Lookup(c *gin.Context) {
        q := c.Query("q")
        if q == "" {
                c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Query parameter 'q' is required"})
                return
        }

        // Check if query is a 6-digit PIN or a name
        isNumericPIN := len(q) == 6 && isAllDigits(q)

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
                "status":       "success",
                "query":        q,
                "count":        len(result.PostOffices),
                "postOffices":  result.PostOffices,
        })
}

// ═══════════════════════════════════════════════════════════════════
// WEATHER HANDLER
// ═══════════════════════════════════════════════════════════════════

type WeatherHandler struct {
        svc    *services.ExternalAPIService
        logger *zap.Logger
}

func NewWeatherHandler(logger *zap.Logger) *WeatherHandler {
        return &WeatherHandler{
                svc:    services.NewExternalAPIService(),
                logger: logger,
        }
}

// Get godoc
// @Summary     Weather lookup
// @Description Get current weather by place name or coordinates
// @Tags        external
// @Produce     json
// @Param       place query string false "Place name (e.g., Mumbai)"
// @Param       lat query number false "Latitude"
// @Param       lon query number false "Longitude"
// @Success     200 {object} map[string]interface{}
// @Router      /external/weather [get]
func (h *WeatherHandler) Get(c *gin.Context) {
        place := c.Query("place")
        latStr := c.Query("lat")
        lonStr := c.Query("lon")

        if place != "" {
                // Geocode first, then get weather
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
                c.JSON(http.StatusOK, gin.H{
                        "status":   "success",
                        "location": geo,
                        "weather":  weather,
                })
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

type GeocodeHandler struct {
        svc    *services.ExternalAPIService
        logger *zap.Logger
}

func NewGeocodeHandler(logger *zap.Logger) *GeocodeHandler {
        return &GeocodeHandler{
                svc:    services.NewExternalAPIService(),
                logger: logger,
        }
}

// Lookup godoc
// @Summary     Geocoding lookup
// @Description Forward geocode (place → lat/lon) or reverse geocode (lat/lon → place)
// @Tags        external
// @Produce     json
// @Param       q query string false "Place name for forward geocoding"
// @Param       lat query number false "Latitude for reverse geocoding"
// @Param       lon query number false "Longitude for reverse geocoding"
// @Router      /external/geocode [get]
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

type HolidaysHandler struct {
        svc    *services.ExternalAPIService
        logger *zap.Logger
}

func NewHolidaysHandler(logger *zap.Logger) *HolidaysHandler {
        return &HolidaysHandler{
                svc:    services.NewExternalAPIService(),
                logger: logger,
        }
}

// List godoc
// @Summary     Indian public holidays
// @Description Get Indian public holidays for the current or specified year
// @Tags        external
// @Produce     json
// @Param       year query int false "Year (default: current year)"
// @Router      /external/holidays [get]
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
                "status":    "success",
                "year":      year,
                "count":     len(holidays),
                "holidays":  holidays,
        })
}

// ═══════════════════════════════════════════════════════════════════
// KNOWLEDGE HANDLER
// ═══════════════════════════════════════════════════════════════════

type KnowledgeHandler struct {
        cfg    *config.Config
        db     *sqlx.DB
        logger *zap.Logger
        ai     *services.AIService
}

func NewKnowledgeHandler(cfg *config.Config, db *sqlx.DB, logger *zap.Logger) *KnowledgeHandler {
        return &KnowledgeHandler{
                cfg:    cfg,
                db:     db,
                logger: logger,
                ai:     services.NewAIService(cfg),
        }
}

// Query godoc
// @Summary     Search knowledge layer
// @Description Search the DAK OS knowledge layer (RAG) for relevant postal documents
// @Tags        knowledge
// @Accept      json
// @Produce     json
// @Param       body body models.KnowledgeQuery true "Search query"
// @Router      /knowledge/query [post]
func (h *KnowledgeHandler) Query(c *gin.Context) {
        var req models.KnowledgeQuery
        if err := c.ShouldBindJSON(&req); err != nil {
                c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Query is required"})
                return
        }

        if req.MaxResults == 0 {
                req.MaxResults = 5
        }

        // Search knowledge_memory table using ILIKE for keyword matching
        var entries []models.KnowledgeMemory
        err := h.db.Select(&entries,
                `SELECT * FROM knowledge_memory
                 WHERE content ILIKE '%' || $1 || '%' OR topic ILIKE '%' || $1 || '%' OR summary ILIKE '%' || $1 || '%'
                 ORDER BY created_at DESC LIMIT $2`,
                req.Query, req.MaxResults,
        )

        if err != nil {
                h.logger.Warn("Knowledge query failed", zap.Error(err))
                c.JSON(http.StatusOK, gin.H{"status": "error", "message": "Search failed", "data": []interface{}{}})
                return
        }

        c.JSON(http.StatusOK, gin.H{
                "status": "success",
                "query":  req.Query,
                "count":  len(entries),
                "data":   entries,
        })
}

// LiveSearch godoc
// @Summary     Live web search
// @Description Search the internet for real-time India Post data
// @Tags        knowledge
// @Produce     json
// @Param       q query string true "Search query"
// @Router      /knowledge/live [get]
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
func (h *KnowledgeHandler) Ingest(c *gin.Context) {
        // TODO: Implement PDF upload and chunking
        c.JSON(http.StatusOK, gin.H{
                "status":  "success",
                "message": "Knowledge ingestion endpoint (implementation pending)",
        })
}

// ═══════════════════════════════════════════════════════════════════
// CALCULATOR HANDLER
// ═══════════════════════════════════════════════════════════════════

type CalculatorHandler struct {
        logger *zap.Logger
}

func NewCalculatorHandler(logger *zap.Logger) *CalculatorHandler {
        return &CalculatorHandler{logger: logger}
}

// Postage godoc
// @Summary     Postage calculator
// @Description Calculate India Post postage based on type, weight, and zone
// @Tags        calculator
// @Produce     json
// @Param       type query string true "letter|parcel|speedpost_doc|speedpost_parcel"
// @Param       weight query int true "Weight in grams"
// @Param       zone query string false "Distance zone (for Speed Post)"
// @Router      /calculators/postage [get]
func (h *CalculatorHandler) Postage(c *gin.Context) {
        postageType := c.DefaultQuery("type", "letter")
        weightStr := c.Query("weight")
        zone := c.DefaultQuery("zone", "local")

        weight, err := strconv.Atoi(weightStr)
        if err != nil || weight <= 0 {
                c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Valid weight (in grams) is required"})
                return
        }

        // India Post tariff data (effective 01 October 2020)
        // GST = 18%
        const gstRate = 0.18

        var basePostage float64
        var weightSlab string

        switch postageType {
        case "letter":
                // Letter: slab-based pricing
                rates := []struct {
                        maxWeight int
                        rate      float64
                }{
                        {50, 5}, {100, 10}, {150, 15}, {200, 20},
                        {250, 25}, {500, 30}, {1000, 50}, {2000, 70},
                }
                for _, r := range rates {
                        if weight <= r.maxWeight {
                                basePostage = r.rate
                                weightSlab = fmt.Sprintf("Up to %dg", r.maxWeight)
                                break
                        }
                }
                if basePostage == 0 {
                        basePostage = 70
                        weightSlab = "Up to 2000g"
                }

        case "parcel":
                // Parcel: zone-based pricing (simplified)
                zoneRates := map[string]float64{
                        "local": 20, "upto200": 30, "201to500": 40,
                        "501to1000": 50, "1001to2000": 60, "above2000": 70,
                }
                basePostage = zoneRates[zone]
                weightSlab = fmt.Sprintf("%dg, zone: %s", weight, zone)

        case "speedpost_doc":
                // Speed Post document: slab-based
                if weight <= 50 {
                        basePostage = 15
                } else if weight <= 100 {
                        basePostage = 25
                } else if weight <= 200 {
                        basePostage = 35
                } else {
                        basePostage = 35 + float64((weight-200)/250)*15
                }
                weightSlab = fmt.Sprintf("%dg document", weight)

        case "speedpost_parcel":
                // Speed Post parcel: zone-based
                zoneRates := map[string]float64{
                        "local": 45, "upto200": 60, "201to500": 80,
                        "501to1000": 100, "1001to2000": 120, "above2000": 150,
                }
                basePostage = zoneRates[zone]
                weightSlab = fmt.Sprintf("%dg parcel, zone: %s", weight, zone)

        default:
                c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Invalid type. Use: letter, parcel, speedpost_doc, speedpost_parcel"})
                return
        }

        gst := basePostage * gstRate
        total := basePostage + gst

        c.JSON(http.StatusOK, gin.H{
                "status":         "success",
                "type":           postageType,
                "weightSlab":     weightSlab,
                "basePostage":    basePostage,
                "gst":            gst,
                "gstRate":        "18%",
                "total":          total,
                "effectiveDate":  "01 October 2020",
        })
}

// ─── Helpers ─────────────────────────────────────────────────────────

func isAllDigits(s string) bool {
        for _, c := range s {
                if c < '0' || c > '9' {
                        return false
                }
        }
        return true
}
