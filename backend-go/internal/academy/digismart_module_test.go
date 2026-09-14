package academy

import (
	"strings"
	"testing"
)

func TestDigiSmartModuleKeepsActivationKYCAndPaymentLimitBounded(t *testing.T) {
	var digiNote ChapterNote
	for _, note := range chapterNotes() {
		if note.ID == "note-p1-products-76-ippb-digismart-savings-account" {
			digiNote = note
			break
		}
	}
	for _, marker := range []string{"ippb-current-digismart-savings-account", "- **Activation restriction:**", "- **Narrow ₹10,000 limit:**", "full KYC"} {
		if !strings.Contains(digiNote.SourceDocumentID+digiNote.Body, marker) {
			t.Fatalf("expected DigiSmart note to retain %q, got %#v", marker, digiNote)
		}
	}
	if digiNote.ContentVersion < 2 {
		t.Fatalf("expected DigiSmart compact card version, got %#v", digiNote)
	}

	for _, visual := range topicVisualBlueprints() {
		if visual.ID == "visual-p1-products-ippb-digismart-savings-account-map" {
			for _, marker := range []string{"Negative lien and debit freeze", "₹10,000 cumulative monthly limit", "currentBoundary"} {
				if !strings.Contains(visual.VisualData, marker) {
					t.Fatalf("expected DigiSmart visual to retain %q", marker)
				}
			}
			return
		}
	}
	t.Fatal("expected DigiSmart source-bound visual")
}
