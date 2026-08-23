package intelligence

import (
	"fmt"
	"time"
)

// AgeOn calculates whole years of age on a reference date using a date-only DOB.
// It deliberately contains no scheme or policy thresholds; those belong in source-backed rules.
func AgeOn(dateOfBirth string, today time.Time) (int, error) {
	birth, err := time.Parse("2006-01-02", dateOfBirth)
	if err != nil {
		return 0, fmt.Errorf("date of birth must use YYYY-MM-DD")
	}
	day := time.Date(today.Year(), today.Month(), today.Day(), 0, 0, 0, 0, today.Location())
	if birth.After(day) {
		return 0, fmt.Errorf("date of birth cannot be in the future")
	}
	age := day.Year() - birth.Year()
	if day.Month() < birth.Month() || (day.Month() == birth.Month() && day.Day() < birth.Day()) {
		age--
	}
	return age, nil
}
