package content

import "testing"

func TestLoadCatalogContainsSourceTraceableText(t *testing.T) {
	catalog, err := LoadCatalog()
	if err != nil {
		t.Fatalf("LoadCatalog() error = %v", err)
	}
	if len(catalog.SourceFiles) != 12 {
		t.Fatalf("source file count = %d, want 12", len(catalog.SourceFiles))
	}
	if len(catalog.Documents) != 923 {
		t.Fatalf("document count = %d, want 923", len(catalog.Documents))
	}
	for _, document := range catalog.Documents {
		if document.ID == "" || document.Title == "" || document.ContentText == "" || document.SourceReference == "" {
			t.Fatalf("catalog contains incomplete document: %#v", document)
		}
	}
}
