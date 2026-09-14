# Academy Deployment Baseline

> **Checked:** 23 August 2026. This record documents the live stable baseline before any Academy integration from the protected preview branch.

| Endpoint | Observed status | Interpretation |
|---|---:|---|
| `https://dak-360.vercel.app/` | `200` | Stable public frontend is available. |
| `https://dak-360.vercel.app/api/v1/health` | `200` | Vercel rewrite reaches the Go backend; database reports connected. |
| `https://dak-os-backend.onrender.com/api/v1/health` | `200` | Render Go backend is healthy; database reports connected. |
| `https://dak-os-backend.onrender.com/api/v1/academy/syllabus` | `200` | The restored legacy Academy syllabus handler remains live. |
| `https://dak-os-backend.onrender.com/api/v1/academy/exams` | `404` | Expected on stable `main`: the new database Academy routes are not integrated there. The same endpoint is registered and unit-tested on the protected preview branch. |

The live `404` must not be treated as a user-facing failure of the stable application. It was the deliberate consequence of reverting the unverified Academy deployment.

## Completed Release Verification

> **Released and checked:** 23 August 2026 after the controlled `main` update.

| Endpoint group | Result |
|---|---|
| Render health and Academy activation | Render health returned `200`. The new `/api/v1/academy/exams` route changed from the expected pre-release `404` to `200` on the third deployment poll. |
| Render Academy API suite | `200` for exams, exam detail, syllabus, Paper I topic list, topic reader, topic questions, search, and Academy stats. |
| Seeded chapter check | `p1-organisation` returned its backend-owned official extract and a source-linked Practice Question with answer, explanation, source reference, and non-PYQ status. |
| Vercel homepage and proxy | `200` for the public homepage, health rewrite, Academy exams, syllabus, and topic-reader proxy paths. |

The live source-backed Academy route is now active on both Render and through the Vercel `/api/v1/*` rewrite. Raw PDFs remain outside the repository and are not served by the website.

## Live Content Audit Follow-up

> **Checked:** 23 August 2026 after the source-governed Academy release.

The public landing page was corrected to remove unsupported counts, rate claims, mock-test claims, and provider guarantees. A subsequent live-dashboard inspection found older quick-action and ticker copy still referencing PYQs, mock tests, unverified notifications, rates, schemes, and service availability. Those claims are not part of the verified Academy release and are queued for replacement with accurate scope messages before the source-governed content cleanup is considered complete.

The corrected dashboard was deployed and visually verified on 23 August 2026. Its active view now identifies official text, visual maps, and Practice Questions; labels Office, Business, and Citizen as source-governed work in progress; and shows only status ticker messages that are true for the active Academy release.

The live Academy flow was also inspected on 23 August 2026: Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Post Office Guide Part I → Organisation. The reader rendered the backend visual blueprint, the HO/SO/BO vocabulary card, the full bounded historical Guide extract, and Practice Questions labelled as non-PYQ. The architecture map visibly kept current organisation information (Ministry of Communications → Department of Posts → Postal Services Board / Directorate → 23 Postal Circles + Base Circle → Regions → Postal/RMS Divisions) distinct from the historical Guide's sixteen-circle textbook wording. The next content release should make that current-versus-historical boundary still more explicit inside the diagram and add source-backed role/context layers.

## APS Completeness Correction

> **Prepared for release:** 23 August 2026. The Academy Organisation map previously named the Base Circle without explaining Army Postal Service (APS). The corrected source-governed seed now records the current Department of Posts Base Circle / APS text, a separately bounded APS personnel-process notice, and an Indian Army APS Corps cross-check. The visual explicitly presents Postal, RMS, and APS as a study grouping, while clearly stating that the current official page itself describes Postal/RMS Divisions and the Base Circle rather than assigning official portfolio titles to those three paths. Current-source and historical-textbook boundaries are rendered separately.

Commit `664496a` was pushed to `main` on 23 August 2026. After deployment polling, both the Vercel `/api/v1/academy/topics/p1-organisation` proxy and the Render backend topic route returned the APS-aware visual payload, including `Army Postal Service` and the explicit `historicalBoundary` metadata. Both production health routes reported the connected backend state.

The rendered Vercel Academy reader was then verified through the full learner path on 23 August 2026. It visibly shows the source-labelled **Base Circle — APS** column, the Armed Forces postal-communication purpose, the Addl DG APS / Major General statement, the Department of Posts personnel connection, and Postal / RMS / APS as a clearly caveated study grouping. The dual current-source and historical-textbook boundary cards render above the historical Post Office Guide extract, so the historic sixteen-circle wording is not presented as a current claim.

## Detailed Products and Services Chapter Foundation

> **Released:** 23 August 2026.

Commit `b4563d1` added ordered, source-governed chapter notes for Products and Services and three related visual blueprints. Vercel’s `p1-products-services` API payload was polled successfully and included the Letter, Letter Card, Post Card, Book Post, special-purpose mail, publication, Speed Post, postage/franking, Savings, PLI, RPLI, PMSBY/PMJJBY and APY notes alongside their source links. The reader was opened through **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services** and displayed the official source map, article-selection flow, Speed Post flow, postage/franking source boundary, and integrated detailed notes.

Commit `dbacf50` follows with a responsive visual-map layout correction. Its frontend deployment is reachable; the full learner-flow layout inspection is continuing separately so the result records visual behaviour rather than API availability alone.

The refreshed live navigation through **Academy → MTS / Postman / Mail Guard → Study Material** was also confirmed after the responsive release. Paper I and Paper II remained available and correctly scoped; the next check is the Paper I Products and Services reader layout itself.

The first refreshed browser pass reached the live Products and Services reader and confirmed the current chapter-note data, but the rendered first map still showed the previous horizontal-scroll treatment. This is treated as a frontend deployment/cache timing observation, not as completed responsive-layout verification; the release must be re-polled and re-opened before the correction is marked complete.

A forced browser reload reset this single-page application to the public entry page. The refreshed Academy learner path is therefore being re-entered before making a final responsive-layout conclusion.

The re-entry reached the refreshed dashboard and active MTS / Postman / Mail Guard exam selector successfully, with the same scoped Academy route and coming-soon exams intact.

The re-entered flow again reached **Study Material → Paper I** without an API or navigation regression. The next operation opens the updated Products and Services reader to validate the responsive map itself.

The final reopened Products and Services reader now visibly renders the article-selection flow as three complete responsive cards, with no horizontal clipping. The Speed Post flow follows the same responsive card pattern below it. The verified `dbacf50` correction therefore preserves the source-backed process sequence while keeping every node readable in the learner viewport.

Commit `0069955` was subsequently polled through the Vercel Academy proxy. The `p1-products-services` payload now includes the ordered IPPB doorstep-banking and Business Services notes, as well as the IPPB request-to-service visual blueprint. This confirms the live backend seed and Vercel proxy update; the broader Product and Services expansion remains ongoing.

Commit `9e29ffc` was then confirmed through the same live topic payload. Its detailed Monthly Income Scheme, Senior Citizens Savings Scheme and Public Provident Fund notes are live, each retaining its current-source link and dated operational boundary.

Commit `2095c7f` was confirmed through the Vercel Academy proxy after deployment. The detailed Public Provident Fund and Sukanya Samriddhi Account notes are live in the ordered Products and Services chapter payload, with their current-source links and explicit rate / condition boundaries retained.

Commit `b856530` was confirmed through the live Academy topic payload. The expanded savings module is live with detailed TD, KVP, MSSC, NSC and PM CARES for Children notes; the dated **1 July 2026 to 30 September 2026** rate-reference note; and the source-backed savings-concept map. MSSC is visibly source-bounded as no longer open for new accounts according to its current panel.

## Parcel Retail and Domestic Money Order Expansion

> **Released:** 23 August 2026.

Commit `57705f0` was confirmed through both the Vercel Academy proxy and the Render backend topic payload. Both public routes contain `note-p1-products-27-parcel-retail`, `note-p1-products-28-domestic-money-order`, `visual-p1-products-parcel-retail-flow`, and `visual-p1-products-money-order-flow`. The Parcel note preserves the official tariff’s 1 August 2026 effective-date boundary; the Money Order note preserves the current page’s payment and exception-path boundaries.

The live learner path reached the two process maps and the related source-backed chapter content. That inspection also found a blank **Historical textbook boundary** card on current-only visual payloads. Commit `0892d73` contains the targeted renderer correction. The first refresh after that push still showed the former label, so it was not treated as verified at that point.

After a deployment wait, a fresh learner flow was opened again through **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The Parcel Retail and Domestic Money Order maps now display only their populated **Current source boundary** card. The historical boundary remains visible only on the dual-boundary postage / franking map, where it is substantive. The release is therefore live-verified for content, API payload and visual rendering.

## Domestic Tariff Core Data

> **Released:** 23 August 2026.

Commit `b802d9b` added a separate, dated two-page Domestic Tariff source record, a core Letter/publication/Gyan Post rate note, and a responsive article-to-rate-band map. After the automatic deploy completed, both the Render Academy endpoint and the Vercel proxy returned `note-p1-products-41-domestic-tariff-core` and `visual-p1-products-domestic-tariff-map`. The reader-path visual verification is being completed through the normal Academy route; raw tariff PDF or binary assets remain absent.

The final live learner route—**Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**—rendered the Domestic Tariff comparison map with its 12 August 2026 current-page boundary. It showed the Letter, Letter Card/Post Card, Book Post, Literature for the Blind, publication / Gyan Post and product-specific-addition distinctions without presenting unscoped additions as general rates. The milestone is live-verified for API payload and reader rendering.

## Compact Mobile-First Reader

Commit `d518f8c` compacted the Academy reader’s visual maps, note cards, source-boundary panels, official-text blocks and practice cards. The automatic public deployment reached the live DAK 360 dashboard on 24 August 2026; the detailed Products and Services reader check is continuing through the standard learner route at mobile and desktop dimensions.

The completed desktop learner route rendered the compact map headers, reduced-padding layer cards and smaller source-boundary panels for Products and Services. It also showed the released **India Post Parcel Last Mile** current-source map after the Domestic Tariff map. The CSS uses a single-column compact mobile base, two columns from the medium / landscape breakpoint, and three columns only on extra-wide desktop screens; dedicated phone-width inspection remains part of the responsive completion check.

## English-Only, Official-First Reader

Commits `e5e470c` and `fcc3ef5` were checked through the live learner route on 24 August 2026: **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader now renders **Textbook source → Official study text → Chapter notes** before the “Visual connections for difficult concepts” material, and the former separate Hinglish guidance widget is absent. The live Products and Services screen showed the exact Paper I syllabus subtitle—“Mails, Banking and Remittances, Insurance, Stamps and Business”—with compact English-only notes and source links.

## Organisation Model Chapter: Point-Wise Architecture

> **Released and checked:** 24 August 2026.

Commit `cf6261c` expands the Organisation chapter into the reference coaching-book structure. Both the Render topic endpoint and the Vercel `/api/v1/academy/topics/p1-organisation` proxy returned the new source-bounded note IDs `note-p1-organisation-01-source-boundary` through `note-p1-organisation-05-historical-rms-path`, plus the focused `visual-p1-organisation-postal-field-path` and `visual-p1-organisation-rms-field-path` blueprints.

The full public learner route was rechecked: **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Organisation of the Department and Type of Post Offices**. The reader displays point-wise English chapter notes before the visual material, with clean bullets rather than literal markdown markers. It keeps the current Ministry of Communications → Department of Posts → Postal Services Board / Directorate → 23 circles / Base Circle / APS view distinct from the historical Guide’s sixteen-circle, E.D. office and RMS control wording. The original large current map is followed by focused historical Postal field-office and RMS maps, each with an explicit source boundary; no screenshot, Scribd content or 2019 chart label was used as current factual authority.

## Philately / Stamps Concept Boundary

> **Released and checked:** 24 August 2026.

Commit `0455f83` added the bounded `note-p1-products-50-philately` note and its source-linked visual connection to the Products and Services reader. The Render backend topic endpoint and the Vercel `/api/v1/academy/topics/p1-products-services` proxy returned the release markers after deployment polling. The checked official India Post Philately overview supports the narrow learning claim that a postage stamp is a postal-service prepayment token with a specified postal value and may also have a collectible or intrinsic value that differs from that postal value. It does **not** support current ordering, stock, account, tariff, validity or availability claims, so none are presented as learner facts.

The full learner route was re-entered cleanly on 24 August 2026: **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The English-only official-first reader loaded without an exception, retained the exact syllabus subtitle, and contained the Philately chapter note in its ordered source-linked sequence. A prior one-off client error followed an imprecise browser action; it did not recur on the clean route and no API or reader failure was reproduced.

## Organisation Official Charts and Seed Recovery

> **Released and visually checked:** 24 August 2026.

Commit `9eebd50` repaired the Render startup conflict in the Academy seed by upserting chapter notes on the stable `(topic_id, sort_order)` key. This prevents renamed Organisation notes from colliding with earlier seed rows. Commit `11ce2c7` then introduced the learner-approved official Organisation charts, and commit `ddb2b0a` changed the chart delivery to direct first-party India Post image URLs after private asset paths did not render publicly.

The live learner path was checked again through **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Organisation of the Department and Type of Post Offices**. The reader now starts with the direct official **Organisational Structure (As on 01.01.2025)** chart, the separately headed verbatim **Postal Services Board** member list, and the direct official **Department Of Posts — Functional Units (As on 01.12.2022)** chart. Both charts rendered as images rather than alternative text and remained clickable for full-size reading. Their current-versus-dated source boundaries were visible above the respective images. The Board list’s double-number presentation was corrected in the reader without changing the approved official names or order.

### Readability assessment before landscape treatment

The direct official 2025 Organisation chart is `1755 × 1241` pixels, while the direct official dated 2022 Functional Units chart is `1818 × 683` pixels. Both source images open successfully at their first-party URLs, but their dense labels are not comfortably readable at ordinary inline phone scale. The next reader update will preserve these official images as the authoritative originals and add an orientation-aware full-width landscape study-sheet presentation for close reading; the existing 2025-current and 2022-dated source boundaries will remain attached to the corresponding chart.

The untouched originals were saved only in a temporary local audit folder for dimension and readability inspection; they will not be committed, hosted, or substituted for their direct first-party source URLs.

Source-tile review confirms that the 2025 chart contains the official top-level Ministry / Minister of State, Secretary (Posts) / Chairperson Postal Services Board, Director General Postal Services, Postal Services Board member portfolios, and the `CPMsG of 23 Postal Circles` operation branch. The source will therefore remain visible as an original image rather than being replaced with a guessed reconstruction; the reader treatment will concentrate on clearer orientation, available viewport area and optional close viewing.

All four overlapping source tiles were reviewed in row-major order. The lower branches confirm only the labels legible in the official image, including Directorate-level support and the chart’s own acronym legend. No additional hierarchy labels will be invented or expanded into a replacement diagram.

The updated local learner flow visually confirms that each official chart now renders in a full-width, native-resolution landscape viewport with a visible horizontal scrollbar. The Functional Units sheet shows its official APS, CEPT, PLI, Postal Training Centre and RMS branches at readable close-view scale, while retaining its dated source boundary. The viewer’s landscape instruction and direct official-image link remain visible above the sheet.

DOM verification confirms that the 2025 image remains `1755` pixels wide inside an `877`-pixel horizontal viewport, and the dated 2022 image remains `1818` pixels wide inside an `892`-pixel horizontal viewport. Both viewports use `overflow-x: auto`; therefore, no landscape device is forced to downscale dense source labels to fit the available width.

Commit `577fba8` was pushed to `main` on 24 August 2026. Vercel returned the live Organisation topic through the full learner route, and Render remained healthy. The deployed reader visibly shows the landscape instruction, the current 2025 source boundary, the dated 2022 source boundary, native-resolution official chart sheets, and a horizontal close-reading scrollbar. The final production check confirms the Functional Units chart is readable at close-view scale without altering its approved official source content.

## Business Services: Individual Current-Source Cards

> **Released and checked:** 24 August 2026.

Commit `257269d` added a dedicated first-party India Post Business Services source record, six individually ordered current-source notes, and a compact decision map. The expansion separates **BNPL**, **Direct Marketing / Direct Post**, **Franking Solution**, **Media Post**, **e-Post**, and **e-Payment** instead of leaving them as a catalogue list. Each card uses labelled source-bound facts and retains an explicit boundary wherever a threshold, licence, tariff, agreement, network count, availability or commercial condition can change.

The Vercel `p1-products-services` topic proxy was polled after deployment and returned both `note-p1-products-56-e-payment` and `visual-p1-products-business-services-map`; Render health remained healthy. The live learner route was then opened through **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The chapter rendered normally with compact official-data cards, direct first-party source links and the new ordered Business Services sequence. The deployed e-Payment card visibly states the many-to-one collection concept and keeps biller-ID, tariff, network and live-eligibility fields behind its source boundary.

## Speed Post Parcel: Premium-Service Distinction

> **Released and checked:** 24 August 2026.

Commit `969414d` adds the individual `note-p1-products-57-speed-post-parcel`, its direct first-party premium source record and the `visual-p1-products-speed-post-parcel-map`. The current India Post panel supports the bounded premium-service concept, stated 35 kg maximum, available feature categories, separate Retail / Contractual tariff treatment and the page-stated **1 August 2026** effective date. The module does not merge these fields into India Post Parcel (Retail), Parcel Last Mile or a generic logistics claim.

The deployed Vercel topic proxy returned both the new note and visual IDs after polling, and the Render health route remained healthy. The standard public learner path was re-opened through **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The source-linked Speed Post Parcel card renders in the ordered compact-card sequence with its premium-service label, current-date boundary and separate source link. The associated decision map is also present in the live reader and visibly tells learners to choose the premium route before applying the current tariff table.

## International Letter Post: Dated International-Mail Boundary

> **Released and checked:** 24 August 2026.

Commit `51b23da` added `note-p1-products-58-international-letter-post`, the corresponding first-party International Letter source record, and `visual-p1-products-international-mail-map`. The Academy material distinguishes International Letter Post, Parcel Post and EMS before any country or tariff decision. It intentionally excludes changeable tariff, country availability, foreign acceptance, registration-charge, compensation-value and SDR-conversion claims from timeless study text because the official panel displays a **29 April 2024** content-update date.

The Vercel Products and Services API was polled until both the note and international-mail map IDs were present, while Render health remained healthy. The standard public learner route was refreshed through **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The live reader visibly shows the International Letter Post compact card with the 2024 date boundary and the separate decision map instructing learners to identify the post category before consulting current destination rules.

## IPPB DBT and BBPS Bill Payments: Separate Payment Concepts

> **Released and checked:** 24 August 2026.

Commit `caaff00` added separate source-governed cards for **IPPB Direct Benefit Transfer** and **IPPB Bill Payments**, with `visual-p1-products-ippb-payment-routes`. The module keeps DBT’s Aadhaar-linked IPPB Savings Account benefit-credit route distinct from BBPS bill collection. It retains the current-page nature of billers, payment channels, limits, NPCI/biller override conditions, charges and doorstep availability.

The Vercel topic API was polled until both note IDs and the payment-route map were deployed, while Render health remained healthy. A cache-busted public learner route was completed through **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader visibly showed the DBT card, the BBPS bill-payment card and the visual decision map, each with its current-source boundary.

## IPPB DoP Product Payment: Existing-Product Payment Route

> **Released and checked:** 24 August 2026.

Commit `5233c6f` added `note-p1-products-61-ippb-dop-product-payments`, its dedicated first-party IPPB source record and `visual-p1-products-ippb-dop-product-payments-route`. The compact card separates payment to active **SSA, PPF and RD** records and active **PLI/RPLI** policies from new-account opening, claims, withdrawal, balance viewing and closure. It preserves the page-stated record-identifier requirements, counter / doorstep / Mobile Banking route, PLI/RPLI standing-instruction feature, mobile-app exclusions and doorstep-charge boundary as current source fields.

After GitHub authentication was restored, the queued IPPB DBT/BBPS documentation commit and this module were pushed to `main`; `HEAD` and `origin/main` both resolved to `5233c6f`. The Vercel `/api/v1/academy/topics/p1-products-services` proxy and Render topic endpoint were then polled until they both returned the new note and visual IDs. The real learner route was opened through **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. In the rendered reader, the module appeared as ordered card **61** with its direct official source and the source-bound DoP Product Payment route map. No browser-side exception was captured on this clean learner path.

## IPPB e-NACH: Recurring Direct-Debit Mandate

> **Released and checked:** 24 August 2026.

Commit `9f105f1` added `note-p1-products-62-ippb-e-nach`, the first-party IPPB e-NACH source record and `visual-p1-products-ippb-e-nach-mandate-route`. The module keeps a recurring NACH e-Mandate distinct from one-time BBPS payment, DBT credit, transfer rails and DoP product payments. It retains the page-stated accepting-entity registration route, IPPB account / amount / frequency inputs, Aadhaar authorisation, bank alert, ACH Debit collection sequence, cancellation route, and current registration / insufficient-balance return charges.

Both the Vercel Products and Services topic proxy and the Render backend topic response were polled until they returned the e-NACH note and map identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **62** and the source-bound **“IPPB e-NACH: authorise the mandate before the scheduled debit”** visual map in the deployed chapter.

## IPPB QR Card: OTP-and-OVD-Validated Account Access

> **Released and checked:** 24 August 2026.

Commit `da44a29` added `note-p1-products-63-ippb-qr-card`, the dedicated first-party IPPB QR Card source record and `visual-p1-products-ippb-qr-card-access-flow`. The compact card and map preserve the page’s QR account-identity concept, OTP-plus-OVD validation, three-step access sequence, listed transaction categories, current availability boundary and loss/theft support route. They do not recast the QR Card as a remembered-PIN card, recurring mandate or transfer rail.

The Vercel Products and Services proxy and Render topic endpoint were both polled until the QR Card note and visual identifiers appeared. A cache-busted learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. In the rendered chapter, the reader search confirmed ordered card **63** and the source-bound **“IPPB QR Card: scan, validate identity, then complete the transaction”** access-flow map.

## IPPB AePS: Aadhaar-Linked Biometric Business Correspondent Banking

> **Released and checked:** 24 August 2026.

Commit `9258dcb` added `note-p1-products-64-ippb-aeps`, the dedicated first-party IPPB AePS FAQ source record and `visual-p1-products-ippb-aeps-transaction-map`. The module separates Aadhaar-linked, biometric Business Correspondent banking from IPPB QR Card OTP/OVD access, BBPS collection and e-NACH mandates. It preserves the page-stated participating-bank, Aadhaar-linkage and biometric prerequisites; named service set; bank / primary-account selection boundaries; RRN record field; issuer-bank and NPCI limit boundary; and current charge, failure and dispute conditions.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the AePS note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **64** and the source-bound **“IPPB AePS: establish Aadhaar linkage, authenticate biometrically, then use the stated service”** transaction map.

## IPPB Domestic Money Transfer: Walk-In Cash-to-Account Remittance

> **Released and checked:** 24 August 2026.

Commit `8a342f8` added `note-p1-products-65-ippb-domestic-money-transfer`, the dedicated first-party IPPB Domestic Money Transfer source record and `visual-p1-products-ippb-domestic-money-transfer-route`. The module separates a non-IPPB-account customer’s walk-in cash-to-account journey from IPPB account-holder transfer rails, AePS and India Post Money Order. It preserves the stated access-point / agent route, mobile-number remitter registration, beneficiary management, transfer and refund / complaint route, Full KYC temporary-pause boundary, and current service-charge boundary.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the Domestic Money Transfer note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **65** and the source-bound **“IPPB Domestic Money Transfer: register the walk-in remitter, add the beneficiary, then transfer cash to account”** journey map.

## IPPB Digital Life Certificate: Biometric Jeevan Pramaan Service

> **Released and checked:** 24 August 2026.

Commit `cfee953` added `note-p1-products-66-ippb-digital-life-certificate`, the dedicated first-party IPPB Digital Life Certificate source record and `visual-p1-products-ippb-digital-life-certificate-route`. The module distinguishes biometric life-certificate generation for an eligible pensioner from pension enrolment, payment, account opening and a universal agency-availability claim. It retains the stated pensioner / agency boundary, Aadhaar and mobile prerequisites, Post Office or doorstep request routes, required pension data, Pramaan ID result and current fee / doorstep-charge boundary.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the Digital Life Certificate note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **66** and the source-bound **“IPPB Digital Life Certificate: check pension-agency availability, authenticate biometrically, then receive Pramaan ID”** service map.

## IPPB Mobile Banking: DigiSmart Opening and Existing-Account Activation

> **Released and checked:** 24 August 2026.

Commit `9da068f` added `note-p1-products-67-ippb-mobile-banking`, the dedicated first-party IPPB Mobile Banking source record and `visual-p1-products-ippb-mobile-banking-access-map`. The module distinguishes DigiSmart app opening for a new customer from mobile-banking activation for an existing IPPB account. It retains the current registered-mobile, account / CIF / DOB, OTP and MPIN sequence, together with the page-listed app facilities and availability boundary.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the Mobile Banking note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **67** and the source-bound **“IPPB Mobile Banking: separate new DigiSmart opening from existing-customer activation”** access map.

## IPPB SMS Banking: Registered-Mobile Commands

> **Released and checked:** 24 August 2026.

Commit `50cc130` added `note-p1-products-68-ippb-sms-banking`, the dedicated first-party IPPB SMS Banking source record and `visual-p1-products-ippb-sms-banking-command-map`. The module distinguishes registered-mobile SMS access from mobile-app activation, QR Card use and AePS. It preserves the source-listed no-internet / all-handset / 24×7 boundary, current command destination, information and protection commands, and the Virtual Debit Card renewal timeframe boundary.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the SMS Banking note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **68** and the source-bound **“IPPB SMS Banking: use the registered mobile, choose the stated command, then retain the current boundary”** map.

## IPPB Missed Call Banking: Linked-Mobile Account Information

> **Released and checked:** 24 August 2026.

Commit `c0af36b` added `note-p1-products-69-ippb-missed-call-banking`, the dedicated first-party IPPB Missed Call Banking source record and `visual-p1-products-ippb-missed-call-banking-number-map`. The module separates linked-mobile enrollment from subsequent balance-enquiry and mini-statement calls, preserving the current no-internet / all-handset / 24×7 boundary and all three number-pair roles.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the Missed Call Banking note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **69** and the source-bound **“IPPB Missed Call Banking: register the linked mobile first, then use the separate account-information numbers”** map.

## IPPB Phone Banking: IVR and Agent-Assisted Service

> **Released and checked:** 24 August 2026.

Commit `7c5d3b6` added `note-p1-products-70-ippb-phone-banking`, the dedicated first-party IPPB Phone Banking source record and `visual-p1-products-ippb-phone-banking-service-map`. The module preserves the 155299 call route, the IVR-versus-agent-assisted relationship, the page-listed 24×7 / language statements, and its bounded information, statement, query and Doorstep Banking-request functions.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the Phone Banking note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **70** and the source-bound **“IPPB Phone Banking: call 155299, use IVR or agent assistance, then choose the listed service”** map.

## IPPB CELC Services: Aadhaar Mobile Update and Under-Five Enrolment

> **Released and checked:** 24 August 2026.

Commit `ff4f108` added `note-p1-products-71-ippb-celc-service`, the dedicated first-party IPPB CELC source record and `visual-p1-products-ippb-celc-service-map`. The module separates Aadhaar mobile-number update from child enrolment below five years, retaining the page-listed ₹75 including-tax update charge, nil child-enrolment charge, selected-Post-Office availability and assisted-service boundaries.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the CELC note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **71** and the source-bound **“IPPB CELC: choose Aadhaar mobile update or under-five child enrolment, then check the current assisted-service boundary”** map.

## IPPB Merchant App: Current-Account Payment Acceptance

> **Released and checked:** 24 August 2026.

Commit `9e86930` added `note-p1-products-72-ippb-merchant-app`, the first-party IPPB Merchant source record and `visual-p1-products-ippb-merchant-app-flow`. The module preserves the Current Account / merchant-agreement condition, registered-mobile activation sequence, real-time linked-account settlement, Dashboard transaction-history and the narrow RRN/OTP void boundary.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the Merchant App note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **72** and the source-bound **“IPPB Merchant App: register a current-account merchant, activate the app, then accept listed customer payments”** map.

## IPPB Salary Account: Balance Cap, POSA and DoP Staff Table Boundary

> **Released and checked:** 24 August 2026.

Commit `2c9f432` added `note-p1-products-73-ippb-salary-account`, the first-party IPPB Salary Account source record and `visual-p1-products-ippb-salary-account-map`. The module preserves the ₹2 lakh balance cap, linked-POSA excess / no-POSA restriction, single-holder rule and EOD / quarterly interest timing. It expressly separates the detailed **Department of Posts staff** rate-and-charge table from general Salary Account FAQ claims.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the Salary Account note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **73** and the source-bound **“IPPB Salary Account: keep the ₹2 lakh balance boundary, then apply the correct Salary Account source panel”** map.

## IPPB Premium Savings Account: Subscription and Renewal Lifecycle

> **Released and checked:** 24 August 2026.

Commit `33874d6` added `note-p1-products-74-ippb-premium-savings-account`, the first-party IPPB Premium Savings Account source record and `visual-p1-products-ippb-premium-savings-account-map`. The module preserves the stated 10+ KYC entry condition, subscription and renewal charges, ₹2 lakh / linked-POSA relationship, listed premium benefits, rate boundaries and the 90-day non-payment downgrade / 180-day cooling-period lifecycle.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the Premium Savings Account note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **74** and the source-bound **“IPPB Premium Savings Account: qualify, retain the ₹2 lakh / POSA boundary, then protect the renewal lifecycle”** map.

## IPPB SHG Savings Account: Group-Only Services and Exclusions

> **Released and checked:** 24 August 2026.

Commit `55902a1` added `note-p1-products-75-ippb-shg-savings-account`, the first-party IPPB SHG Savings Account source record and `visual-p1-products-ippb-shg-savings-account-map`. The module preserves group-only eligibility, paperless Postman/GDS assistance, the ₹2 lakh end-of-day cap, zero-cost and quarterly-interest fields, and the explicit unavailable-service boundary rather than borrowing personal-account functions.

The Vercel Products and Services proxy and Render topic endpoint were polled until they both returned the SHG Savings Account note and visual identifiers. A cache-busted real learner route completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services**. The reader search confirmed ordered card **75** and the source-bound **“IPPB SHG Savings Account: keep the group-only account purpose, ₹2 lakh limit and unavailable-service boundary together”** map.

## Compact Domestic Booking Tariff Charts: Article, Weight and Destination Bands

> **Released and checked:** 25 August 2026.

Commit `4522286` added compact backend-owned rate tables for the current Domestic Tariff page, India Post Parcel (Retail), Speed Post Parcel (Retail), and the opening Speed Post Document slab. The reader now supports a responsive tariff-table blueprint: a small-screen learner can swipe the table horizontally without losing Local, Within State, Zone / Metro, or Other States columns. The card keeps basic Letter, Letter Card, Post Card, Book Post, Gyan Post and Literature for the Blind rates close to their product conditions.

Both `https://dak-360.vercel.app/api/v1/academy/topics/p1-products-services` and `https://dak-os-backend.onrender.com/api/v1/academy/topics/p1-products-services` were polled until they returned `note-p1-products-77-domestic-tariff-compact-charts` and `visual-p1-products-domestic-tariff-charts-2026`. The real live learner route then completed **Academy → MTS / Postman / Mail Guard → Study Material → Paper I → Products and Services** on the renamed frontend. The reader contained the compact card and rendered the **India Post Parcel (Retail) — rates effective 01.08.2026** table with all four destination bands and every 500 g–5 kg / additional-kg row.

The chart preserves two separate date boundaries: the Domestic Tariff page is last reviewed 12 August 2026 and does not state its own tariff-effective date; the Retail parcel pages state 1 August 2026 effectiveness under S.O. 4241(E), with GST as applicable. The live rate tables are revision aids, not a substitute for direct source checking of locality, zone, GST, acceptance and service availability at booking time.
