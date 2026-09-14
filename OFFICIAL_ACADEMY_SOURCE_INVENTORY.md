# Official Academy Source Inventory

## Audit Result

The restored repository contains **no stored PDF, DOC, or DOCX copy** of the syllabus-referenced manuals. It contains legacy frontend text that cites manuals and guides, but those citations and excerpts are **not treated as the authoritative source corpus** for the rebuilt Academy. The user subsequently supplied three manual PDFs, which are the controlled study-source inputs listed below.

## Verified First-Party Sources Located

| Syllabus source | Availability | Official source | Use in Academy |
|---|---|---|---|
| Post Office Guide Part I | Available | [India Post PDF](https://www.indiapost.gov.in/documents/documents/ManualsGuides/PO_Guide_Part-1.pdf) | Source-map Paper I and Paper II guide topics; treat variable rates and current service conditions separately. |
| Postal Manual Volume V | India Post guide index search result identifies a current PDF entry dated 27 September 2025; direct page content currently returned no data | [India Post Guidelines](https://www.indiapost.gov.in/documents/guidelines) | Do not ingest legacy excerpts until the authoritative PDF is obtained or supplied. |
| Postal Manual Volume VI Part III | No first-party downloadable PDF was confirmed in the current audit | Not confirmed | User upload or a first-party link is required before official extracts are added. |
| Postal Manual Volume VII | Available | [India Code PDF](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_37_95_00001_189806_1523337883021&type=regulation&filename=PM_VOL_7.pdf) | Source-map the listed Paper II RMS and Mail Guard topics. |
| Uploaded examination syllabus pages | Available | User-provided pages 13–15 from `utilities.cept.gov.in` | Controlling syllabus hierarchy for Papers I–IV. See `ACADEMY_SYLLABUS_SOURCE_EXTRACT.md`. |

## User-Provided Manual Corpus

| File | Pages | Syllabus use | Source treatment |
|---|---:|---|---|
| `POSTOFFICEGUIDEPARTl.pdf` | 173 | Paper I organisation, business hours, payment of postage/stamps/stationery, posting rules, address, post boxes/bags, official/prohibited articles, products and services; Paper II delivery, refusal, money-order payment, redirection, address-change, deceased addressees, detained mail and rural facilities | Contains the title **Post Office Guide Part I**, marked corrected up to 1 July 1985. It can support exact historical/manual extracts, but rate and live service material must use a newer official source. |
| `POSTALMANUALVOLUMEV.pdf` | 188 | Paper I **Definitions** | Contains **Postal Manual Volume V, Fifth Edition**. Chapter I lists and defines the Paper I vocabulary, including Head Office, Sub-Office, Branch Office, Transit Office, Transit Mail Office, Sorting Office, RMS, Mail Office, bags, A/B orders, and due mails. |
| `POSTALMANUALVOLUMEVIPARTlll.pdf` | 69 | Paper II **Postal Manual Volume VI Part III** topics | Contains an updated copy of **Postal Manual Volume VI Part III**. Its index maps Head Postman and postman duties to Rules 86–120, including postal business, forms, Postman's Book, address, damaged articles, delivery, e-money orders, and village/postman duties. The PDF carries third-party `staffnews.in` headers, so backend records must retain the uploaded-file provenance and be marked `source_declared` until a Department of Posts or India Code origin is confirmed. |

## Manual Section Mapping Available Now

| Paper | Source | Available exact mapping |
|---|---|---|
| Paper I | Post Office Guide Part I | The contents pages map syllabus items to Section I clauses: Organisation 1–4; Business Hours 5–8; Payment of postage 9–14; General Rules as to Posting 15–25; Method of Address 26–31; delivery, post boxes/bags, official postal articles, prohibited articles, money orders, products/services and PLI sections. |
| Paper I | Postal Manual Volume V | Chapter I, Rules 1–57 are the definitions corpus required by the uploaded syllabus. |
| Paper II | Post Office Guide Part I | Clauses 35–95 cover the delivery/refusal/redirection/address-change/deceased-person/detention/rural-facility topic family in the uploaded syllabus. |
| Paper II | Postal Manual Volume VI Part III | Rules 86–120 map directly to the Head Postman and postman-duty list in the uploaded syllabus. |
| Paper II | Postal Manual Volume VII | The official India Code document is available online and covers RMS, Mail Guard, mail operation, stamps/seals, daily report, mail abstract, exchange of mails, transit bags, and A/B orders. |

## Product and Service Content Rule

Syllabus-linked Products and Services content must use the current official India Post or Government source applicable to that product. Each backend record must preserve its official URL, source title, publication or effective date where stated, ingestion date, verification state, and version. Historic guide text cannot be used as a current rate, premium, benefit, eligibility, calculator, or service-condition source.

## Required User Documents or Links

1. The current official **Postal Manual Volume V** PDF, if the official India Post download URL cannot be recovered reliably.
2. The current official **Postal Manual Volume VI Part III** PDF or a Department of Posts / India Code URL.
3. The complete official recruitment or examination notification containing the uploaded syllabus pages, if available, so its notification number and issue date can be stored.
