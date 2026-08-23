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
