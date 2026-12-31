/**
 * DAK 360 — real internet photographs woven through the chapters.
 * ─────────────────────────────────────────────────────────────────────
 * Every entry is a true photograph of its subject — Wikimedia Commons
 * under a free licence — never an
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
  "ch-25-mail-bags-transit-network": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Postman_with_bicycle.jpg/960px-Postman_with_bicycle.jpg",
      alt: "A postman standing with his delivery bicycle in a courtyard",
      caption: "The transit chain's ground link: a postman with his bicycle - the bag that rode a train or van all night ends its journey balanced on a bicycle frame. Mail bags move up the network in closed transit and come back down it to the beat, and every leg is sealed, counted and signed for.",
      credit: "Photo: ThePoeticFrame · CC BY-SA 4.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Postman_with_bicycle.jpg",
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
  ],
  "ch-30-post-boxes-post-bags-window-delivery": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/British-era_letter_box_in_Shimla%2C_India.jpg/960px-British-era_letter_box_in_Shimla%2C_India.jpg",
      alt: "A red India Post letter box with a crown top standing outdoors near a tree in Shimla",
      caption: "A box with a history: a British-era letter box still in service in Shimla - the crown on its cap predates the Republic, its body serves today's public. Post boxes are the chapter's oldest fixed furniture, cleared on a posted timetable and opened only by the officer whose key rounds the beat.",
      credit: "Photo: Utkarshraj Atmaram · CC BY-SA 3.0 · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:British-era_letter_box_in_Shimla,_India.jpg",
    },
  ],
  "ch-31-official-postal-articles-service-stamps": [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Stamp_of_India_-_2012_-_Colnect_912428_-_Philately_Day.jpeg/960px-Stamp_of_India_-_2012_-_Colnect_912428_-_Philately_Day.jpeg",
      alt: "A scanned Indian postage stamp commemorating Philately Day 2012, depicting two vintage stamps",
      caption: "Stamps on stamps: India Post's Philately Day 2012 commemorative, picturing the classic stamps it honours. Service stamps pay for official mail; commemorative issues like this one are the Post's own tribute to the stamp system the chapter documents.",
      credit: "Post of India stamp scan · GODL-India · via Wikimedia Commons",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Stamp_of_India_-_2012_-_Colnect_912428_-_Philately_Day.jpeg",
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
};
