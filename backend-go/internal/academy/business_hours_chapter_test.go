package academy

import (
	"strings"
	"testing"
)

func TestBusinessHoursUsesCompleteGuideClausesAfterNightPostOfficeMovesToOrganisation(t *testing.T) {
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
	for _, expected := range []string{"4. Mobile Post offices", "5.Normal week days", "7. Business done on Sundays and P.O. holidays", "8. Post offices Holidays", "Machine franked articles should not be posted"} {
		if !strings.Contains(business.OfficialExtract, expected) {
			t.Fatalf("expected Business Hours official text to include %q", expected)
		}
	}
	if !strings.Contains(business.ExtractSourceReference, "Clauses 4–8") {
		t.Fatal("expected the Business Hours source reference to identify its retained Guide range")
	}
	// Current policy: the complete-manual materials carry a curated
	// teaching layer beside the official text. Hinglish stays banned.
	if business.ExplanationHinglish != "" || business.ExplanationHI != "" {
		t.Fatal("expected Business Hours to stay English-only with no Hinglish")
	}
	for _, required := range []string{business.LearningObjective, business.KeyDefinitions, business.ExampleText, business.ExamFocus, business.QuickRevision, business.TeachingAidText} {
		if required == "" {
			t.Fatal("expected Business Hours to carry its complete teaching layer")
		}
	}
}
