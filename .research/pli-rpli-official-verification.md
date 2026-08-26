# PLI/RPLI Calculator Verification Notes

Checked on 26 August 2026 against public India Post sources.

## Official observations

- India Post's public quote flow requires date of birth, product type, product name, sum assured, and a maturity or premium-ceasing date. A generic age-band-only formula cannot reproduce its quote.
- India Post's PLI premium-table area publishes separate documents by policy type, including endowment, convertible whole life, anticipated endowment, joint life and whole life assurance tables.
- The official India Post customer FAQ states that RPLI entry eligibility is 19–55 years for permanent rural residents ordinarily resident in India, subject to further conditions; non-standard age proof has a narrower 19–45 range.
- The official RPLI policy document distinguishes policy-specific maturity and benefits. For example, Whole Life has an age-80 maturity basis; Endowment has an elected maturity age; Anticipated Endowment has 15- and 20-year terms plus survival benefits; and 10-year Gram Priya has a different money-back schedule.
- The published RPLI document includes policy-specific historic “last declared” bonus rates, not one universal 20-year maturity formula.

## Calculator consequence

The existing generic local PLI/RPLI rate table and universal `sum assured + 20 years of bonus` result must not be presented as an exact premium or maturity benefit. The calculator should either use official policy-specific tables/quotes with all required inputs, or remain a clearly bounded eligibility and official-quote launcher.

## Sources

- https://www.indiapost.gov.in/insurance-services/pli
- https://www.indiapost.gov.in/insurance-services/rpli
- https://pli.indiapost.gov.in/CustomerPortal/FAQ.action
- https://pli.indiapost.gov.in/CustomerPortal/loadQuotePage.action
- https://pli.indiapost.gov.in/CustomerPortal/Documents/Rural%20Postal%20Life%20Insurance_Intro_Eligibility_Features.pdf
