package academy

import (
	"strings"
	"testing"
)

func TestBusinessHoursUsesCompleteGuideClausesWithoutAssistantExplanation(t *testing.T) {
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
	for _, expected := range []string{"3.Night Post Offices", "4. Mobile Post offices", "5.Normal week days", "7. Business done on Sundays and P.O. holidays", "8. Post offices Holidays", "Machine franked articles should not be posted"} {
		if !strings.Contains(business.OfficialExtract, expected) {
			t.Fatalf("expected Business Hours official text to include %q", expected)
		}
	}
	if !strings.Contains(business.ExtractSourceReference, "Clauses 3–8") {
		t.Fatal("expected the Business Hours source reference to identify the complete Guide range")
	}
	for _, unexpected := range []string{business.ExplanationHinglish, business.LearningObjective, business.KeyDefinitions, business.ExampleText, business.ExamFocus, business.QuickRevision, business.TeachingAidText} {
		if unexpected != "" {
			t.Fatal("expected Business Hours to use only complete official Guide text")
		}
	}
	if business.ExplanationEN != "" {
		t.Fatal("expected no assistant explanation in the Business Hours chapter")
	}
}
