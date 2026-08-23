package handlers

import "testing"

func TestCalculateDomesticLetterPostage(t *testing.T) {
	testCases := []struct {
		name      string
		weight    int
		wantTotal float64
		wantSlab  string
	}{
		{name: "first twenty grams", weight: 20, wantTotal: 5, wantSlab: "1 × 20g tariff slab(s)"},
		{name: "fraction above first slab", weight: 21, wantTotal: 10, wantSlab: "2 × 20g tariff slab(s)"},
		{name: "three slabs", weight: 60, wantTotal: 15, wantSlab: "3 × 20g tariff slab(s)"},
	}

	for _, testCase := range testCases {
		t.Run(testCase.name, func(t *testing.T) {
			total, slab := calculateDomesticLetterPostage(testCase.weight)
			if total != testCase.wantTotal || slab != testCase.wantSlab {
				t.Fatalf("calculateDomesticLetterPostage(%d) = (%v, %q), want (%v, %q)", testCase.weight, total, slab, testCase.wantTotal, testCase.wantSlab)
			}
		})
	}
}
