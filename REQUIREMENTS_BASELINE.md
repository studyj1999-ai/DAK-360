# DAK OS Consolidated Requirements Baseline

This file consolidates the supplied planning history into the implementation requirements for the protected migration branch. It replaces the need to re-explain the product vision from scratch.

## Non-negotiable product rules

| Rule | Implementation consequence |
|---|---|
| Preserve the existing **Dashboard, Academy, Office, Business, Citizen, DAK AI, and Settings** navigation. | Rebuild content inside existing sections; do not rename or replace the sidebar. |
| Preserve Settings and useful existing responsive/premium UI assets. | Reuse the existing shell and components where viable; focus effort on information architecture and functionality, not visual rework. |
| Store all non-live knowledge as backend-owned text. | Frontend files become migration inputs, then are removed only after catalog verification and consumer replacement. |
| Create one Go **Memory Brain**. | Academy, Office, Business, Citizen, DAK AI, search, rules, claims, schemes, and calculators all retrieve the same backend records or engines. |
| Never fabricate official data. | All critical answers and structured rules require source, verification status, version/effective metadata where available, and supporting text. |

## Retained user-facing structure

| Sidebar feature | Required minimal responsibility | Shared backend dependency |
|---|---|---|
| **Dashboard** | Command centre: quick access, Memory Brain status, continue/recent items only when backed by stored user data. | Brain status and user-state records. |
| **Academy** | Complete only **MTS + Mail Guard + Postman** first. Present Common Paper I, syllabus, study materials, and topic-wise PYQs. | Exam → paper → subject → topic → study material → official source → PYQ relationships. |
| **Office** | Operations, SOP & Rules, Forms & Documents, IT Help. | Official procedures, forms, documents, and source-traceable retrieval. |
| **Business** | Schemes, PLI/RPLI, claims, products/services, and shared verified calculators for postal staff assisting customers. | Scheme, insurance, claims, service, and calculator engines—never local copies. |
| **Citizen** | Task-oriented self-service: track where an integration exists, find post office, services, schemes, PLI/RPLI, and help. | Same services/schemes/insurance/claims engines shown with simpler customer language. |
| **DAK AI** | Ask DAK, document Q&A, and knowledge search. It must retrieve official Memory Brain text and sources before critical answers. | Search, rule, scheme, insurance, claims, and document retrieval. |
| **Settings** | Remain unchanged. | No redesign work. |

## Academy requirements

Academy is a digital textbook, not a PDF dump. The initial scope is only MTS + Mail Guard + Postman, with no empty future-exam cards. The common syllabus is stored once and not duplicated between examinations.

The navigation rule is mandatory:

```text
Syllabus/topic list → one independent topic page → study → Back to Study Materials → user selects another topic
```

There is no automatic progression, no next-topic button, and no endless multi-topic page. A topic page can be scrollable, but it must include a back path and should retrieve teaching content, important points, exam focus, common confusions, related PYQs, quick revision, and official sources from the Memory Brain.

## Knowledge and source model

The original PDF remains the authority where it exists. The Go Memory Brain stores its extracted and cleaned text, structured by document, volume, chapter, section, topic, page, source reference, version, publication/effective/revision dates where available, status, checksum, and verification timestamp. A structured rule never exists without a link to its supporting text and original source.

`ACTIVE`, `SUPERSEDED`, and `UNVERIFIED` are required states. A new official rule must create a new version and supersede the old one rather than overwrite history.

## Shared intelligence rules

The user-facing modules never own separate data stores or duplicate logic. One scheme engine serves Business, Citizen, and DAK AI. One insurance engine serves PLI/RPLI across those same contexts. One claims knowledge store serves Business guidance, Office SOP retrieval, Citizen self-service, and DAK AI answers. One search layer returns results across learning, office, business, citizen services, policies, forms, documents, and PYQs with source metadata.

## Business and Citizen distinction

Business is an employee workbench: it supports structured customer eligibility, explanation, comparison, application guidance, and operational support. Citizen is self-service: it helps a customer understand, prepare, find, track, and seek help without exposing internal employee SOPs. Both use the same verified backend knowledge and calculations.

Scheme and insurance recommendation interfaces must calculate age from date of birth on the backend, use only structured current rules, explain each eligible or excluded result, and link the reasoning to source text. Premium, interest, maturity, and other numerical calculators are added only after a current official formula and effective source have been captured; no result is guessed.

## Delivery order

1. Preserve the navigation shell, Settings, responsive behavior, and useful visual assets.
2. Complete and verify Go Memory Brain record migration and source/version model.
3. Deliver Academy MTS + Mail Guard + Postman topic-list and standalone-study-page workflow.
4. Deliver shared global search and official source views.
5. Deliver schemes, PLI/RPLI, claims, products/services, and calculators only as their official source rules are verified.
6. Build Business, Citizen, Office, and DAK AI interfaces over the shared engines.
7. Remove old frontend data modules and retired feature code only after no consumer imports remain and all verification gates pass.
