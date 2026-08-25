package academy

import (
	"strings"
	"testing"
)

func TestOrganisationExplainsEveryOfficeLabelCategoryWithoutInventingAServiceList(t *testing.T) {
	notes := organisationChapterNotes()
	byID := map[string]ChapterNote{}
	for _, note := range notes {
		byID[note.ID] = note
	}

	labels, ok := byID["note-p1-organisation-10-office-labels"]
	if !ok {
		t.Fatal("expected the Organisation office-label explanation card")
	}
	for _, expected := range []string{"Administrative office", "Post-office class", "RMS work office", "Circle Stamp Depot", "General Post Office", "Returned Letter Office", "does not create one national counter-service checklist"} {
		if !strings.Contains(labels.Body, expected) {
			t.Fatalf("expected office-label explanation to include %q", expected)
		}
	}
	if labels.SourceDocumentID != "dop-current-organisation" || !labels.CurrentFactsAllowed || labels.SortOrder != 10 {
		t.Fatal("expected the current Organisation source boundary for the office-label explanation")
	}

	titles, ok := byID["note-p1-organisation-11-officer-titles"]
	if !ok {
		t.Fatal("expected the Organisation officer-title explanation card")
	}
	for _, expected := range []string{"CPMG", "PMG", "SSPO / SPO", "SSRM / SRM", "must not be turned into a universal current staffing list"} {
		if !strings.Contains(titles.Body, expected) {
			t.Fatalf("expected officer-title explanation to include %q", expected)
		}
	}
	if titles.SourceDocumentID != "postal-manual-v" || titles.CurrentFactsAllowed || titles.SortOrder != 11 {
		t.Fatal("expected the historical/manual boundary for the officer-title explanation")
	}
}
