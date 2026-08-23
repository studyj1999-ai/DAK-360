package content

import "testing"

func TestRecordStatusDefaultsToActive(t *testing.T) {
	if got := recordStatus(Document{}); got != "active" {
		t.Fatalf("recordStatus(empty) = %q, want active", got)
	}
	if got := recordStatus(Document{RecordStatus: "superseded"}); got != "superseded" {
		t.Fatalf("recordStatus(explicit) = %q, want superseded", got)
	}
}
