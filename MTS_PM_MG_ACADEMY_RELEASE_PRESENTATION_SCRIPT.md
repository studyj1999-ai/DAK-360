# MTS / Postman / Mail Guard Academy Release

## Speaker-Ready Presentation Script

**Audience:** Postal learners, postal-group members, Academy reviewers, and delivery stakeholders.  
**Suggested duration:** 10–12 minutes.  
**Release status:** Live and production-verified as of 23 August 2026.

---

## Cover

**On screen**

> **DAK OS Academy**  
> **MTS / Postman / Mail Guard**  
> *A source-traceable, exam-first learning system*

**Speaker script**

“Today I am presenting the completed DAK OS Academy release for the MTS, Postman, and Mail Guard examination journey. The objective was not to create another large content library. The objective was to build one focused, trustworthy study path that starts with the syllabus, preserves source boundaries, and helps a learner move from Paper to Book or Volume, then to a chapter reader and practice.”

---

## Slide 1 — One focused exam journey

**On screen**

| Active now | Deliberately deferred |
|---|---|
| MTS / Postman / Mail Guard | PA/SA — Coming Soon |
| Paper I common to all three | IPO — Coming Soon |
| Paper II for Postman / Mail Guard | Other sidebar rebuilds follow later |

**Speaker script**

“The release intentionally focuses on one examination journey. MTS, Postman, and Mail Guard are presented together because Paper I is common, while Paper II is relevant to Postman and Mail Guard. PA/SA is correctly identified as Postal Assistant and Sorting Assistant, not PSC, and IPO remains a future examination. This scope control is important: a learner should see one clear path instead of a crowded Academy full of partially built options.”

---

## Slide 2 — The learner journey is exam-first

**On screen**

> **Exam** → **Syllabus Copy** / **Study Material** / **PYQ + Practice**  
> **Study Material** → **Paper** → **Book / Volume index** → **Chapter reader**

**Speaker script**

“The Academy begins with the exam, not with a random list of notes. After entering the active exam, learners see exactly three actions: Syllabus Copy, Study Material, and PYQ plus Practice. The Study Material path then follows the same order a coaching module would follow: choose Paper I or Paper II, choose the relevant Guide or Manual, choose a chapter, and read the chapter module. This gives every learner a predictable route back to the syllabus and source.”

---

## Slide 3 — Syllabus Copy is a read-only exam sheet

**On screen**

| Paper | Requirement shown in the visual sheet |
|---|---|
| Paper I | 100 marks · 60 minutes · 50 questions · 2 marks each |
| Paper II | 50 marks · 30 minutes · 25 questions · 2 marks each |
| Paper III | Local-language requirement and writing pattern |
| Paper IV | DEST requirement · 15 minutes · 600 key depressions ±5% |

**Speaker script**

“The Syllabus Copy is deliberately not a navigation menu. It is a complete, read-only visual exam sheet. A learner can see all four papers, marks, duration, question counts, book references, and topic groups together. Paper I is structured exactly as Part A and Part B. Part A separates Post Office Guide Part I from Postal Manual Volume V. Part B separates General Awareness or Knowledge from Basic Arithmetic. Topics open only from Study Material, which prevents the syllabus wall from becoming another confusing chapter list.”

---

## Slide 4 — Official text and teaching content stay separate

**On screen**

| Chapter layer | Purpose |
|---|---|
| Official extract | Direct bounded source text with clause/rule and page reference |
| English explanation | Clear concept explanation without being presented as source text |
| Hinglish explanation | Learner-friendly teaching explanation, visibly separate |
| Revision layers | Definitions, example, exam focus, quick revision, teaching aid |

**Speaker script**

“Trust depends on clear separation. Each chapter reader starts with an official or source-traceable extract, where available. It then gives a separately labelled English explanation and a separately labelled Hinglish explanation. Definitions, examples, exam focus, quick revision, and a lightweight teaching aid follow as teaching material. This means the learner can always distinguish what the source says from how the concept is being explained.”

---

## Slide 5 — Source status is part of the design

**On screen**

| Status | Meaning in the Academy |
|---|---|
| Historical-source-verified | Bounded extract from the Department of Posts Guide or verified historical source |
| Source-declared | Direct extract from user-provided manual copy; origin confirmation remains visible |
| Current-source-verified | Current first-party India Post / Government page with review context |
| Syllabus-source-declared | Exact syllabus outline, not a claim that it is a manual extract |

**Speaker script**

“The Academy does not pretend that all documents have the same status. The Department of Posts Guide passages used for historical syllabus study are marked accordingly. Manual V and Manual VI Part III extracts remain source-declared where the supplied copy needs independent origin confirmation. The Products and Services chapter uses current first-party India Post pages, while General Awareness and Basic Arithmetic preserve the controlled syllabus outline. The status is not hidden in a technical back office; it is part of the reader’s trust model.”

---

## Slide 6 — Current services are never learned from old rate rules

**On screen**

> **Historic manuals map syllabus concepts.**  
> **Current India Post / Government pages establish live services, rates, eligibility, and conditions.**

**Speaker script**

“One of the most important safeguards is in Products and Services. Historic Guide text can help map the syllabus topic, but it must never be treated as today’s rate card, eligibility rule, or service-condition manual. The live category map is drawn from current first-party India Post Mail Products, Banking Services, Postal Life Insurance, and Business Services pages. For any live transaction or customer guidance, the reader directs the learner back to the current official source.”

---

## Slide 7 — Practice is useful, but it is never falsely called PYQ

**On screen**

| Included now | Deliberately not claimed |
|---|---|
| Source-linked Practice Questions | Unverified questions labelled as PYQs |
| Answer, explanation, and source reference | Fabricated previous-paper history |
| Topic-level practice in the chapter reader | Timed mock test before a verified bank exists |

**Speaker script**

“Practice questions are now available within the relevant chapter. Each one is explicitly labelled Practice Question and carries an answer, explanation, source reference, and verification status. For example, a question about where a stamp is affixed links back to the cited posting rule. The system does not call generated material a previous-year question. Timed mocks are also intentionally held back until a stronger, verified question bank is available.”

---

## Slide 8 — Backend architecture owns the knowledge

**On screen**

> **React / Next.js Academy workspace**  
> ↓ typed Academy API client  
> **Go API and route handlers**  
> ↓ repository layer  
> **PostgreSQL Academy records**

| Backend record | What it stores |
|---|---|
| Source document | Authority, URL/file identity, publication note, verification status |
| Exam / paper / topic | Exam structure, paper applicability, syllabus text, source mapping |
| Study material | Official extract, references, Hinglish explanation, revision and teaching fields |
| Question | Practice/PYQ kind, answer, explanation, source reference, verification status |

**Speaker script**

“The Academy is backend-owned. The frontend is a reader and navigation layer; it does not carry hidden chapter text as static study data. Go handlers expose exams, papers, syllabus, topics, topic detail, questions, search, and Academy statistics. PostgreSQL stores the source document, hierarchy, chapter content, practice questions, and verification state. This provides one maintainable knowledge path rather than duplicated notes across frontend screens.”

---

## Slide 9 — Release was protected before deployment

**On screen**

| Protection step | Release result |
|---|---|
| Stable `main` preserved first | Previous live application remained available during preview work |
| Academy built on preview branch | UI and source corpus were isolated from public deployment |
| Route-registration tests added | New Go Academy routes proven before integration |
| Raw-PDF audit applied | No PDF entered the repository or website assets |
| Controlled merge and push | Production routes verified after deployment |

**Speaker script**

“The release process was intentionally cautious because an earlier Academy deployment had exposed a route mismatch. The stable application was restored first. The Academy was then developed in a protected preview branch, tested locally, and checked visually. Before merging, route-registration tests proved that the Go router included every new Academy endpoint. A source-boundary audit confirmed that no raw PDF was tracked and no seeded question was labelled as a PYQ.”

---

## Slide 10 — Production verification is complete

**On screen**

| Validation layer | Verified result |
|---|---|
| Frontend | TypeScript, Vitest, and production Next.js build passed |
| Go backend | Academy tests, full Go test suite, route tests, and Go vet passed |
| Render | Health, exams, syllabus, topic detail, questions, search, and stats returned `200` |
| Vercel | Homepage, API health rewrite, Academy exams, syllabus, and topic reader returned `200` |

**Speaker script**

“The production result is verified, not assumed. The new Academy route initially remained unavailable while Render deployed, then became active on the third poll. The direct Render Academy APIs returned HTTP 200 for every required route. Vercel’s API rewrite also returned HTTP 200 for the live Academy endpoints. A seeded chapter was checked end-to-end and returned backend-owned official extract text along with its source-linked Practice Question.”

---

## Slide 11 — What the release means for learners

**On screen**

> **One syllabus. One clear path. One visible source boundary.**

**Speaker script**

“For learners, the outcome is simple. They can see the examination clearly, understand which Paper and which Manual or Guide they are studying, read official text before explanation, revise quickly, and practise without being misled by false PYQ labels. The Academy is designed to be useful enough for regular self-study and trustworthy enough to share with postal learner groups.”

---

## Slide 12 — Next sequence: depth before breadth

**On screen**

> **Academy MTS / Postman / Mail Guard: complete**  
> **Next: Office → Business → Citizen**

**Speaker script**

“The first Academy release is complete. The next work will follow the approved sequence: Office first, then Business, then Citizen. The same principles will continue—focused workflows, compact cards, a separate detail reader, backend-owned records, source status, current-source checks for changing facts, and protected deployment validation.”

---

## Closing

**On screen**

> **DAK OS Academy is now live.**  
> *Study from the syllabus. Learn from the source. Practise with clarity.*

**Speaker script**

“Thank you. The MTS, Postman, and Mail Guard Academy is live, source-traceable, production-verified, and ready for learner use.”

---

## References

The manual and syllabus extracts in the Academy are bounded records derived from the user-provided source documents and are documented in the project’s source manifest; raw documents are not republished. The current Products and Services category map was reviewed against first-party India Post pages on 23 August 2026.

[1]: https://www.indiapost.gov.in/mailproducts "India Post — Mail Products"
[2]: https://www.indiapost.gov.in/banking-services/netbanking "India Post — Net Banking and Banking Services"
[3]: https://www.indiapost.gov.in/insurance-services/pli "India Post — Postal Life Insurance"
[4]: https://www.indiapost.gov.in/business-services "India Post — Business Services"
[5]: https://upload.indiacode.nic.in/showfile?actid=AC_CEN_37_95_00001_189806_1523337883021&type=regulation&filename=PM_VOL_7.pdf "India Code — Postal Manual Volume VII"
