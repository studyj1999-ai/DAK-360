package academy

import (
	"fmt"

	"github.com/jmoiron/sqlx"
)

// Seed installs the syllabus hierarchy, source metadata, and only source-reviewed
// study records. Raw source PDFs remain outside the repository and are never served.
func Seed(db *sqlx.DB) error {
	tx, err := db.Beginx()
	if err != nil {
		return err
	}
	defer tx.Rollback()

	sources := []SourceDocument{
		{"mts-pm-mg-syllabus", "MTS / Postman / Mail Guard examination syllabus pages", "Department of Posts / user-provided CEPT capture", "syllabus", "https://utilities.cept.gov.in/DOP/", "IMG_8304.png, IMG_8303.png, IMG_8302.png", "Pages 13–15 of the user-provided examination document", "source_declared"},
		{"po-guide-part-i", "Post Office Guide Part I", "Department of Posts", "manual", "https://www.indiapost.gov.in/documents/documents/ManualsGuides/PO_Guide_Part-1.pdf", "POSTOFFICEGUIDEPARTl.pdf", "Corrected up to 1 July 1985; variable rates and conditions require current official sources", "source_verified"},
		{"postal-manual-v", "Postal Manual Volume V", "Department of Posts / user-provided copy", "manual", "", "POSTALMANUALVOLUMEV.pdf", "Fifth Edition; Chapter I Definitions", "source_declared"},
		{"postal-manual-vi-iii", "Postal Manual Volume VI Part III", "Department of Posts / user-provided copy", "manual", "", "POSTALMANUALVOLUMEVIPARTlll.pdf", "Updated copy; PDF distribution headers require origin confirmation before verified extracts", "source_declared"},
		{"postal-manual-vii", "Postal Manual Volume VII", "India Code", "manual", "https://upload.indiacode.nic.in/showfile?actid=AC_CEN_37_95_00001_189806_1523337883021&type=regulation&filename=PM_VOL_7.pdf", "", "Railway Mail Service, Ninth Edition", "source_verified"},
		{"india-post-current-products", "India Post current products and services", "Department of Posts, Ministry of Communications, Government of India", "web", "https://www.indiapost.gov.in/mailproducts", "", "Current first-party pages reviewed 23 August 2026; Mail Products, Banking Services, PLI and Business Services pages each state last reviewed 12 August 2026", "source_verified"},
		{"dop-current-organisation", "Department of Posts — Our Organisation", "Department of Posts, Ministry of Communications, Government of India", "web", "https://www.indiapost.gov.in/ministry/ourorganisation", "", "Current organisation page reviewed 23 August 2026; organisational chart shown as on 1 January 2025", "source_verified"},
		{"aps-enrolment-may-2026", "Addl Dte Gen APS — APS Enrolment, May 2026 Cycle", "Additional Directorate General APS, Department of Posts", "notice", "https://www.indiapost.gov.in/api/documents/employee-corner/file/103pg7r2s7b73h3bt08w2a04p3a3eonu0s5c53oiff048wh01gm53g21g34feu", "", "Issued 7 January 2026; bounded personnel-process source only. Changing eligibility, pay, benefits and service conditions require a separate dated review.", "source_verified"},
		{"indian-army-aps-corps", "Indian Army — Army Postal Service Corps", "Indian Army", "web", "https://indianarmy.nic.in/about/the-corps-of-engineers/aps-home-army-postal-service-corps", "", "Official APS Corps page last updated 23 August 2026; cross-check for Armed Forces postal-service context, not Department of Posts hierarchy.", "source_verified"},
		{"post-office-act-2023", "The Post Office Act, 2023", "India Code / Ministry of Communications / Department of Posts", "act", "https://www.indiacode.nic.in/handle/123456789/20064?locale=hi", "", "Act 43 of 2023; India Code records enforcement from 18 June 2024", "source_verified"},
	}
	for _, source := range sources {
		_, err = tx.Exec(`INSERT INTO academy_source_documents (id, title, authority, source_kind, source_url, source_file_name, publication_note, verification_status)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
			ON CONFLICT (id) DO UPDATE SET title=EXCLUDED.title, authority=EXCLUDED.authority, source_kind=EXCLUDED.source_kind, source_url=EXCLUDED.source_url, source_file_name=EXCLUDED.source_file_name, publication_note=EXCLUDED.publication_note, verification_status=EXCLUDED.verification_status, updated_at=CURRENT_TIMESTAMP`,
			source.ID, source.Title, source.Authority, source.SourceKind, source.SourceURL, source.SourceFileName, source.PublicationNote, source.VerificationStatus)
		if err != nil {
			return fmt.Errorf("seed source %s: %w", source.ID, err)
		}
	}

	exams := []Exam{
		{"mts-postman-mail-guard", "MTS_PM_MG", "MTS / Postman / Mail Guard", "Common Paper I; Paper II applies to Postman and Mail Guard", "active", 1},
		{"pa-sa", "PA_SA", "PA / SA", "Postal Assistant / Sorting Assistant", "coming_soon", 2},
		{"ipo", "IPO", "Inspector of Posts", "Inspector of Posts examination", "coming_soon", 3},
	}
	for _, exam := range exams {
		_, err = tx.Exec(`INSERT INTO academy_exams (id, code, title, subtitle, status, sort_order) VALUES ($1,$2,$3,$4,$5,$6)
			ON CONFLICT (id) DO UPDATE SET code=EXCLUDED.code, title=EXCLUDED.title, subtitle=EXCLUDED.subtitle, status=EXCLUDED.status, sort_order=EXCLUDED.sort_order, updated_at=CURRENT_TIMESTAMP`,
			exam.ID, exam.Code, exam.Title, exam.Subtitle, exam.Status, exam.SortOrder)
		if err != nil {
			return fmt.Errorf("seed exam %s: %w", exam.ID, err)
		}
	}

	papers := []Paper{
		{"mts-pm-mg-paper-i", "mts-postman-mail-guard", "PAPER_I", "Paper I — Basic Postal Knowledge and General Awareness", 60, 100, 50, "MTS, Postman and Mail Guard", "ready", 1},
		{"mts-pm-mg-paper-ii", "mts-postman-mail-guard", "PAPER_II", "Paper II — Knowledge of Postal Operations", 30, 50, 25, "Postman and Mail Guard only", "ready", 2},
		{"mts-pm-mg-paper-iii", "mts-postman-mail-guard", "PAPER_III", "Paper III — Knowledge of Local Language", 60, 50, 0, "MTS, Postman and Mail Guard", "requirements_only", 3},
		{"mts-pm-mg-paper-iv", "mts-postman-mail-guard", "PAPER_IV", "Paper IV — Data Entry Skill Test", 15, 25, 0, "Postman and Mail Guard only", "requirements_only", 4},
	}
	for _, paper := range papers {
		_, err = tx.Exec(`INSERT INTO academy_papers (id, exam_id, code, title, duration_minutes, maximum_marks, question_count, eligibility_note, content_status, sort_order)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
			ON CONFLICT (id) DO UPDATE SET title=EXCLUDED.title, duration_minutes=EXCLUDED.duration_minutes, maximum_marks=EXCLUDED.maximum_marks, question_count=EXCLUDED.question_count, eligibility_note=EXCLUDED.eligibility_note, content_status=EXCLUDED.content_status, sort_order=EXCLUDED.sort_order`,
			paper.ID, paper.ExamID, paper.Code, paper.Title, paper.DurationMinutes, paper.MaximumMarks, paper.QuestionCount, paper.EligibilityNote, paper.ContentStatus, paper.SortOrder)
		if err != nil {
			return fmt.Errorf("seed paper %s: %w", paper.ID, err)
		}
	}

	topics := syllabusTopics()
	for _, topic := range topics {
		_, err = tx.Exec(`INSERT INTO academy_syllabus_topics (id, paper_id, section_label, source_document_id, source_label, source_section, source_page_reference, title, syllabus_text, question_allocation, content_status, sort_order)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
			ON CONFLICT (id) DO UPDATE SET section_label=EXCLUDED.section_label, source_document_id=EXCLUDED.source_document_id, source_label=EXCLUDED.source_label, source_section=EXCLUDED.source_section, source_page_reference=EXCLUDED.source_page_reference, title=EXCLUDED.title, syllabus_text=EXCLUDED.syllabus_text, question_allocation=EXCLUDED.question_allocation, content_status=EXCLUDED.content_status, sort_order=EXCLUDED.sort_order, updated_at=CURRENT_TIMESTAMP`,
			topic.ID, topic.PaperID, topic.SectionLabel, topic.SourceDocumentID, topic.SourceLabel, topic.SourceSection, topic.SourcePageReference, topic.Title, topic.SyllabusText, topic.QuestionAllocation, topic.ContentStatus, topic.SortOrder)
		if err != nil {
			return fmt.Errorf("seed topic %s: %w", topic.ID, err)
		}
	}

	for _, unit := range knowledgeUnits() {
		_, err = tx.Exec(`INSERT INTO academy_knowledge_units (id, source_document_id, parent_unit_id, unit_kind, title, section_reference, page_reference, bounded_text, content_summary, verification_status, current_facts_allowed, reviewed_at, content_version, sort_order)
			VALUES ($1,$2,NULLIF($3,''),$4,$5,$6,$7,$8,$9,$10,$11,CURRENT_TIMESTAMP,$12,$13)
			ON CONFLICT (id) DO UPDATE SET source_document_id=EXCLUDED.source_document_id, parent_unit_id=EXCLUDED.parent_unit_id, unit_kind=EXCLUDED.unit_kind, title=EXCLUDED.title, section_reference=EXCLUDED.section_reference, page_reference=EXCLUDED.page_reference, bounded_text=EXCLUDED.bounded_text, content_summary=EXCLUDED.content_summary, verification_status=EXCLUDED.verification_status, current_facts_allowed=EXCLUDED.current_facts_allowed, reviewed_at=EXCLUDED.reviewed_at, content_version=EXCLUDED.content_version, sort_order=EXCLUDED.sort_order, updated_at=CURRENT_TIMESTAMP`,
			unit.ID, unit.SourceDocumentID, unit.ParentUnitID, unit.UnitKind, unit.Title, unit.SectionReference, unit.PageReference, unit.BoundedText, unit.ContentSummary, unit.VerificationStatus, unit.CurrentFactsAllowed, unit.ContentVersion, unit.SortOrder)
		if err != nil {
			return fmt.Errorf("seed knowledge unit %s: %w", unit.ID, err)
		}
	}

	for _, visual := range topicVisualBlueprints() {
		_, err = tx.Exec(`INSERT INTO academy_topic_visual_blueprints (id, topic_id, source_document_id, visual_kind, title, visual_data, source_basis, verification_status, sort_order)
			VALUES ($1,$2,NULLIF($3,''),$4,$5,$6::jsonb,$7,$8,$9)
			ON CONFLICT (id) DO UPDATE SET topic_id=EXCLUDED.topic_id, source_document_id=EXCLUDED.source_document_id, visual_kind=EXCLUDED.visual_kind, title=EXCLUDED.title, visual_data=EXCLUDED.visual_data, source_basis=EXCLUDED.source_basis, verification_status=EXCLUDED.verification_status, sort_order=EXCLUDED.sort_order, updated_at=CURRENT_TIMESTAMP`,
			visual.ID, visual.TopicID, visual.SourceDocumentID, visual.VisualKind, visual.Title, visual.VisualData, visual.SourceBasis, visual.VerificationStatus, visual.SortOrder)
		if err != nil {
			return fmt.Errorf("seed visual blueprint %s: %w", visual.ID, err)
		}
	}

	for _, material := range studyMaterials() {
		_, err = tx.Exec(`INSERT INTO academy_study_materials (id, topic_id, official_extract, extract_source_reference, extract_page_reference, explanation_en, explanation_hi, explanation_hinglish, learning_objective, key_definitions, example_text, exam_focus, quick_revision, teaching_aid_label, teaching_aid_text, verification_status, content_version)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
			ON CONFLICT (topic_id) DO UPDATE SET official_extract=EXCLUDED.official_extract, extract_source_reference=EXCLUDED.extract_source_reference, extract_page_reference=EXCLUDED.extract_page_reference, explanation_en=EXCLUDED.explanation_en, explanation_hi=EXCLUDED.explanation_hi, explanation_hinglish=EXCLUDED.explanation_hinglish, learning_objective=EXCLUDED.learning_objective, key_definitions=EXCLUDED.key_definitions, example_text=EXCLUDED.example_text, exam_focus=EXCLUDED.exam_focus, quick_revision=EXCLUDED.quick_revision, teaching_aid_label=EXCLUDED.teaching_aid_label, teaching_aid_text=EXCLUDED.teaching_aid_text, verification_status=EXCLUDED.verification_status, content_version=EXCLUDED.content_version, updated_at=CURRENT_TIMESTAMP`,
			material.ID, material.TopicID, material.OfficialExtract, material.ExtractSourceReference, material.ExtractPageReference, material.ExplanationEN, material.ExplanationHI, material.ExplanationHinglish, material.LearningObjective, material.KeyDefinitions, material.ExampleText, material.ExamFocus, material.QuickRevision, material.TeachingAidLabel, material.TeachingAidText, material.VerificationStatus, material.ContentVersion)
		if err != nil {
			return fmt.Errorf("seed study material %s: %w", material.ID, err)
		}
	}
	for _, note := range chapterNotes() {
		_, err = tx.Exec(`INSERT INTO academy_chapter_notes (id, topic_id, source_document_id, note_kind, title, body, source_reference, source_url, verification_status, current_facts_allowed, effective_date, reviewed_at, content_version, sort_order)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,NULLIF($11,'')::date,CURRENT_TIMESTAMP,$12,$13)
			ON CONFLICT (id) DO UPDATE SET topic_id=EXCLUDED.topic_id, source_document_id=EXCLUDED.source_document_id, note_kind=EXCLUDED.note_kind, title=EXCLUDED.title, body=EXCLUDED.body, source_reference=EXCLUDED.source_reference, source_url=EXCLUDED.source_url, verification_status=EXCLUDED.verification_status, current_facts_allowed=EXCLUDED.current_facts_allowed, effective_date=EXCLUDED.effective_date, reviewed_at=EXCLUDED.reviewed_at, content_version=EXCLUDED.content_version, sort_order=EXCLUDED.sort_order, updated_at=CURRENT_TIMESTAMP`,
			note.ID, note.TopicID, note.SourceDocumentID, note.NoteKind, note.Title, note.Body, note.SourceReference, note.SourceURL, note.VerificationStatus, note.CurrentFactsAllowed, note.EffectiveDate, note.ContentVersion, note.SortOrder)
		if err != nil {
			return fmt.Errorf("seed chapter note %s: %w", note.ID, err)
		}
	}
	for _, question := range practiceQuestions() {
		_, err = tx.Exec(`INSERT INTO academy_questions (id, topic_id, question_kind, question_text, correct_answer, explanation, source_reference, verification_status)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
			ON CONFLICT (id) DO UPDATE SET topic_id=EXCLUDED.topic_id, question_kind=EXCLUDED.question_kind, question_text=EXCLUDED.question_text, correct_answer=EXCLUDED.correct_answer, explanation=EXCLUDED.explanation, source_reference=EXCLUDED.source_reference, verification_status=EXCLUDED.verification_status`,
			question.ID, question.TopicID, question.QuestionKind, question.QuestionText, question.CorrectAnswer, question.Explanation, question.SourceReference, question.VerificationStatus)
		if err != nil {
			return fmt.Errorf("seed practice question %s: %w", question.ID, err)
		}
	}
	return tx.Commit()
}

func knowledgeUnits() []KnowledgeUnit {
	return []KnowledgeUnit{
		{
			ID: "ku-dop-current-governance", SourceDocumentID: "dop-current-organisation", UnitKind: "current_architecture", Title: "Department of Posts governance and Directorate", SectionReference: "Organisation Overview", BoundedText: "The Department of Posts comes under the Ministry of Communications. The Postal Services Board, the apex management body of the Department, comprises the Chairman and seven Members. The Board is assisted by a senior staff officer of the Directorate as Secretary to the Board. Deputy Directors General, Directors and Assistant Directors General provide functional support at Headquarters.", ContentSummary: "Current Ministry-level and Directorate relationship for the architecture view.", VerificationStatus: "current_source_verified", CurrentFactsAllowed: true, ContentVersion: 1, SortOrder: 1,
		},
		{
			ID: "ku-dop-current-field-structure", SourceDocumentID: "dop-current-organisation", ParentUnitID: "ku-dop-current-governance", UnitKind: "current_architecture", Title: "Current field structure: circles, regions and divisions", SectionReference: "Governance System", BoundedText: "For providing postal services, the whole country has been divided into 23 postal circles. Each Circle is headed by a Chief Postmaster General. Each Circle is further divided into Regions comprising field units, called Divisions (Postal / RMS Divisions). Each Region is headed by a Postmaster General. The Circles and Regions include functional units such as Circle Stamp Depots, Postal Stores Depots and Mail Motor Service.", ContentSummary: "Current field architecture, separate from the historic Guide's 16-circle description.", VerificationStatus: "current_source_verified", CurrentFactsAllowed: true, ContentVersion: 1, SortOrder: 2,
		},
		{
			ID: "ku-dop-current-aps-base-circle", SourceDocumentID: "dop-current-organisation", ParentUnitID: "ku-dop-current-governance", UnitKind: "current_architecture", Title: "Base Circle and Army Postal Service", SectionReference: "Governance System", BoundedText: "Besides the 23 Circles, there is another Circle, called Base Circle, to cater to the postal communication needs of the Armed Forces. The Base Circle is headed by an Additional Director General, Army Postal Service in the rank of a Major General. The officer cadre of the Army Postal Service comprises officers on deputation from the Civil Posts. Seventy five percent of the other ranks of the Army Postal Service are also drawn from the Department of Posts and the remaining personnel are recruited by the Army.", ContentSummary: "Current APS relationship: Base Circle supports Armed Forces postal communication and has a Department of Posts / Army personnel model.", VerificationStatus: "current_source_verified", CurrentFactsAllowed: true, ContentVersion: 1, SortOrder: 3,
		},
		{
			ID: "ku-aps-current-enrolment-notice", SourceDocumentID: "aps-enrolment-may-2026", ParentUnitID: "ku-dop-current-aps-base-circle", UnitKind: "current_process_notice", Title: "APS personnel-process notice boundary", SectionReference: "APS Enrolment — May 2026 Cycle", BoundedText: "The notice invites applications from PAs / SAs of the Department of Posts for enrolment into Army Postal Service during the May 2026 cycle. It requires applications to be routed through Divisional Heads and identifies APS Records, APS Wing and the Additional Directorate General APS in the process.", ContentSummary: "A dated process notice that corroborates the APS / Department of Posts connection; it is not a permanent eligibility, pay or service-condition source.", VerificationStatus: "current_source_verified", CurrentFactsAllowed: false, ContentVersion: 1, SortOrder: 4,
		},
		{
			ID: "ku-po-guide-organisation", SourceDocumentID: "po-guide-part-i", UnitKind: "historical_syllabus_extract", Title: "Organisation and types of offices", SectionReference: "Section I — General, Clauses 1–2", PageReference: "Official PDF / uploaded PDF pages 17–18", BoundedText: "The Postal Department is under the administrative control of the Director General of Posts. In each Circle there are Postal Divisions under the charge of Senior Superintendents or Superintendents of Post Offices, while RMS Offices and Sections are similarly controlled by Senior Superintendents or Superintendents RMS. Post Offices are divided into Head Post Offices, Sub-Post Offices including E.D. Sub-Offices, and E.D. Branch Post Offices.", ContentSummary: "Historic Paper I textbook source for Organisation and office types.", VerificationStatus: "historical_source_verified", CurrentFactsAllowed: false, ContentVersion: 1, SortOrder: 5,
		},
		{
			ID: "ku-rms-set-departments", SourceDocumentID: "postal-manual-vii", UnitKind: "historical_syllabus_extract", Title: "RMS sorting mail-office set departments", SectionReference: "Chapter I, Rule 1", BoundedText: "Each set of a Sorting Mail Office is divided for distribution of work and responsibility into the Mail Department, Sorting Department, Registration Department and Parcel Department. The Head Sorting Assistant is in charge of the Mail Department; Sorting Assistants, Registration Sorting Assistants and Parcel Sorting Assistants are assigned to the remaining named departments.", ContentSummary: "RMS study foundation for a layered set-and-department architecture diagram.", VerificationStatus: "historical_source_verified", CurrentFactsAllowed: false, ContentVersion: 1, SortOrder: 6,
		},
		{
			ID: "ku-post-office-act-2023", SourceDocumentID: "post-office-act-2023", UnitKind: "current_legal_anchor", Title: "Current Post Office Act legal anchor", SectionReference: "Act 43 of 2023", BoundedText: "The Post Office Act, 2023 consolidates and amends the law relating to Post Office in India and provides for connected or incidental matters. India Code records the Ministry as Ministry of Communications, the Department as Department of Posts, and an enforcement date of 18 June 2024.", ContentSummary: "Use this current legal anchor for live statutory topics, not historic manual wording alone.", VerificationStatus: "current_source_verified", CurrentFactsAllowed: true, ContentVersion: 1, SortOrder: 7,
		},
	}
}

func topicVisualBlueprints() []TopicVisualBlueprint {
	return []TopicVisualBlueprint{
		{
			ID: "visual-p1-organisation-architecture", TopicID: "p1-organisation", SourceDocumentID: "dop-current-organisation", VisualKind: "hierarchy", Title: "Department of Posts: current map and three connected paths", VisualData: `{"eyebrow":"Current organisation view · first-party source","introduction":"Use this current map to understand the system. The historical Paper I textbook wording is deliberately kept separate below.","currentBoundary":"Current India Post organisation page: Ministry of Communications, Postal Services Board / Directorate, 23 Postal Circles, and the Base Circle / APS structure.","historicalBoundary":"The official study text below is the historical Post Office Guide Part I (Clauses 1–2). Its sixteen-circle wording is not a current organisation claim.","layers":[{"label":"Central governance","description":"Government and Department level","nodes":[{"title":"Ministry of Communications","note":"Department of Posts is under this Ministry."},{"title":"Department of Posts","note":"Postal Services Board is the apex management body."}]},{"label":"Headquarters","description":"Policy and functional support","nodes":[{"title":"Postal Services Board","note":"Chairman and seven member portfolios."},{"title":"Directorate support","note":"DDGs, Directors and ADGs support the Board at headquarters."}]},{"label":"23 Postal Circles","description":"Civil field structure","nodes":[{"title":"Circle","note":"Headed by Chief Postmaster General."},{"title":"Region","note":"Headed by Postmaster General."},{"title":"Postal / RMS Divisions","note":"Field units under the Regions."}]},{"label":"Base Circle — APS","description":"Armed Forces postal communication","nodes":[{"title":"Army Postal Service","note":"Base Circle is headed by Addl DG APS, in the rank of Major General."},{"title":"Personnel connection","note":"APS officers are deputed from Civil Posts; 75% of other ranks are drawn from DoP."}]},{"label":"Three paths to remember","description":"Study grouping, not official portfolio titles","nodes":[{"title":"Postal path","note":"HO → SO → BO for post-office learning."},{"title":"RMS path","note":"Mail offices and sections for mail handling learning."},{"title":"APS path","note":"Base Circle supports Armed Forces postal communication."}]}]}`, SourceBasis: "Current India Post Our Organisation page, last reviewed 12 August 2026 and checked 23 August 2026. The historic Post Office Guide Part I, Clauses 1–2, is shown separately as syllabus text below.", VerificationStatus: "current_source_verified", SortOrder: 1,
		},
		{
			ID: "visual-p2-rms-set-architecture", TopicID: "p2-rms-mail-guard", SourceDocumentID: "postal-manual-vii", VisualKind: "hierarchy", Title: "RMS: sorting mail-office set and departments", VisualData: `{"layers":[{"label":"RMS","nodes":["Mail Office / Section"]},{"label":"Working set","nodes":["Head Sorting Assistant"]},{"label":"Departments","nodes":["Mail","Sorting","Registration","Parcel"]},{"label":"Role holders","nodes":["Sorting Assistant","Registration Sorting Assistant","Parcel Sorting Assistant"]}]}`, SourceBasis: "Postal Manual Volume VII, Chapter I, Rule 1.", VerificationStatus: "historical_source_verified", SortOrder: 1,
		},
		{
			ID: "visual-p1-definitions-office-tree", TopicID: "p1-definitions", SourceDocumentID: "postal-manual-v", VisualKind: "hierarchy", Title: "Office relationship: understand the account chain", VisualData: `{"layers":[{"label":"Account office","nodes":["Head Office (HO)"]},{"label":"Subordinate office","nodes":["Sub Office (SO)"]},{"label":"Local delivery link","nodes":["Branch Office (BO)"]}]}`, SourceBasis: "Postal Manual Volume V definitions extract; source-declared copy until official edition is reconfirmed.", VerificationStatus: "source_declared", SortOrder: 1,
		},
		{
			ID: "visual-p1-posting-basic-flow", TopicID: "p1-posting-rules", SourceDocumentID: "po-guide-part-i", VisualKind: "process", Title: "Posting an article: the rule sequence", VisualData: `{"layers":[{"label":"1. Prepare","nodes":["Choose suitable cover / packing"]},{"label":"2. Secure","nodes":["Seal as required by the article"]},{"label":"3. Address","nodes":["Write the complete address side"]},{"label":"4. Prepay","nodes":["Affix postage stamp completely at the right-hand top corner"]},{"label":"5. Post","nodes":["Present or post the article through the permitted method"]}]}`, SourceBasis: "Post Office Guide Part I, Section I, Clauses 15–25; historical source text only.", VerificationStatus: "historical_source_verified", SortOrder: 1,
		},
		{
			ID: "visual-p1-address-layer-map", TopicID: "p1-address", SourceDocumentID: "po-guide-part-i", VisualKind: "process", Title: "Address: build it from person to delivery point", VisualData: `{"layers":[{"label":"Who","nodes":["Addressee name"]},{"label":"Where locally","nodes":["House / street / locality details"]},{"label":"Delivery office","nodes":["Post Office and place"]},{"label":"Location identity","nodes":["District / State / PIN Code where applicable"]}]}`, SourceBasis: "Post Office Guide Part I, Section I, Clause 26; the official text remains the governing study text.", VerificationStatus: "historical_source_verified", SortOrder: 1,
		},
		{
			ID: "visual-p2-delivery-registered-flow", TopicID: "p2-delivery-mails", SourceDocumentID: "po-guide-part-i", VisualKind: "process", Title: "Registered delivery: responsibility before handover", VisualData: `{"layers":[{"label":"Article received for delivery","nodes":["Registered article"]},{"label":"Identify recipient","nodes":["Addressee or authorised agent"]},{"label":"Obtain receipt","nodes":["Prescribed signature before delivery"]},{"label":"Handover","nodes":["Deliver according to the cited procedure"]}]}`, SourceBasis: "Post Office Guide Part I, Delivery Clause 36; historical source text only.", VerificationStatus: "historical_source_verified", SortOrder: 1,
		},
		{
			ID: "visual-p2-postman-book-flow", TopicID: "p2-head-postman", SourceDocumentID: "postal-manual-vi-iii", VisualKind: "process", Title: "Postman's Book: control before the beat", VisualData: `{"layers":[{"label":"Entrustment","nodes":["Articles and e-money orders handed to the postman"]},{"label":"Record","nodes":["Enter prescribed particulars in Postman's Book"]},{"label":"Beat work","nodes":["Proceed for payment and delivery"]},{"label":"Accountability","nodes":["Use receipts and return / report as prescribed"]}]}`, SourceBasis: "Postal Manual Volume VI Part III, cited Rule 89; source-declared manual copy.", VerificationStatus: "source_declared", SortOrder: 1,
		},
		{
			ID: "visual-p1-products-article-choice", TopicID: "p1-products-services", SourceDocumentID: "india-post-current-products", VisualKind: "process", Title: "Article selection: content first, service second", VisualData: `{"eyebrow":"Current Mail Products map","layers":[{"label":"1. Identify the content","nodes":[{"title":"Personal correspondence","note":"Letter, Letter Card and Post Card have different format and enclosure rules."},{"title":"Printed / educational matter","note":"Book Post, Gyan Post and publication products depend on content conditions."}]},{"label":"2. Identify the service need","nodes":[{"title":"Premium document","note":"Use current Speed Post document conditions."},{"title":"Physical goods","note":"Use current parcel and packaging conditions."}]},{"label":"3. Book correctly","nodes":[{"title":"Address, return address, prepayment","note":"Check the current product page and tariff before booking."}]}]}`, SourceBasis: "India Post Mail Products catalogue and domestic product pages, checked 23 August 2026.", VerificationStatus: "current_source_verified", SortOrder: 1,
		},
		{
			ID: "visual-p1-products-speed-post-flow", TopicID: "p1-products-services", SourceDocumentID: "india-post-current-products", VisualKind: "process", Title: "Speed Post document: booking-to-delivery flow", VisualData: `{"eyebrow":"Current premium-service map","layers":[{"label":"1. Check item","nodes":[{"title":"Document conditions","note":"Confirm current weight and dimensions."}]},{"label":"2. Book","nodes":[{"title":"Address-specific service","note":"Use complete recipient and sender details."}]},{"label":"3. Retain record","nodes":[{"title":"Tracking reference","note":"Use current tracking / notification facilities where available."}]},{"label":"4. Delivery","nodes":[{"title":"Delivery outcome","note":"Rates, compensation and value additions are dated operational facts."}]}]}`, SourceBasis: "India Post Premium Services — Domestic Speed Post Document, checked 23 August 2026.", VerificationStatus: "current_source_verified", SortOrder: 2,
		},
		{
			ID: "visual-p1-products-postage-franking", TopicID: "p1-products-services", SourceDocumentID: "post-office-act-2023", VisualKind: "process", Title: "Postage and franking: current rule versus historical study text", VisualData: `{"currentBoundary":"Use current statutory and tariff sources for live acceptance and payment conditions.","historicalBoundary":"The PO Guide Part I franking-machine wording is historical syllabus text; do not use old licence, deposit, fee or accounting figures for current action.","layers":[{"label":"Prepay","nodes":[{"title":"Current payment check","note":"Confirm the current accepted payment method and charge."}]},{"label":"Show prepayment","nodes":[{"title":"Stamp or permitted franking method","note":"Prepayment proof does not replace other article conditions."}]},{"label":"Present article","nodes":[{"title":"Current product conditions","note":"Address, packing and declaration requirements still apply."}]}]}`, SourceBasis: "Post Office Act, 2023 current anchor and historical Post Office Guide Part I franking extract.", VerificationStatus: "current_source_verified", SortOrder: 3,
		},
		{
			ID: "visual-p1-products-ippb-doorstep", TopicID: "p1-products-services", SourceDocumentID: "india-post-current-products", VisualKind: "process", Title: "IPPB doorstep banking: request-to-service map", VisualData: `{"eyebrow":"Current IPPB service map · operational terms can change","layers":[{"label":"1. Initiate","nodes":[{"title":"Book the service","note":"Use the current IPPB channel or nearest Post Office route."}]},{"label":"2. Meet the service need","nodes":[{"title":"Onboard / maintain account","note":"Account opening, modification, statements, nominees and linked service requests follow current conditions."}]},{"label":"3. Complete transaction","nodes":[{"title":"Cash, transfer, bill or DoP-linked service","note":"The current page lists the available GDS/Postman doorstep services."}]},{"label":"4. Retain service record","nodes":[{"title":"Confirm and recheck","note":"Fees, limits, timings and account availability are dated current facts."}]}]}`, SourceBasis: "IPPB — Postman/GDS Services, checked 23 August 2026.", VerificationStatus: "current_source_verified", SortOrder: 4,
		},
	}
}

func chapterNotes() []ChapterNote {
	const topic = "p1-products-services"
	const currentSource = "india-post-current-products"
	const checked = "2026-08-12"
	newNote := func(id, sourceID, kind, title, body, ref, url, effective string, current bool, order int) ChapterNote {
		return ChapterNote{ID: id, TopicID: topic, SourceDocumentID: sourceID, NoteKind: kind, Title: title, Body: body, SourceReference: ref, SourceURL: url, VerificationStatus: "current_source_verified", CurrentFactsAllowed: current, EffectiveDate: effective, ContentVersion: 1, SortOrder: order}
	}
	return []ChapterNote{
		newNote("note-p1-products-01-study-method", currentSource, "source_boundary", "How to study this full chapter", "Products and Services is not a list of names. Study every service through one sequence: what it is → when it fits → eligibility or article test → booking or opening journey → record created → facts that can change.\n\nAmounts, age criteria, rates, benefits, limits and conditions are dated current details. Recheck the linked official source before any real transaction. Historic Guide wording is used only where a note says it is historical.", "DAK OS source-governed Products and Services curriculum, checked 23 August 2026", "https://www.indiapost.gov.in/mailproducts", checked, true, 1),
		newNote("note-p1-products-02-letter", currentSource, "official_note", "Letter: securely closed personal correspondence", "A Letter is current or personal correspondence addressed to a person and transmitted by post with postage prepaid. The current India Post page requires secure closure, a 500-gram maximum and separate dimensions for roll and non-roll forms.\n\nThe exam concept has three parts: correspondence, prepayment and secure closure. Do not confuse a Letter with an open Post Card or a Letter Card, which has its own folded-form and enclosure rules.\n\nExample: a written personal communication inside a properly closed envelope begins as a Letter; the sender must still check current dimensions, address and tariff before booking.", "India Post — Letter; Post Office Regulations, 2024 references", "https://www.indiapost.gov.in/mailproducts/domesticservices/letter", checked, true, 2),
		newNote("note-p1-products-03-letter-card", currentSource, "official_note", "Letter Card: a folded and closed writing sheet", "A Letter Card is a suitably folded and gummed writing sheet. The current page sets conditions for prepayment, weight, folded and unfolded dimensions, closure, the outside inscription and the rule that nothing may be attached or enclosed.\n\nThe distinction is the form: it is not an envelope-letter with an enclosure. If its stated conditions are not followed, the current page describes its treatment as a Letter for the prescribed charging purpose.\n\nExample: a privately made folded writing sheet fits this category only when it satisfies the current dimensions and effective closure conditions.", "India Post — Letter Card", "https://www.indiapost.gov.in/mailproducts/domesticservices/lettercard", checked, true, 3),
		newNote("note-p1-products-04-post-card", currentSource, "official_note", "Post Card: an open communication with a prescribed address side", "A Post Card is an open communication on a rectangular card of prescribed size. The current source distinguishes it through its open form, Post Card legend, size and weight, address-side allocation and the tightly controlled list of permitted attachments.\n\nRemember the comparison: Post Card is open; Letter Card is folded and closed. A loose enclosure is not simply treated as ordinary envelope correspondence.\n\nExample: writing the recipient address and prepayment details on the address side follows the product concept; adding an unrelated loose item creates a current-condition question.", "India Post — Post Card", "https://www.indiapost.gov.in/mailproducts/domesticservices/postcard", checked, true, 4),
		newNote("note-p1-products-05-book-post", currentSource, "official_note", "Book Post: printed matter that remains open for examination", "Book Post is a separate product for the books, cards, magazines, journals, publications, papers and documents described by the current India Post page. It has a defined maximum weight and dimensions, requires the Book Post inscription and is posted without a cover or in an unfastened, easily examinable cover.\n\nThe examination condition is the key learning point. It allows the Department to verify the product contents. The source also explains restrictions on money-related contents and the treatment of items that do not comply.\n\nExample: a packet marked Book Post but sealed so it cannot be examined does not meet the core current booking condition.", "India Post — Book Post", "https://www.indiapost.gov.in/mailproducts/domesticservices/bookpost", checked, true, 5),
		newNote("note-p1-products-06-accessible-and-education-mail", currentSource, "official_note", "Literature for the Blind and Gyan Post: special-purpose book services", "Literature for the Blind is a dedicated service for Braille or other special-type material for blind persons. Its current page sets the eligible content, outside inscription, open-examination method, weight / dimension boundaries and the limited zero-postage principle.\n\nGyan Post is an education-focused, trackable and address-specific product for the eligible books and packets described by the current page. It is not a general commercial-book or regular-magazine category. It has its own inscription, content, inspection, return-address and value-addition conditions.\n\nExample: an eligible competitive-exam textbook packet may fit Gyan Post only when it follows the current content, address, weight and inspection conditions.", "India Post — Literature for Blind and Gyan Post", "https://www.indiapost.gov.in/mailproducts/domesticservices/gyanpost", checked, true, 6),
		newNote("note-p1-products-07-publication-services", currentSource, "official_note", "Periodical Post and Registered Newspaper: publication status matters", "Periodical Post and Registered Newspaper are not ordinary Book Post labels. The current pages connect them to the Press and Registration of Periodicals Act, 2023, publication in India, registration with the Press Registrar General and compliance with the relevant Act.\n\nFor Periodical Post, a separate postal registration is not required merely for transmission, but a newspaper seeking the stated concessional route needs the separate postal registration or licence. The current source states the Book Post fallback on non-compliance.\n\nExample: a journal is not Periodical Post only because it appears regularly; the current registration conditions form part of the product test.", "India Post — Periodical Post and Registered Newspaper", "https://www.indiapost.gov.in/mailproducts/domesticservices/periodicalpost", checked, true, 7),
		newNote("note-p1-products-08-speed-post", currentSource, "current_detail", "Speed Post Document: premium, trackable document delivery", "Speed Post Document is the current premium document service described by India Post. The official page links it to fast delivery, tracking and delivery updates, booking / payment facilities and selected value additions. It has its own stated document weight and dimension conditions.\n\nStudy the flow: check item specification → write complete delivery and sender details → choose an available value addition if needed → retain booking / tracking record → follow delivery outcome. The source describes delivery as generally address-specific.\n\nDisplayed tariffs, insurance ceilings, compensation, availability and discounts are dated operational details, not timeless memory rules.", "India Post — Premium Services, Domestic Speed Post Document", "https://www.indiapost.gov.in/mailproducts/premiumservices", checked, true, 8),
		newNote("note-p1-products-09-postage-franking", "post-office-act-2023", "source_boundary", "Stamps, postage and franking machines: concept first, current rule next", "Postage is paid according to the current product and tariff conditions. A stamp or authorised franking impression is evidence of prepayment only when the article also meets current rules for content, packing, address, declaration and booking.\n\nThe historical Post Office Guide Part I franking-machine clauses are useful to understand prepayment by machine impression and the related control logic. They must not be used as a current licence, deposit, fee, machine or accounting instruction.\n\nExample: before treating an article as properly prepaid, check both the currently accepted payment method and the current product conditions for the article itself.", "Post Office Act, 2023 current anchor; Post Office Guide Part I historical franking extract", "https://www.indiacode.nic.in/handle/123456789/20064?locale=hi", "2024-06-18", true, 9),
		newNote("note-p1-products-10-savings-map", currentSource, "official_note", "Post Office Savings Schemes: choose by purpose, not one rate", "The current India Post Savings Schemes page separates Savings Account, RD, MIS, SCSS, PPF, SSA, TD, KVP, Mahila Samman Savings Certificate, NSC and PM CARES for Children Scheme.\n\nClassify the need first: daily-access account, regular deposit, fixed term, monthly-income design, senior-citizen scheme, child-focused scheme, tax-linked instrument or special government scheme. Then read the individual page for age, amount, tenure, nomination, loan, closure and current-rate conditions.\n\nDo not carry an old interest rate from a book or frontend card. India Post publishes a separately dated current interest-rate source.", "India Post — Saving Schemes", "https://www.indiapost.gov.in/banking-services/savings", checked, true, 10),
		newNote("note-p1-products-11-sb-rd", currentSource, "official_note", "Savings Account and Recurring Deposit: base account versus periodic-deposit discipline", "A Post Office Savings Account is the base account concept for ordinary savings, transactions and linked services. It must be distinguished from a fixed-tenure instrument.\n\nRecurring Deposit is a periodic-deposit product. The current official detail panel covers eligibility, regular deposits, advance deposits, default handling, loans and premature closure. The central learning idea is regularity: the depositor commits to instalments over the product term.\n\nExample: a one-time Time Deposit is not the same as a monthly Recurring Deposit, even when both are savings products.", "India Post — Saving Schemes and Recurring Deposit detail panel", "https://www.indiapost.gov.in/banking-services/savings", checked, true, 11),
		newNote("note-p1-products-12-pli", currentSource, "current_detail", "PLI: six policy designs, not one generic policy", "The live PLI Schemes panel lists Suraksha (Whole Life), Suvidha (Convertible Whole Life), Santosh (Endowment), Yugal Suraksha (Joint Life), Sumangal (Anticipated Endowment / money back) and Bal Jeevan Bima (Children Policy).\n\nRead policy design before figures. Whole Life links payment to its stated later-life / death event; Convertible Whole Life adds a conversion route; Endowment uses selected maturity ages; Joint Life covers the spouse structure; Sumangal gives periodic survival benefits; and Bal Jeevan Bima is child cover connected to an eligible parent policy holder.\n\nAge, sum assured, loan, surrender, term, bonus and survival-benefit figures are current-page details. Recheck the official page before an application.", "India Post — PLI Schemes", "https://www.indiapost.gov.in/insurance-services/pli", checked, true, 12),
		newNote("note-p1-products-13-rpli", currentSource, "current_detail", "RPLI: rural-public insurance with its own policy set", "Rural Postal Life Insurance is described by India Post as an insurance offering for the rural public, including a stated focus on weaker sections and women workers. Its current policy panel separately lists Gram Suraksha, Gram Suvidha, Gram Santosh, Gram Priya, Gram Sumangal and Bal Jeevan Bima.\n\nDo not answer that RPLI is merely PLI with a different name. The policy set includes a distinct 10 Years Rural PLI product called Gram Priya, while common policy families use their own rural product names and current conditions.\n\nUse the current page for age, sum assured, term, survival benefit, arrears, loan, surrender and bonus fields; never copy a stale premium or bonus from an older edition.", "India Post — RPLI and RPLI Schemes", "https://www.indiapost.gov.in/insurance-services/rpli", checked, true, 13),
		newNote("note-p1-products-14-social-security", currentSource, "official_note", "PMSBY, PMJJBY and APY: three different scheme journeys", "PMSBY and PMJJBY are annual renewable social-security insurance offerings, but they must not be mixed. PMSBY is accident death / disability cover; PMJJBY is life cover for death due to any cause. Their official pages connect enrolment to a participating-bank savings account and provide separate consent, claim, FAQ, rules and SOP documents.\n\nAPY is a pension scheme journey: eligibility → authorised CBS Post Office and registration → Savings Account standing instruction → chosen contribution frequency → voluntary exit procedure.\n\nExample: an accident-disability question points to PMSBY; a life-cover question points to PMJJBY; a standing-instruction and contribution-frequency question points to APY. Exact premiums, cover amounts and contribution values need the current document check.", "India Post — PMSBY, PMJJBY and APY", "https://www.indiapost.gov.in/insurance-services/apy", checked, true, 14),
		newNote("note-p1-products-15-ippb-doorstep", currentSource, "current_detail", "IPPB doorstep banking: Postman/GDS as the delivery channel", "India Post Payments Bank explains doorstep banking through its Postman/GDS network. The current page groups the service into customer onboarding, merchant onboarding, account services, third-party products and account-related requests.\n\nStudy it as a service journey: initiate a request through the current IPPB channel or nearest Post Office → establish or update the eligible account / merchant relationship → use the available transaction or maintenance service → retain the relevant confirmation or statement. The source lists examples such as cash deposit / withdrawal, instant transfers, bill payment, domestic money transfer, DoP-product payments, Digital Life Certificate, nominee / PAN updates, statements, standing instructions and Aadhaar linking.\n\nExample: a doorstep request for an account statement is an account-maintenance service; a cash withdrawal is a transaction service. Both depend on the current account, channel and service conditions, so a learner must not assume an old fee, limit or timing.", "IPPB — Postman/GDS Services", "https://ippbonline.bank.in/web/ippb/services1", checked, true, 15),
		newNote("note-p1-products-16-business-services", currentSource, "current_detail", "Business Services: contractual and communication services for business users", "The current India Post Business Services page lists BNPL, Direct Marketing, Direct Post, Franking Solution, Media Post, e-Post, e-Payment and international money transfer. Each needs its own detailed source page before a learner uses it for a live customer decision.\n\nBNPL is the currently visible detailed example. It is a Speed Post bulk-customer credit arrangement, not a walk-in retail payment option. The page describes a calendar-month business threshold, prescribed application and agreement, approval, bank guarantee, annual-contract cycle, monthly billing and separate payment / discount / penalty conditions.\n\nExample: when a question says a bulk customer wants credit for eligible Speed Post business, think BNPL agreement flow—not ordinary counter booking. The displayed rupee threshold, penalty and discount conditions are dated page facts and must be rechecked from the official Business Services page.", "India Post — Business Services", "https://www.indiapost.gov.in/business-services", checked, true, 16),
		newNote("note-p1-products-17-mis", currentSource, "current_detail", "Monthly Income Scheme (MIS): a five-year deposit with monthly interest", "The current MIS panel describes a five-year account that pays the displayed interest monthly. On the page reviewed for this chapter, the rate shown was 7.4% per annum; the account opens in multiples of ₹1,000, with a stated ₹9 lakh single-account and ₹15 lakh joint-account ceiling.\n\nEligibility is broader than only senior citizens: it covers resident citizens, single adults, a joint account of up to three adults, a guardian for a minor or authorised account holder, and a minor aged ten or above. A minor account must be converted to an adult account at 18 with a fresh AOF/KYC submission. The panel also describes one opening deposit, POSA auto-credit or ECS for monthly interest, no extension, and closure at five years.\n\nThe current premature-closure sequence is important: closure is not allowed before one year; the panel shows a 2% deduction when closed on or before three years and 1% after three years. These are dated current details. The official National Savings (MIS) Account Rules 2019 and named 2023 amendments remain the governing document links.", "India Post — Post Office Monthly Income Scheme Account detail panel", "https://www.indiapost.gov.in/banking-services/savings", checked, true, 17),
		newNote("note-p1-products-18-scss", currentSource, "current_detail", "Senior Citizens Savings Scheme (SCSS): retirement-linked saving with its own age routes", "SCSS is a separately designed senior-citizen scheme. On the official panel reviewed for this chapter, it showed 8.2% per annum interest, one deposit in ₹1,000 multiples and a ₹30 lakh individual ceiling. Interest is described as payable quarterly, with POSA auto-credit or ECS facility under the current conditions.\n\nThe age test has multiple routes. A resident citizen may open at 60 or above. An eligible person aged 55 to below 60 who has retired can open within three months of receiving retirement benefits, with the stated retirement and disbursal documents. Eligible retired Defence Services personnel may open from age 50, subject to the current conditions. A spouse of a government employee who died in harness is also a separately stated route.\n\nExample: do not reduce SCSS to “60-plus only.” A question about an early-retirement or Defence-services applicant requires the relevant documented eligibility route. Deposit limits, TDS, premature closure, extension and closure must be rechecked against the current SCSS page and its linked Rules 2019 / 2023 amendments.", "India Post — Senior Citizens Savings Scheme Account detail panel", "https://www.indiapost.gov.in/banking-services/savings", checked, true, 18),
		newNote("note-p1-products-19-ppf", currentSource, "current_detail", "Public Provident Fund (PPF): long-term individual saving with loan and withdrawal stages", "PPF is a long-term individual scheme with a separate life-cycle. On the current official panel reviewed for this chapter, it showed 7.1% per annum, a ₹500 minimum and a ₹1.50 lakh financial-year maximum. Deposits may be made in eligible instalments, subject to the current total ceiling.\n\nEligibility is for resident citizens. One guardian account may be opened for each minor or specified disabled person, but a joint account is not allowed. The panel explains the next stages separately: interest crediting, a limited loan route after the stated first-year / before-five-year window, withdrawal after the stated five-year window, 15-year closure, continuation / extension choices, premature closure and death-account-holder handling.\n\nExample: PPF is not a five-year deposit. A learner should connect it to a 15-year maturity framework, then identify whether the question is about deposits, loan, withdrawal, extension or closure. Exact interest and loan conditions must be rechecked against the current PPF panel and linked Scheme 2019 documents.", "India Post — Public Provident Fund Account detail panel", "https://www.indiapost.gov.in/banking-services/savings", checked, true, 19),
	}
}

func practiceQuestions() []Question {
	return []Question{
		{"practice-p1-organisation-1", "p1-organisation", "practice", "Which office class is described in the cited Guide as providing main postal work in a restricted manner?", "E.D. Branch Post Office.", "Clause 2 lists Head Post Offices, Sub-Post Offices and E.D. Branch Post Offices; it describes Branch Post Office work as restricted.", "Post Office Guide Part I, Clause 2", "generated_from_source"},
		{"practice-p1-business-hours-1", "p1-business-hours", "practice", "According to the cited Business Hours rule, where are public business hours and mail timings made known?", "They are conspicuously notified at the concerned Post Office or RMS Office.", "Clause 5 focuses on local notification and local scheduling; it does not set a universal current timetable.", "Post Office Guide Part I, Clause 5", "generated_from_source"},
		{"practice-p1-postage-stamps-1", "p1-postage-stamps", "practice", "Under the cited postage-stationery clause, how can a difference be made good when required postage exceeds the embossed value on postal stationery?", "By affixing additional postage stamps of the requisite value.", "This is the specific historical-source concept in Clause 10; it is not a current rate statement.", "Post Office Guide Part I, Clause 10", "generated_from_source"},
		{"practice-p1-posting-rules-1", "p1-posting-rules", "practice", "Where should a postage stamp be affixed under the cited Clause 23 rule?", "Completely adherent to the article, at the right-hand top corner of the address side.", "Clause 23 also says it must not be affixed to contents or a separate attached label.", "Post Office Guide Part I, Clause 23", "generated_from_source"},
		{"practice-p1-address-1", "p1-address", "practice", "What is the central address-quality principle stated in the cited Clause 26?", "The address should be complete and definite enough for easy transmission and delivery without elaborate enquiry.", "The clause links incomplete or incorrect addresses with delay and delivery mistakes.", "Post Office Guide Part I, Clause 26", "generated_from_source"},
		{"practice-p1-letterbox-1", "p1-letterbox-peon", "practice", "What must a Letter Box Attendant do when observing damage or a defect in a letter box under the cited Rule 116?", "Bring it to the postmaster's notice.", "Rule 116 couples punctual clearance with reporting observed damage or defect.", "Postal Manual Volume VI Part III, Rule 116", "generated_from_source"},
		{"practice-p1-prohibited-1", "p1-prohibited-articles", "practice", "How does the cited prohibition clause treat a sharp instrument that is not properly protected?", "It is a prohibited article for inland transmission under the cited clause.", "This is a historical source-based exam concept; live acceptance requires current rules.", "Post Office Guide Part I, Clause 209", "generated_from_source"},
		{"practice-p1-definitions-1", "p1-definitions", "practice", "Which office is described as the main office of account for its group of sub and branch offices?", "Head Office.", "The Manual V definition distinguishes the Head Office through its group and accounts role.", "Postal Manual Volume V, Rule 5", "generated_from_source"},
		{"practice-p1-products-1", "p1-products-services", "practice", "On the current India Post source map reviewed for this reader, under which category does e-Post appear?", "Business Services.", "The current Business Services page lists e-Post. Current availability and conditions must still be checked on that page.", "India Post Business Services page, reviewed 23 August 2026", "generated_from_current_source"},
		{"practice-p1-arithmetic-1", "p1-basic-arithmetic", "practice", "Which foundation pair does the Academy revision ladder place before percentage and average?", "BODMAS and Unitary Method.", "This is a syllabus-aligned practice-planning cue, not a PYQ.", "Controlled syllabus, Paper I Part B", "generated_from_syllabus"},
		{"practice-p2-delivery-1", "p2-delivery-mails", "practice", "What must happen before a registered article is delivered under the cited Clause 36?", "The addressee or an agent authorised in writing must sign the prescribed receipt.", "The cited source makes the receipt process part of delivery for a registered article.", "Post Office Guide Part I, Clause 36", "generated_from_source"},
		{"practice-p2-head-postman-1", "p2-head-postman", "practice", "Before proceeding on a beat, what does cited Rule 89 require a postman to record in the Postman's Book?", "Particulars of entrusted e-money orders and other articles for payment or delivery.", "Rule 89 identifies Form Ms. 27 as the Postman's Book in the cited source.", "Postal Manual Volume VI Part III, Rule 89", "generated_from_source"},
		{"practice-p2-rms-1", "p2-rms-mail-guard", "practice", "What date should a set's date stamps and seals show under the cited Manual VII rule?", "The day on which the working hours of the set begin.", "The answer follows Manual VII Chapter I, Rule 6.", "Postal Manual Volume VII, Chapter I, Rule 6", "generated_from_source"},
	}
}

func studyMaterials() []StudyMaterial {
	return []StudyMaterial{
		{
			ID: "material-p1-organisation-v1", TopicID: "p1-organisation",
			OfficialExtract: `ORGANISATION

1. Control – The Postal Department is under the administrative control of the Director General of Posts, New Delhi. The DG also functions as the Chairman of the Postal Board and Secretary of the Deptt. of Posts. For purposes of administration, the entire country has been divided into sixteen Postal Circles under a Postmaster General.

In each Circle there are a number of Postal Divisions under the charge of Senior Superintendents or Superintendents of Post Offices who directly control the working of all the Post Offices under their jurisdiction. The R.M.S. (Railway Mail Service) Offices and Sections are similarly controlled by the Senior Superintendents or Superintendents RMS in each Circle.

2. Types of Offices – Post Offices are divided into three classes:
(a) Head Post Offices.
(b) Sub-Post Offices including E.D. Sub-Offices, and
(c) E.D. Branch Post Offices.

The first two classes of offices normally transact all types of postal business. Facilities are generally provided at Branch Post Offices for the main items of postal work like delivery and dispatch of mails, booking of registered articles and parcels, accepting SB deposits and effecting SB withdrawals, and issue and payment of money orders, though in a restricted manner.

So far as the public is concerned, there is generally no difference in the character of the service rendered by Sub-Post Offices and Head Post Offices except in regard to a few P.O. Savings Bank transactions. Certain Post Offices do not undertake all types of postal business; the restrictions imposed are found in the list of Post Offices published as Part III of this Guide.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, Clauses 1–2", ExtractPageReference: "Uploaded PDF pages 17–18; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "",
			ExplanationHinglish: "",
			LearningObjective:   "",
			KeyDefinitions:      "",
			ExampleText:         "",
			ExamFocus:           "",
			QuickRevision:       "",
			TeachingAidLabel:    "", TeachingAidText: "",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-business-hours-v1", TopicID: "p1-business-hours",
			OfficialExtract: `5. Normal week days. – (i) At every Post Office and RMS Office, the hours during which business is transacted with the public and the times at which mails are delivered and dispatched are conspicuously notified. The public business hours are fixed with regard to local convenience and the arrival and departure timings of the mails and all work at the Post Office counters is stopped precisely at the latest hours fixed.

(ii) Post Offices in charge of extra-departmental agents are kept open for a maximum period of five hours only.

(iii) Arrangements have been made in most stationery RMS offices for the booking of registered articles of letter mail, RD articles and the sale of postage stamps and stationery. The hours during which these services will be available are notified at each office.

(iv) Facilities are provided at all important offices for the posting of correspondence and for the booking of registered letters for a limited period beyond the normal scheduled hours on payment of a late fee.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, Clause 5", ExtractPageReference: "Uploaded PDF pages 19–20; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "The exam concept is not a fixed national timetable. Clause 5 says that public business hours and mail timings are notified at the concerned office, are fixed with local convenience and mail movement in mind, and that counter work stops at the notified latest hour. Read the clause as a rule about notification and local scheduling, not as proof of any current opening time or late-fee arrangement.",
			ExplanationHinglish: "Isme ek fixed all-India timing yaad nahi karni hai. Main point yeh hai ki public business hours aur mail delivery/dispatch timings concerned Post Office ya RMS Office mein notify hote hain. Timing local convenience aur mail arrival-departure se linked hoti hai. Counter ka kaam notified last time par stop hota hai. Aaj ka exact timing ya late fee iss historical Guide se nahi lena hai—current office notice ya official website se hi verify hoga.",
			LearningObjective:   "Explain why Clause 5 requires local notification of business and mail timings, and distinguish this historical rule from a current office-hours notice.",
			KeyDefinitions:      "Public business hours: hours during which business is transacted with the public, as notified at the office.\nLatest hour fixed: the notified point at which counter work stops.\nRMS Office: a Railway Mail Service office named in the clause.",
			ExampleText:         "Practice distinction: a question asking where the relevant public hours and mail timings are made known should be answered from the clause’s rule of conspicuous notification at the concerned Post Office or RMS Office—not by guessing a universal time.",
			ExamFocus:           "Do not state any historic late-fee rate, specific service hours, or today’s business hours as current information. Clause 5 is used here only for the source-mapped examination concept.",
			QuickRevision:       "Clause 5: office/RMS timings are notified; local convenience plus mail movement matter; counter work stops at the notified latest hour; do not infer a current national timetable.",
			TeachingAidLabel:    "Decision cue — timing question", TeachingAidText: "Asked about current opening hours? Check the current office notice / India Post official source. Asked about the syllabus clause? Remember: notified locally at the concerned Post Office or RMS Office.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-definitions-v1", TopicID: "p1-definitions",
			OfficialExtract: `1. Postmaster-General. – The expression ‘Postmaster-General’ means a Principal Chief Postmaster-General, Chief Postmaster-General, Regional Postmaster General, or a Director of Postal Services and includes any other officer exercising the powers of the Principal Chief Postmaster-General, Chief Postmaster-General or Regional Postmaster-General.

2. Railway Mail Service. – The expression Railway Mail Service means the service responsible for the carriage of mails by rail, road, river and air and for the collection and distribution of mails received from Post Offices by Mail Offices and sections.

4. Superintendent. – Superintendent of Post Offices is the Chief Officer in charge of a Postal Division and Superintendent of RMS is the Officer holding a similar position of a RMS Division.

5. Head Office. – A Head Office is the main office of a group Post Offices consisting of itself and a number of small offices called sub and branch offices which have been placed under its Accounts jurisdiction. It is the main office of account for itself and for all the sub and branch offices within the group.

7. Sub-Office. – (1) A sub-office is Post Office subordinate to and in account with a Head Office and its monetary transaction are incorporated in the accounts of the latter office.

8. Branch Office. – (1) A Branch Office is a Post Office of lower status than a sub-office. It is in direct account with a Head or sub-office which is termed its accounts office and its monetary transactions are incorporated in the accounts of the latter office.`,
			ExtractSourceReference: "Postal Manual Volume V, Chapter I — Definitions, Rules 1, 2, 4, 5, 7 and 8", ExtractPageReference: "Uploaded PDF pages 6–9; user-provided copy, source origin confirmation pending",
			ExplanationEN:       "This lesson groups related definitions rather than treating them as isolated words. Rules 1 and 4 name levels of administrative responsibility. Rule 2 explains RMS as the mail-carriage and mail-distribution service. Rules 5, 7 and 8 distinguish a Head Office, Sub-Office and Branch Office through their stated account relationships. Use the exact rule text for exam recall, and do not turn these historical definitions into a claim about current organisational design without a current official source.",
			ExplanationHinglish: "Definitions ko sirf word-by-word yaad mat karo. Is set mein do ideas hain: pehla administration aur RMS role; doosra account relationship of HPO, SO aur BO. HPO group ka main accounts office hota hai. SO Head Office ke under aur account mein hota hai. BO, SO se lower status ka hota hai aur Head/SO accounts office se direct account mein hota hai. Exam mein HPO–SO–BO ki accounting relationship ko mix nahi karna.",
			LearningObjective:   "Recall the manual’s definitions for Postmaster-General, RMS, Superintendent, Head Office, Sub-Office and Branch Office, while separating administrative responsibility from accounts relationship.",
			KeyDefinitions:      "RMS: carriage of mails by rail, road, river and air, plus collection and distribution through Mail Offices and sections.\nHead Office: main office of the stated group and main office of account.\nSub-Office: subordinate to and in account with a Head Office.\nBranch Office: lower status than a Sub-Office and in direct account with its stated accounts office.",
			ExampleText:         "Practice distinction: if a question asks which office is described as the main office of account for a group, identify Head Office. If it asks which is subordinate to and in account with a Head Office, identify Sub-Office.",
			ExamFocus:           "This manual copy is stored as source-declared, not independently source-verified. Use the record for syllabus study with its visible status; do not cite it as a current service or organisational policy.",
			QuickRevision:       "Manual V: RMS = carriage plus collection/distribution. HPO = main office of account. SO = subordinate to and in account with HPO. BO = lower than SO, direct account with its accounts office.",
			TeachingAidLabel:    "Account relationship map", TeachingAidText: "Exam cue: Head Office → Sub-Office → Branch Office. Read the rule wording carefully: the relevant distinction here is the accounts relationship, not an assumption about every service currently available.",
			VerificationStatus: "source_declared", ContentVersion: 1,
		},
		{
			ID: "material-p2-head-postman-v1", TopicID: "p2-head-postman",
			OfficialExtract: `86. Head Postmen. – (1) In the larger offices, there are usually one or more postmen designated head postmen who are entrusted with the duty of conveying money to and from the treasury, sub-treasury or Bank or town S.Os. Head postmen may also be required to take out for delivery articles that have been returned by other postmen as unclaimed or refused and to take up the work of any postman who may be temporarily absent.

(2) For the sake of greater security, a head postman may be ordered by the postmaster to accompany a postman to whom several insured articles or e-money orders of considerable aggregate value have been made over for delivery or payment.

(3) Head postmen may be employed to make enquiries into minor complaints, verify payment of e-money orders and test the work of postmen and letter-box attendants when they can be spared for such a purpose.

89. Postman's book. – (1) Every postman must keep a book in Form Ms. 27, in which, before proceeding on his beat, he should enter particulars of the e-money orders and other articles entrusted to him for payment or delivery.`,
			ExtractSourceReference: "Postal Manual Volume VI Part III, Rules 86 and 89", ExtractPageReference: "Uploaded PDF pages 51–52; user-provided copy with third-party distribution headers, source-origin confirmation pending",
			ExplanationEN:       "Rule 86 gives the Head Postman an operational support and control role in larger offices: specified money conveyance, helping with returned or unattended work, additional security accompaniment when ordered, limited enquiries, verification of e-money-order payment, and work testing. Rule 89 adds a documentation habit: the Postman’s Book records entrusted articles and e-money orders before the beat starts. Learn each responsibility from the rule; do not infer an unmentioned authority or current workflow from it.",
			ExplanationHinglish: "Head Postman ko sirf senior delivery staff samajhkar answer mat dena. Rule 86 mein specific kaam diye hain—certain money conveyance, unclaimed/refused returned articles ka delivery support, absent postman ka work, order par security accompaniment, minor complaint enquiry, e-MO payment verification aur work testing. Rule 89 ka key point: beat start hone se pehle entrusted articles aur e-MO details Postman’s Book mein enter hoti hain. Rule mein jo nahi likha, woh assume nahi karna.",
			LearningObjective:   "List the cited Rule 86 Head Postman functions and explain the pre-beat recording purpose of the cited Rule 89 Postman’s Book text.",
			KeyDefinitions:      "Head Postman: the designated postman described in Rule 86 for the listed duties in larger offices.\nPostman’s Book: Form Ms. 27, in which Rule 89 requires particulars of entrusted e-money orders and other articles before the beat.\nBeat: the delivery round referenced by Rule 89.",
			ExampleText:         "Practice distinction: a question asks what must be done before proceeding on the beat under the cited Rule 89. The answer is to enter the particulars of entrusted e-money orders and other articles in the Postman’s Book—not to guess a new digital process.",
			ExamFocus:           "The uploaded Manual VI copy carries third-party distribution headers and is marked source-declared. No figure, rate, current authority, or modern process should be inferred from it without an independently verified current Department of Posts source.",
			QuickRevision:       "Rule 86: Head Postman support, security, enquiry, verification, testing. Rule 89: before the beat, record entrusted e-MOs and articles in Form Ms. 27.",
			TeachingAidLabel:    "Beat-start checklist", TeachingAidText: "Before beat: Postman’s Book → record entrusted e-MOs / articles. Operational support: Head Postman duties only as listed in Rule 86.",
			VerificationStatus: "source_declared", ContentVersion: 1,
		},
		{
			ID: "material-p1-postage-stamps-v1", TopicID: "p1-postage-stamps",
			OfficialExtract: `9. Desirability of prepayment of postage – It is the endeavour of the Post Office to forward by the earliest possible mail and effect delivery as expeditiously as possible of all fully prepaid postal articles. Unpaid articles or articles on which the postage is not fully prepaid are not afforded any greater security in transmission over other unregistered mail. On the other hand, such articles are liable to detention for the purpose of taxing the postage due on them.

10. Postage Stamps and Stationery. – (i) Payment of postage is normally to be effected by means of postage stamps issued by the Indian Post Office under the authority of the Govt. of India. The Post Office issues, also, certain items of stationery like envelopes, inland letter cards, postcards with the value of the requisite stamps embossed on them. If the postage required on such embossed postal stationery is more than the value of the stamp printed on the article, the difference can be made good by affixing additional postage stamps of the requisite value.

(iii) Postage charges can, also, be paid by means of a proper impression or impressions of a franking machine or in certain cases in cash as indicated in Clauses 11 and 12 respectively.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, Clauses 9–10", ExtractPageReference: "Uploaded PDF pages 21–22; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "The syllabus point tests the source’s concepts of prepayment and permitted payment media, not any historic amount. Clause 9 contrasts a fully prepaid article with an unpaid or insufficiently prepaid one. Clause 10 describes ordinary stamps, embossed postal stationery, additional stamps for a difference, franking impressions, and limited cash cases. Treat every present-day rate, fee, eligibility condition, and product availability as a separate current-source question.",
			ExplanationHinglish: "Yahan exam point amount ya rate nahi hai. Pehle samjho: fully prepaid article ka meaning required postage pehle se complete hona. Embossed stationery par stamp value printed hoti hai; agar required postage usse zyada ho, source ke example mein difference additional stamps se make good kiya jata hai. Franking machine bhi source mein payment medium ke roop mein named hai. Lekin aaj ka rate, current stationery, ya cash facility iss old Guide se confirm nahi hoti.",
			LearningObjective:   "Distinguish prepayment, embossed postal stationery, additional postage stamps, and franking as concepts named in Clauses 9–10 without treating historical conditions as current public-service advice.",
			KeyDefinitions:      "Fully prepaid postal article: the term used in Clause 9.\nEmbossed postal stationery: stationery with the value of requisite stamps embossed on it, as described in Clause 10.\nFranking machine: named in Clause 10 as a payment medium through a proper impression.",
			ExampleText:         "Practice distinction: if the question asks how the source says a difference on embossed postal stationery can be made good, answer: by affixing additional postage stamps of the requisite value. Do not insert a current rate.",
			ExamFocus:           "Never answer a current postage-rate or service-condition query with this extract. Direct users to the latest official India Post / Government source for current rates, eligibility, availability, or procedures.",
			QuickRevision:       "Clause 9: prepayment concept. Clause 10: stamps, embossed stationery, additional stamps for difference, franking; no current-rate inference.",
			TeachingAidLabel:    "Payment-method distinction", TeachingAidText: "Syllabus recall: normal stamps | embossed stationery + additional stamps if required | franking impression | limited cash cases in cited clauses. Current details require a current official source.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-posting-rules-v1", TopicID: "p1-posting-rules",
			OfficialExtract: `18. Letter Boxes – Letters, postcards, inland letter cards & packets may be posted in the letter-boxes in the post offices / mail offices, installed in public places, in mobile post offices and steamers provided the postage due and late-fee prescribed for the purposes are fully prepaid. Machine franked articles should not be posted in these letter boxes.

19. Posting in Special Letter Boxes – Letter Boxes marked ‘For letters only’ should be used for the posting only of letters and postcards. Similarly, the special letter boxes provided in the cities for posting of Air Mail Articles QMS articles be used only for posting such classes of articles. Other articles if posted in such special letter-boxes, are liable to detention.

21. Articles requiring special treatment. – Letters or other articles intended to be registered or insured, articles intended to be sent as “value-payable”, or with regard to which “certificates of posting” are required, must be presented at the post office at least half an hour before the time fixed for the closing of any particular mail, if it is intended that they should be forwarded by that mail.

22. Desirability of posting early – If articles are posted just at the time the mails are due to be dispatched there is heavy congestion in Post Offices and R.M.S. Offices and there is likelihood of detention and delay. The public are, therefore, advised to post their mails as and when they are ready without waiting for the last clearance of mails.

23. Manner of affixing postage stamps – Stamps affixed to a letter or packet must be completely adherent to the article itself and not to any part of its contents or any separate label or other device tied or attached to the article. The stamps should be affixed to the right hand top corner of the address side.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, selected Clauses 18–23 within the mapped Clauses 15–25", ExtractPageReference: "Uploaded PDF pages 25 onwards; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "This source set separates four exam ideas: use the right posting channel, obey a special letter-box label, present special-treatment articles early enough, and keep a stamp properly fixed on the address side. The early-posting rule explains risk of delay; it does not establish today’s cut-off time or present service conditions.",
			ExplanationHinglish: "Is chapter mein four cues yaad rakho: correct letter box, special box ka correct use, special-treatment article ko jaldi present karna, aur stamp ko article ke address side par properly affix karna. ‘Posting early’ ka reason congestion aur delay avoid karna hai. Aaj ka actual cut-off time current office notice se hi check hoga.",
			LearningObjective:   "Apply the cited posting-channel, early-presentation, and stamp-affixing rules to a syllabus question without inventing current cut-off or fee conditions.",
			KeyDefinitions:      "Special letter box: a box marked for a limited class such as letters only.\nSpecial-treatment article: the cited registered, insured, value-payable, or certificate-of-posting category.\nAddress side: the side on which Clause 23 directs stamp placement.",
			ExampleText:         "Practice distinction: the cited rule for a stamp is not merely ‘attach it somewhere’; it must be completely adherent to the article and on the right-hand top corner of the address side.",
			ExamFocus:           "Current late-fee, current air-mail/QMS arrangements, registration requirements, and mail-closing times are not asserted by this historic extract.",
			QuickRevision:       "Correct box → special box only for its marked class → special articles early → post early → stamp adherent at top-right address side.",
			TeachingAidLabel:    "Posting decision flow", TeachingAidText: "Article type → correct posting channel → special treatment if required → present early → affix stamp correctly. Check current operating details from current official sources.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-address-v1", TopicID: "p1-address",
			OfficialExtract: `26. Particulars to be furnished – (1) The prompt delivery of a postal article is greatly facilitated if it is addressed in the correct manner. Delay to correspondence and mistakes in delivery often result from an incorrect or incomplete postal address. The address should, therefore, be complete and definite enough to ensure the easy transmission of the article and its delivery at destination to the addressee without any elaborate enquiry.

The Post town should be noted in block letter and according to the approved spelling in the List of Post Offices. It should, also be underlined. The PIN Code of the post town should be noted below.

It is particularly important to note the District in cases where there is more than one Post town bearing the same name and if PIN is not noted. If the name of the district is the same as that of the Post town, the name of the State should be noted. Indications of route like ‘via’ should not be given.

It is desirable to note the sender’s address preferably in the lower left-hand corner on the address side or failing that on the reverse of the article.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, Clause 26", ExtractPageReference: "Uploaded PDF page 47 onwards; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "The core exam principle is completeness and certainty of address. The clause links correct addressing with prompt delivery and links incomplete addressing with delay or mistakes. The cited source then emphasises post town, PIN Code, district where names could clash, and a clear sender address. Do not add a made-up mandatory format beyond the cited source.",
			ExplanationHinglish: "Address question mein main answer ‘complete and definite address’ hai. Source ke hisaab se incomplete address se delay ya wrong delivery ho sakta hai. Post town aur PIN Code important hai; same-name town ka confusion ho to district/state cue helpful hai. Sender address ko bhi clearly note karna chahiye. Jo exact current form ya digital addressing rule ho, woh current source se verify hoga.",
			LearningObjective:   "Identify the elements that make an address complete and definite under Clause 26, and explain why address completeness supports delivery.",
			KeyDefinitions:      "Post town: the destination post town referenced in the clause.\nPIN Code: noted below the post town in the cited source.\nSender’s address: preferably lower-left on the address side or otherwise reverse, as stated in the clause.",
			ExampleText:         "Practice distinction: where two towns can share a name and PIN is absent, the clause highlights the District; if district and post town are the same, note the State.",
			ExamFocus:           "The reader teaches the historical syllabus clause; it does not replace present India Post addressing guidance for an actual mailing task.",
			QuickRevision:       "Complete + definite address → post town + PIN → district/state where needed → sender address clear → no route ‘via’ indication in cited clause.",
			TeachingAidLabel:    "Address completeness checklist", TeachingAidText: "Addressee → locality/house details → post town + PIN → district/state when needed → sender address. Use current guidance for live dispatches.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-boxes-bags-v1", TopicID: "p1-boxes-bags",
			OfficialExtract: `55. Post Boxes. – Post Boxes are available on rent at certain Post offices as may be determined in this behalf by the Head of Circle. Only fully prepaid unregistered articles of the letter mail bearing the Post Box No. are delivered through post box.

Registered, insured, V.P. articles as also money orders addressed payable to the particular person or firm in whose name the post box stands registered will be delivered/paid through the postman, so long the person/firm rents the Post Box.

56. Post Bags. – (1) The system of delivery of Postal articles in a bag, which along with a lock and duplicate key is to be supplied by the renter, is available at all delivery post offices, whether post box system is available there or not.

(2) The foregoing provisions relating to the renting of post boxes apply mutatis mutandis to the renting of post bags, except that locked post bags with the postal articles placed inside are handed over to the renter or messenger over the counter on production of the delivery ticket during prescribed window-delivery hours.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, Clauses 55–56", ExtractPageReference: "Uploaded PDF pages 57 and 62; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "The important distinction is the delivery arrangement. A post box receives the eligible letter-mail articles addressed with its Post Box number. A post bag is a locked bag delivery arrangement and the cited clause links it to a delivery ticket and prescribed window hours. The source itself separates articles delivered through the postman from the basic post-box route.",
			ExplanationHinglish: "Post Box aur Post Bag ko mix mat karo. Post Box ek designated box delivery arrangement hai; Post Bag locked bag arrangement hai. Source mein eligible post-box letter mail aur postman se delivered registered/insured/V.P. type articles alag dikhaye gaye hain. Post Bag ke liye delivery ticket aur window delivery cue yaad rakho.",
			LearningObjective:   "Distinguish the basic post-box and post-bag delivery arrangements stated in Clauses 55–56.",
			KeyDefinitions:      "Post Box: a rented box delivery facility under Clause 55.\nPost Bag: locked-bag delivery arrangement under Clause 56.\nDelivery ticket: the cited token required for stated bag handover.",
			ExampleText:         "Practice distinction: a question asks which arrangement uses a locked bag supplied by the renter. The cited answer is Post Bag.",
			ExamFocus:           "Do not infer any current rent, deposit, application procedure, or present availability from this historical extract.",
			QuickRevision:       "Post Box = eligible addressed letter mail. Post Bag = locked bag + delivery ticket. Current conditions require current India Post source.",
			TeachingAidLabel:    "Post Box vs Post Bag", TeachingAidText: "Post Box → box delivery. Post Bag → locked bag delivery. Check live availability and terms only from current official records.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-official-articles-v1", TopicID: "p1-official-articles",
			OfficialExtract: `198. Conditions. – The rates of postage and conditions of transmission by post prescribed for the different classes of non-official postal articles and the rules under which such articles may be registered, insured, or sent value-payable are applicable also to official postal articles of the same classes.

Official postal articles, whether the postage is prepaid or not, must bear the superscription “On India Government service” when posted by Government Officials authorized to use service postage stamps or “On Service” when posted by all others authorized to use service postage stamps. This superscription must be supported by the signature and official designation in the lower left-hand corner of the article of the officer who sends the article, or of the responsible officer assigned dispatch duty.

Service stamps affixed to, impressed or embossed on, or impressions of stamping machine taken on an article which does not bear the prescribed superscription supported by the signature and official designation of the sender will not be recognized by the post office in payment of postage.`,
			ExtractSourceReference: "Post Office Guide Part I, Section III — Official Postal Articles, Clause 198", ExtractPageReference: "Uploaded PDF page 167 onwards; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "The examined idea is not that every government-related letter automatically becomes official postal mail. Clause 198 ties official treatment to the cited superscription, supporting signature, and official designation. It also says ordinary class conditions generally still apply. Learn the stated marking and support requirement; do not convert it into current dispatch advice.",
			ExplanationHinglish: "Official postal article ka simple shortcut ‘Government ka letter’ nahi hai. Source mein required marking, signature aur official designation ka support diya gaya hai. ‘On India Government service’ aur ‘On Service’ wording ko exact source rule ke context mein yaad rakho. Current office dispatch procedure alag official source se verify hoga.",
			LearningObjective:   "State the cited Clause 198 conditions distinguishing an official postal article from an unmarked ordinary article.",
			KeyDefinitions:      "Superscription: the cited required service marking.\nOfficial designation: supporting designation in the stated lower-left position.\nService stamp: the stamp type referenced in the clause.",
			ExampleText:         "Practice distinction: an article with service-stamp treatment but without the cited superscription, signature and designation does not meet the Clause 198 condition described in the extract.",
			ExamFocus:           "No current service-stamp authorization, office-dispatch instruction, or rate is asserted from this historical Guide extract.",
			QuickRevision:       "Official article cue: prescribed service wording + signature + official designation. Ordinary class conditions still generally apply.",
			TeachingAidLabel:    "Official-article marking cue", TeachingAidText: "Source recall only: service wording → supporting signature → official designation. Verify any live office procedure from a current Department instruction.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-prohibited-articles-v1", TopicID: "p1-prohibited-articles",
			OfficialExtract: `209. General Prohibitions. – The transmission by the Inland post of the undermentioned articles is prohibited: anything sent in contravention of any enactment in force; indecent or obscene material; articles bearing indecent, obscene, seditious, scurrilous, threatening or grossly offensive words, marks or design; explosive, inflammable, dangerous, filthy, noxious or deleterious substance; any sharp instrument not properly protected; and any living creature or other thing likely to injure a postal article in transmission, an officer, or the Post Office.

The clause also names lottery-related material calculated to induce participation as prohibited.`,
			ExtractSourceReference: "Post Office Guide Part I, Section IV — Prohibited Postal Articles, Clause 209", ExtractPageReference: "Uploaded PDF page 169 onwards; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "For this syllabus topic, group the clause into legal contravention, objectionable content, hazardous material, unsafe sharp items, injury risk, and prohibited lottery material. Do not treat this short teaching grouping as a complete current mailing-dangerous-goods list.",
			ExplanationHinglish: "Yaad karne ka easy way: illegal, obscene/offensive, dangerous, sharp without protection, injury-risk item, aur lottery inducement. Lekin actual parcel acceptability ka live decision is old Guide se nahi—current India Post rules aur office confirmation se hoga.",
			LearningObjective:   "Recognise the prohibition categories listed in cited Clause 209 while keeping current dangerous-goods decisions outside this historical extract.",
			KeyDefinitions:      "Prohibited article: article whose inland transmission is prohibited under the cited clause.\nSharp instrument: permitted only where the cited safety condition is met.\nHazardous substance: the cited explosive, inflammable, dangerous, filthy, noxious or deleterious category.",
			ExampleText:         "Practice distinction: a sharp instrument without proper protection falls within the Clause 209 prohibition described in the extract.",
			ExamFocus:           "This is a historical study extract, not a complete modern dangerous-goods or legal-compliance checklist.",
			QuickRevision:       "Clause 209 categories: illegal | objectionable | hazardous | unsafe sharp | injury-risk | lottery inducement.",
			TeachingAidLabel:    "Prohibition category map", TeachingAidText: "Exam grouping only: legal, content, hazard, safety, living/injury risk, lottery. Live acceptance: verify current rules.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p2-delivery-mails-v1", TopicID: "p2-delivery-mails",
			OfficialExtract: `35. Definition. – The delivery of a postal article at the house or office of the addressee or to addressee or his servant or agent or other person considered to be authorized to receive the article according to the usual manner of delivering postal articles to the addressee is deemed to be delivered to the addressee under the Post Office Act.

36. Delivery of registered articles – No registered articles of any kind will be delivered to the addressee unless and until he or his agent authorized in writing has signed a receipt for it, in the prescribed form which will be presented to him for signature by the postman who delivers the registered article.

37. Refusal of registered articles presented for delivery – If the addressee, while refusing to take delivery on presentation of the registered article to him, makes an application in writing to the post office of delivery for the detention of the article or if the addressee is not found at the address given on the article, the article shall be detained in the post office for a period not exceeding seven days from the relevant presentation or delivery attempt. If the addressee fails to take delivery within that period, the article will be returned to the office of posting for delivery to the sender.

47. Payment of Money Orders – The payment of a money order will ordinarily be made at the address of the payee on his signing the money order and acknowledgement and returning them to the postman.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — Delivery, selected Clauses 35–37 and 47", ExtractPageReference: "Uploaded PDF page 53 onwards; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "The chapter tests the source’s delivery chain: authorised receipt can amount to delivery, registered articles require the cited receipt process, a refused or unavailable registered article follows the cited detention/return path, and the money-order paragraph describes the source’s ordinary acknowledgement-based payment step. Do not use historic periods, amount thresholds, or procedures here as current service advice.",
			ExplanationHinglish: "Paper II mein delivery ka flow yaad rakho: authorised recipient ka concept, registered article ke liye prescribed receipt, refusal/not-found case mein detention aur then return path, aur money-order payment ke liye acknowledgement. Current e-MO, ID, amount, delivery period ya service workflow ke liye fresh official source check karna mandatory hai.",
			LearningObjective:   "Describe the cited registered-article receipt and refusal flow, and identify the acknowledgement step described for money-order payment.",
			KeyDefinitions:      "Authorised recipient: person treated as authorised under the cited delivery definition.\nRegistered article: requires the cited prescribed receipt before delivery.\nOffice of posting: defined in the source note as the delivery post office serving the sender’s address.",
			ExampleText:         "Practice distinction: a registered article is not treated in the cited clause as delivered merely because it arrived at an address; the required receipt step is part of the delivery rule.",
			ExamFocus:           "Historic detention periods, financial thresholds, fees, identity checks, and e-money-order procedures are not current service guidance.",
			QuickRevision:       "Delivery concept → registered receipt → refusal/not-found path → acknowledgement-based MO payment in cited rule.",
			TeachingAidLabel:    "Registered-delivery flow", TeachingAidText: "Present article → prescribed receipt → delivery. Refusal/not found → cited detention route → return path. Live service details require current official instructions.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p2-rms-mail-guard-v1", TopicID: "p2-rms-mail-guard",
			OfficialExtract: `Postal Manual Volume VII, Chapter I, Rule 6. Date on stamps and seals. – The date shown by the date stamps and seals of a set of section or mail office should be that of the day on which the working hours of the set begin.

Rule 11. Receipts to be taken in hand-to-hand exchanges. – Whenever registered and parcel articles have to be transferred loose, the specified receipt procedure applies. Where the number of articles is large, they should be enclosed in a registered or parcel bag; where the number is small and can be counted within the time available, they may be made over loose under receipt on the duplicate copy of the registered or parcel list.

The Manual’s listed RMS work papers include the Daily Report, Registered Abstract, Parcel Abstract, Sectional Mail List and Mail Abstract. The Daily Report is compiled by the Head Sorting Assistant, Mail Guard or Mail Agent from notes of irregularities taken during the working hours of the set and is written up during attendance hours.`,
			ExtractSourceReference: "Postal Manual Volume VII (India Code), Chapter I Rules 6 and 11; listed RMS work-paper text", ExtractPageReference: "Official India Code source, Postal Manual Volume VII, Ninth Edition; retrieved 23 August 2026",
			ExplanationEN:       "The Paper II RMS chapter is an operations-and-accountability topic. The cited rule connects stamps and seals to the working-day basis of the set; the exchange rule connects hand-to-hand transfer with receipt evidence; and the work-paper list connects field operations with recordkeeping. This is not a substitute for a current working order, local schedule, or safety instruction.",
			ExplanationHinglish: "RMS chapter ka main logic chain hai: working set → correct date stamp/seal → hand-to-hand exchange ka receipt proof → daily record/work papers. Mail Guard ya RMS role mein sirf mail carry nahi; accountability aur documentation bhi exam focus hai. Actual live working order, route ya local timetable ke liye current departmental instruction dekho.",
			LearningObjective:   "Explain the cited stamp-date, hand-to-hand receipt, Daily Report, and Mail Abstract concepts in the Manual VII RMS framework.",
			KeyDefinitions:      "Set: the working unit referred to by the cited date rule.\nHand-to-hand exchange: transfer process requiring the cited receipt evidence.\nMail Abstract: one of the named RMS work papers.\nDaily Report: record compiled from irregularity notes during the set’s working hours.",
			ExampleText:         "Practice distinction: when a small number of registered or parcel articles can be counted in available time, the cited rule permits loose transfer only under receipt on the duplicate relevant list.",
			ExamFocus:           "Do not infer a present local mail schedule, staffing pattern, operational system, or procedural update from this Ninth Edition manual extract.",
			QuickRevision:       "RMS cues: date = day set begins; exchange = receipt evidence; work papers = Daily Report + abstracts + mail list; reporting supports accountability.",
			TeachingAidLabel:    "RMS accountability chain", TeachingAidText: "Set begins → date stamp/seal → exchange receipt → work papers / Daily Report. For live workflow, consult current departmental instructions.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-products-services-v1", TopicID: "p1-products-services",
			OfficialExtract: `Current first-party India Post pages reviewed on 23 August 2026 identify the following syllabus-level service groups.

Mail Products: domestic mail services include Letter, Letter Card, Post Card, Book Post, Literature for Blind, Periodical Post, Registered Newspaper, India Post Parcel (Retail), India Post Parcel Last Mile and Gyan Post.

Banking Services: the India Post offering page lists Saving Schemes, ECS, IPPB, Net Banking, Mutual Funds, Door step Service, Handbooks and Senior Citizen Welfare Fund.

Insurance Services: the India Post PLI page identifies Postal Life Insurance (PLI), Rural Postal Life Insurance (RPLI), PMSBY, PMJJBY and APY as offerings/navigation categories. Its PLI page describes PLI as a Department of Posts insurance offering.

Business Services: the India Post Business Services page lists BNPL, Direct Marketing, Direct Post, Franking Solution, Media Post, e-Post, e-Payment and international money transfer.`,
			ExtractSourceReference: "India Post current first-party pages: /mailproducts, /banking-services/netbanking, /insurance-services/pli, /business-services", ExtractPageReference: "Source pages reviewed 23 August 2026; each page reported last reviewed 12 August 2026",
			ExplanationEN:       "",
			ExplanationHinglish: "",
			LearningObjective:   "",
			KeyDefinitions:      "",
			ExampleText:         "",
			ExamFocus:           "",
			QuickRevision:       "",
			TeachingAidLabel:    "", TeachingAidText: "",
			VerificationStatus: "current_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-letterbox-peon-v1", TopicID: "p1-letterbox-peon",
			OfficialExtract: `116. Duties of letter-box attendants. – Letter-box attendants are required to know the hours at which the letter-boxes in their beats are cleared and at which mails are despatched from, and delivered at, the post office. It is their duty punctually to clear the letter-boxes in their beats, and also to bring to the postmaster's notice any damage to, or defect in, any letter-box that may be observed by them.

117. Clearance of outside letter-boxes. – When a letter-box attendant is about to proceed on rounds, the postmaster or responsible Assistant should make over the keys of letter-boxes, changeable hour plates when provided, and a bag for articles found in the letter-boxes. After the last letter-box has been cleared, the attendant must return without delay to the post office where the keys, hour-plates and bag are received back.

118. Employment of letter-box attendants to carry mails. – Letter-box attendants employed in post offices that have town sub or branch offices attached may be employed, in addition to other duties, in conveying mails to and from those offices. Their services may also be utilised as packers.`,
			ExtractSourceReference: "Postal Manual Volume VI Part III, Rules 116–118", ExtractPageReference: "Uploaded PDF pages 60–61; user-provided copy with third-party distribution headers, source-origin confirmation pending",
			ExplanationEN:       "The chapter has three layers: know the beat’s clearance and mail timings, clear boxes punctually and report defects, then maintain the cited custody/return discipline for keys, hour plates and bag. Rule 118 adds that the attendant may have stated additional mail-conveyance or packing work. Do not add a local SOP or software procedure unless separately verified.",
			ExplanationHinglish: "Letter Box Attendant ka core flow: beat ke clearance timings jaano → box time par clear karo → damage/defect postmaster ko report karo → keys/hour plates/bag ki custody-return discipline follow karo. Attached town SO/BO ke mails carry karna ya packing Rule 118 mein additional duty ke form mein diya gaya hai. Local app ya live SOP ko source ke bina assume mat karo.",
			LearningObjective:   "State the cited Rules 116–118 duties for clearance knowledge, punctual collection, defect reporting, custody discipline and additional work.",
			KeyDefinitions:      "Beat: the attendant’s letter-box clearance area.\nChangeable hour plate: item cited in the outside-box clearance procedure.\nCustody discipline: return of cited keys, plates and bag after the last clearance.",
			ExampleText:         "Practice distinction: spotting damage to a letter box is not merely an observation; cited Rule 116 requires it to be brought to the postmaster’s notice.",
			ExamFocus:           "The uploaded Manual VI copy is source-declared. Do not treat its old wording, named software reference, or local procedure as independently verified current instruction.",
			QuickRevision:       "Know timings → clear punctually → report defect → return keys/plates/bag → additional mail/packing work only as cited.",
			TeachingAidLabel:    "Letter-box clearance sequence", TeachingAidText: "Before round: keys / hour plates / bag. During: clear punctually, notice defects. After last box: return without delay. Verify current operational tools separately.",
			VerificationStatus: "source_declared", ContentVersion: 1,
		},
		{
			ID: "material-p1-general-awareness-v1", TopicID: "p1-general-awareness",
			OfficialExtract:        `Paper I, Part B — General Awareness / Knowledge: Indian Geography; Civics; General knowledge; Indian culture and freedom struggle; Ethics and morale study.`,
			ExtractSourceReference: "Controlled transcription of user-provided MTS / Postman / Mail Guard syllabus, Paper I Part B", ExtractPageReference: "Syllabus page 13",
			ExplanationEN:       "This is a syllabus outline rather than a postal manual. Study it as five compact domains: India’s physical and political geography; constitutional and civic basics; general awareness; culture and freedom struggle; and ethical judgement. Each future practice item must be tagged Practice Question, not PYQ, unless a real previous-paper source is independently verified.",
			ExplanationHinglish: "General Awareness ko ek long random subject mat samjho. Is syllabus mein five buckets hain: Geography, Civics, General Knowledge, Culture/Freedom Struggle, aur Ethics/Morale. Daily revision mein ek bucket pick karo aur facts ko current affairs se separate rakho. Generated question ko kabhi PYQ nahi bolenge—sirf Practice Question.",
			LearningObjective:   "Organise Part B General Awareness preparation into the five named syllabus domains without claiming an unverified question source.",
			KeyDefinitions:      "Civics: civic and constitutional basics for the syllabus domain.\nEthics and morale study: judgement and values domain named by the syllabus.",
			ExampleText:         "Practice plan: revise one domain per session and write a one-line distinction—for example, physical geography versus civic institutions.",
			ExamFocus:           "The syllabus names the domains but does not provide a verified PYQ bank or current-affairs cutoff. Such material must retain its own source/date label.",
			QuickRevision:       "GA five: Geography | Civics | GK | Culture & freedom struggle | Ethics & morale.",
			TeachingAidLabel:    "Five-bucket revision wheel", TeachingAidText: "Rotate Geography → Civics → GK → Culture/Freedom Struggle → Ethics/Morale. Keep dated current affairs separately sourced.",
			VerificationStatus: "syllabus_source_declared", ContentVersion: 1,
		},
		{
			ID: "material-p1-basic-arithmetic-v1", TopicID: "p1-basic-arithmetic",
			OfficialExtract:        `Paper I, Part B — Basic Arithmetic: BODMAS; Percentage; Profit and loss; Simple interest; Average; Time and work; Time and distance; Unitary method.`,
			ExtractSourceReference: "Controlled transcription of user-provided MTS / Postman / Mail Guard syllabus, Paper I Part B", ExtractPageReference: "Syllabus page 13",
			ExplanationEN:       "This is a syllabus outline. Build arithmetic revision in a dependency order: BODMAS and unitary method first, then percentage and average, then profit/loss and simple interest, followed by time/work and time/distance. The Academy can publish labelled Practice Questions for these concepts, but it will not call them PYQs without evidence.",
			ExplanationHinglish: "Arithmetic ke liye sequence follow karo: BODMAS aur Unitary Method se base banao; phir Percentage aur Average; uske baad Profit/Loss aur Simple Interest; last mein Time/Work aur Time/Distance. Formula ya answer ko PYQ tabhi bolenge jab real previous-paper source verify ho—warna Practice Question.",
			LearningObjective:   "Use the stated Basic Arithmetic sequence to plan topic-wise practice without mislabelling generated questions as PYQs.",
			KeyDefinitions:      "BODMAS: order-of-operations topic named by the syllabus.\nUnitary method: one-unit reasoning topic named by the syllabus.\nSimple interest: named arithmetic topic; any formula exercise is labelled practice unless a PYQ source is verified.",
			ExampleText:         "Practice plan: before solving a percentage problem, identify the base quantity; before time/work, define the unit of work. This is a method cue, not a claimed PYQ.",
			ExamFocus:           "The current record preserves the exact syllabus topics. It does not assert a question distribution beyond the syllabus’s Part B allocation.",
			QuickRevision:       "Arithmetic sequence: BODMAS → Unitary → Percentage/Average → Profit/Loss/SI → Time/Work → Time/Distance.",
			TeachingAidLabel:    "Arithmetic dependency ladder", TeachingAidText: "Foundation: BODMAS + Unitary. Middle: Percentage + Average. Application: Profit/Loss, SI, Time/Work, Time/Distance.",
			VerificationStatus: "syllabus_source_declared", ContentVersion: 1,
		},
	}
}

func syllabusTopics() []Topic {
	const p1 = "mts-pm-mg-paper-i"
	const p2 = "mts-pm-mg-paper-ii"
	return []Topic{
		{"p1-organisation", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 1–4", "PDF pages 17 onwards", "Organisation of the Department and Type of Post Offices", "Organisation of the Department; Type of Post Offices", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 1},
		{"p1-business-hours", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 5–8", "PDF page 19 onwards", "Business Hours", "Business Hours", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 2},
		{"p1-postage-stamps", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 9–14", "PDF page 21 onwards", "Payment of Postage, Stamps and Stationery", "Payment of postage, stamps and stationery", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 3},
		{"p1-posting-rules", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 15–25", "PDF page 25 onwards", "Packing, Sealing, Posting and Affixing Postage Stamps", "General rules as to packing, sealing and posting; manner of affixing postage stamps", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 4},
		{"p1-address", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 26–31", "PDF page 47 onwards", "Methods of Address", "Methods of address", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 5},
		{"p1-boxes-bags", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 55–56", "PDF pages 57 and 62", "Post Boxes and Post Bags", "Post boxes and Post bags", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 6},
		{"p1-letterbox-peon", p1, "Part A — Basic Postal Knowledge", "postal-manual-vi-iii", "Postal Manual Volume VI Part III", "Rule 116 — Duties of Letter Box Attendant", "User-provided PDF source-declared extract", "Duties of Letter Box Peon", "Duties of Letter Box peon", "Part A: 23 questions from Post Office Guide Part I", "source_declared", 7},
		{"p1-official-articles", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section III, Clauses 198–208", "PDF page 167 onwards", "Official Postal Articles", "Official postal articles", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 8},
		{"p1-prohibited-articles", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section IV, Clauses 209–214", "PDF page 169 onwards", "Prohibited Postal Articles", "Prohibited postal articles", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 9},
		{"p1-products-services", p1, "Part A — Basic Postal Knowledge", "india-post-current-products", "India Post current products and services", "Current first-party India Post pages", "Reviewed 23 August 2026", "Products and Services", "Mails, Banking and Remittances, Insurance, Stamps and Business", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 10},
		{"p1-definitions", p1, "Part A — Basic Postal Knowledge", "postal-manual-v", "Postal Manual Volume V", "Chapter I, Rules 1–57", "PDF page 6 onwards", "Definitions", "Definitions", "Part A: 7 questions from Postal Manual Volume V", "source_mapped", 11},
		{"p1-general-awareness", p1, "Part B — General Awareness / Knowledge", "mts-pm-mg-syllabus", "Uploaded syllabus", "Paper I Part B", "Syllabus page 13", "General Awareness / Knowledge", "Indian Geography; Civics; General knowledge; Indian culture and freedom struggle; Ethics and morale study", "10 questions", "syllabus_only", 12},
		{"p1-basic-arithmetic", p1, "Part B — Basic Arithmetic", "mts-pm-mg-syllabus", "Uploaded syllabus", "Paper I Part B", "Syllabus page 13", "Basic Arithmetic", "BODMAS; Percentage; Profit and loss; Simple interest; Average; Time and work; Time and distance; Unitary method", "10 questions", "syllabus_only", 13},
		{"p2-delivery-mails", p2, "Post Office Guide Part I", "po-guide-part-i", "Post Office Guide Part I", "Section I, Delivery Clauses 35–50", "PDF page 53 onwards", "Delivery and Customer-Facing Postal Operations", "Delivery of mails; Refusal of article; Payment of e-Money Order; Redirection; Instructions regarding address change; Articles addressed to deceased person; Liability to detention of certain mails; Facilities provided by Postman in rural areas", "5 questions", "source_mapped", 1},
		{"p2-head-postman", p2, "Postal Manual Volume VI — Part III", "postal-manual-vi-iii", "Postal Manual Volume VI Part III", "Rules 86–120", "PDF pages 51–66", "Head Postman and Postman Operations", "Head Postman; Knowledge of Postal Business; Supply of forms to be carried out; Sale of stamps; Postman's Book; Address to be noted on Postal Articles; Damaged articles to be noticed; Receipts for articles issued for delivery; Book of receipts for intimations and notices delivery; Instruction for delivery; Realization of postage before delivery; Receipts of addresses for registered articles; Delivery to illiterate addressees and Pardanashin women; Delivery of insured articles addressed to minors; Payment of e-Money Orders; e-Money Orders addressed to minors; Payment of e-MO and delivery of registered letters to lunatics; Duties of Village Postman", "10 questions", "source_mapped", 2},
		{"p2-rms-mail-guard", p2, "Postal Manual Volume VII", "postal-manual-vii", "Postal Manual Volume VII", "Chapters 1–8; rule-level extraction pending", "Official India Code PDF", "RMS and Mail Guard Operations", "Stamps and Seals; Portfolio and its contents; Stationery; Preparation of daily report; Mail Abstract; Exchange of Mails; Cage TB; Disposal of Mails addressed to a section or a mail office; Closing of transit bags; Duties and responsibilities of Mail Guard/Agent; Final duties before quitting Van or office; ‘A’ order and ‘B’ order", "10 questions", "source_mapped", 3},
	}
}
