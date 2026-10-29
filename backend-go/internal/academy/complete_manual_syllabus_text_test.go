package academy

import (
	"strings"
	"testing"
)

func TestManualSyllabusRangesRemainCompleteAndOfficialOnly(t *testing.T) {
	materials := map[string]StudyMaterial{}
	for _, material := range studyMaterials() {
		materials[material.TopicID] = material
	}

	tests := []struct {
		topicID string
		minimum int
		markers []string
	}{
		{
			topicID: "p1-definitions",
			minimum: 30000,
			markers: []string{
				"1. Postmaster-General.",
				"5-A, V-SAT Stations.",
				"26. Mail bags.",
				"44-A. Cage TB.",
				"57. Mis-sent and mis-directed articles.",
			},
		},
		{
			topicID: "p2-delivery-mails",
			minimum: 18000,
			markers: []string{
				"DELIVERY",
				"35. Definition.",
				"50. Refusal of articles.",
				"RE-DIRECTION",
				"67. Re-direction.",
				"73. Period for which instructions valid.",
				"NOTES FOR PUBLIC INFORMATION",
				"89. Articles addressed to deceased persons.",
				"91. Facilities provided by village postmen in rural areas.",
			},
		},
		{
			topicID: "p2-head-postman",
			minimum: 45000,
			markers: []string{
				"86. Head Postmen.",
				"89. Postman's book.",
				"(a) eM.O. registered",
				"(b) Advices of payment",
				"100.Payments of e-money orders.",
				"116.Duties of letter-box attendants.",
				"120. Changing of date and other type and change of labels",
			},
		},
		{
			topicID: "p2-rms-mail-guard",
			minimum: 280000,
			markers: []string{
				"CHAPTER I Miscellaneous Rules",
				"a) Mail Department Head Sorting Assistant",
				"11. Receipts to be taken in hand to hand exchanges.",
				"CHAPTER 2 GENERAL RULES FOR TRANSIT SECTION AND MAIL OFFICES",
				"CHAPER 3 SORTING MAIL OFFICES",
				"CHAPTER 4 TRANSIT SECTIONS AND TRANSIT MAIL OFFICES",
				"CHAPTER 5 RECORD OFFICES",
				"CHAPTER 6 MAILMAN AND VAN ATTENDANTS",
				"CHAPTER 7 MAIL OPERATIONS",
				"CHAPTER 8 BAG ACCOUNTING",
				"18.Money Order Check slip 19. Weighment system label",
			},
		},
	}

	for _, test := range tests {
		material, ok := materials[test.topicID]
		if !ok {
			t.Fatalf("missing material for %s", test.topicID)
		}
		// Current policy: complete-manual texts may carry a curated teaching
		// layer beside the official text; Hinglish stays banned everywhere.
		if material.ExplanationHinglish != "" {
			t.Fatalf("expected English-only material for %s", test.topicID)
		}
		if len(material.OfficialExtract) < test.minimum {
			t.Fatalf("expected complete text for %s to be at least %d bytes, got %d", test.topicID, test.minimum, len(material.OfficialExtract))
		}

		previous := -1
		for _, marker := range test.markers {
			position := strings.Index(material.OfficialExtract, marker)
			if position < 0 {
				t.Fatalf("expected %s to retain source marker %q", test.topicID, marker)
			}
			if position <= previous {
				t.Fatalf("expected source marker order to remain intact for %s at %q", test.topicID, marker)
			}
			previous = position
		}

		if strings.Contains(material.OfficialExtract, "staffnews.in") || strings.Contains(material.OfficialExtract, "206233/2021/PO-DoP") {
			t.Fatalf("expected non-manual scan headers to be excluded from %s", test.topicID)
		}

		if test.topicID == "p2-rms-mail-guard" {
			chapterThree := strings.Index(material.OfficialExtract, "CHAPER 3 SORTING MAIL OFFICES")
			chapterThreeEnd := strings.LastIndex(material.OfficialExtract, "104. Delivery of work-papers, etc., to Head Sorting Assistant")
			if chapterThreeEnd <= chapterThree {
				t.Fatalf("expected the Chapter III Rule 104 body text to remain after the Chapter III heading")
			}
		}
	}
}
