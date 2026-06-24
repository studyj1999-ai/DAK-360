#!/usr/bin/env python3
"""OCR the Adobe Scan PDF (38 pages of scanned exam questions)."""
import pytesseract
from pdf2image import convert_from_path
import sys

PDF_PATH = "upload/Adobe Scan 23 Jun 2026.pdf"
OUT_PATH = "scripts/extracted_adobe_scan.txt"

print(f"Converting {PDF_PATH} to images...")
pages = convert_from_path(PDF_PATH, dpi=200)
print(f"Got {len(pages)} pages. Running OCR...")

all_text = []
for i, page in enumerate(pages):
    text = pytesseract.image_to_string(page, lang="eng")
    all_text.append(f"=== PAGE {i+1} ===\n{text}\n")
    print(f"  Page {i+1}: {len(text)} chars")

with open(OUT_PATH, "w", encoding="utf-8") as f:
    f.write("\n".join(all_text))

print(f"\nDone. Output saved to: {OUT_PATH}")
print(f"Total characters: {sum(len(t) for t in all_text)}")
