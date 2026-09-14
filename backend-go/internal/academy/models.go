package academy

// SourceDocument identifies the original syllabus, guide, manual, or official page used by Academy.
type SourceDocument struct {
	ID                 string `db:"id" json:"id"`
	Title              string `db:"title" json:"title"`
	Authority          string `db:"authority" json:"authority"`
	SourceKind         string `db:"source_kind" json:"sourceKind"`
	SourceURL          string `db:"source_url" json:"sourceUrl,omitempty"`
	SourceFileName     string `db:"source_file_name" json:"sourceFileName,omitempty"`
	PublicationNote    string `db:"publication_note" json:"publicationNote,omitempty"`
	VerificationStatus string `db:"verification_status" json:"verificationStatus"`
}

type Exam struct {
	ID        string `db:"id" json:"id"`
	Code      string `db:"code" json:"code"`
	Title     string `db:"title" json:"title"`
	Subtitle  string `db:"subtitle" json:"subtitle,omitempty"`
	Status    string `db:"status" json:"status"`
	SortOrder int    `db:"sort_order" json:"sortOrder"`
}

type Paper struct {
	ID              string `db:"id" json:"id"`
	ExamID          string `db:"exam_id" json:"examId"`
	Code            string `db:"code" json:"code"`
	Title           string `db:"title" json:"title"`
	DurationMinutes int    `db:"duration_minutes" json:"durationMinutes"`
	MaximumMarks    int    `db:"maximum_marks" json:"maximumMarks"`
	QuestionCount   int    `db:"question_count" json:"questionCount"`
	EligibilityNote string `db:"eligibility_note" json:"eligibilityNote,omitempty"`
	ContentStatus   string `db:"content_status" json:"contentStatus"`
	SortOrder       int    `db:"sort_order" json:"sortOrder"`
}

type Topic struct {
	ID                  string `db:"id" json:"id"`
	PaperID             string `db:"paper_id" json:"paperId"`
	SectionLabel        string `db:"section_label" json:"sectionLabel,omitempty"`
	SourceDocumentID    string `db:"source_document_id" json:"sourceDocumentId,omitempty"`
	SourceLabel         string `db:"source_label" json:"sourceLabel"`
	SourceSection       string `db:"source_section" json:"sourceSection,omitempty"`
	SourcePageReference string `db:"source_page_reference" json:"sourcePageReference,omitempty"`
	Title               string `db:"title" json:"title"`
	SyllabusText        string `db:"syllabus_text" json:"syllabusText"`
	QuestionAllocation  string `db:"question_allocation" json:"questionAllocation,omitempty"`
	ContentStatus       string `db:"content_status" json:"contentStatus"`
	SortOrder           int    `db:"sort_order" json:"sortOrder"`
}

type StudyMaterial struct {
	ID                     string `db:"id" json:"id"`
	TopicID                string `db:"topic_id" json:"topicId"`
	OfficialExtract        string `db:"official_extract" json:"officialExtract,omitempty"`
	ExtractSourceReference string `db:"extract_source_reference" json:"extractSourceReference,omitempty"`
	ExtractPageReference   string `db:"extract_page_reference" json:"extractPageReference,omitempty"`
	ExplanationEN          string `db:"explanation_en" json:"explanationEn,omitempty"`
	ExplanationHI          string `db:"explanation_hi" json:"explanationHi,omitempty"`
	ExplanationHinglish    string `db:"explanation_hinglish" json:"explanationHinglish,omitempty"`
	LearningObjective      string `db:"learning_objective" json:"learningObjective,omitempty"`
	KeyDefinitions         string `db:"key_definitions" json:"keyDefinitions,omitempty"`
	ExampleText            string `db:"example_text" json:"exampleText,omitempty"`
	ExamFocus              string `db:"exam_focus" json:"examFocus,omitempty"`
	QuickRevision          string `db:"quick_revision" json:"quickRevision,omitempty"`
	TeachingAidLabel       string `db:"teaching_aid_label" json:"teachingAidLabel,omitempty"`
	TeachingAidText        string `db:"teaching_aid_text" json:"teachingAidText,omitempty"`
	VerificationStatus     string `db:"verification_status" json:"verificationStatus"`
	ContentVersion         int    `db:"content_version" json:"contentVersion"`
}

// ChapterNote is an ordered, learner-facing note inside one syllabus topic.
// Each note keeps its own source boundary so detailed coaching-book chapters
// do not need to collapse unrelated current and historical material together.
type ChapterNote struct {
	ID                  string `db:"id" json:"id"`
	TopicID             string `db:"topic_id" json:"topicId"`
	SourceDocumentID    string `db:"source_document_id" json:"sourceDocumentId"`
	NoteKind            string `db:"note_kind" json:"noteKind"`
	Title               string `db:"title" json:"title"`
	Body                string `db:"body" json:"body"`
	SourceReference     string `db:"source_reference" json:"sourceReference,omitempty"`
	SourceURL           string `db:"source_url" json:"sourceUrl,omitempty"`
	VerificationStatus  string `db:"verification_status" json:"verificationStatus"`
	CurrentFactsAllowed bool   `db:"current_facts_allowed" json:"currentFactsAllowed"`
	EffectiveDate       string `db:"effective_date" json:"effectiveDate,omitempty"`
	ContentVersion      int    `db:"content_version" json:"contentVersion"`
	SortOrder           int    `db:"sort_order" json:"sortOrder"`
}

// KnowledgeUnit stores a bounded, source-traceable unit of official or current material.
// Raw PDFs remain outside the repository and deployment environment.
type KnowledgeUnit struct {
	ID                  string `db:"id" json:"id"`
	SourceDocumentID    string `db:"source_document_id" json:"sourceDocumentId"`
	ParentUnitID        string `db:"parent_unit_id" json:"parentUnitId,omitempty"`
	UnitKind            string `db:"unit_kind" json:"unitKind"`
	Title               string `db:"title" json:"title"`
	SectionReference    string `db:"section_reference" json:"sectionReference,omitempty"`
	PageReference       string `db:"page_reference" json:"pageReference,omitempty"`
	BoundedText         string `db:"bounded_text" json:"boundedText,omitempty"`
	ContentSummary      string `db:"content_summary" json:"contentSummary,omitempty"`
	VerificationStatus  string `db:"verification_status" json:"verificationStatus"`
	CurrentFactsAllowed bool   `db:"current_facts_allowed" json:"currentFactsAllowed"`
	ContentVersion      int    `db:"content_version" json:"contentVersion"`
	SortOrder           int    `db:"sort_order" json:"sortOrder"`
}

// TopicVisualBlueprint describes a deterministic visual representation of a source-mapped topic.
type TopicVisualBlueprint struct {
	ID                 string `db:"id" json:"id"`
	TopicID            string `db:"topic_id" json:"topicId"`
	SourceDocumentID   string `db:"source_document_id" json:"sourceDocumentId,omitempty"`
	VisualKind         string `db:"visual_kind" json:"visualKind"`
	Title              string `db:"title" json:"title"`
	VisualData         string `db:"visual_data" json:"visualData"`
	SourceBasis        string `db:"source_basis" json:"sourceBasis,omitempty"`
	VerificationStatus string `db:"verification_status" json:"verificationStatus"`
	SortOrder          int    `db:"sort_order" json:"sortOrder"`
}

type Question struct {
	ID                 string `db:"id" json:"id"`
	TopicID            string `db:"topic_id" json:"topicId"`
	QuestionKind       string `db:"question_kind" json:"questionKind"`
	QuestionText       string `db:"question_text" json:"questionText"`
	CorrectAnswer      string `db:"correct_answer" json:"correctAnswer,omitempty"`
	Explanation        string `db:"explanation" json:"explanation,omitempty"`
	SourceReference    string `db:"source_reference" json:"sourceReference,omitempty"`
	VerificationStatus string `db:"verification_status" json:"verificationStatus"`
}
