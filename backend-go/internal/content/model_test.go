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

func TestCatalogIncludesOfficialInsuranceRecords(t *testing.T) {
	catalog, err := LoadCatalog()
	if err != nil {
		t.Fatalf("LoadCatalog() error = %v", err)
	}
	count := 0
	for _, document := range catalog.Documents {
		if document.Module == "insurance" && document.ContentType == "insurance_policy" {
			count++
		}
	}
	if count != 12 {
		t.Fatalf("official insurance policy record count = %d, want 12", count)
	}
}
