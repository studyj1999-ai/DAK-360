package office

import "testing"

func TestOfficeReferencesAreBackendOwnedMetadataOnly(t *testing.T) {
	if len(ruleReferences) != 10 || len(circularReferences) != 6 {
		t.Fatalf("unexpected Office reference inventory: rules=%d circulars=%d", len(ruleReferences), len(circularReferences))
	}
	for _, record := range append(ruleReferences[:0:0], ruleReferences...) {
		if record.SourceStatus != sourceAttachmentRequired || record.RuleNumber == "" || record.ManualCode == "" {
			t.Fatalf("invalid rule reference: %#v", record)
		}
	}
	for _, record := range circularReferences {
		if record.SourceStatus != sourceAttachmentRequired || record.CircularNo == "" || record.Category == "" {
			t.Fatalf("invalid circular reference: %#v", record)
		}
	}
}
