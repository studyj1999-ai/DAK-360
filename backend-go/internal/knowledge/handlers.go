package knowledge

import (
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

// AcademyHandler serves knowledge brain data via API.
type AcademyHandler struct {
	store *Store
}

// NewAcademyHandler creates a new handler backed by the global store.
func NewAcademyHandler() *AcademyHandler {
	return &AcademyHandler{store: GlobalStore}
}

// GetSyllabus returns the full exam syllabus structure.
// GET /academy/syllabus
func (h *AcademyHandler) GetSyllabus(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   h.store.Syllabus,
	})
}

// GetChapter returns a single chapter by ID.
// GET /academy/chapters/:id
func (h *AcademyHandler) GetChapter(c *gin.Context) {
	id := c.Param("id")
	ch, ok := h.store.Chapters[id]
	if !ok {
		c.JSON(http.StatusNotFound, gin.H{
			"status":  "error",
			"message": "Chapter not found: " + id,
		})
		return
	}
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   ch,
	})
}

// ListChapters returns all chapter IDs and titles.
// GET /academy/chapters
func (h *AcademyHandler) ListChapters(c *gin.Context) {
	list := make([]gin.H, 0, len(h.store.Chapters))
	for id, ch := range h.store.Chapters {
		list = append(list, gin.H{
			"id":            id,
			"chapterNumber": ch.ChapterNumber,
			"title":         ch.SyllabusTopic,
			"paper":         ch.Paper,
			"subject":       ch.Subject,
		})
	}
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   list,
	})
}

// GetQuestions returns questions filtered by topic.
// GET /academy/questions?topic=xxx
func (h *AcademyHandler) GetQuestions(c *gin.Context) {
	topic := c.Query("topic")
	if topic == "" {
		c.JSON(http.StatusOK, gin.H{
			"status": "success",
			"data":   h.store.Questions,
		})
		return
	}
	topicLower := strings.ToLower(topic)
	var filtered []Question
	for _, q := range h.store.Questions {
		if strings.Contains(strings.ToLower(q.Topic), topicLower) ||
			strings.Contains(strings.ToLower(q.Subject), topicLower) {
			filtered = append(filtered, q)
		}
	}
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   filtered,
	})
}

// StartMockTest generates a mock test from the question bank.
// POST /academy/mock-test/start
func (h *AcademyHandler) StartMockTest(c *gin.Context) {
	var req MockTestRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		req.PaperCode = "PAPER_I"
	}

	test := h.generateMockTest(req.PaperCode)
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   test,
	})
}

// SubmitMockTest scores a submitted mock test.
// POST /academy/mock-test/submit
func (h *AcademyHandler) SubmitMockTest(c *gin.Context) {
	var req MockTestSubmit
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "Invalid submission"})
		return
	}
	result := h.scoreMockTest(req)
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   result,
	})
}

// SearchKnowledge searches all chapters for matching text.
// GET /academy/search?q=xxx
func (h *AcademyHandler) SearchKnowledge(c *gin.Context) {
	query := c.Query("q")
	if query == "" {
		c.JSON(http.StatusBadRequest, gin.H{"status": "error", "error": "query parameter q required"})
		return
	}
	queryLower := strings.ToLower(query)
	type Result struct {
		ChapterID string `json:"chapterId"`
		Title     string `json:"title"`
		Subject   string `json:"subject"`
		Snippet   string `json:"snippet"`
	}
	var results []Result
	for id, ch := range h.store.Chapters {
		text := strings.ToLower(ch.BeginnerExplanation + " " + ch.DetailedExplanation + " " + ch.OneMinuteRevision)
		if strings.Contains(text, queryLower) {
			snippet := ch.BeginnerExplanation
			if len(snippet) > 200 {
				snippet = snippet[:200] + "..."
			}
			results = append(results, Result{ChapterID: id, Title: ch.SyllabusTopic, Subject: ch.Subject, Snippet: snippet})
		}
	}
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   gin.H{"query": query, "results": results, "count": len(results)},
	})
}

// BrainStats returns knowledge brain statistics.
// GET /academy/brain/stats
func (h *AcademyHandler) BrainStats(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data": gin.H{
			"chapters":    len(h.store.Chapters),
			"questions":   len(h.store.Questions),
			"papers":      len(h.store.Syllabus.Papers),
			"source":      "Go in-memory neural knowledge brain (compiled code, no JSON files)",
			"totalTopics": len(h.store.Syllabus.Papers),
		},
	})
}

// --- Internal helpers ---

func (h *AcademyHandler) generateMockTest(paperCode string) MockTestResponse {
	rng := rand.New(rand.NewSource(time.Now().UnixNano()))

	// Collect questions matching the paper
	var pool []Question
	for _, q := range h.store.Questions {
		if strings.EqualFold(q.Paper, paperCode) {
			pool = append(pool, q)
		}
	}
	// If no paper-specific questions, use all
	if len(pool) == 0 {
		pool = h.store.Questions
	}

	// Shuffle
	rng.Shuffle(len(pool), func(i, j int) { pool[i], pool[j] = pool[j], pool[i] })

	// Limit to reasonable test size
	limit := 25
	if limit > len(pool) {
		limit = len(pool)
	}

	return MockTestResponse{
		TestID:   "mt-" + time.Now().Format("20060102-150405"),
		Title:    "Mock Test - " + paperCode,
		Duration: 60,
		TotalQs:  limit,
		MaxMarks: limit * 2,
		Sections: []TestSection{{Name: paperCode, Questions: pool[:limit]}},
	}
}

func (h *AcademyHandler) scoreMockTest(req MockTestSubmit) MockTestResult {
	result := MockTestResult{
		TestID:  req.TestID,
		Answers: make([]AnswerDetail, 0),
	}

	allQs := make(map[string]Question)
	for _, q := range h.store.Questions {
		allQs[q.ID] = q
	}

	for qID, userAns := range req.Answers {
		q, exists := allQs[qID]
		if !exists {
			continue
		}
		result.TotalQs++
		if userAns == "" {
			continue
		}
		result.Attempted++

		// Map user answer letter to index
		userIndex := -1
		for i, opt := range q.Options {
			if strings.HasPrefix(strings.TrimSpace(opt), userAns+")") {
				userIndex = i
				break
			}
		}
		correct := userIndex == q.CorrectOptionIndex
		if correct {
			result.Correct++
			result.Score += 2
		} else {
			result.Wrong++
		}

		result.Answers = append(result.Answers, AnswerDetail{
			QuestionID:    qID,
			Question:      q.QuestionText,
			UserAnswer:    userAns,
			CorrectAnswer: q.CorrectOptionLetter,
			IsCorrect:     correct,
			Explanation:   q.Explanation,
		})
	}

	result.MaxMarks = result.TotalQs * 2
	if result.TotalQs > 0 {
		result.Percentage = float64(result.Score) / float64(result.TotalQs*2) * 100
	}

	return result
}
