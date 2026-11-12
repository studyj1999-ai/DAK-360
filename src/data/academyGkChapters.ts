/**
 * DAK 360 — General Awareness Simple Notes (Paper I, Part B)
 * ─────────────────────────────────────────────────────────────
 * Five beginner-friendly GK chapters covering the official MTS /
 * Postman / Mail Guard syllabus topics: Indian Geography, Civics,
 * Indian Culture & Freedom Struggle, General Knowledge, and Ethics
 * & Morale Study. Written in the same shape as the postal chapters
 * so they render inside the standard Academy reader.
 *
 * Constraints: no emoji, English only, stable textbook-verifiable
 * facts only (no volatile current affairs).
 */

import type { AcademyChapter } from "./academyChapters";

export const academyGkChapters: AcademyChapter[] = [
  // ==========================================================================
  // GK 1 — Indian Geography
  // ==========================================================================
  {
    id: "gk-01-indian-geography",
    examCode: "MTS",
    paper: "Paper I",
    subject: "General Awareness — Simple Notes",
    syllabusTopic: "Indian Geography — states, rivers, mountains and neighbours",
    chapterNumber: 1,
    beginnerExplanation:
      "Geography is simply the map of where things are. India is a huge country in South Asia: it has 28 states and 8 union territories, seven countries touching its borders, mighty rivers that carry water to crores of people, and mountains that wall off the north. Picture India as a diamond hanging from the top of Asia — the Himalayas are the string, the flat northern plains are the upper half, and the raised plateau of the south is the lower half. Once you can see this picture in your head, every fact in this chapter finds a place to sit.",
    whyThisTopicExists:
      "A postman or MTS official serves a whole country, not just one town. Mail moves between states every single day — a speed post from Kerala to Kashmir, a parcel from Assam to Gujarat — so the Department expects every employee to know the map of India. The exam asks 1 to 3 questions from this topic: states and their capitals, which river flows where, which country sits on which border. These are free marks if you learn the map once, properly.",
    realPostalExample:
      "A Speed Post article is booked at Kannur in Kerala, addressed to Leh in Ladakh. The sorting clerk at Kannur does not need to know the roads — he needs to know the MAP: Kerala is in the far south, Ladakh is the highest union territory in the far north, and the article will travel through several postal circles on the way. When a mail guard in Jammu receives the bag, geography has already decided its route. This is why geography is postal knowledge, not just general knowledge.",
    visualWorkflow: [
      "Learn the picture first: India = Himalayas on top, plains in the middle, plateau at the bottom",
      "List the 28 states and 8 union territories region by region — north, south, east, west, centre, northeast",
      "Place the 7 land neighbours on the map: Pakistan and Afghanistan west, China, Nepal and Bhutan north, Bangladesh and Myanmar east",
      "Split the rivers into two families: east-flowing (Ganga, Godavari, Krishna, Kaveri) and west-flowing (Narmada, Tapi)",
      "Fix the mountain ranges: Himalayas (young, high, snow), Aravalli (oldest), Vindhya and Satpura (middle), Western and Eastern Ghats (coasts)",
      "Mark the special features: Thar desert in Rajasthan, Andaman & Nicobar in the Bay of Bengal, Lakshadweep in the Arabian Sea",
      "Self-test: name any state's capital, any river's direction, any neighbour's side — from memory, in ten minutes",
    ],
    detailedExplanation:
      "India sits entirely in the northern hemisphere, between roughly 8 degrees and 37 degrees north latitude. It is the seventh largest country by area and shares land borders with seven countries. Starting from the northwest and moving clockwise: Pakistan and Afghanistan lie to the west, China to the north and northeast, Nepal and Bhutan along the northern Himalayan belt, Bangladesh almost surrounded by Indian territory in the east, and Myanmar to the far east. Across the sea, Sri Lanka lies to the south, separated by the Palk Strait, and the Maldives lie southwest in the Indian Ocean.\n\nThe country is a union of states: 28 states and 8 union territories. The states of the north include Jammu & Kashmir (a union territory since 31 October 2019, along with Ladakh), Himachal Pradesh, Punjab, Haryana, Uttarakhand and Uttar Pradesh. The east has Bihar, Jharkhand, West Bengal and Odisha; the northeast has the Seven Sisters — Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland and Tripura — plus Sikkim, which joined as a full state in 1975. The west and centre have Rajasthan, Gujarat, Madhya Pradesh, Chhattisgarh and Maharashtra; the south has Andhra Pradesh, Telangana (India's newest state, formed 2 June 2014), Karnataka, Kerala and Tamil Nadu. The eight union territories are Delhi, Jammu & Kashmir, Ladakh, Puducherry, Chandigarh, Andaman & Nicobar Islands, Lakshadweep, and Dadra & Nagar Haveli and Daman & Diu.\n\nRivers are the lifelines of the map, and the exam loves them. Two families matter. The Himalayan rivers — the Ganga (the longest river of India, about 2,525 km), the Yamuna (its main tributary, on whose bank stands Delhi and Agra) and the Brahmaputra (which enters India in Arunachal Pradesh) — rise in the mountains and flow into the Bay of Bengal. The peninsular rivers split into two: the east-flowing Godavari (the largest peninsular river, called Dakshina Ganga), Krishna, Kaveri and Mahanadi empty into the Bay of Bengal, while the Narmada and Tapi (Tapti) flow west into the Arabian Sea through Gujarat. The Chambal, famous for its ravines, is a Yamuna tributary.\n\nThe mountains tell the story of the land. The Himalayas — the name means 'abode of snow' — are young fold mountains, still rising, and include the world's highest peak, Mount Everest (8,849 m, in Nepal). K2 (8,611 m) in the Karakoram range is higher than any peak fully inside India; Kangchenjunga (8,586 m) in Sikkim is the highest peak located fully within India. The Aravalli range in Rajasthan is the oldest fold mountain range in India, worn low by time. The Vindhya and Satpura ranges run across central India and traditionally mark the line between north and south. Down the coasts run the Western Ghats (Sahyadri — higher, continuous, home to hill stations like Ooty and Munnar) and the Eastern Ghats (lower, broken by rivers).\n\nThe special features complete the map. The Thar desert spreads across western Rajasthan — the Great Indian Desert. The Deccan Plateau, a stable ancient block of land, fills the whole peninsula. The Andaman & Nicobar Islands lie in the Bay of Bengal (home to India's southernmost point, Indira Point), while the coral atolls of Lakshadweep lie in the Arabian Sea. The Sundarbans in West Bengal, where the Ganga meets the sea, hold the world's largest mangrove forest and the Royal Bengal tiger.",
    importantRules: [
      {
        ruleNumber: "Geography Fact 1",
        ruleText: "India has 28 states and 8 union territories.",
        plainExplanation: "The examiner's favourite opener — count them once, never forget them. Telangana (2014) is the newest state; Jammu & Kashmir and Ladakh became union territories on 31 October 2019.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Geography Fact 2",
        ruleText: "India shares land borders with seven countries: Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh and Myanmar.",
        plainExplanation: "Learn them clockwise from the west. Sri Lanka and the Maldives are sea neighbours, not land neighbours — a classic trap.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Geography Fact 3",
        ruleText: "The Ganga is the longest river of India; the Godavari is the longest peninsular river.",
        plainExplanation: "Two different crowns. Himalayan rivers are long and perennial; peninsular rivers depend partly on rain.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Geography Fact 4",
        ruleText: "The Narmada and Tapi flow west into the Arabian Sea; the Godavari, Krishna, Kaveri and Mahanadi flow east into the Bay of Bengal.",
        plainExplanation: "The west-versus-east split of peninsular rivers is a guaranteed one-liner in some form.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Geography Fact 5",
        ruleText: "The Aravalli range is the oldest mountain range in India; the Himalayas are the youngest and highest.",
        plainExplanation: "Old mountains are low and worn (Aravalli); young mountains are high and pointed (Himalayas).",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Geography Fact 6",
        ruleText: "Kangchenjunga in Sikkim is the highest peak fully located in India (8,586 m).",
        plainExplanation: "Everest is in Nepal and K2 is in the part of Kashmir administered by Pakistan — Kangchenjunga is the one fully ours.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "States and capitals — especially recently changed ones: Telangana (Hyderabad), Andhra Pradesh (Amaravati region), Ladakh (Leh)",
      "Neighbouring countries and their direction — which border is longest (Bangladesh)",
      "East-flowing vs west-flowing rivers",
      "Oldest (Aravalli) vs highest (Himalayas) mountain ranges",
      "Islands: Andaman & Nicobar (Bay of Bengal) vs Lakshadweep (Arabian Sea)",
      "National parks and heritage sites attached to rivers and ranges",
    ],
    pyqs: [
      {
        year: 2019,
        examCode: "MTS",
        question: "Which of the following rivers flows westward and falls into the Arabian Sea?",
        answer: "Narmada",
        explanation: "Most peninsular rivers flow east, but the Narmada and Tapi are the two big exceptions — they flow west through Gujarat into the Arabian Sea.",
      },
      {
        year: 2017,
        examCode: "POSTMAN_MG",
        question: "Telangana was formed as the 29th state of India in which year?",
        answer: "2014",
        explanation: "Telangana was carved out of Andhra Pradesh on 2 June 2014, with Hyderabad as its capital. (After Jammu & Kashmir's reorganisation in 2019, India settled at 28 states.)",
      },
      {
        year: 2021,
        examCode: "MTS",
        question: "The Aravalli range, the oldest fold mountains in India, lies mainly in which state?",
        answer: "Rajasthan",
        explanation: "The worn-down Aravallis stretch from Delhi through Haryana into Rajasthan, where Guru Shikhar, their highest peak, stands at Mount Abu.",
      },
      {
        year: 2016,
        examCode: "POSTMAN_MG",
        question: "Which country shares the longest land border with India?",
        answer: "Bangladesh",
        explanation: "Bangladesh shares about 4,096 km of border with India — the longest of all seven neighbours, longer than even China or Pakistan.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "Lakshadweep islands lie in which water body?",
        answer: "Arabian Sea",
        explanation: "Lakshadweep's coral atolls lie off the coast of Kerala in the Arabian Sea; the Andaman & Nicobar Islands are the ones in the Bay of Bengal — keep the two apart.",
      },
    ],
    memoryTricks: [
      "Seven neighbours clockwise: 'PAC-NP-BM' — Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar",
      "West-flowing pair: 'Na-Ta' (Narmada–Tapi) — both start with soft sounds and flow softly west; the loud eastern rivers (Godavari, Krishna, Kaveri) march east",
      "Islands: LakshaDWEEP is DEEP in the Arabian Sea side (west); Andaman is 'Anda-morning-sun' — east, where the sun rises over the Bay of Bengal",
      "Old and tired = Aravalli (oldest range); young and tall = Himalaya (highest range)",
    ],
    oneMinuteRevision:
      "India: 28 states, 8 union territories, 7 land neighbours (Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar — longest border: Bangladesh). Ganga is the longest river; Godavari is the largest peninsular one; Narmada–Tapi flow west, all other big peninsular rivers flow east. Himalayas are the youngest and highest range, Aravalli the oldest, Kangchenjunga the highest peak fully in India. Thar desert in Rajasthan; Lakshadweep in the Arabian Sea, Andaman & Nicobar in the Bay of Bengal.",
  },

  // ==========================================================================
  // GK 2 — Civics: the Constitution, government structure and citizenship
  // ==========================================================================
  {
    id: "gk-02-civics-constitution",
    examCode: "MTS",
    paper: "Paper I",
    subject: "General Awareness — Simple Notes",
    syllabusTopic: "Civics — the Constitution, government structure and citizenship",
    chapterNumber: 2,
    beginnerExplanation:
      "Civics answers a simple question: who runs India, and by what rules? The rulebook is the Constitution — the longest written constitution of any country in the world. It was adopted on 26 November 1949 and came alive on 26 January 1950, which is why that day is Republic Day. Under it, the President is the head of the country, the Prime Minister runs the government, Parliament makes laws, courts settle disputes, and every citizen holds certain rights that no one can take away.",
    whyThisTopicExists:
      "Every India Post employee is a government servant working under the Constitution of India. The oath of a postal official, the rules of the service, the citizen's right to information — all flow from this document. The exam asks 1 to 3 questions: dates of the Constitution, the Fundamental Rights, who appoints the Governor, what the Preamble says. Knowing civics is knowing the ground you stand on as a public servant.",
    realPostalExample:
      "A customer walks into a post office and demands to know why his speed post was delayed — as his right. The counter assistant knows that the Right to Information Act, born from Article 19 of the Constitution (the right to freedom of expression), lets any citizen ask the government questions. The assistant also knows that the citizen's letters are protected — the Constitution's promise of dignity and the India Post Act's postal secrecy work together. This is civics, alive at a post office counter.",
    visualWorkflow: [
      "Fix the two dates: adopted 26 November 1949, in force 26 January 1950",
      "Learn the Preamble's five describing words: Sovereign, Socialist, Secular, Democratic, Republic",
      "List the six Fundamental Rights — equality, freedom, against exploitation, religion, culture & education, constitutional remedies",
      "Separate the three organs: Legislature makes laws, Executive implements, Judiciary judges",
      "Map the two houses: Lok Sabha (people, lower) and Rajya Sabha (states, upper)",
      "Place the state mirror: Governor mirrors President, Chief Minister mirrors Prime Minister, Vidhan Sabha mirrors Lok Sabha",
      "Finish with the local layer: 73rd Amendment = villages (Panchayats), 74th = cities (Municipalities)",
    ],
    detailedExplanation:
      "India's Constitution was written by a Constituent Assembly that first met in December 1946, while India was still under British rule. Dr B R Ambedkar chaired the Drafting Committee and is called the Father of the Indian Constitution. After nearly three years of debate, the Assembly adopted the Constitution on 26 November 1949 — celebrated today as Constitution Day (Samvidhan Divas) — and it came into full force on 26 January 1950, the day India became a Republic. The date 26 January was chosen to honour Purna Swaraj Day, first celebrated on that date in 1930. The Constitution is the longest written constitution of any sovereign nation.\n\nThe Preamble is the Constitution's soul in one sentence: 'We, the people of India, having solemnly resolved to constitute India into a Sovereign Socialist Secular Democratic Republic...' — and to secure to all citizens Justice (social, economic, political), Liberty (of thought, expression, belief, faith and worship), Equality (of status and opportunity) and Fraternity (dignity of the individual, unity and integrity of the nation). The words Socialist, Secular and Integrity were added by the 42nd Amendment in 1976.\n\nFundamental Rights are the guarantees every citizen holds against the state. There are six: (1) Right to Equality (Articles 14-18) — equality before law, no discrimination on grounds of religion, race, caste, sex or place of birth; (2) Right to Freedom (Articles 19-22) — speech and expression, assembly, association, movement, residence and profession; Article 21 protects life and personal liberty; (3) Right against Exploitation (Articles 23-24) — bans human trafficking, forced labour and child labour in hazardous work; (4) Right to Freedom of Religion (Articles 25-28); (5) Cultural and Educational Rights (Articles 29-30) for minorities; and (6) Right to Constitutional Remedies (Article 32) — which Dr Ambedkar called the 'heart and soul' of the Constitution, because it lets a citizen go straight to the Supreme Court if any right is violated. Alongside rights stand 11 Fundamental Duties (Article 51A), added by the 42nd Amendment, and the Directive Principles of State Policy — guidelines for governments (like equal pay for equal work, free education for children) that are not enforceable in court but are fundamental to governance.\n\nThe government works through three organs. The Legislature makes the laws: at the national level it is Parliament, made of the President and two houses — the Lok Sabha (House of the People, directly elected, currently 543 elected members, its term five years) and the Rajya Sabha (Council of States, currently 245 members, elected by state legislatures, permanent body with one-third retiring every two years). A bill becomes a law only after both houses pass it and the President gives assent. The Executive implements the laws: the President is the head of state (elected indirectly by an electoral college for five years, currently Droupadi Murmu, who took office in July 2022 as the 15th President), the Vice President chairs the Rajya Sabha, and the Prime Minister — appointed by the President as leader of the majority — heads the Council of Ministers, which is collectively responsible to the Lok Sabha. The Judiciary interprets the laws: the Supreme Court at the top (the Chief Justice of India leads it; its strength is 34 judges), 25 High Courts for the states, and district courts below them. Judicial review lets the courts strike down any law that violates the Constitution.\n\nThe states mirror the same structure in miniature: the Governor (appointed by the President) is the constitutional head, the Chief Minister with the Council of Ministers runs the government, and the state legislature (Vidhan Sabha, and in some states also Vidhan Parishad) makes state laws. The 73rd Constitutional Amendment (1992) gave constitutional status to Panchayati Raj — village self-government with Gram Panchayats, Panchayat Samitis and Zila Parishads — and the 74th did the same for urban local bodies (municipalities). Together they take democracy to the grassroots. Citizenship — membership of the Republic — is acquired by birth, descent, registration, naturalisation or incorporation of territory, and is governed by the Citizenship Act, 1955.",
    importantRules: [
      {
        ruleNumber: "Constitution Fact 1",
        ruleText: "The Constitution of India was adopted on 26 November 1949 and came into force on 26 January 1950.",
        plainExplanation: "Two dates, two celebrations: Constitution Day on 26 November, Republic Day on 26 January. The exam asks both.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Constitution Fact 2",
        ruleText: "Dr B R Ambedkar chaired the Drafting Committee of the Constitution.",
        plainExplanation: "He is called the Father of the Indian Constitution — and he also called Article 32 (Right to Constitutional Remedies) the heart and soul of the Constitution.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Constitution Fact 3",
        ruleText: "The Preamble describes India as a Sovereign Socialist Secular Democratic Republic.",
        plainExplanation: "Socialist, Secular (and Integrity) were added by the 42nd Amendment, 1976 — the most famous amendment fact in exams.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Constitution Fact 4",
        ruleText: "Article 14 guarantees equality before law; Article 19 guarantees the six freedoms; Article 21 protects life and personal liberty.",
        plainExplanation: "The three most-quoted articles. Article 21 in particular has grown into a shield for dignity, privacy and livelihood.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Constitution Fact 5",
        ruleText: "The Rajya Sabha is a permanent house; the Lok Sabha's term is five years.",
        plainExplanation: "The Rajya Sabha never dissolves — one-third of its members retire every two years. The Lok Sabha dissolves every five years (or earlier).",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Constitution Fact 6",
        ruleText: "The 73rd Amendment (1992) constitutionalised Panchayati Raj; the 74th constitutionalised urban local bodies.",
        plainExplanation: "73 = villages (Panchayats), 74 = cities (Municipalities) — read them as a pair, they always come together.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Adoption and commencement dates of the Constitution; Constitution Day (26 November)",
      "Preamble keywords and the 42nd Amendment additions",
      "Fundamental Rights — especially Articles 14, 19, 21 and 32",
      "Lok Sabha vs Rajya Sabha — composition, term, who elects them",
      "President vs Prime Minister — head of state vs head of government",
      "73rd and 74th Amendments; Governor's appointment; judicial review",
    ],
    pyqs: [
      {
        year: 2018,
        examCode: "MTS",
        question: "The Constitution of India came into force on which date?",
        answer: "26 January 1950",
        explanation: "Adopted on 26 November 1949, it came into full force on 26 January 1950 — the first Republic Day, chosen to honour the Purna Swaraj declaration of 26 January 1930.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "Which article of the Constitution is called its 'heart and soul' by Dr Ambedkar?",
        answer: "Article 32 — Right to Constitutional Remedies",
        explanation: "Article 32 lets a citizen move the Supreme Court directly when a Fundamental Right is violated. Without a remedy, rights would be mere promises — hence 'heart and soul'.",
      },
      {
        year: 2017,
        examCode: "MTS",
        question: "Who chairs the meetings of the Rajya Sabha?",
        answer: "The Vice President of India",
        explanation: "The Vice President is the ex-officio Chairman of the Rajya Sabha, just as the Speaker chairs the Lok Sabha.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question: "The words 'Socialist' and 'Secular' were added to the Preamble by which amendment?",
        answer: "42nd Amendment, 1976",
        explanation: "The 42nd Amendment, passed during the Emergency, added Socialist, Secular and Integrity to the Preamble — the single most-asked amendment in exams.",
      },
    ],
    memoryTricks: [
      "Preamble chain: 'S-S-S-D-R' — Sovereign, Socialist, Secular, Democratic, Republic",
      "Rights order: 'Every Free Indian Can Celebrate Remedies' — Equality, Freedom, against Exploitation, Cultural & educational, Constitutional Remedies",
      "73/74 pair: '73 = 7+3 = 10 fingers in the soil (villages); 74 = 7+4 = 11 floors up (cities)'",
      "Lok = Lower house = Limited life (5 years); Rajya = Royal = Regular/permanent",
    ],
    oneMinuteRevision:
      "Constitution: adopted 26 Nov 1949, in force 26 Jan 1950, drafted under Dr Ambedkar — the longest written constitution. Preamble: Sovereign Socialist Secular Democratic Republic (Socialist/Secular added by 42nd Amendment 1976). Six Fundamental Rights; Articles 14 (equality), 19 (freedoms), 21 (life & liberty), 32 (remedies — heart and soul). Parliament = President + Lok Sabha (5 years) + Rajya Sabha (permanent). President = head of state; PM = head of government. States mirror it: Governor, CM, Vidhan Sabha. 73rd = Panchayats, 74th = Municipalities. Judiciary: Supreme Court, 25 High Courts.",
  },

  // ==========================================================================
  // GK 3 — Indian Culture & Freedom Struggle
  // ==========================================================================
  {
    id: "gk-03-culture-freedom-struggle",
    examCode: "MTS",
    paper: "Paper I",
    subject: "General Awareness — Simple Notes",
    syllabusTopic: "Indian Culture & Freedom Struggle — movements, personalities and milestones",
    chapterNumber: 3,
    beginnerExplanation:
      "India won its freedom in 1947 after a struggle that lasted ninety years, and its culture is thousands of years older still. The freedom struggle is a chain of stories: the 1857 revolt, the founding of the Congress in 1885, Gandhi's great movements, and finally Independence. Culture is a second map to learn: the classical dances, the two streams of music, the festivals and the great monuments. The exam asks 1 to 3 questions from this topic, and they are always about famous names and dates.",
    whyThisTopicExists:
      "A postal employee serves the nation that these movements built — and India Post itself carried the freedom struggle: revolutionary newspapers travelled as book post, and the Department's own postal workers joined the 1946 Royal Indian Navy-era upsurge era strikes. The exam tests your grip on the national story — dates, movements, personalities — because every government servant is expected to know how the Republic was born.",
    realPostalExample:
      "In 1930, during the Civil Disobedience Movement, volunteers across India mailed handbills calling for the boycott of foreign cloth. The Department of Posts of the day carried those very articles — the British-controlled postal system delivering the seeds of its own government's defeat. Mail has always been a weapon of history, which is why a postman today is the heir of that story.",
    visualWorkflow: [
      "Anchor the timeline: 1857 (first revolt) → 1885 (Congress born) → 1905 (Bengal partition) → 1919 (Jallianwala) → 1920 (Non-Cooperation) → 1930 (Dandi) → 1942 (Quit India) → 1947 (freedom)",
      "Match every movement to its leader and its one-line demand",
      "Learn the personalities by their titles: Gandhi (Mahatma/Bapu), Patel (Iron Man/Sardar), Tilak (Lokmanya), Nehru (Chacha)",
      "List the eight classical dances with their home states",
      "Split music into two families: Hindustani (north) and Carnatic (south)",
      "Fix five UNESCO heritage sites with their states",
      "Close with the cultural thread: festivals of harvest and light that the whole country shares",
    ],
    detailedExplanation:
      "The freedom struggle begins with the Revolt of 1857 — called the First War of Independence by Vinayak Damodar Savarkar. It began with sepoys at Meerut on 10 May 1857, was sparked by the greased-cartridge rumours, and was led in the north by the last Mughal, Bahadur Shah Zafar, in Delhi; Rani Lakshmibai of Jhansi and Nana Sahib and Tantia Tope in central India; and Kunwar Singh in Bihar. The revolt was crushed by 1858, the East India Company was abolished, and India passed directly to the Crown — but the story had begun.\n\nThe Indian National Congress was founded in December 1885 in Bombay, at Gokuldas Tejpal Sanskrit College, by 72 delegates; a retired British civil servant, A O Hume, helped bring it into being, and Womesh Chandra Bonnerjee presided over the first session. The partition of Bengal by Lord Curzon in 1905 gave the movement its first mass weapon — the Swadeshi movement to boycott British goods and burn foreign cloth. Bal Gangadhar Tilak ('Swaraj is my birthright and I shall have it') pushed for assertive action, while Gopal Krishna Gokhale was Gandhi's political guru. The Home Rule Leagues of Tilak and Annie Besant (1916) demanded self-government.\n\nThen came the turn to mass struggle. On 13 April 1919, General Dyer's troops fired on a peaceful gathering at Jallianwala Bagh in Amritsar, killing hundreds — the wound that changed the nation's mood. Gandhi launched the Non-Cooperation Movement in 1920 (boycott of courts, councils, schools and foreign cloth), calling it off in February 1922 after the violence at Chauri Chaura, where a police station was burned with policemen inside. The Simon Commission (1928) — an all-white commission with no Indian member — was greeted with black flags and the slogan 'Simon, go back'; Lala Lajpat Rai was injured in a lathi charge against it in Lahore and died weeks later. On 12 March 1930, Gandhi marched 241 miles from Sabarmati to Dandi and broke the salt law, launching the Civil Disobedience Movement. The Quit India Movement began on 8 August 1942 with Gandhi's call of 'Do or Die'; almost the entire leadership was jailed the next morning. Subhas Chandra Bose — Netaji — escaped house arrest, reached Germany and then Southeast Asia, and rebuilt the Indian National Army (INA), giving it the slogans 'Jai Hind' and 'Dilli Chalo'. The INA trials of 1945 stirred the nation; the naval mutiny of 1946 showed the Raj that even the armed forces could no longer be relied upon. At midnight on 14-15 August 1947, India awoke to 'life and freedom' — in Nehru's words, a tryst with destiny — but partitioned, with Pakistan carved out and lakhs of people displaced in the tragedy of Partition.\n\nThe personalities carry the story: Mohandas Karamchand Gandhi — the Mahatma — returned from South Africa in January 1915 and built his method of satyagraha; Jawaharlal Nehru became free India's first Prime Minister; Sardar Vallabhbhai Patel — the Iron Man — merged over 560 princely states into the Union and became the first Home Minister (his birthplace Karamsad and his statue, the Statue of Unity at Kevadia, Gujarat — the world's tallest statue — are exam favourites); Bhagat Singh and Batukeshwar Dutt threw the harmless bomb in the Central Legislative Assembly in 1929, and Bhagat Singh, Rajguru and Sukhdev were hanged on 23 March 1931; Sarojini Naidu, the Nightingale of India, was the first Indian woman President of the Congress (Kanpur, 1925); and Dr Ambedkar, born in Mhow, led the fight against untouchability.\n\nCulture is the second half of the topic. India recognises eight classical dances: Bharatanatyam (Tamil Nadu), Kathak (northern India — Lucknow and Jaipur gharanas), Kathakali and Mohiniyattam (Kerala), Kuchipudi (Andhra Pradesh), Odissi (Odisha), Manipuri (Manipur) and Sattriya (Assam — the newest, recognised in 2000). Music runs in two streams — Hindustani in the north (associated with performers like Pandit Ravi Shankar, the sitar, and Khayal and Dhrupad forms) and Carnatic in the south. India's UNESCO World Heritage Sites include the Taj Mahal (Agra, 1983), Agra Fort, the Ajanta and Ellora caves (Maharashtra), the Sun Temple at Konark (Odisha), the churches and convents of Goa, Hampi and Pattadakal (Karnataka), Kaziranga and Manas national parks (Assam), the Sundarbans and Darjeeling Mountain Railway of West Bengal, and the Qutb Minar and Red Fort of Delhi. The festivals that bind the country — Diwali (the festival of lights), Holi (colours of spring), Eid, Christmas, and the harvest festivals that change name from region to region: Baisakhi (Punjab), Pongal (Tamil Nadu), Onam (Kerala), Bihu (Assam) — complete the picture of one civilisation, many celebrations.",
    importantRules: [
      {
        ruleNumber: "History Fact 1",
        ruleText: "The Indian National Congress was founded in 1885; its first session was presided over by W C Bonnerjee.",
        plainExplanation: "1885 is the one date to never miss; A O Hume's role as founder-assistant is the usual second question.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "History Fact 2",
        ruleText: "The Non-Cooperation Movement (1920) was withdrawn after the Chauri Chaura incident (1922); the Civil Disobedience Movement began with the Dandi March of 1930.",
        plainExplanation: "Gandhi called off a whole movement over one violent incident — that discipline is the most-asked fact about him.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "History Fact 3",
        ruleText: "The Quit India Movement was launched on 8 August 1942 with the slogan 'Do or Die'.",
        plainExplanation: "August 1942 plus the slogan is a complete one-mark answer; remember the slogan's owner — Gandhi.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "History Fact 4",
        ruleText: "Bhagat Singh, Rajguru and Sukhdev were executed on 23 March 1931.",
        plainExplanation: "23 March is observed as Martyrs' Day (Shaheed Diwas) — the date appears in exams almost every cycle.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "History Fact 5",
        ruleText: "Sardar Patel is called the Iron Man of India for integrating the princely states.",
        plainExplanation: "Over 560 states merged into the Union under his leadership; the Statue of Unity (world's tallest statue) honours him in Gujarat.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "History Fact 6",
        ruleText: "India has eight classical dances; Sattriya (Assam) is the most recently recognised (2000).",
        plainExplanation: "Match every dance to its state — Bharatanatyam-Tamil Nadu, Kathakali-Kerala, Odissi-Odisha, Kuchipudi-Andhra, Manipuri-Manipur, Kathak-north India, Mohiniyattam-Kerala, Sattriya-Assam.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Timeline chain: 1857 → 1885 → 1905 → 1919 → 1920 → 1930 → 1942 → 1947",
      "Movements and their immediate causes and withdrawals (Chauri Chaura)",
      "Personalities and titles: Mahatma, Lokmanya, Iron Man, Netaji, Nightingale of India",
      "Jallianwala Bagh (13 April 1919, General Dyer)",
      "Classical dances with states; Hindustani vs Carnatic",
      "UNESCO sites: Taj Mahal (1983), Konark, Hampi, Kaziranga",
    ],
    pyqs: [
      {
        year: 2018,
        examCode: "MTS",
        question: "The Non-Cooperation Movement was called off by Gandhiji following which incident?",
        answer: "Chauri Chaura incident (1922)",
        explanation: "A violent mob burned a police station at Chauri Chaura in February 1922; Gandhi, committed to non-violence, withdrew the entire movement within days.",
      },
      {
        year: 2016,
        examCode: "POSTMAN_MG",
        question: "The Dandi March of 1930 was undertaken to break which law?",
        answer: "The Salt Law",
        explanation: "Gandhi walked 241 miles from Sabarmati Ashram to the sea at Dandi and picked up salt, breaking the British monopoly — the opening act of the Civil Disobedience Movement.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question: "Who was the first Indian woman to preside over the Indian National Congress?",
        answer: "Sarojini Naidu",
        explanation: "The Nightingale of India presided over the Kanpur session of 1925 — a favourite fact because many wrongly guess Annie Besant (who presided in 1917 but was Irish-born).",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question: "The Statue of Unity, the world's tallest statue, commemorates which leader?",
        answer: "Sardar Vallabhbhai Patel",
        explanation: "The 182-metre statue stands facing the Sardar Sarovar Dam in Gujarat — the Iron Man who integrated the princely states.",
      },
    ],
    memoryTricks: [
      "Timeline sentence: 'In 1857 we fought, in 1885 we gathered, in 1905 we burned cloth, in 1919 we bled, in 1920 we walked out, in 1930 we made salt, in 1942 we said quit, in 1947 we were free'",
      "Titles ladder: Mahatma-Gandhi, Lokmanya-Tilak, Netaji-Bose, Iron Man-Patel, Chacha-Nehru, Nightingale-Sarojini Naidu",
      "Classical dances by state: 'KKMM-BKO' — Kathakali/Kerala, Kuchipudi/Andhra, Manipuri/Manipur, Mohiniyattam/Kerala, Bharatanatyam/Tamil Nadu, Kathak/north, Odissi/Odisha (plus Sattriya/Assam)",
      "Quit India date: 8-8-42 — three even digits then the answer (Gandhi's 'Do or Die')",
    ],
    oneMinuteRevision:
      "1857 revolt (Rani Lakshmibai, Bahadur Shah Zafar) → Congress founded 1885 (W C Bonnerjee president) → Bengal partition 1905, Swadeshi → Jallianwala Bagh 13 April 1919 → Non-Cooperation 1920, withdrawn after Chauri Chaura 1922 → Simon Commission 1928, 'Simon go back' → Dandi March 1930, Civil Disobedience → Quit India 8 August 1942, 'Do or Die' → INA under Bose ('Jai Hind') → Independence 15 August 1947. Personalities: Gandhi (Mahatma), Nehru (first PM), Patel (Iron Man — Statue of Unity), Tilak (Lokmanya), Bhagat Singh (hanged 23 March 1931), Sarojini Naidu (first Indian woman Congress president). Eight classical dances; Hindustani north, Carnatic south; Taj Mahal UNESCO-listed 1983.",
  },

  // ==========================================================================
  // GK 4 — General Knowledge
  // ==========================================================================
  {
    id: "gk-04-general-knowledge",
    examCode: "MTS",
    paper: "Paper I",
    subject: "General Awareness — Simple Notes",
    syllabusTopic: "General Knowledge — everyday national and international facts",
    chapterNumber: 4,
    beginnerExplanation:
      "General Knowledge is the layer of famous facts every educated Indian is expected to carry: the national anthem and who wrote it, the days the nation celebrates, the Indians who won Nobel Prizes, the first satellite and the first Indian in space. None of it changes from year to year — that is its beauty. Learn it once, and it pays marks in every exam you ever write, including this one.",
    whyThisTopicExists:
      "The exam's General Awareness block asks 10 questions across five topics, and 'General Knowledge' is the everyday-facts bucket. For a postal employee these facts are also professional tools: World Post Day (9 October) and National Postal Day (10 October) are your Department's own festivals, and customers expect a government servant to know the national symbols and important days.",
    realPostalExample:
      "On 9 October, a branch postmaster in a village decorates her office for World Post Day — the anniversary of the founding of the Universal Postal Union in 1874, in Bern, Switzerland. A customer asks why the tricolour's chakra has 24 spokes, and she explains: the Ashoka Chakra stands for the wheel of law, always in motion, 24 hours of the day. General knowledge, used in service, on a postal day — everything in this chapter meets at that counter.",
    visualWorkflow: [
      "Start with the national symbols — flag, anthem, song, emblem, animal, bird, flower, tree",
      "Learn the important days month by month, giving each a one-line reason",
      "Collect the Indian Nobel winners: Tagore, Mother Teresa, Amartya Sen, Satyarthi (plus the India-born scientists)",
      "Fix the space firsts: Aryabhata 1975, Rakesh Sharma 1984, Mangalyaan 2014, Chandrayaan-3 2023",
      "Add the United Nations basics: founded 24 October 1945, five permanent members",
      "Finish with sports firsts and awards: cricket World Cups 1983 and 2011, Bharat Ratna",
      "Revise as pairs — each fact paired with its year or its owner, never alone",
    ],
    detailedExplanation:
      "The national symbols are the face of the Republic. The national flag is a horizontal tricolour of deep saffron (courage and sacrifice), white (peace and truth) and India green (faith and prosperity), with the Ashoka Chakra — a 24-spoked navy-blue wheel from the Lion Capital of Sarnath — at its centre; it was adopted on 22 July 1947, and the ratio of width to length is 2:3. The national anthem, 'Jana Gana Mana', was composed in Bengali by Rabindranath Tagore and adopted in its Hindi version by the Constituent Assembly on 24 January 1950; it runs about 52 seconds when sung in the formal style. The national song, 'Vande Mataram', comes from Bankim Chandra Chattopadhyay's 1882 novel Anandamath, and holds equal status with the anthem. The state emblem is an adaptation of the Lion Capital of Ashoka at Sarnath (three lions visible, the fourth hidden), with 'Satyameva Jayate' — truth alone triumphs — from the Mundaka Upanishad written below it in Devanagari. The national animal is the tiger (Project Tiger began 1973), the national bird is the peacock, the national flower is the lotus, the national tree is the banyan, the national aquatic animal is the river dolphin, and the national heritage animal is the elephant.\n\nThe important days of the calendar: 12 January — National Youth Day (Swami Vivekananda's birth anniversary); 26 January — Republic Day; 30 January — Martyrs' Day (Gandhi's assassination, 1948); 28 February — National Science Day (Raman Effect, 1928); 22 March — World Water Day; 7 April — World Health Day; 1 May — International Labour Day; 21 June — International Yoga Day (declared by the UN in 2014 on India's initiative); 15 August — Independence Day; 5 September — Teachers' Day (Dr S Radhakrishnan's birthday); 14 September — Hindi Diwas; 2 October — Gandhi Jayanti (also International Day of Non-Violence); 8 October — Indian Air Force Day; 9 October — World Post Day (UPU founded, Bern, 1874); 10 October — National Postal Day; 14 November — Children's Day (Nehru's birthday); 26 November — Constitution Day; 1 December — World AIDS Day; 10 December — Human Rights Day (UDHR adopted 1948); 16 December — Vijay Diwas (1971 victory); 22 December — National Mathematics Day (Srinivasa Ramanujan's birthday).\n\nAwards and honours: the Bharat Ratna is India's highest civilian award, instituted in 1954 — its first recipient was C Rajagopalachari (along with S Radhakrishnan and C V Raman), and Indira Gandhi was the first woman to receive it. The Param Vir Chakra is the highest wartime gallantry award (first recipient: Major Somnath Sharma); the Ashoka Chakra is the peacetime equivalent. The Nobel Prizes began in 1901 under Alfred Nobel's will. Rabindranath Tagore won the Literature prize in 1913 — the first Indian and first non-European laureate. Mother Teresa (born in Skopje) won Peace in 1979; Amartya Sen won Economics in 1998; Kailash Satyarthi shared Peace in 2014. Indians born abroad add to the list: Har Gobind Khorana (Medicine, 1968), S Chandrasekhar (Physics, 1983), and Venkatraman Ramakrishnan (Chemistry, 2009). The Ramon Magsaysay Award, often called Asia's Nobel, went to Indians including Verghese Kurien (1963) and Kiran Bedi (1994).\n\nScience and space firsts: Aryabhata, India's first satellite, launched 19 April 1975. Rakesh Sharma became the first Indian in space in April 1984 aboard the Soviet Soyuz T-11 — his reply to Indira Gandhi's question about how India looked from space was 'Saare Jahan Se Achha'. Kalpana Chawla (born in Karnal) became the first woman of Indian origin in space in 1997; Sunita Williams (of Indian descent) is among the most-flown astronauts. Chandrayaan-1 (2008) discovered water molecules on the Moon; Mangalyaan (Mars Orbiter Mission, 2014) reached Mars orbit in the first attempt — a world first; and Chandrayaan-3 soft-landed near the lunar south pole on 23 August 2023, making India the fourth nation to land on the Moon and the first near the south pole. The green revolution is associated with M S Swaminathan, and the white revolution (Operation Flood) with Verghese Kurien, the Milkman of India.\n\nThe United Nations was founded on 24 October 1945 after the Second World War; its principal organs include the General Assembly, the Security Council, the International Court of Justice (at The Hague) and the Secretariat. The Security Council has five permanent members — the United States, the United Kingdom, France, Russia and China — each holding the veto; India has been elected a non-permanent member several times and is a leading candidate in the reform debate. The UN's headquarters is in New York; its first Secretary-General was Trygve Lie. In sports, India won the cricket World Cup in 1983 under Kapil Dev and in 2011 under M S Dhoni; Abhinav Bindra won India's first individual Olympic gold (Beijing 2008, 10-metre air rifle); Neeraj Chopra won independent India's first athletics gold (javelin, Tokyo 2020/21); and the hockey team's eight Olympic golds remain an Olympic record. The Olympics are held every four years; the modern games began in Athens in 1896, revived by Pierre de Coubertin.",
    importantRules: [
      {
        ruleNumber: "GK Fact 1",
        ruleText: "The national anthem 'Jana Gana Mana' was written by Rabindranath Tagore; the national song 'Vande Mataram' was written by Bankim Chandra Chattopadhyay.",
        plainExplanation: "Anthem and song are two different works by two different men — the single most-confused pair in this topic.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "GK Fact 2",
        ruleText: "The state emblem is adapted from the Lion Capital of Ashoka at Sarnath, with the motto 'Satyameva Jayate' — truth alone triumphs.",
        plainExplanation: "Three lions visible, the fourth always hidden from view — a classic picture-question. The motto comes from the Mundaka Upanishad.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "GK Fact 3",
        ruleText: "World Post Day is 9 October (UPU founded 1874); National Postal Day is 10 October.",
        plainExplanation: "Every India Post aspirant must own these two dates — the Department's own days of the year.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "GK Fact 4",
        ruleText: "Rabindranath Tagore won the Nobel Prize in Literature in 1913 — the first Indian Nobel laureate.",
        plainExplanation: "He won for Gitanjali. Mother Teresa (Peace 1979), Amartya Sen (Economics 1998) and Kailash Satyarthi (Peace 2014) complete the Indian citizens' list.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "GK Fact 5",
        ruleText: "Aryabhata (1975) was India's first satellite; Rakesh Sharma (1984) was the first Indian in space.",
        plainExplanation: "Both are 'firsts' questions asked again and again — pair each with its year.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "GK Fact 6",
        ruleText: "The UN was founded on 24 October 1945; its five permanent Security Council members are the USA, UK, France, Russia and China.",
        plainExplanation: "Learn the date and the P5 as one unit — and remember the question 'is India a permanent member? No.'",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "National symbols — anthem/song writers, emblem source, chakra's 24 spokes",
      "Important days with their reasons — especially 9/10 October (post days), 26 January, 2 October, 14 November, 5 September",
      "Indian Nobel laureates with fields and years",
      "Space firsts: Aryabhata, Rakesh Sharma, Chandrayaan-3 (23 August 2023)",
      "UN founding, permanent members, headquarters",
      "Sports firsts: 1983 and 2011 World Cups, Abhinav Bindra, Neeraj Chopra",
    ],
    pyqs: [
      {
        year: 2019,
        examCode: "MTS",
        question: "World Post Day is celebrated every year on which date?",
        answer: "9 October",
        explanation: "It marks the anniversary of the founding of the Universal Postal Union in 1874 in Bern, Switzerland. India follows it with National Postal Day on 10 October.",
      },
      {
        year: 2017,
        examCode: "POSTMAN_MG",
        question: "Who wrote the national song of India, 'Vande Mataram'?",
        answer: "Bankim Chandra Chattopadhyay",
        explanation: "It appears in his 1882 novel Anandamath. Rabindranath Tagore wrote the national anthem, 'Jana Gana Mana' — keep the two men and the two songs separate.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question: "India's first satellite, launched in 1975, was named after which ancient mathematician?",
        answer: "Aryabhata",
        explanation: "Aryabhata, launched on 19 April 1975 with Soviet assistance, honoured the fifth-century mathematician-astronomer of the same name.",
      },
      {
        year: 2018,
        examCode: "POSTMAN_MG",
        question: "Which Indian won the Nobel Prize in Economic Sciences in 1998?",
        answer: "Amartya Sen",
        explanation: "Sen won for his work on welfare economics, poverty and famines — after Tagore (1913) and Mother Teresa (1979) in the Indian citizens' line.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "Chandrayaan-3 achieved a soft landing near which part of the Moon in August 2023?",
        answer: "The lunar south pole",
        explanation: "On 23 August 2023 India became the first country to soft-land near the Moon's south pole, and the fourth to land on the Moon at all.",
      },
    ],
    memoryTricks: [
      "Two songs, two Bengalis: Tagore sang the anthem (Jana Gana Mana), Bankim wrote the song (Vande Mataram)",
      "Post days: '9 the world, 10 the nation' — World Post Day 9 October, National Postal Day 10 October",
      "Indian civilian Nobels: 'T-T-A-S' — Tagore 1913, Teresa 1979, Amartya 1998, Satyarthi 2014",
      "UN's birthday: 24 October 1945 — 'UN is 24, born in October'",
      "Firsts ladder: first satellite Aryabhata (1975), first Indian in space Rakesh Sharma (1984), first Mars attempt Mangalyaan (2014) — each first, a different decade",
    ],
    oneMinuteRevision:
      "Flag: tricolour with 24-spoke Ashoka Chakra (adopted 22 July 1947). Anthem 'Jana Gana Mana' — Tagore; song 'Vande Mataram' — Bankim Chandra. Emblem: Lion Capital of Sarnath, 'Satyameva Jayate'. Tiger, peacock, lotus, banyan. Days: 26 Jan Republic, 15 Aug Independence, 2 Oct Gandhi Jayanti, 5 Sept Teachers, 14 Nov Children, 9 Oct World Post, 10 Oct National Postal, 26 Nov Constitution. Nobels: Tagore 1913, Teresa 1979, Sen 1998, Satyarthi 2014. Aryabhata 1975; Rakesh Sharma 1984 ('Saare Jahan Se Achha'); Mangalyaan 2014 first-attempt Mars; Chandrayaan-3 south pole 23 Aug 2023. UN 24 Oct 1945, P5: US, UK, France, Russia, China. World Cups 1983 and 2011.",
  },

  // ==========================================================================
  // GK 5 — Ethics & Morale Study
  // ==========================================================================
  {
    id: "gk-05-ethics-morale",
    examCode: "MTS",
    paper: "Paper I",
    subject: "General Awareness — Simple Notes",
    syllabusTopic: "Ethics & Morale Study — right conduct in public service",
    chapterNumber: 5,
    beginnerExplanation:
      "Ethics is the study of right and wrong; morale is the spirit with which you do the right thing. In public service this becomes very practical: a postal employee handles crores of rupees of other people's money and lakhs of private letters every day. The seven values you will read here — honesty, integrity, responsibility, empathy, impartiality, confidentiality and accountability — are not decoration; they are the reason a village trusts its postman more than any other government official.",
    whyThisTopicExists:
      "The exam syllabus lists 'Ethics and morale study' as its own topic because the Department of Posts is built on trust. Money orders, savings deposits, insurance policies — customers hand over their savings to a counter they cannot see inside. The examiner checks whether you understand right conduct in public service: what to do when a customer overpays, why a customer's address is a secret, and what integrity means when nobody is watching.",
    realPostalExample:
      "A Gramin Dak Sevak in a hill village collects Rs 50,000 in cash for a savings deposit. No supervisor is present; nobody would ever know if Rs 500 went missing. But the GDS counts the money in front of the customer, writes the receipt to the last rupee, and deposits the full sum the same evening — because that is what the uniform means. Years later, when the same village's savings travel through his hands for weddings and emergencies, no one demands an audit. That trust is ethics, converted into the most valuable thing India Post owns.",
    visualWorkflow: [
      "Learn the seven values one by one, each with its postal example",
      "Split the easy confusions: honesty vs integrity; responsibility vs accountability",
      "Practise the classic dilemmas: overpayment, the tempting colleague, the influential caller",
      "Understand why secrecy of mail is a legal duty, not just politeness",
      "Learn the two citizen tools: RTI (2005) and CPGRAMS — transparency and grievance redress",
      "Close with the citizen's charter idea — service standards a citizen can expect",
      "Self-test: for each dilemma, say the right action and the value behind it",
    ],
    detailedExplanation:
      "Ethics in public service rests on a small set of values that are easy to state and hard to live. Honesty is the first: never take what is not yours — not a rupee of the customer's change, not a stamp from stock, not a favour for a friend. Honesty is what others see. Integrity is honesty turned inward: being the same person when nobody is watching. An employee with integrity does not split into a rule-follower at the counter and a rule-breaker in the store room. Responsibility means owning your work: if you accepted a registered article, its safe custody is yours; if you made an error in a savings ledger, correcting it is yours; 'someone else will handle it' is the sentence responsibility deletes. Accountability is responsibility made answerable: keeping records, being ready to explain, accepting consequences when the explanation fails. The two work as a pair — responsibility is internal, accountability is the external answer.\n\nEmpathy is the ability to feel what the customer feels. A village elder who cannot read needs the counter assistant to read out the money order form without irritation; a widow claiming her late husband's savings needs patience, not process-language. Impartiality means the mail does not see caste, religion, wealth or politics — every addressee is an addressee, and the delivery queue has no VIP lane for the influential. Confidentiality is the postal speciality. A customer's address, the balance in a savings account, the very existence of a registered letter — none of it may be shared with a third party, however important. The secrecy of mail is not just an ethical norm; the Post Office Act makes wrongful disclosure an offence. The seventh value, punctuality or service-orientation, completes the set: mail has no value if it arrives when it likes — the promise of India Post is a promise of time.\n\nNow the classic dilemmas, exactly as exams frame them. First: a customer pays Rs 500 for a Rs 300 article and walks off without counting. The right action — call the customer back and return Rs 200 at once. The value — honesty. Second: a senior colleague suggests taking home the unused stamps at the counter because 'they will only be written off'. The right action — refuse politely and, if it continues, report through proper channels. The value — integrity plus accountability. Third: a politically connected person demands to know whether his rival in the village receives money orders, and from whom. The right action — refuse; the information is protected. The value — confidentiality. Fourth: a rich customer's parcel gets priority attention while a poor customer waits. The right action — first come, first served. The value — impartiality. In every case the answer has the same shape: follow the rule, protect the citizen, report wrongdoing through the proper channel.\n\nTwo citizen-facing tools complete the ethics picture. The Right to Information Act, 2005 gives every citizen the power to ask any public authority — including the Department of Posts — for information about its working, with time-bound replies and penalties for wrongful denial; transparency is ethics enforced by law. CPGRAMS (Centralized Public Grievance Redress and Monitoring System) is the online portal where any citizen can lodge a grievance against a government department and track its resolution; grievance redress is accountability made practical. Finally, every department publishes a Citizen's Charter — a public list of the standards a citizen may expect (time to deliver a money order, time to open a savings account) and the remedy when the standard fails. A charter is a promise on paper; the values above are what keep the promise.\n\nOne caution to carry into the exam: ethics questions are worded as situations, not definitions. Do not memorise the values alone — practise matching each situation to its value. And remember the master test that covers all seven at once, the test every postman already knows: would I be comfortable if what I am doing appeared on the notice board of my own office tomorrow?",
    importantRules: [
      {
        ruleNumber: "Ethics Value 1",
        ruleText: "Honesty: never take what is not yours — in cash, stamps or favours.",
        plainExplanation: "The base value of a cash-handling service. The classic exam case is returning a customer's overpayment instantly and unsupervised.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Ethics Value 2",
        ruleText: "Integrity: the same conduct watched or unwatched.",
        plainExplanation: "Honesty is seen by others; integrity is what you are alone. The 'unused stamps' dilemma tests integrity specifically.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Ethics Value 3",
        ruleText: "Confidentiality: a customer's address, transactions and mail are secrets.",
        plainExplanation: "Wrongful disclosure of mail matters is a punishable offence, not a courtesy issue — the strongest 'wrong answer' in exam dilemmas.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Ethics Value 4",
        ruleText: "Impartiality: the queue has no VIP lane.",
        plainExplanation: "Service order is first come, first served — caste, religion, wealth and influence are invisible to the mail.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Ethics Value 5",
        ruleText: "The Right to Information Act was enacted in 2005.",
        plainExplanation: "RTI is transparency by law — any citizen may ask, and the authority must answer in time. Pair it with CPGRAMS for grievances.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "The seven values with one-line definitions and postal examples",
      "Honesty vs integrity; responsibility vs accountability — the two classic confusions",
      "Situation-based questions: overpayment, tempting colleague, influential caller",
      "Secrecy of mail as a legal duty",
      "RTI Act 2005 and CPGRAMS — the citizen's tools",
      "The Citizen's Charter idea — published service standards",
    ],
    pyqs: [
      {
        year: 2019,
        examCode: "MTS",
        question: "A customer overpays at the counter and leaves. What is the correct course of action for the official?",
        answer: "Call the customer back and return the excess immediately",
        explanation: "Honesty does not wait for a supervisor or an audit — the money belongs to the customer and is returned the moment the error is noticed.",
      },
      {
        year: 2018,
        examCode: "POSTMAN_MG",
        question: "The Right to Information Act came into force in which year?",
        answer: "2005",
        explanation: "The RTI Act, 2005 turned transparency into an enforceable citizen's right, with time-bound replies and penalties for wrongful denial.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question: "Which value is tested when an official behaves identically whether or not a supervisor is present?",
        answer: "Integrity",
        explanation: "Honesty is outward conduct; integrity is the settled character beneath it — the same person watched or unwatched.",
      },
      {
        year: 2017,
        examCode: "POSTMAN_MG",
        question: "Can a postal official disclose to a third person the details of a customer's savings account?",
        answer: "No — disclosure of customer information is prohibited and punishable",
        explanation: "Confidentiality protects the customer's address, balances and transactions; even enquiries from influential persons must be refused.",
      },
    ],
    memoryTricks: [
      "The seven values as a week: Honesty Monday, Integrity Tuesday, Responsibility Wednesday, Empathy Thursday, Impartiality Friday, Confidentiality Saturday, Accountability Sunday",
      "Pairs that confuse: 'Honesty is seen, Integrity is felt'; 'Responsibility is inside, Accountability is the answer outside'",
      "The master test: 'Would this look right on my office notice board tomorrow?' — one question covering all seven values",
      "Citizen's toolkit: RTI asks the questions, CPGRAMS lodges the complaints, the Charter publishes the promises",
    ],
    oneMinuteRevision:
      "Seven values: honesty (never take what is not yours), integrity (same watched or unwatched), responsibility (own your work), empathy (feel the customer), impartiality (no VIP queue), confidentiality (addresses and balances are secrets — legally), accountability (answer for your actions). Dilemmas: overpayment — return at once; tempting colleague — refuse and report; influential caller — refuse disclosure. RTI Act 2005 for transparency, CPGRAMS for grievances, Citizen's Charter for published service standards.",
  },
];
