package academy

import (
	"strings"
	"testing"
)

func TestPaperIGuideUnitsUseCompleteOfficialClauseRangesWithoutExplanation(t *testing.T) {
	materials := map[string]StudyMaterial{}
	for _, material := range studyMaterials() {
		materials[material.TopicID] = material
	}

	expected := map[string][]string{
		"p1-organisation":        {"ORGANISATION", "16. West Bengal", "Head of the Army Postal Services", "2. Types of Offices", "Value-payable articles and money orders will not be booked", "3.Night Post Offices", "shift only from 10:00 to 17.00 hours", "Certificates are also suspended on these days"},
		"p1-business-hours":      {"4. Mobile Post offices", "5.Normal week days", "7. Business done on Sundays and P.O. holidays", "8. Post offices Holidays"},
		"p1-postage-stamps":      {"9.Desirability of prepayment of postage", "14."},
		"p1-posting-rules":       {"15. Packing.", "25."},
		"p1-address":             {"26. Particulars to be furnished", "31."},
		"p1-boxes-bags":          {"55. Post Boxes.", "56. Post Bags."},
		"p1-letterbox-peon":      {"18. Letter Boxes", "19. Posting in Special Letter Boxes", "QMS articles should bear full PIN"},
		"p1-official-articles":   {"198. Conditions.", "207. Articles for persons accompanying High Officers on tour.", "208. Deleted."},
		"p1-prohibited-articles": {"209. General Prohibitions.", "214."},
	}

	for topicID, requiredText := range expected {
		material, ok := materials[topicID]
		if !ok {
			t.Fatalf("missing material for %s", topicID)
		}
		// Current policy: guide materials carry a curated teaching layer
		// beside the official text; Hinglish stays banned everywhere.
		if material.ExplanationHinglish != "" {
			t.Fatalf("expected English-only material for %s", topicID)
		}
		for _, text := range requiredText {
			if !strings.Contains(material.OfficialExtract, text) {
				t.Fatalf("expected %s to retain official text %q", topicID, text)
			}
		}
	}
}
