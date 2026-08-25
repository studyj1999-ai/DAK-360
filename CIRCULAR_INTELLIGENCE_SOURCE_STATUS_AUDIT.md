# Circular Intelligence source-status audit

## Local visual check — 25 August 2026

The redesigned registry is compact, searchable and category-filterable. Every displayed record carries the **SOURCE ATTACHMENT REQUIRED** status, and the page states that an original circular or first-party source must be attached and checked before use as an operational instruction.

The dashboard sidebar retains distinct primary entries for **Office**, **Business**, **Calculators** and **Citizen**. It does not duplicate calculator entry points inside the dashboard feature cards.

The local Business menu contains only **Customer Advisor**, **Products & Services** and **Claim Procedure Guide**. Its Products and Services view starts with the **CURRENT FIRST-PARTY SOURCE** boundary and an Academy-backed source-record loading state rather than a locally asserted tariff, policy or eligibility card.

## Public deployment checkpoint — 25 August 2026

After release commit `f461387`, the deployed Go endpoint `GET /api/v1/office/rules` returned backend-owned reference metadata with `SOURCE_ATTACHMENT_REQUIRED` status. The public dashboard retained separate **Office**, **Business**, **Calculators** and **Citizen** navigation destinations without restoring duplicate calculator cards.

At the first public UI check, the browser continued to render the preceding four-item Office menu even with a cache-busting URL, while the Vercel proxy already reached the new Go Office endpoint. A final frontend propagation check is required before marking the public Office verification task complete.

A second public check after an additional propagation wait still returned the preceding frontend build. The backend release is live; the Vercel frontend deployment requires a separate refresh/redeploy check before the reduced Office UI can be verified publicly.

The subsequent main-branch documentation push also did not change the served frontend dashboard. The pushed commits and backend endpoint are available, but the public Vercel UI is still on the prior build at the time of this automated verification.

The local Next.js build remains available on port 3001 for retained-workspace verification independently of the stale public Vercel frontend deployment.

After the restored Business release was pushed, the public Vercel dashboard still served the preceding frontend build, while the live Go backend Business catalog endpoint and the locally verified restored Business cards were available. Public Business-card verification remains blocked only by the stale Vercel frontend deployment.

Before release, legacy descriptive snippets and stored reference issue dates must be presented as unverified metadata or suppressed. They must not read as confirmed rate changes, effective dates, operational scope, eligibility conditions, payment claims or other current instructions while the original circular remains unavailable.
