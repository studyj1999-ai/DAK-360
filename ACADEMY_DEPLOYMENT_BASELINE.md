# Academy Deployment Baseline

> **Checked:** 23 August 2026. This record documents the live stable baseline before any Academy integration from the protected preview branch.

| Endpoint | Observed status | Interpretation |
|---|---:|---|
| `https://dak-os.vercel.app/` | `200` | Stable public frontend is available. |
| `https://dak-os.vercel.app/api/v1/health` | `200` | Vercel rewrite reaches the Go backend; database reports connected. |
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
