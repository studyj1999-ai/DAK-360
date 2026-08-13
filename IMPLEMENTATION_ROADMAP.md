# DAK OS Implementation Roadmap

## Sprint Structure (4-week sprints)

### Sprint 1-2: Foundation & Audit (Weeks 1-8)

**Goal**: Preserve existing UI, audit components, establish architecture

**Tasks**:
- [ ] Complete component audit (animations, videos, transitions)
- [ ] Document all existing reusable components
- [ ] Set up backend database schema
- [ ] Create API endpoint structure
- [ ] Migrate existing hardcoded data to backend
- [ ] Establish official knowledge layer

**Deliverables**:
- Component inventory with preservation notes
- Database schema (PostgreSQL)
- API skeleton
- Migration scripts for existing data

---

### Sprint 3: Academy Foundation (Weeks 9-12)

**Goal**: Build Academy for MTS + Mail Guard + Postman only

**Tasks**:
- [ ] Create Exam model
- [ ] Create Paper/Subject model
- [ ] Create Syllabus model
- [ ] Extract official syllabus from source
- [ ] Build StudyTopicPage component
- [ ] Build SyllabusPage component
- [ ] Implement topic navigation (no auto-progression)
- [ ] Connect to backend APIs

**Deliverables**:
- Academy structure for MTS + Mail Guard + Postman
- Study topic pages
- Syllabus display
- Topic selection UX

---

### Sprint 4: Knowledge Base Setup (Weeks 13-16)

**Goal**: Extract and store official documents as structured text

**Tasks**:
- [ ] Identify primary source documents
- [ ] Extract text from PDFs
- [ ] Run OCR where needed
- [ ] Store in backend
- [ ] Create section/chapter hierarchy
- [ ] Index for search
- [ ] Create text chunk API

**Deliverables**:
- Extracted knowledge base
- Searchable text chunks
- Document hierarchy
- Source traceability

---

### Sprint 5-6: PYQ Integration (Weeks 17-24)

**Goal**: Implement PYQs organized by topic

**Tasks**:
- [ ] Create PYQ model
- [ ] Collect MTS + Mail Guard + Postman PYQs
- [ ] Map PYQs to topics
- [ ] Build PYQ page
- [ ] Build PYQ display component
- [ ] Implement filtering/searching
- [ ] Add bookmark functionality

**Deliverables**:
- PYQ database
- PYQ by topic
- Search & filter
- Bookmark system

---

### Sprint 7-8: Scheme Intelligence (Weeks 25-32)

**Goal**: Build Scheme Advisor with official rules

**Tasks**:
- [ ] Extract scheme eligibility rules from official docs
- [ ] Create Scheme model
- [ ] Build DOB input component
- [ ] Build age calculation
- [ ] Build eligibility engine
- [ ] Build results display
- [ ] Build comparison interface
- [ ] Connect to backend

**Deliverables**:
- Scheme database with official rules
- DOB-based eligibility
- Best scheme advisor
- Scheme comparison
- Source citations

---

### Sprint 9-10: Business Module (Weeks 33-40)

**Goal**: Complete Business workbench

**Tasks**:
- [ ] Build Business navigation
- [ ] Build PLI/RPLI advisor
- [ ] Build Claims assistant
- [ ] Build Products & Services
- [ ] Build Calculators
- [ ] Test workflows

**Deliverables**:
- Business module complete
- PLI/RPLI eligibility
- Claims procedures
- Product information

---

### Sprint 11: Citizen Module (Weeks 41-44)

**Goal**: Build citizen-facing interfaces

**Tasks**:
- [ ] Build Citizen navigation
- [ ] Build Track interface
- [ ] Build Find Post Office
- [ ] Build Services browsing
- [ ] Build scheme discovery
- [ ] Build simplified claim info

**Deliverables**:
- Citizen module complete
- Self-service workflows
- Simplified language

---

### Sprint 12: Office Module (Weeks 45-48)

**Goal**: Build Office operations module

**Tasks**:
- [ ] Build Office navigation
- [ ] Build Operations reference
- [ ] Build SOP search
- [ ] Build Forms repository
- [ ] Build IT Help system

**Deliverables**:
- Office module complete
- Operational procedures
- Forms & documents

---

### Sprint 13: DAK AI Integration (Weeks 49-52)

**Goal**: Connect DAK AI to structured knowledge

**Tasks**:
- [ ] Integrate with official knowledge layer
- [ ] Implement RAG pipeline
- [ ] Build Academy tutor
- [ ] Build Business advisor
- [ ] Build Citizen assistant
- [ ] Build Office helper
- [ ] Add source citations

**Deliverables**:
- DAK AI connected to knowledge base
- AI assistants
- RAG with sources

---

### Sprint 14: Global Search & Polish (Weeks 53-56)

**Goal**: Unify search, optimize, test

**Tasks**:
- [ ] Implement global search
- [ ] Performance optimization
- [ ] Mobile testing
- [ ] Desktop testing
- [ ] Accessibility audit
- [ ] Bug fixes
- [ ] Documentation

**Deliverables**:
- Global search working
- Performance optimized
- Mobile-friendly
- Accessible
- Documented

---

## Key Milestones

| Week | Milestone | Status |
|------|-----------|--------|
| 8 | Foundation complete | ⏳ |
| 12 | Academy alpha | ⏳ |
| 16 | Knowledge base ready | ⏳ |
| 24 | PYQ complete | ⏳ |
| 32 | Scheme advisor beta | ⏳ |
| 40 | Business module done | ⏳ |
| 44 | Citizen module done | ⏳ |
| 48 | Office module done | ⏳ |
| 52 | DAK AI integrated | ⏳ |
| 56 | Product ready | ⏳ |

---

## Risk Mitigation

### Risk: Scheme rules change
**Mitigation**: Version system, track effective dates, mark superseded rules

### Risk: PDF extraction quality
**Mitigation**: OCR for difficult texts, manual review, verification workflow

### Risk: Missing official sources
**Mitigation**: Mark as unverified, don't expose until verified, escalate for investigation

### Risk: Performance with large knowledge base
**Mitigation**: Database indexing, caching, pagination, search optimization

### Risk: Mobile UX suffers
**Mitigation**: Responsive design testing at each sprint, mobile-first components

---

## Definition of Done

### Feature
- [ ] Code written
- [ ] Unit tested
- [ ] Official sources verified
- [ ] Source citations displayed
- [ ] Mobile tested
- [ ] Desktop tested
- [ ] Accessibility check
- [ ] Documentation updated
- [ ] Code reviewed
- [ ] Merged to main branch

### Sprint
- [ ] All stories completed
- [ ] No critical bugs
- [ ] Performance acceptable
- [ ] Deployed to staging
- [ ] Product owner approved

---

## Success Criteria

✅ **Backend untouched** — No breaking changes
✅ **Existing UI preserved** — All animations, videos, transitions intact
✅ **Official knowledge** — Every rule has a source
✅ **No duplication** — One source of truth for schemes, insurance, claims
✅ **Searchable** — Global search works across all sections
✅ **Mobile-ready** — Responsive on all screen sizes
✅ **Production-ready** — Tested, documented, secure
✅ **Maintainable** — Clean code, clear architecture
