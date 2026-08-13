package main

import (
	"database/sql"
	"database/sql/driver"
	"encoding/json"
	"log"
	"time"

	_ "github.com/lib/pq"
)

// ============================================================================
// UNIFIED KNOWLEDGE SYSTEM - SINGLE SOURCE OF TRUTH
// ============================================================================
// All official postal data (volumes, guides, rules) stored once in backend
// Every module (Academy, Business, Citizen, Office, AI) accesses this same knowledge
// No duplication - efficient memory system for neural network flow

var db *sql.DB

// ============================================================================
// CORE KNOWLEDGE MODELS
// ============================================================================

// OfficialDocument is the master record of all official postal documents
type OfficialDocument struct {
	ID              string    `db:"id" json:"id"`
	DocumentType    string    `db:"document_type" json:"documentType"` // "manual", "guide", "scheme", "rule", "circular"
	Title           string    `db:"title" json:"title"`
	VolumeNumber    string    `db:"volume_number" json:"volumeNumber"` // e.g., "Volume I", "Part I"
	PublicationDate time.Time `db:"publication_date" json:"publicationDate"`
	EffectiveDate   time.Time `db:"effective_date" json:"effectiveDate"`
	RevisionDate    time.Time `db:"revision_date" json:"revisionDate"`
	Status          string    `db:"status" json:"status"` // "active", "superseded", "archived"
	SourceURL       string    `db:"source_url" json:"sourceUrl"`
	CreatedAt       time.Time `db:"created_at" json:"createdAt"`
}

// DocumentChapter organizes content hierarchically
type DocumentChapter struct {
	ID         string `db:"id" json:"id"`
	DocumentID string `db:"document_id" json:"documentId"`
	ChapterNum int    `db:"chapter_number" json:"chapterNumber"`
	Title      string `db:"title" json:"title"`
	OrderIdx   int    `db:"order_index" json:"orderIndex"`
}

// DocumentSection - refined breakdown of chapters
type DocumentSection struct {
	ID         string `db:"id" json:"id"`
	ChapterID  string `db:"chapter_id" json:"chapterId"`
	SectionNum string `db:"section_number" json:"sectionNumber"`
	Title      string `db:"title" json:"title"`
	OrderIdx   int    `db:"order_index" json:"orderIndex"`
}

// KnowledgeChunk - atomic unit of extractable knowledge
type KnowledgeChunk struct {
	ID               string        `db:"id" json:"id"`
	DocumentID       string        `db:"document_id" json:"documentId"`
	SectionID        string        `db:"section_id" json:"sectionId"`
	ChunkType        string        `db:"chunk_type" json:"chunkType"` // "definition", "rule", "procedure", "requirement", "example"
	Content          string        `db:"content" json:"content"`
	PageNumber       int           `db:"page_number" json:"pageNumber"`
	OrderIndex       int           `db:"order_index" json:"orderIndex"`
	SearchableText   string        `db:"searchable_text" json:"searchableText"`
	Tags             pq.StringArray `db:"tags" json:"tags"` // "salary", "eligibility", "postage", "insurance"
	RelatedTopics    pq.StringArray `db:"related_topics" json:"relatedTopics"`
	VerificationStatus string       `db:"verification_status" json:"verificationStatus"` // "verified", "unverified", "pending"
	CreatedAt        time.Time     `db:"created_at" json:"createdAt"`
}

// Rule - extracted business rule from knowledge chunks
type Rule struct {
	ID              string        `db:"id" json:"id"`
	RuleType        string        `db:"rule_type" json:"ruleType"` // "eligibility", "age_requirement", "investment_limit", "postage"
	Category        string        `db:"category" json:"category"` // "scheme", "service", "employee", "customer"
	RuleName        string        `db:"rule_name" json:"ruleName"`
	RuleValue       string        `db:"rule_value" json:"ruleValue"` // JSON for complex rules
	Condition       string        `db:"condition" json:"condition"` // When this rule applies
	SourceChunkID   string        `db:"source_chunk_id" json:"sourceChunkId"`
	SourcePage      int           `db:"source_page" json:"sourcePage"`
	EffectiveFrom   time.Time     `db:"effective_from" json:"effectiveFrom"`
	EffectiveUntil  time.Time     `db:"effective_until" json:"effectiveUntil"`
	Status          string        `db:"status" json:"status"` // "active", "superseded", "pending_verification"
	VerificationDate time.Time    `db:"verification_date" json:"verificationDate"`
	CreatedAt       time.Time     `db:"created_at" json:"createdAt"`
}

// ConceptDefinition - core concepts that appear across documents
type ConceptDefinition struct {
	ID              string        `db:"id" json:"id"`
	Term            string        `db:"term" json:"term"`
	Definition      string        `db:"definition" json:"definition"`
	Examples        pq.StringArray `db:"examples" json:"examples"`
	RelatedTerms    pq.StringArray `db:"related_terms" json:"relatedTerms"`
	SourceChunkID   string        `db:"source_chunk_id" json:"sourceChunkId"`
	UsedInTopics    pq.StringArray `db:"used_in_topics" json:"usedInTopics"` // Which study topics use this
	UsedInServices  pq.StringArray `db:"used_in_services" json:"usedInServices"` // Which postal services
	CreatedAt       time.Time     `db:"created_at" json:"createdAt"`
}

// Procedure - step-by-step processes extracted from documents
type Procedure struct {
	ID              string        `db:"id" json:"id"`
	Name            string        `db:"name" json:"name"`
	ProcedureType   string        `db:"procedure_type" json:"procedureType"` // "application", "claim", "service", "operation"
	RelatedService  string        `db:"related_service" json:"relatedService"`
	Steps           pq.StringArray `db:"steps" json:"steps"` // Array of step descriptions
	TimeRequired    string        `db:"time_required" json:"timeRequired"`
	DocumentsNeeded pq.StringArray `db:"documents_needed" json:"documentsNeeded"`
	SourceChunkID   string        `db:"source_chunk_id" json:"sourceChunkId"`
	CreatedAt       time.Time     `db:"created_at" json:"createdAt"`
}

// EntityRelation - connects knowledge chunks to topics/services/concepts
type EntityRelation struct {
	ID              string `db:"id" json:"id"`
	EntityType      string `db:"entity_type" json:"entityType"` // "topic", "service", "scheme", "concept"
	EntityID        string `db:"entity_id" json:"entityId"`
	ChunkID         string `db:"chunk_id" json:"chunkId"`
	RelationType    string `db:"relation_type" json:"relationType"` // "explains", "requires", "related", "example"
	CreatedAt       time.Time `db:"created_at" json:"createdAt"`
}

// ============================================================================
// DATABASE SCHEMA CREATION
// ============================================================================

func createUnifiedKnowledgeSchema() {
	schema := `
	-- Official Documents (master records)
	CREATE TABLE IF NOT EXISTS official_documents (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		document_type VARCHAR(50) NOT NULL,
		title TEXT NOT NULL,
		volume_number VARCHAR(50),
		publication_date TIMESTAMP,
		effective_date TIMESTAMP,
		revision_date TIMESTAMP,
		status VARCHAR(50) DEFAULT 'active',
		source_url TEXT,
		created_at TIMESTAMP DEFAULT NOW(),
		UNIQUE(title, volume_number)
	);

	-- Document Chapters (hierarchical organization)
	CREATE TABLE IF NOT EXISTS document_chapters (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		document_id UUID REFERENCES official_documents(id) ON DELETE CASCADE,
		chapter_number INT NOT NULL,
		title TEXT NOT NULL,
		order_index INT,
		UNIQUE(document_id, chapter_number)
	);

	-- Document Sections
	CREATE TABLE IF NOT EXISTS document_sections (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		chapter_id UUID REFERENCES document_chapters(id) ON DELETE CASCADE,
		section_number VARCHAR(50),
		title TEXT NOT NULL,
		order_index INT,
		UNIQUE(chapter_id, section_number)
	);

	-- Knowledge Chunks (atomic units from documents)
	CREATE TABLE IF NOT EXISTS knowledge_chunks (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		document_id UUID REFERENCES official_documents(id),
		section_id UUID REFERENCES document_sections(id),
		chunk_type VARCHAR(50) NOT NULL,
		content TEXT NOT NULL,
		page_number INT,
		order_index INT,
		searchable_text TEXT,
		tags TEXT[] DEFAULT '{}',
		related_topics TEXT[] DEFAULT '{}',
		verification_status VARCHAR(50) DEFAULT 'unverified',
		created_at TIMESTAMP DEFAULT NOW()
	);

	-- Extracted Rules
	CREATE TABLE IF NOT EXISTS rules (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		rule_type VARCHAR(100) NOT NULL,
		category VARCHAR(100),
		rule_name TEXT NOT NULL,
		rule_value TEXT,
		condition TEXT,
		source_chunk_id UUID REFERENCES knowledge_chunks(id),
		source_page INT,
		effective_from TIMESTAMP,
		effective_until TIMESTAMP,
		status VARCHAR(50) DEFAULT 'active',
		verification_date TIMESTAMP,
		created_at TIMESTAMP DEFAULT NOW(),
		UNIQUE(rule_type, rule_name, category)
	);

	-- Concept Definitions (core terms)
	CREATE TABLE IF NOT EXISTS concept_definitions (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		term TEXT NOT NULL UNIQUE,
		definition TEXT NOT NULL,
		examples TEXT[] DEFAULT '{}',
		related_terms TEXT[] DEFAULT '{}',
		source_chunk_id UUID REFERENCES knowledge_chunks(id),
		used_in_topics TEXT[] DEFAULT '{}',
		used_in_services TEXT[] DEFAULT '{}',
		created_at TIMESTAMP DEFAULT NOW()
	);

	-- Procedures (step-by-step processes)
	CREATE TABLE IF NOT EXISTS procedures (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		name TEXT NOT NULL,
		procedure_type VARCHAR(100),
		related_service TEXT,
		steps TEXT[] NOT NULL DEFAULT '{}',
		time_required TEXT,
		documents_needed TEXT[] DEFAULT '{}',
		source_chunk_id UUID REFERENCES knowledge_chunks(id),
		created_at TIMESTAMP DEFAULT NOW(),
		UNIQUE(name, procedure_type)
	);

	-- Entity Relations (connects chunks to topics/services)
	CREATE TABLE IF NOT EXISTS entity_relations (
		id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
		entity_type VARCHAR(50),
		entity_id UUID,
		chunk_id UUID REFERENCES knowledge_chunks(id),
		relation_type VARCHAR(50),
		created_at TIMESTAMP DEFAULT NOW(),
		UNIQUE(entity_type, entity_id, chunk_id, relation_type)
	);

	-- Indexes for performance
	CREATE INDEX IF NOT EXISTS idx_chunks_doc ON knowledge_chunks(document_id);
	CREATE INDEX IF NOT EXISTS idx_chunks_section ON knowledge_chunks(section_id);
	CREATE INDEX IF NOT EXISTS idx_chunks_tags ON knowledge_chunks USING GIN(tags);
	CREATE INDEX IF NOT EXISTS idx_rules_type ON rules(rule_type);
	CREATE INDEX IF NOT EXISTS idx_rules_status ON rules(status);
	CREATE INDEX IF NOT EXISTS idx_concepts_term ON concept_definitions(term);
	CREATE INDEX IF NOT EXISTS idx_procedures_service ON procedures(related_service);
	CREATE INDEX IF NOT EXISTS idx_relations_entity ON entity_relations(entity_type, entity_id);
	`

	_, err := db.Exec(schema)
	if err != nil {
		log.Fatal("Failed to create unified knowledge schema:", err)
	}
	log.Println("✓ Unified knowledge schema created")
}

// ============================================================================
// POPULATE UNIFIED KNOWLEDGE BASE
// ============================================================================

func seedUnifiedKnowledge() {
	log.Println("\n" + "="*80)
	log.Println("SEEDING UNIFIED KNOWLEDGE BASE")
	log.Println("="*80)

	// 1. Create Official Documents
	log.Println("\n[1/5] Creating Official Document Records...")
	createOfficialDocuments()

	// 2. Extract and Store Knowledge Chunks
	log.Println("[2/5] Extracting Knowledge Chunks...")
	extractKnowledgeChunks()

	// 3. Extract Rules from Chunks
	log.Println("[3/5] Extracting Business Rules...")
	extractRules()

	// 4. Create Concept Definitions
	log.Println("[4/5] Creating Concept Definitions...")
	createConceptDefinitions()

	// 5. Create Procedures
	log.Println("[5/5] Creating Procedures...")
	createProcedures()

	log.Println("\n" + "="*80)
	log.Println("✓ UNIFIED KNOWLEDGE BASE COMPLETE")
	log.Println("="*80 + "\n")
}

func createOfficialDocuments() {
	documents := []struct {
		docType    string
		title      string
		volume     string
		pubDate    string
		effDate    string
		sourceURL  string
	}{
		{
			docType:   "manual",
			title:     "Postal Manual",
			volume:    "Volume I",
			pubDate:   "1970-01-01",
			effDate:   "1970-01-01",
			sourceURL: "https://indiapost.gov.in/postal-manual",
		},
		{
			docType:   "guide",
			title:     "Post Office Guide",
			volume:    "Part I",
			pubDate:   "2020-01-01",
			effDate:   "2020-01-01",
			sourceURL: "https://indiapost.gov.in/post-office-guide",
		},
		{
			docType:   "guide",
			title:     "Post Office Guide",
			volume:    "Part II",
			pubDate:   "2020-01-01",
			effDate:   "2020-01-01",
			sourceURL: "https://indiapost.gov.in/post-office-guide",
		},
		{
			docType:   "scheme",
			title:     "Sukanya Samriddhi Yojana Official Guidelines",
			volume:    "2023",
			pubDate:   "2023-01-01",
			effDate:   "2023-01-01",
			sourceURL: "https://indiapost.gov.in/sukanya-samriddhi",
		},
		{
			docType:   "scheme",
			title:     "Senior Citizen Savings Scheme Rules",
			volume:    "2024",
			pubDate:   "2024-01-01",
			effDate:   "2024-01-01",
			sourceURL: "https://indiapost.gov.in/scss",
		},
	}

	for _, doc := range documents {
		var id string
		err := db.QueryRow(
			`INSERT INTO official_documents (document_type, title, volume_number, publication_date, effective_date, source_url)
			 VALUES ($1, $2, $3, $4, $5, $6)
			 ON CONFLICT (title, volume_number) DO UPDATE SET status='active' RETURNING id`,
			doc.docType, doc.title, doc.volume, doc.pubDate, doc.effDate, doc.sourceURL,
		).Scan(&id)
		if err != nil {
			log.Println("Error creating document:", err)
		} else {
			log.Printf("  ✓ %s - %s", doc.title, doc.volume)
		}
	}
}

func extractKnowledgeChunks() {
	// Sample knowledge chunks from official sources
	// In production, these would be extracted via OCR/PDF parsing

	chunks := []struct {
		docTitle   string
		volume     string
		section    string
		chunkType  string
		content    string
		page       int
		tags       []string
	}{
		{
			docTitle:  "Post Office Guide",
			volume:    "Part I",
			section:   "2.1 - Organization",
			chunkType: "definition",
			content: `The Department of Posts operates under the Ministry of Communications, Government of India. 
It is organized into Regional Circles, each headed by a Chief Postmaster General (CPMG). 
Circles are subdivided into Divisions, headed by Postmasters.`,
			page: 45,
			tags: []string{"organization", "structure", "administrative"},
		},
		{
			docTitle:  "Post Office Guide",
			volume:    "Part I",
			section:   "2.2 - Post Office Types",
			chunkType: "definition",
			content: `Post offices are classified into three categories:
1. Head Post Office (HPO) - Largest, serves major cities
2. Sub Post Office (SPO) - Medium-sized, serves towns
3. Branch Post Office (BPO) - Small, serves villages and neighborhoods`,
			page: 47,
			tags: []string{"post-office", "classification", "types"},
		},
		{
			docTitle:  "Post Office Guide",
			volume:    "Part I",
			section:   "3.1 - Business Hours",
			chunkType: "rule",
			content: `Standard Business Hours:
- Head Post Offices: 8:00 AM to 7:00 PM (extended hours in metros)
- Sub Post Offices: 9:30 AM to 5:30 PM
- Branch Post Offices: 10:00 AM to 3:00 PM
Closed on Sundays and national holidays.`,
			page: 52,
			tags: []string{"business-hours", "operations", "timing"},
		},
		{
			docTitle:  "Post Office Guide",
			volume:    "Part I",
			section:   "4.1 - Speed Post",
			chunkType: "procedure",
			content: `Speed Post Service:
Step 1: Fill Speed Post form with sender and receiver details
Step 2: Specify content and declare value if over Rs. 5000
Step 3: Pay applicable postage based on weight
Step 4: Receive receipt with tracking number
Step 5: Service guarantees delivery within specified timeframe`,
			page: 68,
			tags: []string{"speed-post", "mail-service", "procedure"},
		},
		{
			docTitle:  "Sukanya Samriddhi Yojana Official Guidelines",
			volume:    "2023",
			section:   "1.1 - Eligibility",
			chunkType: "rule",
			content: `Sukanya Samriddhi Yojana Eligibility:
- Account can be opened for girl child below 10 years of age
- Only 2 accounts per family (3rd for twins exception)
- Parent or guardian must be Indian citizen
- Account matures after 21 years from opening date`,
			page: 3,
			tags: []string{"ssy", "eligibility", "scheme", "child-savings"},
		},
		{
			docTitle:  "Senior Citizen Savings Scheme Rules",
			volume:    "2024",
			section:   "1.0 - Overview",
			chunkType: "definition",
			content: `Senior Citizen Savings Scheme (SCSS):
A fixed deposit scheme for senior citizens (60+ years) offering:
- 8.2% interest per annum (FY 2024-25)
- 5-year tenure with 3-year extension option
- Quarterly interest payment facility
- Insurance on deposits upto Rs. 1 lakh`,
			page: 1,
			tags: []string{"scss", "scheme", "senior-citizen", "savings"},
		},
	}

	for _, chunk := range chunks {
		// Get document ID
		var docID string
		db.QueryRow("SELECT id FROM official_documents WHERE title = $1 AND volume_number = $2",
			chunk.docTitle, chunk.volume).Scan(&docID)

		if docID == "" {
			log.Printf("  ! Document not found: %s - %s", chunk.docTitle, chunk.volume)
			continue
		}

		// Insert knowledge chunk
		_, err := db.Exec(
			`INSERT INTO knowledge_chunks 
			 (document_id, chunk_type, content, page_number, tags, verification_status)
			 VALUES ($1, $2, $3, $4, $5, $6)`,
			docID, chunk.chunkType, chunk.content, chunk.page, chunk.tags, "verified",
		)
		if err != nil {
			log.Println("Error creating chunk:", err)
		} else {
			log.Printf("  ✓ Chunk: %s (%s)", chunk.section, chunk.chunkType)
		}
	}
}

func extractRules() {
	rules := []struct {
		ruleType   string
		category   string
		ruleName   string
		ruleValue  string
		condition  string
	}{
		{
			ruleType:  "age_requirement",
			category:  "scheme",
			ruleName:  "SSY Minimum Age",
			ruleValue: `{"value": 0, "unit": "years"}`,
			condition: "Sukanya Samriddhi Yojana account opening",
		},
		{
			ruleType:  "age_requirement",
			category:  "scheme",
			ruleName:  "SSY Maximum Age",
			ruleValue: `{"value": 10, "unit": "years"}`,
			condition: "Sukanya Samriddhi Yojana account opening",
		},
		{
			ruleType:  "age_requirement",
			category:  "scheme",
			ruleName:  "SCSS Minimum Age",
			ruleValue: `{"value": 60, "unit": "years"}`,
			condition: "Senior Citizen Savings Scheme eligibility",
		},
		{
			ruleType:  "investment_limit",
			category:  "scheme",
			ruleName:  "SSY Minimum Investment",
			ruleValue: `{"min": 250, "currency": "INR"}`,
			condition: "Sukanya Samriddhi Yojana",
		},
		{
			ruleType:  "investment_limit",
			category:  "scheme",
			ruleName:  "SCSS Maximum Investment",
			ruleValue: `{"max": 3000000, "currency": "INR"}`,
			condition: "Senior Citizen Savings Scheme",
		},
		{
			ruleType:  "interest_rate",
			category:  "scheme",
			ruleName:  "SCSS Interest FY2024-25",
			ruleValue: `{"rate": 8.2, "frequency": "quarterly"}`,
			condition: "Senior Citizen Savings Scheme FY 2024-25",
		},
		{
			ruleType:  "business_hours",
			category:  "service",
			ruleName:  "HPO Standard Hours",
			ruleValue: `{"open": "08:00", "close": "19:00"}`,
			condition: "Head Post Office operations",
		},
		{
			ruleType:  "business_hours",
			category:  "service",
			ruleName:  "BPO Standard Hours",
			ruleValue: `{"open": "10:00", "close": "15:00"}`,
			condition: "Branch Post Office operations",
		},
	}

	for _, rule := range rules {
		_, err := db.Exec(
			`INSERT INTO rules 
			 (rule_type, category, rule_name, rule_value, condition, status, verification_date)
			 VALUES ($1, $2, $3, $4, $5, $6, $7)
			 ON CONFLICT (rule_type, rule_name, category) DO NOTHING`,
			rule.ruleType, rule.category, rule.ruleName, rule.ruleValue, rule.condition, "active", time.Now(),
		)
		if err != nil {
			log.Println("Error creating rule:", err)
		} else {
			log.Printf("  ✓ Rule: %s - %s", rule.ruleType, rule.ruleName)
		}
	}
}

func createConceptDefinitions() {
	concepts := []struct {
		term         string
		definition   string
		examples     []string
		relatedTerms []string
		usedInTopics []string
		usedInServices []string
	}{
		{
			term:       "Head Post Office (HPO)",
			definition: "Large postal center in major cities handling significant mail volume and offering comprehensive services",
			examples: []string{
				"Delhi GPO - serves entire Delhi region",
				"Mumbai GPO - handles millions of postal items daily",
			},
			relatedTerms: []string{"Sub Post Office", "Branch Post Office"},
			usedInTopics: []string{"01", "02", "11"},
			usedInServices: []string{"Speed Post", "Registered Mail"},
		},
		{
			term:       "Sukanya Samriddhi Yojana (SSY)",
			definition: "Savings scheme exclusively for girl children offering attractive interest rates and tax benefits",
			examples: []string{
				"Parents of girl child aged 5 can invest Rs. 1500 annually for 14 years",
				"Amount grows with 8.2% interest compounded annually",
			},
			relatedTerms: []string{"Child Savings", "Postal Scheme"},
			usedInTopics: []string{"11"},
			usedInServices: []string{"Sukanya Samriddhi Yojana"},
		},
		{
			term:       "Business Hours",
			definition: "Operating times during which postal services are available to the public",
			examples: []string{
				"Head Post Office: 8 AM to 7 PM",
				"Branch Post Office: 10 AM to 3 PM",
			},
			relatedTerms: []string{"Service Hours", "Operations"},
			usedInTopics: []string{"03"},
			usedInServices: []string{"All Services"},
		},
	}

	for _, concept := range concepts {
		_, err := db.Exec(
			`INSERT INTO concept_definitions 
			 (term, definition, examples, related_terms, used_in_topics, used_in_services)
			 VALUES ($1, $2, $3, $4, $5, $6)
			 ON CONFLICT (term) DO NOTHING`,
			concept.term, concept.definition, concept.examples, concept.relatedTerms, 
			concept.usedInTopics, concept.usedInServices,
		)
		if err != nil {
			log.Println("Error creating concept:", err)
		} else {
			log.Printf("  ✓ Concept: %s", concept.term)
		}
	}
}

func createProcedures() {
	procedures := []struct {
		name            string
		procType        string
		relatedService  string
		steps           []string
		timeRequired    string
		documentsNeeded []string
	}{
		{
			name:           "Opening Sukanya Samriddhi Account",
			procType:       "application",
			relatedService: "Sukanya Samriddhi Yojana",
			steps: []string{
				"Visit nearest post office with girl child",
				"Collect SSY application form (AOPY 1)",
				"Fill form with girl child details and date of birth",
				"Submit with birth certificate or school certificate",
				"Make initial deposit (minimum Rs. 250)",
				"Receive account number and passbook",
			},
			timeRequired:    "15-30 minutes",
			documentsNeeded: []string{"Birth Certificate", "Girl Child Identification", "Address Proof"},
		},
		{
			name:           "Sending Speed Post Letter",
			procType:       "service",
			relatedService: "Speed Post",
			steps: []string{
				"Prepare letter and address envelope clearly",
				"Go to post office Speed Post counter",
				"Fill Speed Post form with sender and receiver details",
				"Declare contents and value if over Rs. 5000",
				"Hand over letter for weighing",
				"Pay applicable postage",
				"Receive receipt with tracking number",
			},
			timeRequired:    "10-15 minutes",
			documentsNeeded: []string{"Letter/Document", "Sender ID", "Complete Address"},
		},
		{
			name:           "Claiming Postal Insurance",
			procType:       "claim",
			relatedService: "Speed Post/Registered Mail",
			steps: []string{
				"Identify if item is lost or damaged",
				"Collect proof of dispatch (receipt/tracking number)",
				"Visit concerned post office within 30 days",
				"Submit claim form with supporting documents",
				"Wait for claim assessment (typically 10-15 days)",
				"Receive compensation if claim approved",
			},
			timeRequired:    "15-30 days",
			documentsNeeded: []string{"Receipt", "Tracking Number", "Proof of Value", "Identity Proof"},
		},
	}

	for _, proc := range procedures {
		_, err := db.Exec(
			`INSERT INTO procedures 
			 (name, procedure_type, related_service, steps, time_required, documents_needed)
			 VALUES ($1, $2, $3, $4, $5, $6)
			 ON CONFLICT (name, procedure_type) DO NOTHING`,
			proc.name, proc.procType, proc.relatedService, proc.steps, proc.timeRequired, proc.documentsNeeded,
		)
		if err != nil {
			log.Println("Error creating procedure:", err)
		} else {
			log.Printf("  ✓ Procedure: %s", proc.name)
		}
	}
}

// ============================================================================
// QUERY FUNCTIONS - Access unified knowledge from any module
// ============================================================================

// GetKnowledgeByTopic retrieves all knowledge related to a study topic
func GetKnowledgeByTopic(topicID string) map[string]interface{} {
	result := map[string]interface{}{
		"topicId": topicID,
		"chunks": []KnowledgeChunk{},
		"rules": []Rule{},
		"concepts": []ConceptDefinition{},
		"procedures": []Procedure{},
	}

	// Get related chunks
	chunks, err := getChunksByTopic(topicID)
	if err == nil {
		result["chunks"] = chunks
	}

	// Get related rules
	rules, err := getRulesByTopic(topicID)
	if err == nil {
		result["rules"] = rules
	}

	// Get related concepts
	concepts, err := getConceptsByTopic(topicID)
	if err == nil {
		result["concepts"] = concepts
	}

	return result
}

func getChunksByTopic(topicID string) ([]KnowledgeChunk, error) {
	rows, err := db.Query(`
		SELECT k.id, k.document_id, k.section_id, k.chunk_type, k.content, k.page_number, 
		       k.order_index, k.searchable_text, k.tags, k.related_topics, k.verification_status, k.created_at
		FROM knowledge_chunks k
		WHERE k.related_topics @> $1
		ORDER BY k.page_number ASC
	`, topicID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var chunks []KnowledgeChunk
	for rows.Next() {
		var chunk KnowledgeChunk
		rows.Scan(&chunk.ID, &chunk.DocumentID, &chunk.SectionID, &chunk.ChunkType, &chunk.Content,
			&chunk.PageNumber, &chunk.OrderIndex, &chunk.SearchableText, &chunk.Tags, 
			&chunk.RelatedTopics, &chunk.VerificationStatus, &chunk.CreatedAt)
		chunks = append(chunks, chunk)
	}
	return chunks, nil
}

func getRulesByTopic(topicID string) ([]Rule, error) {
	// Implementation would link topics to rules through entity_relations
	return []Rule{}, nil
}

func getConceptsByTopic(topicID string) ([]ConceptDefinition, error) {
	rows, err := db.Query(`
		SELECT id, term, definition, examples, related_terms, source_chunk_id, 
		       used_in_topics, used_in_services, created_at
		FROM concept_definitions
		WHERE used_in_topics @> $1
	`, topicID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var concepts []ConceptDefinition
	for rows.Next() {
		var concept ConceptDefinition
		rows.Scan(&concept.ID, &concept.Term, &concept.Definition, (*pq.StringArray)(&concept.Examples),
			(*pq.StringArray)(&concept.RelatedTerms), &concept.SourceChunkID, 
			(*pq.StringArray)(&concept.UsedInTopics), (*pq.StringArray)(&concept.UsedInServices), &concept.CreatedAt)
		concepts = append(concepts, concept)
	}
	return concepts, nil
}

// ============================================================================
// MAIN
// ============================================================================

func main() {
	var err error
	db, err = sql.Open("postgres", "user=postgres password=password dbname=dakos sslmode=disable")
	if err != nil {
		log.Fatal("Database connection failed:", err)
	}
	defer db.Close()

	if err := db.Ping(); err != nil {
		log.Fatal("Database ping failed:", err)
	}

	createUnifiedKnowledgeSchema()
	seedUnifiedKnowledge()

	log.Println("Unified Knowledge Base Ready!")
}
