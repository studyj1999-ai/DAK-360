/**
 * DAK 360 — The Definitions Dictionary (Postal Manual Volume V, Chapter I)
 *
 * The complete vocabulary of the mail machine, reproduced as ONE CARD PER
 * RULE — never as running paragraphs. The chapter (ch-34) is a full 14-mark
 * syllabus block (7 questions x 2 marks, Paper I Part-A), so every rule of
 * the manual's Chapter I dictionary is given here as its own light-coloured
 * card, grouped into the manual's own six families.
 *
 * Source: Postal Manual Volume V, Chapter I, Rules 1-57-A.
 * Every definition is faithful to the manual's text — no invented rules.
 * Rules not present in the official extract (3, 38, 48, 50, 51, 52) are
 * deliberately omitted rather than guessed.
 */

// ============================================================================
// TYPES
// ============================================================================

export interface DefinitionRuleEntry {
  /** Manual family the rule belongs to (keys of DEFINITION_GROUPS). */
  group: string;
  /** Rule label exactly as numbered in the manual, e.g. "Rule 21-A". */
  rule: string;
  /** The term being defined, e.g. "Transit Mail Office (TMO)". */
  title: string;
  /** The complete definition, in the manual's own sense. */
  text: string;
}

export interface DefinitionGroupMeta {
  name: string;
  blurb: string;
}

// ============================================================================
// FAMILIES — the manual's own order, with a one-line placement hint each
// ============================================================================

export const DEFINITION_GROUPS: DefinitionGroupMeta[] = [
  { name: "People & Offices", blurb: "Rules 1-8 and 5-A to 5-C — the officers, the four office classes and the technology layer." },
  { name: "Mail-Side Offices", blurb: "Rules 9-A to 13 — the sorting and exchange offices that sit beside the mail stream." },
  { name: "The Travelling Side", blurb: "Rules 14 to 20 — sections, Mail Offices, Record Offices, bag offices and the men who run them." },
  { name: "Sets, Trips & Stations", blurb: "Rules 21-A to 43 — the vocabulary of journeys: sets, trips, stations and duty." },
  { name: "The Bundle & Bag Family", blurb: "Rules 24 to 39 — every bundle, slip and bag, each with its due/unusual status." },
  { name: "Orders, Lists & Quality Words", blurb: "Rules 44-A to 57-A — A/B orders, mail lists and the quality terms that close the dictionary." },
];

// ============================================================================
// THE DICTIONARY — one card per rule
// ============================================================================

export const definitionsDictionary: DefinitionRuleEntry[] = [
  // ── Family 1 · People & Offices ────────────────────────────────────────
  {
    group: "People & Offices",
    rule: "Rule 1",
    title: "Postmaster-General",
    text: "'Postmaster-General' means a Principal Chief Postmaster-General, a Chief Postmaster-General, a Regional Postmaster-General or a Director of Postal Services — and any other officer exercising those powers.",
  },
  {
    group: "People & Offices",
    rule: "Rule 2",
    title: "Railway Mail Service (RMS)",
    text: "The service responsible for the carriage of mails by rail, road, river and air, and for the collection and distribution of mails received from Post Offices by Mail Offices and sections.",
  },
  {
    group: "People & Offices",
    rule: "Rule 4",
    title: "Superintendent",
    text: "The Superintendent of Post Offices or of RMS is the chief officer of a division, immediately subordinate to the Head of a Circle or Region. In the manual, 'Superintendent' includes Senior Superintendents and a first-class Postmaster, unless the context says otherwise.",
  },
  {
    group: "People & Offices",
    rule: "Rule 5",
    title: "Head Office (HO)",
    text: "The main office of account for its group of sub and branch offices. The officer-in-charge is the Head Postmaster.",
  },
  {
    group: "People & Offices",
    rule: "Rule 6",
    title: "General Post Office (GPO)",
    text: "The first-class Head Office situated at the headquarters of the Head of a Circle. It is a first-class office when worked by a Senior Time Scale Chief Postmaster, and a second-class office when worked by a Group B officer.",
  },
  {
    group: "People & Offices",
    rule: "Rule 7",
    title: "Sub-Office (SO)",
    text: "An office subordinate to, and in account with, a Head Office. The officer-in-charge is the Sub-Postmaster. A Sub-Office situated in the same town as its Head Office is called a Town Sub-Office.",
  },
  {
    group: "People & Offices",
    rule: "Rule 8",
    title: "Branch Office (BO)",
    text: "An office of lower status than a Sub-Office, in direct account with a Head Office or Sub-Office, termed its accounts office. The officer-in-charge is the Branch Postmaster. A Branch Office in the same town is called a Town Branch Office.",
  },
  {
    group: "People & Offices",
    rule: "Rule 5-A",
    title: "V-Sat Station",
    text: "An important Head Post Office that transmits money orders by Very Small Aperture Terminal (V-SAT).",
  },
  {
    group: "People & Offices",
    rule: "Rule 5-B",
    title: "ESMO Extension Counter",
    text: "An extension counter that books money orders through a V-SAT station.",
  },
  {
    group: "People & Offices",
    rule: "Rule 5-C",
    title: "Hybrid Mail Service",
    text: "The service that carries electronically transmitted written material between computer terminals, for delivery to one or more addressees.",
  },

  // ── Family 2 · Mail-Side Offices ───────────────────────────────────────
  {
    group: "Mail-Side Offices",
    rule: "Rule 9-A",
    title: "Transit Office",
    text: "Any post office on a line of through mail communication which receives and sorts bags intended for offices in advance, without opening them. The unopened bags are 'forward bags' — a device that reduces the number of loose bags.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 9-B",
    title: "Transit Mail Office (TMO)",
    text: "An RMS branch where closed bags are received and dispatched and no letter sorting is done; it is in charge of a Mail Agent or Mail Guard and works in sets (Bangalore City TMO Set No. 1, 06.00 to 14.00; night sets work alternate nights in two batches).",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 9-C",
    title: "Computerized TMO",
    text: "A Transit Mail Office that handles the work with computers.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 10",
    title: "Sorting Office",
    text: "An office that opens sorting mail bags and disposes of their contents — to simplify sorting elsewhere, reduce the bags exchanged and cut the weight carried.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 10-A",
    title: "Automatic Mail Processing Centre (AMPC)",
    text: "A centre that machine-sorts mail at high speed — Mumbai and Chennai.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 10-B",
    title: "Computerized Registration Sorting Centre (CRC)",
    text: "A centre that processes registration work on computers.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 11",
    title: "Sorting Sub-Office",
    text: "A sub-office at or near the junction of several mail lines, authorised to receive all kinds of articles in sorting.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 11-A",
    title: "Nodal Post Office",
    text: "In cities, an office that receives mail from neighbouring offices and sorts it per the RMS Superintendent's diagram, easing peak-hour pressure.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 11-B",
    title: "Kendriya (Central) Bagging Unit (KBU)",
    text: "An RMS branch where the bundles of many post offices are regrouped into direct bags — 80 offices each making 20 bundles send them in L/R bags, which the KBU opens and re-bags circle-wise, district-wise, PO-wise or Mail-Office-wise.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 12",
    title: "Returned Letter Office (RLO)",
    text: "At Circle headquarters, the office that deals with unclaimed and refused articles, and those without addresses or with undecipherable or incomplete addresses.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 12-A",
    title: "Transcription Centre",
    text: "A centre, in a Sorting Office, that transcribes regional-language addresses into English.",
  },
  {
    group: "Mail-Side Offices",
    rule: "Rule 13",
    title: "Office of Exchange",
    text: "An office that exchanges mails with foreign countries — dispatching or receiving, outward or inward. A border office exchanging only closed bags with foreign administrations is an Office of Exchange of transit; a Foreign Post Office also assesses customs duty; a Sub-Foreign Post Office does customs examination and accounting without exchanging bags.",
  },

  // ── Family 3 · The Travelling Side ─────────────────────────────────────
  {
    group: "The Travelling Side",
    rule: "Rule 14",
    title: "Transit Section",
    text: "A travelling RMS office on a railway or river-steamer line, each set in charge of a Mail Guard or Mail Agent; sections are numbered serially under the division's name.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 15",
    title: "Mail Office",
    text: "A stationary RMS office of two kinds — a Sorting Mail Office, which deals with the contents of bags addressed to it and closed forward bags (set in charge of a Head Sorting Assistant), and a Transit Mail Office, which handles closed bags only (Mail Agent in charge).",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 15-A",
    title: "Corporate Mail Office / Bulk Mail Centre",
    text: "Serves a bulk mailer — a firm capable of posting 5000 unregistered or 250 registered articles at a time — who receives customised sorting lists, prepares bundles and brings them with a duplicate invoice for verification and grouping.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 15-B",
    title: "Mass Mailing Centre",
    text: "Helps regular heavy posters by addressing, inserting and franking, engaging students, housewives and pensioners hourly at the customer's extra cost.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 15-C",
    title: "Press Sorting Office",
    text: "Sits on the newspaper's own premises, paid and stationered by the publisher, closing direct letter bags to suit dispatch timings.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 16",
    title: "Record Office",
    text: "A stationary office where the work-papers of attached sections are prepared, checked and recorded, and where forms, bags and stationery are supplied — a Record Officer in charge.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 17",
    title: "Head Record Office",
    text: "A Record Office at RMS divisional headquarters that additionally prepares divisional salary and contingent bills — a Head Record Officer in charge.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 18",
    title: "Sub-Record Office",
    text: "A Record Office at the same station as a Mail Office, serving it and its attached sections; the Sub-Record Officer may also work as an HSA or Mail Agent.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 18-A",
    title: "Bag Office system (UBO / DBO / CBO / Central)",
    text: "Every Post Office other than BOs and EDSOs is a Unit Bag Office (UBO), keeping a day bag book and a daily bag balance report; every HRO/SRO is a District Bag Office (DBO), maintaining the bag account for attached offices (an HPO in exceptional cases); the Postal Stores Depot at Circle headquarters is the Circle Bag Office (CBO), responsible for inspection, procurement, distribution, repair and auction of bags; and 'D' Section of the Postal Directorate is the Central Bag Office, handling only procurement-and-distribution correspondence.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 19",
    title: "Sorting Assistant",
    text: "Designates all RMS officials other than supervising officers, Mail Guards and Class IV.",
  },
  {
    group: "The Travelling Side",
    rule: "Rule 20",
    title: "Subsidiary Sorting Assistant",
    text: "An SA who works only part of an office's hours, to relieve heavy sets.",
  },

  // ── Family 4 · Sets, Trips & Stations ──────────────────────────────────
  {
    group: "Sets, Trips & Stations",
    rule: "Rule 21-A",
    title: "Set of a Section",
    text: "The establishment of sorting assistants that works together throughout the beat of the same section, in both directions, serially numbered (A-26/Set No. 4). Every set of a section has the same working hours, strength and mail exchange; the number of sets rests on the weekly working hours.",
  },
  {
    group: "Sets, Trips & Stations",
    rule: "Rule 21-B",
    title: "Set of a Mail Office",
    text: "The establishment on duty at the same time, numbered consecutively with Set No. 1 commencing at or immediately after zero hours (Nagpur RMS/1). Each set has different hours, mail and sorting pattern; alternate-night sets carry 'Batch A' and 'Batch B' after the number; suffixes like 'Parcel', 'PSO', 'Regd. Packet' and 'TMO' denote special sorting offices (Chennai Sorting Parcel Set 2, Bangalore City TMO Set 1).",
  },
  {
    group: "Sets, Trips & Stations",
    rule: "Rule 22",
    title: "Trip (Out-trip / In-trip)",
    text: "A journey performed by a set of a section from one end of its beat to the other — the out-trip towards the out-station, the in-trip towards headquarters.",
  },
  {
    group: "Sets, Trips & Stations",
    rule: "Rule 23",
    title: "Station & Sorting articles",
    text: "Station articles are intended for delivery from the office to which they are sent (unpaid and short-paid letter mail for sub and branch offices being treated as station articles for their HO or SO); sorting articles are to be sorted and forwarded by the receiving office.",
  },
  {
    group: "Sets, Trips & Stations",
    rule: "Rule 40",
    title: "Changing Station",
    text: "A railway station where the beats of two transit sections join, and the mails of one are handed to the other.",
  },
  {
    group: "Sets, Trips & Stations",
    rule: "Rule 41",
    title: "Connecting Sections",
    text: "RMS sections working in trains in immediate connection; if the interval between one section's arrival and the other's departure suffices for the junction Mail Office to connect bags, they are not 'connecting'.",
  },
  {
    group: "Sets, Trips & Stations",
    rule: "Rule 42",
    title: "Overtime duty",
    text: "Duty performed, under the orders of the Superintendent, Assistant Superintendent, Inspector or Record Officer, by an SA, Mail Guard, Van-Peon, Porter or other RMS staff after the prescribed term.",
  },
  {
    group: "Sets, Trips & Stations",
    rule: "Rule 43",
    title: "Rest house",
    text: "At terminal or changing stations, a house for Mail Agents, Mail Guards and Van Peons where absolutely necessary.",
  },

  // ── Family 5 · The Bundle & Bag Family ─────────────────────────────────
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 24",
    title: "Labelled Bundle",
    text: "A collection of faced unregistered letter-mail articles tied with a check-slip on top, treated in sorting as a single article. Two classes: station bundles (all paid or all unpaid, made ordinarily when articles for an office exceed fourteen) and sorting bundles (mixed paid and unpaid; express when they must be sorted immediately on receipt, deferred when they can wait; a sorting bundle for a state, tract or foreign country is a territorial bundle, made at 25 articles and above). Labelled bundles are NOT due. Pre-sorted bundles from customers: station bundles must not be opened; sorting bundles may be opened and sorted.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 25",
    title: "Check-slip",
    text: "The label tied on top of a bundle — pink for ordinary paid/unpaid bundles, white for ordinary sorting bundles, blue marked 'Air Mail' for foreign airmail bundles. The white slip carries two diagonal blue-pencil lines for express, green for local articles, a yellow corner strip for Rajdhani and a blue strip for Metro bundles. Every slip bears the preparing office's name and date-stamp, the addressee office and the full signature of the officer making it up; a territorial bundle's slip also shows the state or territory and the office to open it. Check-slips fix responsibility for mis-sent articles.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 25-A",
    title: "Money Order Check-slip",
    text: "Form M.O. 70, on red-on-white or Badami paper, prepares money-order bundles, noting the number of money orders.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 26",
    title: "Mail Bag",
    text: "Contains unregistered and registered letter mail (registered articles enclosed in a registered bag) and unregistered parcels. A bag exchanged between a BO and an office other than its accounts office contains all fully prepaid articles except VP, insured and customs-due. Three kinds — station, sorting and combined. Mail bags are DUE bags; bags between a cash office and a financed SO contain a cash bag inside the registered bag, marked 'F' in the due-mail lists.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 26-A",
    title: "Airmail Bag",
    text: "Carries unregistered and registered articles under the All-Up scheme, in a blue dosuti bag. Nil dispatches need no bag (entry in the delivery bill); under fifty articles without insured items or air parcels may travel in an airmail cover; air parcels inside require the label superscription 'C.A.P.'; registered articles under 25 go as a sealed registered bundle with the list rather than a bag; and an airmail bag or air TB must not exceed 30 kg.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 27",
    title: "Registered Bundle",
    text: "Faced, uninsured registered letter mail plus the registered list, in a sealed envelope or dosuti bag marked 'registered bundle', made when registered articles exceed two. Not due; treated as a single registered article.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 27-A",
    title: "Bulk-booking bundles",
    text: "Customers booking in bulk may present station and TB bundles ready-made at the sorting office.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 28",
    title: "Registered Bag",
    text: "Contains the cash bag, ordinary and VP registered letters and packets, insured envelopes, registered and insured bundles, and ordinary and VP money-order bundles with a check-slip, plus the registered list. It IS a due bag, made up whether or not there is anything to send; the list of a bag prescribed to contain a cash bag bears the treasury date-stamp (or the round MO stamp of the Sub-Postmaster). The registered bag inside a mail bag is shown by the symbol 'P'.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 28-A",
    title: "Speed Post Bag",
    text: "Contains Speed Post articles, Speed Post money orders, and a Speed Post list with article counts, booking office and totals.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 29",
    title: "Insured Bundle",
    text: "Insured letters with the registered list, in an insured envelope or dosuti bag, made when insured letters for an office exceed one. Where insured letters and IBs for a Mail Office usually exceed ten, a separate insured-letter due bag may be prescribed, dispatched inside the registered bag.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 30",
    title: "Parcel Bag",
    text: "Contains ordinary registered parcels, VP parcels and insured bags, with a parcel list detailing all registered parcel-mail articles. Parcel bags are NOT due — when dispatched, they are unusual mails.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 31",
    title: "Insured Bag",
    text: "Covers insured parcels (including insured VP) for security. Neither due nor unusual, it carries no list of its own (details sit in the parcel list) and never travels loose — inside a parcel bag when one is made up, otherwise inside the mail bag. Large parcel sorting offices may close double-canvas insured bags.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 32",
    title: "Registered Packet Bag",
    text: "Carries heavy registered packets with a registered list. Where prescribed it is a due bag ('RP' remark in the mail list) and must be closed even when empty; a non-due RP bag closed for bulky registered packets gets the remark 'RP bag closed' on the due registered bag's list. Empty bags returned to UBO/DBO/CBO/PO are 'packet bags' — not due, unusual when dispatched.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 33",
    title: "Transit Bag",
    text: "Encloses several bags for the same office or section — one disposal instead of many. It must contain a mail list, and it is a due bag.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 34",
    title: "Account Bag",
    text: "Runs between an SO and its HO, carrying cash bags, account documents and correspondence — HO-to-SO with the SO slip, SO-to-HO with the SO daily account. A due bag which may travel loose or inside mail bags, it should carry all postal articles posted in SOs deliverable at the HO, and vice versa.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 35",
    title: "Branch Office Bag",
    text: "Runs between a BO and its accounts office, for cash bags and everything exchanged. A due bag — loose or enclosed.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 36",
    title: "Cash Bag",
    text: "Encloses remittances of cash between Post Offices. Not due; ordinarily inside account, registered or BO bags, but may travel loose in the charge of a postman, village postman, overseer or other subordinate.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 37",
    title: "Special Bag",
    text: "Carries the correspondence of high officers of Government (as listed in PO Guide Part I) and of the DG Posts on tour — unregistered and registered letter mail with the registered articles tied with the list on top. Not due, unusual when dispatched.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 37-A",
    title: "Camp Bag",
    text: "Carries office files and official papers between the secretariat/headquarters and the high officer's camp. Not due, unusual when dispatched.",
  },
  {
    group: "The Bundle & Bag Family",
    rule: "Rule 39",
    title: "Telegraph Cover",
    text: "Form T.I. 60, carrying express telegrams, closed telegraph envelopes and telegraphic advices when ordinary service-registered transmission would delay them; always used for telegraph envelopes moving between telegraph offices. Unusual — sent loose (exceptionally inside a mail or transit bag).",
  },

  // ── Family 6 · Orders, Lists & Quality Words ───────────────────────────
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 44-A",
    title: "Cage TB",
    text: "When many bags await a distant destination, the TMO loads them into a locked, sealed and labelled partition of the mail van (Chennai Central's 350 bags for Howrah ride the TP-16-OUT van untouched by intermediate sections, opened only by the Howrah Mail Agent), avoiding unnecessary handling.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 45",
    title: "Press Packet",
    text: "Newspapers for sale by a recognised news-agent, marked for delivery from the RMS van at the addressed railway station.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 46",
    title: "A orders",
    text: "Orders issued by a Superintendent RMS, prescribing changes in sorting lists.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 47",
    title: "B orders (and TB)",
    text: "Orders issued by a Superintendent RMS to guide subordinates in Mail Offices on all subjects except sorting-list alterations; 'T' is prefixed for B orders about camp articles and camp bags.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 49",
    title: "Work-papers",
    text: "The documents received and dispatched by a set of a transit section or Mail Office, and the abstracts and documents it prepares while at work.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 52-A",
    title: "Due Mail List & Sorting List",
    text: "The Due Mail List shows the bags to be received and dispatched by a Mail Office or Transit Section — where mail lists accompany loose bags, where transit bags are used, where account and BO bags travel inside mail bags, and which SO mail bags carry cash bags inside registered bags. The Sorting List shows for which offices mail bags and registered bags are made up, and to which offices parcel-mail articles may go direct, and how.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 53",
    title: "Due & Unusual mails",
    text: "Due mails are all bags, articles and documents that must be dispatched daily or at regular intervals; unusual mails are parcel bags, packet bags, special bags, camp bags, telegraph bags and any other bags not in the term 'due mail'.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 54",
    title: "Face & Facing",
    text: "The face of an article is the side bearing the address; facing is arranging articles address-side upwards, with the addresses turned the same direction.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 55",
    title: "Beat",
    text: "For an RMS section, the portion of a railway or steamer line over which the section works; for postal overseers and delivery agents (postmen, village postmen), the area within which they perform their duties — and it includes the Post Offices served by the official.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 56",
    title: "Camp correspondence",
    text: "Letters and articles addressed 'camp' (or another prescribed address) without a post-town, for high officers on tour.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 56-A",
    title: "Late & Too-late letters",
    text: "Late letters are presented at the window of a Post Office or Mail Office, or posted in a Mail Office's letter box, after the prescribed closing hour of the mail but within the allowed interval, with the prescribed late fee affixed besides postage. 'Too late' letters are those posted within that interval without full prepayment of postage and late fee — stamped 'Detained late fee not paid' and held for the next dispatch.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 57",
    title: "Mis-sent & Mis-directed articles",
    text: "A mis-sent article has been forwarded erroneously to an office other than its destination, or by a route other than the prescribed one; a mis-directed article is a vernacular article on which the office of posting has written an incorrect destination in English.",
  },
  {
    group: "Orders, Lists & Quality Words",
    rule: "Rule 57-A",
    title: "Trial Cards",
    text: "Service postcards [M 26(a)] employed to compare alternative mail routes or investigate detention — carrying printed columns for source of receipt, remarks, manner of disposal, the office or section date-stamp and the signature of the HSA/Postmaster/Supervisor. Each handling office fills them in; the destination Postmaster notes the conveying and delivery mail dates and hours before returning the card in a service cover to the issuing officer. Forwarded by any route marked on it; never included in a station bundle.",
  },
];
