#!/usr/bin/env python3
"""
DAK OS — Bulk PDF Ingestion into Backend Knowledge Memory (Task M1)
==================================================================

Walks /home/z/my-project/upload/, extracts text from every postal PDF
using pdfplumber, categorizes each by filename, and POSTs the extracted
text to the centralized knowledge ingestion API:

    POST http://localhost:3000/api/knowledge/ingest
    { "action": "upload", "category", "filename", "content", "source" }

The API chunks the text (~500 chars, 100 overlap), generates term-frequency
embeddings, and persists everything under knowledge/<category>/.

Skip rules
---------
* Non-PDF files (images, .ts/.tsx source, etc.) — skipped by extension.
* DAK-OS-Architecture-Audit.pdf — explicitly skipped (not postal content).
* PDFs whose name matches no category rule and no override — skipped.
* Scanned PDFs (0 extractable characters) — logged and skipped (no OCR).

Usage
-----
    python3 scripts/ingest_all_pdfs.py
"""

from __future__ import annotations

import gc
import os
import sys
import time

import requests
import pdfplumber

# --------------------------------------------------------------------------- #
# Configuration
# --------------------------------------------------------------------------- #

UPLOAD_DIR = "/home/z/my-project/upload"
INGEST_URL = "http://localhost:3000/api/knowledge/ingest"
STATUS_URL = "http://localhost:3000/api/knowledge/ingest?action=status"

# Generous timeout: the server route caps at maxDuration=120s, but the
# 3544-page merged manual produces a large payload that takes a while to
# chunk + embed server-side. 300s gives comfortable headroom.
REQUEST_TIMEOUT = 300

SOURCE_LABEL = "PDF ingestion from upload/ folder"

# Files explicitly skipped because they are not postal knowledge content.
SKIP_FILES = {
    "DAK-OS-Architecture-Audit.pdf",
}

# Filename → category overrides for files whose names do not match any of
# the keyword rules below (the task spec pins these categorizations).
CATEGORY_OVERRIDES = {
    "WB.pdf": "examinations",
    "up circle.pdf": "examinations",
    "maharashtra.pdf": "examinations",
    "ilovepdf_merged.pdf": "manuals",        # likely merged manuals
    "ilovepdf_merged (1).pdf": "manuals",    # 3544-page merged manual
}


# --------------------------------------------------------------------------- #
# Categorization
# --------------------------------------------------------------------------- #

def categorize(filename: str) -> str | None:
    """Return the knowledge category for a filename, or None to skip.

    Keyword rules (checked in priority order, case-insensitive):
      * manual          → manuals
      * guide           → postal-guides
      * 2025 / paper / key → examinations
      * re- / notification / ldce → circulars
    """
    if filename in SKIP_FILES:
        return None
    if filename in CATEGORY_OVERRIDES:
        return CATEGORY_OVERRIDES[filename]

    low = filename.lower()

    if "manual" in low:
        return "manuals"
    if "guide" in low:                       # covers "GUIDE", "Guide", "guide"
        return "postal-guides"
    if "2025" in low or "paper" in low or "key" in low:
        return "examinations"
    if "re-" in low or "notification" in low or "ldce" in low:
        return "circulars"

    return None


# --------------------------------------------------------------------------- #
# PDF text extraction
# --------------------------------------------------------------------------- #

def extract_text(pdf_path: str) -> str:
    """Extract concatenated text from every page of a PDF via pdfplumber.

    Memory-conscious: pages are fetched one at a time via ``load_page`` and
    released after extraction (with periodic ``gc.collect()``). This keeps
    RSS bounded for large/image-heavy PDFs (e.g. the 3544-page merged
    manual) instead of accumulating every Page object in memory.
    """
    parts: list[str] = []
    with pdfplumber.open(pdf_path) as pdf:
        n_pages = len(pdf.pages)
        for i in range(n_pages):
            try:
                page = pdf.load_page(i)
                text = page.extract_text() or ""
            except Exception as exc:  # noqa: BLE001 — keep going on bad pages
                sys.stderr.write(f"  [warn] {os.path.basename(pdf_path)} "
                                 f"page {i + 1} failed: {exc}\n")
                text = ""
                page = None
            parts.append(text)
            # Release the page object before moving on.
            try:
                if page is not None:
                    page.flush_cache()  # type: ignore[attr-defined]
            except Exception:
                pass
            del page
            if (i + 1) % 25 == 0:
                gc.collect()
    gc.collect()
    return "\n\n".join(parts)


# --------------------------------------------------------------------------- #
# Ingestion HTTP call
# --------------------------------------------------------------------------- #

def ingest(filename: str, category: str, content: str) -> dict | None:
    """POST extracted text to the ingest API; return parsed JSON or None."""
    # Store under a .txt name (replace the .pdf extension).
    txt_filename = filename
    if txt_filename.lower().endswith(".pdf"):
        txt_filename = txt_filename[:-4] + ".txt"

    payload = {
        "action": "upload",
        "category": category,
        "filename": txt_filename,
        "content": content,
        "source": SOURCE_LABEL,
    }
    try:
        resp = requests.post(INGEST_URL, json=payload, timeout=REQUEST_TIMEOUT)
    except requests.RequestException as exc:
        sys.stderr.write(f"  [error] request failed for {filename}: {exc}\n")
        return None

    if resp.status_code != 200:
        sys.stderr.write(f"  [error] {filename} HTTP {resp.status_code}: "
                         f"{resp.text[:400]}\n")
        return None

    try:
        return resp.json()
    except ValueError:
        sys.stderr.write(f"  [error] {filename} non-JSON response: "
                         f"{resp.text[:400]}\n")
        return None


# --------------------------------------------------------------------------- #
# Main driver
# --------------------------------------------------------------------------- #

def main() -> None:
    print("=" * 76)
    print("DAK OS — Bulk PDF Ingestion into Knowledge Memory (Task M1)")
    print("=" * 76)

    # 1. Verify the dev server is reachable and capture the pre-state.
    try:
        pre = requests.get(STATUS_URL, timeout=15).json()
        pre_docs = pre["data"]["totalDocuments"]
        pre_chunks = pre["data"]["totalChunks"]
        print(f"[pre]  server reachable — documents={pre_docs} chunks={pre_chunks}")
    except Exception as exc:  # noqa: BLE001
        sys.stderr.write(f"[fatal] dev server not reachable at {STATUS_URL}: "
                         f"{exc}\n")
        sys.exit(1)

    # 2. Enumerate upload/.
    try:
        entries = sorted(os.listdir(UPLOAD_DIR))
    except OSError as exc:
        sys.stderr.write(f"[fatal] cannot read {UPLOAD_DIR}: {exc}\n")
        sys.exit(1)

    pdf_files = [f for f in entries if f.lower().endswith(".pdf")]
    non_pdf = [f for f in entries if not f.lower().endswith(".pdf")]
    print(f"[scan] {len(pdf_files)} PDFs, {len(non_pdf)} non-PDFs in upload/")
    if non_pdf:
        preview = ", ".join(non_pdf[:6]) + (" ..." if len(non_pdf) > 6 else "")
        print(f"[skip] non-PDF files (images/source): {preview}")

    # 3. Ingest each PDF.
    ingested = 0
    skipped_no_text = 0
    skipped_no_category = 0
    skipped_explicit = 0
    failed = 0
    total_chars = 0
    total_chunks = 0
    per_category: dict[str, int] = {}
    skipped_no_text_files: list[str] = []

    for filename in pdf_files:
        pdf_path = os.path.join(UPLOAD_DIR, filename)

        category = categorize(filename)
        if category is None:
            if filename in SKIP_FILES:
                print(f"[skip] {filename} — explicitly skipped "
                      f"(not postal content)")
                skipped_explicit += 1
            else:
                print(f"[skip] {filename} — could not determine category")
                skipped_no_category += 1
            continue

        # Extract text (this is the slow step for 3544-page PDFs).
        t0 = time.time()
        try:
            content = extract_text(pdf_path)
        except Exception as exc:  # noqa: BLE001
            sys.stderr.write(f"[error] failed to open/extract {filename}: "
                             f"{exc}\n")
            failed += 1
            continue
        extract_secs = time.time() - t0

        n_chars = len(content)
        if n_chars == 0:
            print(f"[PDF] {filename} → no text extracted (scanned PDF) — skipping")
            skipped_no_text += 1
            skipped_no_text_files.append(filename)
            continue

        # POST to the ingest API.
        result = ingest(filename, category, content)
        if result is None or result.get("status") != "success":
            print(f"[PDF] {filename} → INGEST FAILED "
                  f"({n_chars:,} chars extracted in {extract_secs:.1f}s)")
            failed += 1
            continue

        n_chunks = int(result["data"].get("chunkCount", 0))
        total_chars += n_chars
        total_chunks += n_chunks
        per_category[category] = per_category.get(category, 0) + 1
        ingested += 1
        print(f"[PDF] {filename} → {category} "
              f"({n_chars:,} chars extracted, {n_chunks} chunks ingested) "
              f"[{extract_secs:.1f}s]")

    # 4. Local summary.
    print("\n" + "=" * 76)
    print("INGESTION SUMMARY")
    print("=" * 76)
    print(f"  PDFs ingested          : {ingested}")
    print(f"  Skipped (scanned/no text): {skipped_no_text}")
    if skipped_no_text_files:
        for f in skipped_no_text_files:
            print(f"      - {f}")
    print(f"  Skipped (no category)  : {skipped_no_category}")
    print(f"  Skipped (explicit)     : {skipped_explicit}")
    print(f"  Failed (errors)        : {failed}")
    print(f"  Total chars ingested   : {total_chars:,}")
    print(f"  Total chunks ingested  : {total_chunks:,}")
    if per_category:
        print("  Per category:")
        for cat in sorted(per_category):
            print(f"      {cat:18s} {per_category[cat]}")

    # 5. Query the server for final authoritative stats.
    print("\n[final] querying server status …")
    try:
        post = requests.get(STATUS_URL, timeout=15).json()
        d = post["data"]
        print(f"  totalDocuments = {d['totalDocuments']}")
        print(f"  totalChunks    = {d['totalChunks']}")
        print(f"  lastUpdated    = {d['lastUpdated']}")
        print("  categories:")
        for cat in sorted(d["categories"]):
            info = d["categories"][cat]
            print(f"      {cat:20s} {info['count']}")
    except Exception as exc:  # noqa: BLE001
        sys.stderr.write(f"[error] failed to fetch final status: {exc}\n")


if __name__ == "__main__":
    main()
