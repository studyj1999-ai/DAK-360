#!/usr/bin/env python3
"""Merge cover PDF + body PDF into final audit report."""
import os
import sys
from pypdf import PdfReader, PdfWriter

COVER = "/home/z/my-project/scripts/audit-cover.pdf"
BODY = "/home/z/my-project/scripts/audit-body.pdf"
OUTPUT = "/home/z/my-project/download/DAK-OS-Architecture-Audit.pdf"

A4_W, A4_H = 595.28, 841.89

def normalize_page_to_a4(page):
    """Force-scale page to exact A4 dimensions to eliminate sub-pixel mismatches."""
    box = page.mediabox
    w, h = float(box.width), float(box.height)
    if abs(w - A4_W) > 0.5 or abs(h - A4_H) > 0.5:
        page.scale_to(A4_W, A4_H)
    return page

writer = PdfWriter()

# Cover
cover_reader = PdfReader(COVER)
for page in cover_reader.pages:
    page = normalize_page_to_a4(page)
    writer.add_page(page)

# Body
body_reader = PdfReader(BODY)
for page in body_reader.pages:
    page = normalize_page_to_a4(page)
    writer.add_page(page)

# Set metadata
writer.add_metadata({
    "/Title": "DAK OS Architecture Audit",
    "/Author": "DAK OS Engineering Team",
    "/Subject": "Database Scalability & Maintainability Review",
    "/Creator": "Principal Architect",
    "/Producer": "DAK OS PDF Pipeline",
    "/Keywords": "DAK OS, India Post, PostgreSQL, Prisma, Architecture Audit, Database, Scalability",
})

os.makedirs(os.path.dirname(OUTPUT), exist_ok=True)
with open(OUTPUT, "wb") as f:
    writer.write(f)

size_kb = os.path.getsize(OUTPUT) / 1024
print(f"[OK] Final PDF: {OUTPUT}")
print(f"     Pages: {len(writer.pages)}")
print(f"     Size:  {size_kb:.1f} KB")
