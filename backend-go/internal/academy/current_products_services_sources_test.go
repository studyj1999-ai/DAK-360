package academy

import (
	"strings"
	"testing"
)

func currentProductsStudyMaterial(t *testing.T) StudyMaterial {
	t.Helper()
	for _, material := range studyMaterials() {
		if material.TopicID == "p1-products-services" {
			return material
		}
	}
	t.Fatal("expected Products and Services study material")
	return StudyMaterial{}
}

func assertOrderedMarkers(t *testing.T, text string, markers []string) {
	t.Helper()
	lastIndex := -1
	for _, marker := range markers {
		index := strings.Index(text, marker)
		if index < 0 {
			t.Fatalf("expected source marker %q", marker)
		}
		if index <= lastIndex {
			t.Fatalf("expected source marker %q after the prior marker", marker)
		}
		lastIndex = index
	}
}

func TestCurrentProductsAndServicesSourceBatchIsFirstPartyAndSourceOnly(t *testing.T) {
	material := currentProductsStudyMaterial(t)

	if material.OfficialExtract != currentProductsAndServicesSources {
		t.Fatal("expected Products and Services material to bind the source-preserving current source batch unchanged")
	}
	if material.VerificationStatus != "current_source_verified" || material.ContentVersion < 4 {
		t.Fatalf("expected versioned current-source verification, got status=%q version=%d", material.VerificationStatus, material.ContentVersion)
	}
	for _, sourceURL := range []string{
		"https://www.indiapost.gov.in/mailproducts",
		"https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff",
		"https://www.indiapost.gov.in/mailproducts/internationalservices",
		"https://www.indiapost.gov.in/banking-services/savings",
		"https://www.indiapost.gov.in/moneyremittance",
		"https://www.indiapost.gov.in/insurance-services/pli",
		"https://www.indiapost.gov.in/insurance-services/rpli",
		"https://www.indiapost.gov.in/sparsh-philately",
		"https://www.indiapost.gov.in/business-services",
		"https://dea.gov.in/files/budget_division_documents/Q2ROI.pdf",
	} {
		if !strings.Contains(material.ExtractSourceReference, sourceURL) {
			t.Fatalf("expected first-party source URL %q", sourceURL)
		}
	}
	// Current policy: the current-source batch carries a curated teaching
	// layer beside the unchanged official text. Hinglish stays banned.
	if material.ExplanationHinglish != "" || material.ExplanationHI != "" {
		t.Fatal("expected current Products and Services material to stay English-only")
	}
	for _, teachingField := range []string{material.ExplanationEN, material.LearningObjective, material.KeyDefinitions, material.ExampleText, material.ExamFocus, material.QuickRevision, material.TeachingAidText} {
		if teachingField == "" {
			t.Fatal("expected current Products and Services material to carry its complete teaching layer")
		}
	}
}

func TestCurrentProductsAndServicesSourceBatchKeepsSourceOrderAndTablesOnce(t *testing.T) {
	text := currentProductsAndServicesSources

	assertOrderedMarkers(t, text, []string{
		"Mail Products",
		"Domestic Mail Services",
		"Domestic Tariff",
		"International Letter",
		"Banking Services",
		"Saving Schemes",
		"Money Remittance",
		"Domestic Money Order",
		"Insurance Services",
		"PLI",
		"RPLI",
		"Current PLI scheme panel",
		"Current RPLI scheme panel",
		"Stamps",
		"SPARSH/Philately",
		"Business Services",
		"Overview of Book Now Pay Later (BNPL Scheme)",
	})

	for _, requiredText := range []string{
		"Letters | Weight not exceeding twenty grams | ₹ 5/-",
		"Registered Newspapers (Single Copy) | Weight not exceeding fifty grams | 25 paise",
		"Between 301 to 500 gms | ₹ 25/-",
		"Letters, Printed papers up to 2 kg",
		"Registration charges @ Rs.150/- per article (except M Bag)",
		"Rate of Interest: 4% per annum",
		"For the 1 July 2026 to 30 September 2026 period",
		"Amount Invested doubles in 115 months (9 years & 7 months)",
		"Investment over ₹10 lakh needs source of funds proof (as per PMLA 2002)",
		"The maximum amount for which a single money order may be issued shall not exceed ten thousand rupees",
		"The amount or value of money order unpaid beyond three years from the date of booking shall be forfeited",
		"It now covers employees of Central & State Governments",
		"The prime objective of the scheme is to provide insurance cover to the rural public in general",
		"Whole Life Assurance (Suraksha): entry age 19-55 years",
		"Gram Priya is the ten-year rural money-back policy",
		"Insurance boundary: premium, maturity payment and bonus depend on the named PLI/RPLI policy",
		"Philately is the collection and study of Postage stamps.",
		"Bulk customer is eligible for credit facility provided he enters in to an agreement with the Department.",
	} {
		if !strings.Contains(text, requiredText) {
			t.Fatalf("expected current first-party source text %q", requiredText)
		}
	}

	for heading, marker := range map[string]string{
		"Domestic Tariff":                              "\n\nDomestic Tariff\n\nThe following rates of postage",
		"International Letter":                         "\n\nInternational Letter\n\nIndia Post provides",
		"Domestic Money Order":                         "\n\nDomestic Money Order\n\n(1) Money order",
		"Postal Life Insurance":                        "\n\nPostal Life Insurance\n\nPostal Life Insurance (PLI) was introduced",
		"Rural Postal Life Insurance (RPLI)":           "\n\nRural Postal Life Insurance (RPLI)\n\nRural Postal Life Insurance (RPLI) was introduced",
		"Current PLI scheme panel":                     "\n\nCurrent PLI scheme panel — page last reviewed 12 August 2026",
		"Current RPLI scheme panel":                    "\n\nCurrent RPLI scheme panel — page last reviewed 12 August 2026",
		"SPARSH/Philately":                             "\n\nSPARSH/Philately\n\nDeen Dayal SPARSH Yojana",
		"Overview of Book Now Pay Later (BNPL Scheme)": "\n\nOverview of Book Now Pay Later (BNPL Scheme)\n\nBulk customer is eligible",
	} {
		if count := strings.Count(text, marker); count != 1 {
			t.Fatalf("expected one structural source presentation of %q, got %d", heading, count)
		}
	}

	for _, assistantMarker := range []string{"How to study this full chapter", "Study every service through one sequence", "Do not answer", "source-governed curriculum"} {
		if strings.Contains(text, assistantMarker) {
			t.Fatalf("found assistant-authored substitute text %q in the source batch", assistantMarker)
		}
	}
}
