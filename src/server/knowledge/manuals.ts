/* ═══════════════════════════════════════════════════════════════════
 * DAK 360 — OFFICIAL POSTAL MANUALS & GUIDES COMPENDIUM
 *
 * Source-grounded text knowledge from authoritative India Post manuals:
 * 1. Post Office Guide Part I (Inland Post & Department Organization)
 * 2. Post Office Guide Part II (Foreign Post & UPU Conventions)
 * 3. Postal Manual Volume V (Definitions & General Principles)
 * 4. Postal Manual Volume VI Part III (Postman & Delivery Staff)
 * 5. Postal Manual Volume VII (Railway Mail Service & Transit Operations)
 * 6. GDS (Conduct & Engagement) Rules, 2020 & Postal Manual Vol VIII
 * ═══════════════════════════════════════════════════════════════════ */

export interface OfficialManualSummary {
  manualId: string;
  title: string;
  authority: string;
  keyClauses: string[];
}

export const OFFICIAL_MANUALS: OfficialManualSummary[] = [
  {
    manualId: "po-guide-part-1",
    title: "Post Office Guide Part I (Inland Post)",
    authority: "Directorate General of Posts, New Delhi (Statutory Regulations under PO Act)",
    keyClauses: [
      "ORGANIZATION (Cl. 1-10): Department of Posts is headed by Director General (Postal Services) and Postal Services Board under Ministry of Communications. India is divided into 23 Postal Circles headed by Chief Postmaster General (CPMG), plus 1 Base Circle (Army Postal Service - APS) headed by Additional Director General APS.",
      "TYPES OF POST OFFICES (Cl. 11-14): Head Post Offices (HO, First Class & Second Class), Sub Post Offices (SO, Departmental & Extra-Departmental), and Branch Post Offices (BO). Head Office is the main accounting office of a Postal Division. BOs perform limited counter and savings functions under an Account Office (SO or HO).",
      "NIGHT POST OFFICES (Cl. 15): Fixed by Head of Circle (CPMG). Working hours extended up to 8:30 PM on weekdays and 5:00 PM on Sundays/Holidays. Functions: booking registered articles, speed post, VPP, sale of stamps, but no savings bank or money order payment during extended hours.",
      "MOBILE POST OFFICES (Cl. 16): Transport post offices on motor vans functioning on fixed routes/timings to provide late evening posting facility for letters and sale of stamps in large cities. Closed on Sundays and Post Office holidays.",
      "POSTAGE STAMPS & FRANKING (Cl. 17-25): Franking machine impressions must be in red or blue ink. Franking allowed up to any amount. License granted by Senior Superintendent / Superintendent of Post Offices (SSPO/SPO). Rebate: 3% on advance payment of ₹5,000 or more. Window delivery of franked articles at designated post offices.",
      "DELIVERY & ARTICLES (Cl. 26-55): Letters (max 2 kg, min 140x90mm, max L+W+H 900mm). Postcards (140x90mm, 3g). Inland Letter Card (max 5g). Book Packet (max 5 kg). Blind Literature (free of postage up to 7 kg, air surcharges apply if air transit chosen). Parcels (unregistered max 4 kg; registered max 20 kg for departmental offices, max 10 kg for BOs).",
      "POST BOX & POST BAG (Cl. 55-60): Post Box rent: ₹150/year (combined with Post Bag ₹250/year). Renter receives key to box. Only fully prepaid unregistered articles of letter mail are placed in Post Box. If lock/key lost, cost borne by renter.",
      "RECALL & REDIRECTION (Cl. 61-75): Recall of postal article permitted before delivery on written application to Postmaster with ₹6 fee per article and proof of sender identity. Redirection of inland postal articles is free if redirected by post office or returned unopened to postman with clear new address within delivery area; if posted in letter box with new address outside delivery circle without redirection marks, treated as redirected.",
      "REFUSAL & UNDELIVERED (Cl. 76-90): Addressee has right to refuse an article. Once refused, it is immediately returned to sender marked 'Refused'. If sender is not traceable, sent to Returned Letter Office (RLO).",
    ],
  },
  {
    manualId: "po-guide-part-2",
    title: "Post Office Guide Part II (Foreign Post)",
    authority: "UPU Acts & India Post International Postal Regulations",
    keyClauses: [
      "UPU CONVENTION: Universal Postal Union established 1874 (Treaty of Berne); India joined 1876. Principles: single postal territory, freedom of transit, standardized reciprocal terminal dues and tariffs.",
      "CLASSES OF FOREIGN MAIL: Letter Post (Letters, postcards, printed papers, small packets up to 2 kg, literature for the blind up to 7 kg) and Parcel Post (Foreign Parcels up to 20 kg). International EMS / Speed Post.",
      "CUSTOMS DECLARATIONS: CN22 (Green Label sticker) for letter post and small packets up to 2 kg with value not exceeding 300 SDR (~₹34,000). CN23 (Detailed Declaration) for any foreign parcel, any item exceeding 300 SDR, or items weighing over 2 kg. CN23 is accompanied by Dispatch Note CP 71.",
      "PROHIBITIONS IN FOREIGN POST: Narcotics, psychotropic substances, explosives, flammable liquids, live animals (except bees, leeches, silkworms in approved containers), gold bullion over ₹20,000, and articles prohibited by the domestic law of destination country.",
      "FOREIGN POST OFFICES (FPO): Gateway offices for customs examination (PAD - Postal Appraising Department). Principal FPOs: Mumbai, New Delhi, Kolkata, Chennai. Sub-FPOs and Dak Ghar Niryat Kendras (DNK) facilitate local MSME exports.",
    ],
  },
  {
    manualId: "postal-manual-vol-5",
    title: "Postal Manual Volume V (Definitions & General Principles)",
    authority: "Statutory Rules on Postal Organization & RMS",
    keyClauses: [
      "POSTAL CIRCLE & DIVISIONS (Rule 1-10): A Postal Circle comprises one or more revenue States headed by a CPMG. Divided into Postal Divisions (headed by SSPO/SPO) and RMS Divisions (headed by SSRM/SRM).",
      "HEAD POST OFFICE (HO): The main post office of a group of post offices and the primary accounting unit of a postal division. Headed by a Senior Postmaster (Gazetted) or Postmaster (Non-gazetted). Maintains account of all cash and stock transactions of SOs and BOs under its jurisdiction.",
      "SUB POST OFFICE (SO): Subordinate to the Head Post Office; accounts are incorporated into the Head Office daily summary. Performs all standard counter transactions.",
      "BRANCH POST OFFICE (BO): Lowest echelon of post office, situated in rural areas under GDS Branch Postmaster (BPM). Linked to an Account Office (SO or HO).",
      "TRANSIT SECTION (Rule 25): A travelling office of the Railway Mail Service working in a postal van or boat on a specified beat between fixed terminal stations.",
      "MAIL OFFICE (Rule 28): A stationary office of the Railway Mail Service situated at a railway station or airport that sorts and exchanges closed mail bags.",
      "HEAD RECORD OFFICE (HRO): Stationary office of RMS situated at division headquarters that manages service records, work papers, uniform and equipment for sections and mail offices of the division.",
      "SUB RECORD OFFICE (SRO): An RMS office situated at an important non-headquarters station subordinate to the HRO.",
      "TRANSIT MAIL OFFICE (TMO): A stationary RMS office that only deals with closed bags (receipt and dispatch), without performing letter sorting.",
      "CAMP ARTICLES & SPECIAL BAGS (Rule 50-57): Privileged mail articles intended for high dignitaries (President, Vice-President, Prime Minister, Ministers) during their tours.",
    ],
  },
  {
    manualId: "postal-manual-vol-6-part-3",
    title: "Postal Manual Volume VI Part III (Postman & Delivery Operations)",
    authority: "Statutory Regulations for Delivery Echelons",
    keyClauses: [
      "DUTIES OF POSTMAN (Rule 1-25): Postman must examine articles made over to him for delivery, check postage due, compare registered/insured lists, and sign the delivery journal before proceeding on beat.",
      "DELIVERY OF REGISTERED ARTICLES (Rule 30-45): Must be delivered to addressee or authorized agent against signature in delivery slip/mobile device. If addressee cannot write, thumb impression attested by a respectable witness of the locality.",
      "INSURED ARTICLES (Rule 46-60): Insured articles exceeding ₹500 value are delivered only at the post office window upon notice; insured articles up to ₹500 can be delivered at doorstep by postman against signature on delivery receipt and acknowledgement.",
      "VPP (VALUE PAYABLE POST) (Rule 61-75): Delivered on payment of specified recovery amount plus commission. Intimation slip delivered if addressee not available. Article detained in post office for up to 7 days free; beyond that demurrage applies if requested by addressee.",
      "VILLAGE POSTMAN (Rule 80-100): Serves assigned rural villages on designated route days; carries postage stamps, stationary, delivers mail, clears village letter boxes, and assists in booking small registered articles.",
    ],
  },
  {
    manualId: "postal-manual-vol-7",
    title: "Postal Manual Volume VII (Railway Mail Service Operations)",
    authority: "Statutory RMS Regulations",
    keyClauses: [
      "RMS SYSTEM: Railway Mail Service transports mail over rail, road, and air networks. Organised into RMS Divisions under SRM/SSRM.",
      "SORTING LISTS & DIAGRAMS (Rule 1-20): Sorting orders issued by SRM/SSRM specifying which offices are in direct mail bags and which are transit bags. Every sorting assistant must memorize the sorting list for his section/office.",
      "WORK OF TRANSIT SECTION (Rule 30-60): Mail Guard / Mail Agent receives mail bags against delivery bill from station master or connecting sections, exchanges closed bags at intermediate stations, and delivers bags at terminal station.",
      "IRREGULARITIES & ERRORS (Rule 70-110): Daily report (Form MS-83) submitted to Record Office noting missing bags, missent articles, damaged bags, or delay in train connections.",
    ],
  },
  {
    manualId: "gds-rules-and-conduct",
    title: "Department of Posts Gramin Dak Sevaks (Conduct & Engagement) Rules, 2020",
    authority: "Directorate General of Posts, New Delhi (Kamlesh Chandra Committee Revisions)",
    keyClauses: [
      "STATUS: GDS are holders of civil posts outside the regular civil service, governed by autonomous Conduct & Engagement Rules.",
      "TIME RELATED CONTINUITY ALLOWANCE (TRCA): GDS are paid TRCA based on working hours (Level 1: 4 hours, Level 2: 5 hours). Not treated as full-time government servants.",
      "LEAVE & BENEFITS: 10 days Emergency Leave per year, 20 days Paid Leave per year (accumulated up to 180 days), Maternity Leave up to 180 days for female GDS, Severance Amount and Service Discharge Benefit Scheme (SDBS / NPS-Lite).",
      "DISCIPLINARY ACTION: Minor penalties (Censure, debarment from recruitment, recovery of pecuniary loss) and Major penalties (Removal or Dismissal from engagement). Rule 10 covers penalties.",
    ],
  },
];

export function manualsSection(): string {
  const lines: string[] = ["OFFICIAL POSTAL MANUALS & GUIDES (Full Statutory Text Knowledge):"];
  for (const m of OFFICIAL_MANUALS) {
    lines.push(`\n[${m.title} — ${m.authority}]`);
    for (const cl of m.keyClauses) {
      lines.push(`• ${cl}`);
    }
  }
  return lines.join("\n");
}
