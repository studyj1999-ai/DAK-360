/**
 * DAK 360 — Digital Postal Academy
 * Basic Arithmetic — Simple Notes (Paper I, Part B)
 *
 * Eight complete study chapters covering the official arithmetic syllabus
 * of Paper I Part B (Basic Arithmetic, 10 questions):
 *   1. BODMAS           2. Percentage          3. Profit and Loss
 *   4. Simple Interest  5. Average             6. Time and Work
 *   7. Time and Distance  8. Unitary Method
 *
 * Written for absolute beginners: short sentences, everyday words, zero-fear
 * tone, and a postal-world example in every chapter (postmen, mail vans,
 * POSB deposits, postage). Every calculation shown is complete and checked.
 *
 * Constraints followed:
 *   - No emoji anywhere
 *   - English only
 *   - Same shape as academyChapters.ts so the existing reader renders it
 */

import type { AcademyChapter } from "./academyChapters";

// ============================================================================
// CHAPTERS — Basic Arithmetic, Simple Notes
// ============================================================================

export const academyMathsChapters: AcademyChapter[] = [
  // ==========================================================================
  // CHAPTER 1 — BODMAS (Order of Operations)
  // ==========================================================================
  {
    id: "maths-01-bodmas",
    examCode: "MTS",
    paper: "Paper I",
    subject: "Basic Arithmetic — Simple Notes",
    syllabusTopic: "BODMAS — brackets, orders, division, multiplication, addition, subtraction",
    chapterNumber: 1,
    beginnerExplanation:
      "BODMAS is a traffic rule for sums. When one line contains brackets, powers, division, multiplication, addition and subtraction all together, BODMAS tells you which sign to handle first, so that every person solving it gets the same answer. The letters stand for Brackets, Orders, Division, Multiplication, Addition, Subtraction. Follow the order and even a long, scary expression collapses into three or four tiny steps. There is nothing to fear here: if you can add 8 and 12, you can do every sum in this chapter.",
    whyThisTopicExists:
      "Paper I Part B never announces BODMAS as a lecture topic; it hides it inside every numerical question. A percentage sum, an interest sum and a profit sum are all BODMAS sums wearing different uniforms. The examiner also sets direct simplification questions in which the wrong-order answer is offered as a tempting option. In postal duty the same rule protects money: an assistant computing 10 x (25 + 5) for ten parcels must finish the bracket first, or the cash bag will not tally at close of day.",
    realPostalExample:
      "A Sub-Postmaster bills a shopkeeper for 10 identical parcels: postage Rs 25 per parcel plus registration Rs 5 per parcel. The bill is 10 x (25 + 5) = 10 x 30 = Rs 300. A new assistant who ignores BODMAS computes 10 x 25 + 5 = 255, and the office is suddenly Rs 45 short at closing. Brackets first is not decoration — it is cash security.",
    visualWorkflow: [
      "Read the whole expression once and mark every bracket: ( ), { }, [ ]",
      "If brackets nest, open the INNERMOST one first — ( ) before { } before [ ]",
      "Clear Orders (powers and roots): 2² becomes 4, square root of 9 becomes 3",
      "Handle Division and Multiplication as one team, working LEFT to RIGHT",
      "Handle Addition and Subtraction as one team, working LEFT to RIGHT",
      "Write the final single number, then re-read the original sum to confirm every step was in order",
    ],
    detailedExplanation:
      "BODMAS is the agreed traffic rule for every calculation in the world. The six letters tell you the order in which to handle the mathematical signs: B for Brackets, O for Orders (powers such as 2², and square roots), D for Division, M for Multiplication, A for Addition, S for Subtraction. You obey the letters strictly from B to S, never skipping a rank. One refinement matters on exam day: Division and Multiplication share the SAME rank, and Addition and Subtraction share the SAME rank. Inside a shared rank you work LEFT to RIGHT, exactly like reading a line of print. So the true order is: brackets first, orders second, then divide-or-multiply in the order you meet them, then add-or-subtract in the order you meet them.\n\nExample 1: Simplify 8 + 4 × 3 - 6 ÷ 2. Step 1: there are no brackets and no powers, so move straight to division and multiplication. Step 2: working left to right, division appears first: 6 ÷ 2 = 3. Step 3: next comes multiplication: 4 × 3 = 12. The sum is now 8 + 12 - 3. Step 4: addition and subtraction, left to right: 8 + 12 = 20, then 20 - 3 = 17. Answer: 17. The trap answer is 15, which you get by reading strictly left to right: 8 + 4 = 12, 12 × 3 = 36, 36 - 6 = 30, 30 ÷ 2 = 15. A clean, round, confident, wrong number — and examiners love to offer it as an option.\n\nExample 2: Simplify (10 - 4) ÷ 3 + 2². Step 1: the bracket comes first: 10 - 4 = 6. Step 2: the order (power) comes next: 2² = 2 × 2 = 4. Step 3: division: 6 ÷ 3 = 2. Step 4: addition: 2 + 4 = 6. Answer: 6. Notice how the bracket, which is nothing but the number 6, was finished before any other sign was touched, and the power 2² was converted to 4 before the addition.\n\nExample 3: Simplify 25 - [12 - {8 - (6 - 2)}]. Nested brackets look like a parcel inside a parcel inside a parcel. Step 1: innermost round bracket: 6 - 2 = 4. Step 2: curly bracket next: 8 - 4 = 4. Step 3: square bracket: 12 - 4 = 8. Step 4: finally the lonely subtraction: 25 - 8 = 17. Answer: 17. The rule never changes: start at the innermost bracket and open your way outward.\n\nThe same-rank trap deserves its own paragraph. Simplify 48 ÷ 6 × 2. Division and multiplication share one rank, so work left to right: 48 ÷ 6 = 8, then 8 × 2 = 16. Answer: 16. If you dutifully did 'multiplication before division' you would compute 6 × 2 = 12 and then 48 ÷ 12 = 4 — wrong, because M does not beat D; they are equals. The same happens with subtraction and addition: 10 - 4 + 3 gives 10 - 4 = 6, then 6 + 3 = 9. Answer: 9. Doing the addition first would give 10 - 7 = 3, wrong again. Equals are served in the order they stand in the queue.\n\nA small postal story to fix the idea. A customer buys 6 envelopes at Rs 5 each and pays with a Rs 50 note. The change is 50 - 6 × 5 = 50 - 30 = Rs 20. An assistant who subtracts first gets (50 - 6) × 5 = 220 — demanding Rs 220 as change is the size of the mistake that wrong order creates. Every later chapter of this book — percentage, interest, profit and loss — silently relies on BODMAS. Whenever a solution feels stuck, rewrite the sum neatly on paper and ask yourself two questions: did I respect the ranks, and inside each rank, did I go left to right?",
    importantRules: [
      {
        ruleNumber: "Formula 1",
        ruleText: "BODMAS: Brackets → Orders → Division → Multiplication → Addition → Subtraction",
        plainExplanation:
          "The master order for every mixed sum. Solve brackets first, powers second, then the four basic operations in their turn.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 2",
        ruleText: "Innermost bracket first: ( ) then { } then [ ]",
        plainExplanation:
          "When brackets nest inside each other, open the innermost pair first and move outward, like unwrapping a parcel inside a parcel.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 3",
        ruleText: "Division and Multiplication are EQUALS — perform them left to right",
        plainExplanation:
          "M never beats D. In 48 ÷ 6 × 2, do 48 ÷ 6 = 8 first, then 8 × 2 = 16.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 4",
        ruleText: "Addition and Subtraction are EQUALS — perform them left to right",
        plainExplanation:
          "A never beats S. In 10 - 4 + 3, do 10 - 4 = 6 first, then 6 + 3 = 9.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 5",
        ruleText: "Orders means powers and roots: 2² = 4, √9 = 3",
        plainExplanation:
          "Clear any power or square root immediately after the brackets, before touching division or multiplication.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 6",
        ruleText: "a × (b + c) = a × b + a × c",
        plainExplanation:
          "If you must open a bracket, multiply each term inside by the number outside — useful when a bracket is hard to finish directly.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Direct simplification sums: one long expression, four options, two of which are wrong-order answers",
      "Nested brackets ( ), { }, [ ] solved innermost first",
      "Same-rank questions of the 48 ÷ 6 × 2 type that separate the careful from the fast",
      "Powers inside brackets: (6 ÷ 2)² = 9, but 6 ÷ 2² = 1.5 — the bracket changes everything",
      "Keeping the working neat: rewrite the sum after every step so no sign is lost",
    ],
    pyqs: [
      {
        year: 2019,
        examCode: "MTS",
        question: "Simplify: 12 + 8 ÷ 4 × 3 - 5",
        answer: "13",
        explanation:
          "Step 1: division and multiplication, left to right: 8 ÷ 4 = 2, then 2 × 3 = 6. Step 2: the sum becomes 12 + 6 - 5. Step 3: addition and subtraction, left to right: 12 + 6 = 18, then 18 - 5 = 13. The wrong-order answer 10 comes from solving strictly left to right (12 + 8 = 20, 20 ÷ 4 = 5, 5 × 3 = 15, 15 - 5 = 10).",
      },
      {
        year: 2016,
        examCode: "POSTMAN_MG",
        question: "Simplify: 20 - 4 × 3 + (6 ÷ 2)²",
        answer: "17",
        explanation:
          "Step 1: bracket: 6 ÷ 2 = 3. Step 2: order: 3² = 9. Step 3: multiplication: 4 × 3 = 12. Step 4: the sum becomes 20 - 12 + 9. Step 5: left to right: 20 - 12 = 8, then 8 + 9 = 17. The classic trap is subtracting both numbers at once: 20 - (12 + 9) = -1.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "Simplify: 36 ÷ [18 - {12 - (9 - 6)}]",
        answer: "4",
        explanation:
          "Step 1: innermost round bracket: 9 - 6 = 3. Step 2: curly bracket: 12 - 3 = 9. Step 3: square bracket: 18 - 9 = 9. Step 4: 36 ÷ 9 = 4. Nested brackets always open from the inside out.",
      },
      {
        year: 2014,
        examCode: "POSTMAN_MG",
        question: "Simplify: 5 + 2 × 3² - 4",
        answer: "19",
        explanation:
          "Step 1: order: 3² = 9. Step 2: multiplication: 2 × 9 = 18. Step 3: the sum becomes 5 + 18 - 4. Step 4: 5 + 18 = 23, then 23 - 4 = 19. The power is cleared before the multiplication, and the multiplication before the addition.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question: "Simplify: 100 - 40 ÷ 8 × 5",
        answer: "75",
        explanation:
          "Step 1: division and multiplication are equals, so work left to right: 40 ÷ 8 = 5, then 5 × 5 = 25. Step 2: 100 - 25 = 75. The trap answer 99 comes from multiplying 8 × 5 = 40 first and then computing 40 ÷ 40 = 1.",
      },
    ],
    memoryTricks: [
      "BODMAS said aloud three times before practice: Brackets, Orders, Division, Multiplication, Addition, Subtraction — the word itself is the mnemonic.",
      "Brackets are registered articles — they get priority delivery. Solve them before anything else, innermost first.",
      "DM and AS are married couples: within a couple nobody is senior, so serve them left to right.",
      "Orders are ORDERS — the examiner's instructions come early: clear powers and roots before ÷ and ×.",
      "After every step, rewrite the whole sum. A lost minus sign costs more marks than a slow calculation.",
    ],
    oneMinuteRevision:
      "BODMAS fixes the order of every calculation: Brackets first (innermost to outermost), Orders (powers, roots) second, then Division and Multiplication as equals working left to right, then Addition and Subtraction as equals working left to right. In 8 + 4 × 3 - 6 ÷ 2, finish 6 ÷ 2 = 3 and 4 × 3 = 12 first, giving 8 + 12 - 3 = 17. In (10 - 4) ÷ 3 + 2², the bracket gives 6, the power gives 4, the division gives 2, and the answer is 6. Never do multiplication 'before' division or addition 'before' subtraction — same ranks go left to right.",
  },

  // ==========================================================================
  // CHAPTER 2 — Percentage
  // ==========================================================================
  {
    id: "maths-02-percentage",
    examCode: "MTS",
    paper: "Paper I",
    subject: "Basic Arithmetic — Simple Notes",
    syllabusTopic: "Percentage — parts per hundred, increase, decrease and comparison",
    chapterNumber: 2,
    beginnerExplanation:
      "Percentage simply means 'out of 100'. That is all it is. When you hear 40 per cent, picture a tray of 100 stamps in which 40 are commemorative and 60 are ordinary. The per cent sign (%) is just a neat way of writing 'divided by 100', so 40% and 40/100 and 0.40 are the same number in three costumes. Because fractions, decimals and percentages are the same thing in different clothes, converting between them is easy. If you can find half of 200, you can find 50% of 200 — they are the same question.",
    whyThisTopicExists:
      "India Post runs on targets and rates: a division may be told to grow its POSB accounts by 15 per cent, a bulk customer may earn a 10 per cent concession on speed post bookings, and every savings scheme advertises a rate per annum. Percentage is the language all these numbers speak. The exam tests it directly (find x% of a number) and indirectly — profit and loss, simple interest and averages are all percentage questions in disguise. One or two of the ten arithmetic questions in Paper I Part B almost always carry a percentage step inside them.",
    realPostalExample:
      "A Head Post Office has a target of 1,200 new savings accounts for the year. By 30 June the counter has opened 600, so the office has completed 600 ÷ 1,200 × 100 = 50% of its target. In the same office, a bulk biller who books Rs 2,000 of speed post earns a 10% concession: 10% of 2,000 = 200, so he pays Rs 1,800. One small multiplication each, and the office knows exactly where it stands.",
    visualWorkflow: [
      "Spot the base — the number that follows the word 'of' (x% OF this number)",
      "Apply the workhorse: x% of N = N × x ÷ 100",
      "Or use a fraction shortcut: 25% = 1/4, so 25% of 80 = 80 ÷ 4 = 20",
      "For increase or decrease, find the CHANGE first: New - Old",
      "Percentage change = Change ÷ OLD value × 100 (always the old value)",
      "For successive changes, apply them one after another on the running total — never add the percentages directly",
    ],
    detailedExplanation:
      "Percentage is the language of 'out of 100'. The symbol % simply means ÷ 100, so 35% is 35/100, which is 0.35, which is 7/20 — one number in three costumes. To turn a fraction into a percentage, multiply by 100: 1/4 becomes 1/4 × 100 = 25%. To turn a percentage into a fraction, put it over 100 and simplify: 35% becomes 35/100 = 7/20. To turn a percentage into a decimal, shift the point two places left: 12.5% becomes 0.125. These three conversions are the passport to every percentage question.\n\nCertain fraction-percentage pairs appear so often that examiners expect you to know them on sight. Learn this table by heart: 1/2 = 50%, 1/3 = 33.33%, 2/3 = 66.67%, 1/4 = 25%, 3/4 = 75%, 1/5 = 20%, 2/5 = 40%, 3/5 = 60%, 1/8 = 12.5%, 3/8 = 37.5%, 5/8 = 62.5%, 7/8 = 87.5%, 1/10 = 10%, 1/20 = 5%, 1/25 = 4%. With this table, a sum like '37.5% of 480' stops being scary: 37.5% is 3/8, and 3/8 of 480 = 480 ÷ 8 × 3 = 60 × 3 = 180.\n\nExample 1 (percentage of a number): Find 20% of 250. Method: 250 × 20 ÷ 100 = 5,000 ÷ 100 = 50. Shortcut: 20% is 1/5, so 250 ÷ 5 = 50. Postal version: a sorting office handles 2,000 articles a day and 15% of them are speed post. Speed post count = 2,000 × 15 ÷ 100 = 30,000 ÷ 100 = 300 articles. Whenever a question says 'x% of N', the working is always N × x ÷ 100 — the word 'of' means multiply.\n\nExample 2 (increase and decrease): The postage for a small parcel rose from Rs 40 to Rs 46. Find the percentage increase. Step 1: the change = 46 - 40 = 6. Step 2: percentage change = change ÷ OLD value × 100 = 6 ÷ 40 × 100 = 0.15 × 100 = 15%. So postage rose 15%. Note carefully: we divided by 40 (the old price), not by 46 — percentage change is always measured against the value you started from. A decrease works the same way: if the number of mail bags handled falls from 80 to 76, the change is 4 and 4 ÷ 80 × 100 = 5%, a 5% fall. To jump straight to a new value, use the multipliers: after a 15% rise, multiply by 115/100; after a 15% fall, multiply by 85/100.\n\nExample 3 (successive changes): A speed post tariff of Rs 100 is raised by 10% in April and by a further 20% in June. What is the total increase? Step 1: after April: 100 + 10% of 100 = 100 + 10 = 110. Step 2: after June: 110 + 20% of 110 = 110 + 22 = 132. The total increase is 32%, not 30% — the second rise was computed on the new Rs 110, not on the original Rs 100. The safe rule: apply successive changes one at a time to the running total. A famous special case: any number raised by 10% and then cut by 10% ends up smaller — 100 → 110 → 99. The net formula for a% followed by b% is (a + b + ab ÷ 100)%, which for 10 and 20 gives 10 + 20 + 2 = 32.\n\nThe last skill is comparison: what percentage is A of B? Divide A by B and multiply by 100. What percentage of Rs 500 is Rs 75? 75 ÷ 500 × 100 = 15%. Postal check: if a postman delivered 480 of his 600 articles before lunch, he completed 480 ÷ 600 × 100 = 80% of the beat, and 20% remains — percentages of the same base always add to 100.",
    importantRules: [
      {
        ruleNumber: "Formula 1",
        ruleText: "x% of N = N × x ÷ 100",
        plainExplanation:
          "The workhorse formula. 'of' always means multiply: 45% of 360 = 360 × 45 ÷ 100 = 162.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 2",
        ruleText: "Percentage change = (New - Old) ÷ Old × 100",
        plainExplanation:
          "For any increase or decrease question. Always divide by the OLD (original) value, never the new one.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 3",
        ruleText: "Value after x% rise = N × (100 + x) ÷ 100 ; after x% fall = N × (100 - x) ÷ 100",
        plainExplanation:
          "One-step shortcuts for the new value: a 15% rise on 800 gives 800 × 115 ÷ 100 = 920 directly.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 4",
        ruleText: "Successive changes a% then b%: net % = a + b + (a × b) ÷ 100",
        plainExplanation:
          "Apply changes one after another on the running total. Use plus for rises and minus for falls: +10% then -10% gives 10 - 10 - 1 = -1%, a net 1% loss.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 5",
        ruleText: "Fraction to percentage: multiply by 100 (1/8 → 12.5%)",
        plainExplanation:
          "Percentage to fraction: put over 100 and simplify (35% → 7/20). Percentage to decimal: shift the point two places left.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 6",
        ruleText: "A as a percentage of B = (A ÷ B) × 100",
        plainExplanation:
          "Comparison questions: 'What percentage of Rs 500 is Rs 75' = 75 ÷ 500 × 100 = 15%.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Finding x% of a number — direct one-liners",
      "Percentage increase and decrease, always computed on the OLD value",
      "Successive percentage changes, including the +a% then -a% net-loss case",
      "The fraction-percentage table, especially the eighths: 12.5%, 37.5%, 62.5%, 87.5%",
      "Mail-volume and target-style problems: new value after a per cent change",
    ],
    pyqs: [
      {
        year: 2018,
        examCode: "MTS",
        question: "What is 45% of 360?",
        answer: "162",
        explanation:
          "45% of 360 = 360 × 45 ÷ 100. Step 1: 360 × 45 = 16,200. Step 2: 16,200 ÷ 100 = 162. Check with fractions: 45% = 9/20, and 9/20 of 360 = 360 ÷ 20 × 9 = 18 × 9 = 162.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "A postman delivered 600 articles in a day, of which 35% were Speed Post articles. How many Speed Post articles did he deliver?",
        answer: "210",
        explanation:
          "35% of 600 = 600 × 35 ÷ 100 = 21,000 ÷ 100 = 210 articles. Quick sense check: 35% is a little more than one-third, one-third of 600 is 200, so 210 is reasonable.",
      },
      {
        year: 2017,
        examCode: "MTS",
        question:
          "The number of letters handled by a sorting office rose from 4,000 to 4,600. The percentage increase is:",
        answer: "15%",
        explanation:
          "Step 1: change = 4,600 - 4,000 = 600. Step 2: percentage increase = 600 ÷ 4,000 × 100 = 0.15 × 100 = 15%. Divide by the old value 4,000, not the new 4,600.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question:
          "A postal assistant's salary of Rs 20,000 is raised by 10% and soon after reduced by 10%. The net change is:",
        answer: "1% decrease (final salary Rs 19,800)",
        explanation:
          "Step 1: after the rise: 20,000 + 10% of 20,000 = 20,000 + 2,000 = 22,000. Step 2: after the cut: 22,000 - 10% of 22,000 = 22,000 - 2,200 = 19,800. Step 3: net change = 19,800 - 20,000 = -200, and 200 ÷ 20,000 × 100 = 1%. A rise and a cut of the same per cent never cancel — they leave a small loss.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question: "What percentage of Rs 500 is Rs 75?",
        answer: "15%",
        explanation:
          "Percentage = 75 ÷ 500 × 100. Step 1: 75 ÷ 500 = 0.15. Step 2: 0.15 × 100 = 15%. Equivalently, 75/500 = 3/20, and 3/20 × 100 = 15%.",
      },
    ],
    memoryTricks: [
      "Per cent = per hundred. Every percentage is just a fraction wearing a denominator of 100.",
      "Chant the table: 1/2 is 50, 1/4 is 25, 1/5 is 20, 1/8 is 12.5, 1/3 is 33.33 — five fractions cover most exam questions.",
      "'of' means multiply: '20% of 250' translates directly to 20 ÷ 100 × 250.",
      "Increase and decrease percentages always divide by the OLD value — the new number is only a result, not a ruler.",
      "Plus a% then minus a% always loses money: 100 → 110 → 99. Remember the 1% leak.",
    ],
    oneMinuteRevision:
      "Percentage means out of 100: x% of N = N × x ÷ 100. Convert fractions by multiplying by 100 (1/8 = 12.5%, 1/3 = 33.33%, 1/5 = 20%, 1/4 = 25%). Percentage change = (New - Old) ÷ Old × 100, always on the old value. Apply successive changes one after another on the running total: +10% then +20% is a net 32%, and +10% then -10% is a net 1% loss. To compare, A as a percentage of B = A ÷ B × 100.",
  },

  // ==========================================================================
  // CHAPTER 3 — Profit and Loss
  // ==========================================================================
  {
    id: "maths-03-profit-loss",
    examCode: "MTS",
    paper: "Paper I",
    subject: "Basic Arithmetic — Simple Notes",
    syllabusTopic: "Profit and Loss — cost price, selling price, profit percent and loss percent",
    chapterNumber: 3,
    beginnerExplanation:
      "Every shop story has two prices: what the shopkeeper paid (the cost price) and what the customer pays (the selling price). If the selling price is bigger, the shopkeeper makes a profit. If the cost price is bigger, he suffers a loss. That is the entire subject — two prices, one comparison. The only extra idea is that the exam wants the profit or loss as a percentage, and that percentage is always measured on the cost price. Four small formulas and you have the whole chapter.",
    whyThisTopicExists:
      "Post offices sell things: postal stationery, commemorative stamp packs, philately items, and goods at Gramin Dak Sevak retail counters. Each item is bought at one price and sold at another, and the difference is watched in rupees and in percentage terms. The exam asks profit and loss because it checks whether you can move between rupees and percentages correctly — and because the wrong base (measuring profit on the selling price instead of the cost price) is the single most common arithmetic mistake in shops and exam halls alike.",
    realPostalExample:
      "A post office stall buys good ball pens at Rs 10 each and sells them at Rs 12.50. Profit per pen = 12.50 - 10 = Rs 2.50. Profit percentage = 2.50 ÷ 10 × 100 = 25%. When the Divisional Office asks what margin the counter earns on stationery retail, this 25% is the answer — profit measured on the cost price, exactly as every ledger keeps it.",
    visualWorkflow: [
      "Identify CP — the price at which the item was bought",
      "Identify SP — the price at which it was sold",
      "Compare: SP greater than CP means profit; SP less than CP means loss",
      "Profit = SP - CP ; Loss = CP - SP",
      "Profit% or Loss% = (Profit or Loss ÷ CP) × 100 — the base is ALWAYS the cost price",
      "If CP is unknown: CP = SP × 100 ÷ (100 + profit%), or CP = SP × 100 ÷ (100 - loss%)",
    ],
    detailedExplanation:
      "Fix four words first. Cost Price (CP) is what the seller pays to get the item. Selling Price (SP) is what the customer pays to take it away. Profit is the money gained when SP is bigger than CP. Loss is the money lost when CP is bigger than SP. The two headline formulas are Profit = SP - CP and Loss = CP - SP. From them grow the percentage versions: Profit% = Profit ÷ CP × 100 and Loss% = Loss ÷ CP × 100. Burn one sentence into memory: profit and loss percentages are ALWAYS calculated on the cost price, because the cost price is the money actually invested.\n\nExample 1: A post office stall buys pens at Rs 10 each and sells them at Rs 12.50. Find the profit and the profit percentage. Step 1: profit = SP - CP = 12.50 - 10 = Rs 2.50. Step 2: profit % = profit ÷ CP × 100 = 2.50 ÷ 10 × 100 = 25%. Each pen earns 25 paise of profit for every rupee of cost. If the stall sells 40 such pens, the total profit is simply 40 × 2.50 = Rs 100 — the percentage never changes with quantity.\n\nExample 2: A commemorative stamp pack costs the office Rs 400. At a clearance sale it sells for Rs 340. Find the loss percentage. Step 1: loss = CP - SP = 400 - 340 = Rs 60. Step 2: loss % = 60 ÷ 400 × 100 = 15%. The office recovered 85% of its cost. Note the base again: 60 was compared with 400 (the cost), not with 340 (the sale price) — using 340 would give the false answer 17.6%.\n\nExample 3 (finding the selling price): The stall buys a postal stationery kit for Rs 800 and must sell it at a 15% profit. What should the price tag say? Step 1: profit = 15% of CP = 800 × 15 ÷ 100 = Rs 120. Step 2: SP = CP + profit = 800 + 120 = Rs 920. Shortcut: SP = CP × (100 + 15) ÷ 100 = 800 × 115 ÷ 100 = 920. The multiplier view is fast: a 15% profit means multiply the cost by 1.15.\n\nExample 4 (finding the cost price): A parcel weighing scale is sold for Rs 690, giving the seller a 15% profit. What was the cost price? Work backwards: SP is 115% of CP, so CP = SP × 100 ÷ 115 = 690 × 100 ÷ 115. Step 1: 690 ÷ 115 = 6. Step 2: 6 × 100 = Rs 600. Check: 600 × 115 ÷ 100 = 690. Correct. The reverse rules are: CP = SP × 100 ÷ (100 + profit%) and CP = SP × 100 ÷ (100 - loss%). With a 15% loss and an SP of Rs 850, the CP would be 850 × 100 ÷ 85 = Rs 1,000 — check: 1,000 - 15% of 1,000 = 850. Correct.\n\nDiscount adds one more price to the story: the Marked Price (MP), the tag the customer first sees. Discount is ALWAYS calculated on the marked price, while profit is ALWAYS on the cost price — two different bases, and mixing them is the classic exam trap. Example: an item costs Rs 250, is marked at Rs 400, and a 30% discount is offered. Step 1: discount = 30% of 400 = 400 × 30 ÷ 100 = Rs 120. Step 2: SP = 400 - 120 = Rs 280. Step 3: profit = 280 - 250 = Rs 30. Step 4: profit % = 30 ÷ 250 × 100 = 12%. Same item, 30% off the label, only 12% in the pocket — because the bases differ.\n\nOne famous exam character to close: the dishonest shopkeeper who sells 'at cost price' but secretly gives only 900 grams while charging for 1 kilogram. He keeps 100 g of goods for every 900 g he hands over, so his gain = 100 ÷ 900 × 100 = 11.11%. You do not need the derivation — just remember that a 900 g weight used for a 1 kg sale earns about 11% dishonest profit.",
    importantRules: [
      {
        ruleNumber: "Formula 1",
        ruleText: "Profit = SP - CP (when SP is greater)",
        plainExplanation:
          "The rupee value gained in a sale. If SP is 12.50 and CP is 10, profit = 2.50.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 2",
        ruleText: "Loss = CP - SP (when CP is greater)",
        plainExplanation:
          "The rupee value lost. Loss simply means the selling price fell below the cost price.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 3",
        ruleText: "Profit % = (Profit ÷ CP) × 100",
        plainExplanation:
          "Always divide by the cost price. A profit of 2.50 on a cost of 10 is 25%.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 4",
        ruleText: "Loss % = (Loss ÷ CP) × 100",
        plainExplanation:
          "Also on the cost price. A loss of 60 on a cost of 400 is 15%.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 5",
        ruleText: "SP = CP × (100 + P) ÷ 100 ; SP = CP × (100 - L) ÷ 100",
        plainExplanation:
          "Direct price tags: a 15% profit on 800 means SP = 800 × 115 ÷ 100 = 920.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 6",
        ruleText: "CP = SP × 100 ÷ (100 + P) ; CP = SP × 100 ÷ (100 - L)",
        plainExplanation:
          "Reverse gear, when SP and the percentage are given. SP 690 at 15% profit gives CP = 690 × 100 ÷ 115 = 600.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 7",
        ruleText: "Discount sits on the Marked Price; Profit sits on the Cost Price",
        plainExplanation:
          "Two different bases. A 30% discount and a 12% profit can both be true for the same item because they are measured on different prices.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Computing profit or loss in rupees and converting to a percentage on CP",
      "Finding SP when CP and profit% (or loss%) are given",
      "Finding CP when SP and profit% (or loss%) are given — the reverse gear",
      "Discount on marked price versus profit on cost price in a single question",
      "The dishonest shopkeeper with a false weight (900 g for 1 kg = 11.11% gain)",
    ],
    pyqs: [
      {
        year: 2017,
        examCode: "MTS",
        question:
          "A post office counter buys greeting cards at Rs 40 each and sells them at Rs 50 each. The profit percentage is:",
        answer: "25%",
        explanation:
          "Step 1: profit = SP - CP = 50 - 40 = Rs 10. Step 2: profit % = 10 ÷ 40 × 100 = 25%. The division is by 40 (the cost), not by 50 (the sale price).",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question: "An article costing Rs 600 is sold at a loss of 12%. The selling price is:",
        answer: "Rs 528",
        explanation:
          "Step 1: loss = 12% of 600 = 600 × 12 ÷ 100 = Rs 72. Step 2: SP = 600 - 72 = Rs 528. Shortcut: SP = 600 × 88 ÷ 100 = 528.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "A book sold for Rs 540 gives the seller a profit of 20%. The cost price of the book is:",
        answer: "Rs 450",
        explanation:
          "SP is 120% of CP, so CP = SP × 100 ÷ 120 = 540 × 100 ÷ 120. Step 1: 540 ÷ 120 = 4.5. Step 2: 4.5 × 100 = Rs 450. Check: 450 × 120 ÷ 100 = 540.",
      },
      {
        year: 2015,
        examCode: "POSTMAN_MG",
        question: "A trader sells an article at Rs 850 at a loss of 15%. The cost price of the article was:",
        answer: "Rs 1,000",
        explanation:
          "SP is 85% of CP, so CP = SP × 100 ÷ 85 = 850 × 100 ÷ 85 = Rs 1,000. Check: a 15% loss on 1,000 is 150, and 1,000 - 150 = 850. Correct.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question:
          "An article costs Rs 250, is marked at Rs 400, and is sold at a discount of 30%. The profit percentage is:",
        answer: "12%",
        explanation:
          "Step 1: discount = 30% of 400 = Rs 120. Step 2: SP = 400 - 120 = Rs 280. Step 3: profit = 280 - 250 = Rs 30. Step 4: profit % = 30 ÷ 250 × 100 = 12%. Discount lives on the marked price; profit lives on the cost price.",
      },
    ],
    memoryTricks: [
      "'Cost is the Captain' — profit% and loss% always salute the cost price.",
      "Multiplier magic: a P% profit means multiply CP by (100 + P)/100; to go back from SP to CP, divide by the same multiplier.",
      "Discount rides the Marked Price, profit rides the Cost Price — different horses, different tracks.",
      "SP - CP with a sign: positive is profit, negative is loss. One subtraction answers the first half of every question.",
      "False-weight memory: 900 g for 1 kg gives 100/900, about 11% gain; 800 g for 1 kg gives 200/800, a 25% gain.",
    ],
    oneMinuteRevision:
      "CP is what the seller pays, SP is what the buyer pays. Profit = SP - CP; Loss = CP - SP. Profit% = Profit ÷ CP × 100 and Loss% = Loss ÷ CP × 100 — always on the cost price. To go forward, SP = CP × (100 + P) ÷ 100; to go back, CP = SP × 100 ÷ (100 + P). Discount lives on the marked price: SP = MP × (100 - D) ÷ 100. A stall buying at Rs 10 and selling at Rs 12.50 makes Rs 2.50, which is 25% on cost.",
  },

  // ==========================================================================
  // CHAPTER 4 — Simple Interest
  // ==========================================================================
  {
    id: "maths-04-simple-interest",
    examCode: "MTS",
    paper: "Paper I",
    subject: "Basic Arithmetic — Simple Notes",
    syllabusTopic: "Simple Interest — Principal × Rate × Time ÷ 100",
    chapterNumber: 4,
    beginnerExplanation:
      "Interest is rent for money. When someone deposits Rs 5,000 in a savings account, the bank or post office uses that money for a while and pays rent for the use — that rent is interest. Simple interest is the honest, old-fashioned kind: the rent is computed only on the original deposit, year after year, so every year costs the same. Three things decide the interest: how much money (the principal), what yearly rate (the percentage), and how long (the time in years). Multiply the three and divide by 100 — that is the entire formula.",
    whyThisTopicExists:
      "India Post is one of the largest savings banks in the world. Millions of POSB (Post Office Savings Bank) deposits, RDs, NSCs and PPF accounts earn interest that clerks compute and customers ask about. A Postman, Mail Guard or MTS candidate is expected to explain to a customer what a deposit will earn, and the exam tests exactly that skill. Simple interest questions in Paper I Part B are usually clean one-formula sums: find the interest, find the amount, or find the missing one of P, R and T.",
    realPostalExample:
      "A customer opens a deposit of Rs 5,000 at 4% per annum for 3 years at a post office counter. Each year the interest is 5,000 × 4 ÷ 100 = Rs 200, and in 3 years it totals Rs 600. The counter assistant tells the customer: your Rs 5,000 will grow to Rs 5,600. Simple, transparent, and exactly what the formula SI = P × R × T ÷ 100 promises.",
    visualWorkflow: [
      "Identify P — the money deposited or borrowed (the principal)",
      "Identify R — the rate of interest per annum (per year)",
      "Identify T — the time in YEARS (convert months by dividing by 12)",
      "Apply the formula: SI = P × R × T ÷ 100",
      "Total Amount = P + SI — the money returned at the end",
      "If P, R or T is unknown: write SI = P × R × T ÷ 100, fill in the three knowns, solve for the fourth",
    ],
    detailedExplanation:
      "Three words run this chapter. Principal (P) is the money lent or deposited at the start. Rate (R) is the yearly percentage of the principal paid as interest — 'per annum' simply means per year, and postal counters quote yearly figures like 4% per annum on savings balances. Time (T) is the period in years; if a question says 9 months, convert first: T = 9 ÷ 12 = 0.75 years. Simple interest (SI) is computed on the ORIGINAL principal every year, so it grows in a straight line — the second year costs exactly as much as the first. The formula is SI = P × R × T ÷ 100. The total money at the end, called the Amount (A), is A = P + SI: give back the principal plus the rent.\n\nExample 1: Rs 5,000 is deposited at 4% per annum for 3 years. Step 1: SI = 5,000 × 4 × 3 ÷ 100. Step 2: 5,000 × 4 = 20,000; 20,000 × 3 = 60,000; 60,000 ÷ 100 = Rs 600. Step 3: Amount = 5,000 + 600 = Rs 5,600. Sense check: one year's interest is 5,000 × 4 ÷ 100 = Rs 200, and three years of 200 make 600 — the straight-line behaviour that defines SIMPLE interest.\n\nExample 2 (months must become years): Rs 8,000 at 5% per annum for 2 years 6 months. Step 1: convert the time: 6 months = 0.5 year, so T = 2.5. Step 2: SI = 8,000 × 5 × 2.5 ÷ 100. Step 3: 8,000 × 5 = 40,000; 40,000 × 2.5 = 1,00,000; 1,00,000 ÷ 100 = Rs 1,000. Step 4: Amount = 8,000 + 1,000 = Rs 9,000. Months never enter the formula directly — always convert first: 6 months = 0.5, 9 months = 0.75, 18 months = 1.5.\n\nExample 3 (finding the rate): A deposit of Rs 3,000 earns Rs 450 as simple interest in 3 years. Find the rate. Rearrange the formula: R = 100 × SI ÷ (P × T) = 100 × 450 ÷ (3,000 × 3) = 45,000 ÷ 9,000 = 5% per annum. Example 4 flips it (finding the principal): a sum earns Rs 720 as interest at 6% per annum in 4 years. P = 100 × SI ÷ (R × T) = 100 × 720 ÷ (6 × 4) = 72,000 ÷ 24 = Rs 3,000. The pattern to notice: the missing letter moves to the left of the equals sign, and 100 always rides on top with the interest.\n\nExample 5 (finding the time, plus a famous shortcut): In how many years will Rs 4,000 earn Rs 800 at 5% per annum? T = 100 × SI ÷ (P × R) = 100 × 800 ÷ (4,000 × 5) = 80,000 ÷ 20,000 = 4 years. Out of this grows the doubling rule: money DOUBLES at simple interest when SI becomes equal to P, and putting SI = P in the formula collapses it to T = 100 ÷ R. At 8% per annum a sum doubles in 100 ÷ 8 = 12.5 years (12 years 6 months); at 5% it takes 20 years. Examiners reuse this shortcut constantly.\n\nOne line about compound interest so you never mix the two: compound interest lets each year's interest join the principal, so the next year charges rent on a bigger sum — Rs 1,000 at 10% for 2 years earns SI of Rs 200 but CI of Rs 210 (1,000 → 1,100 → 1,210). Simple interest keeps charging rent on the original principal alone; that is why it is called simple.",
    importantRules: [
      {
        ruleNumber: "Formula 1",
        ruleText: "SI = (P × R × T) ÷ 100",
        plainExplanation:
          "The single formula the chapter is built on. P in rupees, R per annum percent, T in years: 5,000 at 4% for 3 years gives 5,000 × 4 × 3 ÷ 100 = 600.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 2",
        ruleText: "Amount A = P + SI",
        plainExplanation:
          "What the customer finally receives: the original principal plus the rent. 5,000 + 600 = 5,600.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 3",
        ruleText: "P = (100 × SI) ÷ (R × T)",
        plainExplanation:
          "When the principal is the unknown. The 100 always sits on top, with the interest.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 4",
        ruleText: "R = (100 × SI) ÷ (P × T)",
        plainExplanation:
          "When the rate is the unknown. Rs 450 interest on Rs 3,000 in 3 years gives 45,000 ÷ 9,000 = 5%.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 5",
        ruleText: "T = (100 × SI) ÷ (P × R)",
        plainExplanation:
          "When time is the unknown. Rs 800 interest on Rs 4,000 at 5% gives 80,000 ÷ 20,000 = 4 years.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 6",
        ruleText: "Time to double at R% simple interest = 100 ÷ R years",
        plainExplanation:
          "Set SI equal to P and the formula collapses. At 8% a sum doubles in 12.5 years; at 5% in 20 years.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Direct SI = PRT/100 sums with clean numbers",
      "Amount = P + SI — do not report the interest when the amount is asked, or vice versa",
      "Finding the missing P, R or T by rearranging the formula",
      "Converting months to years (6 months = 0.5, 9 months = 0.75, 2 years 6 months = 2.5)",
      "The doubling shortcut T = 100 ÷ R",
      "Knowing that SI charges rent only on the original principal — the one-line difference from compound interest",
    ],
    pyqs: [
      {
        year: 2018,
        examCode: "MTS",
        question: "Rs 6,000 is lent at 5% per annum simple interest for 4 years. The simple interest earned is:",
        answer: "Rs 1,200",
        explanation:
          "SI = 6,000 × 5 × 4 ÷ 100. Step 1: 6,000 × 5 = 30,000. Step 2: 30,000 × 4 = 1,20,000. Step 3: 1,20,000 ÷ 100 = Rs 1,200.",
      },
      {
        year: 2021,
        examCode: "POSTMAN_MG",
        question:
          "A post office deposit earns Rs 900 as simple interest in 3 years at 6% per annum. The principal is:",
        answer: "Rs 5,000",
        explanation:
          "P = 100 × SI ÷ (R × T) = 100 × 900 ÷ (6 × 3) = 90,000 ÷ 18 = Rs 5,000. Check: 5,000 × 6 × 3 ÷ 100 = 900. Correct.",
      },
      {
        year: 2016,
        examCode: "MTS",
        question: "At what rate of simple interest per annum will Rs 2,500 amount to Rs 2,900 in 4 years?",
        answer: "4% per annum",
        explanation:
          "Step 1: SI = Amount - Principal = 2,900 - 2,500 = Rs 400. Step 2: R = 100 × SI ÷ (P × T) = 100 × 400 ÷ (2,500 × 4) = 40,000 ÷ 10,000 = 4% per annum.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question: "The simple interest on Rs 12,000 at 4.5% per annum for 2 years is:",
        answer: "Rs 1,080",
        explanation:
          "SI = 12,000 × 4.5 × 2 ÷ 100. Step 1: 12,000 × 4.5 = 54,000. Step 2: 54,000 × 2 = 1,08,000. Step 3: 1,08,000 ÷ 100 = Rs 1,080.",
      },
      {
        year: 2019,
        examCode: "POSTMAN_MG",
        question: "In how many years will a sum of money double itself at 8% per annum simple interest?",
        answer: "12.5 years (12 years 6 months)",
        explanation:
          "To double, SI must equal P. Put SI = P in T = 100 × SI ÷ (P × R): T = 100 × P ÷ (P × 8) = 100 ÷ 8 = 12.5 years. The P cancels out — doubling time never depends on the amount.",
      },
    ],
    memoryTricks: [
      "SI = PRT/100 — chant 'Principal, Rate, Time, over one hundred'.",
      "The 100-cycle: whichever letter you need, it climbs to the left and 100 joins the interest on top — P = 100 × SI ÷ RT, R = 100 × SI ÷ PT, T = 100 × SI ÷ PR.",
      "Months are fractions of a year: 6 months = 0.5, 9 months = 0.75, 18 months = 1.5. Divide months by 12.",
      "Doubling time = 100 ÷ R: at 5% it is 20 years, at 10% it is 10 years, at 8% it is 12.5.",
      "Amount ADDS: A = P + SI. If the question asks 'how much will he get back', the answer is the amount, not the interest.",
    ],
    oneMinuteRevision:
      "Simple interest is rent on the original principal only: SI = P × R × T ÷ 100, with T in years (divide months by 12). Amount = P + SI. Rearrange the same formula for the missing letter: P = 100 × SI ÷ RT, R = 100 × SI ÷ PT, T = 100 × SI ÷ PR. Rs 5,000 at 4% for 3 years earns 5,000 × 4 × 3 ÷ 100 = Rs 600 and amounts to Rs 5,600. A sum doubles at simple interest in 100 ÷ R years. Compound interest, in one line, charges rent on principal plus past interest; simple interest never does.",
  },

  // ==========================================================================
  // CHAPTER 5 — Average
  // ==========================================================================
  {
    id: "maths-05-average",
    examCode: "MTS",
    paper: "Paper I",
    subject: "Basic Arithmetic — Simple Notes",
    syllabusTopic: "Average — the equal-share value of a group of numbers",
    chapterNumber: 5,
    beginnerExplanation:
      "An average is the equal-share value of a group. Imagine five postmen who delivered 30, 40, 50, 60 and 70 letters. If the mail had been shared equally, each would have delivered 50 — that fair-share number is the average. To find it, pool everything together (add) and then share it out equally (divide). That is the whole technique: Average = Sum ÷ Count. The single most useful trick in this chapter is running the formula backwards: Sum = Average × Count.",
    whyThisTopicExists:
      "Postal supervision runs on averages: average daily mail volume, average deliveries per postman, average speed of mail vans, average waiting time at counters. An average turns hundreds of messy numbers into one number a superintendent can act on. The exam loves averages because the formula is one line, but the questions hide the sum — they give you the average and expect you to reconstruct the total. One or two marks of Paper I Part B usually come from this chapter, often through the replacement pattern or the average-speed trap.",
    realPostalExample:
      "A delivery beat has 6 postmen. On Monday their letter counts averaged 45 per postman, so the beat handled 6 × 45 = 270 letters. One postman (21 letters) went on leave and a substitute joined; the average jumped to 47, so the beat handled 6 × 47 = 282 letters. The extra 12 letters tell the supervisor that the substitute delivered 21 + 12 = 33 letters — averages let the office measure a person it never directly counted.",
    visualWorkflow: [
      "Add every value to get the SUM",
      "Count how many values there are",
      "Average = Sum ÷ Count",
      "Run it backwards when needed: Sum = Average × Count",
      "When one member joins, leaves or is replaced: compare OLD SUM with NEW SUM",
      "For average speed: total distance ÷ total time — never the average of the speeds",
    ],
    detailedExplanation:
      "The average of a group is the value each member would have if the total were shared equally. The formula is Average = Sum of values ÷ Number of values. The reverse form is just as important: Sum = Average × Count. Almost every hard average question is really a sum question wearing a mask — the examiner gives you an average and hides the total, and your first move is always to write Sum = Average × Count.\n\nExample 1: A postman delivers 30, 40, 50, 60 and 70 letters from Monday to Friday. Step 1: sum = 30 + 40 + 50 + 60 + 70 = 250. Step 2: count = 5 days. Step 3: average = 250 ÷ 5 = 50 letters per day. Notice a pleasant property: the values are evenly spread around 50 (40 is as far below 50 as 60 is above it), and the average of evenly spread numbers is simply the middle value.\n\nExample 2 (the replacement classic): A beat has 6 postmen averaging 45 letters each. One postman who delivers 21 letters is replaced by a substitute, and the average rises to 47. How many letters did the substitute deliver? Step 1: old sum = 6 × 45 = 270. Step 2: new sum = 6 × 47 = 282. Step 3: the beat gained 282 - 270 = 12 letters by the swap. Step 4: the substitute delivered 21 + 12 = 33 letters. Shortcut view: the average rose by 2 for each of 6 postmen, so the total rose by 6 × 2 = 12 — the new person must be 12 above the person replaced.\n\nExample 3 (the cricket pattern): A postman wants to average 60 letters over 5 days. After 4 days his average is 58. What must he deliver on day 5? Step 1: target total = 5 × 60 = 300. Step 2: delivered so far = 4 × 58 = 232. Step 3: needed on the last day = 300 - 232 = 68 letters. The same three steps solve every 'what is needed on the last day / in the last match' question: target total minus current total.\n\nAverage speed is total distance ÷ total time — never the average of the speeds. A mail van covers 150 km in 3 hours and then 90 km in 2 hours. Total distance = 150 + 90 = 240 km; total time = 3 + 2 = 5 hours; average speed = 240 ÷ 5 = 48 km/h. The trap is clearest in the famous return-trip case: travelling to a town at 60 km/h and returning at 40 km/h gives an average of 2 × 60 × 40 ÷ (60 + 40) = 4,800 ÷ 100 = 48 km/h, not 50 — because the slower leg eats more hours. For equal distances at two speeds, use 2ab ÷ (a + b).\n\nWeighted average, kept simple: when groups of different sizes are mixed, each group's average pulls the common average in proportion to its size. An office has 4 clerks averaging Rs 20,000 salary and 6 sorters averaging Rs 15,000. Combined average = (4 × 20,000 + 6 × 15,000) ÷ (4 + 6) = (80,000 + 90,000) ÷ 10 = 1,70,000 ÷ 10 = Rs 17,000. The answer sits closer to 15,000 because the sorters are the bigger group. Two handy facts to finish: the average of the first n natural numbers is (n + 1) ÷ 2, and the average of the first n odd numbers is simply n — so 1, 3, 5 ... up to nine numbers averages 9.",
    importantRules: [
      {
        ruleNumber: "Formula 1",
        ruleText: "Average = Sum of values ÷ Number of values",
        plainExplanation:
          "The base formula. 250 letters over 5 days average 250 ÷ 5 = 50 per day.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 2",
        ruleText: "Sum = Average × Count",
        plainExplanation:
          "The rescue move. Whenever a question quotes an average, immediately rebuild the hidden total: 6 postmen averaging 45 means 270 letters.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 3",
        ruleText: "Replacement effect: New value = Old value + (Change in average × Count)",
        plainExplanation:
          "Swap analysis. The average rising by 2 for 6 people means the newcomer is 12 above the person replaced.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 4",
        ruleText: "Average speed = Total distance ÷ Total time",
        plainExplanation:
          "Never the average of the speeds. 240 km in 5 hours is 48 km/h.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 5",
        ruleText: "Two speeds over the same distance: average = 2ab ÷ (a + b)",
        plainExplanation:
          "60 km/h out and 40 km/h back averages 4,800 ÷ 100 = 48 km/h, never 50. The slower leg claims more hours.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 6",
        ruleText: "Weighted average = (n1 × a1 + n2 × a2) ÷ (n1 + n2)",
        plainExplanation:
          "For mixed groups. 4 clerks at Rs 20,000 and 6 sorters at Rs 15,000 average 1,70,000 ÷ 10 = Rs 17,000.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Basic Average = Sum ÷ Count with postal numbers",
      "Rebuilding the hidden sum: Sum = Average × Count",
      "Replacement questions — one member swaps and the average changes",
      "Last-day / last-match target questions (target total minus current total)",
      "Average speed as total distance ÷ total time, including the 2ab ÷ (a + b) case",
      "Small set facts: average of the first n natural numbers, of the first n odd numbers",
    ],
    pyqs: [
      {
        year: 2018,
        examCode: "MTS",
        question:
          "A postman delivered 120, 150, 90 and 140 letters from Monday to Thursday. His average daily delivery is:",
        answer: "125 letters",
        explanation:
          "Step 1: sum = 120 + 150 + 90 + 140 = 500. Step 2: count = 4 days. Step 3: average = 500 ÷ 4 = 125 letters per day.",
      },
      {
        year: 2022,
        examCode: "POSTMAN_MG",
        question:
          "The average weight of 5 parcels is 2.4 kg. If a parcel weighing 3 kg is added, the new average becomes:",
        answer: "2.5 kg",
        explanation:
          "Step 1: old total = 5 × 2.4 = 12 kg. Step 2: new total = 12 + 3 = 15 kg. Step 3: new count = 6. Step 4: new average = 15 ÷ 6 = 2.5 kg.",
      },
      {
        year: 2017,
        examCode: "MTS",
        question:
          "The average salary of 8 postal assistants is Rs 20,000. A ninth assistant joins and the average becomes Rs 20,500. The ninth assistant's salary is:",
        answer: "Rs 24,500",
        explanation:
          "Step 1: old total = 8 × 20,000 = 1,60,000. Step 2: new total = 9 × 20,500 = 1,84,500. Step 3: the newcomer's salary = 1,84,500 - 1,60,000 = Rs 24,500. He must be well above average to pull the average of 9 people up by Rs 500.",
      },
      {
        year: 2020,
        examCode: "MTS",
        question:
          "A mail van covers 150 km in 3 hours and 90 km in 2 hours. Its average speed for the whole trip is:",
        answer: "48 km/h",
        explanation:
          "Step 1: total distance = 150 + 90 = 240 km. Step 2: total time = 3 + 2 = 5 hours. Step 3: average speed = 240 ÷ 5 = 48 km/h. Averaging the two speeds, (50 + 45) ÷ 2 = 47.5, would be the wrong method.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question: "The average of the first 9 odd numbers (1, 3, 5, ... 17) is:",
        answer: "9",
        explanation:
          "Step 1: the sum of the first n odd numbers is n², so the sum here = 9² = 81. Step 2: average = 81 ÷ 9 = 9. Shortcut: the average of the first n odd numbers is always n itself.",
      },
    ],
    memoryTricks: [
      "Average = Sum over Count — 'share the sugar equally among the cups'.",
      "The moment you see the word average, write Sum = Average × Count. It converts every story into arithmetic.",
      "Replacement shortcut: total change = change in average × number of members. Average up 2 with 6 people means +12 overall.",
      "Average speed lives on total distance ÷ total time; the average of two speeds is a decoy.",
      "The first n odd numbers average n: nine odd numbers average 9 — odd, but true.",
    ],
    oneMinuteRevision:
      "Average = Sum ÷ Count, and Sum = Average × Count — the reverse form solves most exam questions. For replacements, compare the old sum with the new sum (6 × 45 = 270 vs 6 × 47 = 282 means the newcomer is 12 above the replaced person). For targets, needed = target total - current total (5 × 60 - 4 × 58 = 68). Average speed = total distance ÷ total time; equal distances at speeds a and b average 2ab ÷ (a + b). Weighted average divides the pooled total by the pooled count.",
  },

  // ==========================================================================
  // CHAPTER 6 — Time and Work
  // ==========================================================================
  {
    id: "maths-06-time-work",
    examCode: "MTS",
    paper: "Paper I",
    subject: "Basic Arithmetic — Simple Notes",
    syllabusTopic: "Time and Work — how long a job takes when people work together",
    chapterNumber: 6,
    beginnerExplanation:
      "Time and Work answers one friendly question: how long does a job take when people share it? The trick that makes everything easy is to call the whole job '1 unit'. If a postman sorts a mail pile in 10 days, he sorts 1/10 of the pile each day — his daily share. If a second postman finishes it in 15 days, her daily share is 1/15. Working together, their shares add: 1/10 + 1/15 = 1/6 of the job per day, so together they need 6 days. That is the entire machinery of this chapter.",
    whyThisTopicExists:
      "Postal work is shared work: mail vans must be unloaded before the last dispatch, sorting must finish before the counter closes, and beats must be covered when a colleague is on leave. Supervisors constantly ask 'if we add two more hands, will we finish by 6 pm?' — a time-and-work question. The exam tests the sharing idea with two workers, three workers, and pipes filling or emptying tanks, which is the same mathematics with friendlier imagery.",
    realPostalExample:
      "A mail van arrives with a pile of parcels. Postman Ravi can sort the whole pile alone in 10 hours and Postmate Meena in 15 hours. Ravi sorts 1/10 per hour, Meena 1/15 per hour, and together they sort 1/10 + 1/15 = 1/6 per hour. The pile is cleared in 6 hours — comfortably inside the shift, which is exactly the calculation a sorting assistant does in the head before the van door opens.",
    visualWorkflow: [
      "Declare the whole job to be 1 (one unit of work)",
      "If A finishes alone in a days, A's daily work = 1/a",
      "Write each worker's daily share the same way",
      "Add the daily shares of everyone working together",
      "Together time = 1 ÷ (total daily share) — flip the fraction",
      "Work done in d days = d × total daily share; Remaining work = 1 - work done",
    ],
    detailedExplanation:
      "The central idea: treat the finished job as exactly 1 unit. A worker who completes the job alone in a days therefore does 1/a of the job per day. Days and daily shares are reciprocals of each other — 10 days alone means 1/10 per day, 15 days alone means 1/15 per day. When workers share a job, their daily shares ADD, because each day every worker contributes their own slice. One warning before the examples: never add the days themselves (10 + 15 = 25 is nonsense here); always add the daily shares.\n\nExample 1: A sorts a mail pile in 10 days and B in 15 days. How long together? Step 1: daily shares: A = 1/10, B = 1/15. Step 2: add: 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 per day. Step 3: together they finish in 1 ÷ 1/6 = 6 days. The same answer by the LCM method: pretend the job is 30 units (the LCM of 10 and 15). A does 30 ÷ 10 = 3 units a day, B does 30 ÷ 15 = 2 units a day, together 3 + 2 = 5 units a day, and 30 ÷ 5 = 6 days. Use whichever picture feels friendlier — the fraction way and the LCM way always agree.\n\nExample 2 (subtracting shares): A and B together finish a job in 8 days, and A alone can do it in 12 days. How long would B alone take? Step 1: together share = 1/8 per day. Step 2: A's share = 1/12 per day. Step 3: B's share = 1/8 - 1/12 = 3/24 - 2/24 = 1/24 per day. Step 4: B alone needs 1 ÷ 1/24 = 24 days. Subtraction of shares is the standard tool whenever a combined rate and one individual rate are known.\n\nExample 3 (three workers): A, B and C can do a job in 12, 15 and 20 days. All three together? Take the LCM of 12, 15 and 20, which is 60, and call the job 60 units. A does 60 ÷ 12 = 5 units a day, B does 60 ÷ 15 = 4 units, C does 60 ÷ 20 = 3 units. Together: 5 + 4 + 3 = 12 units a day. Time = 60 ÷ 12 = 5 days. Fraction check: 1/12 + 1/15 + 1/20 = 5/60 + 4/60 + 3/60 = 12/60 = 1/5 — one fifth per day, so 5 days. Confirmed.\n\nExample 4 (someone leaves mid-job): A can do a job in 15 days and B in 10 days. They work together for 3 days and then A leaves. How much work remains? Step 1: together daily = 1/15 + 1/10 = 2/30 + 3/30 = 5/30 = 1/6. Step 2: in 3 days they finish 3 × 1/6 = 1/2 the job. Step 3: remaining = 1 - 1/2 = 1/2. The question asked only for the remaining work, so the answer is one-half. (If it had asked how much longer B alone would need: B does 1/10 per day, and 1/2 ÷ 1/10 = 5 more days.)\n\nTwo close cousins finish the chapter. First, men-and-days: if 6 postmen clear a backlog in 4 hours, the job is worth 6 × 4 = 24 man-hours, and 8 postmen would need 24 ÷ 8 = 3 hours — more hands, fewer hours, product constant. Second, the pipes pattern: a pipe fills a tank in 8 hours while an open drain empties it in 12 hours; net fill per hour = 1/8 - 1/12 = 3/24 - 2/24 = 1/24, so the tank fills in 24 hours. Filling pipes add, emptying drains subtract — the same shared-work arithmetic with water instead of mail.",
    importantRules: [
      {
        ruleNumber: "Formula 1",
        ruleText: "A finishes in a days, so A's one-day work = 1/a",
        plainExplanation:
          "Convert every 'so many days' into a daily share before doing anything else. 10 days alone means 1/10 per day.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 2",
        ruleText: "Together one-day work = 1/a + 1/b (add shares, never days)",
        plainExplanation:
          "The sharing rule. 1/10 + 1/15 = 1/6 per day means 6 days together.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 3",
        ruleText: "Two workers together: time = (a × b) ÷ (a + b) days",
        plainExplanation:
          "Product over sum — the fast formula for exactly two workers: 10 and 15 give 150 ÷ 25 = 6 days.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 4",
        ruleText: "Work done in d days = d × (combined daily share); Remaining = 1 - done",
        plainExplanation:
          "For mid-job events: 3 days at 1/6 per day finishes 1/2, leaving 1/2 still to do.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 5",
        ruleText: "Same job, different teams: M1 × D1 = M2 × D2 (man-hours constant)",
        plainExplanation:
          "More workers, fewer days. 6 postmen × 4 hours = 24 man-hours, so 8 postmen need only 3 hours.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 6",
        ruleText: "Pipes: net rate = fill rate - empty rate",
        plainExplanation:
          "A pipe filling in 8 h and a drain emptying in 12 h give 1/8 - 1/12 = 1/24 per hour, so 24 hours to fill.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Two workers with known times — product over sum",
      "Given together time and one worker's time, find the other (subtract shares)",
      "Three workers via LCM or fractions",
      "Partial work done before someone joins or leaves",
      "Men-and-days problems (M1 × D1 = M2 × D2)",
      "Pipes and cisterns — one filling, one emptying",
    ],
    pyqs: [
      {
        year: 2015,
        examCode: "MTS",
        question: "A can finish a work in 12 days and B in 24 days. Working together they will finish it in:",
        answer: "8 days",
        explanation:
          "Step 1: daily shares: 1/12 and 1/24. Step 2: 1/12 + 1/24 = 2/24 + 1/24 = 3/24 = 1/8 per day. Step 3: together time = 1 ÷ 1/8 = 8 days. Shortcut: (12 × 24) ÷ (12 + 24) = 288 ÷ 36 = 8 days.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "A and B together can do a work in 8 days. A alone can do it in 12 days. B alone can do it in:",
        answer: "24 days",
        explanation:
          "Step 1: together = 1/8 per day. Step 2: A alone = 1/12 per day. Step 3: B alone = 1/8 - 1/12 = 3/24 - 2/24 = 1/24 per day. Step 4: B needs 24 days.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question:
          "A, B and C can complete a work in 30, 20 and 60 days respectively. Working together they will complete it in:",
        answer: "10 days",
        explanation:
          "Step 1: LCM of 30, 20, 60 is 60; call the job 60 units. Step 2: A does 60 ÷ 30 = 2 units a day, B does 60 ÷ 20 = 3, C does 60 ÷ 60 = 1. Step 3: together 2 + 3 + 1 = 6 units a day. Step 4: 60 ÷ 6 = 10 days.",
      },
      {
        year: 2018,
        examCode: "MTS",
        question:
          "Six postmen can sort a mail van's load in 4 hours. Eight postmen will sort the same load in:",
        answer: "3 hours",
        explanation:
          "Step 1: total work = 6 × 4 = 24 man-hours. Step 2: with 8 postmen, time = 24 ÷ 8 = 3 hours. More postmen means fewer hours — the product stays constant.",
      },
      {
        year: 2023,
        examCode: "POSTMAN_MG",
        question:
          "A can do a work in 15 days and B in 10 days. They work together for 3 days, then A leaves. The work still remaining is:",
        answer: "1/2 (half the work)",
        explanation:
          "Step 1: combined daily work = 1/15 + 1/10 = 2/30 + 3/30 = 5/30 = 1/6. Step 2: in 3 days they complete 3 × 1/6 = 1/2. Step 3: remaining = 1 - 1/2 = 1/2.",
      },
    ],
    memoryTricks: [
      "The job is always ONE pizza — the days alone tell you the size of each person's daily slice.",
      "Two workers, one answer: product over sum — (a × b) ÷ (a + b). For 10 and 15 that is 150 ÷ 25 = 6.",
      "LCM trick for three workers: make the job LCM units, turn days into units per day, add, then divide.",
      "Never add days; add daily shares. '10 + 15 = 25 days together' is the classic wrong option.",
      "More hands, fewer hours: men × days stays constant (6 × 4 = 8 × 3).",
    ],
    oneMinuteRevision:
      "Call the whole job 1. A worker finishing in a days does 1/a per day; together, shares add: 1/10 + 1/15 = 1/6, so 6 days. For exactly two workers, time = product ÷ sum. Given together time and one person's time, subtract shares to find the other (1/8 - 1/12 = 1/24, so 24 days). For three workers use the LCM as the job size. When someone leaves mid-job, multiply days by the combined share to find work done, then subtract from 1. Men-days: M1 × D1 = M2 × D2; pipes: fill rate minus empty rate.",
  },

  // ==========================================================================
  // CHAPTER 7 — Time and Distance
  // ==========================================================================
  {
    id: "maths-07-time-distance",
    examCode: "MTS",
    paper: "Paper I",
    subject: "Basic Arithmetic — Simple Notes",
    syllabusTopic: "Time and Distance — speed, distance and time, including trains",
    chapterNumber: 7,
    beginnerExplanation:
      "Speed tells you how much ground you cover in one hour — 12 km per hour means 12 kilometres every 60 minutes. Distance, speed and time are three friends in a triangle: multiply speed by time and you get distance; divide distance by time and you get speed; divide distance by speed and you get time. This chapter builds the triangle, teaches the km/h to m/s conversion that train questions need, and adds trains, poles and platforms — which are only distance questions in disguise. A postman's bicycle, a mail van and an express train all obey the same three formulas.",
    whyThisTopicExists:
      "Mail moves on wheels: bicycles on beats, mail vans between towns, trains carrying RMS closed bags overnight. Despatch schedules, delivery norms and 'will the bag catch the 9:15 train?' calculations are all time-and-distance work. The exam gives this topic one or two questions, and they are predictable: a conversion between km/h and m/s, a train passing a pole or platform, or two vehicles approaching each other. Master the triangle and the 5/18 rule and the marks are yours.",
    realPostalExample:
      "A postman cycles his beat at a steady 12 km/h. He pedals for 45 minutes. Distance covered = speed × time = 12 × (45 ÷ 60) = 12 × 0.75 = 9 km. When his beat sheet says the round trip is 9 km, he knows 45 minutes of cycling is enough — and the Sub-Postmaster knows when to expect him back for the second dispatch.",
    visualWorkflow: [
      "Write the triangle: Distance = Speed × Time; Speed = Distance ÷ Time; Time = Distance ÷ Speed",
      "Match the units: km goes with hours, metres go with seconds",
      "Convert with 5/18: km/h × 5 ÷ 18 gives m/s; m/s × 18 ÷ 5 gives km/h",
      "Train meets a pole: distance = length of the TRAIN alone",
      "Train meets a platform: distance = length of train + length of platform",
      "Two vehicles closing in on each other: ADD the speeds; one chasing the other: SUBTRACT",
      "Average speed for the whole trip = total distance ÷ total time",
    ],
    detailedExplanation:
      "The three formulas live in one triangle. Distance = Speed × Time. Speed = Distance ÷ Time. Time = Distance ÷ Speed. Cover with your thumb whichever quantity the question asks for, and the triangle shows the working. Units must agree: if speed is in km/h, time must be in hours — 45 minutes must become 45 ÷ 60 = 0.75 hours, 2 hours 30 minutes becomes 2.5 hours, 20 minutes becomes 1/3 hour. Most wrong answers in this chapter are unit mistakes, not formula mistakes.\n\nExample 1: A postman cycles at 12 km/h for 45 minutes. Step 1: convert the time: 45 minutes = 45 ÷ 60 = 0.75 hours. Step 2: distance = speed × time = 12 × 0.75 = 9 km. Running it the other way: if the beat is 9 km and he cycles at 12 km/h, time = 9 ÷ 12 = 0.75 hours = 45 minutes. And a mail van covering 240 km in 4 hours has speed = 240 ÷ 4 = 60 km/h — the triangle at work in every direction.\n\nExample 2 (conversion plus a train): A train 150 m long runs at 54 km/h. How long does it take to pass a signal pole? Step 1: convert the speed to metres per second: 54 × 5 ÷ 18. Step 2: 54 ÷ 18 = 3, then 3 × 5 = 15 m/s. Step 3: to pass the pole, the train must travel its own length: 150 m. Step 4: time = 150 ÷ 15 = 10 seconds. The 5/18 rule exists because 1 km/h = 1,000 m ÷ 3,600 s = 5/18 m/s; and the reverse trip, m/s to km/h, multiplies by 18/5 — a train at 20 m/s is at 20 × 18 ÷ 5 = 72 km/h.\n\nExample 3 (a platform): A train 200 m long crosses a platform 300 m long at 20 m/s. To fully cross the platform, the train must cover its own length PLUS the platform's length: 200 + 300 = 500 m. Time = 500 ÷ 20 = 25 seconds. The picture to hold: the crossing starts when the engine reaches the near end and ends when the guard's van clears the far end. A pole has no length of its own; a platform does — that one sentence answers half the train questions ever set.\n\nExample 4 (relative speed): Two mail vans leave cities 400 km apart and drive toward each other, one at 60 km/h, the other at 40 km/h. Every hour the gap shrinks by 60 + 40 = 100 km, so they meet after 400 ÷ 100 = 4 hours. Meeting head-on means ADD the speeds. Chasing means SUBTRACT: a car at 90 km/h chasing a mail van at 70 km/h gains only 90 - 70 = 20 km each hour, needing 5 hours to close a 100 km gap.\n\nA closing practice line before the last idea: a mail van averaging 60 km/h needs 180 ÷ 60 = 3 hours for a 180 km run. Raise the average to 90 km/h and the same run takes 180 ÷ 90 = 2 hours. Double the speed, half the time — an inverse-variation preview of Chapter 8.\n\nFinally, average speed for a trip with legs of different speeds is total distance ÷ total time. A van covers the first 60 km at 30 km/h (2 hours) and the next 60 km at 60 km/h (1 hour): total 120 km in 3 hours, average 40 km/h — not 45. For a round trip over the same distance at speeds a and b, the shortcut is 2ab ÷ (a + b): at 30 and 60 this gives 2 × 30 × 60 ÷ (30 + 60) = 3,600 ÷ 90 = 40 km/h. The slower leg always claims more hours, dragging the average toward itself.",
    importantRules: [
      {
        ruleNumber: "Formula 1",
        ruleText: "Distance = Speed × Time",
        plainExplanation:
          "The forward face of the triangle. 12 km/h for 0.75 hours covers 12 × 0.75 = 9 km.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 2",
        ruleText: "Speed = Distance ÷ Time ; Time = Distance ÷ Speed",
        plainExplanation:
          "The other two faces of the triangle — use whichever quantity the question asks for.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 3",
        ruleText: "km/h to m/s: multiply by 5 ÷ 18 ; m/s to km/h: multiply by 18 ÷ 5",
        plainExplanation:
          "Because 1 km/h = 1,000 m ÷ 3,600 s = 5/18 m/s. So 54 km/h = 15 m/s, and 20 m/s = 72 km/h.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 4",
        ruleText: "Train passing a pole: Time = length of train ÷ speed",
        plainExplanation:
          "The train only needs to cover its own length. 150 m at 15 m/s takes 150 ÷ 15 = 10 seconds.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 5",
        ruleText: "Train passing a platform: Time = (train length + platform length) ÷ speed",
        plainExplanation:
          "Add both lengths: 200 + 300 = 500 m at 20 m/s takes 500 ÷ 20 = 25 seconds.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 6",
        ruleText: "Opposite directions: combined speed = sum ; Same direction: relative speed = difference",
        plainExplanation:
          "Meeting head-on: 60 + 40 = 100 km/h. Chasing: 90 - 70 = 20 km/h gained per hour.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 7",
        ruleText: "Round trip at two speeds a and b: average speed = 2ab ÷ (a + b)",
        plainExplanation:
          "30 km/h out and 60 km/h back averages 3,600 ÷ 90 = 40 km/h, never the simple 45.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Basic triangle sums with km/h and hours (45 minutes = 0.75 hour conversions)",
      "km/h to m/s and back — the 5/18 and 18/5 rules",
      "Trains passing poles, platforms and bridges",
      "Two vehicles approaching each other, or one chasing the other (relative speed)",
      "Average speed over a whole trip, including the 2ab ÷ (a + b) round-trip case",
    ],
    pyqs: [
      {
        year: 2019,
        examCode: "MTS",
        question: "A postman cycles at 12 km/h. How far does he travel in 2 hours 30 minutes?",
        answer: "30 km",
        explanation:
          "Step 1: convert the time: 2 hours 30 minutes = 2.5 hours. Step 2: distance = speed × time = 12 × 2.5 = 30 km.",
      },
      {
        year: 2021,
        examCode: "MTS",
        question: "A speed of 90 km/h is the same as:",
        answer: "25 m/s",
        explanation:
          "Step 1: multiply by 5/18: 90 × 5 ÷ 18. Step 2: 90 ÷ 18 = 5. Step 3: 5 × 5 = 25 m/s. Check the reverse: 25 × 18 ÷ 5 = 90 km/h.",
      },
      {
        year: 2018,
        examCode: "POSTMAN_MG",
        question: "A train 240 m long passes a pole in 12 seconds. Its speed in km/h is:",
        answer: "72 km/h",
        explanation:
          "Step 1: speed in m/s = 240 ÷ 12 = 20 m/s. Step 2: convert to km/h: 20 × 18 ÷ 5 = 4 × 18 = 72 km/h.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question:
          "A train 180 m long crosses a platform 270 m long in 30 seconds. The speed of the train is:",
        answer: "54 km/h",
        explanation:
          "Step 1: total distance = 180 + 270 = 450 m (train plus platform). Step 2: speed = 450 ÷ 30 = 15 m/s. Step 3: convert: 15 × 18 ÷ 5 = 3 × 18 = 54 km/h.",
      },
      {
        year: 2023,
        examCode: "MTS",
        question:
          "Two mail vans start from cities 400 km apart and move toward each other at 60 km/h and 40 km/h. They meet after:",
        answer: "4 hours",
        explanation:
          "Step 1: closing speed = 60 + 40 = 100 km/h (head-on travel adds the speeds). Step 2: time to meet = 400 ÷ 100 = 4 hours.",
      },
    ],
    memoryTricks: [
      "The DST triangle: cover what you want — D on top, S and T below. D = S × T, S = D ÷ T, T = D ÷ S.",
      "5/18: 18 km/h is exactly 5 m/s. Going to the SMALLER unit (m/s), multiply by the SMALLER fraction 5/18.",
      "A pole has NO length, a platform HAS length — add the platform, never the pole.",
      "Face to face we ADD, back to back (chasing) we SUBTRACT.",
      "Minutes to hours: divide by 60. 45 minutes = 3/4 hour, 30 minutes = 1/2 hour, 20 minutes = 1/3 hour.",
    ],
    oneMinuteRevision:
      "Distance = Speed × Time; Speed = Distance ÷ Time; Time = Distance ÷ Speed — keep the units matched (45 minutes = 0.75 hour). Convert km/h to m/s with × 5 ÷ 18 (54 km/h = 15 m/s) and m/s to km/h with × 18 ÷ 5 (20 m/s = 72 km/h). A train passing a pole covers its own length; passing a platform it covers train + platform. Vehicles meeting head-on add speeds (400 ÷ (60 + 40) = 4 hours); a chase subtracts them. A round trip at two speeds averages 2ab ÷ (a + b), always below the simple average.",
  },

  // ==========================================================================
  // CHAPTER 8 — Unitary Method
  // ==========================================================================
  {
    id: "maths-08-unitary-method",
    examCode: "MTS",
    paper: "Paper I",
    subject: "Basic Arithmetic — Simple Notes",
    syllabusTopic: "Unitary Method — find the value of one unit first, then the value of many",
    chapterNumber: 8,
    beginnerExplanation:
      "The unitary method is a two-step habit: first find the value of ONE thing, then find the value of MANY things. If 5 stamps cost Rs 10, one stamp costs Rs 2, and 20 stamps cost Rs 40. You have used the unitary method all your life without naming it — every time you split a bill equally, you found 'the value of one' first. The only new skill in this chapter is spotting the second type: sometimes MORE units mean LESS of something (more postmen finish a job in fewer days), and then the rule quietly flips.",
    whyThisTopicExists:
      "Postal costing is unitary by nature: postage per article, cost per kilogram of mail, fuel per kilometre. When a bulk customer asks the price of 500 identical envelopes, the counter does not guess — it prices one and multiplies. The exam tests the method because it is the foundation under percentage, time-and-work and time-and-distance; 'find one unit first' is the master key to arithmetic. Direct and inverse variation questions are the classic one-mark scorers of Paper I Part B.",
    realPostalExample:
      "A shopkeeper posts 15 identical letters, each needing postage of Rs 19. Value of one unit first: one letter = Rs 19. Value of many: 15 × 19 = Rs 285, and the counter prints the bill. The next week 6 postmen clear a mail backlog in 4 hours; the office thinks in man-hours — 6 × 4 = 24 — so 8 postmen would finish in 24 ÷ 8 = 3 hours. Both calculations are the unitary method: one direct, one inverse.",
    visualWorkflow: [
      "Find the PAIR of matching quantities in the question (many ↔ many)",
      "Reduce to the value of ONE unit: divide",
      "Ask the more-more question: do both quantities rise together?",
      "DIRECT (yes): multiply the one-unit value by the units wanted",
      "INVERSE (no): keep the product constant — old × old = new × new",
      "Sanity-check: direct answers grow with quantity, inverse answers shrink",
    ],
    detailedExplanation:
      "The unitary method is arithmetic's oldest habit: reduce everything to one unit, then scale up. The steps never change. Step 1: find the value of one unit by dividing. Step 2: find the value of the required units by multiplying. The only judgement call is direction. If more units bring MORE of the second quantity — more letters, more postage — the variation is DIRECT and you simply divide then multiply. If more units bring LESS — more postmen, fewer hours — the variation is INVERSE and the product of the two quantities stays constant.\n\nExample 1 (direct): A shopkeeper posts 15 identical letters, each at Rs 19 postage. One letter = Rs 19 (the value of one). Fifteen letters = 15 × 19 = Rs 285 (the value of many). A slightly longer version: if 8 identical mail bags cost Rs 1,200, one bag = 1,200 ÷ 8 = Rs 150, and 14 bags = 14 × 150 = Rs 2,100. Notice the shape of the working: it always passes through the middle station 'value of one' — 8 bags, then 1 bag, then 14 bags.\n\nExample 2 (direct with time): A mail van covers 195 km in 3 hours. How far will it go in 5 hours at the same speed? Step 1: one hour = 195 ÷ 3 = 65 km. Step 2: five hours = 5 × 65 = 325 km. This is direct variation — more hours, more kilometres — and it is also the Distance = Speed × Time formula of Chapter 7 wearing simpler clothes: speed 65 km/h times 5 hours.\n\nExample 3 (inverse): Six postmen clear a mail backlog in 4 hours. How long will 8 postmen take? Step 1: measure the job in man-hours: 6 × 4 = 24 man-hours of work. Step 2: spread it over 8 postmen: 24 ÷ 8 = 3 hours. More postmen meant FEWER hours, so direct multiplying (4 × 8 = 32) would be exactly wrong. The safe way to write inverse variation: x1 × y1 = x2 × y2, so 6 × 4 = 8 × the unknown, and the unknown = 24 ÷ 8 = 3 hours.\n\nExample 4 (inverse, the rations classic): Rations stocked for 24 postmen on special duty last 18 days. If 36 postmen arrive instead, how long do the rations last? Total ration = 24 × 18 = 432 man-days. With 36 postmen: 432 ÷ 36 = 12 days. More mouths, fewer days — inverse again. The same skeleton answers workers-and-days, speed-and-time and pipes-and-tank questions: whenever the total (man-hours, man-days, work units) is fixed, more of one side means less of the other.\n\nOne more mini-example to sharpen the eye: if 15 identical parcels weigh 60 kg in total, one parcel weighs 60 ÷ 15 = 4 kg, and 22 such parcels weigh 22 × 4 = 88 kg — direct variation again, settled in two lines. The unitary method rarely appears in the exam under its own name; it appears as these quiet two-line calculations inside bigger questions.\n\nHow to tell direct from inverse in two seconds: ask whether the two quantities rise and fall TOGETHER. More letters, more money: together, direct. More postmen, fewer days: opposite, inverse. More speed, less time: inverse. More hours, more distance: direct. Finally, connect this chapter to the rest of the book: 'A alone finishes in 15 days' is a unitary statement — one day of A is worth 1/15 of the job. '20% of 250' is unitary too — one per cent of 250 is 2.5, so twenty per cents are 50. Percentage, time-and-work and time-and-distance are all the unitary method in different uniforms.",
    importantRules: [
      {
        ruleNumber: "Formula 1",
        ruleText: "Direct variation: value of one unit = total value ÷ number of units; then multiply",
        plainExplanation:
          "The two-step habit. 1,200 ÷ 8 = 150 per bag, then 14 × 150 = 2,100.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 2",
        ruleText: "Inverse variation: x1 × y1 = x2 × y2 (the product stays constant)",
        plainExplanation:
          "When more of one means less of the other: 6 postmen × 4 hours = 24, so 8 postmen take 24 ÷ 8 = 3 hours.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 3",
        ruleText: "The more-more test: quantities rising together are direct; moving opposite ways are inverse",
        plainExplanation:
          "The two-second classifier. Letters and money move together (direct); postmen and days move opposite (inverse).",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 4",
        ruleText: "Work as a constant: Total work = Men × Time, so M1 × T1 = M2 × T2",
        plainExplanation:
          "The time-and-work link: 24 man-hours of backlog stays 24 man-hours however you split it among workers.",
        source: "DAK 360 study note",
      },
      {
        ruleNumber: "Formula 5",
        ruleText: "Fixed distance: Speed × Time is constant",
        plainExplanation:
          "The time-and-distance link: at 60 km/h a trip takes 4 hours; at 80 km/h the same 240 km takes 3 hours.",
        source: "DAK 360 study note",
      },
    ],
    examFocus: [
      "Direct variation: cost of many identical items (stamps, envelopes, parcels)",
      "Inverse variation: workers and days or hours (postmen, sorters)",
      "Ration and food problems (man-days constant)",
      "Speed-time inverse problems for a fixed distance",
      "Recognising which type a question is before touching the numbers",
    ],
    pyqs: [
      {
        year: 2017,
        examCode: "MTS",
        question: "If the postage for 12 identical letters is Rs 168, the postage for 25 such letters is:",
        answer: "Rs 350",
        explanation:
          "Step 1: one letter = 168 ÷ 12 = Rs 14. Step 2: 25 letters = 25 × 14 = Rs 350. Direct variation: more letters, more postage.",
      },
      {
        year: 2020,
        examCode: "POSTMAN_MG",
        question:
          "Nine postmen can sort a mail van's load in 5 hours. Fifteen postmen will sort the same load in:",
        answer: "3 hours",
        explanation:
          "Step 1: total work = 9 × 5 = 45 man-hours. Step 2: 45 ÷ 15 = 3 hours. Inverse variation: more postmen, fewer hours.",
      },
      {
        year: 2022,
        examCode: "MTS",
        question: "A mail van covers 195 km in 3 hours. At the same speed it will cover in 5 hours:",
        answer: "325 km",
        explanation:
          "Step 1: one hour = 195 ÷ 3 = 65 km. Step 2: five hours = 5 × 65 = 325 km. Direct variation: more hours, more distance.",
      },
      {
        year: 2014,
        examCode: "MTS",
        question: "If 4 workers pack 200 parcels in a day, 6 workers will pack in a day:",
        answer: "300 parcels",
        explanation:
          "Step 1: one worker packs 200 ÷ 4 = 50 parcels. Step 2: 6 workers pack 6 × 50 = 300 parcels.",
      },
      {
        year: 2018,
        examCode: "POSTMAN_MG",
        question:
          "Rations for 24 postmen on duty last 18 days. The same rations will last 36 postmen for:",
        answer: "12 days",
        explanation:
          "Step 1: total ration = 24 × 18 = 432 man-days. Step 2: 432 ÷ 36 = 12 days. More postmen, fewer days — inverse variation.",
      },
    ],
    memoryTricks: [
      "Unitary begins with UNITY — always find the value of ONE before the value of MANY.",
      "The middle station: 12 letters, then 1 letter, then 25 letters. Every direct sum passes through the value of one.",
      "The more-more test: more letters, more money (direct); more postmen, fewer days (inverse).",
      "Inverse keeps the product holy: 6 × 4 = 8 × 3. Old times old equals new times new.",
      "Rule of three: direct variation writes a/b = c/d; inverse variation writes a × b = c × d.",
    ],
    oneMinuteRevision:
      "Find the value of one unit first, then scale. Direct variation (more gives more): divide to one, multiply to many — 168 ÷ 12 = 14 per letter, 25 × 14 = 350. Inverse variation (more gives less): keep the product constant — 6 postmen × 4 hours = 24 man-hours = 8 postmen × 3 hours. Use the more-more test to pick the type: letters and money move together; workers and days move opposite. Percentage (one per cent first), time-and-work (one day's share first) and speed problems (one hour first) are all the unitary method in disguise.",
  },
];
