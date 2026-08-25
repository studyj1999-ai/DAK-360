# Products and Services source-browser audit

## Local API check — 25 August 2026

`GET /api/v1/academy/topics/p1-products-services` returns a successful source record through the local proxy and directly from the Go backend. The payload contains `topic`, `studyMaterial`, `visuals`, `chapterNotes` and `questions`; the active browser uses only `studyMaterial.officialExtract`, the stored source references and the source page-reference metadata.

The first local component request displayed an unavailable boundary even though a later browser fetch returned `200`. The client currently aborts all Academy requests after eight seconds. That limit can make a cold or temporarily slow source response appear unavailable. The active source browser should therefore allow a longer bounded wait and provide an explicit retry control; it must not fall back to static scheme, rate, document or eligibility data.

## Restored Business-card checkpoint — 25 August 2026

The current local workspace retains exactly three compact Business entries—**Customer Advisor**, **Products & Services**, and **Claim Procedure Guide**—with the separate Calculator workspace and Citizen public journeys outside this menu. The next verification is the restored backend-owned detail-card rendering for each retained entry.

The local Products & Services view now enters the restored **BUSINESS CATALOG** shell and waits for `/api/v1/business/catalog`. Its pending state is expected before the newly added Go Business endpoint is pushed and deployed; no frontend static fallback is used.

After deployment, the live endpoint returns twelve catalog records, and the local `/api/v1/business/catalog` proxy returns a `200` envelope with `status: "success"` and a twelve-item `data` array. The displayed unavailable state was created before the endpoint propagated and can be refreshed through the component retry control.

After retry, local verification confirmed the backend-driven catalog renders twelve compact colourful cards—Savings Account, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF, PLI, RPLI and IPPB—plus a selectable detailed scheme card. The detail card visibly includes overview, highlights, customer checks, legacy document checklist, claim/service notes, rate status, content-review status and the official source link.

The local Customer Advisor also loads five compact backend-owned customer-need cards—monthly saving, regular income, long-term saving, insurance, and claim or settlement—while retaining a clear non-recommendation and no-personal-data boundary.
