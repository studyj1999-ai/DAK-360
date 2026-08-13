# DAK OS Architecture — Official Knowledge System

## Core Principle

**Official Knowledge First**

Every rule, procedure, scheme, service, and policy in DAK OS must:

1. Come from an official source (Department of Posts, India Post, Government documents)
2. Be extracted and stored as structured text in the backend
3. Retain traceability to the original source document
4. Support versioning when rules change
5. Be searchable and accessible via a unified knowledge engine
6. Never be fabricated or assumed

---

## Backend Knowledge Architecture

### Level 1: Official Documents

```
Official PDF
    ↓
Postal Manual Volume I-VII
Post Office Guide Part I & II
Official Scheme Documents
Official Insurance Documents (PLI/RPLI)
Official Circulars
Official Notifications
Official Forms & Rules
Recruitment Guidelines
Other Approved Documents
```

### Level 2: Text Extraction Pipeline

```
Original PDF
    ↓
Text Extraction (pdfplumber, PyPDF2)
    ↓
OCR if Required (Tesseract)
    ↓
Text Cleaning & Normalization
    ↓
Heading/Structure Preservation
    ↓
Page Number Tagging
    ↓
Logical Section Detection
    ↓
Backend Storage (PostgreSQL)
```

### Level 3: Structured Knowledge Storage

```sql
-- Official Documents
CREATE TABLE official_documents (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  document_type VARCHAR(50), -- 'manual', 'guide', 'scheme', 'circular', etc.
  volume VARCHAR(50),
  publication_date DATE,
  effective_date DATE,
  revision_date DATE,
  status VARCHAR(20), -- 'active', 'superseded', 'draft'
  source_url TEXT,
  pdf_url TEXT,
  version VARCHAR(20),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

-- Document Chapters
CREATE TABLE document_chapters (
  id UUID PRIMARY KEY,
  document_id UUID REFERENCES official_documents,
  chapter_number INT,
  title TEXT,
  order_index INT,
  created_at TIMESTAMP
);

-- Document Sections
CREATE TABLE document_sections (
  id UUID PRIMARY KEY,
  chapter_id UUID REFERENCES document_chapters,
  section_number VARCHAR(20),
  title TEXT,
  order_index INT,
  created_at TIMESTAMP
);

-- Extracted Text Chunks
CREATE TABLE text_chunks (
  id UUID PRIMARY KEY,
  document_id UUID REFERENCES official_documents,
  section_id UUID REFERENCES document_sections,
  chunk_type VARCHAR(50), -- 'paragraph', 'table', 'list', 'heading'
  content TEXT NOT NULL,
  page_number INT,
  order_index INT,
  searchable_content TEXT, -- indexed for full-text search
  created_at TIMESTAMP
);

-- Official Rules (Structured from Text)
CREATE TABLE official_rules (
  id UUID PRIMARY KEY,
  rule_type VARCHAR(50), -- 'scheme_eligibility', 'age_requirement', 'investment', etc.
  category VARCHAR(100),
  rule_name TEXT,
  rule_value TEXT, -- can be simple or complex JSON
  condition TEXT,
  source_document_id UUID REFERENCES official_documents,
  source_chunk_id UUID REFERENCES text_chunks,
  source_page_number INT,
  effective_from DATE,
  effective_until DATE,
  status VARCHAR(20), -- 'active', 'superseded', 'pending_verification'
  verification_date DATE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

-- Scheme Rules (Specific Implementation)
CREATE TABLE scheme_rules (
  id UUID PRIMARY KEY,
  scheme_id UUID,
  rule_type VARCHAR(50), -- 'age', 'investment', 'tenure', 'eligibility'
  rule_value JSONB, -- { min: 18, max: 60, condition: "..." }
  source_rule_id UUID REFERENCES official_rules,
  created_at TIMESTAMP
);
```

### Level 4: Unified Search Index

```
Searchable Backend Text
    ↓
Full-Text Search (PostgreSQL)
    ↓
Document
Chapter
Section
Rule
Relevant Text
    ↓
Rank by Relevance
    ↓
Return with Source
```

---

## Core Data Models

### Scheme Intelligence

```go
type Scheme struct {
  ID string
  Name string
  Description string
  SchemeType string // "savings", "insurance", "investment"
  
  EligibilityRules []Rule
  AgeRequirement struct {
    Min int
    Max int
    Source string
  }
  InvestmentLimits struct {
    Min decimal
    Max decimal
    Currency string
    Source string
  }
  Tenure struct {
    Min int
    Max int
    Unit string // "months", "years"
    Source string
  }
  InterestRate struct {
    Value decimal
    CompoundingFrequency string
    EffectiveFrom date
    Source string
  }
  MaturityRules []Rule
  WithdrawalRules []Rule
  TaxInformation string
  RequiredDocuments []string
  ApplicationProcedure string
  
  OfficialSource struct {
    Document string
    Chapter string
    Section string
    Page int
    URL string
  }
  
  VerificationStatus string // "verified", "unverified", "pending"
  LastVerifiedAt time.Time
  CreatedAt time.Time
  UpdatedAt time.Time
}

type Rule struct {
  ID string
  Type string
  Description string
  Condition string
  SourceText string // Original extracted text
  SourceDocument string
  SourcePage int
  EffectiveFrom date
  Status string // "active", "superseded"
}
```

### PLI/RPLI Intelligence

```go
type InsurancePlan struct {
  ID string
  Type string // "PLI", "RPLI"
  Name string
  
  EligibilityCriteria struct {
    Age struct {
      Min int
      Max int
      Source string
    }
    Occupation []string
    LocationRestrictions []string
    OtherConditions []string
  }
  
  PremiumStructure struct {
    Formula string // mathematical formula with source
    BaseAmount decimal
    Table []struct {
      Age int
      Premium decimal
    }
    SourceDocument string
    EffectiveFrom date
  }
  
  CoverageDetails struct {
    MinCoverage decimal
    MaxCoverage decimal
    Benefits []string
    Source string
  }
  
  ClaimProcedure string
  RequiredDocuments []string
  
  OfficialSource struct {
    Document string
    URL string
  }
}
```

### Academy Topic Intelligence

```go
type AcademyTopic struct {
  ID string
  ExamID string
  PaperNumber int
  SubjectID string
  TopicNumber int
  TopicName string
  
  Content struct {
    Introduction string
    KeyConcepts []string
    DetailedExplanation string
    Examples []string
    ImportantPoints []string
    CommonConfusions []string
    QuickRevision string
  }
  
  OfficialSource struct {
    Document string
    Chapter string
    Section string
    Pages []int
    URL string
  }
  
  RelatedPYQs []string // PYQ IDs
  Difficulty string
  CreatedAt time.Time
}

type PYQ struct {
  ID string
  ExamType string // "MTS", "Postman", "MailGuard"
  PaperNumber int
  TopicID string
  
  Question string
  OptionA string
  OptionB string
  OptionC string
  OptionD string
  CorrectOption string
  Explanation string
  
  Year int
  Source string // Exam paper source
  Difficulty string
  CreatedAt time.Time
}
```

### Claim Procedure Intelligence

```go
type ClaimProcedure struct {
  ID string
  ClaimType string // "Mail Loss", "Parcel Loss", "Insurance Claim"
  Product string // Scheme/Service related to this claim
  
  EligibilityCriteria []string
  RequiredDocuments []string
  RequiredForms []string
  
  Steps []struct {
    StepNumber int
    Description string
    Action string
    Timeline string
  }
  
  SubmissionLocation string
  ProcessingTime string
  AppealProcess string
  
  CommonIssues []struct {
    Issue string
    Resolution string
  }
  
  OfficialSource struct {
    Document string
    URL string
  }
}
```

---

## Backend API Endpoints

### Knowledge & Search

```
GET    /api/v1/knowledge/search           Search all knowledge
GET    /api/v1/knowledge/documents        List all documents
GET    /api/v1/knowledge/documents/:id    Document details
GET    /api/v1/knowledge/chapters/:id     Chapter content
GET    /api/v1/knowledge/sections/:id     Section content
```

### Academy

```
GET    /api/v1/academy/exams              All exams
GET    /api/v1/academy/exams/:id          Exam details
GET    /api/v1/academy/exams/:id/papers   Exam papers/parts
GET    /api/v1/academy/exams/:id/subjects Subjects/syllabus
GET    /api/v1/academy/topics/:id         Single topic content
GET    /api/v1/academy/topics/:id/pyq     Related PYQs
GET    /api/v1/academy/pyq                All PYQs
GET    /api/v1/academy/pyq/by-topic/:id   PYQs for topic
```

### Business - Schemes

```
GET    /api/v1/business/schemes           All schemes
GET    /api/v1/business/schemes/:id       Scheme details
POST   /api/v1/business/schemes/find-best Find best scheme for customer
POST   /api/v1/business/schemes/compare   Compare schemes
GET    /api/v1/business/schemes/search    Search schemes
```

### Business - Insurance

```
GET    /api/v1/business/insurance         All insurance plans
GET    /api/v1/business/insurance/:id     Plan details
POST   /api/v1/business/insurance/advisor Insurance advisor
POST   /api/v1/business/insurance/premium Calculate premium
```

### Business - Claims

```
GET    /api/v1/business/claims            Claim types
GET    /api/v1/business/claims/:type      Claim procedure
```

### Business - Services

```
GET    /api/v1/business/services          Postal services
GET    /api/v1/business/services/:id      Service details
```

### Citizen

```
GET    /api/v1/citizen/schemes            Citizen-facing schemes
POST   /api/v1/citizen/schemes/check      Check eligibility
GET    /api/v1/citizen/services           Citizen services
GET    /api/v1/citizen/find-po            Find post offices
GET    /api/v1/citizen/help               Help & FAQs
```

---

## Frontend Integration

### No Hardcoded Rules

✅ **CORRECT**
```typescript
const getEligibleSchemes = async (dob: string) => {
  const response = await fetch('/api/v1/business/schemes/find-best', {
    method: 'POST',
    body: JSON.stringify({ dob })
  });
  return response.json(); // Backend determines eligibility
};
```

❌ **WRONG**
```typescript
const checkEligibility = (age: number) => {
  if (age >= 18 && age <= 60) { // HARDCODED RULE
    return true;
  }
};
```

### Source Display

```typescript
// Response from API includes source
const scheme = await getScheme(schemeId);

console.log(scheme.officialSource);
// {
//   document: "Post Office Guide Part I",
//   chapter: "Schemes",
//   section: "2.3",
//   page: 45,
//   url: "https://..."
// }
```

### UI Display Pattern

```
Result
├── Answer/Information
├── Why (based on verified rules)
└── Source
    ├── Document
    ├── Section
    ├── Page
    └── [View Original]
```

---

## Migration from Frontend to Backend

### Step 1: Audit Existing Frontend Data

Identify all hardcoded data in:
- `src/data/`
- Component `useState` defaults
- Constants

### Step 2: Map to Official Sources

For each hardcoded value, find:
- Official document
- Exact text/section
- Page number
- Effective date

### Step 3: Create Backend Records

Insert into official_rules, schemes, etc. with full traceability.

### Step 4: Update Frontend to Call APIs

Replace local data with API calls.

### Step 5: Preserve in Knowledge Layer

All existing data preserved and searchable.

---

## Quality Assurance

### Before Deploying Any Rule

- [ ] Source document identified
- [ ] Text extracted
- [ ] Official rule mapped
- [ ] Page number recorded
- [ ] Effective date confirmed
- [ ] Verification status marked
- [ ] Source link working

### For Critical Features

- [ ] Manual verification by postal expert
- [ ] Current validity confirmed
- [ ] Superseded rules handled
- [ ] Edge cases tested

---

## Never

❌ Invent eligibility rules
❌ Guess interest rates
❌ Assume age limits
❌ Create fake PYQs
❌ Fabricate claim procedures
❌ Make up document requirements

## Always

✅ Show official source
✅ Link to original document
✅ Mark verification status
✅ Support rule versioning
✅ Test with real procedures
✅ Get expert review for critical features

---

This architecture ensures DAK OS is a trusted, authoritative, traceable system—not a collection of guesses.
