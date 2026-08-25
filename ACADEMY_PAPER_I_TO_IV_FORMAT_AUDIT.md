# Academy Paper I–IV: Final Formatting and Source Audit

**Audit date:** 25 August 2026
**Scope:** The live MTS / Postman / Mail Guard Academy syllabus and reader records.

## Executive result

The **Paper I PO Guide Part I sequence is source-led and available with direct Guide text**. The Syllabus Copy grouping now follows the supplied examination images, including the correction that **Duties of Letter Box Peon is shown under Post Office Guide Part I**.

However, the audit does **not** support a claim that every remaining Postal Manual chapter is already complete official text as-is. The current Postal Manual Volume V, Volume VI Part III and Volume VII records have direct source-backed extracts, but their stored length and stated rule/chapter range show that they are **bounded extracts**, not complete transcriptions of every mapped rule or chapter. Paper III and Paper IV currently have a correct Syllabus Copy presentation, but no chapter-note records are seeded yet.

## Paper I

| Syllabus group | Current formatting / source status | Audit result |
|---|---|---|
| Post Office Guide Part I: Organisation through Prohibited Postal Articles | Dark official headings and ordered source text. The reader hides assistant explanation. Organisation retains approved official India Post data and charts. | **Ready as direct syllabus-linked Guide text.** |
| Payment of Postage, Stamps and Stationery | Full bounded source range for Clauses 9–14 is present, including the Guide’s historical Franking Machine text under Clause 11. | **Ready as direct Guide text.** |
| Products and Services | Uses current first-party India Post source grouping. | Current-source section; not a PO Guide transcription. |
| Postal Manual Volume V: Definitions (Rules 1–57) | Direct extract is present and source-mapped, but the stored record is a short bounded extract rather than all Rules 1–57. | **Needs full official-manual expansion before calling it complete as-is.** |
| Part B: General Awareness and Basic Arithmetic | Correctly shown in the Syllabus Copy as syllabus topics. | **No official manual chapter notes seeded.** |

## Paper II

| Syllabus group | Current formatting / source status | Audit result |
|---|---|---|
| Post Office Guide Part I: Delivery and customer-facing operations (Clauses 35–50) | Source-backed direct extract exists. | **Bounded extract; needs full clause-range expansion for complete as-is coverage.** |
| Postal Manual Volume VI Part III: Head Postman and Postman Operations (Rules 86–120) | Source-backed direct extract exists. | **Bounded extract; needs full official Rules 86–120 text for complete as-is coverage.** |
| Postal Manual Volume VII: RMS and Mail Guard Operations (Chapters I–III) | Source-backed direct extract exists. | **Bounded extract; needs full official Chapters I–III text for complete as-is coverage.** |

## Paper III and Paper IV

| Paper | Current presentation | Audit result |
|---|---|---|
| Paper III: Knowledge of Local Language | The Syllabus Copy renders both the standard and North-East-circle variants, with duration, marks, question structure and writing requirements from the supplied image. | **Syllabus formatting is ready. No chapter notes are seeded.** |
| Paper IV: Data Entry Skill Test | The Syllabus Copy renders the 15-minute, 25-mark test and 600 key-depressions requirement from the supplied image. | **Syllabus formatting is ready. No chapter notes are seeded.** |

## Formatting findings

The reader code renders one **Official study text** block, with dark clause headings and ordered source points. It does not render either assistant explanation field or generic topic visuals. The only retained visual exception is the approved official Organisation chart set. The live API is current for the expanded Paper I Guide ranges. At the last browser check, the frontend still showed a duplicate visual numeral pattern such as `1. 1.` in the Payment of Postage page, even after the cleanup commit was pushed; this is a frontend deployment/cache timing issue to re-check after the newest static bundle reaches the public site.

## Required next correction order

1. Expand **Postal Manual Volume V Definitions** from the official Manual V source, Rules 1–57.
2. Expand **Paper II PO Guide Delivery** from the official Guide source, Clauses 35–50.
3. Expand **Postal Manual Volume VI Part III** from the official manual, Rules 86–120.
4. Expand **Postal Manual Volume VII** from the official manual, Chapters I–III.
5. Only after official source expansion, add any explanation when specifically requested.
