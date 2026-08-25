package academy

import (
	"strings"
	"testing"
)

func TestBusinessHoursUsesGuideClausesAndOnlyOneExplanationBlock(t *testing.T) {
	var business StudyMaterial
	for _, material := range studyMaterials() {
		if material.TopicID == "p1-business-hours" {
			business = material
			break
		}
	}

	if business.ID == "" {
		t.Fatal("expected the Business Hours study material")
	}
	for _, expected := range []string{"3. Night Post Offices", "5. Normal week days", "7. Business done on Sundays and P.O. holidays", "8. Post Office Holidays", "Machine franked articles should not be posted"} {
		if !strings.Contains(business.OfficialExtract, expected) {
			t.Fatalf("expected Business Hours official text to include %q", expected)
		}
	}
	if !strings.Contains(business.ExtractSourceReference, "Clause 3 and Clauses 5, 7–8") {
		t.Fatal("expected the Business Hours source reference to identify the included Guide clauses")
	}
	for _, unexpected := range []string{business.ExplanationHinglish, business.LearningObjective, business.KeyDefinitions, business.ExampleText, business.ExamFocus, business.QuickRevision, business.TeachingAidText} {
		if unexpected != "" {
			t.Fatal("expected Business Hours to use only official text followed by one English explanation block")
		}
	}
	for _, expected := range []string{"Normal Post Office / RMS Office", "Night Post Office", "Sunday and holiday rule", "Historical boundary"} {
		if !strings.Contains(business.ExplanationEN, expected) {
			t.Fatalf("expected Business Hours explanation to include %q", expected)
		}
	}
}
