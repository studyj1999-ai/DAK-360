# Academy Paper I–IV: Source and Formatting Audit

**Audit date:** 25 August 2026
**Scope:** MTS / Postman / Mail Guard Academy syllabus records and official-text reader.

## Result

The Academy reader is configured to display **official study text only**. It does not render explanation, practice, revision, or generic visual fields. The approved official India Post Organisation material and charts remain the sole Organisation-specific visual exception.

| Paper | Source-coverage status | Reader / publication boundary |
|---|---|---|
| Paper I | The syllabus-ordered PO Guide Part I units use complete mapped direct clause ranges. Postal Manual Volume V Definitions now stores complete Chapter I Rules 1–57, including printed lettered rules. | Historical manual and Guide text is study material, not current tariff, service, eligibility, or operational advice. |
| Paper II | Delivery now stores complete Guide Clauses 35–50, 67–73 and 89–91. Postal Manual Volume VI Part III stores complete Rules 86–120. Postal Manual Volume VII stores complete Chapters I–VIII from the official India Code text. | Manual VI remains `source_declared` because the user-provided scan carries third-party distribution headers; those non-manual headers are not stored. |
| Paper III | Standard and North-East Language-test variants are rendered in Syllabus Copy with duration, marks, question structure, and writing requirements. | **Syllabus Copy only.** No language chapter materials are seeded. |
| Paper IV | Data Entry Skill Test duration, marks, and 600-key-depression requirement are rendered in Syllabus Copy. | **Syllabus Copy only.** No skill-test lesson materials are seeded. |

## Paper I

| Syllabus group | Controlled direct source range | Audit status |
|---|---|---|
| Organisation and Type of Post Offices | PO Guide Part I, Clauses 1–2; approved official India Post Organisation material follows the Guide text. | **Complete mapped Guide text.** The 16-Circle and normal-hours source tables have dedicated responsive renderers. |
| Business Hours | PO Guide Part I, Clauses 3–8. | **Complete mapped Guide text.** Includes Night Post Offices, Mobile Post Offices, normal-weekday schedule, Sunday/holiday rules, and holiday list. |
| Payment of Postage, Stamps and Stationery | PO Guide Part I, Clauses 9–14. | **Complete mapped Guide text.** Franking Machine remains inside historical Clause 11 under this topic. |
| Posting, Address, Post Boxes/Bags, Letter Box Peon, Official Articles, Prohibited Articles | PO Guide Part I, mapped ranges: 15–25, 26–31, 55–56, 18–19, 198–207, and 209–214. | **Complete mapped Guide text.** Letter Box Peon remains grouped under PO Guide Part I in Syllabus Copy. |
| Products and Services | Dated first-party India Post source records. | Current-source category content; it is not presented as a historical Guide transcription. |
| Definitions | Postal Manual Volume V, Chapter I, complete Rules 1–57 including printed lettered rules. | **Complete mapped Manual text.** User-provided source status remains `source_declared`. |
| Part B — General Awareness and Basic Arithmetic | Supplied syllabus transcription. | **Syllabus outline only.** It is not a postal manual source range. |

## Paper II

| Syllabus group | Controlled direct source range | Audit status |
|---|---|---|
| Delivery and customer-facing postal operations | PO Guide Part I, complete Delivery Clauses 35–50; Re-direction Clauses 67–73; Notes for Public Information Clauses 89–91. | **Complete mapped Guide text.** |
| Head Postman and Postman Operations | Postal Manual Volume VI Part III, complete Rules 86–120. | **Complete mapped Manual text.** User-provided copy remains `source_declared`; third-party scan headers are excluded. |
| RMS and Mail Guard Operations | Postal Manual Volume VII, Ninth Edition, complete Chapters I–VIII from official India Code text. | **Complete mapped Manual text.** Historical/manual boundary remains visible through source metadata. |

## Formatting and verification boundaries

The reader keeps backend source strings intact while applying dark clause/rule headings and responsive tables where table source material is known. The current public Vercel URL was still serving an older frontend bundle at the prior deployment probe; the table-rendering commit and all subsequent source work are pushed to `main`, but **public visual verification must be repeated after the renewed Vercel connection propagates the fresh bundle**.

No raw PDF, DOC, or DOCX is stored in the repository, database, or Academy website. The Go seed contains only bounded text required by the mapped syllabus ranges. Regression tests protect start/end markers, intermediate rules, chapter order, removal of non-manual scan headers, minimum source length, and absence of assistant-authored explanation in each expanded direct-source material record.
