# Citizen Post-Office Lookup: Source Boundary

**Research date:** 27 August 2026

| Source | Verified capability | Product decision |
| --- | --- | --- |
| [India Post — Locate Post Office](https://www.indiapost.gov.in/locate-postoffice) | The Department of Posts provides an official Locate Post Office page with search by PIN code, State & District, and office name. The official surface requires CAPTCHA interaction. | Link users to this official page rather than automating it or using the current unverified `api.postalpincode.in` endpoint as an “official India Post API.” |
| [India Post — Digital Address Services](https://dac.indiapost.gov.in/) | India Post provides public Digital Address Services, including Know Your Pincode and Know Your DIGIPIN. | Offer this as a supplementary official location path; do not infer tariff zones, routes or pricing from the result. |

## Implementation decision

The Citizen feature must be labelled **Find Post Office**, not “India Post source” for the unverified third-party API. It should explicitly open the official India Post finder for searchable results and preserve the user’s official CAPTCHA interaction. No local API should claim first-party provenance until India Post publishes a documented public API contract.
