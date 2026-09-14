package academy

import (
	"fmt"
	"strings"

	"github.com/jmoiron/sqlx"
)

type Repository struct {
	db *sqlx.DB
}

func NewRepository(db *sqlx.DB) *Repository { return &Repository{db: db} }

func (r *Repository) ListExams() ([]Exam, error) {
	var exams []Exam
	err := r.db.Select(&exams, `SELECT id, code, title, COALESCE(subtitle, '') AS subtitle, status, sort_order FROM academy_exams ORDER BY sort_order`)
	return exams, err
}

func (r *Repository) GetExam(code string) (Exam, error) {
	var exam Exam
	err := r.db.Get(&exam, `SELECT id, code, title, COALESCE(subtitle, '') AS subtitle, status, sort_order FROM academy_exams WHERE code = $1`, code)
	return exam, err
}

func (r *Repository) ListPapers(examID string) ([]Paper, error) {
	var papers []Paper
	err := r.db.Select(&papers, `SELECT id, exam_id, code, title, COALESCE(duration_minutes, 0) AS duration_minutes, COALESCE(maximum_marks, 0) AS maximum_marks, COALESCE(question_count, 0) AS question_count, COALESCE(eligibility_note, '') AS eligibility_note, content_status, sort_order FROM academy_papers WHERE exam_id = $1 ORDER BY sort_order`, examID)
	return papers, err
}

func (r *Repository) ListTopics(examCode, paperCode string) ([]Topic, error) {
	query := `SELECT t.id, t.paper_id, COALESCE(t.section_label, '') AS section_label, COALESCE(t.source_document_id, '') AS source_document_id, t.source_label, COALESCE(t.source_section, '') AS source_section, COALESCE(t.source_page_reference, '') AS source_page_reference, t.title, t.syllabus_text, COALESCE(t.question_allocation, '') AS question_allocation, t.content_status, t.sort_order
		FROM academy_syllabus_topics t JOIN academy_papers p ON p.id = t.paper_id JOIN academy_exams e ON e.id = p.exam_id WHERE e.code = $1`
	args := []any{examCode}
	if paperCode != "" {
		query += " AND p.code = $2"
		args = append(args, paperCode)
	}
	query += " ORDER BY p.sort_order, t.sort_order"
	var topics []Topic
	err := r.db.Select(&topics, query, args...)
	return topics, err
}

func (r *Repository) GetTopic(id string) (Topic, StudyMaterial, error) {
	var topic Topic
	err := r.db.Get(&topic, `SELECT id, paper_id, COALESCE(section_label, '') AS section_label, COALESCE(source_document_id, '') AS source_document_id, source_label, COALESCE(source_section, '') AS source_section, COALESCE(source_page_reference, '') AS source_page_reference, title, syllabus_text, COALESCE(question_allocation, '') AS question_allocation, content_status, sort_order FROM academy_syllabus_topics WHERE id = $1`, id)
	if err != nil {
		return Topic{}, StudyMaterial{}, err
	}
	material := StudyMaterial{TopicID: id, VerificationStatus: "not_ingested", ContentVersion: 0}
	_ = r.db.Get(&material, `SELECT id, topic_id, COALESCE(official_extract, '') AS official_extract, COALESCE(extract_source_reference, '') AS extract_source_reference, COALESCE(extract_page_reference, '') AS extract_page_reference, COALESCE(explanation_en, '') AS explanation_en, COALESCE(explanation_hi, '') AS explanation_hi, COALESCE(explanation_hinglish, '') AS explanation_hinglish, COALESCE(learning_objective, '') AS learning_objective, COALESCE(key_definitions, '') AS key_definitions, COALESCE(example_text, '') AS example_text, COALESCE(exam_focus, '') AS exam_focus, COALESCE(quick_revision, '') AS quick_revision, COALESCE(teaching_aid_label, '') AS teaching_aid_label, COALESCE(teaching_aid_text, '') AS teaching_aid_text, verification_status, content_version FROM academy_study_materials WHERE topic_id = $1`, id)
	return topic, material, nil
}

func (r *Repository) ListQuestions(topicID string) ([]Question, error) {
	var questions []Question
	query := `SELECT id, topic_id, question_kind, question_text, COALESCE(correct_answer, '') AS correct_answer, COALESCE(explanation, '') AS explanation, COALESCE(source_reference, '') AS source_reference, verification_status FROM academy_questions`
	args := []any{}
	if topicID != "" {
		query += " WHERE topic_id = $1"
		args = append(args, topicID)
	}
	query += " ORDER BY created_at DESC"
	err := r.db.Select(&questions, query, args...)
	return questions, err
}

func (r *Repository) ListChapterNotes(topicID string) ([]ChapterNote, error) {
	var notes []ChapterNote
	err := r.db.Select(&notes, `SELECT id, topic_id, source_document_id, note_kind, title, body,
		COALESCE(source_reference, '') AS source_reference, COALESCE(source_url, '') AS source_url,
		verification_status, current_facts_allowed,
		COALESCE(TO_CHAR(effective_date, 'YYYY-MM-DD'), '') AS effective_date,
		content_version, sort_order
		FROM academy_chapter_notes WHERE topic_id = $1 ORDER BY sort_order`, topicID)
	return notes, err
}

func (r *Repository) ListKnowledgeUnits(sourceID string) ([]KnowledgeUnit, error) {
	var units []KnowledgeUnit
	query := `SELECT id, source_document_id, COALESCE(parent_unit_id, '') AS parent_unit_id, unit_kind, title, COALESCE(section_reference, '') AS section_reference, COALESCE(page_reference, '') AS page_reference, COALESCE(bounded_text, '') AS bounded_text, COALESCE(content_summary, '') AS content_summary, verification_status, current_facts_allowed, content_version, sort_order FROM academy_knowledge_units`
	args := []any{}
	if sourceID != "" {
		query += " WHERE source_document_id = $1"
		args = append(args, sourceID)
	}
	query += " ORDER BY source_document_id, sort_order"
	err := r.db.Select(&units, query, args...)
	return units, err
}

func (r *Repository) ListTopicVisualBlueprints(topicID string) ([]TopicVisualBlueprint, error) {
	var visuals []TopicVisualBlueprint
	err := r.db.Select(&visuals, `SELECT id, topic_id, COALESCE(source_document_id, '') AS source_document_id, visual_kind, title, visual_data::text AS visual_data, COALESCE(source_basis, '') AS source_basis, verification_status, sort_order FROM academy_topic_visual_blueprints WHERE topic_id = $1 ORDER BY sort_order`, topicID)
	return visuals, err
}

func (r *Repository) Search(examCode, query string) ([]Topic, error) {
	query = strings.TrimSpace(query)
	if query == "" {
		return []Topic{}, nil
	}
	var topics []Topic
	err := r.db.Select(&topics, `SELECT t.id, t.paper_id, COALESCE(t.section_label, '') AS section_label, COALESCE(t.source_document_id, '') AS source_document_id, t.source_label, COALESCE(t.source_section, '') AS source_section, COALESCE(t.source_page_reference, '') AS source_page_reference, t.title, t.syllabus_text, COALESCE(t.question_allocation, '') AS question_allocation, t.content_status, t.sort_order
		FROM academy_syllabus_topics t JOIN academy_papers p ON p.id=t.paper_id JOIN academy_exams e ON e.id=p.exam_id
		WHERE e.code=$1 AND (t.title ILIKE $2 OR t.syllabus_text ILIKE $2 OR t.source_label ILIKE $2) ORDER BY p.sort_order, t.sort_order LIMIT 30`, examCode, "%"+query+"%")
	return topics, err
}

func (r *Repository) Stats(examCode string) (map[string]int, error) {
	stats := map[string]int{}
	for key, query := range map[string]string{
		"papers":    `SELECT COUNT(*) FROM academy_papers p JOIN academy_exams e ON e.id=p.exam_id WHERE e.code=$1`,
		"topics":    `SELECT COUNT(*) FROM academy_syllabus_topics t JOIN academy_papers p ON p.id=t.paper_id JOIN academy_exams e ON e.id=p.exam_id WHERE e.code=$1`,
		"materials": `SELECT COUNT(*) FROM academy_study_materials m JOIN academy_syllabus_topics t ON t.id=m.topic_id JOIN academy_papers p ON p.id=t.paper_id JOIN academy_exams e ON e.id=p.exam_id WHERE e.code=$1`,
	} {
		var count int
		if err := r.db.Get(&count, query, examCode); err != nil {
			return nil, fmt.Errorf("academy %s count: %w", key, err)
		}
		stats[key] = count
	}
	return stats, nil
}
