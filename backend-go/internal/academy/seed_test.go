package academy

import "testing"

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
	if len(materials) != 5 {
		t.Fatalf("expected five reviewed study material records, got %d", len(materials))
	}

	material := materials[0]
	if material.TopicID != "p1-organisation" || material.VerificationStatus != "historical_source_verified" {
		t.Fatal("expected the first material to be the historically source-verified organisation chapter")
	}
	if material.ExtractSourceReference == "" || material.ExtractPageReference == "" || material.OfficialExtract == "" {
		t.Fatal("expected source reference, page reference, and bounded official extract")
	}
	if material.ExplanationHinglish == "" || material.TeachingAidText == "" {
		t.Fatal("expected separately stored Hinglish explanation and teaching-aid descriptor")
	}

	byTopic := map[string]StudyMaterial{}
	for _, item := range materials {
		byTopic[item.TopicID] = item
	}
	for _, topicID := range []string{"p1-organisation", "p1-business-hours", "p1-postage-stamps", "p1-definitions", "p2-head-postman"} {
		if byTopic[topicID].OfficialExtract == "" {
			t.Errorf("expected a bounded official extract for %s", topicID)
		}
	}
	if byTopic["p1-definitions"].VerificationStatus != "source_declared" || byTopic["p2-head-postman"].VerificationStatus != "source_declared" {
		t.Fatal("expected user-provided manual extracts to retain source-declared status")
	}
}
