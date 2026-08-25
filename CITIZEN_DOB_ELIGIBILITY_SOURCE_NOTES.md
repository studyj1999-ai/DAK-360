# Citizen DOB Eligibility Check — Source Notes

**Reference date:** 25 August 2026. The planned Citizen check will return only **age-screening outcomes**, not personalised financial recommendations or final eligibility decisions.

| Source | Retrieved official criteria relevant to DOB | Safe UI treatment |
|---|---|---|
| [India Post Saving Schemes](https://www.indiapost.gov.in/banking-services/savings) — last reviewed 12 August 2026 | Lists the savings-scheme family and confirms that date-of-birth proof is mandatory for Sukanya Samriddhi Account; it also requires guardian KYC for minor accounts. | Link as the current first-party source. Do not infer final scheme eligibility from DOB alone. |
| [National Savings Schemes at a glance](https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=27) | SCSS: age 60+; 55 to under 60 only for retirement cases subject to conditions; retired Defence Services personnel from age 50 subject to conditions. Sukanya Samriddhi Account: a guardian opens in the name of a girl child until the child attains age 10. | DOB-only check may show **age-screened** result; it must label retirement, Defence-status, guardian, gender and other requirements as additional verification needed. |
| [SCSS Scheme Rules](https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=168) | Rule 3 gives the age thresholds and supporting retirement-condition requirements. | Use 60+ as a direct age screen; show 55–59 and 50–59 cases as conditional, never as eligible solely from DOB. |
| [India Post PLI](https://www.indiapost.gov.in/insurance-services/pli) — last reviewed 12 August 2026 | Identifies the covered employment groups for PLI. The retrieved page does not itself state a DOB-only entry-age rule. | Mark PLI as **additional source/occupation check required**, not DOB-eligible or ineligible. |

## Implementation boundary

The first release should assess only the following DOB-driven categories:

1. **SCSS age screening**: 60+ passes the age screen; ages 55–59 and 50–59 show a conditional result requiring the official retirement or Defence evidence; under 50 fails the age screen.
2. **Sukanya Samriddhi Account**: the child’s DOB is required; under 10 shows an age-screened result, while 10+ does not. Guardian and girl-child requirements remain explicit additional conditions.
3. **General adult/minor routing**: DOB can classify the person as a minor or adult, but no additional scheme should be represented as fully eligible from age alone without a retrieved official rule.

The check must show the source URL, retrieval date and an explicit reminder to verify the current first-party terms before opening an account or policy.

## Local navigation checkpoint

On 25 August 2026, the local dashboard showed **Calculators** as its own primary navigation destination beside **Citizen**. The Citizen cleanup therefore removes its embedded postage calculator rather than adding another calculator entry.

The local Citizen menu was also checked on 25 August 2026. It shows a single **Scheme Eligibility Check** entry, no Citizen postage calculator and no separate savings-scheme handoff; its initial DOB screen displays the source-review boundary before any result is calculated.

For the implementation check, a controlled ISO DOB value of `1960-01-01` produced age **66** and the SCSS **Age screen passed** state in the local runtime. This verifies the calculation itself independently of the browser date-picker’s locale-specific text formatting.

The production dashboard was rechecked on 25 August 2026 after the Citizen deployment probe. It presents **Calculators** as a separate primary destination beside **Citizen**, matching the intended single-calculator navigation model before the Citizen detail path is opened.
