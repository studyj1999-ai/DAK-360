package academy

import "testing"

func TestPaperIPostOfficeGuideTopicsUseGuideMapping(t *testing.T) {
	guideTopics := map[string]bool{
		"p1-organisation": true, "p1-business-hours": true, "p1-postage-stamps": true,
		"p1-posting-rules": true, "p1-address": true, "p1-boxes-bags": true,
		"p1-letterbox-peon": true, "p1-official-articles": true, "p1-prohibited-articles": true,
	}

	for _, topic := range syllabusTopics() {
		if guideTopics[topic.ID] && topic.SourceDocumentID != "po-guide-part-i" {
			t.Fatalf("expected %s to remain under Post Office Guide Part I, got %s", topic.ID, topic.SourceDocumentID)
		}
	}
}
