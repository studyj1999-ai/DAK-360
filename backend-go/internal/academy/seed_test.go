package academy

import (
	"strconv"
	"strings"
	"testing"
)

func TestSyllabusTopicsMapOnlyTheActiveMTSPostmanMailGuardPapers(t *testing.T) {
	topics := syllabusTopics()
	if len(topics) != 16 {
		t.Fatalf("expected 16 seeded syllabus topics, got %d", len(topics))
	}

	papers := map[string]bool{}
	hasDefinitions := false
	hasPostmanOperations := false
	for _, topic := range topics {
		papers[topic.PaperID] = true
		if topic.ID == "p1-definitions" && topic.SourceDocumentID == "postal-manual-v" {
			hasDefinitions = true
		}
		if topic.ID == "p2-head-postman" && topic.SourceDocumentID == "postal-manual-vi-iii" {
			hasPostmanOperations = true
		}
	}

	if !papers["mts-pm-mg-paper-i"] || !papers["mts-pm-mg-paper-ii"] {
		t.Fatal("expected both active Paper I and Paper II topic groups")
	}
	if !hasDefinitions || !hasPostmanOperations {
		t.Fatal("expected the manual-backed definitions and postman-operation topic mappings")
	}
}

func TestFirstStudyMaterialIsBoundedAndSourceTraceable(t *testing.T) {
	materials := studyMaterials()
	if len(materials) != len(syllabusTopics()) {
		t.Fatalf("expected one study material record for every syllabus topic, got %d materials for %d topics", len(materials), len(syllabusTopics()))
	}

	material := materials[0]
	if material.TopicID != "p1-organisation" || material.VerificationStatus != "historical_source_verified" {
		t.Fatal("expected the first material to be the historically source-verified organisation chapter")
	}
	if material.ExtractSourceReference == "" || material.ExtractPageReference == "" || material.OfficialExtract == "" {
		t.Fatal("expected source reference, page reference, and bounded official extract")
	}
	if !strings.HasPrefix(material.OfficialExtract, "POST OFFICE GUIDE PART I — ORGANISATION, TYPE OF POST OFFICES AND NIGHT POST OFFICES\n\n") || !strings.Contains(material.OfficialExtract, "SECTION I – GENERAL") || !strings.Contains(material.OfficialExtract, "ORGANISATION") || !strings.Contains(material.OfficialExtract, "--- OFFICIAL INDIA POST WEBSITE DATA ---") {
		t.Fatal("expected Organisation to begin with the PO Guide Part I text and retain approved official website data after it")
	}
	for _, requiredText := range []string{"16. West Bengal", "Head of the Army Postal Services", "2. Types of Offices", "Value-payable articles and money orders will not be booked", "3.Night Post Offices", "shift only from 10:00 to 17.00 hours"} {
		if !strings.Contains(material.OfficialExtract, requiredText) {
			t.Fatalf("expected complete Organisation Guide text to contain %q", requiredText)
		}
	}
	// Current policy: the Organisation chapter carries a curated teaching
	// layer beside its complete official text. Hinglish stays banned.
	if material.ExplanationHinglish != "" || material.ExplanationHI != "" {
		t.Fatal("expected the Organisation chapter to stay English-only")
	}
	for _, teachingField := range []string{material.LearningObjective, material.KeyDefinitions, material.ExampleText, material.ExamFocus, material.QuickRevision, material.TeachingAidText} {
		if teachingField == "" {
			t.Fatal("expected the Organisation chapter to carry its complete teaching layer")
		}
	}

	byTopic := map[string]StudyMaterial{}
	for _, item := range materials {
		byTopic[item.TopicID] = item
	}
	for _, topicID := range []string{"p1-organisation", "p1-business-hours", "p1-postage-stamps", "p1-posting-rules", "p1-address", "p1-boxes-bags", "p1-official-articles", "p1-prohibited-articles", "p1-products-services", "p1-definitions", "p1-general-awareness", "p1-basic-arithmetic", "p2-delivery-mails", "p2-head-postman", "p2-rms-mail-guard"} {
		if byTopic[topicID].OfficialExtract == "" {
			t.Errorf("expected a bounded official extract for %s", topicID)
		}
	}
	if byTopic["p1-definitions"].VerificationStatus != "source_declared" || byTopic["p2-head-postman"].VerificationStatus != "source_declared" {
		t.Fatal("expected user-provided manual extracts to retain source-declared status")
	}
	if byTopic["p1-letterbox-peon"].OfficialExtract == "" || byTopic["p1-letterbox-peon"].VerificationStatus != "historical_source_verified" {
		t.Fatal("expected the Letter Box Peon topic to use the PO Guide Part I source text shown by the Paper I syllabus")
	}
	if byTopic["p1-letterbox-peon"].ExplanationHinglish != "" {
		t.Fatal("expected the Letter Box Peon topic to stay English-only with no Hinglish commentary")
	}
}

func TestPaperIPartBSyllabusUnitsStayExactAndSourceOnly(t *testing.T) {
	materialsByTopic := map[string]StudyMaterial{}
	for _, material := range studyMaterials() {
		materialsByTopic[material.TopicID] = material
	}
	expectedExtracts := map[string]string{
		"p1-general-awareness": `Paper I, Part B — General Awareness / Knowledge: Indian Geography; Civics; General Knowledge; Indian culture and freedom struggle; Ethics and morale study.`,
		"p1-basic-arithmetic":  `Paper I, Part B — Basic Arithmetic: BODMAS: brackets, orders, division, multiplication, addition and subtraction; Percentage; Profit and loss; Simple interest; Average; Time and work; Time and distance; Unitary method.`,
	}
	for topicID, expectedExtract := range expectedExtracts {
		material, ok := materialsByTopic[topicID]
		if !ok {
			t.Fatalf("expected syllabus-only study material for %s", topicID)
		}
		if material.OfficialExtract != expectedExtract {
			t.Fatalf("expected exact controlling-syllabus extract for %s, got %q", topicID, material.OfficialExtract)
		}
		if material.VerificationStatus != "syllabus_source_declared" || material.ContentVersion < 4 {
			t.Fatalf("expected versioned syllabus-source status for %s, got %#v", topicID, material)
		}
		if material.ExtractSourceReference != "Controlled transcription of user-provided MTS / Postman / Mail Guard syllabus, Paper I Part B" || material.ExtractPageReference != "Syllabus page 13" {
			t.Fatalf("expected syllabus source metadata for %s, got %#v", topicID, material)
		}
		// Current policy: the Part B syllabus units carry a curated teaching
		// layer beside the exact syllabus extract. Hinglish stays banned.
		if material.ExplanationHinglish != "" || material.ExplanationHI != "" {
			t.Fatalf("expected English-only Paper I Part B material for %s, got %#v", topicID, material)
		}
		for _, teachingField := range []string{material.ExplanationEN, material.LearningObjective, material.KeyDefinitions, material.ExampleText, material.ExamFocus, material.QuickRevision, material.TeachingAidLabel, material.TeachingAidText} {
			if teachingField == "" {
				t.Fatalf("expected the complete teaching layer for Paper I Part B material %s", topicID)
			}
		}
	}

	topics := syllabusTopics()
	var generalAwareness, arithmetic Topic
	for _, topic := range topics {
		if topic.ID == "p1-general-awareness" {
			generalAwareness = topic
		}
		if topic.ID == "p1-basic-arithmetic" {
			arithmetic = topic
		}
	}
	if generalAwareness.SortOrder != 12 || arithmetic.SortOrder != 13 || generalAwareness.SortOrder >= arithmetic.SortOrder {
		t.Fatalf("expected Part B syllabus order General Awareness then Basic Arithmetic, got %#v and %#v", generalAwareness, arithmetic)
	}
	if generalAwareness.SyllabusText != "Indian Geography; Civics; General Knowledge; Indian culture and freedom struggle; Ethics and morale study" || arithmetic.SyllabusText != "BODMAS: brackets, orders, division, multiplication, addition and subtraction; Percentage; Profit and loss; Simple interest; Average; Time and work; Time and distance; Unitary method" {
		t.Fatalf("expected full Paper I Part B wording in topic records, got %#v and %#v", generalAwareness, arithmetic)
	}
	if topics[0].SourceSection != "Section I, Clauses 1–3" || topics[1].SourceSection != "Section I, Clauses 4–8" {
		t.Fatalf("expected the exact Guide ranges for Organisation and Business Hours, got %#v and %#v", topics[0], topics[1])
	}
}

func TestEveryActiveReaderMaterialIsUniqueSourceOnlyAndTraceable(t *testing.T) {
	topicsByID := map[string]Topic{}
	for _, topic := range syllabusTopics() {
		if _, exists := topicsByID[topic.ID]; exists {
			t.Fatalf("duplicate active syllabus topic %s", topic.ID)
		}
		topicsByID[topic.ID] = topic
	}

	seenMaterials := map[string]bool{}
	allowedStatuses := map[string]bool{
		"historical_source_verified": true,
		"current_source_verified":    true,
		"source_declared":            true,
		"syllabus_source_declared":   true,
	}
	for _, material := range studyMaterials() {
		if _, exists := topicsByID[material.TopicID]; !exists {
			t.Fatalf("material %s is not bound to an active syllabus topic", material.ID)
		}
		if seenMaterials[material.TopicID] {
			t.Fatalf("duplicate active reader material for topic %s", material.TopicID)
		}
		seenMaterials[material.TopicID] = true
		if material.OfficialExtract == "" || material.ExtractSourceReference == "" || material.ExtractPageReference == "" || !allowedStatuses[material.VerificationStatus] {
			t.Fatalf("material %s lacks a complete source boundary: %#v", material.ID, material)
		}
		// Current policy: every reader material keeps a complete source
		// boundary, stays English-only, and carries a curated teaching
		// layer — except the three complete-manual Paper II texts,
		// which remain source-only until their teaching layers are authored.
		if material.ExplanationHI != "" || material.ExplanationHinglish != "" {
			t.Fatalf("material %s must stay English-only", material.ID)
		}
		if strings.HasPrefix(material.TopicID, "p2-") {
			if material.ExplanationEN != "" || material.LearningObjective != "" || material.KeyDefinitions != "" || material.ExampleText != "" || material.ExamFocus != "" || material.QuickRevision != "" || material.TeachingAidLabel != "" || material.TeachingAidText != "" {
				t.Fatalf("complete-manual material %s must remain source-only until its teaching layer is authored", material.ID)
			}
		} else if material.LearningObjective == "" || material.KeyDefinitions == "" || material.ExampleText == "" || material.ExamFocus == "" || material.QuickRevision == "" || material.TeachingAidText == "" {
			t.Fatalf("material %s lacks its complete teaching layer", material.ID)
		}
	}
	if len(seenMaterials) != len(topicsByID) {
		t.Fatalf("expected one source-only material for each active topic, got %d materials for %d topics", len(seenMaterials), len(topicsByID))
	}
}

func TestPracticeQuestionsAreNeverSeededAsPYQs(t *testing.T) {
	questions := practiceQuestions()
	if len(questions) == 0 {
		t.Fatal("expected source-linked practice questions")
	}
	for _, question := range questions {
		if question.QuestionKind != "practice" {
			t.Fatalf("question %s must be a practice question, not a PYQ", question.ID)
		}
		if question.CorrectAnswer == "" || question.Explanation == "" || question.SourceReference == "" {
			t.Fatalf("practice question %s must include answer, explanation, and source reference", question.ID)
		}
	}
}

func TestProductsAndServicesChapterNotesAreDetailedAndSourceGoverned(t *testing.T) {
	notes := chapterNotes()
	productsNotes := make([]ChapterNote, 0, len(notes))
	seenTopicSort := map[string]bool{}
	for _, note := range notes {
		key := note.TopicID + ":" + strconv.Itoa(note.SortOrder)
		if seenTopicSort[key] {
			t.Fatalf("expected unique topic and sort order for every Academy note, got duplicate %s", key)
		}
		seenTopicSort[key] = true
		if note.TopicID == "p1-products-services" {
			productsNotes = append(productsNotes, note)
		}
	}
	if len(productsNotes) < 50 {
		t.Fatalf("expected detailed Products and Services notes, got %d", len(productsNotes))
	}
	seen := map[string]bool{}
	for _, note := range productsNotes {
		if note.Title == "" || note.Body == "" || note.SourceURL == "" {
			t.Fatalf("expected complete source-backed Products and Services note, got %#v", note)
		}
		if note.SortOrder < 1 || seen[note.ID] {
			t.Fatalf("expected a unique, ordered chapter note, got %s", note.ID)
		}
		seen[note.ID] = true
	}
	for _, expected := range []string{"note-p1-products-02-letter", "note-p1-products-08-speed-post", "note-p1-products-09-postage-franking", "note-p1-products-12-pli", "note-p1-products-13-rpli", "note-p1-products-14-social-security", "note-p1-products-15-ippb-doorstep", "note-p1-products-16-business-services", "note-p1-products-17-mis", "note-p1-products-18-scss", "note-p1-products-19-ppf", "note-p1-products-20-ssa", "note-p1-products-21-td", "note-p1-products-22-kvp", "note-p1-products-23-mssc", "note-p1-products-24-nsc", "note-p1-products-25-pmcares", "note-p1-products-26-savings-rates-q2-2026", "note-p1-products-27-parcel-retail", "note-p1-products-28-domestic-money-order", "note-p1-products-29-pli-suraksha", "note-p1-products-34-pli-bal-jeevan-bima", "note-p1-products-35-rpli-gram-suraksha", "note-p1-products-40-rpli-bal-jeevan-bima", "note-p1-products-41-domestic-tariff-core", "note-p1-products-42-parcel-last-mile", "note-p1-products-43-ippb-accounts", "note-p1-products-44-ippb-posa-linkage", "note-p1-products-45-ippb-remittance-rails", "note-p1-products-46-ippb-doorstep-services", "note-p1-products-47-pmsby", "note-p1-products-48-pmjjby", "note-p1-products-49-apy", "note-p1-products-50-philately", "note-p1-products-57-speed-post-parcel", "note-p1-products-58-international-letter-post", "note-p1-products-59-ippb-dbt", "note-p1-products-60-ippb-bill-payments", "note-p1-products-61-ippb-dop-product-payments", "note-p1-products-62-ippb-e-nach", "note-p1-products-63-ippb-qr-card", "note-p1-products-64-ippb-aeps", "note-p1-products-65-ippb-domestic-money-transfer", "note-p1-products-66-ippb-digital-life-certificate", "note-p1-products-67-ippb-mobile-banking", "note-p1-products-68-ippb-sms-banking", "note-p1-products-69-ippb-missed-call-banking", "note-p1-products-70-ippb-phone-banking", "note-p1-products-71-ippb-celc-service"} {
		if !seen[expected] {
			t.Fatalf("expected detailed Products and Services note %s", expected)
		}
	}
}

func TestProductsDirectFactCardBodiesStaySourceBound(t *testing.T) {
	byID := map[string]ChapterNote{}
	for _, note := range chapterNotes() {
		if note.TopicID == "p1-products-services" {
			byID[note.ID] = note
		}
	}
	for id, marker := range map[string]string{
		"note-p1-products-17-mis":                           "- **Maximum deposit:**",
		"note-p1-products-28-domestic-money-order":          "- **Void / forfeiture:**",
		"note-p1-products-43-ippb-accounts":                 "- **Account variants:**",
		"note-p1-products-44-ippb-posa-linkage":             "- **Automatic sweep:**",
		"note-p1-products-45-ippb-remittance-rails":         "- **RTGS:**",
		"note-p1-products-46-ippb-doorstep-services":        "- **Booking route:**",
		"note-p1-products-57-speed-post-parcel":             "- **Maximum weight:**",
		"note-p1-products-58-international-letter-post":     "- **Letter Post categories:**",
		"note-p1-products-59-ippb-dbt":                      "- **Account link:**",
		"note-p1-products-60-ippb-bill-payments":            "- **Current limits:**",
		"note-p1-products-61-ippb-dop-product-payments":     "- **Products covered:**",
		"note-p1-products-62-ippb-e-nach":                   "- **Registration route:**",
		"note-p1-products-63-ippb-qr-card":                  "- **Authentication:**",
		"note-p1-products-64-ippb-aeps":                     "- **Authentication:**",
		"note-p1-products-65-ippb-domestic-money-transfer":  "- **Remitter registration:**",
		"note-p1-products-66-ippb-digital-life-certificate": "- **Pensioner boundary:**",
		"note-p1-products-67-ippb-mobile-banking":           "- **New-customer path:**",
		"note-p1-products-68-ippb-sms-banking":              "- **Access condition:**",
		"note-p1-products-69-ippb-missed-call-banking":      "- **Registration first:**",
		"note-p1-products-70-ippb-phone-banking":            "- **Phone Banking number:**",
		"note-p1-products-71-ippb-celc-service":             "- **Mobile-number update charge:**",
	} {
		note, ok := byID[id]
		if !ok || !strings.Contains(note.Body, marker) || note.ContentVersion < 2 {
			t.Fatalf("expected direct current-data card %s with %q, got %#v", id, marker, note)
		}
	}
}

func TestMerchantAppModuleKeepsOfficialCurrentAccountAndVoidBoundaries(t *testing.T) {
	var merchantNote ChapterNote
	for _, note := range chapterNotes() {
		if note.ID == "note-p1-products-72-ippb-merchant-app" {
			merchantNote = note
			break
		}
	}
	for _, marker := range []string{"ippb-current-merchant-app", "- **Account condition:**", "- **Void boundary:**", "- **Internet / app-charge boundary:"} {
		if !strings.Contains(merchantNote.SourceDocumentID+merchantNote.Body, marker) {
			t.Fatalf("expected Merchant App note to retain %q, got %#v", marker, merchantNote)
		}
	}
	if merchantNote.ContentVersion < 2 {
		t.Fatalf("expected Merchant App compact card version, got %#v", merchantNote)
	}

	for _, visual := range topicVisualBlueprints() {
		if visual.ID == "visual-p1-products-ippb-merchant-app-flow" {
			for _, marker := range []string{"IPPB Current Account", "currentBoundary", "Transaction history and void boundary"} {
				if !strings.Contains(visual.VisualData, marker) {
					t.Fatalf("expected Merchant App visual to retain %q", marker)
				}
			}
			return
		}
	}
	t.Fatal("expected Merchant App source-bound visual")
}

func TestSalaryAccountModuleKeepsDoPStaffFeeTableSeparate(t *testing.T) {
	var salaryNote ChapterNote
	for _, note := range chapterNotes() {
		if note.ID == "note-p1-products-73-ippb-salary-account" {
			salaryNote = note
			break
		}
	}
	for _, marker := range []string{"ippb-current-salary-account", "- **Maximum balance:**", "- **DoP Staff fee-table condition:**", "₹2 lakh"} {
		if !strings.Contains(salaryNote.SourceDocumentID+salaryNote.Body, marker) {
			t.Fatalf("expected Salary Account note to retain %q, got %#v", marker, salaryNote)
		}
	}
	if salaryNote.ContentVersion < 2 {
		t.Fatalf("expected Salary Account compact card version, got %#v", salaryNote)
	}

	for _, visual := range topicVisualBlueprints() {
		if visual.ID == "visual-p1-products-ippb-salary-account-map" {
			for _, marker := range []string{"DoP Staff fee table only", "₹2 lakh maximum balance", "currentBoundary"} {
				if !strings.Contains(visual.VisualData, marker) {
					t.Fatalf("expected Salary Account visual to retain %q", marker)
				}
			}
			return
		}
	}
	t.Fatal("expected Salary Account source-bound visual")
}

func TestPremiumSavingsAccountModuleKeepsRenewalLifecycleBounded(t *testing.T) {
	var premiumNote ChapterNote
	for _, note := range chapterNotes() {
		if note.ID == "note-p1-products-74-ippb-premium-savings-account" {
			premiumNote = note
			break
		}
	}
	for _, marker := range []string{"ippb-current-premium-savings-account", "- **Opening / renewal charge:**", "- **Renewal lifecycle:**", "₹2 lakh"} {
		if !strings.Contains(premiumNote.SourceDocumentID+premiumNote.Body, marker) {
			t.Fatalf("expected Premium Savings Account note to retain %q, got %#v", marker, premiumNote)
		}
	}
	if premiumNote.ContentVersion < 2 {
		t.Fatalf("expected Premium Savings Account compact card version, got %#v", premiumNote)
	}

	for _, visual := range topicVisualBlueprints() {
		if visual.ID == "visual-p1-products-ippb-premium-savings-account-map" {
			for _, marker := range []string{"Downgrade and cooling boundary", "₹2 lakh end-of-day cap", "currentBoundary"} {
				if !strings.Contains(visual.VisualData, marker) {
					t.Fatalf("expected Premium Savings Account visual to retain %q", marker)
				}
			}
			return
		}
	}
	t.Fatal("expected Premium Savings Account source-bound visual")
}

func TestBusinessServicesExpansionUsesIndividualSourceBoundCards(t *testing.T) {
	byID := map[string]ChapterNote{}
	for _, note := range chapterNotes() {
		if note.TopicID == "p1-products-services" {
			byID[note.ID] = note
		}
	}
	for id, marker := range map[string]string{
		"note-p1-products-51-bnpl":              "- **Eligibility threshold:**",
		"note-p1-products-52-direct-marketing":  "- **Address test:**",
		"note-p1-products-53-franking-solution": "- **Source boundary:**",
		"note-p1-products-54-media-post":        "- **Purpose:**",
		"note-p1-products-55-e-post":            "- **Service design:**",
		"note-p1-products-56-e-payment":         "- **Collection design:**",
	} {
		note, ok := byID[id]
		if !ok || note.SourceDocumentID != "india-post-current-business-services" || !strings.Contains(note.Body, marker) || note.ContentVersion < 2 {
			t.Fatalf("expected direct Business Services card %s with %q, got %#v", id, marker, note)
		}
	}
}

func TestOrganisationChapterNotesKeepCurrentAndHistoricalBoundaries(t *testing.T) {
	seen := map[string]bool{}
	var officeChain ChapterNote
	for _, note := range chapterNotes() {
		if note.TopicID != "p1-organisation" {
			continue
		}
		if note.Title == "" || note.Body == "" || note.SourceURL == "" {
			t.Fatalf("expected complete Organisation chapter note, got %#v", note)
		}
		seen[note.ID] = true
		if note.ID == "note-p1-organisation-06-post-office-chain" {
			officeChain = note
		}
	}
	for _, expected := range []string{"note-p1-organisation-01-source-boundary", "note-p1-organisation-02-ministry-department-hq", "note-p1-organisation-03-circle-office", "note-p1-organisation-04-regional-pmg", "note-p1-organisation-05-divisional-office", "note-p1-organisation-06-post-office-chain", "note-p1-organisation-07-rms-path", "note-p1-organisation-08-base-circle-aps", "note-p1-organisation-09-chart-acronyms"} {
		if !seen[expected] {
			t.Fatalf("expected detailed Organisation note %s", expected)
		}
	}
	for _, expected := range []string{"- **HO — official role:**", "- **SO — official role:**", "- **BO — official role:**", "Historical boundary:"} {
		if !strings.Contains(officeChain.Body, expected) {
			t.Fatalf("expected concise source-linked office-chain point %q, got %q", expected, officeChain.Body)
		}
	}
	if strings.Contains(officeChain.Body, "Exam cue:") {
		t.Fatalf("expected concise office-chain cards without surplus coaching prose, got %q", officeChain.Body)
	}
}

func TestRMSChapterNotesAndVisualsRetainManualBoundaries(t *testing.T) {
	var rmsTopic Topic
	for _, topic := range syllabusTopics() {
		if topic.ID == "p2-rms-mail-guard" {
			rmsTopic = topic
		}
	}
	if rmsTopic.SourceSection != "Chapters I–III; source-bounded rule study" || strings.Contains(rmsTopic.SourceSection, "pending") {
		t.Fatalf("expected accurate released RMS source section, got %q", rmsTopic.SourceSection)
	}

	notes := map[string]ChapterNote{}
	for _, note := range chapterNotes() {
		if note.TopicID == "p2-rms-mail-guard" {
			notes[note.ID] = note
		}
	}

	for _, expected := range []string{
		"note-p2-rms-01-source-boundary",
		"note-p2-rms-02-work-units",
		"note-p2-rms-03-set-departments",
		"note-p2-rms-04-supervision-and-allocation",
		"note-p2-rms-05-stamps-and-custody",
		"note-p2-rms-06-workpapers-daily-report",
		"note-p2-rms-07-sorting-knowledge",
		"note-p2-rms-08-close-of-duty",
	} {
		note, ok := notes[expected]
		if !ok || note.Body == "" || note.SourceURL == "" || note.CurrentFactsAllowed || note.VerificationStatus != "historical_source_verified" {
			t.Fatalf("expected bounded historical RMS note %s, got %#v", expected, note)
		}
	}

	visuals := map[string]TopicVisualBlueprint{}
	for _, visual := range topicVisualBlueprints() {
		if visual.TopicID == "p2-rms-mail-guard" {
			visuals[visual.ID] = visual
		}
	}
	for _, expected := range []string{
		"visual-p2-rms-set-architecture",
		"visual-p2-rms-unit-comparison",
		"visual-p2-rms-custody-handover",
		"visual-p2-rms-workpaper-loop",
		"visual-p2-rms-sorting-and-close",
	} {
		visual, ok := visuals[expected]
		if !ok || !strings.Contains(visual.VisualData, "historicalBoundary") || visual.SourceDocumentID != "postal-manual-vii" {
			t.Fatalf("expected source-bounded RMS visual %s, got %#v", expected, visual)
		}
	}
}

func TestMemoryBrainUnitsAndVisualBlueprintsAreSourceGoverned(t *testing.T) {
	units := knowledgeUnits()
	if len(units) < 5 {
		t.Fatalf("expected the initial source-governed knowledge-unit set, got %d units", len(units))
	}
	var currentOrganisation, apsUnit, rmsUnit bool
	for _, unit := range units {
		if unit.SourceDocumentID == "dop-current-organisation" && unit.CurrentFactsAllowed {
			currentOrganisation = true
		}
		if unit.ID == "ku-dop-current-aps-base-circle" && unit.SourceDocumentID == "dop-current-organisation" && unit.CurrentFactsAllowed {
			apsUnit = true
		}
		if unit.SourceDocumentID == "postal-manual-vii" && !unit.CurrentFactsAllowed {
			rmsUnit = true
		}
	}
	if !currentOrganisation || !apsUnit || !rmsUnit {
		t.Fatal("expected current organisation, APS Base Circle, and historic RMS units to keep their distinct source boundaries")
	}
	visuals := topicVisualBlueprints()
	if len(visuals) < 21 {
		t.Fatalf("expected a visual curriculum for the key structural and procedural topics, got %d blueprints", len(visuals))
	}
	seen := map[string]bool{}
	visualIDs := map[string]bool{}
	organisationVisualData := ""
	for _, visual := range visuals {
		seen[visual.TopicID] = true
		visualIDs[visual.ID] = true
		if visual.VerificationStatus == "" || visual.SourceBasis == "" {
			t.Fatalf("visual blueprint %s is missing its source boundary", visual.ID)
		}
		if visual.ID == "visual-p1-organisation-architecture" {
			organisationVisualData = visual.VisualData
		}
	}
	for _, topicID := range []string{"p1-organisation", "p1-posting-rules", "p1-products-services", "p2-delivery-mails", "p2-rms-mail-guard"} {
		if !seen[topicID] {
			t.Fatalf("expected a source-backed visual blueprint for %s", topicID)
		}
	}
	for _, expected := range []string{"imageUrl", "OrganizationChart.jpg", "Official Department of Posts Organisational Structure", "officialListTitle", "Postal Services Board", "currentBoundary"} {
		if !strings.Contains(organisationVisualData, expected) {
			t.Fatalf("expected official Organisation chart visual to include %q", expected)
		}
	}
	if !visualIDs["visual-p1-organisation-functional-units-2022-image"] {
		t.Fatal("expected direct official Organisation Functional Units chart visual")
	}
	for _, expected := range []string{"visual-p1-products-parcel-retail-flow", "visual-p1-products-money-order-flow", "visual-p1-products-pli-rpli-map", "visual-p1-products-domestic-tariff-map", "visual-p1-products-parcel-last-mile-flow", "visual-p1-products-ippb-posa-payment-map", "visual-p1-products-jansuraksha-map", "visual-p1-products-philately-concept-map", "visual-p1-products-business-services-map", "visual-p1-products-speed-post-parcel-map", "visual-p1-products-international-mail-map", "visual-p1-products-ippb-payment-routes", "visual-p1-products-ippb-dop-product-payments-route", "visual-p1-products-ippb-e-nach-mandate-route", "visual-p1-products-ippb-qr-card-access-flow", "visual-p1-products-ippb-aeps-transaction-map", "visual-p1-products-ippb-domestic-money-transfer-route", "visual-p1-products-ippb-digital-life-certificate-route", "visual-p1-products-ippb-mobile-banking-access-map", "visual-p1-products-ippb-sms-banking-command-map", "visual-p1-products-ippb-missed-call-banking-number-map", "visual-p1-products-ippb-phone-banking-service-map", "visual-p1-products-ippb-celc-service-map"} {
		if !visualIDs[expected] {
			t.Fatalf("expected detailed Products and Services visual %s", expected)
		}
	}
	for _, expected := range []string{"visual-p1-organisation-postal-field-path", "visual-p1-organisation-rms-field-path"} {
		if !visualIDs[expected] {
			t.Fatalf("expected focused Organisation visual %s", expected)
		}
	}
}
