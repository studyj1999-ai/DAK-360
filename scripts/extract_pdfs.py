#!/usr/bin/env python3
"""
DAK OS - PDF Text Extraction Script
Extracts text from postal manuals and PO Guide for the Digital Academy module.
"""

import os
import sys
import pdfplumber

UPLOAD_DIR = "/home/z/my-project/upload"
OUTPUT_DIR = "/home/z/my-project/scripts"

# Map of input PDF file names to output file slugs
PDFS = [
    ("POSTAL MANUAL VOLUME ll.pdf", "postal_manual_vol_2"),
    ("POSTAL MANUAL VOLUME lll.pdf", "postal_manual_vol_3"),
    ("POSTAL MANUAL VOLUME V.pdf", "postal_manual_vol_5"),
    ("POSTAL MANUAL VOLUME VI PART lll.pdf", "postal_manual_vol_6_part_3"),
    ("POSTAL MANUAL VOLUME VII.pdf", "postal_manual_vol_7"),
    ("POST OFFICE GUIDE PART l.pdf", "po_guide_part_1"),
]


def extract_pdf(input_path: str, output_path: str) -> int:
    """Extract text from a PDF and write to output file. Returns number of characters."""
    total_chars = 0
    with pdfplumber.open(input_path) as pdf:
        with open(output_path, "w", encoding="utf-8") as out:
            for i, page in enumerate(pdf.pages, start=1):
                try:
                    text = page.extract_text() or ""
                except Exception as exc:  # noqa: BLE001
                    sys.stderr.write(f"  [warn] page {i} failed: {exc}\n")
                    text = ""
                out.write(f"\n\n===== PAGE {i} =====\n\n")
                out.write(text)
                total_chars += len(text)
    return total_chars


def main() -> None:
    for filename, slug in PDFS:
        input_path = os.path.join(UPLOAD_DIR, filename)
        output_path = os.path.join(OUTPUT_DIR, f"extracted_{slug}.txt")
        if not os.path.exists(input_path):
            sys.stderr.write(f"[skip] missing: {input_path}\n")
            continue
        print(f"[extract] {filename}  ->  {output_path}")
        try:
            chars = extract_pdf(input_path, output_path)
            print(f"           {chars:,} characters extracted")
        except Exception as exc:  # noqa: BLE001
            sys.stderr.write(f"[error] failed to extract {filename}: {exc}\n")


if __name__ == "__main__":
    main()
