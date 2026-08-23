# Lean DAK OS Product Boundary

## Purpose

DAK OS will be a dependable postal knowledge utility, not a collection of overlapping showcase experiences. Every retained feature must solve one clear user problem, read its information from an owned backend source, expose its source status, and have one authoritative implementation path.

## Evidence from the current branch

The current branch contains **36 DAK OS components**, **11 frontend data modules**, and several independently implemented versions of the same concepts. PYQs occur in three data modules, flashcards in two, and the application provides overlapping Academy, Exam Intelligence, Exam Tutor, Learning Engine, Study Materials, Knowledge Engine, Question Intelligence, and Global Search routes. The generated backend catalog already captures **911 text records** from the 11 modules, making it possible to retire these competing frontend datasets safely after each retained journey reads from Go.

## Retained product journeys

| Journey | User outcome | Single retained backend source | Scope boundary |
|---|---|---|---|
| **Learn** | Find chapters, PYQs, notes, and source references for exam preparation. | Go text catalog and Academy APIs. | No duplicate PYQ banks, mock engines, or study-note implementations. |
| **Find** | Search source-traceable postal rules, manuals, circulars, and service information. | Go text catalog search. | Results must show their source and verification state. |
| **Use tools** | Perform a PIN/post office lookup and an official domestic-letter postage estimate. | Existing Go external API and a Go calculator aligned to the official Domestic Tariff. | Speed Post, parcel, advisory, and financial estimates remain out of scope until their current official source can be machine-verified. |
| **Ask DAK AI** | Receive an answer grounded in retrieved records and source citations. | Existing Go chat endpoint plus the text catalog. | The assistant must identify when a record is unverified or information is unavailable. |

## Consolidation and retirement rules

| Current area | Decision | Reason | Protection before deletion |
|---|---|---|---|
| Academy Workspace, Exam Intelligence, Exam Tutor, Learning Engine, Study Materials | Consolidate into **Learn**. | These paths duplicate syllabus, PYQ, note, mock, and flashcard concepts. | The new Learn UI must browse and search catalog records and display their source status. |
| Knowledge Engine, Knowledge Graph, Circular Intelligence, Global Search | Consolidate into **Find**. | Each is a different viewer for overlapping manuals, rules, circulars, and queries. | One Go search API must return the records required by the new search screen. |
| Products, Financial Intelligence, Postal Advisory, Claim Intelligence | Retire from the first lean release. | They rely on duplicated or potentially stale product and financial information and invite unsupported recommendations. | Records remain in the catalog for review; the public UI is removed until official sources are re-validated. |
| Office Workspace, Developer Console, GitHub Push page, Admin Control, Analytics | Retire from the public product surface. | They are administrative or showcase paths, not core user journeys. | Existing code remains on the protected branch until a replacement admin workflow is verified. |
| Calculus Lab and Boutique | Retire. | They are unrelated to the postal knowledge product. | No data migration is required because they are not knowledge sources. |
| Duplicate TypeScript data modules | Retire after catalog verification. | They are the main source of conflicting content and build weight. | Catalog count, checksums, retained-screen API reads, and no remaining imports must all pass. |

## Accuracy gate

> A record may be shown as a source-backed answer only when it carries a declared official source and its current status is not `legacy_unverified`.

The catalog retains both `source_declared` and `legacy_unverified` data so nothing is silently lost. The lean interface will show unverified material as background or migration content, never as authoritative operational or financial guidance.

## File-retirement gate

Original frontend data files and any future PDFs are removed only after the following conditions are met: the content has a text record in the Go catalog, a checksum and migration source path are stored, the replacement user journey reads it from the backend, no active code imports the original file, and Go plus frontend build checks pass. The legacy files remain reachable in Git history and on the safety branch even after their working-tree copies are retired.

## Official tools source

The public domestic-letter tool will use the Department of Posts domestic tariff, which lists **₹5 for letters not exceeding 20 grams and ₹5 for every additional 20 grams or fraction thereof**. The India Post page was last reviewed on 12 August 2026. [1]

## References

[1] [Department of Posts — Domestic Tariff](https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff)
