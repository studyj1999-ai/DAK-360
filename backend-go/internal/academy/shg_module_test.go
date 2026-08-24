package academy

import (
	"strings"
	"testing"
)

func TestSHGSavingsAccountModuleKeepsGroupAndUnavailableServiceBoundaries(t *testing.T) {
	var shgNote ChapterNote
	for _, note := range chapterNotes() {
		if note.ID == "note-p1-products-75-ippb-shg-savings-account" {
			shgNote = note
			break
		}
	}
	for _, marker := range []string{"ippb-current-shg-savings-account", "- **Eligibility:**", "- **Unavailable services:**", "₹2 lakh"} {
		if !strings.Contains(shgNote.SourceDocumentID+shgNote.Body, marker) {
			t.Fatalf("expected SHG Savings Account note to retain %q, got %#v", marker, shgNote)
		}
	}
	if shgNote.ContentVersion < 2 {
		t.Fatalf("expected SHG Savings Account compact card version, got %#v", shgNote)
	}

	for _, visual := range topicVisualBlueprints() {
		if visual.ID == "visual-p1-products-ippb-shg-savings-account-map" {
			for _, marker := range []string{"Self Help Groups only", "Not available on this SHG account", "currentBoundary"} {
				if !strings.Contains(visual.VisualData, marker) {
					t.Fatalf("expected SHG Savings Account visual to retain %q", marker)
				}
			}
			return
		}
	}
	t.Fatal("expected SHG Savings Account source-bound visual")
}
