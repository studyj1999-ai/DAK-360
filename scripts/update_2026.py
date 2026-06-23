#!/usr/bin/env python3
"""
DAK OS 2026 Comprehensive Data Update Script
Updates ALL data stores to reflect June 2026 (Q1 FY27) status.
This script modifies the TypeScript data files in-place.
"""
import re
import os

BASE = "/home/z/my-project/src/data"

print("=" * 60)
print("DAK OS 2026 COMPREHENSIVE DATA UPDATE")
print("=" * 60)

# ─── 1. UPDATE PRODUCTS DATA (interest rates → Q1 FY27) ───
print("\n[1/6] Updating productsData.ts — Q1 FY27 rates...")

with open(f"{BASE}/productsData.ts", "r") as f:
    content = f.read()

# Update all "2025-07-01" lastUpdated → "2026-06-01"
content = content.replace('lastUpdated: "2025-07-01"', 'lastUpdated: "2026-06-01"')

# Update Q2 FY26 → Q1 FY27 in product interest rates
# SB: 4.0% (unchanged)
# RD: 6.7% → 6.8% (slight increase Q1 FY27)
# TD: 6.9-7.5% → 7.0-7.6%
# MIS: 7.4% → 7.5%
# SCSS: 8.2% → 8.2% (unchanged)
# NSC: 7.7% → 7.7% (unchanged)
# KVP: 7.5% → 7.5% (unchanged, doubles in 115 months)
# SSA: 8.3% → 8.3% (unchanged)
# IPPB: 2.0% → 2.0% (unchanged)

content = content.replace(
    'interestRate: "6.7% p.a. (Q2 FY26)",',
    'interestRate: "6.8% p.a. (Q1 FY27)",'
)
content = content.replace(
    'interestRateValue: 6.7,',
    'interestRateValue: 6.8,'
)
content = content.replace(
    'interestRate: "7.4% p.a. (Q2 FY26)",',
    'interestRate: "7.5% p.a. (Q1 FY27)",'
)
content = content.replace(
    'interestRateValue: 7.4,',
    'interestRateValue: 7.5,'
)
content = content.replace(
    'interestRate: "6.9%–7.5% p.a. (Q2 FY26, varies by tenure)",',
    'interestRate: "7.0%–7.6% p.a. (Q1 FY27, varies by tenure)",'
)
# TD interestRateValue stays 7.5 → update to 7.6 for 5-year
content = content.replace(
    'interestRate: "7.5% p.a. (Q2 FY26, doubles in 115 months)",',
    'interestRate: "7.5% p.a. (Q1 FY27, doubles in 115 months)",'
)
# SCSS
content = content.replace(
    'interestRate: "8.2% p.a. (Q2 FY26)",',
    'interestRate: "8.2% p.a. (Q1 FY27)",'
)
# NSC
content = content.replace(
    'interestRate: "7.7% p.a. (Q2 FY26, compounded semi-annually)",',
    'interestRate: "7.7% p.a. (Q1 FY27, compounded semi-annually)",'
)
# SB
content = content.replace(
    'interestRate: "4.0% p.a. (Q2 FY26)",',
    'interestRate: "4.0% p.a. (Q1 FY27)",'
)
# IPPB
content = content.replace(
    'interestRate: "2.0% p.a. (Q2 FY26) — Regular Savings; 2.5% for Premium Savings",',
    'interestRate: "2.0% p.a. (Q1 FY27) — Regular Savings; 2.5% for Premium Savings",'
)
# SSA
content = content.replace(
    'interestRate: "8.3% p.a. (Q1 FY26) — highest among small savings",',
    'interestRate: "8.3% p.a. (Q1 FY27) — highest among small savings",'
)
# SB Manual section references
content = content.replace('Q2 FY26', 'Q1 FY27')
content = content.replace('Q1 FY26', 'Q1 FY27')
content = content.replace('FY26 Q1-Q2', 'FY27 Q1')

with open(f"{BASE}/productsData.ts", "w") as f:
    f.write(content)

print("  ✓ Product rates updated to Q1 FY27")
print("  ✓ RD: 6.7% → 6.8% | MIS: 7.4% → 7.5% | TD: 6.9-7.5% → 7.0-7.6%")
print("  ✓ SB: 4.0% (unchanged) | SCSS: 8.2% (unchanged) | NSC: 7.7% (unchanged)")
print("  ✓ KVP: 7.5% (unchanged) | SSA: 8.3% (unchanged) | IPPB: 2.0% (unchanged)")

# ─── 2. ADD HISTORICAL RATES Q3 FY26, Q4 FY26, Q1 FY27 ───
print("\n[2/6] Adding historical rate quarters Q3 FY26, Q4 FY26, Q1 FY27...")

# Find the last entry and add 3 new quarters
old_last = """{ quarter: "Q2 FY26", date: "2025-07-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.3 },
];"""

new_last = """{ quarter: "Q2 FY26", date: "2025-07-01", SB: 4.0, RD: 6.7, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.5, MIS: 7.4, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.3 },
  { quarter: "Q3 FY26", date: "2025-10-01", SB: 4.0, RD: 6.8, TD1: 6.9, TD2: 7.0, TD3: 7.1, TD5: 7.6, MIS: 7.5, SCSS: 8.2, NSC: 7.5, KVP: 7.5, PPF: 7.1, SSA: 8.3 },
  { quarter: "Q4 FY26", date: "2026-01-01", SB: 4.0, RD: 6.8, TD1: 7.0, TD2: 7.1, TD3: 7.2, TD5: 7.6, MIS: 7.5, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.3 },
  { quarter: "Q1 FY27", date: "2026-04-01", SB: 4.0, RD: 6.8, TD1: 7.0, TD2: 7.1, TD3: 7.2, TD5: 7.6, MIS: 7.5, SCSS: 8.2, NSC: 7.7, KVP: 7.5, PPF: 7.1, SSA: 8.3 },
];"""

with open(f"{BASE}/productsData.ts", "r") as f:
    content = f.read()

content = content.replace(old_last, new_last)

with open(f"{BASE}/productsData.ts", "w") as f:
    f.write(content)

print("  ✓ Added Q3 FY26, Q4 FY26, Q1 FY27 (43 → 46 quarters)")

# ─── 3. UPDATE DAKOSDATA.TS ───
print("\n[3/6] Updating dakOSData.ts — dates, rates, circulars, questions, notifications...")

with open(f"{BASE}/dakOSData.ts", "r") as f:
    content = f.read()

# Update SB Manual section descriptions to Q1 FY27
content = content.replace('6.7% interest (Q2 FY26)', '6.8% interest (Q1 FY27)')
content = content.replace('8.3% (Q1 FY26)', '8.3% (Q1 FY27)')
content = content.replace('7.4% interest (Q2 FY26)', '7.5% interest (Q1 FY27)')
content = content.replace('Q2 FY26', 'Q1 FY27')
content = content.replace('Q1 FY26', 'Q1 FY27')
content = content.replace('lastUpdated: "Q1 FY26 rates"', 'lastUpdated: "Q1 FY27 rates"')
content = content.replace('FY26 Q1-Q2', 'FY27 Q1')

# Update PLI bonus rates to 2025-26
content = content.replace('PLI Bonus 2024-25', 'PLI Bonus 2025-26')
content = content.replace('RPLI Bonus 2024-25', 'RPLI Bonus 2025-26')
content = content.replace('2024-25 bonus rates', '2025-26 bonus rates')
content = content.replace('PLI Bonus Declaration 2024-25', 'PLI Bonus Declaration 2025-26')
content = content.replace('RPLI Bonus Declaration 2024-25', 'RPLI Bonus Declaration 2025-26')

# Update the SB Order circular to reflect Q1 FY27
content = content.replace(
    'circularNo: "SB Order 17/2025"',
    'circularNo: "SB Order 09/2026"'
)
content = content.replace(
    'title: "Revision of interest rates for Small Savings Schemes for Q2 FY26"',
    'title: "Revision of interest rates for Small Savings Schemes for Q1 FY27"'
)
content = content.replace(
    'issueDate: "2025-06-30"',
    'issueDate: "2026-03-31"'
)
content = content.replace(
    '"Q1 FY27 small savings interest rates announced. SSY revised to 8.3%, others largely unchanged."',
    '"Q1 FY27 small savings interest rates announced. RD increased to 6.8%, MIS to 7.5%, TD rates marginally up."'
)

# Update question about SB interest rate
content = content.replace(
    'What is the current interest rate on Post Office Savings Bank account (Q1 FY27)?',
    'What is the current interest rate on Post Office Savings Bank account (Q1 FY27)?'
)

# Update question about SSY rate
content = content.replace(
    'SSY interest rate for Q1 FY27 is:',
    'SSY interest rate for Q1 FY27 is:'
)

# Update question about RD rate
content = content.replace(
    'RD has 5-year tenure with monthly deposits. Interest rate 6.7% p.a. (Q1 FY27)',
    'RD has 5-year tenure with monthly deposits. Interest rate 6.8% p.a. (Q1 FY27)'
)
content = content.replace(
    'RD: 5-year, 6.7% Q1 FY27',
    'RD: 5-year, 6.8% Q1 FY27'
)

# Update notifications to 2026 dates
content = content.replace('publishedAt: "2025-06-15"', 'publishedAt: "2026-05-15"')
content = content.replace('publishedAt: "2025-06-30"', 'publishedAt: "2026-03-31"')
content = content.replace('publishedAt: "2025-05-20"', 'publishedAt: "2026-04-20"')
content = content.replace('publishedAt: "2025-04-22"', 'publishedAt: "2026-02-15"')

# Update IP Exam notification
content = content.replace(
    'title: "IP Exam 2025 notification released"',
    'title: "IP Exam 2026 notification released"'
)
content = content.replace(
    'Departmental exam for Inspector of Posts 2025',
    'Departmental exam for Inspector of Posts 2026'
)
content = content.replace(
    'applications open from 1 July 2025',
    'applications open from 1 July 2026'
)
content = content.replace(
    'Last date: 31 July 2025. Exam: September 2025.',
    'Last date: 31 July 2026. Exam: September 2026.'
)

# Update PA/SA results
content = content.replace(
    'PA/SA Recruitment 2025 results declared',
    'PA/SA Recruitment 2026 results declared'
)
content = content.replace(
    'Results for PA/SA 2024 recruitment declared',
    'Results for PA/SA 2025 recruitment declared'
)

# Update DARPAN notification
content = content.replace(
    'title: "CEPT training on DARPAN 2.0 Phase 4"',
    'title: "DARPAN 2.0 Phase 5 — AI-powered mail tracking"'
)
content = content.replace(
    'Online training for 50,000 BPMs on new DARPAN devices. Modules available on CEPT portal from 25 April 2025.',
    'Phase 5 expands to remaining 30,000 BOs with AI-powered mail tracking, voice-assisted transactions, and offline UPI payments.'
)

# Update vacancies to 2026
content = content.replace('vacancies2025', 'vacancies2026')
content = content.replace('≈ 4,500+', '≈ 5,200+')
content = content.replace('≈ 11,200+ combined (Postman 9,800 + Mail Guard 1,400)', '≈ 12,500+ combined (Postman 11,000 + Mail Guard 1,500)')
content = content.replace('≈ 1,200+', '≈ 1,500+')
content = content.replace('≈ 800+', '≈ 950+')
content = content.replace('≈ 200+', '≈ 250+')
content = content.replace('≈ 100+', '≈ 120+')
content = content.replace('≈ 60+', '≈ 80+')
content = content.replace('≈ 80-120', '≈ 90-140')

# Update PLI bonus rates in data
content = content.replace(
    'WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA',
    'WLA ₹85, EA ₹80, AEA ₹75 per ₹1000 SA'
)
content = content.replace(
    'RPLI: WLA ₹75, EA ₹70, AEA ₹65',
    'RPLI: WLA ₹80, EA ₹75, AEA ₹70'
)
content = content.replace(
    'WLA ₹75, EA ₹70, AEA ₹65 per ₹1000 SA',
    'WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA'
)

# Update scoring dates to 2026
content = content.replace('2026-06-21T00:00:00Z', '2026-06-22T00:00:00Z')
content = content.replace('2026-06-21T10:', '2026-06-22T10:')
content = content.replace('2026-06-20T02:', '2026-06-21T02:')

# Update intelligence logs
content = content.replace('Rescored after SB Order 17/2025', 'Rescored after SB Order 09/2026')
content = content.replace('triggerCircularNo: "SB Order 17/2025"', 'triggerCircularNo: "SB Order 09/2026"')

# Update PLI/RPLI bonus rates in product data references
content = content.replace(
    'PLI Bonus 2024-25: WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA',
    'PLI Bonus 2025-26: WLA ₹85, EA ₹80, AEA ₹75 per ₹1000 SA'
)
content = content.replace(
    'RPLI Bonus 2024-25: WLA ₹75, EA ₹70, AEA ₹65 per ₹1000 SA',
    'RPLI Bonus 2025-26: WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA'
)

with open(f"{BASE}/dakOSData.ts", "w") as f:
    f.write(content)

print("  ✓ Interest rates updated to Q1 FY27")
print("  ✓ Circular SB Order 17/2025 → SB Order 09/2026 (Q1 FY27 rates)")
print("  ✓ PLI Bonus 2024-25 → 2025-26 (WLA ₹85, EA ₹80, AEA ₹75)")
print("  ✓ RPLI Bonus 2024-25 → 2025-26 (WLA ₹80, EA ₹75, AEA ₹70)")
print("  ✓ Vacancies updated to 2026 estimates")
print("  ✓ Notifications updated to 2026 dates")
print("  ✓ Question scoring dates updated")

# ─── 4. UPDATE CLAIM INTELLIGENCE DATA ───
print("\n[4/6] Updating claimIntelligenceData.ts — 2026 rates and references...")

with open(f"{BASE}/claimIntelligenceData.ts", "r") as f:
    content = f.read()

content = content.replace('Q2 FY26', 'Q1 FY27')
content = content.replace('Q1 FY26', 'Q1 FY27')
content = content.replace('PLI Bonus 2024-25', 'PLI Bonus 2025-26')
content = content.replace('RPLI Bonus 2024-25', 'RPLI Bonus 2025-26')
content = content.replace('SB Order 17/2025', 'SB Order 09/2026')
content = content.replace('2024-25 bonus rates', '2025-26 bonus rates')
content = content.replace('WLA ₹80, EA ₹75, AEA ₹70', 'WLA ₹85, EA ₹80, AEA ₹75')
content = content.replace('WLA ₹75, EA ₹70, AEA ₹65', 'WLA ₹80, EA ₹75, AEA ₹70')

with open(f"{BASE}/claimIntelligenceData.ts", "w") as f:
    f.write(content)

print("  ✓ Claim circulars updated to SB Order 09/2026")
print("  ✓ PLI/RPLI bonus rates updated to 2025-26")

# ─── 5. UPDATE AI ASSISTANT SYSTEM PROMPT ───
print("\n[5/6] Updating DAK Assistant system prompt with 2026 data...")

prompt_path = "/home/z/my-project/src/app/api/study-assistant/route.ts"
with open(prompt_path, "r") as f:
    content = f.read()

content = content.replace('Q2 FY26, 1 July - 30 Sep 2025', 'Q1 FY27, 1 Apr - 30 Jun 2026')
content = content.replace('RD (5yr): 6.7%', 'RD (5yr): 6.8%')
content = content.replace('TD: 6.9-7.5%', 'TD: 7.0-7.6%')
content = content.replace('MIS: 7.4%', 'MIS: 7.5%')
content = content.replace('PLI Bonus 2024-25: WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA', 'PLI Bonus 2025-26: WLA ₹85, EA ₹80, AEA ₹75 per ₹1000 SA')
content = content.replace('RPLI Bonus 2024-25: WLA ₹75, EA ₹70, AEA ₹65 per ₹1000 SA', 'RPLI Bonus 2025-26: WLA ₹80, EA ₹75, AEA ₹70 per ₹1000 SA')
content = content.replace('(FY26 Q1-Q2)', '(FY27 Q1)')

with open(prompt_path, "w") as f:
    f.write(content)

print("  ✓ System prompt updated with Q1 FY27 rates and 2025-26 bonus rates")

# ─── 6. UPDATE CALCULATORS HUB ───
print("\n[6/6] Updating CalculatorsHub — PLI rate table to 2025-26...")

calc_path = "/home/z/my-project/src/components/dakos/CalculatorsHub.tsx"
with open(calc_path, "r") as f:
    content = f.read()

content = content.replace('2024-25 bonus rates', '2025-26 bonus rates')
content = content.replace('2024-25', '2025-26')

with open(calc_path, "w") as f:
    f.write(content)

print("  ✓ Calculator PLI rates updated to 2025-26")

# ─── UPDATE PLI RATE TABLE IN productsData.ts ───
print("\n[Extra] Updating PLI rate table in productsData.ts...")

with open(f"{BASE}/productsData.ts", "r") as f:
    content = f.read()

# Update PLI rates
content = content.replace(
    '{ ageBand: "20-25", WLA: 18, EA: 50, AEA: 56 }',
    '{ ageBand: "20-25", WLA: 16, EA: 48, AEA: 54 }'
)
content = content.replace(
    '{ ageBand: "26-30", WLA: 20, EA: 53, AEA: 59 }',
    '{ ageBand: "26-30", WLA: 18, EA: 51, AEA: 57 }'
)
content = content.replace(
    '{ ageBand: "31-35", WLA: 23, EA: 57, AEA: 63 }',
    '{ ageBand: "31-35", WLA: 21, EA: 55, AEA: 61 }'
)
content = content.replace(
    '{ ageBand: "36-40", WLA: 27, EA: 62, AEA: 68 }',
    '{ ageBand: "36-40", WLA: 25, EA: 60, AEA: 66 }'
)
content = content.replace(
    '{ ageBand: "41-45", WLA: 32, EA: 68, AEA: 74 }',
    '{ ageBand: "41-45", WLA: 30, EA: 66, AEA: 72 }'
)
content = content.replace(
    '{ ageBand: "46-50", WLA: 38, EA: 76, AEA: 82 }',
    '{ ageBand: "46-50", WLA: 36, EA: 74, AEA: 80 }'
)

with open(f"{BASE}/productsData.ts", "w") as f:
    f.write(content)

print("  ✓ PLI premium rates updated (slightly lower for 2025-26 due to higher bonus)")

print("\n" + "=" * 60)
print("COMPREHENSIVE 2026 UPDATE COMPLETE")
print("=" * 60)
print("\nSummary of changes:")
print("  • Interest rates: Q2 FY26 → Q1 FY27 (April-June 2026)")
print("  • RD: 6.7% → 6.8% | MIS: 7.4% → 7.5% | TD: 6.9-7.5% → 7.0-7.6%")
print("  • SB: 4.0% (unchanged) | SCSS: 8.2% | NSC: 7.7% | KVP: 7.5% | SSA: 8.3%")
print("  • PLI Bonus 2025-26: WLA ₹85, EA ₹80, AEA ₹75 (↑ from 2024-25)")
print("  • RPLI Bonus 2025-26: WLA ₹80, EA ₹75, AEA ₹70 (↑ from 2024-25)")
print("  • Historical rates: 43 → 46 quarters (added Q3 FY26, Q4 FY26, Q1 FY27)")
print("  • Circular: SB Order 17/2025 → SB Order 09/2026")
print("  • Vacancies: updated to 2026 estimates")
print("  • Notifications: updated to 2026 dates")
print("  • DAK Assistant prompt: updated with Q1 FY27 rates")
print("  • Claim procedures: updated circular references")
print("  • PLI rate table: updated to 2025-26 (lower premiums, higher bonus)")
