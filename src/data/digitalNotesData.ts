/**
 * DAK OS — Digital Study Notes
 * Extracted from user-uploaded notes and official postal manuals
 * Organized by syllabus topic with chapter-wise content
 * 
 * Sources:
 * - Postal Manual Volume VI Part III (from user notes)
 * - Postal Manual Volume VII — Railway Mail Service (official manual, 3544 pages)
 * - PO Guide Part I (from user notes)
 * - Savings Schemes complete notes (from user notes)
 * - PLI & RPLI complete policy tables (from user notes)
 * - LDCE PASA 2026 notification (Annexures A-E)
 */

export interface DigitalNote {
  id: string;
  syllabusTopic: string;
  chapter: string;
  manual: string;
  examCodes: string[];
  content: string;
  keyPoints: string[];
  relatedRules: string[];
  estimatedReadTime: string;
  difficulty: "Basic" | "Intermediate" | "Advanced";
}

export const digitalNotes: DigitalNote[] = [
  {
    id: "dn-vol7-ch1",
    syllabusTopic: "Postal Manual Volume VII — Chapter 1: Miscellaneous Rules",
    chapter: "Chapter 1",
    manual: "Postal Manual Volume VII (RMS)",
    examCodes: ["PA", "SA", "IP", "ASP"],
    content: ` 
 
 
 
 
 
 
 
 
 
CONTENTS OF CHAPTER 1 
 
MISCELLANEOUS RULES 
 
 
RULE 
 
1. 
Departments of a set of a  Sorting Mail Office 
 
2. 
Posting of prepaid unregistered articles in trains and Mail 
Offices 
 
3. 
Mention of sections in official correspondence 
 
4. 
Interception or redirection of articles 
 
5. 
Information not to be made public 
 
6. 
Date on stamps and seals 
 
7. 
Interruptions to mail movement 
 
8. 
Extra reserved accommodation in trains 
 
9. 
Misconnection of Mail Buses, Trains and Air Services 
 
10. 
Circulars of Head of Circles 
 
11. 
Receipts to be taken in hand-to-hand exchange 
 
12. 
Knowledge of sorting list and “List of Indian Post 
Offices” 
 


13. 
Supply of sorting list to Sorting Assistants 
 
14. 
Metal Tokens 
 
15. 
Relaxation of work on Sundays and P.O holidays 
 
16. 
Memorandum of Distribution of Work 
 
17. 
Disposal of Records 
 
18. 
Postage stamps for sale 
 
19. 
Custody of Government money 
 
 
 
 
 
CHAPTER I 
 
Miscellaneous Rules 
 
1 
Departments of a set of a sorting mail office – (1) Each set of a 
Sorting Mail Office is divided, for the purpose of distribution of 
work and responsibility, into the following departments :-  
 
      Department 
Designation of official in charge 
     a)  Mail Department 
Head Sorting Assistant 
b) Sorting Department 
c) Registration Department 
d) Parcel Department   
Sorting Assistant 
Registration Sorting Assistant 
Parcel Sorting Assistant  
 
 
(2)   In sets where the number of Sorting Assistants employed is 
less than the number of departments, the work is distributed 
according to the establishment sanctioned, the duties 
appertaining to two or more departments being assigned to one 
Sorting Assistant.   
(3)   Where a separate parcel Sorting Assistant is not  employed, 
the duties of parcel department are assigned to the registration 
Sorting Assistant and in sets consisting of only two Sorting 
Assistants, the Head Sorting Assistant performs, in addition to 
his own work, all the duties of the sorting department and the 


Sorting Assistant, the duties of the registration and parcel 
departments.  
(4)    In sets in charge of a selection grade Head Sorting 
Assistant, the duties of the mail department connected with 
receipt and dispatch of mails and opening and closing of mail 
bags will be assigned to a senior Sorting Assistant or  Sorting 
Assistant who will be designated as mail Sorting Assistant.  
 
NOTE:  Sorting work is no longer performed in trains. 
 
2 
Posting of prepaid unregistered articles in trains and mail 
offices.  – (1)  The posting of unregistered articles (i.e. letters, 
postcards and packets) in train letter-boxes at any time during 
the day or night and in the letter boxes attached to RMS offices 
during the time prescribed for late fee collection in respect of 
each mail carrying train is subject to the prepayment of late fee 
prescribed in addition to the postage due.  
(2) 
Articles posted in the van or compartment letter-box will 
be dealt with immediately after leaving the station.  The 
stamps on them will be first obliterated.  All articles on 
which the prescribed late fee has been paid in addition to 
the postage, due will be forwarded by the nearest route to 
destination.  The ‘Detained Late Fee not paid’ stamp will 
be impressed on all articles, except postcards, on which a 
late fee has not been prepaid.  All such articles will then 
be made over loose by the sections to the first mail office 
or a Post Office which does the duties of a mail office for 
disposal, as if posted in that mail office or Post Office, 
and if there is no such office (after the posting of the 
article) either en route or at the end of the beat of the 
section, the article should be handed over to the next 
section, for being consigned to the first available mail 
office or post office for disposal as if posted in that office.  
(3) 
No article should be received by hand by RMS section.  
In cases in which the mail vans and compartments used 
by the Railway Mail Service are not provided with letter-
boxes and also in case of big letters and packets which 
cannot conveniently be posted in letter-boxes attached to 
the trains, this rule will be treated as in abeyance, and 
articles should be received by hand without scrutiny until 
after departure from the station, when the articles so 
received should be treated as under Paragraph (2) exactly 
as though posted in the van letter-box.   


(4) 
The regular mail vans of sections will have the following 
notice painted at the letter box :- 
 
“ Letters, Post Cards and Packets posted here must carry 
in addition to the ordinary postage, extra postage as per 
rates prescribed from time to time”. 
 
3. Mentions of sections in official correspondence – (1)  In order to 
avoid confusion, whenever a section is mentioned in official 
correspondence, the beat of the section must always be added, 
within brackets, after designation, thus :- 
 
TP  16              (Chennai – Vijayawada) 
 
          TP 16 OUT       (Chennai – Vijayawada) 
 
          TP  16 IN         (Vijayawada – Chennai) 
 
(2) In case where the beat of two or more sections is the same, 
the Railway designation of the train by which the section 
mentioned works should further be added when the section 
is referred to for the first time.  
 
NOTE: - (1)  This rule need not be observed in communications 
between officials of the same Division so far as the sections and 
mail offices of the Division are concerned.   
 
NOTE:  - (2)     Report against a section should contain, in 
addition to the designation, the number and date of the set 
concerned.  
 
4. Interception or redirection of articles.  – Except on the authority 
of the Director-General or the Head of the Circle, a mail office may 
not – 
 
(a) redirect any article ; or 
(b) intercept or deliver any article to the addressee.  
 
NOTE : - This rule will not apply to camp articles for high 
officers which are to be dealt with in accordance with the 
instruction given in Appendix.A. 
 


5. Information not to be made public.  -  No person not belonging 
to the Department may be permitted to examine any article passing 
through the post, even though the articles may have been posted by 
him nor any information respecting such an article be given to any 
one not belonging to the Department. Work papers may not be 
shown to any official unconnected with the Railway Mail Service.  
Officers of the Railway Mail Service render themselves liable to 
dismissal if they make public any information which they receive 
officially or in the discharge of their duties.  When information 
from Rail Mail Service records is asked for by any Government 
officer, the matter should be referred to the Circle for orders.  
6. Date on stamps and seals.  – The date shown by the date stamps 
and seals of a set of section or mail office should be that of the day 
on which the working hours of the set begin.  
7. Interruptions to mail movement – Interruptions of the mail 
service due to breaches on the Railway, floods, accidents or any 
other cause, should be reported by the Head Sorting Assistant of 
the set on duty to the Superintendent, the Inspector and the Record 
Office to which the set is attached.  If the detention to mails due to 
breaches or accidents is likely to exceed 6 hours, it should be 
reported at once by fax/telegraph to the Superintendent and the 
Record Office.  In cases of detentions of less than this period, a 
report by fax/telegraph should be sent only to the Record Office.  
8. Extra reserved accommodation in trains – (1) Wherever, from 
any cause, the regular accommodation provided in a train is 
inadequate for the carriage of all mails that have to be forwarded 
by it, the Mail Agent/Mail Guard in charge of a transit section may 
apply to the Railway authorities for such extra  accommodation as 
may be necessary for the exclusive use of the Post Offices.   
 
(2) At stations where a Record Officer or Mail Agent is available, 
the request for extra accommodation after satisfying himself that 
such accommodation is actually necessary, will be made by the 
Record Officer or the Mail Agent, as the case may be.  
 
(3)  When extra accommodation is required under this rule, a 
requisition in the prescribed form should be prepared in four parts 
by the Record Officer or Head Sorting Assistant; the first part of 
ball point/pencil copy should be handed to the Station Master of 
the station from which the extra accommodation is reserved, the 
second part should be delivered up at the station to which the extra 
accommodation is reserved, and one part of carbon copy should be 
sent to the Superintendent attached to the daily report and the 


remaining part should be retained by the Record Officer or mail 
Agent/Mail Guard for record.  In his daily report, the Record 
Officer or Mail Agent/Mail Guard must explain the circumstances 
under which the extra accommodation was required.  From the 
carbon copy of the requisitions and from the daily reports received 
by him, the Superintendent should , on the 10
th of each month, 
compile and submit to the Head of the Circle a return in the 
prescribed form showing particulars of the extra accommodation 
used on each Railway during the preceding month the number of 
bags conveyed in the extra accommodation in each case, and 
explaining the necessity for the extra accommodation.    
 
9 
Misconnection of mail buses, trains and air services.  – (1) 
The misconnection of mail-carrying buses, trains and air service 
at junction stations and at airports should invariably be reported 
to the Superintendent as early as possible by Record Offices 
established at those places, stations and airports in accordance 
with instructions embodied in the “ Telegraphic Message Code” 
or by fax.  The misconnection between air services should also 
invariably be reported by Record Officers to the Head of the 
Circle by first post.   
 
 
(2)The Mail offices, or Post Offices which open and dispose of 
misconnected mails should intimate the disposal of the mails 
immediately to the Record Offices of the sections or Mail Offices 
and to the Post Office by which such mails are due to be 
received.  Intimation of the disposal of such mails should also be 
sent to the Record Offices of the sections and Mail offices, and 
the Post Offices which closed the bags. 
 
10. Circulars of Heads of Circles : (1) Orders issued by Heads 
of Circles for the general information and guidance of RMS 
officials are published in their Monthly Circulars which bear 
headings and a consecutive annual series of numbers.  These 
circulars are issued and forwarded to all Supervising Officers and 
Record Officers and should be filed in Guard Books, care being 
taken to correct or cancel previous circulars, when necessary, on 
receipt of subsequent ones. 
              
(2). All circulars issued by Heads of Circles should be destroyed 
after three years, counted from the month of April following the 
close of the official year in which they were issued.  If it is found 
necessary to preserve or repeat the instructions contained in such 


circulars , Heads of Circles will either incorporate them in the 
circle orders or reproduce them in a new circular before the 
previous circular is due to be destroyed.   
 
11. Receipts to be taken in hand to hand exchanges.  – (1) In 
addition to the rules laid down elsewhere prescribing the transfer 
of bags or articles from one section or mail office to another or 
from one set to another, it is here laid down as a general rule, that 
whenever registered and parcel articles have to be transferred 
loose, the procedure described below should be followed: -  
 
When the number of registered or parcel mail articles to be 
made over is large, they should be enclosed in a registered or 
parcel bag, for which receipt should be taken in the registered or 
parcel abstract of the relieved set.  Where the number of such 
articles is small and the time at the disposal of the relieving set 
will admit of their being counted, they should be made over 
loose, but under receipt on the duplicate copy of the registered 
or parcel list.  
 
(2). In all such cases, the bag from one Set of Mail Office to 
another will be indicated in the accompanying mail list as ‘L’ 
bag, 
separate 
acquittance 
having 
been 
obtained 
for 
Registered/Parcel bags/articles.  The Due Mail List will in such 
cases show exchange of ‘L’ ‘R’ and ‘P’ bags instead of ‘D’ or 
‘S’ bag.  
 
12. Knowledge of Sorting List and “List of Indian Post Offices” 
– (1) It is essentially necessary that every Sorting Assistant 
should commit the sorting list for memory.  He should be able 
to readily repeat or write down from memory the particulars of 
the due mails received and delivered at each receipt and 
dispatch.  
 
(2) Every Sorting Assistant should be conversant with the List 
of Indian Post Offices which will be useful in sorting.  He 
must thoroughly know the names of all Head Post Offices 
in India and the names of Sub and Branch Offices under 
such Head Post Office groups to be prescribed by the 
Divisional Superintendent and be able to readily repeat or 
write down from memory the names of the Sub and Branch 
Offices in account with each such Head Office, and of the 
Branch Office in account with each such Sub-Office.  


(3) Every Sorting Assistant should be conversant with the PIN 
CODE of all Pin Sorting Districts in India and should be 
able to readily repeat or write down from memory the PIN 
CODE of Sorting Districts.  
(4) Additions and alterations are periodically made in the list of 
Indian Post Offices, and it is necessary, therefore, that 
Sorting Assistants should make themselves acquainted with 
all changes that affect them on receipt of new editions of 
the List, so as to keep their knowledge up to date.  
(5) No Sorting Assistant can be efficient unless he knows the 
sorting list by heart, and has an intimate acquaintance with 
the list of Indian Post Offices.  
(6) A sorting case, with cards on which the names of post 
towns are printed or written, is available at every Record 
Office for the purpose of enabling Sorting Assistants to 
practice sorting.  As the sorting case is similar in every 
respect to that used by a set while on duty, and is arranged 
in the same way, proficiency in sorting can be attained by 
any Sorting Assistant by such practice.  Sorting with these 
practice cards will be found, therefore, a useful and 
profitable occupation for Sorting Assistant while off duty.  
 
NOTE:  The Superintendent, Inspector or Record Officer 
may order a Sorting Assistant to attend the Record Office 
for practice sorting during his rest-time. 
 
13. Supply of sorting list to Sorting Assistants – (1) Every 
Sorting Assistant in RMS will be supplied with a copy of the 
sorting list of the Mail Office to which he is attached and 
will be required to grant a receipt for it in the following 
form:- 
 
                    “ Received from the Head/Sub Record Officer at---------------
--- 
                    under 
______________Division 
a 
sorting 
list 
of 
____________ 
                    RMS/Section 
corrected 
up 
to____________________________ 
 
                   Date_____________                         
Designation_____________ 
 


(2) 
It will be the duty and responsibility of each Sorting 
Assistant to keep his personal copy of the sorting list 
corrected up to date and the Record Officer will see 
that this important item of work is attended to during 
Record Office attendance.  
(3) 
The personal copies of the sorting lists will be 
accounted for in the same manner as metal tokens.  In 
case a Sorting Assistant surrenders the sorting list, the 
receipt will be returned to him.  It will be the duty of 
the Record Officer to see that sorting lists are returned 
by the officials when asked for and that if the sorting 
list is lost, a sum of Rupee one is recovered from the 
official as a nominal cost of the sorting list, before a 
new copy is supplied.  
 
14.Metal Tokens : (1)  A metal token of authorized 
type must be carried by all RMS officials, other than 
Supervising Officers, who travel on duty in a vehicle or 
compartment reserved for the Post Office, or who have 
to enter the platform for exchange of mails, in order to 
show their right to be present in the mail van or 
reserved compartment or on the platform.  As all 
Record Officers, Sorting Assistants, Mail Guards and 
Group D officials of the RMS may at any time be 
required to travel in the mail van or reserved 
compartment or to enter the platform for exchange of 
mails, they will each be supplied with a metal token, 
which must be shown, on demand to Railway Guards 
and ticket examiners. 
 
NOTE:  Metal tokens should also be supplied to those 
mailmen who travel in charge of mails in reserved 
compartments.  
(2) The tokens are the property of Government and are 
supplied from the stock depot to the Head Record 
Office.  The Head Record officer issues tokens to 
the officials attached to his office and supplies 
them to record and Sub Record Officers, for issue 
by them to the officials attached to their respective  
offices. They each hear the name of the Division 
and a serial number and are treated as part of the 
stock of Record offices.  Every official to whom a 


token is issued, is required to grant a receipt for it 
in the following form:-   
 
Received from the Head/Sub Record Officer at ----------
----------under---------------------Division, a metal token 
bearing NO.------------------------ 
                            Station------------------Signature of official-----------------
--- 
 
Date---------------------Designation--------------------------
--- 
The holder must always retain possession of his token 
and wear it when on duty, and he will be held 
personally responsible for its loss or misuse.  He is also 
required to produce it for identification before his 
monthly salary can be disbursed to him. 
 
NOTE:  If when called upon to produce the token, the 
holder does not do so, he renders himself liable to the 
same penalty as if he had lost it.   
 
(3) If the holder of a token goes on leave or is 
transferred to the control of another Record Office 
or Division, or quits the service, whether by 
dismissal, retirement etc. or ceases to belong to the 
class of officials to whom tokens are supplied, he 
should return the token to the Record Officer in 
exchange for the receipt granted for it.  It will be 
the duty of the Record Officer to see that token are 
duly returned by officials who proceed on leave or 
are transferred or quite the service.  In order that 
each token may, as far as possible, be retained in 
the possession of the original holder the same 
token should, if not impracticable, be always 
restored to the official who surrendered it when 
going on leave.  
 
 
If the holder of a token is replaced by a successor, 
who does not hold a token, the former’s token 
should be transferred to the latter who should be 
required to grant a receipt.  
      


(4) If the holder loses his metal token, he must  
immediately report the fact to the Record Officer 
who will issue a new token to him and submit a 
report to the Superintendent.  The holder will also 
have to make good the dues as prescribed by the 
Department.  The usual formalities should be 
followed before effective recovery of the amount.  
 
EXCEPTION :  Mail carriers attached to Post 
Offices are supplied with metal tokens of the 
authorized type when such officials travel on duty 
with mails in a vehicle or compartment reserved 
for the Post Office. The metal token should be of 
that Railway Mail Service Division which covers 
the post office concerned.  The Postmaster of the 
Post Office to which the mail carrier is attached 
will perform the functions of the local Record 
Officer, and the Superintendent of Post Offices 
will exercise the functions of the Superintendent, 
Railway Mail Service.  
 
15. 
Relaxation of work on Sundays and PO 
Holidays.  – (1) Record Offices may be 
entirely closed, provided that adequate 
arrangements are made for urgent work and 
that in the case of Record Offices, the 
attendance of Sorting Assistants under Rule 
26 can be duty arranged for either on the day 
preceding or on the day following a Post 
Office holiday.  
 
(2) In the Mail Offices – 
                                               
(a) Except the sale of postage stamps, postal 
stationery (and booking of registered 
articles during the period for each mail 
office on payment of usual late fee),  no 
business will be done with the public. 
(b) On Sundays and on Postal holidays, there 
will be no dispatches to the Post Offices.  
(c) Generally, attendance of the staff of mail 
offices on Post Office holidays should be 
reduced to the minimum compatible with 


the 
due 
discharge 
of 
the 
work, 
arrangements being made in large offices to 
relieve as many of the staff as possible 
entirely, in rotation, on such holidays or on 
the next day depending on the exigencies 
of work. 
                    
16   Memorandum of distribution of work. – (1)  The 
memorandum of distribution of work is issued by the 
Superintendent when more than one official work in an 
office or a section.  It specifies the duties to be performed by 
each official, the attendance hours of sets, and in the case of 
a section which work by a train starting from the Station, 
also the hour at which the set should be present at the station.  
.   
(2) 
In the case of Record Office, the memorandum should 
specify the hours during which the record officer must 
be present in the office, the work he is to do in the 
office, the trains he is required to attend and the work 
to be done by him on the platform  The Record Officer 
will initially prepare the memorandum of distribution 
of work, and forward it to the Superintendent.  
(3) 
In the case of a sorting mail office, the memorandum 
should show in detail for each sorting Assistant the 
bags the contents of which should be examined and 
packed by him, the examination of more important 
bags being assigned to the Senior Sorting Assistants of 
the set including the Head Sorting Assistant  The work 
to be done by a set at the Record Office on attendance 
day, should be apportioned among the Sorting 
Assistants/Mail 
Guards 
and 
detailed 
in 
the 
memorandum.  The Inspector will initially prepare the 
memorandum of distribution of work of the mail office 
or section and forward it to the Superintendent.  
(4) 
In the case  of a section, the memorandum will show 
proper arrangements of bags in the van.  The 
arrangements should be such as to secure an even 
distribution of the bulk of weight over the surface of 
the van, in order that the strain may not rest on any 
particular portion or portions of the vehicle. The 
particulars of cage TBs prescribed should also be 
specified.  


(5) 
Copies of memorandum will be furnished by the 
Superintendent to the Record Office, Mail Office or 
Section, and Inspector concerned. 
 
NOTE:  The Superintendent may, if he considers it 
necessary, issue a memorandum of duties to be performed by 
the official in single handed offices and sections.  
 
17 Disposal Records – (1) The following records should 
be torn and sold as waste paper on the expiration of the 
period of preservation noted against each. 
 
              Class of Record 
                        (I) 
Period of Preservation 
           (2) 
i)   Correspondence relating to  
robberies, thefts, etc. (Inland Post) 
One year after the cases are closed 
ii)     Invoices of articles received 
from the Stock Depot 
Three years 
iii)   Carbon copies, invoices of 
articles returned to the Stock Depot 
 Three years 
iv)     Order Book of a mail office 
and a section 
 Three years. 
v)   Correspondence relating to 
personal 
files 
(appointments, 
nominations, 
leave, 
pensions, 
punishments).  
Three years after the month in 
which the official concerned ceased 
to belong to the Department.  In 
cases where the Department is 
likely to be involved in some loss, 
they should be preserved till the 
monetary responsibility is fixed.  
vi)       Work papers of RMS offices 
and sections 
Eighteen months 
vii)     Correspondence relating to 
the disposal of registered articles 
(both letters and parcels) 
Eighteen months  
viii)    Other records of a record or 
sub record office with the exception 
of those mentioned in the following 
paragraph, and account records 
detailed in the Posts and Telegraphs 
Financial Hand Book, Vol I.  
Eighteen months 
ix)       Arrangement Register, 
Attendance Register and Daily 
Eighteen months (In cases where 
the Department is likely to be 


Report 
involved in some loss, they should 
be preserved till the monetary 
responsibility is fixed.  
   
 
(2) The following records may not be destroyed without the 
special permission of the Head of the Circle – 
 
Order book of a Record Office. 
Nominal roll of token-holders. 
Work papers, correspondence, or documents regarding 
which enquiry is in progress, or these connected with 
cases which have not been fully decided or closed.  
(3) When the records mentioned above are to be destroyed, 
the destruction should be effected in the Record 
Officer’s presence by tearing them into pieces in such a 
manner that they cannot be used again.  They should 
then be sold as waste paper.  
 
NOTE: 1 – Gradation lists should be destroyed three years 
after new ones have been issued and registers of sanctioned 
establishment should be destroyed at the end of the year after 
new ones have been supplied or prepared.  
 
NOTE 2  -    Director General’s circulars and General Orders 
and Postmaster General’s circular should be destroyed after 
the lapse of three years counted from the month of April 
following the close of the official year in which they were 
issued.  
 
NOTE 3 -       In addition, to the correspondence referred to 
in Paragraph (1), the Head of the Circle may order the 
preservation of any other classes of correspondence for a 
period longer than that prescribed above.  
 
 
18 Postage stamps and stationery for sale – (1)  Every mail 
office is provided with a stock of postage stamps and 
stationery(including embossed envelopes, inland letter 
cards and postcards) for sale to the public; and the Head 
Sorting Assistant or, in the case of a transit Mail Office, 
the Mail Agent or Mail Guard is responsible that a 
sufficient stock of postage stamps of all kinds in 


demand is maintained in the office.  Any stamps or 
embossed article ordinarily in demand must be 
obtained, at once, if asked for by any one, out of the 
money realized from the sale of stamps advanced by the 
Post Office.   
 
(2) The amount to be held in postage stamps/stationery 
(including embossed envelopes, inland letters and 
postcards) by each mail office is fixed by the 
superintendent, and stamps to that amount will, in the 
first instance, be supplied to the Record Office, on 
application, by the nearest Head Post Office.  When the 
first supply of stamps is received from the Head Office, 
the Record Officer should grant a receipt for the value 
of the stamps; this receipt should be forwarded to the 
Superintendent, 
RMS 
for 
counter-signature 
and 
transmission thereafter to the Head Post Office.  The 
Record Officer should distribute the postage stamps to 
the various sets of the mail offices according to the 
orders of the Superintendent, RMS and obtain receipts 
therefore which should be kept on record.  When further 
supplies of stamps are required, they may be obtained 
by the Head Sorting Assistant by purchase from any 
Post Office.  When case is sent for purchase of stamps, 
the Head Sorting  Assistant must see that the money is 
entrusted to some trustworthy official who has furnished 
security; the official entrusted with the cash should give 
a receipt, which should be destroyed in his presence by 
the Head Sorting Assistant or the Mail Agent when he 
returns with the stamps. 
 
(4) Postage stamps are to be kept in the office safe; but in 
order to save them from damage, they should first be 
put in the stamps case supplied to every mail office and 
the case should be kept inside the safe.  The case 
consists of two boxes – one fitting into the other – each 
provided with (a) compartments for the several kinds of 
embossed envelopes and postcards, and (b) a book with 
indexed pages for the different denomination of postage 
stamps.  The inner box, marked “ Daily Stock” , is 
intended for the stamps, etc. required for a day’s or half-
a-day’s sales, and the outer box marked “Reserve 
Stock”, for the remainder of the supply held by the 
`,
    keyPoints: [
      "Each Sorting Mail Office set has 4 departments: Mail, Sorting, Registration, Parcel",
      "Head Sorting Assistant is in charge of the Mail Department",
      "Sorting work is no longer performed in trains",
      "Articles posted in van letter boxes need late fee + postage",
      "No article should be received by hand by RMS section",
      "Sections must be mentioned with beat in official correspondence (e.g., TP 16 Chennai-Vijayawada)",
      "Redirection/interception of articles requires DG or Head of Circle authority",
      "Information about postal articles must NOT be made public — penalty: dismissal",
      "Date on stamps = day when working hours of the set begin",
      "Interruptions > 6 hours must be reported by fax/telegraph immediately",
      "Every Sorting Assistant must memorize the sorting list and List of Indian Post Offices",
      "Sorting Assistants must know PIN CODE of all Pin Sorting Districts",
    ],
    relatedRules: ["Rule 1-19 of PM Vol VII"],
    estimatedReadTime: "20 min",
    difficulty: "Intermediate",
  },
  {
    id: "dn-vol7-ch2",
    syllabusTopic: "Postal Manual Volume VII — Chapter 2: Transit Sections and Mail Offices",
    chapter: "Chapter 2",
    manual: "Postal Manual Volume VII (RMS)",
    examCodes: ["PA", "SA", "IP", "ASP"],
    content: ` 
CHAPTER 2 
GENERAL RULES FOR TRANSIT SECTION AND MAIL 
OFFICES 
 
NB  :  The rules in this chapter, except where they are obviously 
inapplicable, or where there is something repugnant in the subject or 
context, apply alike to transit sections and mail offices (sorting and 
transit): and wherever the Head Sorting Assistant is mentioned, the 
official in charge of a set is meant, whether a Head Sorting Assistant, 
Mail Agent or Mail Guard.  
 
The duties connected with receipt and dispatch of mails and closing of 
transit bags will be performed by the Mail Sorting Assistant in the case of 
sets in charge of a selection grade Head Sorting Assistant.  
 
20.Stamps and seals – (1) Every set is supplied with the following stamp 
and seals : 
 
a) a date stamp 
b) a name stamp 
c) a date-seal 
d) ‘Detained Late Fee Not Paid’stamp 
 
(2) Each set of a Sorting Mail Office is further supplied with an 
insurance seal, enclosed in a box provided with a lock and key.  
The insurance seal must always remain in the possession of the 
Head Sorting Assistant who will be held responsible for its safe 
custody. 
(3) With each date-stamp and seal is supplied a type-box, on the lid of 
which is painted the designation of the section or office and the 
number of the set to which the box belongs.  Type-boxes, 
containing the type not in use and the name stamps are kept in the 
Record office (except those offices/sections the staff of which are 
exempt from RO attendance.) 
 
NOTE:  In addition, special date seals are supplied to the registration and 
parcel departments, when there are separate registration and Parcel 
Sorting Assistants, and to the mail departments of a Sorting Mail Office 
where the duties connected with the exchange of mails are performed by 
an official other than the Head Sorting Assistant.  Also ‘Detained Late 
Fee Note Paid’ stamp is supplied to mail offices/sections which deal with 
letter box clearance.  


 
21 Books – (1) The following books are supplied to each set : 
 
(a) Sorting list (to be supplied to Sorting Mail Offices) 
(b) Guidance book (not supplied to transit mail offices/sections) 
(c) Book of service message form (see note 2 below) 
(d) Order Book – (But see Note 2 to Rule 157, Postal Manual, Volumes 
–V and VII ); 
(e) A copy of the Telegraphic Message Code’ 
(f) Post Office Guide Volumes –I and II (not supplied to Sections); 
(g) Post Office Guide Volume –III (list of Post Offices) 
(h) Classified List of Post Offices and RMS offices and sections; 
(i) Due Mail List (contains the sorting list also): 
(j) Pin Code Directory (not supplied to Transit mail offices/sections); 
(k) MMS schedules/Air schedules (not to be supplied to transit sections). 
 
(2) Each Order Book has 200, and each Guidance Book 100 serially 
numbered pages.  The willful removal of a page will be regarded as 
a serious offence and render the offender liable to dismissal.  
 
NOTE: 1- In addition, volumes –II, III, IV, V and VII of the Postal 
Manuals, Book of Standard Printed forms, compilation of Fundamental 
and Supplementary Rules, and General Provident Fund Rules are 
supplied to Record Offices and Sub Record Offices and may be referred 
to by the Sorting Assistant of mail offices and Sections (if any) attached 
to them.  Branch Office Rules and financial Handbook, Volumes –I and II 
are supplied to the Head Record Offices. 
 
NOTE 2 -  In a Mail Office, or in a Sub Record Office, one book of 
service messages will ordinarily be used, the messages being sent as 
‘from state’ mails or ‘from SRO’, as the case may be. 
 
22. Portfolio and its contents – (1) Each set of a section is supplied with 
a portfolio, provided with a lock and key, and bearing the designation of 
the section and the number of the set to which it belongs painted on it.    
 
(2) In the portfolio should be carried: 
 
    Acme covers                                            Wax heater; 
    Bundles of work papers;                          Due Mail Lists; 
    Stamps & seals ;                                       Memo of distribution of work 
    Writing materials;                                     Error book; 
    Box of ‘safety’ matches                           Carbolic Soap Cake/Cakes; 


    First Aid Box;                                           Order Book;   
    Duster;                                                       Book of service message 
forms; 
   Ink pad with tin case                                 Telegraph Message Code; 
   Parrot-billed scissors;                                Type tweezer; 
   Pen knife                                                    Brass files for papers; 
   Poker                                                          Rubber stamping pad; 
 
  Type Boxes  } Carried only by those sections exempt from RO 
Attendance 
  Type Stamps} 
  
    
(3) The portfolio will always remain the personal custody of the Head 
sorting Assistant/Mail Guard who will be responsible for its 
safety, and to enable him to do so, the means for locking up or 
securing portfolio will be provided both at headquarters and 
outstation. 
(4) In a sealed bag should be carried : 
 
            Sweeping brush ;                Labels for bags; 
            Late fee notice board;         Just twine; 
            Ball twine;                          The seal holders and wooden blocks 
            Sealing wax;                         
            Stamp brush;                       Covers, etc.  
 
(5) Both at Headquarters and outstations, the portfolio, the sack bag 
containing empty bags (for the use of the section with mails or 
those to be returned to Record Office) and the sealed bag referred 
to in Para. (4) above should be dispatched to and received from 
the mail, record or Post Offices by the set of the section concerned 
with a remark on the mail list.  These entries should not, however, 
be included in the total struck at the foot of the mail list. 
 
23 Stationery :-  (1)  The stationery rate list issued by the Superintendent 
shows the quantity or number of the articles of stationery to be supplied 
to each set of every section and mail office in the Division.     
 
(2) 
The Head sorting Assistant of a mail office, should at the 
commencement of each day’s work, give out a stock 
sufficient only for the day’s requirements, and the remainder 
of the articles should be kept under lock and key.  
(3) 
The Head sorting Assistant of each set of the various sections 
attached to a Record Office will be supplied by the Record 


Officer, on the Ist of every month, with a month’s supply of 
stationery, for which he will give a receipt in the stationery 
register.  He should keep this stock in a spare bag which, after 
he has given out the articles required for the set for one trip, 
should be closed and sealed with the date seal of the set and 
deposited for custody, under lock and key, by the Record 
Officers in the box provided for it at the Record Office.  At 
the end of the month, the unconsumed articles (if any) should 
be detailed and deposited. 
 
24 Hand-bags – A hand bag is supplied to each Sorting 
Assistant, each Mail Guard and each Van Attendant of a 
section in which to keep his personal luggage.  This hand 
bag and roll of bedding not exceeding 1 meter by 1.2 meter 
in girth are the only articles of a personal property that they 
may be taken into the mail van. Any Inspecting Officer has 
authority to require a Sorting Assistant, Mail Guard or Van 
Attendant to open his hand bag or bedding to see whether it 
contains any article which is not supposed to be with the 
official. 
 
25 Relations of staff with Record Officer – (1) Staff attached 
to a particular Record Office are directly subordinate to the 
Record Officer, and must unhesitatingly carry out the 
latter’s orders in all official matters.  
 
(2) 
The Head Sorting Assistant will ordinarily receive through 
the Record Officer all instructions affecting changes in the 
sorting list or in departmental procedure, as well as 
instructions issued by the Superintendent on other matters.  
(3) 
It is the duty of the Head Sorting Assistant to personally 
receive from the Record Officer the work papers of the set, 
whenever prescribed and this duty must on no account be 
delegated to any other Sorting Assistant.  
 
Note:  the Head of Mail Office, if in some cases is also be sub 
record officer, the instructions alluded to in Paragraph (2) will be 
received by him direct from the Superintendent. 
 
26. Attendance at Record office – (1) All officials must, unless 
exempted from Record Office attendance, attend punctually at the 
record or sub record office to which they are attached during 
attendance hours, and sign the attendance book.  Any such official 


failing to attend will be treated as absent without leave, unless he 
produces a medical certificate or obtains leave due before hand.  If 
any official applies for and is granted casual leave for the day, he 
is required to attend at the record or sub record  office, casual leave 
for only half a day may be debited to his casual leave account.  In 
case, however, leave other than casual leave is granted, one day’s 
leave will be debited.  
 
(2) 
Sorting Assistants/Mail Guards should bring with them 
their metal tokens and rough notebooks.  The Mail 
Agent/Mail Guard of a set of a Section should also see 
that the portfolio of the Set has been brought to the 
Record Office.  None of the sorting Assistant /Mail 
Guards should leave the Record Office until they have 
replied to any correspondence requiring disposal, and 
Head Sorting Assistants completed the performance of the 
duties described in the following rules in connection both 
with their previous and their next working hours, or trips, 
as the case may be.  
 
NOTE:  1  - The Head of Circle may relax the provision of this 
Rule for the Sorting Assistant working in any section under 
special circumstances.  As a general rule, the staff of mail 
offices are exempted from Record Office attendance.  
 
NOTE : 2 -The general duties prescribed in the rule for 
performance by the Sorting Assistants during their attendance 
hours at the Record Office should, in the case of Sorting 
Assistants exempted from Record Office attendance, be 
performed during working hours of the set.  
 
27. checking and submission of work papers – (1) The Head 
Sorting Assistant should, with the assistance of the other 
Sorting Assistants check the work papers of the set in detail 
comparing receipt lists with dispatch lists and corresponding 
entries in the registered/PL/Mail/ MO abstract and writ up from 
his own and other Sorting Assistant’s rough notebooks the daily 
report and extract reports relating to the trips.  This duty should 
be performed before the work papers are sent enclosed in a bag 
with entry in the mail list to the Record Office.  
 
(2) Each Sorting Assistant should have the work papers, for 
which he is responsible or which relate to him, examined in his 


presence by the Record Officer, and should assist the latter in 
the work of examination.  
     
NOTE: The checking of the work papers and the preparation of 
the daily report and extract reports may be performed by the 
Head Sorting Assistant either during rest time before attending 
the Record Office or at the Record Office.  
 
(3)   The Head Sorting Assistant/Mail Guard of set of a section 
or a Mail Office, which is exempted from Record Office 
attendance, should send the work papers of the set to the Record 
Office in a closed bag, duty invoiced in the mail list.  
 
NOTE: The checking of work papers and preparation of daily 
report and extract reports should be performed by the Head 
sorting Assistant/other Sorting Assistants at the end of duty 
hours, and before enclosing them in the bag of work papers for 
dispatch to Record Office.  
 
28. Preparation of daily report (M.S.83). – (1) The Head 
Sorting Assistant is required to submit to the Superintendent (or 
the Superintendent (Sorting) as the case may be)through the 
Record Officer, a daily report in which the irregularities 
observed by him, or reported to him by the other Sorting 
Assistants of the set must be brought to notice.  The daily report 
should be written by the Head Sorting Assistant from the rough 
notebooks of the set.  A list of the important irregularities etc. is 
given in the next rule.  In making each entry, the Head Sorting 
Assistant should write, in the appropriate column, first the name 
of the office/section of the official at fault or otherwise 
concerned, and following this a brief statement of the 
occurrence, worded as concisely as possible, but furnishing all 
necessary particulars. In every case in which a telegraph/fax is 
dispatched by the set, the message should be copied into the 
daily report where the time of dispatch, class and name of the 
station from which it was sent, should also be mentioned.   
These particulars   should be taken from the copy of the 
message left in the book of service messages.  Telegrams/faxes 
received by the set should be attached in original to the daily 
report, the action (if any) taken on them being stated in the 
report.  If the Head Sorting Assistant is empowered to apply for 
extra train accommodation, he should forward with his daily 


report a carbon copy of the requisition made by him for such 
accommodation.  
 
 
 
(2)The entries in the daily report should be numbered in one 
consecutive series for each report, and each entry neatly copied 
in a form of extract report, which should bear the same number 
as the entry to which it relates.  
 
(3)In Mail Offices where LSG Supervisors have been 
sanctioned in addition to LSG/HSG Head Sorting Assistants, 
each LSG Supervisor will submit a daily note in a prescribed 
form to the Head Sorting Assistant who will forward it to the 
Divisional Office through the Record Officer along with hid 
daily report. On receipt of these daily notes in the Divisional 
Office, they will be carefully scrutinized and after taken 
necessary action filed along with the daily report of the Head 
Sorting Assistant.  
 
(4) Supervisor, Speed Post Centre will also use the same format 
MS (83) for submitting his daily report to the Manager, Speed 
Post. 
 
29. Important irregularities, etc., to be noted in the rough 
notebook and mentioned in daily report – (1)  The following 
are the more important irregularities and occurrences which 
must be mentioned in the daily report :  
 
a) all irregularities reported by telegraph/fax. 
b) absence of carrier appointed to receive or 
deliver mails, the mails detained in consequence 
being mentioned. 
c) receipt or dispatch of special bags; 
d) non receipt of a due mail bag or bags (vide 
exception below Item (a) of Rule 144, Postal 
Manual, Volume V ) 
e) opening of a bag not intended for the section or 
office by mistake, or owing to its being 
mislabeled or damaged, or having a suspicious 
appearance.  
f) rceipt of a bag in damaged condition, or 
insecurely fastened, or with the fastening or seal 
defective, or showing signs of tampering;  


g) loss, over carriage, mis-sending or mis-delivery 
of a bag, registered, bundle, press packet, 
registered article, or parcel mail article; 
h) misconnection of trains or mail buses or air 
service serving Head Post Office, selection 
grade or Class I Sub Post Office, the mails 
delayed or not received in consequence being 
mentioned;  
i) receipt or dispatch of a due bag not of the 
prescribed description;  
j) insubordination or neglect of rules on the part of 
staff;  
 k) occasions on which duties other than those laid 
down in the memorandum of distribution of work 
are assigned to the sorting Assistant;    
l)  illness of an official while on duty necessitating 
his leaving off work or quitting the van, or failure 
of an official to proceed on duty; 
m) misuse of bags; 
n) disposal of damaged articles or of an article 
containing anything injurious or offensive; 
o) receipt of (i) an unregistered article containing 
anything rendering registration compulsory or (ii) 
parcel mail article in damaged condition, or 
showing signs of tampering, or among articles of 
the letter mail posted in a letter box or received in 
sorting; 
 p) receipt of parcel mail article without a No. 
slip,or not bearing the impression of the date stamp 
of the office of posting; 
q) non preparation of a station or registered bundle 
by a Post Office, Mail Office, or section or of an 
insured bundle by a Post Office, when the number 
of article for a Post Office exceeds the prescribed 
minimum; 
r) all irregularities in respect of registered articles, 
insured parcels or insured bags; 
s) late receipt or dispatch of mail from or to the 
local Post Office, the cause being stated (applies 
only to mail offices); 
t) insufficient light in the van, the cause being 
stated (applies only to sections).  


u) non supply of a mail van, or its removal during a 
trip by the Railway authorities or an accident 
occurring to the train and resulting in the detention 
of the mails, particulars of the mails delayed being 
given (applies only to sections) and 
  
(2)In every case where bag or article is received 
with signs of damage or where any bag, article, or 
due document is missing the Head Sorting 
Assistant should be guided generally by the 
instructions 
contained 
in 
Chapter 
3 
on 
investigations in the Postal Manual, Volume v and 
he should, where prescribed, attach the seal, twine, 
bag or list (as the case may be) to his daily report. 
 
30. Delivery of empty bags to Record Office – 
The empty bags remaining  over from the previous 
trips or spells of duty are required to be sent to 
UBO/DBO concerned.  
 
31. Preparation of work papers – (1) The work 
papers for the next rip or working hours of the set 
will be supplied by the Record Officer to the Mail 
Agent or Head Mail guard / Mail Guard who 
should make the prescribed entries in them with the 
assistance of any other Sorting Assistant of the set, 
as the case may be.  A list of the work papers to be 
used by a set during a trip, is given in appendix-C 
of this volume.  
 
(2) When the work papers have been filled up and 
stamped in accordance with the instructions given 
in the list they should be submitted to the Record 
Officer, who will stamp the daily report of the set.  
 
32. Receipt of empty bags from Record Office .– 
The Head Sorting Assistant will receive from the 
Record Officer the empty bags and labels required 
for the use of the set during its next trip or working 
hours.  He should examine and turn the bags inside 
out, and then enter them on the receipt side of the 
mail abstract against the head “Received from 
Record Office”.  He should see that suitable 


lengths of string are attached to the labels, and that 
care is taken to avoid waste in cutting up the string 
intended to fasten the bags.  
 
33. Attendance of set on Railway Platform – At 
all changing stations, the relieving set should be 
present on the Platform before the arrival of the 
train by which it has to proceed.  At all other 
stations where trains are made up, the set about to 
proceed on a trip should be present at the hour 
fixed by the Superintendent which will be at least 
half an hour before the departure of the train.  
Approval of the Head of the Circle must be 
obtained if early attendance beyond half an hour  is 
required, as a regular measure.  
 
34. Change of sets at changing station – (1) 
When the mails to be delivered at the changing 
station by the relieved set have been handed out, 
the Mail Agent/Mail Guard of the relieving set 
should enter the van and take over the mail bag to 
be transferred to his charge by the relieved set.  
After this is done, the officials of the relieved set 
have to quit the van and the other officials of the 
relieving set should enter. 
                                    
(2) When the bags received by a section are many, 
either at the originating station or any intermediate 
station, and when it is not found possible to 
physically examine each bag and point out the 
irregularity, in view of paucity of time, the 
Superintendent may with the prior approval of the 
Regional or circle Office, authorize the Mail Agent 
of the section to take over bags in the available 
time, examine each bag while the train is in motion 
and report the irregularities by telegrams at the 
next station.  However, keeping in view the 
number of bags, the Superintendent may so decide 
the station, where the irregularities  are to be 
telegraphed.  
 
35 - Staff not in leave the van or mail office- Except under special 
circumstance and with the permission of the Head sorting Assistant or the 


Superintendent or Inspector, no official may leave the mail van at any 
intermediate station during the trip, nor may any official of mail office 
leave the office at any period during the working hours except that the 
Head Sorting Assistant is allowed to leave the office only for the purpose 
of exchanging mails.  
 
36 - Window of van to be closed when at platform -   When the train is 
drawn up at Railway station platform, the window of the van on the side 
of the platform should be closed after the mail have been exchanged, and 
kept closed till the train starts.  Staff on duty are prohibited from talking 
to travelers or acquaintances at Railway stations. 
 
37 - Prohibition against smoking, cooking and the use of naked lights 
or entry of unauthorized persons in mail vans – (1) Smoking, cooking 
and the use of naked lights or entry of unauthorized persons in mail van is 
strictly prohibited and renders the offender liable to removal.  
 
(2) No stove or private lamp should be carried in a mail van except with 
the specific written authority of the Divisional Superintendent.  In such 
case, the stove or the lamp must on no account contain any combustible 
substance or be unpacked.  The Mail Agent / Mail Guard will be 
responsible that the order is strictly observed.  
 
(3) Supervising Officers, when on tour should make a point of observing 
carefully whether smoking, cooking or the use of naked lights in mail 
vans is indulged in by any of the staff; and whether any cooking 
apparatus is being carried unpacked.  They should, as far as possible, pay 
surprise visits to mail vans for the purpose.  A note should be made in the 
diary in every case in which such a check is carried out.  Prompt action 
must always be taken against any official who has been found to infringe 
any of the prohibitions in question and in these cases Mail Agent / Guard 
should be dealt with for allowing such irregularities to occur.  
 
38. Sudden or serious illness of an official on duty – (1) – When   an 
official on duty in a mail van is attacked with any serious illness, the Mail 
Agent / Mail Guard should communicate the fact, with as little delay as 
possible, to the Guard of the train, and also report it to the 
Superintendent. The Railway Staff are provided with full and explicit 
instructions for their conduct in such cases, and will, in addition to 
providing such medical assistance and care as the sufferer is in need of, 
take such measures as they may deem necessary for the disinfection of 
the van and its contents.  Should the illness be cholera or other infectious 
disease, it is imperative  to remove the sufferer from the van and to 


fumigate the mails; it may even be necessary to vacate the van and to 
occupy such other accommodation as the Railway authorities may 
provide.  
 
(2) When an official on duty in a mail office is attacked with any serious 
illness, the Head sorting Assistant should communicate the fact by 
telegraph/fax to the  Superintendent.  If the Head Sorting Assistant is 
himself taken ill, the Senior Sorting Assistant should assume charge of 
the set and act as directed above. 
 
(3) In the case of single -handed offices or sections, the information about 
the illness should invariably be given to the Superintendent by telegraph / 
fax.  In other cases, the Head Sorting Assistant or the Senior Sorting 
Assistant in charge as the case may be, should use his discretion and 
report the incident either by letter or by wire / fax according to the 
circumstances of each case.  
 
39. Mail abstract (M.42 for Transit Sections and M-43 for Mail 
Offices) -  (1) The mail abstract is divided into two parts, viz., “Mails” 
and “Bags”. 
 
(2) The former (or part headed “Mails” ) shows, on the left hand side 
under the head “Receipts”,  the number of due mails due to be  
received and the number actually received, and the number of 
unusual mails received, the bags opened by the section or office 
and forward bags being shown separately; and on the right-hand 
side under the head “Dispatches”, the number of due mails due to 
be dispatched  and the number actually dispatched, the bags  
closed by the section or office and forward bags being shown 
separately.  The totals of forward bags on both side should agree.  
(3) The latter (or part headed :Bags”) shows, on the left-hand side 
under the head “Receipts”, the number of empty bags of each 
description due to be received from the UBO/DBO as the case 
may be, and on the right-hand side under the head “Dispatches” 
the number of bags of each description due to be dispatched with 
the due mails closed by the section or office and number actually 
dispatched, the number dispatched and the number returned to the 
record or sub-record office.  The totals on both side should agree.  
Particulars of the bags received and dispatched (including insured 
bags and bags used a s coverings for paid station and registered 
bundles) are given on the reverse of the form.  
(4) The mail abstract also shows in what cases due mails, opened or 
closed by the section or office, or forward bags which are not 


accompanied by mail lists are received for dispatched short or in 
excess of the number due, with an explanation in each case of the 
cause of the difference, and in what cases the description of bags 
received or dispatched with due mails opened or closed by the 
section or office, or as surplus due bags, differs from the 
description due.  
(5) The information as to the number of due bags to be 
received/opened by the set and the number of empty canvas/drill 
bags to be received with due bags opened is to be provided by the 
Record Officer, before issue of mail abstract to the set.  
 
NOTE: 1  The bags used for extra mail and transit bags, paid station 
bundle and registered bundles, if any, addressed to or made up by a 
transit section or sorting mail office should be accounted for in the mail 
abstract in the same way as bags received and dispatched with unusual 
mails, except that a reference should be placed against the entry of the 
number in the body of the abstract under head “ Details of unusual bags” 
and the remark “including (number) extra bags” preceded by a similar 
sign should be written in the blank space at the foot of the form.  The 
bags used for extra transit bags addressed to or made up by a transit 
section or mail office should be accounted for in the mail abstract in the 
same way, except that the word “extra” should be substituted for the work 
“unusual’ in the printed entry on the face of the form and in the heading 
on the reverse.  
 
NOTE: 2  In the case of sections, the entries for the out and in trips are 
shown separately in the mail abstract.  
 
40. Exchange of Mail – (1) the Due mail list of a section shows the 
stations and that of mail office the hours at which mails are received and 
dispatched and also the details of the mails and in what cases they will be 
enclosed in transit bags.  
 
(2) The Mail Agent/Mail Guard of a section or any other official specified 
for the purpose should, on the arrival of the train at station where mails 
are to be exchanged, take delivery of the mails for the set before giving 
out those for dispatch, and the Mail Agent/Mail Guard of a mail office 
should first make over the bags for dispatch and then take delivery of 
those of the office. 
 
EXCEPTION - At important stations where a large number of bags is 
exchanged, the Head of Circle may authorize the Mail Agent/Mail Guard 


of a section to deliver his mails before receiving those for onward 
transmission, in order to make room in the mail van.  
 
(3) The carrier (Head Sorting Assistant, Mail Agent, Mail Peon, or other 
official appointed for the purpose) who exchanges mails with a section is 
not permitted to enter the van and whenever possible, the bags should be 
passed through the door / window of the van.  Mails exchanged between a 
mail office and the local Post Office should be received and delivered at 
the door of the mail office, the carrier not being permitted to enter. 
NOTE: 1 – The Postmaster-General may where considered necessary, 
permit officials of mail office to enter the mail van of a section to help 
in loading or unloading mails.  
 
NOTE: 2 -    The Head Sorting Assistant, Mail Agent or any other 
official of a mail office may enter the mail van of a section for 
opening or closing cage TBs prescribed in the due mail list.  
 
NOTE : 3  -       The exchange of mail should be done at both the 
doorways of main entrance and mail carriage portions of the sections 
whenever it is necessary and prescribed.  
 
(4)In all cases of exchange of mails, where no mail list is used, the 
receipt should be taken for a bag in receipt book by the Post Office, 
mail office or section.  In other cases, receipt should be taken by the 
mail carrier in the Mail Peon’s Book (Form MS-28). 
 
NOTE : 1  Every section must carry spare loose forms of mail list to 
prepare the triplicate copy of Mail list, prescribed in this rule, when 
necessary. 
 
NOTE : 2 In large mail offices and sections where it would be 
impracticable for the Head Sorting Assistant or other official to whom 
the duty is delegated by the Head of Circle to be performed on behalf 
of the Head Sorting Assistant to personally attend to the duties 
connected with the exchange of mails, part or whole of the work may 
under the orders of Head of Circle be performed by an official or 
officials specially appointed for the purpose or the Second Sorting 
Assistant, as the case may be, the duties so distributed being shown in 
the memo of distribution of work issued by the Superintendent. In 
such offices and sections, the official concerned and the Head Sorting 
Assistant must enter in the mail lists exchanged from time to time 
every bag or article transferred from one official to another, the 


signature of the receiving officer being taken in the mail lists 
concerned.  
 
41. Cage T.B – If the Case TB of a mail van is addressed to the mail 
office of a terminal station by a mail office of originating station, the 
Head Sorting Assistant should enter the van and after examining the 
seal and fastening to ascertain whether they have been tampered with 
or not, should open the Cage TB and examine the seals, cords, labels 
and condition of the bags and check them with the mail list contained 
in it.  The bag should then be taken delivery of.  The key of the Cage 
T.B is to be forwarded in a sealed cover.      
 
42. Disposal of mails addressed to a section or mail office – (1) The 
transit bags (if any) addressed to a section or mail office should be 
opened by the Mail Guard or Mail Agent himself, and the bags 
especially the account bags and branch office bags enclosed in them 
should be carefully examined and compared with the entries in the 
mail lists, which will be found inside the transit bags.  In the case of a 
sorting mail office, the bag addressed to office itself, whether taken 
out of transit bags or received loose, should be dealt with first and 
disposed of in the following manner :-  
 
(a) Parcel bags should be entered in the mail abstract and then 
transferred, under receipt (to be taken in the parcel abstract) to the 
Parcel Sorting Assistant ; and  
 
(b) mail bags, branch office bags and packet bags should be dealt with 
in the manner prescribed by the rules in the next chapter. 
 
(2)   The forward bags including sacks containing surplus unusual 
bags received by section, whether taken out of transit bags or received 
loose, should be separated and disposed of in the following manner :-  
 
(a) those to be delivered at stations within the beat of the 
section should be at once placed in the transit bags in which 
they are to be forwarded or if no transit bag is prescribed, 
they should be hung on separate hooks in the order of the 
stations at which they are to be delivered.  
 
(b) those to be delivered at the terminal station should be 
hung up together on the hooks at one end of the van; 
 
`,
    keyPoints: [
      "Stamps and seals must be kept securely by Head Sorting Assistant",
      "Portfolio contents include: mail list, sorting list, registered list, parcel list",
      "Stationery is issued daily by HSA — only day's requirement",
      "Daily report preparation is mandatory for every set",
      "Mail abstract has two parts: Part I 'Mails' and Part II 'Bags'",
      "Due Mail List shows stations where mails are received and dispatched",
      "Exchange of mails: take delivery of incoming BEFORE giving out outgoing (for sections)",
      "For mail offices: make over (dispatch) bags FIRST, then take delivery",
      "Carriers (HSA, Mail Agent, Peon) are NOT permitted to enter the mail van",
      "Receipts must be taken in Receipt Book or Mail Peon's Book (Form MS-28)",
    ],
    relatedRules: ["Rule 20-46 of PM Vol VII"],
    estimatedReadTime: "25 min",
    difficulty: "Intermediate",
  },
  {
    id: "dn-vol7-ch3",
    syllabusTopic: "Postal Manual Volume VII — Chapter 3: Sorting Mail Offices",
    chapter: "Chapter 3",
    manual: "Postal Manual Volume VII (RMS)",
    examCodes: ["PA", "SA", "IP", "ASP"],
    content: `CONTENTS OF CHAPTER 3 
 
SORTING MAIL OFFICES 
 
Part-I-Mail Department 
 
RULE 
 
47.  
Duties and responsibilities of Head Sorting Assistant 
 
48. 
Supervision of set 
 
49.  
Sorting of unregistered letter mail articles 
 
50.  
Attendance of set 
 
51.      
Deleted 
 
52.  
Deleted 
 
53.  
Deleted 
 
54.  
Opening of mail bags 
 
55.  
Registered bags received 
 
56.  
Parcel mail articles received 
 
57.  
Opening of other bags 
 
58.  
Receipt of articles and bags for dispatch 
 
59.  
Certificates of posting 
 
60.  
Deleted 
 
61.  
Unregistered articles for despatch 
 
62.  
Preparation of mail for despatch 
 
63.  
Parcel and packed bags for despatch 
 
64.  
Examination and arrangement of work-papers 


RULE 
 
65.  
Custody of stamps, seals, keys and blank forms 
 
66.  
Final duties before quitting office 
 
 
Part-II-Sorting Department 
 
 
67.            Duties and responsibilities of Sorting Assistant 
 
68.            Importance of correct sorting 
 
69.            Preliminary duties 
 
70.            Separation of article posted 
 
71.  
  Stamping and removal to sorting case 
 
72.   
   Unregistered articles received from Head Sorting Assistant 
 
73.  
   Description of sorting case 
 
74.  
   Sorting of articles 
 
75.  
   Clearance of compartments of sorting case 
 
76.  
 Examination and packing of sorted articles 
 
77.  
 Process of examination and packing 
 
78.  
 Sorting assistants to help one another when necessary 
 
79.  
 Transfer of sorted articles to Head Sorting Assistant 
 
79-A 
 Automatic Mail Processing Centre (AMPC) 
 
 
Part-III-Registration Department 
 
80.  
 Duties and responsibilities of registration Sorting Assistant 


 
RULE 
 
81.  
 Registered abstract 
 
82.  
 Preliminary work 
 
83.  
 Treatment of articles presented for registration 
 
84.  
 Preparation of registered articles for despatch 
 
85.  
 Receipt of registered bags 
 
86.  
 Treatment of Money Order Bundles and of money orders   
              
 contained in them 
 
87. 
 Treatment of High Value Money Order Bundles and  
    
 Money Orders 
 
88.  
 Sorting of registered articles 
 
89. 
 Missent registered artilces 
 
90. 
 Insured bundles 
 
91. 
 Transfer of registered bags to Head Sorting Assistant 
 
92. 
 Completion of registered abstract 
 
93. 
 Delivery of work-papers etc. to Head Sorting Assistant 
 
93-A  
 Computerized Registration Sorting Centre 
 
 
Part-III-Registration Department 
 
94. 
 Duties and responsibilities of parcel sorting assistant 
 
95. 
 Documents accompanying parcel mail articles 
 
96. 
 No. of slips affixed to parcel mail articles 
 


97. 
 Parcel abstract 
 
RULE 
 
98. 
 Preliminary work 
 
 
99. 
 Receipt of parcel and insured bags and loose parcel mail 
articles 
 
100. 
 Missent and over-carried parcel mail articles 
 
101. 
 Sorting of parcel mail articles 
 
 
102. 
 Transfer of parcel bags and parcel mail articles to Head 
Sorting Assistant 
 
103. 
 Completion of parcel abstract 
 
104. 
 Delivery of work-papers, etc. to Head Sorting Assistant 
 
 
  
 
 
 
 




 
                                           CHAPER 3 
 
 
 
                              SORTING MAIL OFFICES  
 
                                 Part-1 Mail Department 
 
47. Duties and Responsibilities of Head Sorting Assistant – (1) the 
duties of the Head Sorting Assistant comprise primarily the work 
connected with the receipt, custody and dispatch of mails, the 
opening of bags (other than registered, registered packet and 
parcel bags) addressed to the office, and the closing of bags (other 
than registered, registered packet and parcel bags) made up by the 
set.  His responsibility begins with the receipt of mails made over 
to him by a section or carrier or made up by the set and continues 
until they are transferred to some other department of the set or 
dispatched to destination.  
 
EXCEPTION:  The Head of a Circle may relax the provisions of this 
rule in the case of any Sorting office in which he considers such 
relaxation to be necessary.  
 
(2)The Head sorting Assistant is responsible that the bags received are 
carefully examined; that the registered bags, registered packet bags 
and parcel mail articles (including insured bags) are promptly 
transferred to the departments concerned, that the unregistered articles 
dealt with by him are properly treated and correctly sorted, that 
registered bags and parcel mail articles (including insured bags) 
received by him from the departments concerned are placed in the 
proper bags; that the mail is properly packed, that the contents of 
transit bags made up are correct that 


the bags closed by the set are securely fastened and properly labeled 
and sealed; that torn or otherwise unserviceable bags are not used, that 
all irregularities and unusual occurrences with the mail department are 
promptly detected and brought to notice, and that his work papers are 
complete and correctly prepared. 
 
(3) the Head sorting Assistant or LSG Supervisor in charge of insured 
parcel branch is further responsible that every insured bag received is 
opened in his presence, that the number of insured parcels taken out is 
correct, and that they are at once examined by the parcel sorting 
assistant; that every insured bags for dispatch is closed and sealed in 
his presence., that each bag contains the correct number of insured 
parcels, and that the parcels have not been tampered with before 
dispatch.  The Head Sorting Assistant of a sorting mail office or LSG 
Supervisor is further responsible that every insured bag received and 
dispatched, as well as each parcel taken out of an insured bag, is 
accurately weighed in his presence by the Parcel Sorting Assistant. 
 
48. Supervision of set – (1) the duties assigned to the Sorting 
Assistant in charge of each department of a set are described in the 
rules relating thereto, but although each Sorting Assistant is 
answerable for the correct performance of the details of the work 
entrusted to him, the Head Sorting Assistant, as head of the set, is 
responsible for the general supervision of all the departments and for 
the performance of the work in strict accordance with the rules.  
Special duties are assigned to him, some of which he is required to 
discharge personally while in the case of others, he is responsible that 
they are correctly performed by the respective Sorting Assistants. 
     
(2) The Head Sorting Assistant/LSG Supervisor should from time to 
time examine the Sorting Assistants of his set to see that they have a 
perfect knowledge of the sorting list and other information necessary 
for correct sorting.  When a Sorting Assistant is appointed for the first 
time either temporarily or permanently, the Head Sorting Assistant 
should explain to him his duties before he commences work in a mail 
office and should satisfy himself that the B orders copied in the 
guidance book are understood by the Sorting Assistant.  The Sorting 
Assistant should be instructed about the TB orders filed in guard 
books as noted in Rule 137. 
 
 49. Sorting of unregistered letter mail articles – (1) The Head 
Sorting Assistant or LSG Supervisor is immediately and specially 
answerable for the correct performance of the work done in the 


sorting department.  He is required not only to supervise it 
carefully and diligently but also to assist in the sorting of 
unregistered articles when not engaged in supervision. 
 
(2)In the memorandum of distribution of work, the preparation of 
certain mail bags is assigned to the Head Sorting Assistant he is 
personally responsible for the correct performance of all the 
duties connected therewith.  Accordingly, although no direct 
mention is made of those duties in this Part, it must be understood 
that the rules for the Sorting Assistant given in the next Part apply 
equally to the Head Sorting Assistant/SG Supervisor except 
where they are obviously inapplicable or where there is 
something repugnant in the subject or context.   
 
50. Attendance of set – (1) The Head Sorting Assistant of a mail 
office should be in office at the appointed time and should see 
that the staff are present in due time and are neatly and clearly 
dressed.  
 
(2)Every set of a Mail office will maintain an attendance 
register showing in the same numerical order as in the memo of 
distribution of work, the names and designations of the 
officials.  The officials performing these duties should sign the 
register in token of their attendance against the names.  They 
should also sign in the daily report in the same order. 
 
     51          Deleted 
     52          Deleted 
     53          Deleted 
 
54. Opening of mail bags – The mail bags addressed to the 
office should be opened by the Head Sorting Assistant himself 
so that work is distributed to the staff of the mail office without 
delay.  The express mail bags will however, be opened first and 
the contents taken out and disposed of in the manner described 
in the three succeeding rules.  The Head Sorting Assistant must 
be thoroughly conversant with the particulars of express mail 
bags that are to be opened and express bundles that are to be 
received through a particular bag to be opened by the set.  He 
must ensure that express bundles are picked out and disposed 
of first.  He must have every mail bag, after being emptied, 
turned inside out and carefully examined to see that none of the 
contents remain in it.  


 
EXCEPTION – The Postmaster-General may relax the 
provision of this in the case of any sorting office in which he 
considers such relaxation to be necessary.   
 
55. Registered bags received – The registered bag, taken from 
each mail bag, should be examined to see that it is in good 
condition, and that the cord and seal are intact, and it should 
then be transferred, under receipt (to be taken in the registered 
abstract), to the Registration Sorting Assistant.  In the case of 
an unsealed empty registered bag accompanied by a blank 
registered list, the list should be examined to see that it bears 
the work ‘‘Nil’’ in the place for the total and that it has been 
duly signed and date-stamped. 
 
NOTE: The Postmaster-General may supplement the provision 
of this rule in the case of sorting office so far as the transfer of 
registered bags to the Registration Sorting Assistant is 
concerned. In an office where separate registration Head 
Sorting Assistant/Supervisor is sanctioned, and mail list 
containing entries of registered bags is issued to him by the 
Head 
Sorting 
Assistant/Supervisor, 
receipt 
from 
the 
Registration Sorting Assistant will be obtained in the mail list 
against respective entries.  Where however, such a mail list is 
not prescribed, the Head Sorting Assistant/opener will obtain 
receipt for registered bags transferred from the Registration 
Sorting Assistants in a separate abstract showing in detail the 
names of office/sections from which registered bags are 
received. This receipt will be in addition to the one prescribed 
in the rule.  
 
56. Parcel mail articles received – (1)  The parcel mail articles (if 
any) taken from each mail bags should be checked with the 
total entered in the parcel list, and the articles should then be 
transferred with parcel list under receipt (to be taken in the 
parcel abstract), to the Parcel Sorting Assistant.  If an insured 
bag is received in mail bag, the Head Sorting Assistant/SG 
Supervisor before transferring it to the Parcel Sorting Assistant 
/ SG Supervisor should examine it to see that it is in good 
condition and that the cord, label and both seals are intact.  
 
(2)The Head Sorting Assistant/SG Supervisor must see that 
each insured bag received and opened in sorting offices is also 


weighed by the parcel sorting assistant in his presence that the 
number of insured parcels taken out is correct and that they are 
at once examined and, in a sorting office, weighed by the parcel 
sorting assistant.  If this rule is strictly followed, it will 
generally 
be 
possible 
to 
fix 
responsibility 
for 
the 
misappropriation of an insured parcel or any of the contents of 
an insured bag, as between the offices of dispatc h and receipt.  
 
NOTE: In an office where there is a separate mail opener, the 
Postmaster-General may prescribe that the parcel lists received 
inside a mail bag will be entered in a separate mail list and 
transferred to the Parcel Sorting Assistant direct who will give 
acquittance in this mail list in token of having received and 
parcel list along with parcel mail articles invoiced in them.      
 
57. Opening of other bags – The branch office bags addressed to 
the mail office should be opened by the Mail Sorting Assistant 
himself, and the bags, with the unregistered articles enclosed in 
them, then handed to the concerned Sorting Assistant. 
 
58. Receipt of articles and bags for dispatch  - All articles and 
bags to be dispatched will be brought by the sorting assistants 
in charge of the other departments to the Mail Sorting 
Assistant, who is responsible that they are received in sufficient 
time before the hour at which they are to be dispatched.  
 
59. Certificate of posting – In mail offices, certificates of posting 
should be granted to the public in accordance with the rules on 
the subject in the Post Office Guide.  
 
60. Deleted 
 
61. Unregistered articles for dispatch – Unregistered articles for 
dispatch will be received from the Sorting Assistant, and the 
Head Sorting Assistant should, before placing them in the mail 
bags in which they are to be forwarded, examine some of the 
articles with a view to the correction of errors in sorting.  He 
should pay special attention to the making up of station bundles 
and, in checking the contents of mail bags other  than direct 
bags for a Post Office, should see that paid and unpaid station 
bundles are made up for all Post Offices for which there are 
more than fifteen paid or unpaid and insufficiently paid station 
articles of the unregistered letter mail, and that express bundles 


and deferred bundles are prepared when prescribed.  He should 
also see that the bundles are securely tied round the middle, and 
that a check slip properly filled in and is placed on the top of 
each bundle.  
 
62. Preparation of mail for dispatch -  A sufficient time before 
the hour fixed for the dispatch of mail, the bags for dispatch 
should be sorted.  The mail bags and packet bags made up by 
the set should be sorted with the forward bags, the bags which 
are not to be forwarded loose, being sorted according to the 
transit bags in which they are to be dispatched and the mail 
Sorting Assistant must satisfy himself that the number of bags 
for dispatch is correct.  The due mail list will guide the Mail 
Sorting Assistant in performing this work.. 
 
NOTE:  Care should be taken that only bags which are in every 
respect sound and strong are used.  
 
63. Parcel and Packet Bags for Dispatch – Parcel bags made up 
by the set will be received from the Parcel Sorting Assistant 
and the mail sorting assistant should, after carefully examining 
each bag, its cord and seal, grant a receipt for it in the parcel 
abstract, and enter the bag in the mail abstract.  Parcel and 
packet bags that are not to be sent loose may be put inside the 
same transit bags as the mail bags, if they are to be dispatched 
with the letter mail.  The due mail list will show when parcel 
and packet bags are to be sent loose and when they are to be 
enclosed in transit bags.  
64. Examination and arrangement of work papers – (1) Before 
closing working for the day, Head Sorting Assistant should 
obtain from the registration and Parcel Sorting Assistants, if 
any, the work  papers  relating to their departments.  He should 
examine these to see that they are complete, that the total on the 
receipt side of each abstract agrees with the total on the issue 
side, and that the work papers have been checked by the 
Sorting Assistants concerned in the manner prescribed in 
Annexure and the irregularities noticed have been brought to 
this notice, sign the abstract in token of having carried out the 
examination, and then arrange them, with the own work papers 
in a bundle. 
 
(2)   The examination of the work papers is an important duty, 
and must be performed by the Head Sorting Assistant 


personally before the Sorting Assistant leave the Railway 
station or office.      
  
65. Custody of stamps, seals, keys and blank forms – (1)  The 
stamps and seals used in the several departments of a mail 
office must always be locked up when not in use.  Before the 
close of the office, the Head Sorting Assistant must collect all 
the stamps and seals and lock them up.  The insurance seals 
must always remain in the possession of the Head sorting 
Assistant, who is responsible for it safe custody, and will be 
held answerable if any improper use is made of it. 
 
NOTE: When the duties in regard to closing of bags containing 
insured articles are delegated to the to the LSG Supervisor, the 
insurance seal will remain in his custody.  
 
(2) All keys of the office must be kept by the Head Sorting 
Assistant on his person but, during working hours, the keys of 
the different sorting cases should be entrusted to the Sorting 
Assistant concerned.  The head is responsible for the custody of 
the books of the registered journal in use and in stock; and must 
see that the receipts in each book are complete and properly 
numbered and bound by the press and that the books are issued 
only as required.  
 
66. Final duties before quitting office – The Head Sorting 
Assistant should carefully examine each sorting compartment 
to see that no articles are left in it unsorted.  He should examine 
and check the articles detailed in the list of articles and should 
see that the articles of stationery, stamps, seals and books, etc. 
are carefully placed in the portfolio, that the bag containing 
empty bags and surplus unusual bags for return to the Record 
Office is sealed and labeled; that the mail box and sorting cases 
are properly secured, and that the office is swept and everything 
arranged in a tidy and orderly manner.   He should also 
personally examine the sweepings, used labels, broken seals, 
etc., before they are placed in the bag used for the purpose.  The 
office room should then be locked and the key retained in his 
personal custody if no other set comes on duty immediately.  
When there is a succeeding set, he should hand over the charge 
of the office and also the deposit mails to the Head Sorting 
Assistant of the succeeding set by entry in the mail list.  
 


                                             Part II – Sorting Department 
 
67. Duties and responsibilities of sorting assistant – (1) the        
duties of the Sorting Assistant comprise the  work connected 
with the sorting of unregistered articles posted in the office or 
handed to him by the Head Sorting Assistant, or received in 
bags addressed to the office, and the preparation for dispatch of 
the mail bags assigned to him.  He responsibility begins with 
the receipt  of unregistered articles, and continues until they are 
handed over to the Head Sorting Assistant for dispatch.  
 
(2)The Sorting Assistant is responsible that the unregistered 
articles dealt with by him are properly treated and correctly 
sorted, and that they are made over in due time to the Head 
Sorting Assistant for dispatch.  He is also responsible for the 
preparation of station bundles in the manner prescribed for all 
Post Offices for which there are more than fifteen paid or 
unpaid and insufficiently paid station articles of the 
unregistered letter mail.  He should also prepare express 
bundles and deferred bundles when such bundles are prescribed 
to be made up and should bear this in mind when checking the 
contents of sorting mail bags prepared by the set.  
  
NOTE:  In sets where two or more Sorting Assistants, are 
employed the Senior Sorting Assistant will be responsible for 
the performance of the general duties referred to in this Rule.  
 
68. Importance of correct sorting – (1) The most important work 
of the Railway Mail Service is the sorting of unregistered 
articles  The Sorting Assistant is required to perform his duties 
with the greatest care, and to be specially careful not to missend 
articles.  No excuse will be accepted for missending articles on 
which the Post-towns or the Pin Code of destination are printed 
or distinctly written.  
 
(2) A Sorting Assistant who habitually missent articles, 
specially those that are clearly and legibly addressed, will be 
considered unfit for his post and will be liable to removal or 
reduction to a lower grade.  
 
69. Preliminary duties – The Sorting Assistant should, before the 
work of sorting is commenced, attend to the following duties : 
 


a) the sorting list, the Pin Code Directory and the list of 
Indian Post Offices should be placed on the ledger of the 
sorting case for ready reference; 
b) the sorting case labels should be fixed in the sockets of the 
sorting case; there must, as far as possible, be a label for 
each office or section for which mail bags are made up and 
also for offices for which station bundles are generally 
made up.  
c) A ball of (twine or) rubber bands should be placed, ready 
for use, in an empty sorting hole, and the scissors, on the 
edge of the sorting case; a sufficient number of check-slips 
should be kept ready for use; 
d) The bags to be used in dispatching mails (each bag having 
the proper label loosely attached to the ring) should be 
hung on the hooks of bag drop stands.  
70. Separation of articles posted - The articles posted in office 
should be examined, faced and separated into :- 
 
(a)fully prepaid articles (including postcards and articles to 
which free transmission is given); but, in order to facilitate the 
process of stamping, letters and postcards should (if not 
received in separate bundles) be made into separate heaps and 
the separate collections of letters and postcards should not be 
again mixed together until they have been stamped; 
 
(b) articles, which appear to be insufficiently paid, unpaid and 
those on which postage is chargeable owing to infringement of 
conditions.  
 
NOTE: Reply halves of postcards received from foreign countries posted 
in letter boxes should be treated as unpaid if they do not bear the date 
stamp (of the office of delivery of the reply cards) on the left hand of the 
address side.  
 
71. Stamping and removal to sorting case – The articles should be 
stamped and removed at once to the ledger of the sorting case.  On no 
account should they be allowed to remain on the stamping table after they 
have been stamped.   
 
72.Unregistered articles received – (1) The unregistered articles 
contained in the mail bags will be found in station and sorting bundles.  
The station and territorial bundles (if any) for onward transmission should 
be placed unopened in the bags in which they are to be forwarded, and 


then the sorting bundles should be opened and their contents dealt with.  
At the time of untying the sorting bundle s, care should be taken not to 
disturb the facing of the articles. 
 
(2) If station bundles are not prepared for any office for which they 
should have been made up under the rules, or District bundles and TD 
bundles although prescribed, have not been prepared for the office, a 
report should be made against the office responsible for the irregularity.  
 
73. Description of sorting case – The diagram prepared by the 
Superintendent, a copy of which is supplied to the record or mail office 
concerned, will show the order in which the compartments of the sorting 
case are to be arranged.  The pigeon-holes of the sorting cases will be 
painted  with the approved diagrams.  The Sorting Assistants should sort 
the letters/packets into the pigeon-holes strictly in accordance with the 
diagrams and should not make any deviation.  
 
74. Sorting of articles – (1) The unregistered articles received should be 
sorted into the several compartments of the sorting case in accordance 
with the prescribed diagram, the destination of each article being 
carefully ready before it is sorted.  Acknowledgement should be sorted 
according to the address of the sender mentioned therein.  In sorting camp 
articles, the Sorting Assistant should be guided by the instructions issued 
by the Superintendent in the T.B orders which are kept in a guard book 
 
(2) The articles posted in the office should be first dealt with and 
afterwards those contained in the mail bags.  It is a strict rule in dealing 
with a batch of mail bags that the bags should be opened one at a time 
but, as it is necessary, in order to prevent detention, station bundles 
should be dealt with first and then the sorting bundles should be opened 
one at a time and disposed of. 
 
(3) As each sorting bundle is opened, the check-slip on it should be 
transferred to the bottom of the bundle and any missent articles found 
should similarly be transferred to the bottom of the bundle  below the 
check slip, so that when the later again comes uppermost, only the articles 
that have been wrongly included in the bundle will remain.  These 
missent articles should then be impressed with the date-stamp of the set 
and sorted according to the address borne by them, the check-slip being 
disposed of in the usual way.  
 
(4) In all cases where there is any doubt or difficulty in ascertaining the 
destination of an article, reference should be made to the Heads Sorting 
`,
    keyPoints: [
      "Sorting Mail Offices are divided into Mail, Sorting, Registration, and Parcel departments",
      "Head Sorting Assistant manages the Mail Department",
      "Sorting Assistants must know the sorting list by heart",
      "Registered articles are sorted separately from ordinary mail",
      "Parcel sorting requires attention to weight and destination",
      "Closing of Transit Bags (TBs) follows strict procedures",
      "A Orders and B Orders govern mail exchange protocols",
    ],
    relatedRules: ["Rule 47-104 of PM Vol VII"],
    estimatedReadTime: "30 min",
    difficulty: "Advanced",
  },
  {
    id: "dn-vol7-ch4",
    syllabusTopic: "Postal Manual Volume VII — Chapter 4: Transit Sections and Transit Mail Offices",
    chapter: "Chapter 4",
    manual: "Postal Manual Volume VII (RMS)",
    examCodes: ["PA", "SA", "IP", "ASP"],
    content: `CONTENTS OF CHAPTER 4 
 
TRANSIT SECTIONS AND TRANSIT MAIL OFFICES 
 
 
RULE 
 
 
 
 
 
 
 
 
 
105. Duties and responsibilities of the Mail Guard 
 
 
Or a Mail Agent 
 
106. Attendance of set  
 
 
 
 
 
106-A. 
Examination of van 
 
 
 
 
 
 
107. Preliminary work  
 
 
 
 
 
108. Receipt and dispatch of mails  
 
 
 
109. Disposal of unregistered articles 
 
 
 
 
110. Certificate of posting 
 
 
 
 
 
111. Treatment of late letters  
 
 
 
 
112. Registration of articles 
 
 
 
 
 
113. Hours fixed for closing the mails 
 
 
 
 
114. Preparation of mail for dispatch  
 
 
 
115. Final duties before quitting van or office 
 
 
 
115-A. 
Computerized Transit Mail Office 
 
 
 
 
 


CHAPTER 4 
 
TRANSIT SECTIONS AND TRANSIT MAIL OFFICES 
 
 
105. Duties and responsibilities of the Mail Guard or Mail 
Agent –  
(1) 
The duties of the Mail Guard or Mail Agent comprise the work 
connected with the receipt, custody, sorting and dispatch of articles 
posted in the van or office and of closed mails. His responsibility begins 
when articles are cleared from letter-boxes or when closed mails are 
made over to him by a section, office or carrier, and continues until the 
bags are delivered or dispatched to destination.  The Mail Guard or Mail 
Agent has nothing to do with the articles contained in the closed mails 
made over to him for disposal, but transit bags addressed to the section or 
office are opened and the bags contained in them are disposed of by him. 
 
(2) 
The Mail Guard or Mail Agent is responsible that the articles and 
bags dealt with by him are carefully examined, properly treated and 
correctly disposed of, that the contents of transit bags and-in the case of a 
transit mail office authorized to perform registration work – of the 
registered bags and registered bundles closed by him are correct; that the 
bags and bundles are securely fastened and properly labelled and sealed; 
that torn or otherwise unserviceable bags are not used; that all 
irregularities and unusual occurrences connected with his work are 
promptly detected and brought to notice; and that his work -papers are 
completed and correctly prepared. 
 
 
106. Attendance of set.- (1) An attendance register will be kept in 
the transit mail office in which every Mail Agent/or Mail Guard of a set 
must sign his name and enter the time of his attendance. 
 
 
(2) At the appointed time, the Mail Agent/Mail Guard of a section 
should be present at the Railway Station and should see that all the other 
officials are present in due time and that the work-papers and all other 
articles to be taken for use during the trip have been brought.  He should 
see that the staff are neatly dressed, that they bring no personal luggage 
with them except their hand bags and bedding. 
 
 
NOTE- In case when any extra staff in addition to the sanctioned 
strength is deputed to work with a set on account of receipt of heavy 
mails or any other unforeseen causes, a separate memo will be issued to 
the Mail Agent/Mail Guard, of the set in question as an authority, 
therefore.  In case the extra staff so deputed is required to work with the 


set for more than one trip, the memo should be filed with the daily report 
of the last day for which the additional trip is required to work with it. 
 
 
(3) In sets working is running sections, where no attendance 
registers are maintained, the official performing the particular duties 
should sign in the numerical order, against such designations in the daily 
report only. 
 
 
106-A. Examination of van.- The Mail Agent/Mail Guard should 
examine the interior of the van and the fittings, glass-windows and lamps 
to see that nothing is damaged.  He may be required to pay the cost of any 
damage to the internal fittings of the van caused by him, or not detected 
and brought to notice by him, on examination either at the 
commencement of the trip or as soon as possible after its occurrence, and 
before leaving the van at the termination of the trip. 
 
 
107. Preliminary work.- (1) The Mail Agent/Mail Guard of a 
section should see that the hand bags/brief cases and rolls of bedding of 
other official are suitably placed in the mail van away from the 
operational area and that the portfolio is opened and the articles taken out 
and arranged.  The Mail Agent/Mail Guard of a section should next see 
that the articles including the work-papers, required for use and 
distributed to the other different officials, as the case may be, and 
arranged in their placed in the manner prescribed in the memorandum of 
distribution of work.  He should then arrange the empty bags required for 
use. 
 
 
(2) The Mail Agent/Mail Guard should arrange the empty bags and 
other articles required for use in their proper places.  The latter action 
should also be taken by a Mail Agent/Mail Guard preparatory to 
commencing work in the office/section. 
 
(3) If the section commences its trip at a changing station, the Mail 
Agent/Mail Guard should first take delivery of the mails from the official 
in charge of the relieved set, examine the bags in the presence and then 
sign the sectional mail list and the special mail list, if any, in token of 
having received the mails correctly. 
 
 
108. Receipt and dispatch of mails.- The rules prescribed for 
sorting mail offices regarding the receipt and dispatch of mails and the 
preparation of the forms connected therewith, in so far as they apply to a 
transit section or a transit mail office, must be strictly complied with by 
the Mail Guard or Mail Agent, as the case may be.  In transit sections, the 


exchange of mails should be done at both the doorways of the mail van, 
i.e., at the main entrance and at the storage position of the van to avoid 
detention of mails. 
 
 
109. Disposal of unregistered articles.- Unregistered articles 
posted in the van or office or received from a mail peon should be sorted 
according to the instructions and dealt with in accordance with the 
procedure prescribed by the Divisional Head.  Ordinarily, a sorting mail 
bag should be closed for each office with which mails are exchanged. 
 
 
NOTE- The instructions contained in Rule 65 may, under the 
special order of the Head of the Circle, be made applicable to transit 
sections. 
 
 
110. Certificate of posting.- Certificates of posting should be 
granted to the public in accordance with the rule on the subject in the Post 
Office Guide by transit mail offices only. 
 
 
111. Treatment of late letters.- The instructions in Rule 61 of the 
Postal Manual, Volume-V, regarding the treatment of late letters apply 
also to transit mail offices. 
 
 
112. Registration of articles.- (1) With a few exceptions, every 
transit mail office is authorized to receive articles of the letter mail or 
registration, but not for insurance. 
 
 
(2) The conditions under which articles may be registered and other 
information on the subject will be found in the Post Office Guide. 
 
 
(3) The Mail Agent must carefully observe the procedure laid down 
(a) in Chapter 3 of this Volume for the guidance of sorting mail offices in 
connection with registration of articles, and (b) in Chapter 2 of the Postal 
Manual, Volume-V, in connection with the preparation of the registered 
lists, registered bundles, registered bags, etc. 
 
 
113. Hours fixed for closing the mails.- The instructions on this 
subject are contained in Rule 58 of the Postal Manual, Volume-V. 
 
 
114. Preparation of mail for dispatch.- A sufficient time before 
the arrival of the train at a station where mails are to be given out by a 
transit section, or the hour fixed for the dispatch of a mail by a transit 
mail office, the bags for delivery or dispatch, as the case may be, should 
be sorted, those which are not be forwarded loose being sorting according 


to the transit bags in which they are to be enclosed; and the Mail Guard or 
Mail Agent must satisfy himself and the number of bags for delivery or 
dispatch is correct. 
 
 
115. Final duties before quitting van or office.- (1) The Mail 
Agent or Mail Guard should examine the fittings, lamps etc., of the van to 
see that nothing has been damaged or lost.  He should replace the stamps, 
seals, books, etc., in the portfolio, put the empty bags for return to the 
Record Office in the bag provided for the purpose and label and seal the 
letter bag.  He should then give out the mails to be delivered and, if the 
trip is ended at a changing station, make over the mails, for the relieving 
set to the office in charge together with the sectional mail list. 
 
 
(2) The Mail Agent should examine and check the articles detailed 
in the List of Articles and see that the articles of stationery, stamps, seals, 
books etc., are carefully put away; that the bag containing empty bags for 
return to the record office is labeled and sealed; that the mail box is 
properly secured and that the office room is swept and everything 
arranged in a tidy and orderly manner.  He should then lock the office 
room and retain the key in his personal custody if there is no relieving 
Mail Agent, but if there is a succeeding set he will make over the deposit 
mails under entry in the mail list and hand over charge of the office to his 
reliever. 
 
 
115-A. 
Computerized 
Transit 
Mail 
Office 
(CTMO).- 
Computerization of a Transit Mail Office facilitates the location of any 
bag that would have passed through the TMO.  It also enables a proper 
watch to be kept on due mails and an estimation of the extra mail 
received. 
 
 
(i) Duties and responsibilities of the system administrator 
 
(1) He is the overall Incharge of computerized TMO.  He will be 
responsible for the maintenance and security in the functioning 
of the system by keeping secrecy of his own password and also 
ensuring proper maintenance of passwords of all officials 
working in the TMO.  He will also be responsible for the 
security of the master data fed in the system. 
 
(2) He will enter master data as per the memo of distribution of 
work of each set such as set details, staff details, transport 
sector and route schedules, mail agency profiles, due bags, due 
transfer bags, etc. 


 
(3) He will be responsible for the generation of MIS reports, 
sorting-wise, set-wise, PO-wise, class-wise, sector-wise, mail-
wise, total weight-wise etc. 
 
(4) He will be responsible for the maintenance of INI settings, for 
modem transmission and periodical back-up/restore of data.  
He will also clean up the records by taking periodical back-ups. 
 
(5) He will make out all necessary reports under reports open as 
and when necessary. 
 
(ii) Duties and responsibilities of Head Mail Agent 
 
(1) He will exercise all the options as mentioned above for system 
administrators in his absence except log-in and log-out details 
in the MIS reports. 
 
(2) He will be responsible for the timely opening of the set with the 
allotted/available Mail Agents. 
 
(3) He will allocate the mail agency branches according to the 
available Mail Agents.  He will also ensure equitable 
distribution of bags amongst the Mail Agents by periodical 
watch and make changes in the allocation wherever necessary. 
 
(4) He will fix exchanges of dispatches in case of change in the 
transport modes according to the circumstances. 
 
(5) He will also delete the dispatches assigned to the Mail Agents 
as situation warrants. 
 
(6) He will also reopen the TBs closed by the Mail Agent for the 
inclusion/deletion of bags included in the TBs. 
 
(7) He will also generate all mandatory reports such as attendance 
lists, due bags not received, due bags not dispatched, due bags 
not received in open TBs and due bags not included in closed 
TBs before closing of sets. 
 
(8) At the time of close day option of the Mail Agents, he will 
ensure that necessary remarks are recorded with reference to 
excess/short receipts or dispatches of bags. 


 
(9) He will make available more empty bags if needed by the Mail 
Agent for closing of TBs. 
 
(10) He will ensure timely closing of the set and submit necessary 
note/report to the SSRM/SRM/HRO/SRO concerned. 
 
(11) In case of non-arrival/non-dispatch of regular transport, he 
will re-allocate the receipt/dispatch. 
 
(iii) Duties and responsibilities of Mail Agent 
 
(1) He will work in the position allocated by the Head Mail Agent 
as per the Mail Agency allocation. 
 
(2) He will be responsible for the maintenance and secrecy of his 
own password. 
 
(3) He will receive the bags from the transport mode and numbers 
allocated to him. 
 
(4) He will open the TBs received by him. 
 
(5) He will transfer the bags to the Mail Agents concerned then and 
there. 
 
(6) He will acknowledge the bags received by him from other Mail 
Agents. 
 
(7) He will prepare TBs allocated from the bags received by him 
directly and through other Mail Agents. 
 
(8) He will dispatch all the bags for the allocated transport mode 
and number at the scheduled time. 
 
(9) He will forward the bags that are to be forwarded to the next set 
as per the allocation sector-wise / mail agent-wise. 
 
(10) He will use the lose day option to complete his work of the 
day.  The discrepancies noticed by him with reference to 
receipt/dispatches of bags will be brought to the notice of HMA 
and see that necessary remarks are recorded by the HMA when 
the forced day close option is to be enforced. 


 
(11) He will generate all the mandatory reports prescribed under 
reports column and hand over the mail agency summary to the 
HMA along with the due bags not dispatched and bags received 
but not dispatch lists. 
 
NOTE – All other operations discussed in the manual, rules and 
regulations relating to TMOs hitherto done manually will continue 
except to the extent of computerization discussed above. 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
CONTENTS OF CHAPTER 5 
`,
    keyPoints: [
      "Rule 105: Duties and responsibilities of Mail Guard/Mail Agent",
      "Mail Guard must take delivery of incoming mails before dispatching outgoing",
      "Transit bags must be opened and closed according to Due Mail List",
      "Mail Guard is responsible for safe custody of mails during transit",
      "Final duties before quitting van: ensure all bags are properly closed and sealed",
      "A Orders and B Orders specify what mails to receive and dispatch",
    ],
    relatedRules: ["Rule 105-146 of PM Vol VII"],
    estimatedReadTime: "20 min",
    difficulty: "Intermediate",
  },
  {
    id: "dn-vol6-part3",
    syllabusTopic: "Postal Manual Volume VI Part III — Postman Duties & Mail Guard Rules",
    chapter: "Postman & Mail Guard Duties",
    manual: "Postal Manual Volume VI Part III",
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
2 | P age`,
    keyPoints: [
      "Rule 90: Postman must note addressee's name on articles if he cannot read the address language",
      "Articles for other beats must NOT be received — exception: enquiry from deposit",
      "Transfer of articles between postmen is strictly prohibited without delivery assistant's permission",
      "Rule 104: Payment of e-money orders and delivery of registered letters to special categories",
      "e-MO payment to illiterate addressees requires thumb impression + witness signature",
      "Rule 105: Mail Guard duties — take delivery of mails, safe custody, dispatch",
      "Rule 115: Final duties before quitting van — sweep office, lock room, keep key in personal custody",
      "Postman's book must contain: article details, addressee name, delivery status",
      "Sale of stamps: treasurer provides stock → postman sells → returns cash → gets new stock",
      "Postmaster determines total value of stamps advanced to each postman",
    ],
    relatedRules: ["Rule 90, 100, 104, 105, 115 of PM Vol VI Part III"],
    estimatedReadTime: "35 min",
    difficulty: "Intermediate",
  },
  {
    id: "dn-po-guide-1",
    syllabusTopic: "PO Guide Part I — Key Clauses for Postal Exams",
    chapter: "PO Guide Part I",
    manual: "Post Office Guide Part I",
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
11 | P age`,
    keyPoints: [
      "Clause 53: Articles maliciously sent unpaid — sender liable to penalty",
      "Clause 63: Identification Cards for delivery of registered articles",
      "Clause 90: Liability to detention of certain mails",
      "Clause 91: Facilities provided by village postmen in rural areas",
      "Post Restante articles: kept for 7 days, then returned to sender",
      "Locked Bag Facility available for institutions and firms",
      "Redirection: articles can be redirected — fresh postage may be charged",
      "VP (Value Payable Post): article delivered on payment of declared amount",
      "Insurance: articles can be insured up to declared value",
      "Registration fee: ₹45 for first 500g (2026 tariff)",
    ],
    relatedRules: ["Clauses 53, 63, 90, 91 of PO Guide Part I"],
    estimatedReadTime: "25 min",
    difficulty: "Basic",
  },
  {
    id: "dn-savings-schemes",
    syllabusTopic: "Savings Schemes — Complete Study Notes",
    chapter: "Small Savings Schemes",
    manual: "SB Manual + User Notes",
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
    keyPoints: [
      "SB: 4% p.a., min ₹50 (non-cheque) / ₹500 (cheque), no max limit",
      "RD: 6.8% p.a. (Q1 FY27), 5-year fixed, ₹100/month min, quarterly compounding",
      "TD: 7.0-7.6% p.a. (Q1 FY27), 1/2/3/5 year options, quarterly compounding, 5yr = 80C",
      "MIS: 7.5% p.a. (Q1 FY27), 5-year, max ₹9L single / ₹15L joint, monthly payout",
      "SCSS: 8.2% p.a., age 60+, max ₹30 lakh, quarterly payout, 5yr extendable by 3yr, 80C",
      "NSC: 7.7% p.a., 5-year, semi-annual compounding, 80C double benefit (investment + interest)",
      "KVP: 7.5% p.a., doubles in 115 months, premature after 2.5 years, no 80C",
      "PPF: 7.1% p.a., 15-year, max ₹1.5L/yr, 80C, tax-free interest",
      "SSA: 8.3% p.a., girl child <10yr, 21-year tenure, deposits for 15yr, EEE tax status",
      "Atal Pension Yojana: guaranteed pension from age 60, Govt co-contribution",
    ],
    relatedRules: ["SB Order 09/2026 — Q1 FY27 rates"],
    estimatedReadTime: "30 min",
    difficulty: "Basic",
  },
  {
    id: "dn-pli-rpli",
    syllabusTopic: "PLI & RPLI — Complete Policy Tables and Rules",
    chapter: "Postal Life Insurance",
    manual: "PLI Rules 2011 + User Notes",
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
    keyPoints: [
      "PLI established 1 February 1884 — oldest life insurance in India",
      "PLI Bonus 2025-26: WLA ₹85, EA ₹80, AEA ₹75 per ₹1000 SA",
      "RPLI Bonus 2025-26: WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA",
      "PLI: Age 19-55, SA ₹20K-₹50L, SA in multiples of ₹10,000",
      "RPLI: Age 19-55, SA ₹10K-₹10L, SA in multiples of ₹5,000",
      "Children Policy: main holder age <45, child age 5-20, no premium on holder's death",
      "Loan: WLA after 4yr, EA after 3yr, AEA after 3yr; Children: NO loan",
      "Surrender: WLA after 3yr, EA after 4yr, AEA after 5yr; Children: NO surrender (except after 60 months)",
      "Loan interest: 10% SI half-yearly; Revival: 3 times at 12%",
      "Rebate: 1% for every ₹20,000 of SA",
      "Grace period: 30 days (half-yearly/yearly), 15 days (monthly)",
      "RPLI non-medical: max age 35, max SA ₹25,000",
      "RPLI death claims (non-medical): <1yr=35% SA, 1-2yr=60%, 2-3yr=90%, >3yr=100%",
    ],
    relatedRules: ["PLI Rules 2011; RPLI Rules 2011"],
    estimatedReadTime: "25 min",
    difficulty: "Advanced",
  },
];

export const digitalNotesStats = {
  totalNotes: digitalNotes.length,
  totalChars: digitalNotes.reduce((s, n) => s + n.content.length, 0),
  totalKeyPoints: digitalNotes.reduce((s, n) => s + n.keyPoints.length, 0),
  manuals: [...new Set(digitalNotes.map((n) => n.manual))],
};
