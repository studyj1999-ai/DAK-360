package knowledge

// Chapter 3: Registration of Articles
// Sources: PO Guide Part I (Clauses 67-82)
func loadChapter03(s *Store) {
	s.Chapters["ch-03"] = &Chapter{
		ID: "ch-03-registration-of-articles", ExamCode: "MTS", Paper: "Paper I",
		Subject: "PO Guide Part I", SyllabusTopic: "Registration of Articles",
		ChapterNumber:       3,
		BeginnerExplanation: "Registration is like buying a tracking number for your postal article. When you send an ordinary letter, you drop it in the letter box and hope it arrives -- there is no proof you sent it. When you register a letter, the post office records it in a register, gives you a receipt with a number, and every person who handles it must sign for it. If it gets lost, you can trace where it was last seen. Registration provides security, traceability, and proof of delivery. It costs a small fee (Rs 21 for letters as of 2025) but gives you peace of mind. Not all articles can be registered -- for example, an ordinary postcard cannot be registered because it is already prepaid and designed for simple communication.",
		WhyThisTopicExists:  "The registration system exists to protect valuable mail. In a country where millions of articles are handled daily, some will inevitably go missing. Registration creates a chain of custody: every handler signs, every office records the article in its register, and the sender gets proof of posting. This system, designed in the 19th century, is the precursor to modern barcode tracking. For postal staff, understanding registration is essential because registered articles require specific handling: they must be kept in a locked place, entered in the registration register, and personally handed to the next handler or the addressee.",
		RealPostalExample:   "Priya wants to send her original degree certificate to a university for verification. She takes it to the post office counter, fills out the registration form, pays Rs 21 registration fee + postage. The clerk gives her receipt No. RN 123456789. At the back office, the clerk enters this number in the registration register, places the article in the registered mail bag, and the bag is sealed. At every sorting office along the way, the registered bag is opened under supervision, each article is checked against the list, and re-bagged. At the destination, the postman delivers it personally to the addressee against signature. If Priya's certificate goes missing, she can track it using receipt number RN 123456789 and the post office will be liable for compensation.",
		VisualWorkflow: []string{
			"Sender takes article to counter, fills registration form, pays registration fee + postage",
			"Clerk issues receipt with registration number (e.g., RN 123456789)",
			"Clerk enters article in registration register, affixes registration label, seals in registered bag",
			"Registered bag travels through RMS with enhanced security (locked, supervised handling)",
			"At each sorting office, bag is opened under supervision, articles verified against list, re-bagged",
			"At destination delivery office, postman delivers personally against signature/thumb impression",
			"If addressee absent, intimation slip (Form MS-3) left, article retained 7 days, then returned",
		},
		DetailedExplanation: "Registration provides a system of accountability for valuable postal articles. Any article (letter, parcel, book packet) can be registered except: postcards, unregistered newspapers, and articles specifically exempted by the Director General.\n\nPROCEDURE (Clauses 67-72):\n1. The sender presents the article at the post office counter and fills out a registration form.\n2. The clerk accepts the article, affixes a registration label bearing a unique number, and enters it in the Registration Register.\n3. The sender pays: postage + registration fee (Rs 21 for letters, Rs 31 for parcels, as of 2025 rates).\n4. The sender receives a receipt bearing the registration number. This receipt is the proof of posting.\n5. The article is placed in a registered mail bag which is sealed and dispatched.\n\nCHAIN OF CUSTODY:\n- At every office that handles the registered bag, it is opened under the supervision of the Postmaster or an authorized officer.\n- Each registered article is checked against the list (mail abstract) and re-packed.\n- The receiving office signs the mail abstract as acknowledgment.\n- This creates an unbroken chain: if the article is lost, the post office can identify exactly where the chain broke.\n\nDELIVERY (Clauses 72-82):\n- Registered articles must be delivered personally to the addressee or authorized agent (Clause 36).\n- Delivery is against signature or thumb impression on the delivery receipt.\n- If the addressee is absent, an intimation slip (Form MS-3 or delivery intimation card) is left at the address.\n- The article is retained at the post office for 7 days. After 7 days, it is returned to sender as 'Unclaimed' (Clause 74-76).\n- If the addressee refuses delivery, it is returned with 'Refused' endorsement (Clause 50).\n\nCOMPENSATION:\n- If a registered article is lost in transit, the sender can claim compensation up to a prescribed amount (Rs 100 for letters, actual value for parcels with declaration).\n- A claim must be filed within 1 year of posting (within 6 months for speed post).\n- The Postmaster General of the Circle where the loss occurred decides the claim.\n\nIMPORTANT: Registration does NOT mean insurance. Registration provides a fixed compensation. For higher value, use insured post.",
		ImportantRules: []ImportantRule{
			{RuleNumber: "Clause 67", RuleText: "Any postal article may be registered at the post office of posting on payment of the prescribed registration fee.", PlainExplanation: "Registration is optional for most articles (you choose to register). But it is compulsory for parcels > 4 kg, insured articles, and customs parcels.", Source: "PO Guide Part I, Clause 67"},
			{RuleNumber: "Clause 72", RuleText: "Every registered article shall be recorded in a registration register at the office of posting and at every office through which it passes.", PlainExplanation: "Every office that handles a registered article must enter it in their register. This creates the chain of custody.", Source: "PO Guide Part I, Clause 72"},
			{RuleNumber: "Clause 36", RuleText: "Registered articles shall be delivered personally to the addressee or his authorized agent against signature.", PlainExplanation: "No dropping in letter box. Registered = hand to hand, with signature or thumb impression.", Source: "PO Guide Part I, Clause 36"},
			{RuleNumber: "Clause 74-76", RuleText: "If the addressee is absent, an intimation slip shall be left. The article shall be retained for 7 days and then returned as unclaimed.", PlainExplanation: "7-day retention rule. If not collected in 7 days = returned to sender marked 'Unclaimed'.", Source: "PO Guide Part I, Clauses 74-76"},
		},
		ExamFocus: []string{"Registration procedure: counter, form, fee, receipt, register, sealed bag", "Chain of custody: every office records, every handler signs", "Delivery: personal, signature/thumb impression, 7-day retention", "Compensation: fixed for registered, higher for insured", "Registration fee current rates", "Cannot register: postcards, unregistered newspapers"},
		PYQs: []PYQ{
			{Year: 2024, ExamCode: "MTS", Question: "A registered article is retained at the post office for how many days if the addressee is absent?", Answer: "7 days", Explanation: "Clauses 74-76: article retained 7 days, then returned as 'Unclaimed'."},
		},
		MemoryTricks:      []string{"Registration = Receipt + Record + Responsibility. You get a receipt, every office records it, and the post office is responsible.", "7 days = max retention for absent addressee. Then 'Unclaimed'.", "Registration = fixed compensation. Insurance = declared value compensation. Different things."},
		OneMinuteRevision: "Registration = paying extra fee to get a receipt number and chain of custody. Any article can be registered except postcards and exempted items. Sender gets receipt, article recorded in register at every office, delivered personally against signature. If addressee absent: 7 days retention then returned. Lost registered letter: up to Rs 100 compensation. For higher value, use insured post.",
	}
}

// Chapter 4: Payment of Postage
// Sources: PO Guide Part I (Clauses 4, 7-12)
func loadChapter04(s *Store) {
	s.Chapters["ch-04"] = &Chapter{
		ID: "ch-04-postage-payment-methods", ExamCode: "MTS", Paper: "Paper I",
		Subject: "PO Guide Part I", SyllabusTopic: "Payment of Postage, Stamps and Stationery",
		ChapterNumber:       4,
		BeginnerExplanation: "Every postal article needs postage paid before it can be sent. There are four ways to pay: (1) Postage Stamps -- the most common, buy stamps, stick them on the article. (2) Impressed Postage Stamps -- pre-printed envelopes and postcards where postage is already printed. (3) Franking Machine -- businesses print their own postage amount directly on the envelope using a licensed machine. (4) Cash -- only for bulk articles (500+), with prior arrangement. Stamps must be affixed at the right-hand top corner. Used or defaced stamps are NOT valid -- reusing stamps is a postal offence punishable under the Post Office Act.",
		WhyThisTopicExists:  "Postage is the revenue of the postal department. Without proper postage collection, the system cannot sustain itself. The rules exist to prevent fraud: if you could reuse stamps, nobody would buy new ones. If franking machines were unregulated, businesses could print any amount. The four payment methods exist to serve different user groups: common citizens use stamps, businesses use franking machines, and the government itself uses impressed stationery.",
		RealPostalExample:   "A small shopkeeper sends 50 letters every month. He buys a Rs 5 stamp book and sticks one on each envelope. But a company sending 5000 bills monthly uses a franking machine licensed by the PMG. The machine prints 'Rs 5' directly on each envelope. The company's staff bring all 5000 franked envelopes to the post office counter for verification before dispatch -- they cannot drop franked articles in a letter box.",
		VisualWorkflow: []string{
			"Stamps: buy from counter, affix at top-right corner, drop in letter box",
			"Franking: licensed machine prints amount on envelope, must hand at counter for verification",
			"Impressed: pre-printed envelopes/postcards, postage already included in price",
			"Cash: only for 500+ articles with prior arrangement, pay at counter in lump sum",
		},
		DetailedExplanation: "POSTAGE STAMPS (Clause 7-9): Postage stamps are the commonest mode. Stamps must be affixed at the right-hand top corner of the address side. If the postage is insufficient (short-paid), the deficiency is collected from the addressee before delivery, plus a surcharge (Clause 12). Used, defaced, or torn stamps are NOT recognized as valid payment. Reusing a cancelled stamp is a criminal offence under Section 53 of the Post Office Act, 1898.\n\nFRANKING MACHINE (Clause 10-11): A franking machine is a device licensed by the Head of the Division (with DG's approval) that prints the postage amount directly on an article. One license die impression per article (to identify the machine), but multiple value die impressions allowed (to print the amount). Franked articles MUST be handed at the post office counter for verification -- they CANNOT be posted in a letter box. The post office verifies the franking impression, checks the license number, and only then accepts the article.\n\nIMPRESSED POSTAGE STAMPS (Clause 8): These are pre-printed on postal stationery like aerogrammes, inland letter cards, and competition postcards. The postage is included in the purchase price. No additional stamp needed.\n\nCASH PAYMENT (Clause 12): Only allowed for 500 or more articles of the same kind posted at once, with prior arrangement with the post office. The sender pays the total postage in cash at the counter and gets a certificate of posting.\n\nSHORT-PAID ARTICLES: If an article bears insufficient postage, the deficiency is collected from the addressee at double the deficiency rate (surcharge). If the addressee refuses to pay, the article is returned to sender marked 'Short Paid'.",
		ImportantRules: []ImportantRule{
			{RuleNumber: "Clause 7", RuleText: "Stamps must be affixed at the right-hand top corner of the address side.", PlainExplanation: "Always top-right. Not bottom-left, not back side, not middle.", Source: "PO Guide Part I, Clause 7"},
			{RuleNumber: "Clause 10-11", RuleText: "Franking machine articles must be handed at the counter, not posted in letter boxes.", PlainExplanation: "Franked = counter only. The post office must verify the impression before accepting.", Source: "PO Guide Part I, Clauses 10-11"},
			{RuleNumber: "Section 53, Post Office Act", RuleText: "Reusing a cancelled postage stamp is an offence.", PlainExplanation: "Used stamp = dead stamp. Reusing it = criminal offence. Even trying is punishable.", Source: "Post Office Act, 1898, Section 53"},
			{RuleNumber: "Clause 12", RuleText: "Deficiency in postage is collected from the addressee at double the deficiency rate.", PlainExplanation: "Short-paid = addressee pays 2x the shortage. If refused, returned to sender.", Source: "PO Guide Part I, Clause 12"},
		},
		ExamFocus: []string{"Four payment modes: Stamps, Franking, Impressed, Cash (500+ only)", "Stamp position: right-hand top corner", "Franking: counter only, DG-licensed firm, one license die", "Used stamp = NOT valid, reusing = offence", "Short-paid = double deficiency collected from addressee", "Cash mode: 500+ articles, prior arrangement"},
		PYQs: []PYQ{
			{Year: 2025, ExamCode: "MTS", Question: "A used postage stamp is:", Answer: "NOT recognized as payment", Explanation: "Used or defaced stamps are NOT recognized as payment. Reusing is a postal offence under Section 53."},
			{Year: 2025, ExamCode: "MTS", Question: "Articles franked by franking machine must be:", Answer: "Handed at the counter", Explanation: "Franked articles must be handed at the counter for verification, not posted in letter boxes."},
		},
		MemoryTricks:      []string{"4 modes: Stamps (common), Franking (business), Impressed (pre-printed), Cash (500+ bulk).", "Stamps: top-right corner. Franked: counter only. Used stamp = dead = offence.", "Short-paid = 2x penalty on addressee. Better to over-stamp than under-stamp."},
		OneMinuteRevision: "Four postage payment methods: Stamps (top-right corner), Franking Machine (licensed, counter only), Impressed Stationery (pre-printed), Cash (500+ articles only). Used stamps = invalid, reusing = offence. Short-paid = 2x deficiency collected from addressee. Franking: one license die per article, multiple value dies.",
	}
}

// Chapter 5: Conditions for Transmission (Packing, Sealing, Posting)
// Sources: PO Guide Part I (Clauses 20-34, 171)
func loadChapter05(s *Store) {
	s.Chapters["ch-05"] = &Chapter{
		ID: "ch-05-conditions-for-transmission", ExamCode: "MTS", Paper: "Paper I",
		Subject: "PO Guide Part I", SyllabusTopic: "Packing, Sealing, Posting and Conditions for Transmission",
		ChapterNumber:       5,
		BeginnerExplanation: "Before you post anything, it must be properly packed and sealed. A torn envelope can cause the contents to fall out during sorting. An unsealed parcel can be tampered with. The post office can refuse to accept any article that is not properly packed. Do not use sealing wax on unregistered letters because it jams the sorting machines. Do not write anything on the address side except the address and stamps. Do not use paper clips or staples that can snag on other articles in the mail bag. For parcels, use strong packaging and tie securely with string. For registered articles, the packing must allow the registration label to be affixed clearly.",
		WhyThisTopicExists:  "India Post processes over 80 crore articles every month. These travel through sorting machines, mail bags, railway coaches, and delivery bags. If articles are not packed properly, they damage other articles, jam machines, and cause losses. The packing rules exist to protect both the sender's contents and the postal system's efficiency. A single leaking parcel can damage hundreds of letters in the same bag.",
		RealPostalExample:   "A jeweller sends gold jewelry by registered insured parcel. He packs it in a wooden box with cotton padding, seals it with wax, wraps in brown paper, addresses it clearly, affixes stamps and the registration label. At the counter, the clerk checks the packing, weighs the parcel, accepts the insurance declaration, and issues a receipt. Had the jeweller used a flimsy paper bag, the post office would refuse to accept it.",
		VisualWorkflow: []string{
			"Step 1: Pack contents securely (strong envelope for letters, box+padding for parcels)",
			"Step 2: Seal properly (gum for letters, wax/string for parcels -- no sealing wax on unregistered letters)",
			"Step 3: Write address clearly on the address side (no decorations, no stickers over address)",
			"Step 4: Affix stamps at top-right corner",
			"Step 5: For registered/insured: take to counter, fill form, get receipt",
			"Step 6: Drop in letter box (ordinary) or hand at counter (registered/franked/insured/parcel)",
		},
		DetailedExplanation: "PACKING RULES (Clauses 20-25):\n- Letters must be in a proper envelope, fully sealed. Open or partly open envelopes are not accepted.\n- Parcels must be packed in a manner that prevents damage, tampering, and exposure of contents.\n- Sealing wax must NOT be used on unregistered letters as it jams the mechanized sorting machines.\n- Paper clips, pins, and staples should not be used on the address side as they can injure postal staff and snag on other articles.\n- The address side should contain ONLY: address, stamps, registration/insurance labels, and authorized postal markings.\n\nPOSTING (Clauses 25-34):\n- Ordinary unregistered letters and postcards may be posted in any letter box.\n- All other articles (registered, insured, VPP, parcels, franked articles) must be presented at the counter.\n- Letter boxes are cleared at fixed times: 3-4 times daily in cities, 1-2 times in rural areas.\n- Articles posted after the last clearance will be dispatched the next working day.\n- Late fee: articles accepted after normal business hours attract a late fee (for services where late fee is applicable, like money orders and registration).",
		ImportantRules: []ImportantRule{
			{RuleNumber: "Clause 20", RuleText: "Every postal article must be properly packed and sealed.", PlainExplanation: "If not packed properly, the post office can refuse to accept it.", Source: "PO Guide Part I, Clause 20"},
			{RuleNumber: "Clause 21", RuleText: "Sealing wax shall not be used on unregistered letters.", PlainExplanation: "Wax jams sorting machines. This rule exists to protect the machines that process millions of letters daily.", Source: "PO Guide Part I, Clause 21"},
			{RuleNumber: "Clause 25", RuleText: "Ordinary unregistered articles may be posted in any letter box.", PlainExplanation: "Letter box = for ordinary letters and postcards only. Everything else = counter.", Source: "PO Guide Part I, Clause 25"},
		},
		ExamFocus: []string{"Packing must be secure, sealing wax prohibited on unregistered letters", "Letter box: ordinary letters and postcards only", "Counter: registered, insured, VPP, parcels, franked articles", "Letter box clearance: 3-4 times cities, 1-2 times rural", "No paper clips/staples on address side", "Address side: ONLY address, stamps, and postal markings"},
		PYQs: []PYQ{
			{Year: 2024, ExamCode: "PA", Question: "Sealing wax should not be used on which type of articles?", Answer: "Unregistered letters", Explanation: "Clause 21: sealing wax jams sorting machines. Prohibited only on unregistered letters."},
		},
		MemoryTricks:      []string{"Letter box = ordinary only. Counter = everything else.", "No wax on unregistered letters (jams machines).", "Address side = clean. No decorations, no staples over address."},
		OneMinuteRevision: "Articles must be properly packed and sealed. No sealing wax on unregistered letters (jams machines). Letter box accepts only ordinary letters and postcards. Everything else goes to the counter. Letter boxes cleared 3-4 times daily in cities, 1-2 times in rural areas.",
	}
}

// Chapter 6: Posting and Delivery
// Sources: PO Guide Part I (Clauses 35-42)
func loadChapter06(s *Store) {
	s.Chapters["ch-06"] = &Chapter{
		ID: "ch-06-posting-and-delivery", ExamCode: "MTS", Paper: "Paper I",
		Subject: "PO Guide Part I", SyllabusTopic: "Posting and Delivery of Articles",
		ChapterNumber:       6,
		BeginnerExplanation: "Delivery means handing over a postal article to the person it is addressed to. There are two ends to the postal system: posting (getting mail IN) and delivery (getting mail OUT). For ordinary unregistered letters, the postman simply drops them in the letter box at the address. But for registered, insured, and VPP articles, the postman must deliver them personally to the addressee or their authorized agent, and obtain a signature or thumb impression as proof. If the addressee is not home, the postman leaves an intimation slip and the article waits at the post office for 7 days. If the addressee refuses to accept it, the article is returned to the sender marked 'Refused'.",
		WhyThisTopicExists:  "The delivery rules define the postal department's liability. Once an ordinary unregistered letter is dropped in the addressee's letter box, the post office's responsibility ends. But for registered articles, the post office must prove the article was delivered to the right person by obtaining a signature. This is why registered delivery takes longer but is more secure. Understanding delivery rules is essential for postal staff because mistakes in delivery can lead to complaints, losses, and departmental inquiries.",
		RealPostalExample:   "Meera drops a letter at 4:30 PM; last clearance is 5 PM; letter travels overnight to Wardha, delivered next day by 11 AM (19 hours total). Had she missed the 5 PM clearance, it would wait until next morning's 7 AM clearance, losing a full day. For her registered parcel, the postman visits her house, finds her absent, leaves a Form MS-3 intimation slip. She collects it from the post office within 7 days by showing the slip and her ID.",
		VisualWorkflow: []string{
			"Ordinary article: postman drops in letter box at address, no signature required",
			"Registered article: postman delivers personally, obtains signature/thumb impression",
			"Addressee absent: postman leaves intimation slip (Form MS-3), article held at post office",
			"7-day retention: if not collected, returned to sender as 'Unclaimed'",
			"Addressee refuses: article returned with 'Refused' endorsement, charges recoverable from sender",
			"Insured > Rs 500: delivered at post office counter only, not doorstep",
		},
		DetailedExplanation: "DELIVERY (Clauses 35-42):\n- Delivery = handing over a postal article to the addressee or authorized agent at the given address (Clause 35).\n- Ordinary unregistered articles: delivered through the letter box or by handing to any person at the address.\n- Registered, insured, VPP: delivered personally to addressee or authorized agent against signature or thumb impression (Clause 36).\n- If the addressee refuses delivery, the article is returned with 'Refused' remark (Clause 50). The sender remains liable for any charges due.\n- If the addressee is absent, a delivery intimation (Form MS-3) is left and the article is retained for 7 days (Clause 74). After 7 days, returned as 'Unclaimed'.\n- Insured articles > Rs 500: delivered only at post office window (Clause 42). Not delivered to doorstep for security.\n- No postal article shall be delivered to a person other than the addressee unless that person produces proper authorization.\n- For joint addresses, delivery to any one addressee is valid (Clause 39).\n\nBUSINESS HOURS (Clause 5):\n- Money Order and Savings Bank transactions: 4 hours during normal working hours.\n- Registration and insurance booking: 6-7 hours.\n- Stamp sale and certificate posting: full working hours.\n- Night Post Offices: open till 8:30 PM, Sundays/Holidays: MO payment, stamps, registration (with late fee) only.",
		ImportantRules: []ImportantRule{
			{RuleNumber: "Clause 35", RuleText: "Delivery means the act of handing over a postal article to the addressee or his authorized agent at the address given on the article.", PlainExplanation: "Delivery = giving it to the right person at the right address. That is all 'delivery' means in postal terms.", Source: "PO Guide Part I, Clause 35"},
			{RuleNumber: "Clause 36", RuleText: "Registered, insured, and VPP articles shall be delivered personally to the addressee or authorized agent against signature.", PlainExplanation: "Special articles = personal delivery with signature. Ordinary = letter box.", Source: "PO Guide Part I, Clause 36"},
			{RuleNumber: "Clause 42", RuleText: "Insured articles for more than Rs 500 shall be delivered at the Post Office window.", PlainExplanation: "High value = come to post office. No doorstep delivery for security.", Source: "PO Guide Part I, Clause 42"},
			{RuleNumber: "Clause 74", RuleText: "If the addressee cannot be found, an intimation slip shall be left and the article retained for 7 days.", PlainExplanation: "7-day rule. After 7 days = 'Unclaimed' and returned to sender.", Source: "PO Guide Part I, Clause 74"},
			{RuleNumber: "Clause 50", RuleText: "If the addressee refuses delivery, the article shall be returned with 'Refused' endorsement.", PlainExplanation: "Refusal is a right. Postman endorses 'Refused' with date and witness, returns via RLO.", Source: "PO Guide Part I, Clause 50"},
		},
		ExamFocus: []string{"Clause 35: Delivery definition", "Clause 36: Registered = personal delivery with signature", "Clause 42: Insured > Rs 500 = counter delivery only", "Clause 74: 7-day retention for absent addressee", "Clause 50: Refusal = 'Refused' remark + return to sender", "Business hours: MO/SB = 4 hrs, Registration = 6-7 hrs, Stamps = full hours", "Night PO: till 8:30 PM, Sunday: limited services with late fee"},
		PYQs: []PYQ{
			{Year: 2025, ExamCode: "MTS", Question: "Business hours for MO/SB transactions:", Answer: "4 hours", Explanation: "MO and SB transactions available for 4 hours during normal working hours."},
			{Year: 2023, ExamCode: "PA", Question: "If the addressee refuses a registered article, what happens?", Answer: "Returned to sender with 'Refused' endorsement", Explanation: "Clause 50: refusal = 'Refused' remark with date and witness signature, returned to sender."},
		},
		MemoryTricks:      []string{"MO/SB = 4 hours. Registration/Insurance = 6-7 hours. Stamps/Posting = full hours.", "Night PO: till 8:30 PM. Sundays: MO + stamps + registration (with late fee) only.", "Refusal = Endorse + Witness + Return. Never argue with addressee.", "7-day retention then 'Unclaimed'. Insured > 500 = counter only."},
		OneMinuteRevision: "Delivery = handing to addressee (Clause 35). Ordinary = letter box. Registered/insured/VPP = personal with signature (Clause 36). Absent = MS-3 intimation, 7 days then 'Unclaimed' (Clause 74). Refused = return with remark (Clause 50). Insured > Rs 500 = counter delivery (Clause 42). Business hours: MO/SB 4 hrs, Registration 6-7 hrs, full hours for stamps. Night PO till 8:30 PM.",
	}
}
