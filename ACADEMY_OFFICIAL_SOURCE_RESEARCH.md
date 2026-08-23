# Academy Official Source Research

> **Purpose:** Research foundation for the DAK OS Memory Brain and the visual coaching-book Academy. This is an inventory and design-research record; it does not store raw PDFs or reproduce unbounded manuals.

## Current Official Organisation Findings

| Source | Verified finding | Academy use | Status |
|---|---|---|---|
| [Department of Posts — Our Organisation](https://www.indiapost.gov.in/ministry/ourorganisation) | The Department of Posts is under the **Ministry of Communications**. The Postal Services Board is the Department’s apex management body, and the page names its portfolio model and Directorate support. It also publishes an organisational chart as of 1 January 2025. Its governance text separately identifies the **Base Circle** as serving Armed Forces postal communication, led by the Additional Director General, Army Postal Service (Major General), with APS officers on deputation from Civil Posts and 75% of other ranks drawn from the Department of Posts. | Current top-level governance diagram and APS-aware field-structure layer; clearly separate it from historical syllabus/manual text. | First-party current page, checked 23 August 2026; page last reviewed 12 August 2026. |
| User-supplied Post Office Guide Part I | Historical syllabus clauses establish Director General of Posts, Postal Circles, Postal Divisions, Post Offices, and separate RMS Office/Section control within each Circle. | Official textbook base for the Paper I Organisation reader. | Historical-source-verified bounded extract. |
| [Postal Manual Volume VII — India Code](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_37_95_00001_189806_1523337883021&type=regulation&filename=PM_VOL_7.pdf) | RMS rules and work-paper structure are available from India Code. | Paper II RMS architecture, process-flow, accountability, and Mail Guard study modules. | First-party legal/public source; edition and current-instruction boundary retained. |
| India Post Guidelines repository | Search results identify officially hosted Postal Manual Volume V and Post Office Guide resources; the dynamically loaded catalogue did not return its document rows in the browser check. | Maintain as an official catalogue entry, while direct document URLs and retrieved source metadata are verified individually before ingestion. | First-party repository page, checked 23 August 2026. |

## Direct Document Findings

| Document | Source-backed scope for the Academy | Important curriculum use |
|---|---|---|
| [Post Office Guide Part I](https://www.indiapost.gov.in/documents/documents/ManualsGuides/PO_Guide_Part-1.pdf) | The official document identifies Part I as rules and regulations relating to inland post, with Parts II, III and IV covering foreign post, post-office lists, and savings / schemes respectively. It says its clauses are based on the Indian Post Office Act and rules, while rates are separately revised. | Paper I content map: Organisation, business hours, postage and stationery, posting, address, delivery, boxes/bags, official articles and prohibitions. Every historical or changing operational point must be labelled accordingly. |
| [Postal Manual Volume VII](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_37_95_00001_189806_1523337883021&type=regulation&filename=PM_VOL_7.pdf) | The contents cover RMS miscellaneous rules, transit sections and mail offices, sorting mail offices, transit sections, record offices, mailmen / van attendants, mail operations and bag accounting. Chapter I describes a sorting mail-office set’s Mail, Sorting, Registration and Parcel departments with the official in charge. | RMS cannot be taught as one generic paragraph. It needs a layered visual module: RMS purpose → Mail Office / Section → set → departments → Head Sorting Assistant / Sorting Assistant responsibilities → process and work papers. |
| [The Post Office Act, 2023 — India Code](https://www.indiacode.nic.in/handle/123456789/20064?locale=hi) | Act 43 of 2023 is under the Ministry of Communications and Department of Posts; India Code records an enforcement date of 18 June 2024. Its section list includes postal services, postage stamps, addresses and postcodes, recovery, official marks, interception / detention and liability. | Live statutory anchor for current legal topics. It must not be silently replaced by historic Guide clauses in current-service content. |

The direct-document review confirms the Academy should **not** use a single small hierarchy card as its entire value. Its value must be a connected visual curriculum that maps official book structure into understandable learning layers, while preserving the actual source text for exam study.

An additional directly retrievable official POSB Manual Volume I source is available on the India Post domain. It contains savings-bank office and role material, including the relationship of Head Offices, Sub Offices and Branch Offices in the historical manual context. It is relevant to future Business and Citizen learning modules, but it is deliberately **not** used as a current product, rate, eligibility or customer-condition source.

## Current Organisation Architecture for the Academy

The current official organisation page provides the hierarchy that the historical Post Office Guide cannot safely provide on its own. The visual Academy module will treat this as a **current architecture view**, dated at ingestion, and will keep it separate from the historical Paper I textbook extract.

```text
Government of India
└── Ministry of Communications
    └── Department of Posts
        ├── Postal Services Board / Directorate
        │   ├── Portfolio functions: Personnel, Operations, Technology,
        │   │   Financial Services, HRD, Infrastructure, Service Quality & Marketing
        │   └── Directorate support: DDGs, Directors and ADGs
        ├── 23 Postal Circles
        │   └── Circle → Region → Postal Division / RMS Division
        │       ├── Postal field units: Head Office → Sub Office → Branch Office
        │       ├── RMS field units: RMS offices and sections
        │       └── Supporting units: Circle Stamp Depot, Postal Stores Depot,
        │           Mail Motor Service and other functional units
        └── Base Circle — Army Postal Service
            ├── Postal communication for the Armed Forces
            ├── Led by the Additional Director General, Army Postal Service
            │   (rank of Major General)
            └── Personnel model stated by the current Department page: APS
                officers deputed from Civil Posts; 75% of other ranks drawn
                from the Department of Posts, with the balance recruited by Army
```

This diagram is an explanatory current-architecture representation based on the official organisation page. It will not alter or replace the historical Post Office Guide’s clause text, and it will be versioned because the current hierarchy, portfolios, circle count, and titles can change. The Academy must name APS directly as the Base Circle’s Army Postal Service context rather than reducing it to an unexplained “Base Circle”.

## Study-Book Design Findings

Public postal-exam study sources consistently organise material by **Paper → source book → topic**, then use short notes and question practice. They are useful for observing learner expectations, but their text and claims are not official Academy source text. The DAK OS version will add the missing value: source status, full bounded textbook extracts, connected architecture diagrams, process flows, and source-linked practice.

| Learner need | DAK OS coaching-book response |
|---|---|
| Raw manuals are difficult to navigate | A chapter begins with the exact syllabus topic and a visual map of where it sits in the Department. |
| Structure is hard to imagine | Use deterministic hierarchy diagrams for Department, Postal, RMS, Circle, Division, HO, SO, and BO relationships. |
| Procedures are hard to remember | Use step flows only where a procedure is genuinely involved, with the official source text immediately below. |
| Similar roles are confused | Use comparison tables only for genuine distinctions such as HO versus SO versus BO. |
| Learners need support without losing the source | Use short Hindi-style guidance in English letters only after the official text and diagram; do not duplicate the same concept in a second English paragraph. |

## Source-Governance Rules Confirmed

1. **Historic manuals map historical syllabus concepts.** They must not be presented as current rates, eligibility, product conditions, local operating schedules, or current organisation facts.
2. **Current India Post pages establish changing facts.** Source URL, source-page review date, ingestion date, version and status must accompany current-service records.
3. **User-provided manual copies retain `source_declared` status** until the original official publication or current official equivalent is independently confirmed.
4. **Raw PDFs remain outside the repository and deployment.** Only bounded study text, references and source metadata enter backend records.
5. **Coaching material is visually separate.** Diagrams are explanatory representations; they cite the source basis and never masquerade as the source document itself.

## Catalogue Verification Notes

The current India Post Guidelines search index identifies an official catalogue entry for **Postal Manual Volume V** dated 27 September 2025, alongside other manuals and guides. The page itself returned no data rows in the browser, and an opaque document URL surfaced by search for another manual returned an unavailable path when retrieved. Therefore, the Academy catalogue records the repository as **official catalogue evidence**, but it does not upgrade an individual manual file to `source_verified` until its current direct URL, edition and text are successfully retrieved or independently confirmed. This protects the Memory Brain from treating search snippets, stale endpoints or third-party mirror copies as verified manual text.
