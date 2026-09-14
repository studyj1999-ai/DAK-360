package academy

import (
	"strings"
	"testing"
)

func TestDomesticTariffCompactChartsRemainCurrentAndProductBound(t *testing.T) {
	var note ChapterNote
	for _, candidate := range chapterNotes() {
		if candidate.ID == "note-p1-products-77-domestic-tariff-compact-charts" {
			note = candidate
			break
		}
	}
	for _, marker := range []string{"- **Letter rate:**", "- **Parcel tariff chart:**", "- **Effective-date boundary:**", "- **Booking rule:**"} {
		if !strings.Contains(note.Body, marker) {
			t.Fatalf("expected compact domestic tariff card marker %q, got %#v", marker, note)
		}
	}
	if note.ContentVersion < 2 || note.SourceDocumentID != "india-post-current-domestic-tariff" {
		t.Fatalf("expected current domestic tariff note to retain compact-card source boundary, got %#v", note)
	}

	var visual TopicVisualBlueprint
	for _, candidate := range topicVisualBlueprints() {
		if candidate.ID == "visual-p1-products-domestic-tariff-charts-2026" {
			visual = candidate
			break
		}
	}
	for _, marker := range []string{"tariffTables", "India Post Parcel (Retail) — rates effective 01.08.2026", "Speed Post Parcel (Retail) — rates effective 01.08.2026", "₹28", "₹90", "Proof of Delivery is stated as ₹10", "currentBoundary"} {
		if !strings.Contains(visual.VisualData, marker) {
			t.Fatalf("expected domestic tariff visual marker %q, got %#v", marker, visual)
		}
	}
	if visual.SourceDocumentID != "india-post-current-domestic-tariff" || visual.SortOrder != 34 {
		t.Fatalf("expected stable domestic tariff visual source and order, got %#v", visual)
	}
}
