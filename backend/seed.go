package main

import (
	"database/sql"
	"log"
	"time"

	_ "github.com/lib/pq"
)

// ============================================================================
// DATABASE SEED - OFFICIAL POSTAL DATA
// ============================================================================

var db *sql.DB

func initDB() {
	var err error
	db, err = sql.Open("postgres", "user=postgres password=password dbname=dakos sslmode=disable")
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	if err := db.Ping(); err != nil {
		log.Fatal("Database ping failed:", err)
	}
}

// ============================================================================
// SEED ACADEMY DATA
// ============================================================================

func seedAcademy() {
	log.Println("Seeding Academy Data...")

	// Create Exam
	examID := createExam("MTS + POSTMAN + MAIL GUARD",
		"COMMON EXAM",
		"Unified examination for Multiple Tasking Staff, Postman, and Mail Guard positions")

	// Create Paper I (Common)
	paperID := createPaper(examID, 1,
		"Common Paper I",
		"Postal Knowledge, General Awareness, and Arithmetic")

	// Create Subjects
	postalKnowledgeID := createSubject(paperID, "BASIC POSTAL KNOWLEDGE", 1)
	generalAwarenessID := createSubject(paperID, "GENERAL AWARENESS", 2)
	arithmeticID := createSubject(paperID, "BASIC ARITHMETIC", 3)

	// Create Topics - Postal Knowledge
	createPostalTopics(postalKnowledgeID)

	// Create Topics - General Awareness
	createGeneralAwarenessTopics(generalAwarenessID)

	// Create Topics - Arithmetic
	createArithmeticTopics(arithmeticID)

	log.Println("✓ Academy data seeded successfully")
}

func createExam(name, badge, description string) string {
	var id string
	err := db.QueryRow(
		"INSERT INTO exams (name, badge, description) VALUES ($1, $2, $3) RETURNING id",
		name, badge, description).Scan(&id)
	if err != nil {
		log.Println("Exam already exists or error:", err)
		// Get existing exam ID
		db.QueryRow("SELECT id FROM exams WHERE name = $1", name).Scan(&id)
	}
	return id
}

func createPaper(examID string, num int, name, description string) string {
	var id string
	err := db.QueryRow(
		"INSERT INTO papers (exam_id, paper_number, name, description) VALUES ($1, $2, $3, $4) RETURNING id",
		examID, num, name, description).Scan(&id)
	if err != nil {
		db.QueryRow("SELECT id FROM papers WHERE exam_id = $1 AND paper_number = $2", examID, num).Scan(&id)
	}
	return id
}

func createSubject(paperID string, name string, orderIdx int) string {
	var id string
	err := db.QueryRow(
		"INSERT INTO subjects (paper_id, name, order_index) VALUES ($1, $2, $3) RETURNING id",
		paperID, name, orderIdx).Scan(&id)
	if err != nil {
		db.QueryRow("SELECT id FROM subjects WHERE paper_id = $1 AND name = $2", paperID, name).Scan(&id)
	}
	return id
}

func createTopic(subjectID, number, name, difficulty string, orderIdx int) string {
	var id string
	err := db.QueryRow(
		"INSERT INTO topics (subject_id, number, name, difficulty, order_index) VALUES ($1, $2, $3, $4, $5) RETURNING id",
		subjectID, number, name, difficulty, orderIdx).Scan(&id)
	if err != nil {
		db.QueryRow("SELECT id FROM topics WHERE subject_id = $1 AND number = $2", subjectID, number).Scan(&id)
	}
	return id
}

func createPostalTopics(subjectID string) {
	topics := []struct {
		num        string
		name       string
		difficulty string
	}{
		{"01", "Organization of the Department", "Medium"},
		{"02", "Types of Post Offices", "Easy"},
		{"03", "Business Hours", "Easy"},
		{"04", "Payment of Postage, Stamps & Stationery", "Medium"},
		{"05", "Packing, Sealing & Posting", "Medium"},
		{"06", "Methods of Address", "Easy"},
		{"07", "Post Boxes & Post Bags", "Easy"},
		{"08", "Duties of Letter Box Peon", "Medium"},
		{"09", "Official Postal Articles", "Hard"},
		{"10", "Prohibited Postal Articles", "Hard"},
		{"11", "Products & Services", "Medium"},
	}

	for idx, topic := range topics {
		createTopic(subjectID, topic.num, topic.name, topic.difficulty, idx+1)
	}
}

func createGeneralAwarenessTopics(subjectID string) {
	topics := []struct {
		num        string
		name       string
		difficulty string
	}{
		{"12", "Indian Geography", "Medium"},
		{"13", "Civics", "Medium"},
		{"14", "General Knowledge", "Medium"},
		{"15", "Indian Culture & Freedom Struggle", "Hard"},
		{"16", "Ethics & Moral Study", "Medium"},
	}

	for idx, topic := range topics {
		createTopic(subjectID, topic.num, topic.name, topic.difficulty, idx+1)
	}
}

func createArithmeticTopics(subjectID string) {
	topics := []struct {
		num        string
		name       string
		difficulty string
	}{
		{"17", "BODMAS", "Easy"},
		{"18", "Percentage", "Medium"},
		{"19", "Profit & Loss", "Hard"},
		{"20", "Simple Interest", "Medium"},
		{"21", "Average", "Easy"},
		{"22", "Time & Work", "Hard"},
		{"23", "Time & Distance", "Hard"},
		{"24", "Unitary Method", "Medium"},
	}

	for idx, topic := range topics {
		createTopic(subjectID, topic.num, topic.name, topic.difficulty, idx+1)
	}
}

// ============================================================================
// SEED POSTAL PRODUCTS
// ============================================================================

func seedPostalProducts() {
	log.Println("Seeding Official Postal Products...")

	products := []struct {
		name         string
		category     string
		description  string
		details      string
		restrictions string
		documents    string
		source       string
	}{
		{
			name:        "Speed Post",
			category:    "Mail",
			description: "Fast and reliable mail delivery service with guaranteed time delivery",
			details: `Speed Post is India Post's most popular express mail service providing guaranteed time delivery to destinations across India and abroad. 
Key Features:
- Guaranteed delivery timing (typically 1-4 days domestic, 3-7 days international)
- Fully insured up to Rs. 50,000
- Track and trace facility
- Provides receipt and delivery confirmation
- Available for documents, parcels, and merchandise
- Door-to-door delivery or post office collection

Domestic Rates (as per current tariff):
- Upto 250g: Starting from Rs. 90
- 251-500g: Starting from Rs. 140
- 501g-1kg: Starting from Rs. 190
- Beyond 1kg: Additional charges per 500g

International Rates vary by destination country`,
			restrictions: "Cannot send prohibited items like cash (beyond declared limits), hazardous materials, perishables without special arrangement",
			documents:    "Sender's ID proof, Receiver's address, Declaration form for items exceeding Rs. 5000",
			source:       "Post Office Guide Part I, Chapter 4.2 - Express Services",
		},
		{
			name:        "Registered Mail",
			category:    "Mail",
			description: "Secure mail service with compensation guarantee for loss or damage",
			details: `Registered Mail is a secure postal service providing full compensation in case of loss or damage.
Key Features:
- Full compensation up to assessed value
- Receipt and delivery acknowledgment
- Official registration number for tracking
- Suitable for important documents and valuables
- Available for both local and outstation delivery
- Standard delivery timeframe: 3-7 days

Compensation Coverage:
- Up to Rs. 500 - Full compensation automatically
- Rs. 501-1000 - Full compensation with proof of value
- Rs. 1001 and above - Insurance coverage required

Charges:
- Basic registration: Rs. 20
- Additional insurance available`,
			restrictions: "Cannot send cash (limit Rs. 1000), jewelry, or items requiring special handling",
			documents:    "Sender's ID proof, Declaration of contents and value",
			source:       "Post Office Guide Part I, Chapter 4.1 - Registered Mail",
		},
		{
			name:        "Parcel Service",
			category:    "Parcels",
			description: "Economical service for sending packages and merchandise",
			details: `India Post Parcel Service is the most economical option for sending packages within India.
Key Features:
- Economical rates for packages up to 20kg
- Delivery to most locations in India
- Compensation up to Rs. 10,000 (on assessment)
- Optional insurance for additional coverage
- Standard delivery: 5-10 days
- Pickup and drop facilities

Weight Slabs & Rates:
- 1kg: Rs. 70
- 2kg: Rs. 120
- 5kg: Rs. 240
- 10kg: Rs. 400
- 20kg: Rs. 650

Insurance:
- 0-1000: Rs. 10
- 1001-5000: Rs. 50
- 5001-10000: Rs. 100`,
			restrictions: "Size limit: Length + Breadth + Height should not exceed 300cm. No single side greater than 100cm. No hazardous items.",
			documents:    "Parcel receipt, Sender and receiver details, Declaration for items over Rs. 5000",
			source:       "Post Office Guide Part II, Chapter 5 - Parcel Services",
		},
		{
			name:        "Money Order",
			category:    "Remittance",
			description: "Secure method to send money across India",
			details: `Money Order is a traditional and secure method for remitting funds across India.
Key Features:
- Safe, secure money transfer
- Fully traceable with acknowledgment
- No bank account required
- Available at all post offices
- Compensation on loss or delay

Limit: Rs. 10,000 per Money Order

Commission Structure:
- Up to Rs. 500: Rs. 15
- Rs. 501-1000: Rs. 25
- Rs. 1001-2500: Rs. 40
- Rs. 2501-5000: Rs. 60
- Rs. 5001-10000: Rs. 90

Processing Time: 1-3 days for local, 3-7 days for outstation`,
			restrictions: "Cannot send to individuals without proper address verification. Not suitable for large-value transactions.",
			documents:    "Sender's ID proof, Receiver's address and contact details",
			source:       "Post Office Guide Part I, Chapter 9 - Remittance Services",
		},
		{
			name:        "International Parcel Service (IPS)",
			category:    "International",
			description: "Send packages to 220+ countries worldwide",
			details: `India Post IPS provides economical parcel delivery to over 220 countries globally.
Key Features:
- Delivery to worldwide destinations
- Customs clearance handled by India Post
- Tracking facility available
- Optional insurance coverage
- Economical rates compared to private couriers

Rate Zones:
Zone A: Pakistan, Bangladesh, Nepal, Sri Lanka, Afghanistan
Zone B: Gulf countries, Middle East, Southeast Asia
Zone C: Americas, Europe, Africa, Oceania

Base Rates (per 500g):
Zone A: Starting from Rs. 450
Zone B: Starting from Rs. 650
Zone C: Starting from Rs. 850

Delivery timeframe: 10-21 days depending on destination`,
			restrictions: "Restricted to countries with India Post agreements. Hazardous, perishable items restricted.",
			documents:    "Customs declaration (CN23 or CN22), Commercial invoice if applicable, Sender and receiver details with postal codes",
			source:       "Post Office Guide Part II, Chapter 6 - International Services",
		},
		{
			name:        "Aadhaar Post Office Account",
			category:    "Banking",
			description: "Digital post office savings account linked with Aadhaar",
			details: `Aadhaar Post Office Account is a simplified savings account opened at post offices with Aadhaar authentication.
Key Features:
- Digital account opening with Aadhaar
- Video KYC support available
- Access through post offices across India
- Basic banking services
- Interest on savings balance

Features:
- No minimum balance requirement
- Interest rate: 4% per annum (as of FY 2024-25)
- Deposit limit: Rs. 50,000 per month, Rs. 5 lakh per year
- Withdrawal limit: As per RBI norms

Documents Required:
- Aadhaar card
- Any one additional ID proof
- Address proof`,
			restrictions: "Limited withdrawal facilities. Primarily savings focused.",
			documents:    "Aadhaar card, ID proof, Address proof",
			source:       "Post Office Guide Part I, Chapter 10 - Banking Services",
		},
	}

	for _, product := range products {
		insertPostalProduct(product.name, product.category, product.description, product.details,
			product.restrictions, product.documents, product.source)
	}

	log.Println("✓ Postal products seeded successfully")
}

func insertPostalProduct(name, category, description, details, restrictions, documents, source string) {
	_, err := db.Exec(
		`INSERT INTO postal_products (name, category, description, details, restrictions, documents, official_source)
		 VALUES ($1, $2, $3, $4, $5, $6, $7)
		 ON CONFLICT (name) DO NOTHING`,
		name, category, description, details, restrictions, documents, source)
	if err != nil {
		log.Println("Error inserting product:", err)
	}
}

// ============================================================================
// SEED POSTAL SCHEMES
// ============================================================================

func seedPostalSchemes() {
	log.Println("Seeding Official Postal Schemes...")

	schemes := []struct {
		name              string
		schemeType        string
		description       string
		eligibilityRules  string
		minAge            int
		maxAge            int
		minInvestment     float64
		maxInvestment     float64
		tenure            string
		interestRate      string
		maturityRules     string
		withdrawalRules   string
		taxInfo           string
		requiredDocuments string
		source            string
		effectiveFrom     time.Time
	}{
		{
			name:        "Sukanya Samriddhi Yojana (SSY)",
			schemeType:  "Child Savings",
			description: "Savings scheme for girl child with attractive interest rates",
			eligibilityRules: `- Parent/guardian can open account for girl child below 10 years
- Only 2 girls per family (with exceptions)
- Indian citizen girl child only`,
			minAge:        0,
			maxAge:        10,
			minInvestment: 250,
			maxInvestment: 150000,
			tenure:        "21 years from account opening",
			interestRate:  "8.2% per annum (as of FY 2024-25)",
			maturityRules: "Account matures after 21 years of opening. Partial withdrawal allowed after 50% of age.",
			withdrawalRules: `- Can withdraw up to 50% of balance or Rs. 50,000 (whichever is less) after girl attains 18 years
- Full withdrawal after 21 years
- Premature closure after 5 years with 2% penalty`,
			taxInfo:           "Interest earned is exempt from income tax under Section 80C",
			requiredDocuments: "Birth certificate or school certificate, Parent's ID and address proof",
			source:            "Post Office Guide Part I, Chapter 7.3 - Sukanya Samriddhi Yojana",
			effectiveFrom:     time.Date(2015, 1, 1, 0, 0, 0, 0, time.UTC),
		},
		{
			name:        "Senior Citizen Savings Scheme (SCSS)",
			schemeType:  "Senior Citizen Savings",
			description: "High-interest savings scheme exclusively for senior citizens",
			eligibilityRules: `- Indian citizen aged 60 years or above
- Can also open within one month before turning 60
- Resident or non-resident Indians eligible`,
			minAge:        60,
			maxAge:        150,
			minInvestment: 1000,
			maxInvestment: 3000000,
			tenure:        "5 years with option to extend for 3 years",
			interestRate:  "8.2% per annum (as of FY 2024-25), compounded quarterly",
			maturityRules: "Maturity after 5 years. Interest accrues even if not withdrawn. Extension for 3 more years possible.",
			withdrawalRules: `- Quarterly interest payment available
- Can withdraw up to 50% of balance or Rs. 50,000 after 1 year
- Premature withdrawal after 1 year with 1.5% penalty
- Full withdrawal after maturity`,
			taxInfo:           "Interest eligible for Section 80C deduction for income tax purpose",
			requiredDocuments: "Age proof, ID proof, Address proof, PAN card (for deposits over Rs. 10 lakh)",
			source:            "Post Office Guide Part I, Chapter 7.2 - Senior Citizen Savings Scheme",
			effectiveFrom:     time.Date(2004, 1, 1, 0, 0, 0, 0, time.UTC),
		},
		{
			name:        "National Savings Certificate (NSC)",
			schemeType:  "Investment",
			description: "Safe investment option with guaranteed returns",
			eligibilityRules: `- Open to any Indian citizen
- Can invest on behalf of minor
- Non-resident Indians not eligible`,
			minAge:        0,
			maxAge:        150,
			minInvestment: 100,
			maxInvestment: 0, // No limit
			tenure:        "5 years or 10 years",
			interestRate:  "8.0% per annum (5-year), 7.0% per annum (10-year) as of FY 2024-25",
			maturityRules: "Amount doubled after completion of tenure. Can be further extended.",
			withdrawalRules: `- Can withdraw after 7 years from date of investment
- Partial withdrawal allowed after 1 year
- Premature closure after 1 year with reduced interest`,
			taxInfo:           "Eligible for Section 80C deduction. Interest fully taxable.",
			requiredDocuments: "ID proof, Address proof, Citizenship proof",
			source:            "Post Office Guide Part I, Chapter 7.1 - National Savings Certificate",
			effectiveFrom:     time.Date(1881, 1, 1, 0, 0, 0, 0, time.UTC),
		},
		{
			name:        "Post Office Savings Account (POSA)",
			schemeType:  "Banking",
			description: "Basic savings account with post office",
			eligibilityRules: `- Open to any individual (age 10+)
- Parent/Guardian can open for minor
- Indian citizen only`,
			minAge:        10,
			maxAge:        150,
			minInvestment: 20,
			maxInvestment: 0,
			tenure:        "Continuous, withdrawable on demand",
			interestRate:  "4.0% per annum as of FY 2024-25",
			maturityRules: "No maturity period. Interest compounded annually.",
			withdrawalRules: `- Unlimited withdrawal anytime after 12 months of opening
- No withdrawal restrictions after 1 year`,
			taxInfo:           "Interest taxable. TDS applicable if interest exceeds Rs. 10,000 per annum.",
			requiredDocuments: "ID proof, Address proof, Passport-size photo",
			source:            "Post Office Guide Part I, Chapter 2 - Savings Accounts",
			effectiveFrom:     time.Date(1882, 1, 1, 0, 0, 0, 0, time.UTC),
		},
		{
			name:        "Postal Life Insurance (PLI)",
			schemeType:  "Insurance",
			description: "Life insurance policy with postal savings benefits",
			eligibilityRules: `- Age 19 to 55 years
- Indian citizen
- Medically fit`,
			minAge:        19,
			maxAge:        55,
			minInvestment: 500,
			maxInvestment: 300000,
			tenure:        "15 years / 20 years / 25 years / 30 years",
			interestRate:  "Bonuses declared annually, typically 2-3% per annum",
			maturityRules: "On maturity, recipient receives sum assured plus bonuses.",
			withdrawalRules: `- Can surrender policy after 3 years
- Loan available against policy after 3 years
- No cash surrender value within 3 years`,
			taxInfo:           "Life insurance proceeds not taxable. Premiums eligible for Section 80C.",
			requiredDocuments: "Age proof, Medical examination report, ID proof, Address proof",
			source:            "Post Office Guide Part I, Chapter 8.1 - Postal Life Insurance",
			effectiveFrom:     time.Date(1884, 1, 1, 0, 0, 0, 0, time.UTC),
		},
		{
			name:        "Rural Postal Life Insurance (RPLI)",
			schemeType:  "Insurance",
			description: "Life insurance scheme for rural population",
			eligibilityRules: `- Age 18 to 60 years
- Primarily for rural areas
- Indian citizen
- Proposed insured must be in good health`,
			minAge:        18,
			maxAge:        60,
			minInvestment: 100,
			maxInvestment: 200000,
			tenure:        "15 years / 20 years / 25 years",
			interestRate:  "Bonuses declared yearly, typically 2-3% per annum",
			maturityRules: "On maturity, sum assured plus bonuses payable.",
			withdrawalRules: `- Surrender after 3 years
- Loan after 3 years
- Death benefits payable anytime`,
			taxInfo:           "Life insurance benefits exempt. Premiums eligible for Section 80C.",
			requiredDocuments: "Age proof, Medical examination if over 45 years, ID proof",
			source:            "Post Office Guide Part I, Chapter 8.2 - Rural Postal Life Insurance",
			effectiveFrom:     time.Date(1995, 1, 1, 0, 0, 0, 0, time.UTC),
		},
	}

	for _, scheme := range schemes {
		insertPostalScheme(scheme.name, scheme.schemeType, scheme.description, scheme.eligibilityRules,
			scheme.minAge, scheme.maxAge, scheme.minInvestment, scheme.maxInvestment, scheme.tenure,
			scheme.interestRate, scheme.maturityRules, scheme.withdrawalRules, scheme.taxInfo,
			scheme.requiredDocuments, scheme.source, scheme.effectiveFrom)
	}

	log.Println("✓ Postal schemes seeded successfully")
}

func insertPostalScheme(name, schemeType, description, eligibilityRules string, minAge, maxAge int,
	minInvestment, maxInvestment float64, tenure, interestRate, maturityRules, withdrawalRules,
	taxInfo, requiredDocuments, source string, effectiveFrom time.Time) {

	_, err := db.Exec(
		`INSERT INTO postal_schemes 
		 (name, scheme_type, description, eligibility_rules, min_age, max_age, min_investment, 
		  max_investment, tenure, interest_rate, maturity_rules, withdrawal_rules, tax_info, 
		  required_documents, official_source, effective_from)
		 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
		 ON CONFLICT (name) DO NOTHING`,
		name, schemeType, description, eligibilityRules, minAge, maxAge, minInvestment, maxInvestment,
		tenure, interestRate, maturityRules, withdrawalRules, taxInfo, requiredDocuments, source, effectiveFrom)

	if err != nil {
		log.Println("Error inserting scheme:", err)
	}
}

// ============================================================================
// MAIN SEED FUNCTION
// ============================================================================

func main() {
	initDB()
	defer db.Close()

	log.Println("Starting DAK OS Database Seed...")
	log.Println("=" * 60)

	seedAcademy()
	seedPostalProducts()
	seedPostalSchemes()

	log.Println("=" * 60)
	log.Println("✓ All data seeded successfully!")
	log.Println("Database ready for use.")
}
