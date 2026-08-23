package handlers

import (
	"database/sql"
	"net/http"
	"strconv"
	"strings"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/content"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	"go.uber.org/zap"
)

// TextCatalogHandler exposes backend-owned text records with their provenance.
type TextCatalogHandler struct {
	db     *sqlx.DB
	logger *zap.Logger
}

func NewTextCatalogHandler(db *sqlx.DB, logger *zap.Logger) *TextCatalogHandler {
	return &TextCatalogHandler{db: db, logger: logger}
}

func (h *TextCatalogHandler) Status(c *gin.Context) {
	catalog, err := content.LoadCatalog()
	if err != nil {
		h.logger.Error("load text catalog status", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Text catalog unavailable"})
		return
	}
	var persisted int
	if err := h.db.Get(&persisted, "SELECT COUNT(*) FROM knowledge_text_documents"); err != nil {
		h.logger.Error("count text documents", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Text catalog database unavailable"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{
		"catalogGeneratedAt": catalog.GeneratedAt,
		"sourceFiles":        len(catalog.SourceFiles),
		"catalogRecords":     len(catalog.Documents),
		"persistedRecords":   persisted,
	}})
}

func (h *TextCatalogHandler) List(c *gin.Context) {
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "24"))
	offset, _ := strconv.Atoi(c.DefaultQuery("offset", "0"))
	documents, total, err := content.ListDocuments(c.Request.Context(), h.db, content.SearchFilter{
		Module:      c.Query("module"),
		ContentType: c.Query("contentType"),
		Limit:       limit,
		Offset:      offset,
	})
	if err != nil {
		h.logger.Error("list text documents", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Unable to load backend text records"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{"total": total, "items": documents}})
}

func (h *TextCatalogHandler) Get(c *gin.Context) {
	document, err := content.GetDocument(c.Request.Context(), h.db, strings.TrimSpace(c.Param("id")))
	if err != nil {
		if err == sql.ErrNoRows {
			c.JSON(http.StatusNotFound, gin.H{"status": "error", "error": "Text record not found"})
			return
		}
		h.logger.Error("get text document", zap.Error(err))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Unable to load backend text record"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": document})
}

func (h *TextCatalogHandler) Search(c *gin.Context) {
	query := strings.TrimSpace(c.Query("q"))
	if query == "" {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Query parameter q is required"})
		return
	}
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "12"))
	documents, total, err := content.ListDocuments(c.Request.Context(), h.db, content.SearchFilter{
		Query:       query,
		Module:      c.Query("module"),
		ContentType: c.Query("contentType"),
		Limit:       limit,
	})
	if err != nil {
		h.logger.Error("search text documents", zap.Error(err), zap.String("query", query))
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "error": "Unable to search backend text records"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{"query": query, "total": total, "items": documents}})
}
