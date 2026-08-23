package academy

import (
	"database/sql"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
)

type Handler struct{ repo *Repository }

func NewHandler(db *sqlx.DB) *Handler { return &Handler{repo: NewRepository(db)} }

func (h *Handler) ListExams(c *gin.Context) {
	exams, err := h.repo.ListExams()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load Academy exams."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": exams})
}

func (h *Handler) GetExam(c *gin.Context) {
	exam, err := h.repo.GetExam(c.Param("code"))
	if err == sql.ErrNoRows {
		c.JSON(http.StatusNotFound, gin.H{"status": "error", "message": "Exam not found."})
		return
	}
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load Academy exam."})
		return
	}
	papers, err := h.repo.ListPapers(exam.ID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load Academy papers."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{"exam": exam, "papers": papers}})
}

// GetSyllabus keeps the historical endpoint name while returning the new PostgreSQL-backed hierarchy.
func (h *Handler) GetSyllabus(c *gin.Context) {
	examCode := c.DefaultQuery("exam", "MTS_PM_MG")
	exam, err := h.repo.GetExam(examCode)
	if err == sql.ErrNoRows {
		c.JSON(http.StatusNotFound, gin.H{"status": "error", "message": "Exam not found."})
		return
	}
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load syllabus."})
		return
	}
	papers, err := h.repo.ListPapers(exam.ID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load papers."})
		return
	}
	topics, err := h.repo.ListTopics(exam.Code, c.Query("paper"))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load topics."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{"exam": exam, "papers": papers, "topics": topics}})
}

func (h *Handler) ListTopics(c *gin.Context) {
	topics, err := h.repo.ListTopics(c.DefaultQuery("exam", "MTS_PM_MG"), c.Query("paper"))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load topics."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": topics})
}

func (h *Handler) GetTopic(c *gin.Context) {
	topic, material, err := h.repo.GetTopic(c.Param("id"))
	if err == sql.ErrNoRows {
		c.JSON(http.StatusNotFound, gin.H{"status": "error", "message": "Topic not found."})
		return
	}
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load topic."})
		return
	}
	questions, err := h.repo.ListQuestions(topic.ID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load topic questions."})
		return
	}
	visuals, err := h.repo.ListTopicVisualBlueprints(topic.ID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load topic visual blueprints."})
		return
	}
	notes, err := h.repo.ListChapterNotes(topic.ID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load detailed chapter notes."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{"topic": topic, "studyMaterial": material, "chapterNotes": notes, "questions": questions, "visuals": visuals}})
}

func (h *Handler) ListQuestions(c *gin.Context) {
	questions, err := h.repo.ListQuestions(c.Query("topicId"))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load questions."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": questions})
}

func (h *Handler) ListKnowledgeUnits(c *gin.Context) {
	units, err := h.repo.ListKnowledgeUnits(c.Query("sourceId"))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load source-governed knowledge units."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": units})
}

func (h *Handler) ListTopicVisualBlueprints(c *gin.Context) {
	visuals, err := h.repo.ListTopicVisualBlueprints(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load topic visual blueprints."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": visuals})
}

func (h *Handler) Search(c *gin.Context) {
	query := c.Query("q")
	if query == "" {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "message": "Query parameter q is required."})
		return
	}
	topics, err := h.repo.Search(c.DefaultQuery("exam", "MTS_PM_MG"), query)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to search Academy topics."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": gin.H{"query": query, "results": topics, "count": len(topics)}})
}

func (h *Handler) Stats(c *gin.Context) {
	stats, err := h.repo.Stats(c.DefaultQuery("exam", "MTS_PM_MG"))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": "Unable to load Academy statistics."})
		return
	}
	c.JSON(http.StatusOK, gin.H{"status": "success", "data": stats})
}

func (h *Handler) PracticeUnavailable(c *gin.Context) {
	c.JSON(http.StatusConflict, gin.H{"status": "unavailable", "message": "Topic-level source-linked Practice Questions are available. Timed mock tests are not enabled yet, and generated questions are never labelled as PYQs."})
}
