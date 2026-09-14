# PLI/RPLI New Policy Quote Boundary — 27 August 2026

## Verified first-party publication surfaces

| Surface | URL | Verified displayed information | Product-use boundary |
|---|---|---|---|
| Department of Posts PLI | https://www.indiapost.gov.in/insurance-services/pli | PLI is an insurance service, the PLI page exposes Scheme, Customer Guide and Premium Table navigation, and the page states it was last reviewed on 12 August 2026. | Do not call PLI a savings interest-rate product or infer a maturity return from a generic rate. |
| Department of Posts RPLI | https://www.indiapost.gov.in/insurance-services/rpli | RPLI is an insurance service for rural public and exposes RPLI Schemes, Customer Guide and Premium Table navigation; page last reviewed 12 August 2026. | Do not infer a generic age, premium, term or benefit figure from its descriptive landing-page text. |
| Official India Post PLI/RPLI Quote & Application | https://pli.indiapost.gov.in/CustomerPortal/loadQuotePage.action | The quote form explicitly asks for date of birth, gender, product type, product name, sum assured and related policy details; it also asks for a mobile number, name, PIN and other application data. | The DAK 360 client-only planner may collect only non-stored planning facts. It must link out for the official quotation and must not impersonate the official application or calculate a quotation without the official quote response. |

## Dashboard rules

1. Show the PLI/RPLI policy-family names and the customer-entered DOB, sum assured, premium frequency, premium commitment and a term-discussion calendar as a **discussion planner**.
2. Any visible 7/10/15/20/25-year list must say it is an explored discussion term, not confirmation that every term is available for every policy or age.
3. Maturity/death benefit language must remain **sum assured plus applicable official bonus**, subject to policy status and deductions. A numeric figure only combines copied official-policy / official-quote values.
4. The app must never collect an actual official-quote applicant’s mobile number, name, email, PIN, gender or application verification field for a local quote result.

## Additional official quote-form discovery — 27 August 2026

The official India Post quote page (website last updated 29 January 2026) has a public product-name request at:

`https://pli.indiapost.gov.in/CustomerPortal/loadProductNames.action?quoteFormBean.selectedProductType=<PLI|RPLI>&dateTime=<value>`

The PLI response lists **Santosh, Suraksha, Sumangal, Suvidha, Children Policy and Yugal Suraksha**, confirming the existing DAK 360 PLI family inventory. The on-page JavaScript requires a DOB before it loads product rules / age lists, and those dependent values must not be treated as an unrestricted public static term table.

Search discovered India Post `api/documents/file/...` endpoints described as premium tables, but the endpoint responses available in this session contained `data.content: null`. No dated premium, bonus or policy-term figure from those search snippets was adopted.

## Official plan-specific term discovery — 28 August 2026

The first-party RPLI product guide at https://pli.indiapost.gov.in/CustomerPortal/Documents/Rural%20Postal%20Life%20Insurance_Intro_Eligibility_Features.pdf publishes plan-specific maturity/term structures. It describes Gram Suraksha as payable at age 80 or death, Gram Santosh with maturity ages 35, 40, 45, 50, 55, 58 and 60, Gram Suvidha as having a five-year conversion option but without a complete maturity-age matrix in the extracted guide, Gram Sumangal with 15-year and 20-year terms and survival milestones, Gram Priya as a 10-year rural money-back policy, and Bal Jeevan Bima without a complete maturity-term matrix in the extracted guide.

The same guide includes historical “last declared bonus” figures. Because the document is undated in the retrieved text and the current India Post page exposes live Premium Table and Quote navigation, those historical bonus values are not treated as current rates in the application. The UI may use the verified plan identity and term/maturity structure with source attribution, but current premium, bonus and final benefit amounts remain official-quote or official-record inputs.

The official quote form at https://pli.indiapost.gov.in/CustomerPortal/loadQuotePage.action asks for DOB, product type, product name, sum assured and maturity date/premium-ceasing date, confirming that plan-specific availability is dependent on the applicant profile and quote flow rather than a universal fixed term list.

## Official FAQ and quote-form term boundaries — 28 August 2026

The official FAQ at https://pli.indiapost.gov.in/CustomerPortal/FAQ.action confirms that Endowment Assurance and YugalSuraksha loan routes begin after 3 years, while Whole Life Assurance and Convertible Whole Life routes begin after 4 years; it also states that AEA does not have a loan facility. The FAQ states that PLI/RPLI maturity or death benefits involve sum assured with accrued bonus, but these statements do not provide a current policy-specific premium table.

The official customer-guidelines page at https://pli.indiapost.gov.in/CustomerPortal/mCustomerGuidelines.action describes maturity/survival claims as arising on completion of the term of the particular plan, and requires policy-specific fields such as sum assured, acceptance date, premium frequency, survival-benefit date, maturity date and loan particulars. Its PLI/RPLI claim sections also distinguish death cases by the three-year boundary and natural/unnatural cause, while surrender depends on policy type and term.

The official quote form at https://pli.indiapost.gov.in/CustomerPortal/loadQuotePage.action asks for DOB, gender, product type, product name, sum assured and maturity date/premium-ceasing date. This confirms that the customer-facing planner must not expose a universal term list for every policy and age; it should show only verified policy-specific options and otherwise direct the customer to the official quote flow.
