#!/usr/bin/env python3
"""Extract ALL remaining PDFs to text files in knowledge/ folder."""
import pdfplumber
import requests
import os
import sys
from pathlib import Path

UPLOAD_DIR = Path("upload")
API_URL = "http://localhost:3000/api/knowledge/ingest"

# Categorization rules
def categorize(filename):
    fn = filename.lower()
    if "manual" in fn or "volume" in fn:
        return "manuals"
    if "guide" in fn or "po guide" in fn:
        return "postal-guides"
    if "key" in fn or "paper" in fn or "2025" in fn or "questions" in fn:
        return "examinations"
    if "re-" in fn or "notification" in fn or "ldce" in fn or "order" in fn:
        return "circulars"
    if "merged" in fn:
        return "manuals"
    return "examinations"

# Skip these (not postal content or already processed)
SKIP = ["dak-os-architecture-audit.pdf", "adobe scan"]

pdfs = [f for f in os.listdir(UPLOAD_DIR) if f.lower().endswith(".pdf") and not any(s in f.lower() for s in SKIP)]
print(f"Found {len(pdfs)} PDFs to process")

ingested = 0
skipped = 0
for pdf_name in pdfs:
    pdf_path = UPLOAD_DIR / pdf_name
    category = categorize(pdf_name)
    
    print(f"\n[PDF] {pdf_name} → {category}")
    
    try:
        text = ""
        with pdfplumber.open(pdf_path) as pdf:
            for i, page in enumerate(pdf.pages):
                page_text = page.extract_text() or ""
                text += f"\n=== PAGE {i+1} ===\n{page_text}\n"
        
        if len(text.strip()) < 100:
            print(f"  ⚠ No text extracted (scanned PDF?) — skipping")
            skipped += 1
            continue
        
        # Check if already ingested (by filename)
        # POST to API
        resp = requests.post(API_URL, json={
            "action": "upload",
            "category": category,
            "filename": pdf_name.replace(".pdf", ".txt"),
            "content": text,
            "source": f"Extracted from {pdf_name}"
        }, timeout=120)
        
        data = resp.json()
        if data.get("status") == "success":
            chunks = data["data"]["chunkCount"]
            print(f"  ✅ {len(text):,} chars → {chunks} chunks")
            ingested += 1
        else:
            print(f"  ❌ Error: {data.get('error', 'unknown')}")
            skipped += 1
    except Exception as e:
        print(f"  ❌ Failed: {e}")
        skipped += 1

print(f"\n{'='*50}")
print(f"Done. Ingested: {ingested}, Skipped: {skipped}")

# Final stats
resp = requests.get(f"{API_URL}?action=status")
stats = resp.json()["data"]
print(f"Total: {stats['totalDocuments']} docs, {stats['totalChunks']} chunks")
for cat, info in stats["categories"].items():
    if info["count"] > 0:
        print(f"  {cat}: {info['count']} docs")
