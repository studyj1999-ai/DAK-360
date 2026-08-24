// Package knowledge is the DAK 360 neural brain.
// All postal knowledge lives here — one store, consumed by Academy, Mock Test, and DAK AI.
// Data extracted from: PO Guide Part I, Vol II, Vol V, Vol VI Part III, Vol VII.
package knowledge

// ── Syllabus Structure (served at /academy/syllabus) ────────────────────

type SyllabusConfig struct {
	Title            string  `json:"title"`
	Description      string  `json:"description"`
	DurationMinutes  int     `json:"durationMinutes"`
	TotalQuestions   int     `json:"totalQuestions"`
	TotalMarks       int     `json:"totalMarks"`
	NegativeMarking  string  `json:"negativeMarking"`
	Papers           []Paper `json:"papers"`
}

type Paper struct {
	Code     string   `json:"code"`
	Name     string   `json:"name"`
	Duration int      `json:"duration"`
	Marks    int      `json:"marks"`
	Sections []Section `json:"sections"`
}

type Section struct {
	Name             string   `json:"name"`
	Questions        int      `json:"questions"`
	MarksPerQuestion int      `json:"marksPerQuestion"`
	Topics           []string `json:"topics"`
}

// ── Chapter Content (served at /academy/chapters/:id) ───────────────────

type Chapter struct {
	ID                  string           `json:"id"`
	ExamCode            string           `json:"examCode"`
	Paper               string           `json:"paper"`
	Subject             string           `json:"subject"`
	SyllabusTopic       string           `json:"syllabusTopic"`
	ChapterNumber       int              `json:"chapterNumber"`
	BeginnerExplanation string           `json:"beginnerExplanation"`
	WhyThisTopicExists  string           `json:"whyThisTopicExists"`
	RealPostalExample   string           `json:"realPostalExample"`
	VisualWorkflow      []string         `json:"visualWorkflow"`
	DetailedExplanation string           `json:"detailedExplanation"`
	ImportantRules      []ImportantRule  `json:"importantRules"`
	ExamFocus           []string         `json:"examFocus"`
	PYQs                []PYQ            `json:"pyqs"`
	MemoryTricks        []string         `json:"memoryTricks"`
	OneMinuteRevision   string           `json:"oneMinuteRevision"`
}

type ImportantRule struct {
	RuleNumber      string `json:"ruleNumber"`
	RuleText        string `json:"ruleText"`
	PlainExplanation string `json:"plainExplanation"`
	Source          string `json:"source"`
}

type PYQ struct {
	Year        int    `json:"year"`
	ExamCode    string `json:"examCode"`
	Question    string `json:"question"`
	Answer      string `json:"answer"`
	Explanation string `json:"explanation"`
}

// ── Question Bank (served at /academy/sections/:id/questions) ───────────

type Question struct {
	ID                  string   `json:"id"`
	Circle              string   `json:"circle"`
	Year                int      `json:"year"`
	QuestionNumber      int      `json:"questionNumber"`
	ExamCode            string   `json:"examCode"`
	Paper               string   `json:"paper"`
	Subject             string   `json:"subject"`
	Topic               string   `json:"topic"`
	QuestionText        string   `json:"question"`
	Options             []string `json:"options"`
	CorrectOptionIndex  int      `json:"correctOptionIndex"`
	CorrectOptionLetter string   `json:"correctOptionLetter"`
	Explanation         string   `json:"explanation"`
	Source              string   `json:"source"`
	Difficulty          string   `json:"difficulty"`
	IsContested         bool     `json:"isContested"`
	ContestedNote       string   `json:"contestedNote,omitempty"`
}

// ── Mock Test (served at /academy/mock-test/start and /submit) ──────────

type MockTestRequest struct {
	PaperCode string `json:"paperCode"`
}

type MockTestResponse struct {
	TestID     string       `json:"testId"`
	Title      string       `json:"title"`
	Duration   int          `json:"duration"`
	TotalQs    int          `json:"totalQuestions"`
	MaxMarks   int          `json:"maxMarks"`
	Sections   []TestSection `json:"sections"`
}

type TestSection struct {
	Name      string     `json:"name"`
	Questions []Question `json:"questions"`
}

type MockTestSubmit struct {
	TestID  string            `json:"testId"`
	Answers map[string]string `json:"answers"`
}

type MockTestResult struct {
	TestID      string          `json:"testId"`
	TotalQs     int             `json:"totalQuestions"`
	Attempted   int             `json:"attempted"`
	Correct     int             `json:"correct"`
	Wrong       int             `json:"wrong"`
	Score       int             `json:"score"`
	MaxMarks    int             `json:"maxMarks"`
	Percentage  float64         `json:"percentage"`
	SectionWise []SectionScore  `json:"sectionWise"`
	Answers     []AnswerDetail  `json:"answers"`
}

type SectionScore struct {
	Name     string  `json:"name"`
	Total    int     `json:"total"`
	Correct  int     `json:"correct"`
	Score    int     `json:"score"`
	MaxMarks int     `json:"maxMarks"`
}

type AnswerDetail struct {
	QuestionID    string `json:"questionId"`
	Question      string `json:"question"`
	UserAnswer    string `json:"userAnswer"`
	CorrectAnswer string `json:"correctAnswer"`
	IsCorrect     bool   `json:"isCorrect"`
	Explanation   string `json:"explanation"`
}

// ── In-Memory Store ─────────────────────────────────────────────────────

type Store struct {
	Syllabus  SyllabusConfig
	Chapters  map[string]*Chapter
	Questions []Question
}

var GlobalStore *Store