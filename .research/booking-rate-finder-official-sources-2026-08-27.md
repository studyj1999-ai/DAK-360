# Postal Booking Rate Finder — Official Source Review

## Reference date

This review was performed on 27 August 2026.

## Verified official capabilities

The India Post **Calculate Postage** page accepts domestic or international service selection, article kind, origin PIN or location, destination PIN or location, and weight. It then offers a **Get Available Services** action. The page was last reviewed by India Post on 12 August 2026.

The India Post Domestic Tariff page provides current base postage tables for Letters, Letter Cards, Postcards, Book Post, Periodical Post, Literature for the Blind, Registered Newspapers and Gyan Post. Its content was also last reviewed on 12 August 2026.

The India Post Domestic Speed Post Document page states the current local and nationwide prices for consignments up to 50 grams and identifies its applicable GST qualification; it also provides the document weight and dimension boundary.

## Scope boundary

The existing local `tariffData.ts` is marked as effective from 1 October 2020 and includes simplified parcel logic. It must not power a feature that claims to provide the latest tariff.

The safest first Booking Rate Finder is therefore a compact original DAK 360 journey that gathers article type, origin and destination PIN or place, and weight, then sends the user to India Post's official calculator for a current returned quote. First-party base tariffs can appear only where their current India Post table was verified. The application must not invent a PIN-to-distance zone or quote a postal-service rate from stale local tables.

The India Post calculator bundle contains internal tariff-request paths but does not document a public API contract. Its runtime resource list did not expose an independently callable tariff endpoint after a sample PIN entry. DAK 360 should therefore not depend on the observed internal client implementation for an in-app latest-rate quote.

## First-party references

- India Post Domestic Tariff: https://www.indiapost.gov.in/mailproducts/domesticservices/domestictariff
- India Post Calculate Postage: https://www.indiapost.gov.in/calculate-postage
- India Post Domestic Speed Post Document: https://www.indiapost.gov.in/mailproducts/premiumservices
- India Post PLI: https://www.indiapost.gov.in/insurance-services/pli
- India Post RPLI: https://www.indiapost.gov.in/insurance-services/rpli

## Insurance check boundary

The PLI page describes the covered employment groups, including Central and State Government employees, defence and para-military services, public-sector undertakings, banks, educational institutions, local bodies, specified professionals and employees of listed companies. The RPLI page describes its purpose as insurance cover for rural people in India, particularly weaker sections and women workers.

A DAK 360 Customer Advisor check may therefore capture date of birth for display, PLI employment category and rural-resident self-declaration, then report a **preliminary fit** with an official PLI/RPLI link. It must not calculate insurance premium, maturity or bonus values or present a final eligibility verdict because policy, entry age, sum assured, term and underwriting rules remain policy-specific.
