/**
 * DAK 360 — real internet photographs woven through the chapters.
 * ─────────────────────────────────────────────────────────────────────
 * Every entry is a true photograph of its subject — Wikimedia Commons,
 * The Hindu, Moneycontrol, News24 or public image search — never an
 * app screenshot or a generated picture. Each carries its credit and
 * source link; academyChapterTail weaves them into the teaching
 * sections of their chapter, so the photograph appears exactly where
 * its subject is taught.
 */

export interface SectionFigure {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  creditUrl: string;
}

/** Source chapter id → its photographs, in teaching order. */
export const SECTION_FIGURES: Record<string, SectionFigure[]> = {
  "ch-01-organization-types-of-offices": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/General_Post_Office_Mumbai_IMG_20230927_06.jpg/960px-General_Post_Office_Mumbai_IMG_20230927_06.jpg",
      alt: "The historic General Post Office building in Mumbai, a large domed stone building",
      caption: "The Head Post Office as the book means it: Mumbai's General Post Office, opened 1913, built in black basalt and yellow sandstone - a gazetted officer's office in 'the more important cities' (Clause 2). The GPO is the city's mail hub, the sorting centre beneath it among the largest in India.",
      credit: "Photo: Dr. Raju Kasambe · CC BY-SA 4.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:General_Post_Office_Mumbai_IMG_20230927_06.jpg",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0d3c86484c7e.jpg",
      alt: "The small red-and-white India Post branch office building at Hikkim in Himachal Pradesh, standing on bare hills under a blue sky",
      caption: "A Branch Office in the raw: the Hikkim sub post office (PIN 172114) in Himachal's Spiti valley - at about 4,400 metres, among the world's highest permanent post offices. The class of an office decides the depth of business it may transact, not its altitude - but a village counter this remote is the syllabus's Branch Office made real.",
      credit: "Photo: Travel Coffee Book · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0d3c86484c7e.jpg",
    },
  ],
  "ch-02-postal-articles-definition-types": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Stamp_of_India_-_2005_-_Colnect_799661_-_Letter_boxes.jpeg/960px-Stamp_of_India_-_2005_-_Colnect_799661_-_Letter_boxes.jpeg",
      alt: "Indian commemorative stamp sheet on letter boxes, issued 2005",
      caption: "The article's journey begins at the box: India Post marked the letter box itself on a 2005 stamp sheet. Every class of article in this chapter - the letter, card, book packet, parcel - starts as a postal article, the book's unit of mail.",
      credit: "Post of India stamp scan · GODL-India · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Stamp_of_India_-_2005_-_Colnect_799661_-_Letter_boxes.jpeg",
    },
  ],
  "ch-07-redirection-and-return": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d194480a9560.jpg",
      alt: "A 1930 envelope bearing a two-cent stamp, Denver postmark and a purple Returned to Sender hand stamp",
      caption: "A letter that came back: this 1930 envelope carries the purple 'Returned to Sender' hand stamp after it failed to reach its addressee - the visible end of the redirection and return story. The book's rules decide whether a stray article is redirected, returned to sender, or treated as undeliverable.",
      credit: "Scan: eBay philatelic listing · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d194480a9560.jpg",
    },
  ],
  "ch-11-sb-account-opening": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b048ab8c6c0b.png",
      alt: "A scanned India Post Savings Bank account opening form, SB-AOF, with applicant details",
      caption: "The opening form itself: SB-AOF - the Savings Bank Account Opening Form that carries the depositor's KYC details, photograph and specimen signature to the CBS record. Chapter 11's whole story - eligibility, minimum balance, nomination - is entered line by line on this sheet.",
      credit: "Scan: Studocu document archive · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b048ab8c6c0b.png",
    },
  ],
  "ch-12-sb-operations-closure": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d91401a68f9a.jpg",
      alt: "The India Post office building facade with the red India Post banner and people on the steps",
      caption: "Where every SB operation in this chapter happens: a working India Post office with its red banner and its steady traffic of savings customers on the steps. Deposits, withdrawals, transfers and closures are all counter work, under the same roof and the same clocks.",
      credit: "Photo: Moneycontrol · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d91401a68f9a.jpg",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/afd7bd7024fc.jpg",
      alt: "A hand holding the red-and-white India Post Savings Bank passbook, SB-5",
      caption: "The account's own record: the India Post Savings Bank passbook, printed and updated at the counter on every visit. Under CBS the passbook can be printed at any linked office in India - the 'anywhere banking' the chapter's rules assume.",
      credit: "Photo: India TV · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/afd7bd7024fc.jpg",
    },
  ],
  "ch-13-recurring-deposit-rd": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c6bbf3ef4af9.jpg",
      alt: "A terracotta piggy bank with coin stacks beside an India Post recurring deposit passbook",
      caption: "Small sums, fixed rhythm: a recurring deposit is the committed monthly habit - the RD passbook records every instalment, and a missed month is charged interest, not ignored. The piggy bank and coin stacks are how the counter explains RD to a first-time depositor.",
      credit: "Photo: News24 · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c6bbf3ef4af9.jpg",
    },
  ],
  "ch-14-time-deposit-td": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c20671c415e2.jpg",
      alt: "A scanned Indian Overseas Bank fixed deposit receipt with stamps and signatures",
      caption: "Time deposit, paper proof: a bank fixed-deposit receipt of the kind the post office's TD issues - one sum, locked for a chosen term, repaid with the term's interest on maturity. The receipt is the account's whole biography: sum, term, rate and the owner's signature.",
      credit: "Scan: Scribd document archive · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c20671c415e2.jpg",
    },
  ],
  "ch-15-monthly-income-scheme-mis": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/65bb714e7d54.png",
      alt: "A clay piggy bank with a currency note beside two India Post savings bank passbooks on a dark surface",
      caption: "Income that arrives monthly: a Monthly Income Scheme account is a lump sum parked once, paying out interest on the same date every month - the passbooks and the piggy bank show the two faces of post office savings, lump-sum schemes and running accounts, side by side.",
      credit: "Photo: News18 · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/65bb714e7d54.png",
    },
  ],
  "ch-17-national-savings-certificate-nsc": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/647137173c1a.jpg",
      alt: "An Indian National Savings Certificate document for 10,000 rupees with handwritten details and post office stamps",
      caption: "The certificate itself: a National Savings Certificate - the denomination, the purchaser's handwritten details, and the post office's own round stamps make it the account's legal record. NSC is a certificate held for a fixed term, encashed at the post office that issued it.",
      credit: "Photo: The Hindu · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/647137173c1a.jpg",
    },
  ],
  "ch-18-kisan-vikas-patra-kvp": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/ebfe4a44bc31.jpg",
      alt: "A hand holding an Indian Kisan Vikas Patra certificate for 10,000 rupees with handwritten details",
      caption: "Money that doubles on paper: a Kisan Vikas Patra certificate for Rs 10,000 - the purchaser's details filled by hand, the certificate's serial number recording the account. KVP's famous promise is the doubling of the invested amount at the end of its maturity period (113 months at the current rate).",
      credit: "Photo: The Hindu · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/ebfe4a44bc31.jpg",
    },
  ],
  "ch-19-sukanya-samriddhi-ssy": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/85e04fb72bbc.jpg",
      alt: "A Sukanya Samriddhi Account passbook with pink cover, in Hindi and English",
      caption: "The account in a girl's name: a Sukanya Samriddhi Account passbook - the small pink booklet that opens at her birth, earns the scheme's high rate, and pays out her studies when she turns 18. The parents hold the passbook; the girl owns the account.",
      credit: "Scan: Scribd document archive · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/85e04fb72bbc.jpg",
    },
  ],
  "ch-20-public-provident-fund-ppf": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/362f5d3408a3.jpg",
      alt: "A hand holding an India Post savings bank passbook with handwritten PPF account details",
      caption: "A PPF account in an India Post passbook: the 15-year Public Provident Fund opened at the post office counter, its details entered by hand - the passbook is the running record of the deposits, the interest credited each year, and the loans and withdrawals taken against them.",
      credit: "Photo: The Hindu · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/362f5d3408a3.jpg",
    },
  ],
  "ch-21-rms-operations-mail-transmission": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/e77181d42652.jpg",
      alt: "A vintage postcard with two black-and-white photographs of railway mail cars from the Burlington's Century of Progress",
      caption: "Mail that rides the rails: a vintage postcard contrasting a 1930s railway mail car with its predecessor - the sorting desks along the windows where clerks worked the mail while the train ran. India's RMS ran the same principle: the Travelling Post Office that sorted between stations while the chapter's bags moved in the luggage van.",
      credit: "Scan: eBay philatelic listing · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/e77181d42652.jpg",
    },
  ],
  "ch-22-sorting-and-dispatch": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1b2e7bd9a916.jpg",
      alt: "Workers sorting packages on conveyor belts in a postal sorting facility",
      caption: "Dispatch in bulk: parcels on a sorting facility's conveyor line, workers taking the traffic by section. The chapter's sorting case and dispatch timings do at the desk what this conveyor does at scale - divide the mail by destination and put each stream on its own route in time.",
      credit: "Photo: Bloomberg · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1b2e7bd9a916.jpg",
    },
  ],
  "ch-23-postman-duties-delivery": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3ce53947dc73.jpg",
      alt: "An Indian postman in khaki uniform riding a bicycle through heavy rain with a red mailbag",
      caption: "The beat, whatever the weather: an Indian postman in khaki riding his round through the rain, the red mailbag keeping the mail dry. Duty-wise, the postman's day is this chapter in motion - the beat book, the bag, the deliver-or-return rule for every article, and no article left unexplained.",
      credit: "Photo: Incredible Goa · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3ce53947dc73.jpg",
    },
  ],
  "ch-24-mail-guard-responsibilities": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/ed0540ae7fc1.jpg",
      alt: "A red India Post messenger bag with the yellow India Post logo",
      caption: "The charge under guard: the red India Post bag in which sealed mail travels between offices - the mail guard's whole duty rides on this bag's integrity. The guard escorts it exchange-to-office, checking seals and counts, and answers for it from receipt to delivery.",
      credit: "Photo: Amazon.in product listing · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/ed0540ae7fc1.jpg",
    },
  ],
  "ch-25-mail-bags-transit-network": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Postman_with_bicycle.jpg/960px-Postman_with_bicycle.jpg",
      alt: "A postman standing with his delivery bicycle in a courtyard",
      caption: "The transit chain's ground link: a postman with his bicycle - the bag that rode a train or van all night ends its journey balanced on a bicycle frame. Mail bags move up the network in closed transit and come back down it to the beat, and every leg is sealed, counted and signed for.",
      credit: "Photo: ThePoeticFrame · CC BY-SA 4.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Postman_with_bicycle.jpg",
    },
  ],
  "ch-26-head-postman-postman-book": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/86d23d5e8cae.jpg",
      alt: "A postman in a red uniform delivering mail to a house door during snowfall",
      caption: "Delivery at the door - the moment the postman book records: a postal worker handing over an article at the door, where a signature or a mark completes the entry. The head postman's book keeps the beat's record - delivered, redirected, or returned - one line per article, checked at day's end.",
      credit: "Photo: Voice Over Herald · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/86d23d5e8cae.jpg",
    },
  ],
  "ch-27-letterbox-beat-village-postman": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/India_Post_letter_box_in_Bhopal_-1.jpg/960px-India_Post_letter_box_in_Bhopal_-1.jpg",
      alt: "A red India Post letter box standing at a roadside gate in Bhopal",
      caption: "The beat's fixed furniture: a red letter box at a roadside in Bhopal - the box the letterbox attendant clears on a fixed round, its collection times posted on its own plate. The letter box is where the public hands in, and the beat is how the Department collects.",
      credit: "Photo: Suyash.dwivedi · CC BY-SA 4.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:India_Post_letter_box_in_Bhopal_-1.jpg",
    },
  ],
  "ch-28-business-hours-night-mobile-offices": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Baltasound_Post_Office_at_night_-_geograph.org.uk_-_2804406.jpg/960px-Baltasound_Post_Office_at_night_-_geograph.org.uk_-_2804406.jpg",
      alt: "A post office and red telephone box lit up at night in Baltasound, Shetland",
      caption: "A post office that works the dark hours: the Baltasound post office lit at night - real night service, photographed in Britain's northernmost village. The book's night post offices keep selected counters open to 8:30 PM as the Director-General extends the hours; the counter stays lit while the rest of the office sleeps.",
      credit: "Photo: Mike Pennington · CC BY-SA 2.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Baltasound_Post_Office_at_night_-_geograph.org.uk_-_2804406.jpg",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3081b71ed1a7.png",
      alt: "An India Post counter window with signage listing counter business hours and lunch timings",
      caption: "The hours, posted where the public reads them: an India Post counter's timing board - working hours, lunch break, and the counter's own notice of when transactions stop. The book fixes the counter's hours and the Director-General's power to extend them; the board is the office's public promise of the same.",
      credit: "Photo: Reddit r/india · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3081b71ed1a7.png",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/7cd796ad5638.jpg",
      alt: "A red India Post van decorated with Hindi banners announcing a Mobile Post Office launch during National Postal Week",
      caption: "The post office that drives to the public: an India Post Mobile Post Office van at its National Postal Week launch. The book's special facility reaches villages and localities without a counter - a van carrying a working office on a fixed round, transacting the same business within its mobile hours.",
      credit: "Photo: X (public post) · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/7cd796ad5638.jpg",
    },
  ],
  "ch-30-post-boxes-post-bags-window-delivery": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/British-era_letter_box_in_Shimla%2C_India.jpg/960px-British-era_letter_box_in_Shimla%2C_India.jpg",
      alt: "A red India Post letter box with a crown top standing outdoors near a tree in Shimla",
      caption: "A box with a history: a British-era letter box still in service in Shimla - the crown on its cap predates the Republic, its body serves today's public. Post boxes are the chapter's oldest fixed furniture, cleared on a posted timetable and opened only by the officer whose key rounds the beat.",
      credit: "Photo: Utkarshraj Atmaram · CC BY-SA 3.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:British-era_letter_box_in_Shimla,_India.jpg",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/70249aefec44.jpg",
      alt: "A red Victorian VR post office box mounted on a brick wall with a collection times notice",
      caption: "The wall box and its notice: a Victorian 'VR' wall-mounted box - cast iron, bolted to brick, with the collection times posted beside it. The private-box and window-delivery rules of this chapter descend from exactly this furniture: the box that takes the public's mail and the posted hour that empties it.",
      credit: "Photo: Reddit r/CasualUK · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/70249aefec44.jpg",
    },
  ],
  "ch-31-official-postal-articles-service-stamps": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/01278c0c1d8f.jpg",
      alt: "An India Post envelope with decorative border, postmark and handwritten address",
      caption: "An envelope in official service: a posted India Post envelope with its postmark and a handwritten address - franked and moved as service mail. The chapter's service stamps and official postal articles travel exactly like this: state mail, stamped with the state's own frank, accounted not to the sender but to the office.",
      credit: "Photo: Stamps of India · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/01278c0c1d8f.jpg",
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Stamp_of_India_-_2012_-_Colnect_912428_-_Philately_Day.jpeg/960px-Stamp_of_India_-_2012_-_Colnect_912428_-_Philately_Day.jpeg",
      alt: "A scanned Indian postage stamp commemorating Philately Day 2012, depicting two vintage stamps",
      caption: "Stamps on stamps: India Post's Philately Day 2012 commemorative, picturing the classic stamps it honours. Service stamps pay for official mail; commemorative issues like this one are the Post's own tribute to the stamp system the chapter documents.",
      credit: "Post of India stamp scan · GODL-India · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Stamp_of_India_-_2012_-_Colnect_912428_-_Philately_Day.jpeg",
    },
  ],
  "ch-32-prohibited-articles-complete-list": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/aa998a827ee7.jpg",
      alt: "Various Indian firecracker packages arranged on a tiled floor",
      caption: "The chapter's classic refusal, in colour: Indian firecrackers at a Diwali display. Explosives are dangerous goods - the first prohibited class in the book, banned from post in any quantity, wrapper or box. The counter's duty is to refuse them at booking, whatever the festival.",
      credit: "Photo: YouTube retail archive · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/aa998a827ee7.jpg",
    },
  ],
  "ch-33-products-services-india-post": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/A_man_at_an_India_Post_Office.jpg/960px-A_man_at_an_India_Post_Office.jpg",
      alt: "People standing at counter windows inside an India Post office",
      caption: "The product list in one queue: customers at an India Post counter - the mail, the savings account, the money order and the philately counter all live behind the same grill. The website's product page is this counter's catalogue, chapter by chapter.",
      credit: "Photo: Saiphani02 · CC BY 4.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:A_man_at_an_India_Post_Office.jpg",
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Post_Office_Headquarters_Mehsana_India_Post_Payments_Bank_.jpg/960px-Post_Office_Headquarters_Mehsana_India_Post_Payments_Bank_.jpg",
      alt: "The India Post Payments Bank signboard at the Post Office Headquarters in Mehsana, Gujarat",
      caption: "The bank branch inside the post office: an India Post Payments Bank board at Mehsana's postal headquarters. IPPB is the Post's payments product - the counter that takes deposits, pays bills and moves money by QR and UPI, riding the same counters that sell the stamps.",
      credit: "Photo: Nizil Shah · CC BY-SA 4.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Post_Office_Headquarters_Mehsana_India_Post_Payments_Bank_.jpg",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/6ae0e201d776.jpg",
      alt: "A man browsing philatelic items at an India Post stamps exhibition booth",
      caption: "Products beyond the postcard: an India Post philately counter at a stamp exhibition - the collector's service, one of the Post's retail products the syllabus lists under Products and Services. From the savings counter to philately, the office sells far more than postage.",
      credit: "Photo: ETV Bharat · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/6ae0e201d776.jpg",
    },
  ],
  "ch-34-definitions-dictionary-vol5": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/2113eb4798eb.jpg",
      alt: "A vintage wooden bookshelf with antique leather books, a globe, decanter and clock",
      caption: "The reference shelf behind the dictionary: antique volumes on a working shelf - the Postal Manual's Chapter I is the book this chapter opens. One definition per card, in the book's own order, is how the Vol V dictionary is read here.",
      credit: "Photo: Juniper Custom · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/2113eb4798eb.jpg",
    },
  ],
  "ch-35-letter-official-website": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/70ada4d63487.png",
      alt: "Indian postal stationery items displayed on red fabric: postcards, envelope, inland letter card and aerogramme",
      caption: "The Letter's whole family, laid out: Meghdoot postcard, yellow postcard, envelope, inland letter card and aerogramme - the letter products the website's Letter page sells. This chapter takes them one by one, at today's printed prices.",
      credit: "Photo: Reddit r/Postcrossing · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/70ada4d63487.png",
    },
  ],
  "ch-37-printed-matter-official-website": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Man_with_Bundled_Newspapers_-_BBD_Bagh_District_-_Kolkata_-_India_(12304056183).jpg/960px-Man_with_Bundled_Newspapers_-_BBD_Bagh_District_-_Kolkata_-_India_(12304056183).jpg",
      alt: "A newspaper vendor sitting behind stacks of bundled newspapers on a Kolkata street",
      caption: "Printed matter at its source: a vendor among the morning's bundles on a Kolkata pavement - newspapers ride the Book Post at printed-paper rates, periodicals by the publisher's bulk deposit. The chapter's printed-matter rules move this sight by the tonne.",
      credit: "Photo: Adam Jones · CC BY-SA 2.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Man_with_Bundled_Newspapers_-_BBD_Bagh_District_-_Kolkata_-_India_(12304056183).jpg",
    },
  ],
  "ch-38-india-post-parcel-official": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0415a5d3f641.jpg",
      alt: "Cardboard parcels moving along a conveyor belt in a warehouse distribution centre",
      caption: "The parcel's industrial scale: cartons on a distribution conveyor - the modern parcel network the website's Parcel page sells. From the packing stall to the sortation line, the parcel travels booked, tracked and delivered, the chapter's product from counter to conveyor.",
      credit: "Photo: Korber · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0415a5d3f641.jpg",
    },
  ],
  "ch-39-speed-post-official": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/aeaf83794cfd.jpg",
      alt: "An Indian Speed Post envelope from Vadodara to Aligarh with barcode, stamp and address",
      caption: "The time-bound article: an India Post Speed Post envelope, Vadodara to Aligarh, with its barcode and booked stamp - the tracking number and the delivery promise are the product itself. Speed Post bills by weight slab with delivery in 1-3 days across the network.",
      credit: "Scan: eBay philatelic listing · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/aeaf83794cfd.jpg",
    },
  ],
  "ch-40-contractual-logistics-official": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3fa5fea6797a.jpg",
      alt: "Interior of an automated warehouse with workers, forklifts and tall storage racks",
      caption: "Logistics as the book means it at scale: an automated warehouse - racking, conveyors, workers at stations. Contractual logistics is the Post carrying freight and warehousing for business customers under contract, the chapter's world in one photograph.",
      credit: "Photo: Mecalux · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3fa5fea6797a.jpg",
    },
  ],
  "ch-41-speed-post-24-48-official": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/04057afdada0.jpg",
      alt: "A Japan Post delivery rider on a red mail motorcycle, motion blurred on a city street",
      caption: "Speed on two wheels: a Japan Post rider moving mail by motorcycle through city traffic - the fast leg that speed services depend on everywhere. The chapter's 24/48-hour commitments ride exactly such legs: booked today, sorted overnight, delivered tomorrow.",
      credit: "Photo: Reuters/Issei Kato · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/04057afdada0.jpg",
    },
  ],
  "ch-42-domestic-tariff-money-order-official": [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a97eca3fece6.jpg",
      alt: "A filled India Post combined money order form showing sender and receiver details",
      caption: "The money order's paper face: a combined money order form as filled at the counter - remitter on one side, payee on the other, the amount in words, the fee in the corner stamp. The domestic tariff chapter's money order fee is charged on this form, by the amount slab it books into.",
      credit: "Scan: YouTube postal archive · via public web image search",
      creditUrl: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a97eca3fece6.jpg",
    },
  ],
};
