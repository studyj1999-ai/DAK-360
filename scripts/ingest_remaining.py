#!/usr/bin/env python3
"""Finish ingesting the 4 remaining PDFs that the main run didn't reach
(the 10-minute shell timeout hit during the 3544-page merged manual).

Run in the background with nohup; writes progress to stdout which we tee
to a log file and poll.
"""
import os
import sys
import time
import requests

sys.path.insert(0, "/home/z/my-project/scripts")
from ingest_all_pdfs import (  # noqa: E402
    categorize, extract_text, ingest, UPLOAD_DIR, STATUS_URL,
)

# Big file last so the quick ones finish first.
REMAINING = [
    "maharashtra.pdf",
    "up circle.pdf",
    "ilovepdf_merged.pdf",       # 210 pages
    "ilovepdf_merged (1).pdf",   # 3544 pages — the slow one
]

print("[remaining] starting ingestion of 4 leftover PDFs", flush=True)
for filename in REMAINING:
    pdf_path = os.path.join(UPLOAD_DIR, filename)
    if not os.path.exists(pdf_path):
        print(f"[skip] {filename} — not found", flush=True)
        continue
    category = categorize(filename)
    if category is None:
        print(f"[skip] {filename} — no category", flush=True)
        continue
    t0 = time.time()
    print(f"[extract] {filename} ({category}) …", flush=True)
    try:
        content = extract_text(pdf_path)
    except Exception as exc:  # noqa: BLE001
        print(f"[error] {filename}: {exc}", flush=True)
        continue
    secs = time.time() - t0
    n_chars = len(content)
    if n_chars == 0:
        print(f"[PDF] {filename} → no text extracted (scanned) — skipping",
              flush=True)
        continue
    result = ingest(filename, category, content)
    if result is None or result.get("status") != "success":
        print(f"[PDF] {filename} → INGEST FAILED "
              f"({n_chars:,} chars, {secs:.1f}s)", flush=True)
        continue
    n_chunks = int(result["data"].get("chunkCount", 0))
    print(f"[PDF] {filename} → {category} "
          f"({n_chars:,} chars extracted, {n_chunks} chunks ingested) "
          f"[{secs:.1f}s]", flush=True)

# Final authoritative stats from the server.
print("\n[final] querying server status …", flush=True)
post = requests.get(STATUS_URL, timeout=15).json()
d = post["data"]
print(f"  totalDocuments = {d['totalDocuments']}", flush=True)
print(f"  totalChunks    = {d['totalChunks']}", flush=True)
print(f"  lastUpdated    = {d['lastUpdated']}", flush=True)
for cat in sorted(d["categories"]):
    print(f"  {cat:20s} {d['categories'][cat]['count']}", flush=True)
print("[remaining] DONE", flush=True)
