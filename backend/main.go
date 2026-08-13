package main

import (
	"database/sql"
	"encoding/json"
	"log"
	"time"

	"github.com/gin-gonic/gin"
	_ "github.com/lib/pq"
)

// ============================================================================
// DATABASE SCHEMA & MODELS
// ============================================================================

// Exam represents an examination
type Exam struct {
	ID          string    `db:"id" json:"id"`
	Name        string    `db:"name" json:"name"`
	Badge       string    `db:"badge" json:"badge"`
	Description string    `db:"description" json:"description"`
	CreatedAt   time.Time `db:"created_at" json:"createdAt"`
}

// Paper represents a paper within an exam
type Paper struct {
	ID          string `db:"id" json:"id"`
	ExamID      string `db:"exam_id" json:"examId"`
	PaperNumber int    `db:"paper_number" json:"paperNumber"`
	Name        string `db:"name" json:"name"`
	Description string `db:"description" json:"description"`
}

// Subject represents a subject
type Subject struct {
	ID      string `db:"id" json:"id"`
	PaperID string `db:"paper_id" json:"paperId"`
	Name    string `db:"name" json:"name"`
	OrderIdx int   `db:"order_index" json:"orderIndex"`
}

// Topic represents a single study topic
type Topic struct {
	ID          string    `db:"id" json:"id"`
	SubjectID   string    `db:"subject_id" json:"subjectId"`
	Number      string    `db:"number" json:"number"`
	Name        string    `db:"name" json:"name"`
	Difficulty  string    `db:"difficulty" json:"difficulty"`
	OrderIdx    int       `db:"order_index" json:"orderIndex"`
	CreatedAt   time.Time `db:"created_at" json:"createdAt"`
}

// StudyContent represents detailed study material for a topic
type StudyContent struct {
	ID                  string            `db:"id" json:"id"`
	TopicID             string            `db:"topic_id" json:"topicId"`
	Introduction        string            `db:"introduction" json:"introduction"`
	KeyConcepts         []KeyConcept      `json:"keyConcepts"`
	Explanation         []string          `json:"explanation"`
	Examples            []string          `json:"examples"`
	ImportantPoints     []string          `json:"importantPoints"`
	CommonConfusions    []Confusion       `json:"commonConfusions"`
	QuickRevision       []string          `json:"quickRevision"`
	SourceDocument      string            `db:"source_document" json:"sourceDocument"`
	SourceChapter       string            `db:"source_chapter" json:"sourceChapter"`
	SourceSection       string            `db:"source_section" json:"sourceSection"`
	SourcePages         string            `db:"source_pages" json:"sourcePages"`
	SourceURL           string            `db:"source_url" json:"sourceUrl"`
	CreatedAt           time.Time         `db:"created_at" json:"createdAt"`
}

type KeyConcept struct {
	Title       string `json:"title"`
	Description string `json:"description"`
}

type Confusion struct {
	Confusion     string `json:"confusion"`
	Clarification string `json:"clarification"`
}

// PYQ represents a Past Year Question
type PYQ struct {
	ID             string    `db:"id" json:"id"`
	TopicID        string    `db:"topic_id" json:"topicId"`
	ExamType       string    `db:"exam_type" json:"examType"`
	PaperNumber    int       `db:"paper_number" json:"paperNumber"`
	Question       string    `db:"question" json:"question"`
	OptionA        string    `db:"option_a" json:"optionA"`
	OptionB        string    `db:"option_b" json:"optionB"`
	OptionC        string    `db:"option_c" json:"optionC"`
	OptionD        string    `db:"option_d" json:"optionD"`
	CorrectOption  string    `db:"correct_option" json:"correctOption"`
	Explanation    string    `db:"explanation" json:"explanation"`
	Year           int       `db:"year" json:"year"`
	Source         string    `db:"source" json:"source"`
	Difficulty     string    `db:"difficulty" json:"difficulty"`
	CreatedAt      time.Time `db:"created_at" json:"createdAt"`
}

// PostalProduct represents postal services/products
type PostalProduct struct {
	ID          string    `db:"id" json:"id"`
	Name        string    `db:"name" json:"name"`
	Category    string    `db:"category" json:"category"`
	Description string    `db:"description" json:"description"`
	Details     string    `db:"details" json:"details"`
	Restrictions string   `db:"restrictions" json:"restrictions"`
	Documents   string    `db:"documents" json:"documents"`
	OfficialSource string  `db:"official_source" json:"officialSource"`
	CreatedAt   time.Time `db:"created_at" json:"createdAt"`
}

// PostalScheme represents postal schemes
type PostalScheme struct {
	ID                string    `db:"id" json:"id"`
	Name              string    `db:"name" json:"name"`
	SchemeType        string    `db:"scheme_type" json:"schemeType"`
	Description       string    `db:"description" json:"description"`
	EligibilityRules  string    `db:"eligibility_rules" json:"eligibilityRules"`
	MinAge            int       `db:"min_age" json:"minAge"`
	MaxAge            int       `db:"max_age" json:"maxAge"`
	MinInvestment     float64   `db:"min_investment" json:"minInvestment"`
	MaxInvestment     float64   `db:"max_investment" json:"maxInvestment"`
	Tenure            string    `db:"tenure" json:"tenure"`
	InterestRate      string    `db:"interest_rate" json:"interestRate"`
	MaturityRules     string    `db:"maturity_rules" json:"maturityRules"`
	WithdrawalRules   string    `db:"withdrawal_rules" json:"withdrawalRules"`
	TaxInfo           string    `db:"tax_info" json:"taxInfo"`
	RequiredDocuments string    `db:"required_documents" json:"requiredDocuments"`
	OfficialSource    string    `db:"official_source" json:"officialSource"`
	EffectiveFrom     time.Time `db:"effective_from" json:"effectiveFrom"`
	CreatedAt         time.Time `db:"created_at" json:"createdAt"`
}

// ============================================================================
// INITIALIZATION & DATABASE
// ============================================================================

var db *sql.DB

func init() {
	var err error
	// Connection string format: "user=postgres password=password dbname=dakos sslmode=disable"
	db, err = sql.Open("postgres", "user=postgres password=password dbname=dakos sslmode=disable")
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}
	
	if err := db.Ping(); err != nil {
		log.Fatal("Database ping failed:", err)
	}
	
	createTables()
}

func createTables() {
	schema := `
	CREATE TABLE IF NOT EXISTS exams (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		name TEXT NOT NULL UNIQUE,
		badge TEXT,
		description TEXT,
		created_at TIMESTAMP DEFAULT NOW()
	);

	CREATE TABLE IF NOT EXISTS papers (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		exam_id UUID REFERENCES exams(id) ON DELETE CASCADE,
		paper_number INT NOT NULL,
		name TEXT NOT NULL,
		description TEXT,
		UNIQUE(exam_id, paper_number)
	);

	CREATE TABLE IF NOT EXISTS subjects (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		paper_id UUID REFERENCES papers(id) ON DELETE CASCADE,
		name TEXT NOT NULL,
		order_index INT,
		UNIQUE(paper_id, name)
	);

	CREATE TABLE IF NOT EXISTS topics (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
		number TEXT NOT NULL,
		name TEXT NOT NULL,
		difficulty VARCHAR(20),
		order_index INT,
		created_at TIMESTAMP DEFAULT NOW(),
		UNIQUE(subject_id, number)
	);

	CREATE TABLE IF NOT EXISTS study_content (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		topic_id UUID REFERENCES topics(id) ON DELETE CASCADE UNIQUE,
		introduction TEXT,
		key_concepts JSONB,
		explanation JSONB,
		examples JSONB,
		important_points JSONB,
		common_confusions JSONB,
		quick_revision JSONB,
		source_document TEXT,
		source_chapter TEXT,
		source_section TEXT,
		source_pages TEXT,
		source_url TEXT,
		created_at TIMESTAMP DEFAULT NOW()
	);

	CREATE TABLE IF NOT EXISTS pyq (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
		exam_type VARCHAR(50),
		paper_number INT,
		question TEXT NOT NULL,
		option_a TEXT,
		option_b TEXT,
		option_c TEXT,
		option_d TEXT,
		correct_option VARCHAR(5),
		explanation TEXT,
		year INT,
		source TEXT,
		difficulty VARCHAR(20),
		created_at TIMESTAMP DEFAULT NOW()
	);

	CREATE TABLE IF NOT EXISTS postal_products (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		name TEXT NOT NULL UNIQUE,
		category TEXT,
		description TEXT,
		details TEXT,
		restrictions TEXT,
		documents TEXT,
		official_source TEXT,
		created_at TIMESTAMP DEFAULT NOW()
	);

	CREATE TABLE IF NOT EXISTS postal_schemes (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		name TEXT NOT NULL UNIQUE,
		scheme_type TEXT,
		description TEXT,
		eligibility_rules TEXT,
		min_age INT,
		max_age INT,
		min_investment DECIMAL(15, 2),
		max_investment DECIMAL(15, 2),
		tenure TEXT,
		interest_rate TEXT,
		maturity_rules TEXT,
		withdrawal_rules TEXT,
		tax_info TEXT,
		required_documents TEXT,
		official_source TEXT,
		effective_from TIMESTAMP,
		created_at TIMESTAMP DEFAULT NOW()
	);

	CREATE INDEX IF NOT EXISTS idx_topics_subject ON topics(subject_id);
	CREATE INDEX IF NOT EXISTS idx_pyq_topic ON pyq(topic_id);
	CREATE INDEX IF NOT EXISTS idx_study_content_topic ON study_content(topic_id);
	`

	_, err := db.Exec(schema)
	if err != nil {
		log.Fatal("Failed to create tables:", err)
	}
}

// ============================================================================
// API HANDLERS - ACADEMY
// ============================================================================

// GET /api/v1/academy/exams
func getExams(c *gin.Context) {
	rows, err := db.Query("SELECT id, name, badge, description, created_at FROM exams ORDER BY created_at")
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}
	defer rows.Close()

	var exams []Exam
	for rows.Next() {
		var exam Exam
		err := rows.Scan(&exam.ID, &exam.Name, &exam.Badge, &exam.Description, &exam.CreatedAt)
		if err != nil {
			c.JSON(500, gin.H{"error": "Row scan failed"})
			return
		}
		exams = append(exams, exam)
	}

	c.JSON(200, exams)
}

// GET /api/v1/academy/exams/:id
func getExamByID(c *gin.Context) {
	examID := c.Param("id")

	var exam Exam
	err := db.QueryRow("SELECT id, name, badge, description, created_at FROM exams WHERE id = $1", examID).
		Scan(&exam.ID, &exam.Name, &exam.Badge, &exam.Description, &exam.CreatedAt)
	if err == sql.ErrNoRows {
		c.JSON(404, gin.H{"error": "Exam not found"})
		return
	}
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}

	c.JSON(200, exam)
}

// GET /api/v1/academy/exams/:id/papers
func getExamPapers(c *gin.Context) {
	examID := c.Param("id")

	rows, err := db.Query("SELECT id, exam_id, paper_number, name, description FROM papers WHERE exam_id = $1 ORDER BY paper_number", examID)
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}
	defer rows.Close()

	var papers []Paper
	for rows.Next() {
		var paper Paper
		err := rows.Scan(&paper.ID, &paper.ExamID, &paper.PaperNumber, &paper.Name, &paper.Description)
		if err != nil {
			c.JSON(500, gin.H{"error": "Row scan failed"})
			return
		}
		papers = append(papers, paper)
	}

	c.JSON(200, papers)
}

// GET /api/v1/academy/papers/:id/subjects
func getPaperSubjects(c *gin.Context) {
	paperID := c.Param("id")

	rows, err := db.Query("SELECT id, paper_id, name, order_index FROM subjects WHERE paper_id = $1 ORDER BY order_index", paperID)
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}
	defer rows.Close()

	var subjects []Subject
	for rows.Next() {
		var subject Subject
		err := rows.Scan(&subject.ID, &subject.PaperID, &subject.Name, &subject.OrderIdx)
		if err != nil {
			c.JSON(500, gin.H{"error": "Row scan failed"})
			return
		}
		subjects = append(subjects, subject)
	}

	c.JSON(200, subjects)
}

// GET /api/v1/academy/subjects/:id/topics
func getSubjectTopics(c *gin.Context) {
	subjectID := c.Param("id")

	rows, err := db.Query(
		"SELECT id, subject_id, number, name, difficulty, order_index, created_at FROM topics WHERE subject_id = $1 ORDER BY order_index",
		subjectID)
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}
	defer rows.Close()

	var topics []Topic
	for rows.Next() {
		var topic Topic
		err := rows.Scan(&topic.ID, &topic.SubjectID, &topic.Number, &topic.Name, &topic.Difficulty, &topic.OrderIdx, &topic.CreatedAt)
		if err != nil {
			c.JSON(500, gin.H{"error": "Row scan failed"})
			return
		}
		topics = append(topics, topic)
	}

	c.JSON(200, topics)
}

// GET /api/v1/academy/topics/:id
func getTopic(c *gin.Context) {
	topicID := c.Param("id")

	var topic Topic
	err := db.QueryRow(
		"SELECT id, subject_id, number, name, difficulty, order_index, created_at FROM topics WHERE id = $1",
		topicID).
		Scan(&topic.ID, &topic.SubjectID, &topic.Number, &topic.Name, &topic.Difficulty, &topic.OrderIdx, &topic.CreatedAt)
	if err == sql.ErrNoRows {
		c.JSON(404, gin.H{"error": "Topic not found"})
		return
	}
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}

	c.JSON(200, topic)
}

// GET /api/v1/academy/topics/:id/content
func getTopicContent(c *gin.Context) {
	topicID := c.Param("id")

	var content StudyContent
	var keyConceptsJSON, explanationJSON, examplesJSON, importantPointsJSON, confusionsJSON, revisionJSON []byte

	err := db.QueryRow(
		`SELECT id, topic_id, introduction, key_concepts, explanation, examples, important_points, 
		 common_confusions, quick_revision, source_document, source_chapter, source_section, 
		 source_pages, source_url, created_at 
		 FROM study_content WHERE topic_id = $1`,
		topicID).
		Scan(&content.ID, &content.TopicID, &content.Introduction, &keyConceptsJSON, &explanationJSON,
			&examplesJSON, &importantPointsJSON, &confusionsJSON, &revisionJSON, &content.SourceDocument,
			&content.SourceChapter, &content.SourceSection, &content.SourcePages, &content.SourceURL, &content.CreatedAt)

	if err == sql.ErrNoRows {
		c.JSON(404, gin.H{"error": "Content not found"})
		return
	}
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}

	// Unmarshal JSON fields
	json.Unmarshal(keyConceptsJSON, &content.KeyConcepts)
	json.Unmarshal(explanationJSON, &content.Explanation)
	json.Unmarshal(examplesJSON, &content.Examples)
	json.Unmarshal(importantPointsJSON, &content.ImportantPoints)
	json.Unmarshal(confusionsJSON, &content.CommonConfusions)
	json.Unmarshal(revisionJSON, &content.QuickRevision)

	c.JSON(200, content)
}

// GET /api/v1/academy/topics/:id/pyq
func getTopicPYQ(c *gin.Context) {
	topicID := c.Param("id")

	rows, err := db.Query(
		`SELECT id, topic_id, exam_type, paper_number, question, option_a, option_b, option_c, option_d,
		 correct_option, explanation, year, source, difficulty, created_at 
		 FROM pyq WHERE topic_id = $1 ORDER BY year DESC`,
		topicID)
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}
	defer rows.Close()

	var pyqs []PYQ
	for rows.Next() {
		var pyq PYQ
		err := rows.Scan(&pyq.ID, &pyq.TopicID, &pyq.ExamType, &pyq.PaperNumber, &pyq.Question,
			&pyq.OptionA, &pyq.OptionB, &pyq.OptionC, &pyq.OptionD, &pyq.CorrectOption,
			&pyq.Explanation, &pyq.Year, &pyq.Source, &pyq.Difficulty, &pyq.CreatedAt)
		if err != nil {
			c.JSON(500, gin.H{"error": "Row scan failed"})
			return
		}
		pyqs = append(pyqs, pyq)
	}

	c.JSON(200, pyqs)
}

// GET /api/v1/academy/pyq - Get all PYQs
func getAllPYQ(c *gin.Context) {
	rows, err := db.Query(
		`SELECT id, topic_id, exam_type, paper_number, question, option_a, option_b, option_c, option_d,
		 correct_option, explanation, year, source, difficulty, created_at 
		 FROM pyq ORDER BY year DESC, created_at DESC`)
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}
	defer rows.Close()

	var pyqs []PYQ
	for rows.Next() {
		var pyq PYQ
		err := rows.Scan(&pyq.ID, &pyq.TopicID, &pyq.ExamType, &pyq.PaperNumber, &pyq.Question,
			&pyq.OptionA, &pyq.OptionB, &pyq.OptionC, &pyq.OptionD, &pyq.CorrectOption,
			&pyq.Explanation, &pyq.Year, &pyq.Source, &pyq.Difficulty, &pyq.CreatedAt)
		if err != nil {
			c.JSON(500, gin.H{"error": "Row scan failed"})
			return
		}
		pyqs = append(pyqs, pyq)
	}

	c.JSON(200, pyqs)
}

// ============================================================================
// API HANDLERS - BUSINESS PRODUCTS & SERVICES
// ============================================================================

// GET /api/v1/business/products
func getPostalProducts(c *gin.Context) {
	rows, err := db.Query(
		"SELECT id, name, category, description, details, restrictions, documents, official_source, created_at FROM postal_products ORDER BY name")
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}
	defer rows.Close()

	var products []PostalProduct
	for rows.Next() {
		var product PostalProduct
		err := rows.Scan(&product.ID, &product.Name, &product.Category, &product.Description,
			&product.Details, &product.Restrictions, &product.Documents, &product.OfficialSource, &product.CreatedAt)
		if err != nil {
			c.JSON(500, gin.H{"error": "Row scan failed"})
			return
		}
		products = append(products, product)
	}

	c.JSON(200, products)
}

// GET /api/v1/business/products/:id
func getPostalProduct(c *gin.Context) {
	productID := c.Param("id")

	var product PostalProduct
	err := db.QueryRow(
		"SELECT id, name, category, description, details, restrictions, documents, official_source, created_at FROM postal_products WHERE id = $1",
		productID).
		Scan(&product.ID, &product.Name, &product.Category, &product.Description,
			&product.Details, &product.Restrictions, &product.Documents, &product.OfficialSource, &product.CreatedAt)
	if err == sql.ErrNoRows {
		c.JSON(404, gin.H{"error": "Product not found"})
		return
	}
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}

	c.JSON(200, product)
}

// GET /api/v1/business/schemes
func getPostalSchemes(c *gin.Context) {
	rows, err := db.Query(
		`SELECT id, name, scheme_type, description, eligibility_rules, min_age, max_age, 
		 min_investment, max_investment, tenure, interest_rate, maturity_rules, withdrawal_rules,
		 tax_info, required_documents, official_source, effective_from, created_at 
		 FROM postal_schemes ORDER BY name`)
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}
	defer rows.Close()

	var schemes []PostalScheme
	for rows.Next() {
		var scheme PostalScheme
		err := rows.Scan(&scheme.ID, &scheme.Name, &scheme.SchemeType, &scheme.Description,
			&scheme.EligibilityRules, &scheme.MinAge, &scheme.MaxAge, &scheme.MinInvestment,
			&scheme.MaxInvestment, &scheme.Tenure, &scheme.InterestRate, &scheme.MaturityRules,
			&scheme.WithdrawalRules, &scheme.TaxInfo, &scheme.RequiredDocuments, &scheme.OfficialSource,
			&scheme.EffectiveFrom, &scheme.CreatedAt)
		if err != nil {
			c.JSON(500, gin.H{"error": "Row scan failed"})
			return
		}
		schemes = append(schemes, scheme)
	}

	c.JSON(200, schemes)
}

// GET /api/v1/business/schemes/:id
func getPostalScheme(c *gin.Context) {
	schemeID := c.Param("id")

	var scheme PostalScheme
	err := db.QueryRow(
		`SELECT id, name, scheme_type, description, eligibility_rules, min_age, max_age, 
		 min_investment, max_investment, tenure, interest_rate, maturity_rules, withdrawal_rules,
		 tax_info, required_documents, official_source, effective_from, created_at 
		 FROM postal_schemes WHERE id = $1`,
		schemeID).
		Scan(&scheme.ID, &scheme.Name, &scheme.SchemeType, &scheme.Description,
			&scheme.EligibilityRules, &scheme.MinAge, &scheme.MaxAge, &scheme.MinInvestment,
			&scheme.MaxInvestment, &scheme.Tenure, &scheme.InterestRate, &scheme.MaturityRules,
			&scheme.WithdrawalRules, &scheme.TaxInfo, &scheme.RequiredDocuments, &scheme.OfficialSource,
			&scheme.EffectiveFrom, &scheme.CreatedAt)
	if err == sql.ErrNoRows {
		c.JSON(404, gin.H{"error": "Scheme not found"})
		return
	}
	if err != nil {
		c.JSON(500, gin.H{"error": "Database query failed"})
		return
	}

	c.JSON(200, scheme)
}

// ============================================================================
// ROUTE SETUP
// ============================================================================

func setupRoutes(router *gin.Engine) {
	// Academy Routes
	academy := router.Group("/api/v1/academy")
	{
		academy.GET("/exams", getExams)
		academy.GET("/exams/:id", getExamByID)
		academy.GET("/exams/:id/papers", getExamPapers)
		academy.GET("/papers/:id/subjects", getPaperSubjects)
		academy.GET("/subjects/:id/topics", getSubjectTopics)
		academy.GET("/topics/:id", getTopic)
		academy.GET("/topics/:id/content", getTopicContent)
		academy.GET("/topics/:id/pyq", getTopicPYQ)
		academy.GET("/pyq", getAllPYQ)
	}

	// Business Routes
	business := router.Group("/api/v1/business")
	{
		business.GET("/products", getPostalProducts)
		business.GET("/products/:id", getPostalProduct)
		business.GET("/schemes", getPostalSchemes)
		business.GET("/schemes/:id", getPostalScheme)
	}
}

// ============================================================================
// MAIN
// ============================================================================

func main() {
	router := gin.Default()

	setupRoutes(router)

	log.Println("DAK OS Backend running on :8080")
	router.Run(":8080")
}
