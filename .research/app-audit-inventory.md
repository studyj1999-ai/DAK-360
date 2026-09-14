# DAK 360 Active Feature Audit Inventory

Checked on 26 August 2026.

The visible shell exposes Dashboard, Academy, Office, Business, Citizen, Calculators, DAK AI and Settings. Hidden routes include Circular Intelligence, Analytics, Knowledge, products, financial intelligence, advisory, claims, calendar, developer and admin tools. Existing automated tests are concentrated in Academy, Office navigation and Calculators; the broad active-feature surface has limited regression coverage.

Live local endpoint checks passed for pincode lookup, geocoding, weather, knowledge-ingest status and question intelligence. The knowledge endpoint currently reports zero ingested documents, so UI must not claim a populated live knowledge library.

Confirmed repair candidates from source review:

- Products & Services routes its calculator action to Financial Intelligence rather than the global Calculators section.
- Circular Intelligence's upload process is simulated and creates a hardcoded demonstration record.
- Citizen tracking probes the India Post website directly in the browser before opening the external tracking page; this is likely to fail under browser cross-origin restrictions and should not show a false “found” result.
- Multiple product and claim records contain old quarter labels, inconsistent PLI/RPLI bonus statements, and unverified operational timelines. They require an official-source refresh or a clear source boundary before being shown as current facts.

The local landing-page dashboard action was invoked during final browser validation. The browser interaction adapter did not transition on indexed clicks, so the DOM click was used to verify the same visible control path.
