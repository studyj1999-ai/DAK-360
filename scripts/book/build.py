#!/usr/bin/env python3
"""
Aviation Academy Study Manual — build system.
Assembles chapter HTML fragments + shared CSS, validates, renders to PDF
via html2pdf-next.js (Playwright + Paged.js), stamps chapter-prefixed page
numbers (N-M style, like official aeronautical handbooks), sets metadata,
and merges the complete book.

Usage:
  python3 build.py build <N>   assemble + validate + render + stamp chapter N
  python3 build.py front       build front matter (cover/title/contents)
  python3 build.py closing     build closing page
  python3 build.py merge       merge complete book PDF
  python3 build.py qa [file]   run pdf_qa.py on deliverables
"""
import subprocess
import sys
import io
import re
from pathlib import Path

ROOT = Path("/home/z/my-project")
BOOK = ROOT / "scripts" / "book"
HTML_DIR = ROOT / "download" / "manual-html"
PDF_DIR = ROOT / "download" / "Academy_Study_Manual"
SKILL = ROOT / "skills" / "pdf"
IMAGES = HTML_DIR / "images"

HTML_DIR.mkdir(parents=True, exist_ok=True)
PDF_DIR.mkdir(parents=True, exist_ok=True)
IMAGES.mkdir(parents=True, exist_ok=True)

CSS = (BOOK / "style.css").read_text()
FONTFACES = (BOOK / "fontfaces.css").read_text()

CHAPTERS = {
    1: dict(title="Becoming a Pilot: The Training Pathway", files=["ch1.html"]),
    2: dict(title="The Atmosphere and Principles of Flight", files=["ch2.html"]),
    3: dict(title="Aerodynamics of Flight: Stalls, Turns, and Stability", files=["ch3.html"]),
    4: dict(title="Aircraft Structure and Flight Controls", files=["ch4.html"]),
    5: dict(title="Aircraft Systems and Flight Instruments", files=["ch5.html"]),
    6: dict(title="Flight Manuals, Weight and Balance, and Performance", files=["ch6.html"]),
    7: dict(title="Aviation Weather", files=["ch7.html"]),
    8: dict(title="Airspace, Airports, Navigation, and Aeronautical Decision-Making", files=["ch8.html"]),
}

BOOK_TITLE = "Aviation Academy Study Manual"
BOOK_AUTHOR = "Z.ai"

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>{title}</title>
<style>
{fontfaces}
{css}
</style>
</head>
<body>
"""

ROMAN = {1: "I", 2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI", 7: "VII", 8: "VIII"}


def assemble(name: str, files: list, title: str) -> Path:
    """Concatenate fragments, wrap with head/css, write final HTML."""
    body = "\n".join((BOOK / f).read_text() for f in files)
    html = HEAD.format(title=title, fontfaces=FONTFACES, css=CSS) + body + "\n</body>\n</html>\n"
    out = HTML_DIR / f"{name}.html"
    out.write_text(html)
    print(f"  assembled {out} ({len(html)//1024} KB)")
    return out


def validate(html_path: Path) -> bool:
    """Run poster_validate.py check-html (mandatory pre-render)."""
    r = subprocess.run(
        [sys.executable, str(SKILL / "scripts" / "poster_validate.py"), "check-html", str(html_path)],
        capture_output=True, text=True,
    )
    out = r.stdout + r.stderr
    print(out[-1800:] if len(out) > 1800 else out)
    # ERROR items must be fixed; warnings reviewed
    if re.search(r"\bERROR\b", out) and "0 error" not in out.lower():
        return "error" not in out.lower().replace("0 error", "")
    return True


def render(html_path: Path, pdf_path: Path) -> bool:
    """Render HTML -> vector PDF via html2pdf-next.js."""
    cmd = [
        "node", str(SKILL / "scripts" / "html2pdf-next.js"),
        str(html_path), "--output", str(pdf_path),
        "--width", "794px", "--height", "1123px",
    ]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=420)
    out = r.stdout + r.stderr
    print(out[-2500:] if len(out) > 2500 else out)
    return pdf_path.exists() and pdf_path.stat().st_size > 10000


def stamp_page_numbers(pdf_path: Path, prefix: str = "", labels: list = None,
                        start: int = 1, skip_first: bool = False):
    """Stamp page numbers bottom-center.
    Either chapter-prefixed (prefix='4' -> '4-1', '4-2'...) or a fixed list of
    labels (e.g. roman numerals for front matter)."""
    from pypdf import PdfReader, PdfWriter
    from reportlab.pdfgen import canvas
    from reportlab.lib.colors import Color

    reader = PdfReader(str(pdf_path))
    writer = PdfWriter()
    muted = Color(0.353, 0.478, 0.588)

    for i, page in enumerate(reader.pages):
        if labels is not None:
            if i >= len(labels) or labels[i] is None:
                writer.add_page(page)
                continue
            label = labels[i]
        else:
            if skip_first and i == 0:
                writer.add_page(page)
                continue
            label = f"{prefix}-{i + start - (1 if skip_first else 0)}"
        w = float(page.mediabox.width)
        h = float(page.mediabox.height)
        buf = io.BytesIO()
        c = canvas.Canvas(buf, pagesize=(w, h))
        c.setFont("Helvetica", 9)
        c.setFillColor(muted)
        c.drawCentredString(w / 2.0, 20, label)
        c.save()
        buf.seek(0)
        overlay = PdfReader(buf).pages[0]
        page.merge_page(overlay)
        writer.add_page(page)

    # carry metadata
    if reader.metadata:
        meta = {k: v for k, v in reader.metadata.items() if isinstance(v, str)}
        if meta:
            writer.add_metadata(meta)
    with open(pdf_path, "wb") as f:
        writer.write(f)
    print(f"  stamped {pdf_path.name}: pages {prefix}-{start}..")


def set_metadata(pdf_path: Path, title: str, subject: str):
    from pypdf import PdfReader, PdfWriter

    reader = PdfReader(str(pdf_path))
    writer = PdfWriter()
    for p in reader.pages:
        writer.add_page(p)
    writer.add_metadata({
        "/Title": title,
        "/Author": BOOK_AUTHOR,
        "/Creator": "Z.ai PDF Workbench",
        "/Subject": subject,
    })
    with open(pdf_path, "wb") as f:
        writer.write(f)
    print(f"  metadata set: {title}")


def build_chapter(n: int):
    ch = CHAPTERS[n]
    print(f"== Chapter {n}: {ch['title']} ==")
    html_path = assemble(f"Ch{n:02d}", ch["files"], f"{BOOK_TITLE} — Chapter {n}")
    if not validate(html_path):
        print("VALIDATION FAILED — fix errors first")
        return False
    pdf_path = PDF_DIR / f"Chapter_{n:02d}_{safe_name(ch['title'])}.pdf"
    ok = render(html_path, pdf_path)
    if not ok:
        print("RENDER FAILED")
        return False
    set_metadata(
        pdf_path,
        f"{BOOK_TITLE} — Chapter {n}: {ch['title']}",
        f"Ground school study manual, chapter {n} of 8 — {ch['title']}",
    )
    stamp_page_numbers(pdf_path, prefix=str(n))
    return True


def safe_name(title: str) -> str:
    return re.sub(r"[^A-Za-z0-9]+", "_", title).strip("_")[:60]


def build_front():
    print("== Front matter ==")
    html_path = assemble("FrontMatter", ["front.html"], BOOK_TITLE)
    if not validate(html_path):
        print("VALIDATION FAILED")
        return False
    pdf_path = PDF_DIR / "00_Front_Matter_Cover_and_Contents.pdf"
    ok = render(html_path, pdf_path)
    if not ok:
        print("RENDER FAILED")
        return False
    set_metadata(pdf_path, f"{BOOK_TITLE} — Front Matter", "Cover, title page, and table of contents")
    # roman numerals for front matter (cover unnumbered, title = i, contents = ii...)
    romans = ["i", "ii", "iii", "iv", "v"]
    labels = [None] + romans[: len(reader_pages(pdf_path)) - 1] if reader_pages(pdf_path) else None
    if labels:
        stamp_page_numbers(pdf_path, labels=labels)
    return True


def reader_pages(pdf_path: Path):
    from pypdf import PdfReader

    return PdfReader(str(pdf_path)).pages


def build_closing():
    print("== Closing page ==")
    html_path = assemble("Closing", ["closing.html"], f"{BOOK_TITLE} — Closing")
    if not validate(html_path):
        print("VALIDATION FAILED")
        return False
    pdf_path = PDF_DIR / "99_Closing_Series_Note.pdf"
    ok = render(html_path, pdf_path)
    if not ok:
        print("RENDER FAILED")
        return False
    set_metadata(pdf_path, f"{BOOK_TITLE} — Closing", "Series and source note")
    return True


def merge_book():
    from pypdf import PdfReader, PdfWriter

    parts = [("Front Matter — Cover and Contents", PDF_DIR / "00_Front_Matter_Cover_and_Contents.pdf")]
    for n in sorted(CHAPTERS):
        ch = CHAPTERS[n]
        parts.append((f"Chapter {n} — {ch['title']}",
                      PDF_DIR / f"Chapter_{n:02d}_{safe_name(ch['title'])}.pdf"))
    parts.append(("Closing", PDF_DIR / "99_Closing_Series_Note.pdf"))

    writer = PdfWriter()
    total = 0
    offsets = []
    for label, p in parts:
        if not p.exists():
            print(f"  MISSING: {p.name}")
            return False
        reader = PdfReader(str(p))
        offsets.append((label, total))
        for pg in reader.pages:
            writer.add_page(pg)
        total += len(reader.pages)
    writer.add_metadata({
        "/Title": f"{BOOK_TITLE} — Complete Book (First Edition)",
        "/Author": BOOK_AUTHOR,
        "/Creator": "Z.ai PDF Workbench",
        "/Subject": "Complete ground school study manual in the tradition of official aeronautical handbooks — 8 chapters",
    })
    # navigable outline (bookmarks) for every part
    for label, page_idx in offsets:
        writer.add_outline_item(label, page_idx)
    out = PDF_DIR / "Aviation_Academy_Study_Manual_COMPLETE_BOOK.pdf"
    with open(out, "wb") as f:
        writer.write(f)
    print(f"  merged {len(parts)} parts, {total} pages, {len(offsets)} bookmarks -> {out.name}")
    return True


def qa():
    import glob

    pdfs = sorted(PDF_DIR.glob("*.pdf"))
    for p in pdfs:
        print(f"\n--- QA: {p.name} ---")
        subprocess.run([sys.executable, str(SKILL / "scripts" / "pdf_qa.py"), "--no-tables", str(p)])


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "all"
    if cmd == "build" and len(sys.argv) > 2:
        ok = build_chapter(int(sys.argv[2]))
        sys.exit(0 if ok else 1)
    elif cmd == "front":
        sys.exit(0 if build_front() else 1)
    elif cmd == "closing":
        sys.exit(0 if build_closing() else 1)
    elif cmd == "merge":
        sys.exit(0 if merge_book() else 1)
    elif cmd == "qa":
        qa()
    else:
        print(__doc__)
