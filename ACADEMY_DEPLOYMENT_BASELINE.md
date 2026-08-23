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
