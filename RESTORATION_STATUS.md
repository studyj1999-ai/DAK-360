# DAK OS Restoration Status

## Verified deployment baseline

On 23 August 2026, the production `main` branch was restored with reversible commit `0bc0cf2`, which reverts the transition merge while preserving that work on `migration/text-backend-unification`.

| Path | Verification result |
|---|---|
| Vercel homepage | HTTP 200 and the DAK OS landing interface rendered successfully. |
| Vercel API rewrite | `GET /api/v1/health` returned HTTP 200. |
| Render Go backend | `GET /api/v1/health` returned HTTP 200 with a connected database. |
| Academy backend API | `GET /api/v1/academy/syllabus` returned HTTP 200 through Vercel. |

## Preservation points

The completed transition work is preserved on `migration/text-backend-unification`. The original pre-restore transition merge remains reachable through `safety/pre-text-migration-8ce28cb`. All future migration work must remain additive on the migration branch until it passes build, deployment, and regression checks.
