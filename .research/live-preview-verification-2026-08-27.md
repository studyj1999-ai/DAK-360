# Live Preview Verification — 27 August 2026

## Academy

- Live URL checked: `https://dak-360.vercel.app`.
- The DAK 360 dashboard loaded successfully.
- The first Academy attempt showed the fallback state: **“Academy data is unavailable. signal is aborted without reason.”**
- After the 20-second cold-start-safe timeout release, the Academy exam list loaded successfully from the live Go backend.

## Observed live result

- The Academy entry now reaches the live active MTS / Postman / Mail Guard exam card without an unavailable-data state.
- The live Paper II route reaches all three source-backed topics: Delivery and Customer-Facing Postal Operations, Head Postman and Postman Operations, and RMS and Mail Guard Operations.
- The Delivery Paper II reader shows its source-bounded delivery visual map before a continuous official-source reader. Short source fields remain in context rather than becoming large isolated cards.
- The live Business home exposes the requested Savings Schemes, Postal Insurance and Postal Articles & Booking groups. Claim Intelligence and Financial Intelligence remain available as separate unchanged entries.
- The live Savings Schemes view renders a compact grid with all nine intended scheme cards and a concise horizontally scrollable filter row.
- A stale legacy label remains on the SSY card: it says `Q3 FY26` although the current shared rate layer is for Q2 FY 2026–27. This must be corrected before treating the view as fully verified.
- The Postal Insurance view renders exactly the two separated PLI and RPLI cards with a compact filter row and no Savings Scheme cards mixed into the insurance group.
- The live insurance view explicitly identifies the official-quote and policy-claim-guidance boundary in its heading.

## Follow-up detail review

- Opening the live PLI card shows the correct visual hierarchy: compact Insurance card, selected-state panel, tabbed detail modal and an official-quote warning.
- However, its legacy overview text still presents unsupported/static claims such as annual 2024–25 bonus figures, a `30 days` claim-settlement assertion, surrender/loan timing and broad eligibility wording. These claims conflict with the source-bound policy and must not remain on the live insurance panel without first-party verification.
