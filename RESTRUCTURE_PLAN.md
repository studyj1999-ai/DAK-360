# DAK OS Frontend Restructure Plan

## Executive Summary

**Goal**: Rebuild the information architecture and user workflows while preserving all existing premium UI components, animations, and visual identity.

**Principle**: KEEP the beauty, REBUILD the structure.

---

## Phase 1: Component Audit & Preservation

### ✅ PRESERVE These Components (Already Excellent)

**Layout & Navigation**
- `Header` with logo, search, notifications, role selector
- `Sidebar` navigation (6 main sections)
- `BoutiqueLanding` (premium first-visit experience)
- `DakOSLanding` (product tour)
- Mobile responsive drawer navigation

**UI Components (shadcn/ui + custom)**
- Cards, Buttons, Badges, Progress bars
- Accordion (for syllabus/topics)
- Tabs, Modals, Dropdowns
- All 38 UI components from shadcn

**Animations & Effects**
- Framer Motion page transitions
- Card hover effects
- Gradient backgrounds (`dak-gradient`, `dak-glow-primary`)
- Smooth scrolling
- Loading states

**Styling**
- India Post red-orange theme (Tailwind CSS 4)
- Dark mode support
- Responsive grid system
- Typography system

**Core Features to Preserve**
- `DakAssistant` (AI chat interface)
- Premium typography
- Dashboard metrics display
- Role-based access control

---

## Phase 2: Information Architecture Rebuild

### Current Navigation (6 Sections)
```
Dashboard → Page.tsx renders activeSection state
Academy → AcademyWorkspace (contains exam, learning, materials, tutor, analytics)
Office → OfficeWorkspace (SOP, forms, IT help)
Business → BusinessWorkspace (advisory, products, financial, claims, calculators)
Citizen → CitizenWorkspace (track, find PO, services, schemes, help)
DAK AI → DakAssistant (AI chat)
```

### New Navigation (Same 6, Reorganized)

```
1. DASHBOARD (homepage, onboarding, quick actions)
2. ACADEMY (exams, study materials, PYQ, syllabus)
3. OFFICE (operations, SOP, forms, IT help)
4. BUSINESS (products, advisor, calculators, FAQs)
5. CITIZEN (track, find, services, schemes, help)
6. DAK AI (ask, Q&A, search, assistants)
```

---

## Phase 3: Academy Restructure (CRITICAL)

### Current Academy Structure
```
AcademyWorkspace
├── ExamIntelligence (all exams, PYQs mixed)
├── LearningEngine (flashcards, weak topics)
├── StudyMaterials (topic list, not topic pages)
├── ExamTutor
└── AnalyticsEngine
```

### New Academy Structure

```
AcademyHome (category selector)
├── Common Exam (MTS + POSTMAN + MAIL GUARD)
│   ├── Syllabus (topics list)
│   ├── Study Materials (topics with independent study pages)
│   ├── PYQ (questions organized by topic)
│   └── Mock Tests
│
├── MTS (specialized content)
├── POSTMAN / MAIL GUARD (specialized content)
└── Other Exams

### Each Exam Landing
├── Syllabus (vertical topic list with sections)
├── Study Materials (topic selector)
├── PYQ (by topic)
├── Mock Tests
├── Progress & Analytics

### Study Materials Flow
Syllabus Page (topics list)
    ↓
Click Topic 01
    ↓
StudyTopicPage (dedicated page for one topic)
    ├── Introduction
    ├── Key Concepts
    ├── Detailed Explanation
    ├── Examples
    ├── Important Points
    ├── Common Confusions
    ├── Related PYQs
    ├── Quick Revision
    └── ← Back to Syllabus
    ↓
Click Topic 02
    ↓
(Repeat for next topic)

**KEY**: No "Next Topic" button, no automatic progression, no continuous scroll.
Each topic is a standalone chapter, like a textbook.
User manually returns and selects next topic.
```

---

## Phase 4: Backend API Migration Plan

### New Data APIs to Create (Go Backend)

```go
// ACADEMY ENDPOINTS
GET /api/v1/academy/exams              // All exams
GET /api/v1/academy/exams/:id          // Exam details (MTS, Postman, etc.)
GET /api/v1/academy/exams/:id/syllabus // Exam syllabus with topics
GET /api/v1/academy/topics/:id         // Study material for one topic
GET /api/v1/academy/topics/:id/pyq     // PYQs for one topic
POST /api/v1/academy/topics/:id/bookmark // Bookmark a topic
GET /api/v1/academy/pyq                // All PYQs
GET /api/v1/academy/pyq/by-topic/:id   // PYQs organized by topic

// KNOWLEDGE BASE ENDPOINTS
GET /api/v1/knowledge/documents        // All knowledge documents
GET /api/v1/knowledge/documents/:id    // Document details (PDF metadata)
GET /api/v1/knowledge/chapters/:id     // Chapter from document
GET /api/v1/knowledge/sections/:id     // Section from chapter
POST /api/v1/knowledge/search          // Full-text search across knowledge base

// OFFICE ENDPOINTS
GET /api/v1/office/operations          // Operational procedures
GET /api/v1/office/sop/:id             // Standard Operating Procedure
GET /api/v1/office/forms               // Available forms
GET /api/v1/office/forms/:id           // Form details + download link
GET /api/v1/office/it-systems          // IT system help (Finacle, SAP, etc.)

// BUSINESS ENDPOINTS
GET /api/v1/business/products          // Postal products
GET /api/v1/business/advisor           // Customer advisor (scheme matching)
GET /api/v1/business/calculators       // Available calculators
POST /api/v1/business/advisor/recommend // Get scheme recommendations

// CITIZEN ENDPOINTS
GET /api/v1/citizen/services           // Postal services for citizens
GET /api/v1/citizen/find-po            // Find post office by location
GET /api/v1/citizen/track              // Track shipment
GET /api/v1/citizen/schemes            // Available schemes

// GLOBAL SEARCH
POST /api/v1/search/global             // Search across all sections
```

---

## Phase 5: Study Materials — Digital Textbook

### Topic Page Structure

```tsx
StudyTopicPage
├── Header
│   ├── ← Back to Syllabus
│   ├── Topic Title
│   └── Topic Number
├── Content
│   ├── Introduction
│   ├── Key Concepts
│   ├── Detailed Explanation (with examples)
│   ├── Visual Elements (tables, diagrams)
│   ├── Important Points (exam focus)
│   ├── Common Confusions (clarifications)
│   ├── Related PYQs (preview, link to full PYQ page)
│   └── Quick Revision (summary)
└── Source Citation
    ├── Official Source
    ├── Document
    ├── Chapter
    ├── Page
    └── [ View PDF ]
```

### Key Rules
- **Vertical scroll OK** within one topic (it's a chapter)
- **NO horizontal scroll** (not a carousel)
- **NO "Next Topic" button** at bottom
- **Manual navigation only** — back to syllabus, then click next topic
- **Dedicated URL** — `/academy/exams/:examId/materials/:topicId`
- **Bookmarkable** — users can save and return to exact topic
- **Mobile-friendly** — use collapsible sections if needed

---

## Phase 6: PYQ Restructure

### Current
```
PYQ by year (2025, 2024, 2023...)
```

### New
```
PYQ by topic (under Syllabus)
├── Organization of the Department
│   ├── Question 1 (Exam: MTS, Year: 2024)
│   ├── Question 2 (Exam: Postman, Year: 2023)
│   └── Question 3
├── Types of Post Offices
│   └── Questions...
└── ...

Each question shows:
├���─ Question text
├── Options (A, B, C, D)
├── Correct answer (when revealed)
├── Explanation
├── Topic link
├── Exam type
├── Year
├── Source reference
├── Bookmark button
└── Practice mode
```

---

## Phase 7: Office Workspace

### New Structure

```
OfficeHome (feature selector)
├── Operations
│   └── Operational procedures & guidelines
├── SOP & Rules
│   └── Searchable standard operating procedures
├── Forms & Documents
│   ├── Official forms (searchable, downloadable)
│   ├── Postal manuals (searchable)
│   └── Circulars & notifications
└── IT Help
    ├── Finacle
    ├── SAP
    ├── DOP IT 2.0
    ├── UIDAI/Aadhaar
    └── Troubleshooting
```

---

## Phase 8: Business Workspace

### New Structure

```
BusinessHome (feature selector)
├── Products & Services
│   └── All 12 postal products with details
├── Customer Advisor
│   └── Guided decision tree (not "pick a product")
│   ├── Investment → schemes
│   ├── Monthly Income → schemes
│   ├── Insurance → schemes
│   ├── Parcel → services
│   ��── Money Transfer → services
│   └── Child Savings → schemes
├── Calculators
│   ├── RD calculator
│   ├── TD calculator
│   ├── MIS calculator
│   ├── etc.
└── FAQs
    └── Common questions by category
```

---

## Phase 9: Citizen Workspace

### New Structure

```
CitizenHome (feature selector)
├── Track
│   └── Track shipment/letter by RR number
├── Find Post Office
│   └── Find by location or pincode
├── Postal Services
│   ├── Speed post
│   ├── Registered mail
│   ├── Parcel
│   └── Money orders
├── Schemes
│   ├── Savings schemes
│   ├── Insurance schemes
│   └── Investment options
└── Help
    └── FAQ + contact info
```

---

## Phase 10: Global Search

### Implementation

```tsx
GlobalSearch Component
├── Search input (always visible in header)
├── Trigger: Click search icon or Cmd+K
├── Modal overlay with results
└── Results grouped by section
    ├── Academy (topics, exams, PYQs)
    ├── Office (procedures, forms, rules)
    ├── Business (products, schemes, calculators)
    ├── Citizen (services, FAQs)
    ├── Knowledge Base (documents, sections)
    └── DAK AI (AI response)

Example query: "registered article"
Results:
├── ACADEMY - 3 topics found
├── OFFICE - 5 procedures found
├── BUSINESS - 2 services found
├── KNOWLEDGE BASE - 4 sources found
├── PYQ - 8 questions found
└── ASK DAK - Get AI response
```

---

## Phase 11: DAK AI Restructure

### Use Cases

```
Ask DAK (free-form question)
    ↓
Search structured knowledge base
    ↓
Retrieve official documents
    ↓
Use RAG to generate answer
    ↓
Show source citation

Example:
Q: "What are the duties of a letter box peon?"
A: [AI-generated answer] from Postal Manual Vol. V, Chapter 3, Page 42
```

### AI Assistants

```
1. Academy Tutor
   - Answer syllabus questions
   - Explain topics
   - Provide exam tips

2. Office Assistant
   - Explain procedures
   - Help with SOP questions

3. Citizen Assistant
   - Explain services
   - Help with scheme selection

4. Business Advisor
   - Recommend schemes
   - Explain products
```

---

## Phase 12: Implementation Timeline

### Sprint 1: Foundation (Week 1-2)
- [x] Create branch `restructure/frontend-minimal`
- [ ] Audit and document all reusable components
- [ ] Update Next.js config to support new routing
- [ ] Create core layout/navigation components

### Sprint 2: Academy (Week 3-4)
- [ ] Implement new Academy navigation
- [ ] Create StudyTopicPage component
- [ ] Create SyllabusPage with vertical topic list
- [ ] Connect to backend API (fetch syllabus, topics)

### Sprint 3: Backend APIs (Week 5-6)
- [ ] Create Academy data APIs in Go
- [ ] Create Office data APIs
- [ ] Create Business data APIs
- [ ] Create Citizen data APIs

### Sprint 4: Study Materials (Week 7-8)
- [ ] Implement independent topic pages
- [ ] Connect PYQ to topics
- [ ] Create related PYQ section
- [ ] Test on mobile

### Sprint 5: Knowledge Base (Week 9-10)
- [ ] Implement document storage APIs
- [ ] Create knowledge search
- [ ] Add source traceability
- [ ] Implement document viewer

### Sprint 6: Global Features (Week 11-12)
- [ ] Implement global search
- [ ] Add bookmarks
- [ ] Reorganize Office/Business/Citizen
- [ ] Mobile testing + optimization

### Sprint 7: DAK AI (Week 13-14)
- [ ] Integrate structured knowledge base with AI
- [ ] Implement RAG with source citations
- [ ] Create AI assistants
- [ ] Test AI responses

### Sprint 8: Polish (Week 15-16)
- [ ] Visual design review
- [ ] Animation optimization
- [ ] Mobile responsiveness
- [ ] Performance optimization
- [ ] Deploy to Vercel

---

## Phase 13: Files to Delete

### Remove Redundant Code
```
src/components/dakos/StudyMaterials.tsx → replace with StudyTopicPage
src/components/dakos/ExamIntelligence.tsx → replace with AcademyHome + topic pages
src/components/dakos/LearningEngine.tsx → merge into Academy tutor
src/components/dakos/ExamTutor.tsx → merge into DAK AI
```

### Keep
```
src/components/dakos/DakAssistant.tsx → keep (core AI)
src/components/dakos/AcademyWorkspace.tsx → restructure
src/components/dakos/OfficeWorkspace.tsx → restructure
src/components/dakos/BusinessWorkspace.tsx → restructure
src/components/dakos/CitizenWorkspace.tsx → restructure
src/components/ui/* → keep all
src/data/* → migrate to backend, remove frontend hardcoding
```

---

## Phase 14: Deployment Strategy

### No Breaking Changes
1. Backend (Go) remains unchanged — 13 existing endpoints continue working
2. New APIs added incrementally without replacing old ones
3. Vercel rewrites still proxy `/api/v1/*` to Render
4. Docker image unchanged

### Database Changes (Backend)
```sql
-- New tables (non-breaking, additive only)
CREATE TABLE exams (...)
CREATE TABLE topics (...)
CREATE TABLE pyq (...)
CREATE TABLE knowledge_documents (...)
CREATE TABLE office_procedures (...)
etc.
```

### Frontend Deployment
```
1. Deploy to `restructure/frontend-minimal` branch first
2. Test thoroughly on staging
3. Merge to main only when ready
4. Vercel auto-deploys from main
5. No downtime, gradual rollout possible
```

---

## Success Criteria

✅ **Backend untouched** — No breaking changes to Go backend or Docker
✅ **Preserve UI** — All existing animations, components, styling preserved
✅ **Better architecture** — Clear separation of Academy, Office, Business, Citizen
✅ **Independent topic pages** — No automatic progression, no continuous scroll
✅ **Source traceability** — Every answer linked to official source
✅ **Global search** — One powerful search across all sections
✅ **Mobile-optimized** — Responsive design for all screen sizes
✅ **Data integrity** — All existing data migrated, nothing lost
✅ **Zero downtime** — Gradual migration, no service interruptions
✅ **Maintainability** — Cleaner codebase, better organized components

---

## Key Principles (Do Not Break)

❌ Do NOT flatten the UI into a basic government portal
❌ Do NOT remove animations and transitions
❌ Do NOT break mobile responsiveness
❌ Do NOT change the Go backend or Docker
❌ Do NOT hardcode data in frontend files
❌ Do NOT allow AI to invent postal rules
❌ Do NOT create automatic topic progression
❌ Do NOT support continuous scrolling in study materials
❌ Do NOT duplicate syllabus across exams

✅ DO preserve premium UI and visual identity
✅ DO keep existing reusable components
✅ DO organize everything around 6 main sections
✅ DO use structured official knowledge base
✅ DO show sources for all answers
✅ DO keep each topic independent
✅ DO support manual navigation
✅ DO test on desktop, tablet, mobile
✅ DO maintain zero-cost deployment

---

**Ready to implement. Next phase: Create new folder structure and placeholder components.**
