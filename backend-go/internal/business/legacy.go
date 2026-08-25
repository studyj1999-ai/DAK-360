package business

import (
	"embed"
	"net/http"

	"github.com/gin-gonic/gin"
)

// These snapshots are generated from the legacy frontend data modules without
// filtering, deduplication or field transformation. They preserve the original
// frontend data contract while shifting the source of truth to the Go backend.

//go:embed data/legacy-products.json
var legacyProductsJSON []byte

//go:embed data/legacy-claims.json
var legacyClaimsJSON []byte

//go:embed data/legacy-*.json
var legacyDataFS embed.FS

var legacyDatasets = map[string]string{
	"academy-chapters":    "data/legacy-academy-chapters.json",
	"claim-intelligence":  "data/legacy-claim-intelligence.json",
	"claims":              "data/legacy-claims.json",
	"dak-os":              "data/legacy-dak-os.json",
	"digital-notes":       "data/legacy-digital-notes.json",
	"exam-knowledge-bank": "data/legacy-exam-knowledge-bank.json",
	"exam-tutor":          "data/legacy-exam-tutor.json",
	"postal-calendar":     "data/legacy-postal-calendar.json",
	"postal-data":         "data/legacy-postal-data.json",
	"products":            "data/legacy-products.json",
	"study-materials":     "data/legacy-study-materials.json",
	"tariff":              "data/legacy-tariff.json",
}

func (h *Handler) LegacyProducts(c *gin.Context) {
	c.Data(http.StatusOK, "application/json; charset=utf-8", legacyProductsJSON)
}

func (h *Handler) LegacyClaims(c *gin.Context) {
	c.Data(http.StatusOK, "application/json; charset=utf-8", legacyClaimsJSON)
}

func (h *Handler) LegacyDataset(c *gin.Context) {
	path, ok := legacyDatasets[c.Param("dataset")]
	if !ok {
		c.JSON(http.StatusNotFound, gin.H{"status": "not_found", "message": "Legacy dataset is not available"})
		return
	}
	payload, err := legacyDataFS.ReadFile(path)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Legacy dataset could not be read"})
		return
	}
	c.Data(http.StatusOK, "application/json; charset=utf-8", payload)
}
