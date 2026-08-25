# Products and Services source-browser audit

## Local API check — 25 August 2026

`GET /api/v1/academy/topics/p1-products-services` returns a successful source record through the local proxy and directly from the Go backend. The payload contains `topic`, `studyMaterial`, `visuals`, `chapterNotes` and `questions`; the active browser uses only `studyMaterial.officialExtract`, the stored source references and the source page-reference metadata.

The first local component request displayed an unavailable boundary even though a later browser fetch returned `200`. The client currently aborts all Academy requests after eight seconds. That limit can make a cold or temporarily slow source response appear unavailable. The active source browser should therefore allow a longer bounded wait and provide an explicit retry control; it must not fall back to static scheme, rate, document or eligibility data.

## Restored Business-card checkpoint — 25 August 2026

The current local workspace retains exactly three compact Business entries—**Customer Advisor**, **Products & Services**, and **Claim Procedure Guide**—with the separate Calculator workspace and Citizen public journeys outside this menu. The next verification is the restored backend-owned detail-card rendering for each retained entry.

The local Products & Services view now enters the restored **BUSINESS CATALOG** shell and waits for `/api/v1/business/catalog`. Its pending state is expected before the newly added Go Business endpoint is pushed and deployed; no frontend static fallback is used.
