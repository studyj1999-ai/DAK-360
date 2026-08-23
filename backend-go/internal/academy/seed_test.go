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
