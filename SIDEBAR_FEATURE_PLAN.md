# DAK OS Sidebar Feature Plan

## Product rule

The sidebar remains exactly as it is: **Dashboard, Academy, Office, Business, Citizen, DAK AI, and Settings**. The feature names, navigation structure, and Settings experience are preserved. The rebuild changes only what appears *inside* each feature, replacing many overlapping widgets and frontend files with a small number of useful actions connected to one Go-based **Memory Brain**.

| Sidebar feature | One purpose | Minimal actions inside it | Memory Brain connection | Explicitly excluded |
|---|---|---|---|---|
| **Dashboard** | Show the health and scope of the whole system. | Display total migrated records, source-module count, Memory Brain status, and direct entry points into the six existing sidebar features. | Reads `GET /api/v1/brain/status`. | Duplicate dashboards, notifications fed by hardcoded data, analytics theatre, XP, streaks, or gamification. |
| **Academy** | Help an aspirant learn from recorded material. | Browse and search chapters, PYQs, study notes, and materials; open a record; see the text, source reference, and verification state. | Reads `GET /api/v1/brain/records` and `GET /api/v1/brain/search`, filtered for learning material. | Separate PYQ banks, flashcard engines, mock-test generators, parallel tutor datasets, and duplicate study-material pages. |
| **Office** | Find an operational answer quickly. | Search rules, manuals, circulars, and procedures; view one source-traceable result. | Uses the same `GET /api/v1/brain/search` endpoint with office-oriented wording and filters. | A separate Knowledge Engine, Graph Explorer, Circular Intelligence screen, AI email generator, duty roster generator, or duplicated rule search. |
| **Business** | Review schemes and PLI/RPLI policy information responsibly. | Search a schemes library, open a policy summary, see eligibility, benefit/servicing guidance, claim and form references, and its source status. | Uses the same Memory Brain search endpoint and source status. | Financial projections, premium/bonus predictions, investment recommendations, advisory scoring, maturity simulation, or claim decisions. |
| **Citizen** | Offer a few current practical utilities. | Live PIN/post office lookup and domestic-letter postage estimate. | Uses the existing Go live utility endpoints. The brain can supply explanatory background, but live service data is not stored as a static claim. | Duplicated tariff tables, broad service directories, unverified tracking claims, and stale calculator variants. |
| **DAK AI** | Answer a question using retrieved DAK OS knowledge. | One prompt field, one answer, clear fallback when an answer is not available. | `POST /api/v1/chat` retrieves Memory Brain records before generating a response. | A separate frontend RAG engine, parallel AI route, or hidden local knowledge bank. |
| **Settings** | Preserve the existing administrative and project-information area. | Keep the current About, Developer, Tech Stack, Credits & License, and Admin Login experience. | No content redesign. It remains outside the public knowledge flows. | A Settings redesign or feature reduction. |

## One shared Memory Brain

Every retained knowledge feature uses the same backend resource. The Go service owns a record’s text, source reference, verification state, module provenance, checksum, and version history. Academy, Office, Business, and DAK AI do not copy or maintain their own data arrays; they request the subset they need from the same store.

```text
Frontend data modules and future PDFs
        ↓  migrate to extracted text + source metadata
Go Memory Brain
  ├── text records
  ├── source references
  ├── verification state
  ├── checksums and version history
  └── one search and retrieval API
        ↓
Academy · Office · Business · DAK AI
```

## Data and removal sequence

The already-generated Memory Brain catalog contains the preserved contents of the current frontend data modules. I will first make every retained feature read from the Go Brain. Only then will I remove the duplicated TypeScript data files and retired feature internals. A source file is eligible for removal only when its text has a verified catalog record, no active import remains, and the backend plus frontend build checks pass.

## Accuracy boundary

The system will display `source_declared` records as source-backed material and label `legacy_unverified` records clearly rather than presenting them as authoritative. The Citizen domestic-letter calculator follows the Department of Posts tariff of ₹5 for letters not exceeding 20 grams and ₹5 for every additional 20 grams or fraction thereof. [1]

## PLI and RPLI policy library inside Business

The Business feature will include a single **PLI/RPLI policy library** drawn from the official Department of Posts insurance pages and customer documents. It will show policy text and servicing references, not personal financial advice.

| Library section | Policy records retained | What a user can see |
|---|---|---|
| **PLI** | Suraksha, Santosh, Suvidha, Sumangal, Yugal Suraksha, and Bal Jeevan Bima. | Eligibility category, policy type, official feature text, servicing facilities, and related claim/form references. [2] |
| **RPLI** | Gram Suraksha, Gram Santosh, Gram Suvidha, Gram Sumangal, Gram Priya, and Bal Jeevan Bima. | Rural-residence eligibility, policy type, official feature text, servicing facilities, and related claim/form references. [3] |
| **Policy servicing** | Proposal, nomination, revival, loan, surrender, maturity/survival, and death-claim documents. | Direct official document/form references and a clear reminder to confirm an individual case with India Post. [4] |

Any variable figures, including premium, bonus, and personal maturity estimates, will be excluded from the first simplified release unless their current official date and source can be verified at the time of display.

## References

[1] [Department of Posts — Domestic Tariff](https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff)

[2] [Department of Posts — Postal Life Insurance eligibility and features](https://pli.indiapost.gov.in/CustomerPortal/Documents/Postal%20Life%20Insurance_Intro_Eligibility_Features.pdf)

[3] [Department of Posts — Rural Postal Life Insurance eligibility and features](https://pli.indiapost.gov.in/CustomerPortal/Documents/Rural%20Postal%20Life%20Insurance_Intro_Eligibility_Features.pdf)

[4] [India Post PLI/RPLI customer portal — forms and documents](https://pli.indiapost.gov.in/CustomerPortal/downloadforms.action)
