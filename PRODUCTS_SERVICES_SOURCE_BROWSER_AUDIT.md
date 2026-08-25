# Products and Services source-browser audit

## Local API check — 25 August 2026

`GET /api/v1/academy/topics/p1-products-services` returns a successful source record through the local proxy and directly from the Go backend. The payload contains `topic`, `studyMaterial`, `visuals`, `chapterNotes` and `questions`; the active browser uses only `studyMaterial.officialExtract`, the stored source references and the source page-reference metadata.

The first local component request displayed an unavailable boundary even though a later browser fetch returned `200`. The client currently aborts all Academy requests after eight seconds. That limit can make a cold or temporarily slow source response appear unavailable. The active source browser should therefore allow a longer bounded wait and provide an explicit retry control; it must not fall back to static scheme, rate, document or eligibility data.
