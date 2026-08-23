package intelligence

import (
	"testing"
	"time"
)

func TestAgeOn(t *testing.T) {
	today := time.Date(2026, time.August, 23, 12, 0, 0, 0, time.UTC)
	for _, test := range []struct {
		name string
		dob  string
		want int
	}{
		{name: "birthday today", dob: "2000-08-23", want: 26},
		{name: "birthday tomorrow", dob: "2000-08-24", want: 25},
	} {
		t.Run(test.name, func(t *testing.T) {
			got, err := AgeOn(test.dob, today)
			if err != nil || got != test.want {
				t.Fatalf("AgeOn(%q) = %d, %v; want %d, nil", test.dob, got, err, test.want)
			}
		})
	}
}

func TestAgeOnRejectsInvalidOrFutureDates(t *testing.T) {
	today := time.Date(2026, time.August, 23, 12, 0, 0, 0, time.UTC)
	for _, dob := range []string{"23-08-2000", "2026-08-24"} {
		if _, err := AgeOn(dob, today); err == nil {
			t.Fatalf("AgeOn(%q) error = nil, want error", dob)
		}
	}
}
