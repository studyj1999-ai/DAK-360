/**
 * DAK 360 — Study Materials Data Store
 * Extracted from user-uploaded notes (210 pages, 335K+ chars)
 * Covers: Postal Manual Vol VI Part III, PO Guide Part I, Savings Schemes, PLI/RPLI
 * Source: Compiled by PostalKatta — topic-wise notes for LDCE/LGO/IP/Postman/Mail Guard exams
 */

export interface StudyMaterial {
  id: string;
  topic: string;
  subject: string;
  examCodes: string[];
  content: string;
  source: string;
  estimatedReadTime: string;
}

export const studyMaterials: StudyMaterial[] = [
  {
    id: "sm-manual-vol6",
    topic: "Postal Manual Volume VI Part III",
    subject: "Postal Knowledge",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    content: `POSTAL MANUAL VOLUME VI part III
Sale of Stamps
This system operates as a continuous daily cycle to ensure postmen
have stock to sell while remaining accountable.
1. Receive Stock & Sign Off 📝
The treasurer provides the postman with a small stock of low-
denomination postage stamps (like postcards and envelopes). The
postman formally acknowledges this by signing the memo of Stamp
advances.
2. Return Cash & Reconcile 💵
After completing their beat, the postman returns to the office and hands
over all the cash collected from sales directly to the treasurer.
3. Replenish Stock 🔄
The treasurer then issues the postman a fresh supply of forms and
stamps exactly equal in value to the cash that was just turned in,
preparing them for the next day.
Overall Control
The Postmaster is the authority who determines the total value of the forms
and stamps that can be advanced to each postman at any given time.
1 | P age

POSTAL MANUAL VOLUME VI part III
Rule 90: Address to be noted on Postal Articles
 Noting Addressee's Name:
o A postman must note the name of the addressee on articles given to
him for delivery.
o This action is required in every case where the postman cannot
himself read the language in which the address is written.
 Handling Articles for Other Beats:
o Postmen should be careful not to receive articles for addressees who
reside in another postman's beat.
o Exception: An article may be accepted if it is given to the postman
from deposit for the purpose of an enquiry.
o Procedure for Exception: In such cases, the article must be
separately noted in the postman's book.
 Transfer of Articles:
o The transfer of articles from one postman to another, especially those
brought back undelivered, is strictly prohibited.
o Transfer is only allowed with the express permission of the delivery
Assistant.
1 | P age

Rule 40 : Exchange of Mails
This rule governs the timing, sequence, and physical protocols for
exchanging mail bags between sections, mail offices, and carriers.
(1) Documentation of Exchange
 Due Mail List (Section): Shows the stations where mails are received and
dispatched.
 Due Mail List (Mail Office): Shows the hours at which mails are received
and dispatched.
 Details: Both lists provide details of the mails and specify cases where they
must be enclosed in Transit Bags (TBs).
(2) Sequence of Exchange
 For Sections: The Mail Agent/Mail Guard (or specified official) must take
delivery of incoming mails before giving out those for dispatch upon the
train's arrival.
 For Mail Offices: The official should first make over (dispatch) the bags
and then take delivery of incoming ones.
 EXCEPTION: At important stations with high volume, the Head of Circle
may authorize a Section official to deliver mails first to create room in the
mail van.
(3) Physical Protocol and Entry Restrictions
1 | P age

 Entry Prohibition: Carriers (HSA, Mail Agent, Peon, etc.) are not permitted
to enter the mail van. Bags should be passed through the door or window.
 Local Post Office Exchange: Mails must be exchanged at the door of the
mail office; carriers are not allowed inside.
 NOTE 1: The Postmaster-General may permit mail office officials to enter a
van to assist with loading/unloading if necessary.
 NOTE 2: Officials may enter a section's mail van specifically for opening or
closing Cage TBs as prescribed in the Due Mail List.
 NOTE 3: Exchange should occur at both doorways (main entrance and mail
carriage portions) of the section if prescribed.
(4) Receipts and Accountability
 No Mail List Used: Receipt must be taken in the Receipt Book by the Post
Office, Mail Office, or Section.
 Other Cases: The mail carrier takes the receipt in the Mail Peon’s Book
(Form MS-28).
 NOTE 1 (Spare Forms): Every section must carry spare loose mail list
forms to prepare triplicate copies when required.
 NOTE 2 (Delegation in Large Offices):
o In large offices, the Head of Circle may delegate exchange duties to specific
officials or the Second Sorting Assistant.
o These duties must be clearly shown in the Memo of Distribution of Work
issued by the Superintendent.
o Internal Transfers: Every bag transferred between officials within the
office/section must be entered in the mail list and signed by the receiving
officer.
2 | P age

Rule 23 : Stationery
This rule establishes the guidelines for the supply, distribution, and storage
of stationery within Mail Offices and Sections.
(1) Stationery Rate List
 Issuing Authority: The Superintendent.
 Purpose: This list specifies the exact quantity or number of stationery
articles to be supplied.
 Scope: It covers every set of every section and mail office within the
Division.
(2) Distribution in Mail Offices
 Daily Protocol: The Head Sorting Assistant (HSA) must issue stationery at
the commencement of each day’s work.
 Quantity: Only a stock sufficient for the day’s requirements should be
given out.
 Storage: All remaining stationery items must be kept securely under lock
and key.
(3) Distribution in Sections (Attached to Record Offices)
 Supply Frequency: Supplies are provided by the Record Officer on the 1st
of every month.
 Documentation: The HSA must provide a receipt in the stationery
register upon receiving the month’s supply.
1 | P age

 Storage Method:
o The stock is kept in a spare bag.
o After the HSA takes out the items required for one trip, the bag must be
closed and sealed with the date seal of the set.
 Custody: The sealed bag is deposited with the Record Officer, who keeps it
under lock and key in a designated box at the Record Office.
 Monthly Account: At the end of the month, any unconsumed articles
must be detailed (listed) and deposited.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 93: Book of receipts for intimations and notices delivered
(1) The Receipt Book and Its Entries
 Form: Every postman must keep a book of receipts in Form R.P. 53.
 Entry Responsibility: Particulars of intimations and notices are entered
into this book by the Postmaster, Registration Assistant, Parcel
Assistant, or e-Money Order Assistant before the postman starts his
beat.
 Types of Intimations and Notices Entered:
o Intimations for insured articles.
o Intimations for V.P. articles valued above ₹500.
o Notices for e-money orders payable to planters.
o Notices for articles whose contents are damaged or appear to be
contraband.
o Intimations for registered articles and e-money orders addressed to
residents of hotels, clubs, etc.
o Intimations for parcels weighing above 10 Kgs.
(2) Postman's Delivery Procedure
 Postman's Entry: The postman himself must write the name and
address of the addressee or payee in the appropriate column of the
book.
 Delivery: He must deliver the intimations/notices along with any
accompanying documents:
o Insured Articles: With the receipts and acknowledgments.
o eM.Os: With the acknowledgments and coupons.
1 | P age

 Signature: The postman must take the signature of the addressee or
payee in the receipt book (Form R.P. 53) against the relevant entry.
(3) Special Procedure for High-Value Insured Articles
 Condition: This procedure applies to insured articles valued exceeding
₹500 which are to be delivered at the Post Office window.
 Action during Intimation Delivery: When the postman delivers the
intimation, the addressee's receipt, and the acknowledgment, he must
ask the addressee to sign the receipt (Form R.P. 31 or R.P. 1) in his
presence.
 Postman's Endorsement: The postman will then endorse on the back
of the signed receipt, stating that the addressee signed it in his
presence.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 97 & 98 : Delivery to illiterate addressees
97. Delivery to illiterate addressees (Registered Articles)
 Applies to: Registered articles of the letter or parcel mail.
 Procedure: If the addressee is illiterate, their seal or other mark should
be taken on the receipt and acknowledgment (if any).
 Attestation: This mark must be attested by the postman himself.
98. Delivery to illiterate addressees (Insured Articles
 Applies to: Insured articles.
 Procedure: If the addressee is illiterate, their thumb-impression, seal,
or other mark must be obtained on the receipt and acknowledgment.
 Attestation: This must be done in the presence of a resident witness,
who is then required to attest the mark with his signature.
1 | P age

Rule 45 : Closing of Transit Bags
This rule defines the safety checks and supervisory requirements for
preparing and sealing transit bags (TBs).
(1) Verification and Examination
 Content Check: Before a transit bag is made up, the Head Sorting
Assistant (HSA) / Mail Guard / Mail Agent must check all bags (both due
and unusual) against the entries in the mail list.
 Mandatory Inspection: Each bag to be enclosed must be carefully
examined for:
o Condition of the bag itself.
o Cord used for tying.
o Label accuracy and placement.
o Seal integrity.
 Placement: The verified bags, along with the mail list, are placed into the
transit bag by the HSA/Mail Guard/Mail Agent.
 Finalizing: The transit bag must then be labeled, closed, and sealed
according to the prescribed manner.
(2) Direct Supervision
 Presence Requirement: Transit bags must always be closed and sealed in
the physical presence of the responsible official.
 Supervisory Authority: This task must be performed under the direct
supervision of the:
o Head Sorting Assistant,
1 | P age

o Head Mail Guard, or
o Mail Agent.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 103: Payment of e-money orders to persons without hands or
fingers
(1) Person with Leprosy in an Asylum
 Condition: The payee is a person suffering from leprosy who has lost
their fingers and is living in an asylum or similar institution.
 Procedure: Payment will be made to the head of the Institution, who
will sign the e-money order on behalf of the payee.
(2) Person Living with Family or Friends
 Condition: The payee is a person without hands or fingers (for any
reason) and is living with parents, relatives, or friends.
 Procedure:
1. Payment is made to the responsible person with whom the payee
resides.
2. This payment must be made in the presence of an independent
responsible witness.
3. The witness is required to attest the signature or thumb-impression
on the form.
1 | P age

Rule 104: Payment of e-money orders and delivery of registered letters
to lunatics
Classification of Persons of Unsound Mind
The rule classifies persons of unsound mind into four categories:
 (i) Manager Appointed: Those who have been legally declared lunatics
and for whom a manager has been appointed by a court to administer
their estate.
 (ii) No Manager Appointed: Those who have been legally declared
lunatics, but no manager has been appointed by the court.
 (iii) Committed to an Asylum/Hospital: Those who have been
committed to a Lunatic Asylum or Mental Hospital under the Lunacy
Act.
 (iv) No Legal Proceedings: Those for whom no legal steps have been
taken, but who may appear to be of unsound mind.
Procedure for Delivery and Payment
 For Category (i): Delivery or payment should be made to the Manager
appointed by the court.
 For Categories (ii) and (iii): It is difficult for the Post Office to determine
a proper recipient. Therefore, the articles or e-money orders should be
returned to the sender or remitter with a proper explanation.
 For Category (iv): If the postman or delivering official suspects that
the addressee is not of sound mind and cannot understand the
consequences of their actions, the articles or e-money orders should be
returned to the sender or remitter with a proper explanation.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 91: Damaged Articles to be noticed
 Primary Duty: A postman must carefully examine every article made
over to him for delivery.
 Reporting Procedure: He must bring any issues at once to the notice
of the postmaster.
 Conditions to Report: The postman should report any article that is:
o Open or damaged.
o Bears the appearance of having been tampered with.
 Special Care: Special care must be taken to observe the condition of
insured articles.
1 | P age

Rule 105 : Duties and responsibilities of the Mail Guard or Mail Agent
This rule defines the core functions and accountability of the Mail Guard or Mail
Agent regarding mail handling and operational integrity.
(1) Scope of Duties and Commencement of Responsibility
 Core Work: Comprises all tasks connected with the receipt, custody, sorting,
and dispatch of:
o Articles posted directly in the van or office.
o Closed mails.
 Commencement of Responsibility: Liability begins the moment:
o Articles are cleared from letter-boxes.
o Closed mails are handed over by a section, office, or carrier.
 Duration: Responsibility continues until the bags are officially delivered or
dispatched to their destination.
 Limitation of Duty: * The Mail Guard/Agent is not responsible for the
individual articles inside closed mails passed to him for disposal.
o However, he is personally responsible for opening transit bags addressed to
his section/office and disposing of the bags contained within them.
(2) Operational Accountability
The Mail Guard or Mail Agent is strictly responsible for the following:
 Treatment of Mail: Ensuring all articles and bags are carefully examined,
properly treated, and correctly disposed of.
 Contents Verification: Checking that the contents of the following are correct:
1 | P age

o Transit bags.
o Registered bags and registered bundles (only in Transit Mail Offices
authorized to perform registration work).
 Securing Mails: Ensuring all bags and bundles are securely fastened, properly
labeled, and sealed.
 Equipment Quality: Ensuring that torn or unserviceable bags are never used
for dispatch.
 Reporting: Promptly detecting and bringing to notice all irregularities and
unusual occurrences related to the work.
 Documentation: Ensuring that all work-papers are completed accurately and
prepared correctly.
2 | P age

Rule 41 : Cage T B
This rule specifies the strict procedure for handling and checking Cage
Transit Bags (TBs) at terminal stations.
Protocol for Handling Cage TBs
 Applicability: Specifically for Cage TBs addressed to the terminal station
mail office by an originating station mail office.
 Entry into Van: The Head Sorting Assistant (HSA) is authorized to enter
the mail van for this procedure.
 Initial Inspection:
o Before opening, the HSA must examine the seals and fastenings of the
Cage TB.
o Purpose: To verify whether they have been tampered with or remain intact.
 Internal Examination: After opening the Cage TB, the HSA must examine
the following for all bags contained inside:
o Seals
o Cords
o Labels
o General Condition
 Verification: The HSA must check the contents against the mail list found
inside the Cage TB.
 Final Step: Once the check is complete, the bags are officially taken
delivery of.
 Key Security: The key to the Cage TB must be forwarded in a sealed cover
to ensure security.
1 | P age

POSTAL MANUAL VOLUME VI part III
Rule 99: Delivery of insured articles addressed to minors
 Applies to: Insured articles addressed to a minor.
 Procedure for Delivery:
1. The article must be delivered to the minor in the presence of the
person in whose care they are living (i.e., their parent or guardian).
2. The minor's signature or thumb-impression must be obtained on
the receipt and acknowledgment.
This signature or impression must then be attested by the parent or
guardian who was present during the delivery.
1 | P age

POSTAL MANUAL VOLUME VI part III
Duties of Village Postman
Role and Purpose 🚶♂️
A Village Postman's main responsibilities include:
 Delivery & Collection: They deliver all types of mail to addresses
outside the beats of regular postmen and collect unregistered and
registered articles for dispatch.
 Sales & Financial Services: They sell postage stamps and Money Order
(M.O.) forms. If authorized by the Superintendent, they can also pay
money orders.
 Logistics: A key aspect of their role is that they often cannot return to
the post office on the same day to settle their accounts.
Route, Schedule, and Supervision 🗺️
To ensure efficient service, each Village Postman is provided with and must
memorize a Route List (Form M.53).
 Contents of the Route List: This document details the names of all
villages on the beat, a map of the route, the specific days for visiting
each village, the schedule for leaving and returning to the post office,
and approved halting locations.
 Supervision: Village Postmen operate under the direct control and
supervision of the Postmaster.
1 | P age

Additional Responsibilities ⚡
Beyond mail duties, a Village Postman also acts as a local observer for
infrastructure. If they notice any damage to a telegraph line, they are
required to immediately report the nature and exact location of the damage
to the nearest post office.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 95: Realisation of postage before delivery
 Strict Prohibition: A postman is forbidden to deliver any article with
charges due until the full amount has been paid. This applies to:
o Postage or customs duty.
o Any sum to be recovered (e.g., on a V.P. article).
 No Obligation for Change: The postman is not obliged to give change.
It's the addressee's responsibility to have the exact amount.
 Handling Delays: If the addressee causes unnecessary delay in paying
the required charges, the postman is authorized to take the article
back to the post office.
1 | P age

POSTAL MANUAL VOLUME VI part III
Rule 89: Postman’s Book
(1) Entries Before Proceeding on Beat
 Book and Form: Every postman must keep a Postman's book in Form
Ms. 27.
 Timing: Entries must be made before proceeding on his beat.
 Particulars to be Entered:
o (a) For eM.Os and Registered Articles:
 Applies to: eM.O., registered articles (including insured and
V.P.), letter, and parcel mails.
 Details:
 Description of each article.
 Name of payee and amount of the e-money order.
 Office and date of issue of the e-money order.
 Name of the addressee of a registered article.
 Number of the registered article.
 The letter 'A' should be written below the number if an
acknowledgment is due.
 Entry Method: A special column is provided in the book for
these entries.
o (b) For Foreign Money Order Advices:
 Applies to: Advices of payment for delivery to the remitters of
foreign money orders.
 Details: A description of each document and the number of the
money order to which it relates.
1 | P age

 Entry Method: These details should be written across the form
as no special columns are provided.
 Damaged Articles: If an article appears damaged, a remark to that
effect must be written in the book.
 Supervision: Assistants of the concerned departments are required to
ensure that all these entries are made properly.
(2) Actions on Return to Office
 Acknowledgment of Returns: On his return, the postman must obtain
the initials of the Assistants or the treasurer in the appropriate
columns of his book.
 Purpose: This serves as an acknowledgment for all items he has made
over, including:
o Receipts and acknowledgments.
o Cash related to delivered articles and paid eM.Os.
o Undelivered articles, unpaid eM.Os, and any remaining cash.
(3) Special Entries for a Head Postman
 Treasury/Bank Transactions: A Head Postman must enter particulars
of drawings from and payments into the treasury, sub-treasury, or
Bank.
 Acknowledgments:
o He must obtain the treasurer's acknowledgment in his book for
money drawn from the treasury/bank and paid to the treasurer.
o He must sign the treasurer's cash book (Form A.C.G. 2) for money
made over to him for payment into the treasury/bank.
2 | P age

o He must sign on the reverse of the lower copy of the treasury
voucher for vouchers made over to him for drawings from the
treasury/bank.
 Purchase of Stamps:
o When given cash to buy stamps, he must give a receipt in the
treasurer's cash book.
o He must then obtain a receipt in his own book from the treasurer for
the stamps he makes over to the latter.
 Entry Method: As no special columns are provided for these
transactions, the particulars should be written across the form.
(4) Entries for Cash Remittance
 If entrusted with a cash remittance, the postman must enter:
o The name of the office for which it is intended.
o The amount of the remittance (if sent loose).
o The weight of the cash bag (if enclosed in a bag).
 He must obtain an acknowledgment against this entry from the
treasurer or sub/branch postmaster to whom the remittance is made
over.
(5) Duties on Extended Beats
 Condition: Applies if a postman's beat extends beyond a single town
or village.
 Additional Book: He must keep a village postman's visit book (Form
Ms. 86) in addition to the standard postman's book.
 Additional Duties: He must perform all the duties of a village postman.
3 | P age

 Accepting Registered Articles: When directed by the Superintendent,
he will be supplied with a book of receipts to accept and grant receipts
for registered articles of the letter mail.
Important Notes & S.O. Procedures
 NOTE 1 (Record Keeping): Used-up postman's books should be kept on
record in the delivery department.
 NOTE 2 (Delivery Slip System):
o Particulars of articles delivered under the "Delivery slip" system are
NOT to be entered in the Postman's book.
o The delivery slip serves the purpose of the book and must be filed in
the delivery department at the close of the day.
 A. (Procedure in Sub-Offices - S.Os):
o In S.Os, a postman must acknowledge receipt of money/vouchers for
treasury/bank transactions on the reverse of the counterfoils of
the receipts or vouchers.
o For cash received to purchase stamps, he must give a receipt in the
S.P.M's (Sub-Postmaster's) receipt book.
4 | P age

Rule 22 : Portfolio and its Contents
This rule details the equipment, storage, and transport protocols for the
official portfolio and bags used by a section set.
(1) Description and Identification
 Supply: Every set of a section is provided with a portfolio.
 Security: It must be equipped with a lock and key.
 Labeling: The portfolio must have the designation of the section and the
set number painted on it.
(2) Contents of the Portfolio
The following essential items and documents are to be carried inside the
portfolio:
 Operational Documents: Due Mail Lists, Memo of Distribution of Work,
Order Book, Error Book, and Book of Service Message Forms.
 Stationery & Tools: Writing materials, Ink pad (with tin case), Rubber
stamping pad, Parrot-billed scissors, Pen knife, Poker, and Type tweezers.
 Administrative/Technical: Telegraph Message Code, Brass files for papers,
and Bundles of work papers.
 Maintenance & Safety: Duster, Acme covers, Wax heater, Box of ‘safety’
matches, Carbolic Soap Cake(s), and a First Aid Box.
 Restricted Items: Type Boxes and Type Stamps are carried in the
portfolio only by sections exempt from Record Office (RO) attendance.
1 | P age

(3) Custody and Security
 Responsibility: The portfolio is the personal custody of the Head Sorting
Assistant (HSA) or Mail Guard.
 Safekeeping: To ensure security, locking/securing facilities must be
provided at both Headquarters and Outstations.
(4) Contents of the Sealed Bag
A separate sealed bag is used to carry bulkier supplies and equipment:
 Cleaning: Sweeping brush and Stamp brush.
 Supplies: Sealing wax, Ball twine, Just twine, and Labels for bags.
 Equipment: Seal holders, wooden blocks, and Late fee notice board.
 Miscellaneous: Extra covers, etc.
(5) Dispatch and Receipt Protocols
 Items involved: The Portfolio, the Sealed Bag (from Para 4), and the Sack
Bag (containing empty bags for mail or return to RO).
 Process: These must be dispatched to and received from the Mail, Record,
or Post Offices by the concerned set.
 Documentation: * A remark must be made on the Mail List for these
items.
o Crucial Exam Point: These entries must not be included in the total count
struck at the foot of the mail list.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 87: Knowledge of Postal Business
(1) Expected Knowledge and Skills
 Knowledge of Rates: Postmen are expected to thoroughly know the
following:
o Rates of inland postage.
o Commission on e-Money Orders (eM.Os).
o Charges for insurance.
o Fee for registration.
 Competency in Forms: They should be fully competent to:
o Fill up forms the public ordinarily deals with, especially eM.O. forms
and forms related to the V.P. (Value Payable) system.
 Ability to Explain Services: They must be able to describe the principal
features and advantages of:
o S.B. (Savings Bank) post office certificates.
o eM.O. system.
o Registration.
o Other postal systems.
(2) Official Reference Materials
 Supplied Documents: Every postman will be supplied with the following
for personal use:
o A copy of the P.O. Pocket Guide.
o A copy of this chapter, printed in the regional language.
 Responsibility:
o He must be careful not to lose these documents.
1 | P age

o When giving over charge, he must hand them over to the official by
whom he is relieved.
(3) Additional Field Services
 Mobile Banking: A postman's services can be utilized in the field to
render Mobile Banking services to the public.
(4) Use of Technology for Delivery
 DSS (Door Step Service) : The use of DSS should be made for the
delivery of articles.
2 | P age

Rule 39 : Mail Abstract
This rule defines the structure and accounting procedures for the Mail
Abstract, which serves as the primary record for tracking the movement of
mails and physical bags.
(1) Forms and Divisions
 Forms Used:
o M.42: Used for Transit Sections.
o M-43: Used for Mail Offices.
 Two Parts: Every abstract is divided into “Mails” and “Bags”.
(2) Part I: “Mails”
This section tracks the movement of mail bags (Due and Unusual):
 Receipts (Left Hand Side):
o Number of Due Mails (expected vs. actually received).
o Number of Unusual Mails received.
o Distinction between bags opened by the section/office and forward bags.
 Dispatches (Right Hand Side):
o Number of Due Mails (due to be dispatched vs. actually dispatched).
o Distinction between bags closed by the section/office and forward bags.
 Balancing: The totals of forward bags on both receipt and dispatch sides
must agree.
1 | P age

(3) Part II: “Bags”
This section tracks empty bags and bag inventory:
 Receipts (Left Hand Side): Number of empty bags of each description due
from the UBO (Unit Bag Office) or DBO (District Bag Office).
 Dispatches (Right Hand Side):
o Bags dispatched with due mails (closed by the set).
o Bags actually dispatched.
o Bags returned to the Record Office or Sub-Record Office.
 Details on Reverse: Particulars of all bags (including insured bags and
bags used for paid station/registered bundles) are listed on the back of the
form.
 Balancing: The total counts on both sides must agree.
(4) Discrepancy Reporting
The abstract must highlight and explain the following:
 Due mails received/dispatched short or in excess of the due number.
 Bags received/dispatched without mail lists.
 Differences in the description/type of bags received/dispatched compared
to what was due.
(5) Preparation by Record Officer
 Before the abstract is issued to the set, the Record Officer must fill in:
o The number of due bags to be received/opened.
o The number of empty canvas/drill bags expected with those due bags.
2 | P age

NOTE 1: Extra and Unusual Bags
 Accounting: Bags for extra mails, transit bags, paid station bundles, and
registered bundles are accounted for like Unusual Mails.
 Referencing: A sign must be placed against the entry under "Details of
unusual bags."
 Footer Remark: The remark “including (number) extra bags” must be
written at the foot of the form.
 Extra Transit Bags: For these, the word “extra” is substituted for the word
“unusual” in the printed entries on both the face and the reverse of the
form.
NOTE 2: Trip Entries
 Sections: For transit sections, the entries for “Out” and “In” trips must be
shown separately in the mail abstract.
3 | P age

Rule 42 : Disposal of Mails Addressed to a Section or Mail Office
This rule outlines the systematic handling, examination, and storage of
incoming transit and forward bags.
(1) Opening and Examination
 Responsibility: Transit bags addressed to a section or mail office must be
opened by the Mail Guard or Mail Agent personally.
 Verification:
o Bags inside (especially account bags and branch office bags) must be
carefully examined.
o Contents must be compared with the mail lists found inside the transit
bags.
 Priority (Sorting Mail Office): Bags addressed to the office itself (received
loose or from transit bags) must be dealt with first.
o a) Parcel Bags: Entered in the mail abstract and transferred to the Parcel
Sorting Assistant under receipt (taken in the parcel abstract).
o b) Mail, Branch Office, and Packet Bags: Handled according to the rules in
the subsequent chapter.
(2) Disposal of Forward Bags (Sections)
Forward bags and sacks containing surplus empty bags received by a
section are handled as follows:
 a) For Stations within the Beat: * Placed immediately into the prescribed
transit bags.
1 | P age

o If no transit bag is prescribed, they must be hung on separate hooks in the
order of the stations for delivery.
 b) For the Terminal Station: Must be hung up together on hooks at one
end of the van.
 c) Sacks for Record Office: Sacks addressed to the attached Record Office
must be placed in the dedicated bag provided for that purpose.
(3) Custody in Mail Offices
 Responsibility: In a sorting or transit mail office, forward bags remain in
the personal custody of the Head Sorting Assistant (HSA) until dispatch.
 Security:
o Bags must be kept locked in the mail box until they are ready for disposal.
o The key to the mail box must always be retained by the HSA on their
person.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 92: Receipts for articles issued for delivery
(1) Acknowledging Registered and Parcel Mail
 Documents to be Signed: Postmen must sign for the articles made over
to them on:
o Registered and parcel abstracts (Forms R.P. 33 and R.P. 8).
o Registers of V.P. articles received.
o Delivery slips (where they are in use).
 Details to be Written by Postman: When signing, the postman must
personally write the following in words:
o The total number of articles received.
o The total amount to be collected for parcel postage or customs duty.
o The total amount to be recovered from addressees of V.P. articles.
 Procedure for Delivery Slips: These entries must be made by the
postman below the last entry on the slip.
 Alterations: If an Assistant makes an alteration on the delivery slip, it
must also be attested by the postman.
(2) Acknowledging Unpaid Postage
 Action: Postmen are required to sign the postage account.
 Purpose: This serves as an acknowledgment for the postage due on
unpaid articles of the letter mail.
 Details to be Written: They must write the total amount of postage they
are responsible for in both words and figures.
1 | P age

(3) Financial Limits for Postmen
 Single Insured Article Limit: A postman is not permitted to receive an
insured article valued at more than ₹500.
 Aggregate Value Limit (Standard): The total value of all articles
(Insured/VP/COD/Banking/MO/IPPB) given to a single postman at one
time should not ordinarily exceed ₹40,000.
 Enhanced Aggregate Limit: A Divisional Head can increase this limit
from ₹40,000 to ₹80,000, subject to prior consultation with the
police.
NOTE: Financial Limits for ABPM / Dak Sewak
 Single Insured Article Limit: Up to ₹500.
 Aggregate Value Limit (Standard): The total value of articles
(insured/VP/COD/Banking/MO/IPPB) sent out for delivery through a
single ABPM/Dak Sewak should not exceed ₹15,000.
 Enhanced Aggregate Limit: A Divisional Head can increase this limit
from ₹15,000 to ₹25,000, subject to prior consultation with the
police.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 102: e-Money orders addressed to minors
(1) Minor Living with Parent or Guardian
 Condition: The minor is under years of discretion and is living with
their parent or lawful guardian.
 Procedure: Payment should be made to the parent or guardian, who
must sign the eM.O. on behalf of the minor.
(2) Minor NOT Living with Parent or Guardian
 Condition: The minor is under years of discretion, is not living with a
parent/guardian, and the parent/guardian cannot be located.
 Procedure: Payment is made to the person currently taking care of
the minor. This person must sign two documents:
1. The eM.O. itself.
2. An agreement of indemnity to protect the Post Office from any
future claims.
 If Indemnity is Refused: If the person refuses to sign the indemnity
bond, payment must be withheld, and the eM.O. should be taken back
to the post office.
(3) Minor Old Enough to Understand
 Condition: The minor is considered old enough to understand the
nature of the transaction.
 Procedure: Payment should be made directly to the minor.
1 | P age

NOTE: Indemnity Agreement and Stamp Duty
 Stamp Duty: The indemnity agreement requires a stamp, and the duty
is payable as per the latest Stamp Duty Act.
 Responsibility: The stamp must be provided by the person who
signs the agreement.
 Multiple eMOs: A single indemnity agreement can be used for more
than one e-money order paid at the same time to the same person on
behalf of a minor.
2 | P age

POSTAL MANUAL VOLUME VI part III
Rule 94: Instructions for delivery
(1) General Instructions and Prohibitions
 Fixed Beat: Each postman's beat is fixed by the postmaster, and the
postman must on no account deviate from it.
 Delivery Objective: The postman is required to deliver all articles
entrusted to him to persons within his beat, if possible, before
returning to the post office.
 NOTE (Prohibition) 🚫: While on duty, postmen are strictly prohibited
from distributing any private materials like advertisements, handbills, or
trade circulars on behalf of the public.
(2) Procedure When Addressee Cannot be Found
 Initial Action: If an addressee is not at the given address, the postman
should make an enquiry with the neighbours regarding the new
address.
 If New Address is Found:
o Within the Beat: If trustworthy information is obtained and the new
address is within his beat, the postman should deliver the article
there.
o Outside the Beat: If the new address is outside his beat (or in
another post-town), he should note the new address on the article
for redirection.
1 | P age

 If New Address is Not Found: If sufficient information cannot be
obtained, the article must be returned to the postmaster as
"unclaimed".
(3) Handling V.P. Articles: Addressee at Home (Refuses Immediate
Delivery)
 Scenario: The addressee of a V.P. article is at home but does not take
delivery immediately.
 Procedure:
1. The postman must require the addressee to sign the receipt
attached to the intimation form.
2. He should then detach the intimation from the receipt and hand it
to the addressee.
3. The signed receipt must be pasted into his "book of receipts for
intimations and notices delivered" against an entry of the article
number.
(4) Handling V.P. Articles: Addressee Not at Home
 First Delivery Attempt: If the addressee is known to live there but is
not at home, the postman should simply write a remark to that effect
on the article.
 Second Delivery Attempt: If the addressee is still not at home on the
second attempt, the postman must:
1. Deliver the intimation to an adult member of the addressee's
household or another person authorized to receive their mail.
2. Obtain a receipt for this intimation in the "book of receipts for
intimations and notices delivered".
 Procedure for Illiterate Recipient: If the person receiving the
intimation is illiterate:
2 | P age

1. The postman must write the name of that person in the book.
2. The intimation must be delivered in the presence of a witness.
3. The signature of the witness must be obtained in the book.
3 | P age

POSTAL MANUAL VOLUME VI part III
Rule 96: Receipts of addressees for registered articles delivered
(1) General Procedure and "Care of" Articles
 Postman's Responsibility: The postman is held responsible for
ensuring that receipts and acknowledgments for registered and insured
articles are signed by the addressee or an authorized person.
 Correct Sequence of Delivery:
1. The postman must first get the receipt and acknowledgment
signed by the addressee.
2. He must receive the signed documents back.
3. Only then should he deliver the article.
 Unregistered Parcels: No receipts are taken from addressees for
unregistered parcels.
 NOTE ("Care of" Address):
o An article addressed to "A.B. care of C.D." should be delivered to A.B.
if possible. It should only be delivered to C.D. in A.B.'s absence and
if C.D. is authorized.
o Exception: If the "care of" party is a general shipping agent or a
Scheduled Bank, the article may be delivered directly to them.
(2) "Mobilisation" or "Reservist" Covers
 Attestation Required: When a "Mobilisation" or "Reservist" cover is
delivered, the addressee's signature or mark on the receipt must be
attested by a witness.
 Valid Witnesses: This can be a village headman, village accountant,
school-master, or any other respectable witness known to the postman.
1 | P age

(3) Refusal to Sign Acknowledgment
 Procedure: If an addressee signs the receipt but refuses to sign the
acknowledgment:
1. The article should be delivered.
2. The postman must write a remark about the refusal on the
acknowledgment form itself.
(4) Insured Articles
 Ink Signature: The postman must ensure that receipts and
acknowledgments for insured articles are signed in ink or with a ball
pen.
(5) Delivery by Special List (Form R.P. 57)
 Addressee's Signature: A single receipt for all articles is obtained from
the addressee on the upper copy of the list. Any acknowledgments or
receipts for charged articles are also signed separately.
 Delivery: The postman delivers the articles along with the lower copy
of the list after collecting any charges due.
 Postman's Signature: Before returning to the office, the postman must
sign the receipted (upper) copy of the list as a token of having
completed the deliveries.
 Undelivered Articles: If an article is returned, the postman must note
the reason in the "Remarks" column of the list.
2 | P age

(6) Procedure on Return to the Post Office
 Standard Procedure: All receipts and acknowledgments are handed
over to the responsible Assistant.
 For Articles with Charges Collected (Postage/Customs Duty):
1. The postman must first go to the treasurer and hand over the
collected money.
2. The treasurer will acknowledge the amount in the postman's book.
3. The postman then takes the receipts to the parcel Assistant.
 NOTE (Delivery Slips): In offices where delivery slips are used, the
treasurer acknowledges the money on the delivery slip instead of the
postman's book.
3 | P age

POSTAL MANUAL VOLUME VI part III
Rule 100: Payment of e Money Orders
(Standard Procedure for Postmen
 Acknowledgment of Cash: The postman must sign the copy of the
eMOs delivery slip to acknowledge the eMOs and cash received.
 Writing the Amount: When signing, the postman must write the total
amount of cash given to him over his signature in both words and
figures.
Procedure When an Escort is Required
An escort (another postman or official) is ordered by the Postmaster when
the value of eMOs, V.P. articles, and customs duty to be collected is more
than the prescribed maximum for a single postman.
 Escort's Initial Actions (Before the Beat):
1. The escort must sign below the Postmaster's orders in the register
of eM.Os received, as a token of having seen the orders.
2. The escort must again sign the register of eM.Os received, this
time in the presence of the treasurer and below the postman's own
acknowledgment for the cash.
 Escort's Duty on the Beat:
o The escort's duty is to accompany the postman until the total cash
and value of articles is reduced to the prescribed limit for a single
postman.
 Escort's Entries in the Postman's Book:
o The escort must sign in the 'remarks' column against each eMO
that was paid in his presence.
1 | P age

o Against the entry of the last eMO paid in his presence (the one that
reduced the value to the single-postman limit), the escort must note
the time and place at which he left the postman.
Procedure Before Making Payment
 Signature Requirement: Before paying, the postman must require the
payee (or a person with written authority) to sign the receipt and
acknowledgment in ink.
 Verification: The postman must check that the payee has written the
correct amount and the date in the proper spaces on both the receipt
and acknowledgment portions.
Signing Conventions
 If Payee's Father's Name is Mentioned: The payee should be asked to
sign in the format "A, son of Z".
 If Paid to an Authorized Person: The person receiving the payment
should sign in the format:
o (Signature of the person receiving payment) for (Name of the
payee)
Procedure During and After Payment
1. V.P. Money Orders: For a V.P. M.O., the intimation portion must be
cut off and delivered to the payee at the time of payment.
2. Payment: Once the signed receipt and acknowledgment are returned to
the postman, he should pay the amount of the order.
3. Coupon: After payment, the postman must detach the coupon and
leave it with the payee.
2 | P age

4. Postman's Signature: Finally, the postman must sign the eM.O. as the
paying official and note the date of payment in the designated places.
NOTE: Unclaimed or Refused eM.O. Repaid to Remitter
 Procedure: When an unclaimed or refused eM.O. is repaid to the
remitter:
o The remitter's signature must be taken on the receipt.
o Only the coupon should be detached and handed over to the
remitter.
Procedure for Taking Thumb Impressions 👍
1. Preparation: First, carefully remove all grease and dirt from the ball of
the left thumb and wipe it dry.
2. Inking: Lay the thumb on the special ink pad and lightly roll it from
left to right until sufficiently inked.
3. Impression: Place the inked thumb on the paper and get a complete
impression by rolling it very lightly once from left to right.
4. Important: A good impression cannot be secured if the thumb is
rubbed or allowed to slip. It's advisable to take one or two practice
impressions on waste paper first.
Postman's Responsibility for Ink Pad
 Before proceeding on his beat, a postman must ensure there is
sufficient printer's ink in the pad to last for his entire absence.
 The pad should be replenished with ink from the post office whenever
necessary.
Special Rules for eM.O. Payments
3 | P age

 NOTE 1 (Payment < ₹5 to an Illiterate Villager):
o Condition: The eM.O. amount is less than five rupees, and there is
no literate witness in the village.
o Procedure: The eM.O. can be paid in the presence of an illiterate
witness. The witness's thumb-impression must be taken on the
eM.O. and acknowledgment, and the postman must write the
witness's name on the form.
 NOTE 2 (Payment ≥ ₹5 to an Illiterate Villager):
o Condition: The eM.O. amount is five rupees or more, and no
literate witness is available.
o Procedure: Payment must be attested by securing the left thumb-
impression of the headman of the village. The postman must then
write the headman's name on the form.
 NOTE 3 (Payment to a Blind Person):
o Procedure: If the payee of an eM.O. is a blind person, the same
procedure as for an illiterate payee should be followed.
eM.O. Payments in Villages outside Post-towns
 Condition: This rule applies when postmen pay e-Money Orders in
villages that are outside of post-towns.
 Mandatory Attestation: The signature of one of the following must be
taken on the e-money order to attest the payment:
o The headman of the village.
o The village accountant.
o Another respectable resident of the place.
 Important: This attestation is required in every case, regardless of
whether the payee is literate or illiterate.
4 | P age

Payment of Pension e-Money Orders
 Recipient: A departmental pensioner.
 Postman's Certificate: The postman must endorse a certificate on the
back of the acknowledgment portion of the eM.O.
o The certificate must state that the "pensioner is alive on the date of
payment."
o It must be under the postman's dated signature.
 Special Quarterly Attestation: For pension eM.Os paid in January,
April, July, and October, the postman's certificate must be further
attested by at least two respectable persons in the village.
Prohibition on Commission or Presents 🚫
 A postman who asks for, or receives, a commission or present for
paying a money order is liable to removal from service.
A. Procedure for Unpaid eM.Os in Sub-Offices (S.O.)
 In a Sub-Office (S.O.), the cash from money orders that remain
unpaid must be made over by the postman to the e-money order
Assistant.
5 | P age

Rule 100: Payment of e Money Orders by Pay Order
This rule outlines the procedure when e-money orders are paid via a
consolidated pay order.
Normal Payment Procedure
1. Postman gives to Payee:
o The e-money orders.
o The pay order.
o The duplicate copy of the list (Form M.O. 20(a)).
2. Payee's Actions:
o Signs the acknowledgments for the e-money orders.
o Signs a receipt for the pay order and the list (this receipt is attached
to the duplicate list).
3. Payee returns to Postman:
o The signed receipt.
o The e-money orders (with signed acknowledgments).
4. Payee keeps:
o The e-money order coupons.
o The intimation portions of any V.P. money orders.
o The duplicate copy of the list.
Procedure for Refused e-Money Orders
 Condition: If the payee finds an e-money order is not for them, or if they
refuse payment of an eMO.
 Payee's Actions:
1. Strike out the entries of the refused e-money orders from the
duplicate copy of the list.
2. Alter the total amount on the list accordingly.
3. Return the pay order and the list to the postman.
6 | P age

Rule 115 : Final duties before quitting van or office
This rule outlines the closing procedures and handover protocols to ensure
the security of equipment and mail at the end of a shift or trip.
(1) For Mail Agents or Mail Guards in Sections (Vans)
Before leaving the van, the official must perform the following:
 Inspection: Examine all fittings, lamps, etc., to ensure nothing is
damaged or lost.
 Storage: * Replace stamps, seals, and books in the portfolio.
o Place empty bags intended for the Record Office into the designated bag.
 Sealing: The letter bag must be labeled and sealed.
 Handover/Delivery: * Give out the mails scheduled for delivery.
o At Changing Stations: Make over the mails for the relieving set to the
officer in charge, along with the sectional mail list.
(2) For Mail Agents in Mail Offices
The Mail Agent must ensure the following administrative and physical
checks:
 Inventory Check: Examine and check all items listed in the List of
Articles.
 Organization: * Carefully put away stationery, stamps, seals, and books.
o Label and seal the bag containing empty bags for return to the Record
Office.
 Security & Hygiene: * Ensure the mail box is properly secured.
1 | P age

o Ensure the office room is swept and everything is arranged in a tidy and
orderly manner.
 Locking and Relieving:
o No Reliever: Lock the office room and keep the key in personal custody.
o With Reliever: Make over deposit mails (under entry in the mail list) and
formally hand over charge to the successor.
2 | P age`,
    source: "Postal Manual Volume VI Part III — Rules 20, 23, 28, 39, 40, 41, 42, 45, 46, 47, 90, 100, 104, 105, 115",
    estimatedReadTime: "45 min",
  },
  {
    id: "sm-po-guide-1",
    topic: "PO Guide Part I — Key Clauses",
    subject: "Postal Knowledge",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    content: `PO Guide Part I
Rule 39 : Delivery of registered articles addressed to pardanashin
women
This rule applies when the addressee of a registered or insured article is a
pardanashin woman who has not appointed an agent in writing to receive
articles on her behalf.
Standard Delivery Procedure (Witness Known to Postman)
1. Signature/Mark: The woman's signature (or mark, if illiterate) must be
obtained on the receipt and acknowledgment.
2. Attestation: This signature or mark must be attested by a respectable
witness (ordinarily a relative known to the postman).
3. Delivery: The article is then delivered to the witness, not directly to
the woman.
Procedure if Witness is NOT Known to Postman
1. Identification: The witness must first be identified by another person.
2. Signature of Identifier: The person who identifies the witness is then
required to sign the receipt and acknowledgment as a witness to the
delivery of the article.
2 | P age

PO Guide Part: 1
Clause 67. Re-direction
• Sub-clause (1): General Rule for Free Redirection
o If a postal article cannot be delivered because the addressee is elsewhere, it
may be redirected to another post office for delivery.
o This redirection is generally done free of charge (with exceptions outlined in
Clause 71).
• Sub-clause (2): Restriction on Redirection
o If a postal article or its notice of arrival has already been tendered (offered
for delivery) to the addressee by the post office, it will not be redirected to
their address elsewhere.
Clause 68. Interception and place of re-direction
• In Transit: A postal article absolutely cannot be intercepted and redirected while it
is in transit.
• Authorized Location: Redirection can only be processed at the specific post office
to which the article was originally addressed.
Clause 69. Conditions of free re-direction
• Sub-clause (1): Conditions for Agents/Post Office
o A redirected article is transmitted free of charge (except as per Clause 71) if
redirected by a Post Office officer or the addressee's agent after delivery,
provided:
o (i) Unregistered Articles: The article has not been opened AND has been
either returned directly to the postman or re-posted at the original place of
delivery.
o (ii) Registered Articles: The article has not been opened AND has been
returned to the postman at the place of delivery with the receipt remaining
unsigned.
• Sub-clause (2): Receipt Requirement
o The Postmaster at the new destination may require the addressee to provide
a receipt at the time of delivery for the redirected article.
o This requires authorization via a general or special order issued by the Head
of the Circle.
Clause 70. Penalty for breach of condition
• Opened or Reposted Elsewhere: If an article is reposted after being opened, OR
reposted at any place other than where it was originally delivered, it loses its free
1 | P age

redirection status. It will be treated as an article posted for the first time and
charged full postage accordingly.
• Registered Articles: If delivery of a registered article has been taken, it can only be
reposted under the strict conditions prescribed for posting registered articles for the
first time.
• Postage Exemption: No fresh postage charge is made for reposting a registered
article if it remains unopened (subject to the parcel rules in Clause 71).
Clause 71. Re-direction fee on parcels
• Standard Fee: A parcel redirected to any place served by the inland post is
chargeable with further postage amounting to half the prepaid rate for each
redirection.
• Exception (Free Redirection): No fee is charged if the original address and the
substituted address are within the delivery area of the same post office or within
the same post town.
• Written Instructions Required: Redirection of parcels is only undertaken if the
addressee or their agent provides explicit written instructions.
• NOTE 1 (Return to Sender): * If an unclaimed or refused parcel is returned to the
sender within the delivery area of the issue post office or the same post town, no
redirection fee is recovered from the sender.
o In all other cases of return to sender, a redirection fee of half the prepaid
rate is chargeable to the sender for each redirection.
• NOTE 2 (Troops Exception): No redirection fee is charged on inland parcels
addressed to troops. When redirected within India, these parcels are transmitted
completely free of any further charge.
Clause 72. Instruction regarding change of residence
• Sub-clause (1): General Instructions
o Persons changing their address must provide written instructions to the
post offices at both the place they are leaving and the place they are going.
o These instructions must cover the disposal of all postal articles, specifically
including money orders.
o The instructions must be simple and direct.
o The addressee must clearly state whether the instructions apply to all postal
articles and whether they apply only to themselves or also to members of
their family/household.
2 | P age

o Strict Prohibition: Complicated instructions, conditional instructions, or
anything resembling a tour programme will not be attended to by the post
office.
• Sub-clause (2): Redirection to Foreign Addresses
o Articles of the letter mail originally posted for the inland post will not be
redirected to places outside the inland post (foreign countries) unless two
conditions are met:
1. There are express written instructions from the addressee.
2. The conditions required for transmission by the Foreign Post are
fulfilled.
o Advice: Persons leaving India are advised to either leave written instructions
or appoint an agent in India to receive their articles after departure.
o Unpaid/Insufficiently Paid Packets: These inland packets will not be
redirected to foreign countries unless they are fully prepaid at the applicable
Foreign Post rate.
• NOTE (International Liability):
o The Indian Post Office bears no responsibility for any action taken by the
destination country if an inland article is received there in contravention of
that specific country's regulations.
Clause 73. Period for which instructions valid
• Separate Instructions: A completely separate set of written instructions is required
for every change of address.
• Standard Validity Period: Instructions will ordinarily only be attended to for a
maximum period of three months.
• Renewal: To extend beyond three months, the instructions must be explicitly
renewed within that initial timeframe.
• Exception for Leaving India: Persons who are leaving India are permitted to specify
a longer period of validity for their instructions if they desire.
3 | P age

PO Guide Part: 1 Section: 1
Delivery
Clause 35. Definition of Delivery
• Delivery is considered legally complete under the Post Office Act when a postal
article is delivered to:
o The house or office of the addressee.
o The addressee directly.
o The addressee's servant, agent, or any other person considered authorized to
receive it, following the usual manner of delivery for that addressee.
Clause 36. Delivery of Registered Articles
• Strict Requirement: No registered article can be delivered without a signed receipt.
• Authorized Signatories: The receipt must be signed by either:
o The addressee.
o An agent who has been explicitly authorized in writing by the addressee.
• Process: The postman delivering the article will present the prescribed form for this
signature at the time of delivery.
Clause 37. Refusal and Detention of Registered Articles
• Conditions for Detention: A registered article will be detained at the delivery post
office if:
o The addressee initially refuses to take delivery upon presentation but
submits a written application asking the post office to detain it.
o The addressee is not found at the given address.
• Maximum Detention Period: The article can be kept in the post office for a period
not exceeding 7 days. This 7-day period begins from:
o The date the article was presented to the addressee, OR
1 | P age

o The date it was last sent out for delivery (if the addressee was not found).
• Return Procedure: If the addressee fails to collect the article within those 7 days, it
is returned to the "office of posting" to be delivered back to the sender.
• 'Refused' Remark: If an addressee specifically requested the article's detention but
still fails to take delivery within the 7 days, the post office will record the remark
‘Refused’ on the article.
• NOTE (Definition): The term ‘office of posting’ refers to the specific delivery post
office that serves the sender's address.
Clause 38. Special procedure for delivering registered articles to firms etc.
• Target: Firms or entities that normally receive a large volume of registered articles.
• Documentation: Articles are entered into a special list in duplicate.
• Delivery Process: The post office presents the special list along with the articles
and their respective acknowledgement forms to the addressee.
• Addressee's Action: The addressee must sign the upper copy of the special list (as
a token of receiving the lower copy and all listed articles) and return the signed
acknowledgements.
• Key Exceptions:
o No individual receipts will be prepared for the articles entered in this
special list.
o Articles on which any charges are to be recovered are strictly excluded
from the special list.
Clause 39. Delivery of registered articles addressed to pardanashin women
• Target: A pardanashin woman who has not appointed an authorized agent in
writing.
2 | P age

• Attestation Process: Her signature (or her mark, if she is illiterate) must be
attested by a respectable witness. This witness is ordinarily a relative who is
known as such to the postman.
• Handover: The registered or insured article is physically delivered to the witness.
• Unknown Witness Rule: If the postman does not personally know the witness, the
witness must be properly identified before taking delivery.
• Identifier's Role: The person who identifies the unknown witness is required to sign
the receipt and the acknowledgement as a witness to the actual delivery of the
article.
Clause 40. Delivery of damaged registered article of the letter and parcel mail
• Condition: A registered letter or parcel arrives at the delivery post office in a
damaged condition.
• Postmaster's Action: The postmaster sends a notice to the addressee, requesting
them to attend the post office to take delivery (either personally or through an
agent).
• Time Limits for Collection:
o Inland articles: Must be collected within 7 days.
o Foreign articles: Must be collected within 15 days.
• Collection Procedure: The addressee or agent must produce the official notice at
the Post Office to receive delivery.
• Agent Authorization: If an agent is sent to collect the damaged article, the
addressee must explicitly enter the agent's name on the notice form before handing
it over to them.
Clause 41. Delivery of parcels and period of their detention at the office of delivery
• Parcels weighing up to 10 Kg:
o Issued for home delivery only once (Exceptions: Value-payable parcels and
Poste Restante).
3 | P age

o If undelivered on the first presentation, it is brought back to the post office
and will not be sent out for delivery again.
o A notice of arrival is issued to the addressee during the next delivery run.
o Delivery must then be taken at the post office (personally or via an
authorized agent/messenger).
• Parcels weighing above 10 Kg:
o Delivered only at the post office window.
o A notice of arrival is issued directly to the addressee.
• Detention Period & Unclaimed Parcels:
o The addressee or agent has 7 days from the date the notice is presented to
take delivery at the post office.
o If not collected within these 7 days, the parcel is treated as “Unclaimed” and
disposed of according to Department rules.
Clause 42. Delivery of insured articles
• Delivery based on Insured Value:
o Insured for Rs. 500 or less: Delivered in the ordinary manner.
o Insured for more than Rs. 500: Delivered only at the Post Office window
(an intimation of arrival is sent to the addressee).
• Signature Requirements:
o The addressee (or an agent authorized in writing) must sign both the receipt
and the acknowledgement in ink.
• Suspicion of Tampering:
o If the outward appearance suggests tampering, the article must be opened at
the post office in the presence of the Postmaster.
o An inventory of contents is prepared in duplicate and signed by the
addressee.
o One signed copy of the inventory is forwarded to the sender along with an
unsigned acknowledgement.
4 | P age

• Identification Rules:
o If the addressee/agent is unknown to the delivery staff, they must be
identified by someone known to the staff, or produce satisfactory evidence of
identity if requested by the official.
• NOTE 1 (Refusal and Second Attempts): * If an insured article is taken out for
delivery but not accepted, it will not be sent out a second time.
o An intimation is handed over, and delivery must be taken at the post office
by presenting the intimation along with the signed receipt and
acknowledgement.
o If the addressee fails to collect it within the time specified on the intimation,
it is returned to the sender as “Refused”.
• NOTE 2 (Collection Process at Post Office): * When presenting the documents at
the post office, the addressee/agent must sign the intimation in the presence of
the delivery assistant and surrender the intimation to take delivery.
Clause 43. Delivery of V.P. (Value-Payable) articles
• Sub-clause (1): Amount exceeding 100 Rupees
o The destination post office sends an intimation of arrival to the addressee.
o Delivery is made exclusively at the post office.
o The addressee must pay the required amount in cash.
o Delivery requires the presentation of the intimation with the receipt on the
reverse side duly signed.
• Sub-clause (2): Amount up to 100 Rupees (Not exceeding 100)
o Delivered directly at the addressee’s residence by the postman.
o Delivery can be taken by the addressee or an agent who is authorized in
writing.
o Requires payment of the recoverable amount upon delivery.
o The addressee or authorized agent must sign the receipt on the reverse of the
intimation presented with the article.
5 | P age

• Sub-clause (3): Amount exceeding 25 Rupees (Village/Extra-departmental
delivery)
o If the delivery is meant to be made through a village postman or an extra-
departmental delivery agent, the article is not delivered to the residence.
o It will only be delivered at the post office, strictly following the procedure
outlined in sub-clause (1).
• Sub-clause (4): Amount of 20 Rupees or more (Counter delivery)
o If the article is collected at the post office counter and the amount is not
below 20 Rupees, the payment can be made either in cash or by cheque
(subject to the specific conditions indicated in clause 94(a)).
Clause 44. Delivery of articles on which Customs duty is due
• Standard Limit: If the customs duty to be recovered exceeds 50 Rupees, the article
is ordinarily delivered only at the post office window.
• Exception for Higher Limit: In Presidency post offices and all First Class Head
Offices, this window-delivery limit is increased to 100 Rupees.
• Payment Methods: The required customs duty can be paid either in cash or by
cheque.
Clause 45. Delivery fee
• Applicability: Applies to small packets received from foreign countries.
• Charge: These packets are charged a delivery fee upon delivery.
• Rate Reference: The specific rate for this delivery fee is given in Part II of the P.O.
Guide.
Clause 46. Arrangements for delivery of over-value articles at no-delivery town post
offices
• Purpose: Designed for the convenience of the public who need to collect over-value
insured or V.P. articles (as per Clauses 42 and 43) from the Post Office.
6 | P age

• Special Authorization: Superintendents of Post Offices have the authority to
empower specific "no-delivery town post offices" to deliver these over-value articles at
the window.
• Condition: This is permitted even if those specific post offices do not normally
perform any regular delivery work.
• Identification: A list indicating which no-delivery offices are authorized for this
service can be found in Part III of the P.O. Guide.
Clause 47. Payment of Money Orders
• Sub-clause (1): Standard Payment Procedure
o Payment is ordinarily made at the address of the payee.
o The payee must sign both the money order and the acknowledgement,
returning them to the postman.
o The payee should detach and retain the coupon.
• Sub-clause (2): Unknown or Non-Resident Payees
o Applies if the payee does not permanently reside within the jurisdiction of the
payment office, OR if they are not personally known to the
postmaster/subordinates.
o In these cases, the money order will strictly be paid only upon providing
satisfactory proof of identity that matches the claimant to the person named
in the money order.
• Sub-clause (3): Special Arrangements for Bulk/High-Value Payments
o Available at important post offices for firms, business houses, Government
offices, etc., that receive a large number of money orders, OR when the
amount payable to a single person exceeds Rupees 100.
o Payment Methods: Can be done by cheque, postal pay order, or book
adjustment.
o NOTE (Restriction): A payee cannot receive payment of money orders by
both cheque and postal pay order simultaneously.
7 | P age

• Sub-clause (4): Payment Limits for Village Postmen
o A money order exceeding Rupees 500 is normally not paid by a Village
Postman.
o For amounts over Rupees 500, an intimation is sent via the Village Postman,
and the actual payment is made at the post office window.
o NOTE (Exception): In certain specific cases, money orders up to Rupees
2000 are permitted to be paid by the Village Postman.
Clause 48. Duties of postmen and other delivery agents
• Strict Prohibitions on Delivery: Postmen and delivery agents are completely
forbidden to deliver any article if there is any sum of money due to the Post Office
(this includes postage, customs duty, or any other charge) without receiving
immediate payment of the full amount.
• Signature Requirement: They are forbidden to deliver any registered or insured
letter or parcel without first obtaining the required signature of the addressee or
their authorized agent on both the receipt and the acknowledgement.
• Route Restrictions: Delivery agents are strictly forbidden to deviate from their
prescribed beats (routes).
• No Return Visits for Payment: Because they cannot deviate from their beats, they
cannot be required or asked to call at an address again simply to receive payment
for sums due.
• Providing Change: Postmen and delivery agents are explicitly not bound to give
change to customers.
Clause 49. Delivery of articles at Post Office without a delivery agent
• Applicability: This applies specifically to small post offices located in rural areas
that do not have a dedicated postman or delivery agent attached to them.
• Unregistered Articles: The postmaster is responsible for making arrangements to
deliver unregistered articles on their own responsibility.
8 | P age

• Accountable Articles and Money Orders: For registered articles, insured articles,
and the payment of money orders, the postmaster will directly send for the
addressees and payees, requiring them to come to the post office to complete the
delivery or receive payment.
Clause 50. Refusal of articles
• The addressee is not obligated to pay the amount due to the Post Office if they
choose not to take delivery of the article.
• When delivery is declined, the Postman will write the word “Refused” directly across
the cover of the article.
Clause 51. Obligation to pay charges
• If a person decides to take delivery of an article that has a due sum, they are strictly
required to pay the marked amount.
• Any complaints regarding overcharges must be directed specifically to the
postmaster of the delivery office.
• To validly file an overcharge complaint, the article must be presented to the
postmaster completely unopened.
Clause 52. Remedy of post office for recovery of charges due
• If a person takes delivery of an article but subsequently refuses to pay the payable
postage, customs duty, or other sums:
o The due amount will be recovered from them in the exact same manner as a
fine imposed under the Post Office Act.
o The Post Office holds the additional power to withhold any further articles
addressed to that person until the outstanding charge is fully paid or
recovered.
• Exception: Articles on India Government Service addressed to that person cannot
be withheld.
9 | P age

Clause 53. Articles maliciously sent unpaid
• If an article is maliciously sent unpaid with the sole purpose of annoying the
addressee, the postage charge may be remitted (waived).
• Authority for Remission:
o Head of a Circle: Can remit the amount if satisfied of the malicious intent.
o Superintendents of Post Offices and First Class Postmasters: Can remit
the postage in such cases, provided the amount does not exceed 10 Rupees.
Clause 54. Correspondence for Defence Services Personnel
• Delivery Method: Articles addressed to officers and other ranks of Defence Services
units and formations are delivered to an orderly (or another fit person) deputed by
the Officer Commanding to receive them.
• Postage Due Articles: Any articles with postage due are not delivered and are
immediately returned to the senders as undeliverable.
• Special Arrangements: Postage due on Inland Letters Cards (“Forces Letter”) and
“Green Envelopes” is prepaid under special arrangements.
• No Recovery at Delivery: No money will be recovered at the time of delivery for
‘Forces Letters’ and ‘Green Envelopes’ that bear the date stamp of an Army Post
Office (subject to the conditions in Clause 62).
Clause 55. Post Box
Clause 56. Post Bag
Clause 57. Window Delivery
• Applicability: Available to any person residing within the ordinary beat of the
postmen.
• Exception: This facility is not available in areas where the post box system is in
force.
10 | P age

• Benefit: The addressee can collect all letters and other postal articles regularly at
the post office window during normal business hours instead of receiving them
through ordinary postman delivery.
• Cost: This service is provided entirely free of charge.
• Mandatory Conditions:
o The articles must be taken over loose.
o The addressee must submit a written application to the post office
specifically asking for their articles to be retained "till called for."
Clause 58. Delivery of articles to messengers sent from places not served daily by
postmen
• Sub-clause (1): Unregistered Articles and Postage
o Designed for persons living in places not served daily by postmen, who
regularly send their own messengers to the post office to collect
correspondence for themselves or their family members.
o Letters and other unregistered articles will be handed over to these
messengers.
o The messenger is required to pay any postage due on unpaid articles at the
time of collection.
o Advance Deposit Option: To avoid daily payments, the addressee can
deposit money in advance. The post office will maintain an account for this
and adjust the postage dues at regular intervals.
• Sub-clause (2): Accountable Articles
o Registered articles, insured articles, and money orders will be delivered or
paid to the messenger strictly subject to the conditions laid down in Clause
60.
o Value-payable (V.P.) articles will be delivered only in accordance with the
specific provisions of Clause 43.
11 | P age

• Sub-clause (3): The Locked Bag Facility
o Upon request, the Post Office will provide a bag fitted with a lock. The cost of
providing this bag is at the addressee’s expense.
o Items placed in the bag by the PO: All articles, cash receipts,
acknowledgements, notices, coupons, along with a memo detailing the
contents.
o Key Holders: One key is kept by the postmaster and the other key is kept by
the addressee.
o Posting Articles: The messenger can use the same locked bag to bring
articles from the addressee to the post office for posting.
o Strict Prohibition: Absolutely no cash for any purpose whatsoever may be
conveyed in the bag to the post office.
o Service Fee: While the bag itself is paid for by the addressee, there is no fee
charged by the post office for the use of this locked bag service.
Clause 59. Payment of money orders to messenger sent from places not served
daily by postmen
• Applicability: For persons residing in areas not served daily by postmen who send
their own messengers regularly to the post office.
• Written Authorization: The addressee can authorize the postmaster, strictly in
writing, to pay money orders directly to their designated messenger.
• Signature Acceptance: The postmaster will accept the signature of the specific
messenger named in the written authority on the money orders and hand over the
payment amount to them.
Clause 60. Delivery of registered articles, etc. to messengers or to care party
• Sub-clause (1): Special Authorization with Signature Power
o If the addressee provides a specific written authorization (using a prescribed
format), the postmaster will deliver registered and insured articles and pay
money orders to the authorized messenger.
12 | P age

o Exception: Value-payable (V.P.) articles will still only be delivered as
prescribed in Clause 43.
o Liability: Once the postmaster delivers the articles/money to the named
messenger and obtains their receipt, the Post Office is completely freed from
all responsibility regarding those items.
• Sub-clause (2): Delivery Without Signature Power
o If the messenger is not authorized to sign on the addressee's behalf, the post
office will first hand over the blank receipts, acknowledgements, notices, and
coupons to the messenger (under a separate receipt).
o The actual articles and money order amounts will only be handed over to the
messenger after they return with those documents duly signed by the
addressee.
• Sub-clause (3): Restricted Authority
o The written authority granted to the postmaster does not have to be
universal for all classes of articles.
o It can be restricted (for example, applying only to uninsured registered
articles).
o If restricted, any excluded items (like insured articles or money orders) will
only be delivered/paid upon the return of documents signed directly by the
addressee.
• Sub-clause (4)(i): Care Party Delivery
o Articles addressed to a person "care of" a general agent, shipping agent, or a
Scheduled Bank (or its branches) will be delivered to that care party.
o Exception: If the post office knows the article can be immediately delivered
to the addressee directly, it will bypass the care party.
13 | P age

• Sub-clause (4)(ii): Validity Period of Instructions
o Any instructions authorizing the post office to deliver articles or pay money
orders to someone other than the addressee are valid for a time limit of 3
years.
o These instructions will be treated as lapsed after 3 years unless they are
formally renewed within that timeframe.
Clause 61. Delivery of Registered Articles etc. and Payment of Money Orders
Addressed or Payable to Students of Educational Institutions
• Sub-clause (i): Registered Articles and Parcels
o Target Addressees: Students and inmates of educational institutions.
o Approval Authority: This special delivery arrangement requires the explicit
approval of the Head of the Circle.
o Authorized Receiver: Articles can be delivered to the head of the institution
or to a person duly authorized by the head.
o Mandatory Condition: The head of the institution must provide a general
undertaking.
o Terms of Undertaking: The head must take full responsibility for the safe
delivery of the items to the actual addressees and agree to reimburse the
Department for any loss it might become liable for in the event of a
complaint from the addressee.
• Sub-clause (ii): Insured Articles and Money Orders
o Target Addressees: Students of educational institutions.
o Approval Authority: This also requires the approval of the Head of the
Circle.
o Authorized Receiver/Payee: Insured articles and money orders can be
delivered/paid directly to the head of the educational institution.
14 | P age

o Mandatory Condition: The head of the institution must execute an
indemnity bond before these higher-value/accountable items can be
delivered or paid to them.
Clause 62. Accounts with planters, etc.
• Sub-clause (1): Advance Deposit for Unpaid Correspondence
o Eligible Groups: Planters and individuals living at a distance from the post
office, units of the Defence Services, permit holders of Business Reply Cards
and envelopes, and firms that regularly receive unpaid correspondence.
o Facility Provided: The post office can arrange delivery of unpaid articles
directly to their messengers, orderlies, or offices without demanding a daily
settlement of the postage due.
o Mandatory Condition: The addressee must deposit a sufficient sum of
money in advance to cover these postage charges.
o Account Management: The post office will maintain an account for each
addressee, adjust the balances at regular intervals, and issue a due notice
when the advance deposit is nearly expended.
• Sub-clause (2): Advance Deposit for Air Mail Redirection
o Facility Provided: Applies to addressees who wish to have their air mail
correspondence redirected by air.
o Mandatory Condition: A sufficient sum must be deposited in advance at the
post office to specifically cover the required air fees.
o Written Instructions: The addressee must provide explicit written
instructions regarding the nature of the articles they desire to be redirected
by air.
o Account Management: The post office will maintain an account for these
advance air fee deposits following the exact same regular adjustment and
notification procedure laid out in sub-clause (1).
15 | P age

Clause 63. Identification Cards
• Target Beneficiaries: Designed for tourists, traveling representatives of firms, and
other members of the public.
• Purpose: To assist individuals who experience difficulty establishing their identity
for postal transactions (such as receiving registered/insured articles or payment of
money orders) in post towns they pass through.
• Issuing Authority: The cards are obtainable at any Head Post Office.
• Eligibility Requirements: Applicants must be literate persons.
• Identity Verification: The applicant's identity must either be well established in the
locality where they reside, OR they must be vouched for by substantial permanent
residents who are known to the postmaster.
• NOTE (Sub-Office Applications): Applications for the issue of identification cards
can also be submitted at Sub-Offices.
• Sub-Office Procedure: The Sub-Postmaster is responsible for making the necessary
enquiries and will then forward the application to the Head Office for the actual
issuance of the cards.
16 | P age

PO Guide Part: 1
Clause 89. Articles addressed to deceased persons
• General Treatment: Ordinarily dealt with in the same manner as unclaimed
articles.
• Postmaster's Discretion: Postmasters can deliver these articles to any near
relative of the deceased who applies for or desires to receive them.
• Conditions for Discretionary Delivery: The Postmaster can only do this if
all the following conditions are met:
o The articles are uninsured.
o The articles do not appear to contain any valuable property.
o There is no doubt about the applicant's right (title) to receive them.
o There is no counter-claimant or likelihood of a dispute.
• Escalation: In all other cases (e.g., insured, valuable, or disputed items),
applications must be addressed to the Head of the Circle concerned.
• NOTE: Reference is also made to Clause 230 for further details.
1 | P age

Clause 90. Liability to detention of certain mails
• Reason for Detention: If the transmission or delivery of standard letters
would be delayed by simultaneously dispatching or delivering bulkier items.
• Items Liable for Detention: Book packets, pattern or sample packets, and
parcels.
• Strict Exception: Registered newspapers cannot be detained under this
rule.
• Detention at Office of Posting: The liable articles may be held back for a
period not exceeding one day.
• Detention at Office of Delivery: The liable articles (except parcels) may be
held over until the next delivery cycle.
2 | P age

Clause 91. Facilities provided by village postmen in rural areas
• Stamps and Stationery: Village postmen carry a small stock of frequently
utilized postage stamps and stationery to sell to the rural public.
• Free Postal Forms: They keep a stock of commonly required free forms,
such as acknowledgement forms.
• Money Order Forms: These can be obtained from the village postman upon
payment of 10 paise for each form.
• Booking Registered Articles: They are fully authorized to book registered
letters and postcards tendered for dispatch and will issue a receipt for them.
• Mail Collection: They are authorized to collect ordinary letters tendered to
them for dispatch by the public.
3 | P age`,
    source: "PO Guide Part I — Clauses 53, 63, 90, 91 and related sections",
    estimatedReadTime: "30 min",
  },
  {
    id: "sm-savings-schemes",
    topic: "Savings Schemes — Complete Notes",
    subject: "Financial Services",
    examCodes: ["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"],
    content: `MOST USEFUL MCQ ON POSTAL DEPARTMENT FOR LDCE LGO EXAM/INSPECTOR OF
POST/POSTMASTER GRADE-I
COMPILED BY:POSTALKATTA
JOIN OUR TELEGRAM CHANNEL FOR TO GATE MORE EXAM MATERIAL
INSTALL TELEGRAM APP>GO TO SEARCH>SEARCH KEYWORD>@POSTALKATTA
SAVINGS ACCOUNT
Salient Features :-
➢
The Post Office savings Bank General Rules ,1981 came into force on the 1 day of
st
April,1982.
➢
SB joint account can be opened by two or three adults
➢
Minimum age for opening of SB account by a minor himself in his name is 10 years.
➢
Earlier SB-3 form is used for opening of SB/RD/TD/MIS/SCSS accounts. Now all the post
offices are migrated to CBS platform and new form(AOF) is being used for this purpose.
➢
SB 26 receipt is used at branch post offices for opening of SB/RD/TD/SSA accounts.
➢
Joint account can be opened by two or three adults.
➢
For Joint A accounts, all the depositors should sign in the withdrawal form.
➢
For Joint B accounts, any one of the depositors can sign in the withdrawal form
➢
In case of trans fer of joint accounts, application for transfer is required to be signed by all
the depositors.
➢
Minimum amount to open non-ch eque SB account is Rs.50/- and for Cheque account is
Rs.500/- and Maximum : No limit
➢
Account can be opened by cash only
➢
Nominat ion facility is available at the time of opening of account and after opening of
account.
➢
Under POSB rules 1981,Nomina tion or cancellation or variation of a nomination shall be
registered at Head Post Office.
➢
Rate of interest of a SB account opened after 01.10.2018 is 4%
➢
Presentation of Pass Book is not necessary in case of SB cheque account.
➢
Withdrawal by cheque in savings accounts shall not be less than Rs.20/-

➢
Only one withdrawal is allowed in a day in a Branch Post Office
➢
Branch Postmaster ca n sanction SB withdrawal without prior sanction of AO up to the
amount of Rs.5000/-
➢
There is no fee for issue of fresh SB passbook in lieu of used one
➢
If the SB Passbook is lost, destroyed, stolen or spoil while in the custody of depositor,a
duplicate passbook may be issued on payment of Rs.10/-
➢
Head Postmaster is empowered to close an account without passbook
➢
KYC means Know Your Customer
➢
An adult can open any number of accounts , but not more than a single account in a Post
Office.
RECURRING DEPOSIT ACCOUNT
Salient Features:-
➢
PORD Rules ,1981 came into force on the 1 day of April 1982.
st
➢
RD joint account can be opened by two adults only
➢
Minimum amount for opening of RD account is Rs.10/- and with multiples of Rs.5/-
➢
Maximum amount : No limit
➢
An individual can open any number of RD accounts.
➢
W.e.f 01.10.2018,interest rate for RD account is 7.3%(quarterly comounded)
➢
On maturity Rs.10/- account fetches Rs.725.05/-
➢
Maturity P eriod of RD account is 5 Years and can be continued for another 5 years on year to
year basis.
➢
RD account can be prematurely closed after 3 years.
➢
RD withdrawal is allowed after one year by not exceeding 50% of deposits.
➢
RD default fee is Rs.1.00 for Rs.100/-.
➢
Rebate is paid for payment of 6 months in advance.
➢
The account will be treated as discontinued if there are more than four RD month defaults.
➢
RD account will be permanently discontinued for more than 6 defaults.
➢
If the date of maturity of RD account is holiday then the depo sitor can receive the
maturity amount due on the day before the date of maturity.
Example :-Date of maturity of a RD account is 03.01.2010.02.01.2010 and 03.01.2010 are
holidays.Then the amount due on maturity RD account will be paid to the customer on
01.01.2010.

TIME DEPOSIT
➢
POTD rules came into force,1981 came into force on 1 April 1982
st
➢
TD Acc ount can be opened by and individual and Joint account can be opened by two
adults
➢
Minimum deposit :Rs.100/- and in multiple thereof.
➢
No maximum limit
➢
Investment can be made for 1 yr,2 yrs,3 yrs and 5 years.
➢ W.e.f. 01.10.2018 ,interest rates are
for 1 year a/c ----6.9%
for 2 years a/c ---7.0%
for 3 years a/c ---7.2%
for 5 years a/c ---7.8%
➢
Any number of accounts can be opened in any postoffice
➢
Premature closure is allowed after 6 months.
➢
Account can be opened in the name of minor also.
➢
The investment under 5 year TD qualifies for benefit of Income Tax under Section 80C
MONTHLY INCOME SCHEME
Salient Features:-
➢
PostOffice MIS Rules 1987 came into force on 15 day of August 1987
th
➢
Current Rate of interest in PO MIS w.e.f 01.10.2018 is 7.7% per annum payable monthly.
➢
Maturity period is 5 years w.e.f 01.10.2018
➢
Minimum amount to open MIS account is Rs.1500/- and with multiples of Rs.1500/- there of.
➢
Maximum investment limit is Rs.4.5 lakhs in Single account and Rs.9 lakhs in joint
accounts.
➢
Any number of accounts can be op ened in any post office subject to maximum limit by
adding balance in all the accounts.
➢
Joint account can be opened by two or three adults.
➢
No Bonus is admissible on the deposits made on or after 01.12.2011
➢
Interest can be transferred from MIS to SB account.
➢
If the interest payable on every month in MIS is not claimed by the depositor,such interest
will not earn additional interest.

15 YEAR PUBLIC PROVIDENT FUND
Salient features :-
➢
Public Provident Fund Scheme,1968 came into force on 1 day of July 1968.
st
➢
Current rate of interest in PPF is 8.0% per annum from the date of deposit(Compounded
yearly)
➢
An individual can open account with Rs.100 /- but has to deposit minimum of Rs.500/- in a
financial year and maximum of Rs.1,50,000.
➢
Deposits can be made in lump-sum or in 12 installments.
➢
Maturity period is 15 year s but the same can be extended within one year of maturity for
further period of 5 years .
➢
Joint accounts cannot be opened.
➢
Premature closure is not allowed before 15 years.
➢
Deposits qualify for deduction from income under section 80C of IT
➢
Interest earned on PPF is completely tax free
➢
Loan facility is available from 3rd financial year.
➢
Withdraw al is allowed every year from 7
th
financial year from the year of opening
account.
➢
15 year PP F account standing at PostOffice can be transferred to SBI or its subsidiaries and
vice versa.
➢
PPF account can be opened in a Post Office which is doubled handed and above.
➢
Rate of interest on amount of loan t aken from PPF account that is not or is repaid only in
part within thirty six months is 6%
➢
Default fee for PPF account on non maintaining minimum balance is Rs.50/-
SENIOR CITIZENS SAVINGS SCHEME
Salient features:-
➢
Senior Citizens Savings Scheme Rules came into force on the 2 day of October,2004.
nd
➢
An individual of the age of 60 yeas or more may open the SCSS account.
➢
Rate of interest on SCSS accounts w.e.f 01.10.2018 is 8.7% per annum.
➢
There shall be only one deposit in SCSS account with multiples of Rs.1000/- and maximum
limit not exceeding Rs.15 lakhs.
➢
Maturity Period is 5 years.
➢
A depositor may operate more than on account in individual capacity or join tly with
spouse.No age criteria for joint holder(Spouse) in case of joint SCSS account.
➢
Account can be opened by c ash for amount below Rs.1,00,000 and by cheque for the
amount above Rs.1,00,000.

➢
Premature closure is allowed after one year on ded uction of an amount equal to 1.5% of
the deposit and after 2 years 1% of the deposit.
➢
After maturity, the account can be extended for furth er three years within one year of the
maturity by giving application in prescribed format.
➢
Account can be transferred from one PO to another.Fee for transfer of SCSS account is
----Rs.5.00 per lakh if the transfer is for the first time and the one lakh or above.
----Rs.10.00 per lakh if the transfer is for the second time.
➢
Fee for issue of d uplicate Passbook for first time is free and for second and subsequent
times is Rs.20.00
➢
Fee for cancellation of nomination in respect of SCSS accounts is Rs.1.00
➢
Retired Defence Personnels (excluding Civilian Defence Employees) can open SCSS accounts only
on attaining the age of 50 years.Earlier there was no age restriction for those
personnel.
SUKANYA SAMRIDDHI ACCOUNT
➢
Sukan ya Samriddhi accounts scheme was launched by Prime Minister on 22
nd
January
2015.
➢
A legal Guardian /Natural Guardian can open the account in the name of girl child.
➢
Account can be opened upto the age of 10 years from the date of birth of girl child.
➢
A guardian can open o nly one account in the name of girl child and maximum of two
different girl children.
➢
Minimum amount for opening of SSA is Rs.250/- and subs equent deposits in multiples of
Rs.100/- and maximum of Rs.1,50,000 in a financial year.
➢
Deposits can be ma de in lump sum and no limits on number of deposits either in a month or
in a financial year.
➢
Rate of interest w.e.f 01.10.2018 is 8.5% per annum.
➢
Partial withdrawal,maximum of 50% of the balance at the end of preceeding year is allowed in a
SSA for girl higher education and marriage after she attains 18 years of age.
➢
Account can be closed after completion of 21 years.
➢
Normal p remature closure will be allowed after completion of 18 years provided that girl is
married.
➢
There is no nomination facility in SSA account.
➢
Only One withdrawal is allowed in a financial year in SSA account.
➢
Five withdrawals are allowed in a SSA account in its entire period.
➢

5 Years National Savings Certificate(VIII Issue)
Salient Features:-
➢
NSC (VIII Issue) Rules 1989 came into force on 8 day of May,1989
th
➢
Rate of interest for N SC certificates w.e.f 01.10.2018 is 8.0% compounded six monthly but
payable at maturity.
➢
Minimum : Rs.100/-. No Maximum limit
➢
Denominations of NSC VIII Issue(5 Ye ars ) sold at Post Offices are Rs.100/- , Rs.500/-
Rs.1000/-,Rs.5000/- and Rs.10000/-.
➢
W.E.F 01.07.2016 ,there will be no denomination o f NSC .NSC VIII Issue can be issued for
minimum of Rs.100/- and in multiples of Rs.100/-.
➢
NRI’s are not eligible for purchase of NSC/KVP.
➢
NC-4(a) is issued to the investor when certificates are not issued immediately.
➢
Nomination facility is available.
➢
More than one nominee is not allowed in respect of denomination of Rs.100/-
➢
All saving certificates are printed at Government of India Security Press,Nasik
➢
Sale of pre-printed certi ficates is stopped w.e.f 01.7.2016 and certificates are to be issued in
the shape of Passbooks.
➢
NSC Certificates can be presented at any post office for encashment.
➢
Any number of certificates can be purchased by the investor.
KISAN VIKAS PATRAS
➢
KVP Rules 1988 came into force on the 1 day of April 1988
st
➢
KVP discontinued in Dec 2011 and re-launched on 18.11.2014
➢
Current I nterest rate is 7.7 %.Amount invested doubles in 112 months (9 years & 4
months)
➢
Minimum : Rs.1000/-. No Maximum limit
➢
Denominatio ns of KVP sold at Post Offices are Rs.1000/- ,Rs.5000/- , Rs.10000/-
,Rs.50,000/-.
➢
W.E.F 01.7.2016 ,there will be no denom ination of KVP.KVPs can be issued for minimum of
Rs.1000/- and in multiples of Rs.1000/-.
➢
NRI’s are not eligible for purchase of NSC/KVP.
➢
NC-4(a) is issued to the investor when certificates are not issued immediately.
➢
Nomination facility is available.
➢
All saving certificates are printed at Government of India Security Press,Nasik
➢
Sale of pre-printed certificates is stopped w.e.f 01.7.2016 and certificates are to be
issued in the shape of Passbooks.

➢
KVP Certificates can be presented at any post office for encashment.
➢
Any number of certificates can be purchased by the investor.
➢
Certificate can be encashed after 2&1/2 years from the date of issue.
➢
Eligible for people with age group between 18-70 years.
➢
Annual Premium –Rs.12 and the premium has to be paid till the age of 70 years.
➢
Insur ance coverage Period - One Year (o1st June to 31
st
May) and to be renewed every
year
➢
Insurance cover offered for Accidental death/disability/accidental injury
➢
Rs.2 Lakhs for accidental death and permanent disability.
➢
Rs.1 lakh for partial disability
➢
The insurance policy can be taken from any CBS Post Office , Public and Private Banks.
➢
Premium can be auto debited from SB account.
PRADHAN MANTRI JEEVANA JYOTHI BHIMA YOJANA (PMSBY)
➢
Eligible for people with age group between 18-50 years.
➢
Annual Premium –Rs.330 and the premium has to be paid till the age of 55 years.
➢
Insur ance coverage Period - One Year (o1st June to 31
st
May) and to be renewed every
year
➢
Insurance cover offered for death due to any reason (Natural/accidental)
➢
Rs.2 Lakhs for death due to any reason.
➢
The insurance policy can be taken from any CBS Post Office , Public and Private Banks.
➢
Premium can be auto debited from SB account.
Appropriation of Premium :-
PMSBY PMJJBY
1 Insurance Premium to LIC and other Rs.10 R.289
Insurance Company
2 Reimbursement of expenses to Rs.1 Rs.30
BC/Micro/Corporate/Agent
3 Reimbursement of Administrative Rs.1 Rs.11
expenses to participating bank
Total Rs.12 Rs.330
+

ATAL PENSION YOJANA
➢
It is focused on all citizens in unorganized sector.
➢
It is administered by Pe nsion Fund Regulatory and Development Authority (PFRDA)
through NPS structure.
➢
Monthly , Quarterly , Half-Yearly prescribed contributions under APY for different
minimum guaranteed Pension ranging from Rs.1000/- to Rs.5000/-.
➢
Applicable to all citizens of India aged between 18 to 40 years.
➢
Government of India also contributes 50% of the subscribers contribution or
Rs.1000/- per annum whichever is lower.
➢
Subscriber has to pay premium upto the age of 60 years.
➢
If the premium is not paid for 6 months , the account will be frozen.
➢
If the premium is not paid for 12 months , the account will be deactivated .
➢
If the premium is not paid for 24 months , the account will be closed
➢
Exit before 60 years is not permitted.But permitt ed only in exceptional cases i.e in the
event of death of beneficiary or terminal disease.
➢
On attaining the age of 60 years
• The exit from APY is permitted with 100% annuitization of pension wealth.
• In case of death of the subscriber due to any case , pension would be
available to spouse and on death of both of them , the pension corpus would
be returned to his nominee.
CORPUS AMOUNTS:-
For Rs.1000 pension amount - Rs.1.7 Lakhs
For Rs.2000 pension amount - Rs.3.4 Lakhs
For Rs.3000 pension amount - Rs.5.1 Lakhs
For Rs.4000 pension amount - Rs.6.8 Lakhs
For Rs.5000 pension amount - Rs.8.5 Lakhs
BRIEF GIST ON SAVINGS BANK AND SAVNGS CERTIFICATES
1. CBS means Core Banking Solution.
2. Vendor of CBS Finacle is Infosys.
3. In CBS , all departmental offices are called Service Outlets (SOL).
4. Pay-in-slip form - Form SB -103.It can be filled in either in English or in Hindi or in the
Regional Language at the option of depositor.
5. Application for withdrawal - Form SB-7
6. Application for closure form - SB-7A
7. Two uniform common CBS Passbooks - SB-5 and SB-5A
8. SB-5 will be used for SB/RD/MIS/SCSS/SSA and PPF schemes and SB-5A is used for NSC/KVP
and TD accounts.
9. The authorized stock of CBS Passbooks for each Sub Post Office will be fixed by
Divisional Head.

10. If the depositor fails to take the delivery of his CBS Passbook within 30 days from the date
of its receipt in the HO or SO , the SO will forward the CBS Passbook to the HO duly entered in the
list of documents with remarks ‘’Undelivered’’.
11. If the CBS passbook is not claimed within a period of three months from the date of its
original receipt at HO , it should be forwarded to SBCO for safe custody.
12. A receipt from SB-28 receipt book will be issued when ever the CBS passbook is made over
by depositor to a post office for any purpose.
13. Preliminary receipts SB-26 are printed in books of 50 receipts in triplicate for branch
offices and are machine numbered.It is issued when ever an account is opened at BO.
14. Index to Preliminary Receipts - MS-15
15. In case of illiterate depositors , left hand thumb impression (LTI) of female and right hand
thumb impression(RTI) of male depositors are required to be taken instead of signatures in
AOF(Accounting Opening Form).
16. Application for nomination - SB-55
17. In CBS environment , there are four modes of withdrawals
➢
Withdrawal through SB-7
➢
Withdrawal through POSB Cheque
➢
Withdrawal through ATM debit card
➢
Withdrawal through any electronic mode
18. Register of Higher Value Withdrawals at BOs - SB-45
19. Postmaster/APM/SPM will be responsible for tallying the account entered into SB cash
module /CSI &A module by Post office with amount shown in consolidation of each scheme.
20. Postmaster/APM/SPM will be held personally responsible for all transactions happened
in the Finacle office accounts in Post Office.
21. A discontinued RD account can be transferred from one post office to another even after
date of maturity.
22. Fee for duplicate passbook - Rs.10 in the shape of Postage Stamps.
The Postmaster may grant exemption from the payment of fee of rupee ten if the Passbook
has been spoiled or lost or destroyed under the circumstances beyond the control of depositors.
23. The 1 April will be observed as non –transaction day for calculation of interest.
st
24. If the interest bearing balance during a month is less than Rs.20 it will not be taken into
account for interest calculation.
25. If the total interest for the year in the account is less than one rupee , no interest is
allowed.
26. Limits for sanction of Claims
Sl.No Name of the Authority Limit in Rs.
1 Time Scale SPM 1000
2 SPM in LSG(Norm Based) 2000
3 SPM/DPM/PM in HSG (all non Gazetted) 5000
4 DPM/Sr.PM/Dy.Chief PM/SPOs(all Gazetted Grup B) 20,000
5 Chief Postmasters in HO/SSPOs(all Gazetted Group A) 50,000
6 Regional Director/Director in GPO(in Mumbai and 75,000

Kolkata)
7 CPMG/PMG(Hrs and Region) 1,00,000
27. NSC/KVP certificates can be purchased through Cash or cheque or Pay Order or DD or
Matured certificates /SB-7.
28. If an SSA account was opened on 13.05.2015 , the deposits can be accepted in that account
upto 12.05.2030 i.e 15 years from the date of opening.
Foreign post
➢
Foreign Post applies to the Postal Services which do not come within the definition of
‘Inland Post’.
There are two categories of post articles that are exchanged in foreign post
---Letter Post
---Parcel Post
The term APPU stand for Asia Pacific Postal Union.It was established in the year 1961
and India joined in APPU in the year 1963.The Headquarters of APPU is in Manila(Philippines).
U PU stand for Universal Postal Union .
➢
Letter Post in foreign post is also r eferred to as ‘Correspondence’ and applies to the
following classes of Postal Classes
---Letters,Postcards,Printed Papers including Books and Registered Newspapers,Small
packets and Literature for Blind.
➢
The maximum weight limit of an aerogramme is 3 grams
➢
The aerogramme when transmitted by surface for any reason,it is treated as Letter.
➢
Privately manufactured Foreign P ost Card to be sent from India is of dimensions Max:105 x
148 mm and Min :90 x 140 mm
➢
The maximum weight limit in case of foreign letter mail is 2 kgs.
➢
The foreign letter can be sent by Surface route,By Airmail,By Surface Air Lift
➢
All letter post items including items for Air transmission can be sent by Registered post
to Foreign Countries.
➢
Undelivered foreign mail will be returned b y surface and air,if the sender specifically
rquested and ready to bear the charges.
➢
The maximum weight limit of Registered Newspaper in case of foreign postal articles is 2
kgs.
➢
The maximum weight of foreign blind literature packets is 7 kgs.

➢
The registration charge for letter post items to foreign countries is Rs.50/-.
➢
The fee for recall of article of a foreign parcel mail article is Rs.30/-
➢
Envelopes with coloured bo rders,wholly transparent,having a transparent panel are
not accepted for insurance.
➢
Articles which are fully prepaid can be accepted for Insurance.
➢
The maximum limit of Insurance to foreign countries is Rs.10,000/-
➢
The maximum weight limit of the foreign Insured Letter is 2kgs
➢
The maximum weight lim it in case of Small Packet of foreign postal articles (except for
certain countries) is 1 kg
➢
All the small packets should always have Customs declaration irrespective of value.
➢
The Bulk bag for foreign countries should not be less than 5 kgs and not more than 35
kgs.
➢
The application for bulk bag facility to foreign co untries should be made to Head of the
Circle and its registration charges are Rs.200/-.
➢
There is no late fee for foreign registered article.
181.With Pakistan, exchange of parcel is regulated by means of special bilateral arrangement.
182.There is no separate class(1)in the foreign post and except for (2)………….. for which inland
rates apply,no registration fee as such is changed on foreign parcel which are treated like inland
registered parcels while transmission in India.Registration of Parcels to Nepal and Bhutan is (3)..
a) 1)Registered parcels 2)Nepal and Bhutan 3)Compulsory
b) 1)Compulsory 2)Nepal and Bhutan 3)Registered Parcels
c) 1)Nepal and Bhutan 2)Registered Parcels 30Compulsory
183.Ordinary foreign parcels should bear the words ‘’Registered’’ on them for countries like Nepal
and Bhutan
184.what is the disposal of foreign parcels in case of parcel treated as abandoned at office of delivery
at foreign country?
a)It will be sold by action b)It will be destroyed c)either of above
185.What are the mandatory forms to be filled by the sender of a foreign parcel at the time of booking
in India?
a)Customs Declaration
b)Declaration in PP form

c)Both a & b d)No forms are to be filled up
186.what are the offices authorized to deliver foreign parcels?
a)All delivery post offices b)Office of exchange c)Foreign post office
187.Maximum period of retention of foreign parcels are 7 Days
188.C.A.P indicates Containing Air Parcel
189.The mode of return of a parcel will depend upon the Instructions given by the sender on the parcel
and dispatch note .The parcel will be returned by air only if the sender has so requested which
amounts to guaranteeing the return charges and air surcharge. If no instructions have been given by
the sender the parcel will be returned only by Surface.
189.A foreign parcel should not contain document in the nature of personal correspondence.
However,in the case of parcels addressed to certain countries a single communication from the sender
to the addressee is permissible.
190.Director General can issue order of suspension of Money Order in respect of any particular
postoffice or group of post offices.
191.The airmail fee should be paid in the shape of postage stamps for transmission of a MO by air.
192.COD parcel in foreign category means Cash on delivery Parcel.
193.All foreign VP letter post items and VP and COD parcels should not contain
Tickets,Coupons,Certificates etc.,
194.Inward foreign VP article addressed to post restante can be retained for 7 days in the office of
delivery.
195.The sum of amounts due to be recovered from the addressee of the articles is remitted to sender by
means of Money Order
196.All Foreign Post Offices and Head Post Offices are authorized to issue receipts for Custom duty
paid if required by the addressee.
197.Two copies of custom declaration is to be filled in by the sender and give for booking of foreign
parcel in India.
198.Customs clearance fee will be charged at the time of delivery.
199.The principal postal Appraisers and Postal Appraisers are officers who deals with the complaints
about the assessment of duty in respect of foreign postal articles belong to Department of Customs.
200.The customs declaration is primarily excercised at the point of entry or exit from the
country.However where the control leads to detention of postal articles,its opening for
examination,the imposition of duty,or the production of documents by the sender or the
addressee,Foreign Post Office or Sub Foreign Post Office.
201.All articles subject to Customs treatment are given a new serial number at the Foreign Post Office
proceeded by a letter or letters of the alphabet which stand for the name of the Foreign Post Office.In
all the correspondence concerning such articles this serial number should be quoted in addition to the
Registration number(if any) assigned by the Office of origin.
202.If any foreign parcel is returned to sender for having contained prohibited articles ,the liability of
the sender is that the charges for conveyance resulting there from are recoverable from the
sender.
203.The time limit for enquiries and complaints in foreign post in respect of letter mail,parcel mail,VP
articles ,COD articles and Money Orders is One Year`,
    source: "SB, RD, TD, MIS, SCSS, NSC, KVP, PPF, SSA, Atal Pension Yojana — salient features and rules",
    estimatedReadTime: "40 min",
  },
  {
    id: "sm-pli-rpli",
    topic: "PLI & RPLI — Complete Policy Tables",
    subject: "Financial Services",
    examCodes: ["PA", "SA", "IP", "ASP"],
    content: `Whole Life Endowment Yugal Suraksha Children Policy 15 Yr AEA 20 Yr AEA
154. What is the grace period for payment of half-yearly premium?
a)45 days b)50 days c)60 days d)75days
155. What is the grace period for payment of Yearly premium?
a)45 days b)50 days c)60 days d)75days
156.PLI/RPLI Loan Interest should be paid Half-yearly only.
157.A holder of which policy may not apply for reduction of his monthly premium and sum assured without altering the class of the policy?
a )Endowment Assurance b)Anticipated Endowment Assurance c)Whole Life Assurance d)All the above
158.While taking insurance policy,one official has furnished inaccurate information what will be the consequencies?
a)He will get all the benefits of this policy.
b)He will get the matured amount with bonus
c)All the payments made by him will be forfeited and contact becomes voidable.
159.What is the minimum period for admitting death claim of suicide in respect of PLI and RPLI policies?
a) One year b)Two Years c)Three Years d)There is no such minimum period
160.What is the maximum limit of months for paying advance premium of PLI in cash at a time? a)6 months b)12 months c)36months d)NO
limit
161.Children policy can be surrendered after 60 months.
162.No loan is admissible on Children policies

Assurance Assurance
Special Assured amount The proponent Spouse need not be Two Children for Survival benefits will not be
Features with Bonus will will get the sum an each policy taken into consideration in the
be payable to assured with employee,Insurance holder. Age of event of unexpected death of
nominee after bonus on coverage is children should insurant and the full sum
death of the maturity.Nominee provided for both be 5 to 20 years. assured with accrued bonus is
insurant will get the spouses with only There is no payable to the nominee
benefits on one premium. medical
insurance before Term : examination.
maturity Min :5 Years
Max :20 years
Age Minimum 19 yrs Minimum 19 yrs Minimum 21 yrs Minimum 19 yrs Minimum 19 Minimum 19
Maximum 55 yrs Maximum 55 yrs Maximum 45 yrs Maximum 55 yrs Maximum 45 Maximum 40
Sum Assured Min :Rs.20,000 Min :Rs.20,000 Min :Rs.20,000 Min :Rs.20,000 Min :Rs.20,000 Min :Rs.20,000
Max : Rs.50 lakhs Max : Rs.50 lakhs Max : Rs.50 lakhs Max : Rs.3 lakhs Max : Rs.50 Max : Rs.50
or the sum lakhs lakhs
assured of the
main policy
holder which
ever is less
Loan Admissible After Admissible After Admissible After Not admissible Not admissible Not admissible
Completion of 4 Completion of 3 Completion of 3
years years years
Surrender Admissible After Admissible After Admissible After Not admissible Not admissible
Completion of 3 Completion of 4 Completion of 5
years years years
Survival 20% after 6 yrs 20% after 8 yrs
Benefits 20% after 9 yrs 20% after 12 yr
20% after 12yr 20% after 16yr
40%after 15 40%after 20
yrs with bonus yrs with bonus
POSTAL LIFE INSURANCE

General Instructions:
1.The PLI policy is not eligible for bonus if the policy is surrendered or applied for loan before completion of 5 years.
2.Interest for loan is 10% in Simple Interest.Interest should be paid half yearly.
3.Revival : Three times.Rate of interest for payment of arrears of premium is 12%.
4.Premium can be paid in any post Office in India without any transfer.
5.Rebate of 1% is given for every Rs.20,000 of Sum Assured.
6.Sum Assured is to be in multiples of Rs.10,000.
7.Maximum limit of insurance for physically handicapped in PLI is same as others asn he/she takes any one of the plan.Medical
examination is compulsory.
8.Children Policy :--(PLI and RPLI Policies)
---The main policy holder should not have attained the age of 45 years.
---No premium is required to be paid on the children policy on the death of main policy holder and full sum assured with the
accrued bonus shall be paid to the child after the completion of the term of the children policy.
---On the death of the child/children,full sum assured with the accrued bonus shall be payable to the main policy holder .
9.LOAN and SURRENDER VALUES (PLI and RPLI Policies)
Whole Life assurance EA and CWA
Exceeding 4 years and up to 7 60% of Surrender Value Exceeding 3 years and up to 5 60% of Surrender Value
years years
Exceeding 7 years and up to 12 80% of Surrender Value Exceeding 5 years and up to 10 80% of Surrender Value
years years
Exceeding 12 years 90% of Surrender Value Exceeding 10 years 90% of Surrender Value

RURAL POSTAL LIFE INSURANCE SCHEMES
Whole Life Endowment 10 Year RPLI Children Policy 15 Yr AEA 20 Yr AEA
Assurance Assurance
Special Assured amount The proponent Can be taken with Two Children for Survival benefits will not be
Features with Bonus will will get the sum standard age proof each policy taken into consideration in the
be payable to assured with holder. Age of event of unexpected death of
nominee after bonus on children should insurant and the full sum
death of the maturity.Nominee be 5 to 20 years. assured with accrued bonus is
insurant will get the There is no payable to the nominee
benefits on medical
insurance before examination.
maturity
Age Minimum 19 yrs Minimum 19 yrs Minimum 21 yrs Minimum 19 yrs Minimum 19 Minimum 19
Maximum 55 yrs Maximum 55 yrs Maximum 45 yrs Maximum 55 yrs Maximum 45 Maximum 40
Sum Assured Min :Rs.10,000 Min :Rs.10,000 Min :Rs.10,000 Min :Rs.10,000 Min :Rs.10,000 Min :Rs.10,000
Max : Rs.10 lakhs Max : Rs.10 lakhs Max : Rs.10 lakhs Max : Rs.1 lakh Max : Rs.10 Max : Rs.10
or the sum lakhs lakhs
assured of the
main policy
holder which
ever is less
Loan Admissible After Admissible After Admissible After Not admissible Not admissible Not admissible
Completion of 4 Completion of 3 Completion of 3
years years years
Surrender Admissible After Admissible After Not admissible Admissible After Not admissible Not admissible
Completion of 3 Completion of 4 Completion of 5
years years years
Survival 20% after 4yrs 20% after 6 yrs 20% after 8 yrs
Benefits 20% after 7 years 20% after 9 yrs 20% after 12 yr
60% after 10 years 20% after 12yr 20% after 16yr
with Bonus 40%after 15 40%after 20
yrs with bonus yrs with bonus

General Instructions:
1.The RPLI policy is not eligible for bonus if the policy is surrendered or applied for loan before completion of 5 years.
2.Interest for loan is 10% in Simple Interest.Interest should be paid half yearly.
3.Revival : Three times.Rate of interest for payment of arrears of premium is 12%.
4.Premium can be paid in any post Office in India without any transfer.
5.Rebate of 1% is given for every Rs.20,000 of Sum Assured.
6.Sum Assured is to be in multiples of Rs.5000.
7.Maximum limit of insurance for physically handicapped in PLI is same as others asn he/she takes any one of the plan.Medical
examination is compulsory.
8(a)Standard Age Proof :
---Educational Institutional Certificates
---Birth Certificates issued by Revenue authorities
---Baptism Certificate
---Service Register
---Pass Port
---Marriage certificate issued by Roman Catholic Church
(b) Maximum age limit is 55 years and Maximum Sum Assured is Rs.10,00,000
9.(a Non Standard Age Proof ;
---Driving License
---Ration Card
--Voter ID
---Horoscope
---Medical Certificate issued by doctors
(b)Maximum age limit is 45 years and maximum sum assured is Rs.1,00,000
10.Non medical policies : Maximum age limit is 35 Years and maximum sum assured is Rs.25,000.
11.Death Claims on non medical policies
a) Death occurred within one year -- 35% of SA plus bonus
b)Death occurred 1-2 years -- 60% of SA plus bonus
c)death Occurred 2-3 years -- 90% of SA plus bonus
d)Death Occurred after 3 years -- 1000`,
    source: "PLI/RPLI — WLA, EA, AEA, Children Policy, 10yr RPLI; age limits, SA limits, loan/surrender values, survival benefits",
    estimatedReadTime: "25 min",
  },
];

export const studyMaterialStats = {
  totalMaterials: studyMaterials.length,
  totalChars: studyMaterials.reduce((s, m) => s + m.content.length, 0),
  topics: [...new Set(studyMaterials.map((m) => m.topic))],
  subjects: [...new Set(studyMaterials.map((m) => m.subject))],
};
