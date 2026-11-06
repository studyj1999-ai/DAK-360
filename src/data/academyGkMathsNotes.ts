/**
 * DAK 360 Academy — GK & Maths Simple Notes (Paper I · Part B)
 * ─────────────────────────────────────────────────────────────
 * Coaching-institute-style quick notes for the MTS / Postman /
 * Mail Guard exam: General Awareness (10 questions) + Basic
 * Arithmetic (10 questions). Every topic carries simple
 * explanations, compact key facts, one solved example, a memory
 * trick and two practice questions with answers.
 *
 * Content rule: standard, verifiable school-level facts only —
 * and every solved example is arithmetically exact.
 */

export interface NoteFact {
  label: string;
  value: string;
}

export interface NoteSubTopic {
  heading: string;
  /** 2–4 simple sentences, zero jargon. */
  text: string;
  /** Compact key facts / formulas. */
  facts: NoteFact[];
}

export interface GkMathsTopic {
  id: string;
  subject: "gk" | "maths";
  label: string;
  icon:
    | "globe"
    | "landmark"
    | "sparkles"
    | "flag"
    | "heart"
    | "calculator"
    | "percent"
    | "coins"
    | "banknote"
    | "users"
    | "clock"
    | "route"
    | "divide";
  tone: "rose" | "amber" | "emerald" | "violet" | "teal" | "orange" | "fuchsia" | "lime";
  /** One-line why-this-matters. */
  tagline: string;
  /** 2–4 per topic. */
  subTopics: NoteSubTopic[];
  solvedExample: { question: string; steps: string[]; answer: string };
  memoryTrick: string;
  /** 2 per topic. */
  practice: { question: string; answer: string }[];
}

export const gkMathsTopics: GkMathsTopic[] = [
  /* ─────────────────────────────── GK ─────────────────────────────── */

  {
    id: "gk-geography",
    subject: "gk",
    label: "Indian Geography",
    icon: "globe",
    tone: "rose",
    tagline: "Rivers, states, peaks and neighbours — these facts repeat in almost every shift of the exam.",
    subTopics: [
      {
        heading: "States and Union Territories",
        text: "India is a union of states and union territories. States have their own governments, while union territories are run mostly by the centre through an administrator. Knowing the counts and a few famous states for each direction is enough for the exam.",
        facts: [
          { label: "India today", value: "28 states + 8 union territories" },
          { label: "Largest state (area)", value: "Rajasthan" },
          { label: "Smallest state (area)", value: "Goa" },
          { label: "Most populous state", value: "Uttar Pradesh" },
          { label: "Newest state", value: "Telangana (formed 2 June 2014)" },
          { label: "Capital of India", value: "New Delhi" },
        ],
      },
      {
        heading: "Rivers",
        text: "Rivers are asked in almost every exam. Remember the Ganga system in the north, the big peninsular rivers flowing into the sea, and which city sits on which river.",
        facts: [
          { label: "Longest river in India", value: "Ganga (about 2,525 km)" },
          { label: "Longest peninsular river", value: "Godavari, called Dakshin Ganga" },
          { label: "Ganga's tributaries", value: "Yamuna, Ghaghara, Gandak, Kosi" },
          { label: "River through Delhi", value: "Yamuna" },
          { label: "Rivers of Punjab", value: "Sutlej, Beas, Ravi, Chenab, Jhelum (Indus tributaries)" },
        ],
      },
      {
        heading: "Mountains and Peaks",
        text: "The Himalayas guard India's north, and examiners love asking for the highest peaks and the ranges. Kangchenjunga is the highest peak within India, while Mount Everest is the world's highest.",
        facts: [
          { label: "Highest peak in India", value: "Kangchenjunga (8,586 m, Sikkim)" },
          { label: "World's highest peak", value: "Mount Everest (8,849 m, Nepal)" },
          { label: "Oldest mountain range", value: "Aravalli Range" },
          { label: "Three Himalayan ranges", value: "Himadri (Greater), Himachal (Lesser), Shivalik (Outer)" },
          { label: "Southernmost point of India", value: "Indira Point, Great Nicobar" },
        ],
      },
      {
        heading: "Neighbours and Borders",
        text: "India shares land borders with seven countries and sea borders with a few more. The longest land border is with Bangladesh, and Sri Lanka sits just across a narrow sea channel.",
        facts: [
          { label: "Land neighbours (7)", value: "Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar" },
          { label: "Longest land border", value: "Bangladesh (about 4,096 km)" },
          { label: "Across the Palk Strait", value: "Sri Lanka" },
          { label: "Line of Control", value: "Divides Jammu and Kashmir between India and Pakistan" },
          { label: "McMahon Line", value: "Border between India and China" },
        ],
      },
    ],
    solvedExample: {
      question: "Which is the highest mountain peak located in India?",
      steps: [
        "Recall the top peaks: Mount Everest (8,849 m) is the world's highest, but it lies fully in Nepal.",
        "Kangchenjunga (8,586 m) stands on the border of Nepal and the Indian state of Sikkim, so it is the highest peak within India.",
        "K2 is taller (8,611 m) but lies in the Pakistan-administered part of Jammu and Kashmir, so exams do not count it as India's highest peak.",
      ],
      answer: "Kangchenjunga — 8,586 m, in Sikkim.",
    },
    memoryTrick:
      "Neighbours on the fence: BBC + MNPA — Bangladesh, Bhutan, China, Myanmar, Nepal, Pakistan, Afghanistan. Seven friends, one fence.",
    practice: [
      {
        question: "How many states and union territories does India have today?",
        answer: "28 states and 8 union territories (Telangana in 2014 was the newest state; Jammu and Kashmir became a UT in 2019).",
      },
      {
        question: "Which is the longest peninsular river of India?",
        answer: "Godavari — also called Dakshin Ganga, the Ganga of the South.",
      },
    ],
  },

  {
    id: "gk-civics",
    subject: "gk",
    label: "Civics — Constitution and Government",
    icon: "landmark",
    tone: "amber",
    tagline: "Constitution questions are fixed and predictable — learn the parts, dates and articles once, score every time.",
    subTopics: [
      {
        heading: "The Constitution of India",
        text: "The Constitution is the rule book of the country. It was adopted on 26 November 1949 and came into force on 26 January 1950, which is why we celebrate Republic Day. Dr B. R. Ambedkar chaired the committee that wrote the draft.",
        facts: [
          { label: "Adopted", value: "26 November 1949" },
          { label: "Came into force", value: "26 January 1950" },
          { label: "Drafting Committee Chairman", value: "Dr B. R. Ambedkar" },
          { label: "Original Constitution", value: "395 Articles, 22 Parts, 8 Schedules" },
          { label: "Preamble words", value: "Sovereign, Socialist, Secular, Democratic Republic (Socialist and Secular added by the 42nd Amendment, 1976)" },
        ],
      },
      {
        heading: "Three Organs of Government",
        text: "The government works through three parts. The legislature makes laws, the executive runs the country, and the courts settle disputes. Parliament has two houses, the President is the head of the state and the Prime Minister heads the government.",
        facts: [
          { label: "Legislature (Parliament)", value: "Lok Sabha (House of the People) + Rajya Sabha (Council of States)" },
          { label: "Lok Sabha", value: "Up to 550 elected members (543 at present), term of 5 years" },
          { label: "Rajya Sabha", value: "Maximum 250 members (238 elected + 12 nominated), permanent house" },
          { label: "Executive head", value: "President of India, elected for 5 years" },
          { label: "Judiciary", value: "Supreme Court at the top, then High Courts and lower courts" },
        ],
      },
      {
        heading: "Fundamental Rights and Duties",
        text: "Fundamental Rights are the basic protections every citizen enjoys, listed in Part III of the Constitution. Fundamental Duties are the responsibilities of citizens, added later in Part IVA. Directive Principles in Part IV guide the government in making laws.",
        facts: [
          { label: "Fundamental Rights", value: "Part III, Articles 12–35 (six rights)" },
          { label: "The six rights", value: "Equality, Freedom, Against Exploitation, Freedom of Religion, Cultural and Educational, Constitutional Remedies" },
          { label: "Fundamental Duties", value: "Part IVA, Article 51A (11 duties, added by the 42nd Amendment)" },
          { label: "Article 32", value: "Right to Constitutional Remedies — Ambedkar called it the heart and soul of the Constitution" },
        ],
      },
      {
        heading: "Citizenship",
        text: "Every Indian holds a single citizenship for the whole country, not separate state citizenships. The Constitution explains citizenship in Articles 5 to 11, and Parliament makes laws on how it is gained or lost. Any citizen aged 18 or above can vote.",
        facts: [
          { label: "Citizenship in the Constitution", value: "Part II, Articles 5–11" },
          { label: "Type", value: "Single citizenship for all of India" },
          { label: "Ways to get citizenship", value: "Birth, descent, registration, naturalisation, incorporation of territory" },
          { label: "Voting age", value: "18 years (reduced from 21 by the 61st Amendment, 1989)" },
        ],
      },
    ],
    solvedExample: {
      question: "The Constitution of India came into force on which date, and why was that date chosen?",
      steps: [
        "The Constitution was ready and adopted on 26 November 1949, but it was brought into force on a later day.",
        "26 January was chosen to honour Purna Swaraj Day — the day in 1930 when Indians first pledged complete independence.",
        "So the Constitution actually started working on 26 January 1950, celebrated every year as Republic Day.",
      ],
      answer: "26 January 1950 — celebrated as Republic Day.",
    },
    memoryTrick:
      "Two dates, one book: born 26 November 1949, started work 26 January 1950. And Rights live in Part III — think R3.",
    practice: [
      {
        question: "Who was the Chairman of the Drafting Committee of the Constitution?",
        answer: "Dr B. R. Ambedkar — the chief architect of the Constitution.",
      },
      {
        question: "Fundamental Rights are given in which Part and Articles of the Constitution?",
        answer: "Part III, Articles 12 to 35.",
      },
    ],
  },

  {
    id: "gk-general",
    subject: "gk",
    label: "General Knowledge — Everyday Facts",
    icon: "sparkles",
    tone: "teal",
    tagline: "Symbols, days, headquarters and famous firsts — everyday facts that appear in nearly every shift.",
    subTopics: [
      {
        heading: "National Symbols of India",
        text: "Every exam asks at least one question about national symbols. Learn the flag, the anthem, the song, the emblem and the animal-bird-flower set — they never change.",
        facts: [
          { label: "National Anthem", value: "Jana Gana Mana, written by Rabindranath Tagore, adopted 24 January 1950" },
          { label: "National Song", value: "Vande Mataram, by Bankim Chandra Chattopadhyay, from the novel Anandamath" },
          { label: "National Flag", value: "Adopted 22 July 1947; Ashoka Chakra with 24 spokes" },
          { label: "National Emblem", value: "Lion Capital of Ashoka (Sarnath), adopted 26 January 1950" },
          { label: "Animal / Bird / Flower", value: "Tiger / Peacock / Lotus" },
          { label: "Fruit / Tree / Aquatic animal", value: "Mango / Banyan / Gangetic Dolphin" },
        ],
      },
      {
        heading: "Headquarters of Famous Organisations",
        text: "Match the organisation with its city and the question is solved. The United Nations sits in New York, world health in Geneva, and money matters in Washington.",
        facts: [
          { label: "United Nations (UN)", value: "New York, USA" },
          { label: "World Health Organization (WHO)", value: "Geneva, Switzerland" },
          { label: "UNESCO", value: "Paris, France" },
          { label: "IMF and World Bank", value: "Washington D.C., USA" },
          { label: "Reserve Bank of India", value: "Mumbai (established 1935)" },
          { label: "Universal Postal Union (UPU)", value: "Bern, Switzerland" },
        ],
      },
      {
        heading: "Important Days",
        text: "Dates repeat in the exam like clockwork. Link each day to its event — Republic Day to the Constitution, Gandhi Jayanti to the Mahatma's birthday, and World Post Day to the founding of the postal union.",
        facts: [
          { label: "26 January", value: "Republic Day" },
          { label: "15 August", value: "Independence Day" },
          { label: "2 October", value: "Gandhi Jayanti, also the International Day of Non-Violence" },
          { label: "26 November", value: "Constitution Day (Samvidhan Divas)" },
          { label: "9 October", value: "World Post Day (UPU founded, 1874)" },
          { label: "21 June", value: "International Yoga Day" },
          { label: "5 September / 14 November", value: "Teachers' Day (Radhakrishnan) / Children's Day (Nehru)" },
        ],
      },
      {
        heading: "Everyday Facts — Post, Awards, Sports",
        text: "A mixed bag of famous firsts rounds off this topic. India Post is one of the oldest services in the country, and exam papers enjoy asking about it.",
        facts: [
          { label: "First Indian postage stamp", value: "Scinde Dawk, 1852 (Asia's first adhesive stamp)" },
          { label: "Uniform postal service", value: "Post Office Act, 1854" },
          { label: "First Indian Nobel laureate", value: "Rabindranath Tagore (Literature, 1913)" },
          { label: "Highest civilian award", value: "Bharat Ratna (started 1954)" },
          { label: "Highest gallantry award", value: "Param Vir Chakra" },
          { label: "First modern Olympics", value: "Athens, 1896" },
          { label: "India's ODI Cricket World Cup wins", value: "1983 and 2011" },
        ],
      },
    ],
    solvedExample: {
      question: "World Post Day is celebrated on 9 October every year. What event does it mark?",
      steps: [
        "Look for a big postal event on or around 9 October.",
        "The Universal Postal Union (UPU) was founded on 9 October 1874 in Bern, Switzerland — it coordinates postal services between countries.",
        "India was an early member, joining the UPU in 1876, and 9 October is celebrated worldwide as World Post Day.",
      ],
      answer: "The founding of the Universal Postal Union (UPU) on 9 October 1874.",
    },
    memoryTrick:
      "Read it like a phone number: 9-10-1874 — 9 October, UPU, Bern. The day letters got a worldwide address.",
    practice: [
      {
        question: "Which is the national song of India and who wrote it?",
        answer: "Vande Mataram, written by Bankim Chandra Chattopadhyay in his novel Anandamath.",
      },
      {
        question: "Where is the headquarters of the Universal Postal Union?",
        answer: "Bern, Switzerland.",
      },
    ],
  },

  {
    id: "gk-culture-freedom",
    subject: "gk",
    label: "Indian Culture and Freedom Struggle",
    icon: "flag",
    tone: "orange",
    tagline: "Dates, movements and personalities of the freedom struggle are near-guaranteed questions.",
    subTopics: [
      {
        heading: "The Struggle Begins (1885–1919)",
        text: "The Indian National Congress was founded in 1885 and gave Indians a common platform. Early demands were polite, but the 1905 partition of Bengal and the Jallianwala Bagh firing of 1919 changed the mood of the nation.",
        facts: [
          { label: "Congress founded", value: "1885, Bombay (first president W. C. Bonnerjee, with A. O. Hume's help)" },
          { label: "Partition of Bengal", value: "1905, by Lord Curzon (annulled in 1911)" },
          { label: "Muslim League founded", value: "1906, Dhaka" },
          { label: "Jallianwala Bagh massacre", value: "13 April 1919, Amritsar (General Dyer)" },
        ],
      },
      {
        heading: "The Gandhian Era (1917–1942)",
        text: "Mahatma Gandhi turned the freedom struggle into a mass movement using truth and non-violence. He began with local causes in Champaran and Kheda and ended with the call to Quit India.",
        facts: [
          { label: "Champaran Satyagraha", value: "1917, Bihar (indigo farmers)" },
          { label: "Kheda Satyagraha", value: "1918, Gujarat (crop failure and tax relief)" },
          { label: "Non-Cooperation Movement", value: "1920–22, called off after Chauri Chaura" },
          { label: "Dandi March (Salt Satyagraha)", value: "12 March to 6 April 1930, Sabarmati to Dandi, about 385 km" },
          { label: "Civil Disobedience Movement", value: "Started with the Dandi March, 1930" },
          { label: "Quit India Movement", value: "8 August 1942, with the call of Do or Die" },
        ],
      },
      {
        heading: "Great Personalities",
        text: "Every exam picks a name and asks for one line about them. Match the leader to the title and the deed, and these questions become free marks.",
        facts: [
          { label: "Mahatma Gandhi", value: "Father of the Nation (born 2 October 1869, died 30 January 1948)" },
          { label: "Jawaharlal Nehru", value: "First Prime Minister of India" },
          { label: "Sardar Vallabhbhai Patel", value: "Iron Man of India, first Deputy PM and Home Minister" },
          { label: "Subhas Chandra Bose", value: "Led the Azad Hind Fauj (INA) — Give me blood, and I will give you freedom" },
          { label: "Bhagat Singh", value: "Revolutionary, hanged on 23 March 1931" },
          { label: "Bal Gangadhar Tilak", value: "Swaraj is my birthright and I shall have it" },
          { label: "Rani Lakshmibai", value: "Queen of Jhansi, hero of the 1857 revolt" },
          { label: "Maulana Abul Kalam Azad", value: "First Education Minister of independent India" },
        ],
      },
      {
        heading: "Culture Snapshot",
        text: "Culture questions usually stick to the famous classical dances, the two music systems, well-known festivals and monuments. One careful reading is enough to hold these facts.",
        facts: [
          { label: "Classical dances", value: "Bharatanatyam (Tamil Nadu), Kathak (UP), Kathakali and Mohiniyattam (Kerala), Odissi (Odisha), Kuchipudi (Andhra Pradesh), Manipuri, Sattriya (Assam)" },
          { label: "Two classical music systems", value: "Hindustani (North India) and Carnatic (South India)" },
          { label: "Taj Mahal", value: "Agra, built by Shah Jahan, a UNESCO World Heritage Site since 1983" },
          { label: "Famous festivals", value: "Diwali, Holi, Eid, Christmas, Baisakhi, Pongal, Onam, Bihu" },
        ],
      },
    ],
    solvedExample: {
      question: "Arrange in order of happening: Non-Cooperation Movement, Champaran Satyagraha, Quit India Movement, Dandi March.",
      steps: [
        "Fix the anchors: Gandhi's first satyagraha in India was Champaran in 1917.",
        "The Non-Cooperation Movement followed in 1920, the Dandi March came in 1930, and the Quit India call went out in 1942.",
        "So the order simply runs from Gandhi's first fight to his final call.",
      ],
      answer: "Champaran (1917) → Non-Cooperation (1920) → Dandi March (1930) → Quit India (1942).",
    },
    memoryTrick:
      "Gandhi's ladder: 17-18-20-30-42 — Champaran, Kheda, Non-Cooperation, Dandi, Quit India.",
    practice: [
      {
        question: "In which year was the Indian National Congress founded?",
        answer: "1885, at Gokuldas Tejpal Sanskrit College, Bombay.",
      },
      {
        question: "The Dandi March of 1930 is associated with which movement?",
        answer: "The Civil Disobedience Movement — Gandhi broke the salt law at Dandi.",
      },
    ],
  },

  {
    id: "gk-ethics",
    subject: "gk",
    label: "Ethics and Morale in Public Service",
    icon: "heart",
    tone: "violet",
    tagline: "Simple value-based questions — answer like an honest public servant and you score full marks.",
    subTopics: [
      {
        heading: "The Core Values",
        text: "Ethics is simply the art of doing the right thing. Public service stands on a few core values: honesty, integrity, impartiality, accountability, transparency and empathy towards the public.",
        facts: [
          { label: "Honesty", value: "Always telling the truth and never taking what is not yours" },
          { label: "Integrity", value: "Doing the right thing even when nobody is watching" },
          { label: "Impartiality", value: "Treating every citizen equally, without favour or bias" },
          { label: "Accountability", value: "Being answerable for your actions and decisions" },
          { label: "Transparency", value: "Working openly so decisions can be seen and checked" },
          { label: "Empathy", value: "Understanding the problems of others and helping them" },
        ],
      },
      {
        heading: "Ethics in Postal Life",
        text: "A postal employee is a trustee of the public's letters, money and secrets. Mail must never be opened, delayed or misused, and every rupee of savings must be handled exactly as the rules say.",
        facts: [
          { label: "Mail", value: "Never open, read, delay or destroy a letter not addressed to you" },
          { label: "Money", value: "Account for every rupee the same day, exactly as recorded" },
          { label: "Customer information", value: "Keep addresses, savings and personal details confidential" },
          { label: "Behaviour", value: "Courteous and prompt service to every customer, rich or poor" },
        ],
      },
      {
        heading: "Integrity and Responsibility",
        text: "Responsibility means owning your duties and your mistakes. When a public servant is corrupt, the public loses trust in the whole system, so the honest choice is always the professional one.",
        facts: [
          { label: "Duty first", value: "Perform assigned work on time, without shortcuts" },
          { label: "Own mistakes", value: "Report errors and losses immediately instead of hiding them" },
          { label: "Refuse bribes", value: "Never ask for or accept money or gifts for doing your duty" },
          { label: "Report wrongdoing", value: "Bring corruption to the notice of higher authorities" },
        ],
      },
      {
        heading: "Everyday Dilemmas",
        text: "Exam questions paint small scenes and ask what a good employee should do. The rule of thumb is simple: follow the rules, be fair to everyone, and refuse any personal gain from public duty.",
        facts: [
          { label: "A gift for doing your job", value: "Politely refuse — accepting it is misconduct" },
          { label: "A relative asks for out-of-turn service", value: "Refuse politely; the queue is for everyone" },
          { label: "An extra charge to speed up work", value: "Never — speed is the duty, not a favour" },
          { label: "A lost letter", value: "Trace it honestly and tell the customer the truth" },
        ],
      },
    ],
    solvedExample: {
      question: "A customer offers a postal assistant five hundred rupees to deliver his speed post before the other pending articles. What should the assistant do?",
      steps: [
        "Check the rules: mail is delivered in fair order, and no employee may accept money for doing official duty.",
        "Accepting the money would be a bribe — it breaks conduct rules and betrays every other customer waiting in the queue.",
        "The right action is to refuse politely, explain the fair system, and deliver the article in its proper turn.",
      ],
      answer: "Politely refuse the money and deliver the article in fair order.",
    },
    memoryTrick:
      "HI-ATE — Honesty, Integrity, Accountability, Transparency, Empathy. A good public servant eats, sleeps and works by these five.",
    practice: [
      {
        question: "What does integrity mean for a public servant?",
        answer: "Doing the right thing even when nobody is watching — actions always matching values and rules.",
      },
      {
        question: "A customer hands you a gift for expediting his work. What is the correct response?",
        answer: "Politely refuse — accepting gifts for official duty is misconduct under conduct rules.",
      },
    ],
  },

  /* ────────────────────────────── MATHS ───────────────────────────── */

  {
    id: "maths-bodmas",
    subject: "maths",
    label: "BODMAS — Order of Operations",
    icon: "calculator",
    tone: "fuchsia",
    tagline: "One wrong order of operations and the whole sum collapses — master the sequence first.",
    subTopics: [
      {
        heading: "The Golden Order",
        text: "BODMAS is the rule for the order of solving any sum. First clear the Brackets, then handle Orders (powers and roots), then Division and Multiplication, and lastly Addition and Subtraction.",
        facts: [
          { label: "B", value: "Brackets ( ) first" },
          { label: "O", value: "Orders — powers and square roots" },
          { label: "D and M", value: "Division and Multiplication, left to right" },
          { label: "A and S", value: "Addition and Subtraction, left to right" },
        ],
      },
      {
        heading: "Brackets in Order",
        text: "When a sum has more than one type of bracket, remove the round brackets first, then the square brackets, and finally the curly brackets. Work from the inside out.",
        facts: [
          { label: "Order of removal", value: "Round ( ) → Square [ ] → Curly { }" },
          { label: "Inside-out rule", value: "Always solve the innermost bracket first" },
        ],
      },
      {
        heading: "Common Mistakes",
        text: "Most BODMAS marks are lost on two errors. Division and Multiplication are equal in rank, so solve them left to right, and the same applies to Addition and Subtraction.",
        facts: [
          { label: "8 ÷ 4 × 2", value: "= 4 (not 1) — go left to right" },
          { label: "10 − 3 − 2", value: "= 5 (not 9) — go left to right" },
          { label: "2 + 3 × 4", value: "= 14 (not 20) — multiplication first" },
        ],
      },
    ],
    solvedExample: {
      question: "Solve: 12 + 4 × (7 − 2) ÷ 5 − 3",
      steps: [
        "Bracket first: (7 − 2) = 5. The sum becomes 12 + 4 × 5 ÷ 5 − 3.",
        "Division and Multiplication, left to right: 4 × 5 = 20, then 20 ÷ 5 = 4. The sum becomes 12 + 4 − 3.",
        "Addition and Subtraction, left to right: 12 + 4 = 16, then 16 − 3 = 13.",
      ],
      answer: "13",
    },
    memoryTrick:
      "Say it like a rhyme: Bracket, Order, Divide-Multiply, Add-Subtract — and same-rank steps always run left to right.",
    practice: [
      {
        question: "Solve: 8 ÷ 4 × 2",
        answer: "4 — 8 ÷ 4 = 2, then 2 × 2 = 4 (left to right).",
      },
      {
        question: "Solve: 10 − (4 + 2) + 3²",
        answer: "13 — bracket (4 + 2) = 6, order 3² = 9, then 10 − 6 + 9 = 13.",
      },
    ],
  },

  {
    id: "maths-percentage",
    subject: "maths",
    label: "Percentage",
    icon: "percent",
    tone: "rose",
    tagline: "Percentage is the mother chapter — profit-loss, interest and averages all borrow its logic.",
    subTopics: [
      {
        heading: "What Percent Means",
        text: "Percent simply means per hundred. Writing 25% is the same as writing 25/100 or 0.25. To find a percent of a number, multiply the number by the percent and divide by one hundred.",
        facts: [
          { label: "Meaning", value: "Per hundred (x% = x/100)" },
          { label: "x% of N", value: "(x ÷ 100) × N" },
          { label: "Fraction to percent", value: "Multiply the fraction by 100" },
          { label: "Percent to fraction", value: "Divide by 100 and simplify" },
        ],
      },
      {
        heading: "Useful Conversions",
        text: "Half of the percentage sums get faster when common fractions are memorised as percents. Learn this small table and many answers become mental maths.",
        facts: [
          { label: "1/2", value: "50%" },
          { label: "1/4", value: "25%" },
          { label: "1/5", value: "20%" },
          { label: "1/8", value: "12.5%" },
          { label: "1/3", value: "about 33.33%" },
          { label: "3/4", value: "75%" },
        ],
      },
      {
        heading: "Percentage Change",
        text: "When a value grows or falls, the exam asks for the percent change. Always compare the change with the original value, never the new one.",
        facts: [
          { label: "Percent change", value: "(Change ÷ Original) × 100" },
          { label: "Amount of change", value: "New value − Original value" },
          { label: "Quick check", value: "From 400 to 460: change 60, so 60 ÷ 400 × 100 = 15%" },
        ],
      },
      {
        heading: "Exam-Style Uses",
        text: "Percentage appears in marks, discounts, populations and passing criteria. Read carefully what the base of the percent is, then apply the basic formulas.",
        facts: [
          { label: "Marks percent", value: "(Marks obtained ÷ Total marks) × 100" },
          { label: "Passing marks", value: "Pass percent of total marks" },
          { label: "Successive changes of a% then b%", value: "Net change = a + b + (ab ÷ 100)%" },
        ],
      },
    ],
    solvedExample: {
      question: "A post office delivered 4,800 articles in March and 5,520 articles in April. Find the percentage increase in delivery.",
      steps: [
        "Find the increase: 5,520 − 4,800 = 720 articles.",
        "Apply the formula: percent increase = (720 ÷ 4,800) × 100.",
        "720 ÷ 4,800 = 0.15, and 0.15 × 100 = 15.",
      ],
      answer: "15% increase",
    },
    memoryTrick:
      "Per-CENT means per HUNDRED — picture a century of runs. Every percentage is just runs scored out of 100.",
    practice: [
      {
        question: "Find 45% of 360.",
        answer: "162 — (45 ÷ 100) × 360 = 162.",
      },
      {
        question: "A student scored 144 marks out of 180. What is the percentage?",
        answer: "80% — (144 ÷ 180) × 100 = 80.",
      },
    ],
  },

  {
    id: "maths-profit-loss",
    subject: "maths",
    label: "Profit and Loss",
    icon: "coins",
    tone: "emerald",
    tagline: "Shopkeeper sums with two formulas — profit sits on cost price, remember that and you are done.",
    subTopics: [
      {
        heading: "Cost Price and Selling Price",
        text: "Every profit and loss sum has two prices. The price at which an article is bought is the cost price (CP), and the price at which it is sold is the selling price (SP). The difference between them is the profit or the loss.",
        facts: [
          { label: "Profit", value: "SP greater than CP — Profit = SP − CP" },
          { label: "Loss", value: "SP less than CP — Loss = CP − SP" },
          { label: "Break even", value: "SP equals CP — no profit, no loss" },
        ],
      },
      {
        heading: "The Two Formulas",
        text: "Profit and loss percents are always calculated on the cost price. Fix this one rule and the whole chapter becomes two small formulas.",
        facts: [
          { label: "Profit percent", value: "(Profit ÷ CP) × 100, that is ((SP − CP) ÷ CP) × 100" },
          { label: "Loss percent", value: "(Loss ÷ CP) × 100, that is ((CP − SP) ÷ CP) × 100" },
        ],
      },
      {
        heading: "Finding SP or CP",
        text: "When the percent is given and the price is asked, use the shortcut formulas. They come straight from the percent formulas, so nothing new needs memorising.",
        facts: [
          { label: "SP at a profit of P%", value: "SP = CP × (100 + P) ÷ 100" },
          { label: "SP at a loss of L%", value: "SP = CP × (100 − L) ÷ 100" },
          { label: "CP from SP at P% profit", value: "CP = SP × 100 ÷ (100 + P)" },
        ],
      },
    ],
    solvedExample: {
      question: "A postal store bought 100 picture postcards for ₹250 and sold them at ₹3 each. Find the profit or loss percent.",
      steps: [
        "Cost price of one postcard = ₹250 ÷ 100 = ₹2.50, and selling price = ₹3, so each card earns ₹3 − ₹2.50 = ₹0.50.",
        "Total selling price = ₹3 × 100 = ₹300, so total profit = ₹300 − ₹250 = ₹50.",
        "Profit percent = (50 ÷ 250) × 100 = 20.",
      ],
      answer: "20% profit",
    },
    memoryTrick: "Profit percent always sits on CP — the Cost is the boss of the sum.",
    practice: [
      {
        question: "A bag is bought for ₹400 and sold for ₹460. Find the profit percent.",
        answer: "15% — profit is ₹60, and (60 ÷ 400) × 100 = 15.",
      },
      {
        question: "A cycle is bought for ₹500 and sold for ₹450. Find the loss percent.",
        answer: "10% — loss is ₹50, and (50 ÷ 500) × 100 = 10.",
      },
    ],
  },

  {
    id: "maths-simple-interest",
    subject: "maths",
    label: "Simple Interest",
    icon: "banknote",
    tone: "teal",
    tagline: "One three-letter formula, PRT over 100, covers every simple-interest question in the exam.",
    subTopics: [
      {
        heading: "The Idea of Interest",
        text: "When money is borrowed, the lender charges rent for it, and that rent is called interest. The money lent is the principal, the rent rate is written as a percent per year, and the period is the time.",
        facts: [
          { label: "P (Principal)", value: "The money lent or deposited" },
          { label: "R (Rate)", value: "Interest percent per year" },
          { label: "T (Time)", value: "Period in years (6 months = 0.5 year)" },
          { label: "A (Amount)", value: "Total money returned = P + SI" },
        ],
      },
      {
        heading: "The One Formula",
        text: "Simple interest grows in a straight line — the same interest every year. One formula answers every direct question in the exam.",
        facts: [
          { label: "Simple Interest", value: "SI = (P × R × T) ÷ 100" },
          { label: "Total amount", value: "A = P + SI" },
          { label: "Interest for one year", value: "(P × R) ÷ 100" },
        ],
      },
      {
        heading: "Finding the Missing Value",
        text: "The same formula rearranges to find any missing value. Keep the hundred with the value you are finding and move the remaining letters across.",
        facts: [
          { label: "Find P", value: "P = (100 × SI) ÷ (R × T)" },
          { label: "Find R", value: "R = (100 × SI) ÷ (P × T)" },
          { label: "Find T", value: "T = (100 × SI) ÷ (P × R)" },
        ],
      },
    ],
    solvedExample: {
      question: "₹8,000 is lent at 6% simple interest per year for 3 years. Find the simple interest and the total amount to be returned.",
      steps: [
        "Write the values: P = ₹8,000, R = 6% per year, T = 3 years.",
        "Apply the formula: SI = (8,000 × 6 × 3) ÷ 100 = 144,000 ÷ 100 = ₹1,440.",
        "Amount to be returned = P + SI = 8,000 + 1,440 = ₹9,440.",
      ],
      answer: "SI = ₹1,440 and Amount = ₹9,440",
    },
    memoryTrick:
      "PRT over 100 — say it as 'Principal, Rate, Time — Please Remember This' and divide by a hundred.",
    practice: [
      {
        question: "Find the simple interest on ₹5,000 at 4% per year for 2 years.",
        answer: "₹400 — (5,000 × 4 × 2) ÷ 100 = 400.",
      },
      {
        question: "A sum gives ₹450 interest in 3 years at 6% per year. Find the principal.",
        answer: "₹2,500 — P = (100 × 450) ÷ (6 × 3) = 45,000 ÷ 18 = 2,500.",
      },
    ],
  },

  {
    id: "maths-average",
    subject: "maths",
    label: "Average",
    icon: "users",
    tone: "violet",
    tagline: "Add everything, divide by the count — the easiest guaranteed marks in Arithmetic.",
    subTopics: [
      {
        heading: "The Friendly Middle",
        text: "An average is the fair share — the value each one would get if the total were shared equally. Add everything and divide by how many things there are.",
        facts: [
          { label: "Average", value: "Sum of values ÷ Number of values" },
          { label: "Sum", value: "Average × Number of values" },
          { label: "Count", value: "Sum ÷ Average" },
        ],
      },
      {
        heading: "Working with Sums",
        text: "Many questions hide the sum inside an average. Convert to the sum first, do the arithmetic, and convert back to the average at the end.",
        facts: [
          { label: "Average of 5 numbers is 20", value: "So their sum is 5 × 20 = 100" },
          { label: "Adding a new value", value: "New average = (old sum + new value) ÷ (count + 1)" },
          { label: "First n natural numbers", value: "Their average = (n + 1) ÷ 2" },
        ],
      },
      {
        heading: "Quick Sense Checks",
        text: "An average always lies between the smallest and the largest value. If every value grows by the same number, the average grows by exactly that number.",
        facts: [
          { label: "Position", value: "Always between the minimum and maximum values" },
          { label: "Each value + k", value: "The average also increases by k" },
          { label: "Cricket average", value: "Total runs ÷ Total innings" },
        ],
      },
    ],
    solvedExample: {
      question: "A postman delivered 32, 45, 38 and 41 articles on four days of a week. Find his average delivery per day.",
      steps: [
        "Add the four days: 32 + 45 + 38 + 41 = 156 articles.",
        "Divide by the number of days: 156 ÷ 4 = 39.",
        "Sense check: 39 lies between the smallest (32) and the largest (45) — the answer is sensible.",
      ],
      answer: "39 articles per day",
    },
    memoryTrick:
      "Add all, share fair — Sum ÷ Count. An average is what each one gets when the pot is shared equally.",
    practice: [
      {
        question: "Find the average of 12, 15, 18, 21 and 24.",
        answer: "18 — the sum is 90, and 90 ÷ 5 = 18.",
      },
      {
        question: "The average of 5 numbers is 20. What is their sum?",
        answer: "100 — sum = average × count = 20 × 5.",
      },
    ],
  },

  {
    id: "maths-time-work",
    subject: "maths",
    label: "Time and Work",
    icon: "clock",
    tone: "orange",
    tagline: "Flip days into one day's work, add the workers, flip back — that is the whole trick.",
    subTopics: [
      {
        heading: "One Day's Work",
        text: "Think of the whole job as one full cake. If a person finishes the job in x days, then in one day the person finishes 1/x of the job.",
        facts: [
          { label: "Whole job", value: "= 1 (one complete work)" },
          { label: "A finishes in x days", value: "A's one day's work = 1/x" },
          { label: "Work done in d days", value: "d ÷ x of the job" },
        ],
      },
      {
        heading: "Working Together",
        text: "When people work together, their one-day shares simply add up. Add the fractions, and the answer flips back into days.",
        facts: [
          { label: "A and B together, one day", value: "1/x + 1/y" },
          { label: "Together they finish in", value: "xy ÷ (x + y) days" },
          { label: "If one day's work = 1/6", value: "The job finishes in 6 days" },
        ],
      },
      {
        heading: "Efficiency and Wages",
        text: "A faster worker does more work per day and earns a bigger share. If A is twice as fast as B, A needs half the days and takes two-thirds of the payment.",
        facts: [
          { label: "Twice as efficient", value: "Half the days" },
          { label: "Wages share", value: "In the ratio of work done" },
          { label: "More men, fewer days", value: "Men × Days stays constant" },
        ],
      },
    ],
    solvedExample: {
      question: "A can complete a mail sorting assignment in 10 days and B can complete the same assignment in 15 days. How many days will they take working together?",
      steps: [
        "One day's work of A = 1/10 and of B = 1/15.",
        "Together in one day: 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 of the assignment.",
        "If 1/6 of the work is done in one day, the full assignment needs 6 days.",
      ],
      answer: "6 days",
    },
    memoryTrick:
      "Flip, add, flip back: days become one-day fractions, the fractions add, and the total flips back into days. For two people together: product ÷ sum.",
    practice: [
      {
        question: "A does a job in 8 days and B does it in 24 days. In how many days do they finish it together?",
        answer: "6 days — 1/8 + 1/24 = 4/24 = 1/6, so the job takes 6 days.",
      },
      {
        question: "A alone can do a work in 20 days. He works for 5 days and stops. How much work is still left?",
        answer: "3/4 — A completes 5/20 = 1/4, so 3/4 of the work remains.",
      },
    ],
  },

  {
    id: "maths-time-distance",
    subject: "maths",
    label: "Time and Distance",
    icon: "route",
    tone: "lime",
    tagline: "Speed, distance and time fit one triangle — and a postman walks them every single day.",
    subTopics: [
      {
        heading: "The DST Triangle",
        text: "Speed, distance and time lock together in one picture. Cover the value you want and the triangle reads out the formula.",
        facts: [
          { label: "Speed", value: "Distance ÷ Time" },
          { label: "Distance", value: "Speed × Time" },
          { label: "Time", value: "Distance ÷ Speed" },
        ],
      },
      {
        heading: "Units and Conversion",
        text: "Distances come in kilometres and metres, and speeds in km/h or m/s. Exams love the conversion between the two speed units, so memorise the two fractions.",
        facts: [
          { label: "km/h to m/s", value: "Multiply by 5/18" },
          { label: "m/s to km/h", value: "Multiply by 18/5" },
          { label: "Quick example", value: "36 km/h = 10 m/s" },
          { label: "1 hour", value: "60 minutes = 3,600 seconds" },
        ],
      },
      {
        heading: "Average Speed",
        text: "Average speed is the total distance divided by the total time taken. It is not the average of the two speeds — that is the classic trap.",
        facts: [
          { label: "Average speed", value: "Total distance ÷ Total time" },
          { label: "The trap", value: "Do not simply average the two speeds" },
          { label: "Equal distances at speeds a and b", value: "Average speed = 2ab ÷ (a + b)" },
        ],
      },
    ],
    solvedExample: {
      question: "A postman walks 12 km in 3 hours at a steady speed. At the same speed, how much time will he take to walk 20 km?",
      steps: [
        "Find the speed first: Speed = Distance ÷ Time = 12 ÷ 3 = 4 km per hour.",
        "Now find the time for the new distance: Time = Distance ÷ Speed = 20 ÷ 4.",
        "20 ÷ 4 = 5, so the postman needs 5 hours.",
      ],
      answer: "5 hours",
    },
    memoryTrick:
      "The DST triangle: cover what you want — D = S × T, S = D ÷ T, T = D ÷ S. And km/h to m/s is just 5/18.",
    practice: [
      {
        question: "A mail van covers 150 km in 2.5 hours. Find its speed.",
        answer: "60 km/h — 150 ÷ 2.5 = 60.",
      },
      {
        question: "Convert 36 km/h into metres per second.",
        answer: "10 m/s — 36 × 5/18 = 10.",
      },
    ],
  },

  {
    id: "maths-unitary",
    subject: "maths",
    label: "Unitary Method",
    icon: "divide",
    tone: "amber",
    tagline: "Find the value of one, then scale to many — the method behind hundreds of exam sums.",
    subTopics: [
      {
        heading: "The Value of One",
        text: "The unitary method finds the value of one unit before finding the value of many. If the price of many things is given, divide to get the price of one, then multiply for the quantity asked.",
        facts: [
          { label: "Step 1", value: "Find the value of ONE unit (divide)" },
          { label: "Step 2", value: "Multiply by the required units" },
          { label: "If a things cost ₹t", value: "One thing costs ₹(t ÷ a)" },
        ],
      },
      {
        heading: "Direct Variation",
        text: "In direct variation, more means more and less means less — the price of stamps, the cost of postcards, the wages of workers. The value per unit stays fixed.",
        facts: [
          { label: "5 pens cost ₹75", value: "So 1 pen = ₹15, and 8 pens = ₹120" },
          { label: "Direct rule", value: "Value scales up and down in the same ratio" },
        ],
      },
      {
        heading: "Inverse Variation",
        text: "In inverse variation, more means less — more workers finish a job in fewer days, and a faster train takes less time. Here the product of the two quantities stays constant.",
        facts: [
          { label: "Men and days", value: "M1 × D1 = M2 × D2" },
          { label: "6 workers in 10 days", value: "The same job takes 15 workers only 4 days" },
          { label: "Speed and time", value: "Higher speed means less time for the same distance" },
        ],
      },
    ],
    solvedExample: {
      question: "If 8 identical postboxes cost ₹2,400, what will 14 such postboxes cost?",
      steps: [
        "Find the value of one unit: one postbox = ₹2,400 ÷ 8 = ₹300.",
        "Multiply for the required quantity: 14 × ₹300 = ₹4,200.",
        "Sense check: 14 boxes should cost a little less than double the price of 8 boxes — ₹4,200 fits.",
      ],
      answer: "₹4,200",
    },
    memoryTrick: "UNIT-ary — get the price of ONE first, then scale up. One is the key that opens every sum.",
    practice: [
      {
        question: "6 workers can finish a sorting job in 10 days. In how many days will 15 workers finish the same job?",
        answer: "4 days — the job is 6 × 10 = 60 worker-days, and 60 ÷ 15 = 4.",
      },
      {
        question: "If 5 pens cost ₹75, what do 8 pens cost?",
        answer: "₹120 — one pen is ₹15, and 15 × 8 = 120.",
      },
    ],
  },
];
