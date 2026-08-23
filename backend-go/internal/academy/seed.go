package academy

import (
	"fmt"

	"github.com/jmoiron/sqlx"
)

// Seed installs the syllabus hierarchy, source metadata, and only source-reviewed
// study records. Raw source PDFs remain outside the repository and are never served.
func Seed(db *sqlx.DB) error {
	tx, err := db.Beginx()
	if err != nil {
		return err
	}
	defer tx.Rollback()

	sources := []SourceDocument{
		{"mts-pm-mg-syllabus", "MTS / Postman / Mail Guard examination syllabus pages", "Department of Posts / user-provided CEPT capture", "syllabus", "https://utilities.cept.gov.in/DOP/", "IMG_8304.png, IMG_8303.png, IMG_8302.png", "Pages 13–15 of the user-provided examination document", "source_declared"},
		{"po-guide-part-i", "Post Office Guide Part I", "Department of Posts", "manual", "https://www.indiapost.gov.in/documents/documents/ManualsGuides/PO_Guide_Part-1.pdf", "POSTOFFICEGUIDEPARTl.pdf", "Corrected up to 1 July 1985; variable rates and conditions require current official sources", "source_verified"},
		{"postal-manual-v", "Postal Manual Volume V", "Department of Posts / user-provided copy", "manual", "", "POSTALMANUALVOLUMEV.pdf", "Fifth Edition; Chapter I Definitions", "source_declared"},
		{"postal-manual-vi-iii", "Postal Manual Volume VI Part III", "Department of Posts / user-provided copy", "manual", "", "POSTALMANUALVOLUMEVIPARTlll.pdf", "Updated copy; PDF distribution headers require origin confirmation before verified extracts", "source_declared"},
		{"postal-manual-vii", "Postal Manual Volume VII", "India Code", "manual", "https://upload.indiacode.nic.in/showfile?actid=AC_CEN_37_95_00001_189806_1523337883021&type=regulation&filename=PM_VOL_7.pdf", "", "Railway Mail Service, Ninth Edition", "source_verified"},
	}
	for _, source := range sources {
		_, err = tx.Exec(`INSERT INTO academy_source_documents (id, title, authority, source_kind, source_url, source_file_name, publication_note, verification_status)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
			ON CONFLICT (id) DO UPDATE SET title=EXCLUDED.title, authority=EXCLUDED.authority, source_kind=EXCLUDED.source_kind, source_url=EXCLUDED.source_url, source_file_name=EXCLUDED.source_file_name, publication_note=EXCLUDED.publication_note, verification_status=EXCLUDED.verification_status, updated_at=CURRENT_TIMESTAMP`,
			source.ID, source.Title, source.Authority, source.SourceKind, source.SourceURL, source.SourceFileName, source.PublicationNote, source.VerificationStatus)
		if err != nil {
			return fmt.Errorf("seed source %s: %w", source.ID, err)
		}
	}

	exams := []Exam{
		{"mts-postman-mail-guard", "MTS_PM_MG", "MTS / Postman / Mail Guard", "Common Paper I; Paper II applies to Postman and Mail Guard", "active", 1},
		{"pa-sa", "PA_SA", "PA / SA", "Postal Assistant / Sorting Assistant", "coming_soon", 2},
		{"ipo", "IPO", "Inspector of Posts", "Inspector of Posts examination", "coming_soon", 3},
	}
	for _, exam := range exams {
		_, err = tx.Exec(`INSERT INTO academy_exams (id, code, title, subtitle, status, sort_order) VALUES ($1,$2,$3,$4,$5,$6)
			ON CONFLICT (id) DO UPDATE SET code=EXCLUDED.code, title=EXCLUDED.title, subtitle=EXCLUDED.subtitle, status=EXCLUDED.status, sort_order=EXCLUDED.sort_order, updated_at=CURRENT_TIMESTAMP`,
			exam.ID, exam.Code, exam.Title, exam.Subtitle, exam.Status, exam.SortOrder)
		if err != nil {
			return fmt.Errorf("seed exam %s: %w", exam.ID, err)
		}
	}

	papers := []Paper{
		{"mts-pm-mg-paper-i", "mts-postman-mail-guard", "PAPER_I", "Paper I — Basic Postal Knowledge and General Awareness", 60, 100, 50, "MTS, Postman and Mail Guard", "ready", 1},
		{"mts-pm-mg-paper-ii", "mts-postman-mail-guard", "PAPER_II", "Paper II — Knowledge of Postal Operations", 30, 50, 25, "Postman and Mail Guard only", "ready", 2},
		{"mts-pm-mg-paper-iii", "mts-postman-mail-guard", "PAPER_III", "Paper III — Knowledge of Local Language", 60, 50, 0, "MTS, Postman and Mail Guard", "requirements_only", 3},
		{"mts-pm-mg-paper-iv", "mts-postman-mail-guard", "PAPER_IV", "Paper IV — Data Entry Skill Test", 15, 25, 0, "Postman and Mail Guard only", "requirements_only", 4},
	}
	for _, paper := range papers {
		_, err = tx.Exec(`INSERT INTO academy_papers (id, exam_id, code, title, duration_minutes, maximum_marks, question_count, eligibility_note, content_status, sort_order)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
			ON CONFLICT (id) DO UPDATE SET title=EXCLUDED.title, duration_minutes=EXCLUDED.duration_minutes, maximum_marks=EXCLUDED.maximum_marks, question_count=EXCLUDED.question_count, eligibility_note=EXCLUDED.eligibility_note, content_status=EXCLUDED.content_status, sort_order=EXCLUDED.sort_order`,
			paper.ID, paper.ExamID, paper.Code, paper.Title, paper.DurationMinutes, paper.MaximumMarks, paper.QuestionCount, paper.EligibilityNote, paper.ContentStatus, paper.SortOrder)
		if err != nil {
			return fmt.Errorf("seed paper %s: %w", paper.ID, err)
		}
	}

	topics := syllabusTopics()
	for _, topic := range topics {
		_, err = tx.Exec(`INSERT INTO academy_syllabus_topics (id, paper_id, section_label, source_document_id, source_label, source_section, source_page_reference, title, syllabus_text, question_allocation, content_status, sort_order)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
			ON CONFLICT (id) DO UPDATE SET section_label=EXCLUDED.section_label, source_document_id=EXCLUDED.source_document_id, source_label=EXCLUDED.source_label, source_section=EXCLUDED.source_section, source_page_reference=EXCLUDED.source_page_reference, title=EXCLUDED.title, syllabus_text=EXCLUDED.syllabus_text, question_allocation=EXCLUDED.question_allocation, content_status=EXCLUDED.content_status, sort_order=EXCLUDED.sort_order, updated_at=CURRENT_TIMESTAMP`,
			topic.ID, topic.PaperID, topic.SectionLabel, topic.SourceDocumentID, topic.SourceLabel, topic.SourceSection, topic.SourcePageReference, topic.Title, topic.SyllabusText, topic.QuestionAllocation, topic.ContentStatus, topic.SortOrder)
		if err != nil {
			return fmt.Errorf("seed topic %s: %w", topic.ID, err)
		}
	}

	for _, material := range studyMaterials() {
		_, err = tx.Exec(`INSERT INTO academy_study_materials (id, topic_id, official_extract, extract_source_reference, extract_page_reference, explanation_en, explanation_hi, explanation_hinglish, learning_objective, key_definitions, example_text, exam_focus, quick_revision, teaching_aid_label, teaching_aid_text, verification_status, content_version)
			VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
			ON CONFLICT (topic_id) DO UPDATE SET official_extract=EXCLUDED.official_extract, extract_source_reference=EXCLUDED.extract_source_reference, extract_page_reference=EXCLUDED.extract_page_reference, explanation_en=EXCLUDED.explanation_en, explanation_hi=EXCLUDED.explanation_hi, explanation_hinglish=EXCLUDED.explanation_hinglish, learning_objective=EXCLUDED.learning_objective, key_definitions=EXCLUDED.key_definitions, example_text=EXCLUDED.example_text, exam_focus=EXCLUDED.exam_focus, quick_revision=EXCLUDED.quick_revision, teaching_aid_label=EXCLUDED.teaching_aid_label, teaching_aid_text=EXCLUDED.teaching_aid_text, verification_status=EXCLUDED.verification_status, content_version=EXCLUDED.content_version, updated_at=CURRENT_TIMESTAMP`,
			material.ID, material.TopicID, material.OfficialExtract, material.ExtractSourceReference, material.ExtractPageReference, material.ExplanationEN, material.ExplanationHI, material.ExplanationHinglish, material.LearningObjective, material.KeyDefinitions, material.ExampleText, material.ExamFocus, material.QuickRevision, material.TeachingAidLabel, material.TeachingAidText, material.VerificationStatus, material.ContentVersion)
		if err != nil {
			return fmt.Errorf("seed study material %s: %w", material.ID, err)
		}
	}
	return tx.Commit()
}

func studyMaterials() []StudyMaterial {
	return []StudyMaterial{
		{
			ID: "material-p1-organisation-v1", TopicID: "p1-organisation",
			OfficialExtract: `1. Control – The Postal Department is under the administrative control of the Director General of Posts, New Delhi. The DG also functions as the Chairman of the Postal Board and Secretary of the Deptt. of Posts. For purposes of administration, the entire country has been divided into sixteen Postal Circles under a postmaster general as shown below:

(ii) In each Circle there are a number of Postal Divisions under the charge of Senior Superintendents or Superintendents of Post Offices who directly control the working of all the Post Offices under their jurisdiction.

2. Types of Offices – Post Offices are divided into three classes.
(a) Head Post Offices.
(b) Sub-Post Offices including E.D. Sub-Offices, and
(c) E.D. Branch Post Offices.

The first two classes of offices normally transact all types of postal business. Facilities are generally provided at Branch Post Offices for the main items of postal work like delivery and dispatch of mails, booking of registered articles and parcels, accepting SB deposits and effecting SB withdrawals, and issue and payment of money orders, though in a restricted manner.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, Clauses 1–2", ExtractPageReference: "Uploaded PDF pages 17–18; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "For this syllabus topic, first remember the structural chain in the source: central postal administration → Postal Circle → Postal Division → Post Office. Then separate office types: Head Post Office, Sub-Post Office, and E.D. Branch Post Office. The source distinguishes the ordinary range of work at a Branch Post Office from the wider range normally handled by the first two classes.",
			ExplanationHinglish: "Is chapter ko ratne ke bajay ek chain ki tarah samjho: upar central postal administration, uske neeche Postal Circle, phir Postal Division, aur phir individual Post Offices. Office-type question mein teen names ko exact order mein yaad rakho: Head Post Office, Sub-Post Office, aur E.D. Branch Post Office. Source ke hisaab se Branch Post Office basic postal work restricted manner mein karta hai; isliye usse HPO/SO ke equal full-service office mat maan lena.",
			LearningObjective:   "Identify the administrative levels stated in the source and correctly distinguish the three office classes named in Clause 2.",
			KeyDefinitions:      "Head Post Office (HPO): one of the three office classes named in Clause 2.\nSub-Post Office (SO): one of the three office classes named in Clause 2.\nE.D. Branch Post Office: one of the three office classes named in Clause 2; the source describes its main postal work as restricted.",
			ExampleText:         "Practice distinction: if a question asks which class is described as providing main postal work in a restricted manner, select E.D. Branch Post Office from the three Clause 2 classes.",
			ExamFocus:           "Do not convert this historical guide text into a statement about today’s Circle count, current titles, facilities, or organisational chart. For the examination topic, answer only what the cited Clause 1–2 text states.",
			QuickRevision:       "Clause 1: administration and Postal Circles / Divisions. Clause 2: HPO, SO, E.D. Branch Post Office. Branch Post Office: restricted main postal work.",
			TeachingAidLabel:    "Concept map — source hierarchy", TeachingAidText: "Historical source map: central postal administration → Postal Circle → Postal Division → Post Offices. Office classes: HPO | SO | E.D. Branch Post Office.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-business-hours-v1", TopicID: "p1-business-hours",
			OfficialExtract: `5. Normal week days. – (i) At every Post Office and RMS Office, the hours during which business is transacted with the public and the times at which mails are delivered and dispatched are conspicuously notified. The public business hours are fixed with regard to local convenience and the arrival and departure timings of the mails and all work at the Post Office counters is stopped precisely at the latest hours fixed.

(ii) Post Offices in charge of extra-departmental agents are kept open for a maximum period of five hours only.

(iii) Arrangements have been made in most stationery RMS offices for the booking of registered articles of letter mail, RD articles and the sale of postage stamps and stationery. The hours during which these services will be available are notified at each office.

(iv) Facilities are provided at all important offices for the posting of correspondence and for the booking of registered letters for a limited period beyond the normal scheduled hours on payment of a late fee.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, Clause 5", ExtractPageReference: "Uploaded PDF pages 19–20; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "The exam concept is not a fixed national timetable. Clause 5 says that public business hours and mail timings are notified at the concerned office, are fixed with local convenience and mail movement in mind, and that counter work stops at the notified latest hour. Read the clause as a rule about notification and local scheduling, not as proof of any current opening time or late-fee arrangement.",
			ExplanationHinglish: "Isme ek fixed all-India timing yaad nahi karni hai. Main point yeh hai ki public business hours aur mail delivery/dispatch timings concerned Post Office ya RMS Office mein notify hote hain. Timing local convenience aur mail arrival-departure se linked hoti hai. Counter ka kaam notified last time par stop hota hai. Aaj ka exact timing ya late fee iss historical Guide se nahi lena hai—current office notice ya official website se hi verify hoga.",
			LearningObjective:   "Explain why Clause 5 requires local notification of business and mail timings, and distinguish this historical rule from a current office-hours notice.",
			KeyDefinitions:      "Public business hours: hours during which business is transacted with the public, as notified at the office.\nLatest hour fixed: the notified point at which counter work stops.\nRMS Office: a Railway Mail Service office named in the clause.",
			ExampleText:         "Practice distinction: a question asking where the relevant public hours and mail timings are made known should be answered from the clause’s rule of conspicuous notification at the concerned Post Office or RMS Office—not by guessing a universal time.",
			ExamFocus:           "Do not state any historic late-fee rate, specific service hours, or today’s business hours as current information. Clause 5 is used here only for the source-mapped examination concept.",
			QuickRevision:       "Clause 5: office/RMS timings are notified; local convenience plus mail movement matter; counter work stops at the notified latest hour; do not infer a current national timetable.",
			TeachingAidLabel:    "Decision cue — timing question", TeachingAidText: "Asked about current opening hours? Check the current office notice / India Post official source. Asked about the syllabus clause? Remember: notified locally at the concerned Post Office or RMS Office.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
		{
			ID: "material-p1-definitions-v1", TopicID: "p1-definitions",
			OfficialExtract: `1. Postmaster-General. – The expression ‘Postmaster-General’ means a Principal Chief Postmaster-General, Chief Postmaster-General, Regional Postmaster General, or a Director of Postal Services and includes any other officer exercising the powers of the Principal Chief Postmaster-General, Chief Postmaster-General or Regional Postmaster-General.

2. Railway Mail Service. – The expression Railway Mail Service means the service responsible for the carriage of mails by rail, road, river and air and for the collection and distribution of mails received from Post Offices by Mail Offices and sections.

4. Superintendent. – Superintendent of Post Offices is the Chief Officer in charge of a Postal Division and Superintendent of RMS is the Officer holding a similar position of a RMS Division.

5. Head Office. – A Head Office is the main office of a group Post Offices consisting of itself and a number of small offices called sub and branch offices which have been placed under its Accounts jurisdiction. It is the main office of account for itself and for all the sub and branch offices within the group.

7. Sub-Office. – (1) A sub-office is Post Office subordinate to and in account with a Head Office and its monetary transaction are incorporated in the accounts of the latter office.

8. Branch Office. – (1) A Branch Office is a Post Office of lower status than a sub-office. It is in direct account with a Head or sub-office which is termed its accounts office and its monetary transactions are incorporated in the accounts of the latter office.`,
			ExtractSourceReference: "Postal Manual Volume V, Chapter I — Definitions, Rules 1, 2, 4, 5, 7 and 8", ExtractPageReference: "Uploaded PDF pages 6–9; user-provided copy, source origin confirmation pending",
			ExplanationEN:       "This lesson groups related definitions rather than treating them as isolated words. Rules 1 and 4 name levels of administrative responsibility. Rule 2 explains RMS as the mail-carriage and mail-distribution service. Rules 5, 7 and 8 distinguish a Head Office, Sub-Office and Branch Office through their stated account relationships. Use the exact rule text for exam recall, and do not turn these historical definitions into a claim about current organisational design without a current official source.",
			ExplanationHinglish: "Definitions ko sirf word-by-word yaad mat karo. Is set mein do ideas hain: pehla administration aur RMS role; doosra account relationship of HPO, SO aur BO. HPO group ka main accounts office hota hai. SO Head Office ke under aur account mein hota hai. BO, SO se lower status ka hota hai aur Head/SO accounts office se direct account mein hota hai. Exam mein HPO–SO–BO ki accounting relationship ko mix nahi karna.",
			LearningObjective:   "Recall the manual’s definitions for Postmaster-General, RMS, Superintendent, Head Office, Sub-Office and Branch Office, while separating administrative responsibility from accounts relationship.",
			KeyDefinitions:      "RMS: carriage of mails by rail, road, river and air, plus collection and distribution through Mail Offices and sections.\nHead Office: main office of the stated group and main office of account.\nSub-Office: subordinate to and in account with a Head Office.\nBranch Office: lower status than a Sub-Office and in direct account with its stated accounts office.",
			ExampleText:         "Practice distinction: if a question asks which office is described as the main office of account for a group, identify Head Office. If it asks which is subordinate to and in account with a Head Office, identify Sub-Office.",
			ExamFocus:           "This manual copy is stored as source-declared, not independently source-verified. Use the record for syllabus study with its visible status; do not cite it as a current service or organisational policy.",
			QuickRevision:       "Manual V: RMS = carriage plus collection/distribution. HPO = main office of account. SO = subordinate to and in account with HPO. BO = lower than SO, direct account with its accounts office.",
			TeachingAidLabel:    "Account relationship map", TeachingAidText: "Exam cue: Head Office → Sub-Office → Branch Office. Read the rule wording carefully: the relevant distinction here is the accounts relationship, not an assumption about every service currently available.",
			VerificationStatus: "source_declared", ContentVersion: 1,
		},
		{
			ID: "material-p2-head-postman-v1", TopicID: "p2-head-postman",
			OfficialExtract: `86. Head Postmen. – (1) In the larger offices, there are usually one or more postmen designated head postmen who are entrusted with the duty of conveying money to and from the treasury, sub-treasury or Bank or town S.Os. Head postmen may also be required to take out for delivery articles that have been returned by other postmen as unclaimed or refused and to take up the work of any postman who may be temporarily absent.

(2) For the sake of greater security, a head postman may be ordered by the postmaster to accompany a postman to whom several insured articles or e-money orders of considerable aggregate value have been made over for delivery or payment.

(3) Head postmen may be employed to make enquiries into minor complaints, verify payment of e-money orders and test the work of postmen and letter-box attendants when they can be spared for such a purpose.

89. Postman's book. – (1) Every postman must keep a book in Form Ms. 27, in which, before proceeding on his beat, he should enter particulars of the e-money orders and other articles entrusted to him for payment or delivery.`,
			ExtractSourceReference: "Postal Manual Volume VI Part III, Rules 86 and 89", ExtractPageReference: "Uploaded PDF pages 51–52; user-provided copy with third-party distribution headers, source-origin confirmation pending",
			ExplanationEN:       "Rule 86 gives the Head Postman an operational support and control role in larger offices: specified money conveyance, helping with returned or unattended work, additional security accompaniment when ordered, limited enquiries, verification of e-money-order payment, and work testing. Rule 89 adds a documentation habit: the Postman’s Book records entrusted articles and e-money orders before the beat starts. Learn each responsibility from the rule; do not infer an unmentioned authority or current workflow from it.",
			ExplanationHinglish: "Head Postman ko sirf senior delivery staff samajhkar answer mat dena. Rule 86 mein specific kaam diye hain—certain money conveyance, unclaimed/refused returned articles ka delivery support, absent postman ka work, order par security accompaniment, minor complaint enquiry, e-MO payment verification aur work testing. Rule 89 ka key point: beat start hone se pehle entrusted articles aur e-MO details Postman’s Book mein enter hoti hain. Rule mein jo nahi likha, woh assume nahi karna.",
			LearningObjective:   "List the cited Rule 86 Head Postman functions and explain the pre-beat recording purpose of the cited Rule 89 Postman’s Book text.",
			KeyDefinitions:      "Head Postman: the designated postman described in Rule 86 for the listed duties in larger offices.\nPostman’s Book: Form Ms. 27, in which Rule 89 requires particulars of entrusted e-money orders and other articles before the beat.\nBeat: the delivery round referenced by Rule 89.",
			ExampleText:         "Practice distinction: a question asks what must be done before proceeding on the beat under the cited Rule 89. The answer is to enter the particulars of entrusted e-money orders and other articles in the Postman’s Book—not to guess a new digital process.",
			ExamFocus:           "The uploaded Manual VI copy carries third-party distribution headers and is marked source-declared. No figure, rate, current authority, or modern process should be inferred from it without an independently verified current Department of Posts source.",
			QuickRevision:       "Rule 86: Head Postman support, security, enquiry, verification, testing. Rule 89: before the beat, record entrusted e-MOs and articles in Form Ms. 27.",
			TeachingAidLabel:    "Beat-start checklist", TeachingAidText: "Before beat: Postman’s Book → record entrusted e-MOs / articles. Operational support: Head Postman duties only as listed in Rule 86.",
			VerificationStatus: "source_declared", ContentVersion: 1,
		},
		{
			ID: "material-p1-postage-stamps-v1", TopicID: "p1-postage-stamps",
			OfficialExtract: `9. Desirability of prepayment of postage – It is the endeavour of the Post Office to forward by the earliest possible mail and effect delivery as expeditiously as possible of all fully prepaid postal articles. Unpaid articles or articles on which the postage is not fully prepaid are not afforded any greater security in transmission over other unregistered mail. On the other hand, such articles are liable to detention for the purpose of taxing the postage due on them.

10. Postage Stamps and Stationery. – (i) Payment of postage is normally to be effected by means of postage stamps issued by the Indian Post Office under the authority of the Govt. of India. The Post Office issues, also, certain items of stationery like envelopes, inland letter cards, postcards with the value of the requisite stamps embossed on them. If the postage required on such embossed postal stationery is more than the value of the stamp printed on the article, the difference can be made good by affixing additional postage stamps of the requisite value.

(iii) Postage charges can, also, be paid by means of a proper impression or impressions of a franking machine or in certain cases in cash as indicated in Clauses 11 and 12 respectively.`,
			ExtractSourceReference: "Post Office Guide Part I, Section I — General, Clauses 9–10", ExtractPageReference: "Uploaded PDF pages 21–22; source text historically corrected up to 1 July 1985",
			ExplanationEN:       "The syllabus point tests the source’s concepts of prepayment and permitted payment media, not any historic amount. Clause 9 contrasts a fully prepaid article with an unpaid or insufficiently prepaid one. Clause 10 describes ordinary stamps, embossed postal stationery, additional stamps for a difference, franking impressions, and limited cash cases. Treat every present-day rate, fee, eligibility condition, and product availability as a separate current-source question.",
			ExplanationHinglish: "Yahan exam point amount ya rate nahi hai. Pehle samjho: fully prepaid article ka meaning required postage pehle se complete hona. Embossed stationery par stamp value printed hoti hai; agar required postage usse zyada ho, source ke example mein difference additional stamps se make good kiya jata hai. Franking machine bhi source mein payment medium ke roop mein named hai. Lekin aaj ka rate, current stationery, ya cash facility iss old Guide se confirm nahi hoti.",
			LearningObjective:   "Distinguish prepayment, embossed postal stationery, additional postage stamps, and franking as concepts named in Clauses 9–10 without treating historical conditions as current public-service advice.",
			KeyDefinitions:      "Fully prepaid postal article: the term used in Clause 9.\nEmbossed postal stationery: stationery with the value of requisite stamps embossed on it, as described in Clause 10.\nFranking machine: named in Clause 10 as a payment medium through a proper impression.",
			ExampleText:         "Practice distinction: if the question asks how the source says a difference on embossed postal stationery can be made good, answer: by affixing additional postage stamps of the requisite value. Do not insert a current rate.",
			ExamFocus:           "Never answer a current postage-rate or service-condition query with this extract. Direct users to the latest official India Post / Government source for current rates, eligibility, availability, or procedures.",
			QuickRevision:       "Clause 9: prepayment concept. Clause 10: stamps, embossed stationery, additional stamps for difference, franking; no current-rate inference.",
			TeachingAidLabel:    "Payment-method distinction", TeachingAidText: "Syllabus recall: normal stamps | embossed stationery + additional stamps if required | franking impression | limited cash cases in cited clauses. Current details require a current official source.",
			VerificationStatus: "historical_source_verified", ContentVersion: 1,
		},
	}
}

func syllabusTopics() []Topic {
	const p1 = "mts-pm-mg-paper-i"
	const p2 = "mts-pm-mg-paper-ii"
	return []Topic{
		{"p1-organisation", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 1–4", "PDF pages 17 onwards", "Organisation of the Department and Type of Post Offices", "Organisation of the Department; Type of Post Offices", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 1},
		{"p1-business-hours", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 5–8", "PDF page 19 onwards", "Business Hours", "Business Hours", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 2},
		{"p1-postage-stamps", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 9–14", "PDF page 21 onwards", "Payment of Postage, Stamps and Stationery", "Payment of postage, stamps and stationery", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 3},
		{"p1-posting-rules", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 15–25", "PDF page 25 onwards", "Packing, Sealing, Posting and Affixing Postage Stamps", "General rules as to packing, sealing and posting; manner of affixing postage stamps", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 4},
		{"p1-address", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 26–31", "PDF page 47 onwards", "Methods of Address", "Methods of address", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 5},
		{"p1-boxes-bags", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section I, Clauses 55–56", "PDF pages 57 and 62", "Post Boxes and Post Bags", "Post boxes and Post bags", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 6},
		{"p1-letterbox-peon", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Syllabus topic; exact current source section pending", "", "Duties of Letter Box Peon", "Duties of Letter Box peon", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 7},
		{"p1-official-articles", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section III, Clauses 198–208", "PDF page 167 onwards", "Official Postal Articles", "Official postal articles", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 8},
		{"p1-prohibited-articles", p1, "Part A — Basic Postal Knowledge", "po-guide-part-i", "Post Office Guide Part I", "Section IV, Clauses 209–214", "PDF page 169 onwards", "Prohibited Postal Articles", "Prohibited postal articles", "Part A: 23 questions from Post Office Guide Part I", "source_mapped", 9},
		{"p1-products-services", p1, "Part A — Basic Postal Knowledge", "", "India Post official products and services", "Current first-party service pages required", "", "Products and Services", "Mails, Banking and Remittances, Insurance, Stamps and Business", "Part A: 23 questions from Post Office Guide Part I", "awaiting_current_source", 10},
		{"p1-definitions", p1, "Part A — Basic Postal Knowledge", "postal-manual-v", "Postal Manual Volume V", "Chapter I, Rules 1–57", "PDF page 6 onwards", "Definitions", "Definitions", "Part A: 7 questions from Postal Manual Volume V", "source_mapped", 11},
		{"p1-general-awareness", p1, "Part B — General Awareness / Knowledge", "mts-pm-mg-syllabus", "Uploaded syllabus", "Paper I Part B", "Syllabus page 13", "General Awareness / Knowledge", "Indian Geography; Civics; General knowledge; Indian culture and freedom struggle; Ethics and morale study", "10 questions", "syllabus_only", 12},
		{"p1-basic-arithmetic", p1, "Part B — Basic Arithmetic", "mts-pm-mg-syllabus", "Uploaded syllabus", "Paper I Part B", "Syllabus page 13", "Basic Arithmetic", "BODMAS; Percentage; Profit and loss; Simple interest; Average; Time and work; Time and distance; Unitary method", "10 questions", "syllabus_only", 13},
		{"p2-delivery-mails", p2, "Post Office Guide Part I", "po-guide-part-i", "Post Office Guide Part I", "Section I, Delivery Clauses 35–50", "PDF page 53 onwards", "Delivery and Customer-Facing Postal Operations", "Delivery of mails; Refusal of article; Payment of e-Money Order; Redirection; Instructions regarding address change; Articles addressed to deceased person; Liability to detention of certain mails; Facilities provided by Postman in rural areas", "5 questions", "source_mapped", 1},
		{"p2-head-postman", p2, "Postal Manual Volume VI — Part III", "postal-manual-vi-iii", "Postal Manual Volume VI Part III", "Rules 86–120", "PDF pages 51–66", "Head Postman and Postman Operations", "Head Postman; Knowledge of Postal Business; Supply of forms to be carried out; Sale of stamps; Postman's Book; Address to be noted on Postal Articles; Damaged articles to be noticed; Receipts for articles issued for delivery; Book of receipts for intimations and notices delivery; Instruction for delivery; Realization of postage before delivery; Receipts of addresses for registered articles; Delivery to illiterate addressees and Pardanashin women; Delivery of insured articles addressed to minors; Payment of e-Money Orders; e-Money Orders addressed to minors; Payment of e-MO and delivery of registered letters to lunatics; Duties of Village Postman", "10 questions", "source_mapped", 2},
		{"p2-rms-mail-guard", p2, "Postal Manual Volume VII", "postal-manual-vii", "Postal Manual Volume VII", "Chapters 1–8; rule-level extraction pending", "Official India Code PDF", "RMS and Mail Guard Operations", "Stamps and Seals; Portfolio and its contents; Stationery; Preparation of daily report; Mail Abstract; Exchange of Mails; Cage TB; Disposal of Mails addressed to a section or a mail office; Closing of transit bags; Duties and responsibilities of Mail Guard/Agent; Final duties before quitting Van or office; ‘A’ order and ‘B’ order", "10 questions", "source_mapped", 3},
	}
}
