package academy

import (
	"strings"
	"testing"
)

func TestOrganisationOfficialTextDoesNotRepeatBoardPersonList(t *testing.T) {
	extract := organisationOfficialOrganisationText()
	for _, name := range []string{"Shri Subrat Das", "Shri Jitendra Gupta", "Ms. Manisha Sinha"} {
		if strings.Contains(extract, name) {
			t.Fatalf("organisation official extract must not repeat %q below the canonical chart", name)
		}
	}

	for _, visual := range topicVisualBlueprints() {
		if visual.ID == "visual-p1-organisation-architecture" {
			for _, name := range []string{"Shri Subrat Das", "Shri Jitendra Gupta", "Ms. Manisha Sinha"} {
				if !strings.Contains(visual.VisualData, name) {
					t.Fatalf("canonical 2025 organisation chart must retain %q", name)
				}
			}
			return
		}
	}
	t.Fatal("expected canonical 2025 organisation chart")
}
