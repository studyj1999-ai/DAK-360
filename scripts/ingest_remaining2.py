#!/usr/bin/env python3
"""Finish ingesting the remaining PDFs that the main run didn't reach.

Survives shell timeouts by being launched with setsid (own session).
Writes per-page progress to the log so we can poll.

Remaining (maharashtra.pdf already ingested in the previous attempt):
  * up circle.pdf          — 23 pages, 6.7MB (image-heavy)
  * ilovepdf_merged.pdf    — 210 pages, 20MB
  * ilovepdf_merged (1).pdf— 3544 pages, 42MB (the big one)
"""
import os
import sys
import time
import requests
import pdfplumber

sys.path.insert(0, "/home/z/my-project/scripts")
from ingest_all_pdfs import (  # noqa: E402
    categorize, ingest, UPLOAD_DIR, STATUS_URL,
)


REMAINING = [
    "up circle.pdf",
    "ilovepdf_merged.pdf",
    "ilovepdf_merged (1).pdf",
]


def extract_text_logged(pdf_path: str, label: str) -> str:
    """Extract text page-by-page, logging progress every 50 pages."""
    parts = []
    t0 = time.time()
    with pdfplumber.open(pdf_path) as pdf:
        total = len(pdf.pages)
        print(f"[extract] {label}: {total} pages — starting…", flush=True)
        for i, page in enumerate(pdf.pages, start=1):
            try:
                text = page.extract_text() or ""
            except Exception as exc:  # noqa: BLE001
                text = ""
                sys.stderr.write(f"  [warn] {label} page {i}: {exc}\n")
            parts.append(text)
            if i % 50 == 0 or i == total:
                elapsed = time.time() - t0
                chars_so_far = sum(len(p) for p in parts)
                print(f"  [progress] {label}: page {i}/{total} "
                      f"({chars_so_far:,} chars so far, {elapsed:.1f}s)",
                      flush=True)
    return "\n\n".join(parts)


print("[remaining2] starting ingestion of 3 leftover PDFs", flush=True)
for filename in REMAINING:
    pdf_path = os.path.join(UPLOAD_DIR, filename)
    if not os.path.exists(pdf_path):
        print(f"[skip] {filename} — not found", flush=True)
        continue
    category = categorize(filename)
    if category is None:
        print(f"[skip] {filename} — no category", flush=True)
        continue

    content = extract_text_logged(pdf_path, filename)
    n_chars = len(content)
    if n_chars == 0:
        print(f"[PDF] {filename} → no text extracted (scanned) — skipping",
              flush=True)
        continue

    print(f"[ingest] {filename}: posting {n_chars:,} chars to {category}…",
          flush=True)
    result = ingest(filename, category, content)
    if result is None or result.get("status") != "success":
        print(f"[PDF] {filename} → INGEST FAILED ({n_chars:,} chars)",
              flush=True)
        continue
    n_chunks = int(result["data"].get("chunkCount", 0))
    print(f"[PDF] {filename} → {category} "
          f"({n_chars:,} chars extracted, {n_chunks} chunks ingested)",
          flush=True)

# Final authoritative stats.
print("\n[final] querying server status …", flush=True)
post = requests.get(STATUS_URL, timeout=15).json()
d = post["data"]
print(f"  totalDocuments = {d['totalDocuments']}", flush=True)
print(f"  totalChunks    = {d['totalChunks']}", flush=True)
print(f"  lastUpdated    = {d['lastUpdated']}", flush=True)
for cat in sorted(d["categories"]):
    print(f"  {cat:20s} {d['categories'][cat]['count']}", flush=True)
print("[remaining2] DONE", flush=True)
