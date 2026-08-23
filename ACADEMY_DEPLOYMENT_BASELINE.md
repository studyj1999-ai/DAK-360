# Academy Deployment Baseline

> **Checked:** 23 August 2026. This record documents the live stable baseline before any Academy integration from the protected preview branch.

| Endpoint | Observed status | Interpretation |
|---|---:|---|
| `https://dak-os.vercel.app/` | `200` | Stable public frontend is available. |
| `https://dak-os.vercel.app/api/v1/health` | `200` | Vercel rewrite reaches the Go backend; database reports connected. |
| `https://dak-os-backend.onrender.com/api/v1/health` | `200` | Render Go backend is healthy; database reports connected. |
| `https://dak-os-backend.onrender.com/api/v1/academy/syllabus` | `200` | The restored legacy Academy syllabus handler remains live. |
| `https://dak-os-backend.onrender.com/api/v1/academy/exams` | `404` | Expected on stable `main`: the new database Academy routes are not integrated there. The same endpoint is registered and unit-tested on the protected preview branch. |

The live `404` must not be treated as a user-facing failure of the stable application. It is the deliberate consequence of reverting the unverified Academy deployment. Before integration, the preview branch must be deployed through a safe path or otherwise proven with the Render build context, then the live endpoint suite must be checked again after a controlled `main` update.
