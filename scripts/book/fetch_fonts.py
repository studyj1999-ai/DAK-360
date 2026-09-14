#!/usr/bin/env python3
"""Download Inter + Source Serif 4 TTFs from Google Fonts and emit @font-face CSS
with local relative paths, so Playwright rendering never depends on network timing."""
import re
import subprocess
from pathlib import Path

FONTS_DIR = Path("/home/z/my-project/download/manual-html/fonts")
FONTS_DIR.mkdir(parents=True, exist_ok=True)

CSS_URL = (
    "https://fonts.googleapis.com/css2"
    "?family=Inter:wght@300;400;500;600;700;800;900"
    "&family=Source+Serif+4:ital,wght@0,400;0,600;0,700;1,400;1,600"
    "&display=swap"
)

css = subprocess.run(["curl", "-s", "--max-time", "30", CSS_URL], capture_output=True, text=True).stdout
blocks = re.findall(r"@font-face\s*\{(.*?)\}", css, re.S)
print(f"got {len(blocks)} @font-face blocks")

out_css = []
seen = set()
for b in blocks:
    fam = re.search(r"font-family:\s*'([^']+)'", b)
    style = re.search(r"font-style:\s*(\w+)", b)
    weight = re.search(r"font-weight:\s*(\d+)", b)
    url = re.search(r"url\((https://[^)]+\.ttf)\)", b)
    if not (fam and style and weight and url):
        continue
    fam, style, weight, url = fam.group(1), style.group(1), weight.group(1), url.group(1)
    key = (fam, style, weight)
    if key in seen:
        continue
    seen.add(key)
    fname = f"{fam.replace(' ', '')}-{weight}{'i' if style == 'italic' else ''}.ttf"
    dest = FONTS_DIR / fname
    if not dest.exists() or dest.stat().st_size < 10000:
        subprocess.run(["curl", "-sL", "--max-time", "60", "-o", str(dest), url], check=True)
    kb = dest.stat().st_size // 1024
    print(f"  {fname:36s} {kb:4d} KB  ({fam} {weight} {style})")
    out_css.append(
        f"@font-face {{ font-family: '{fam}'; font-style: {style}; "
        f"font-weight: {weight}; src: url('fonts/{fname}') format('truetype'); }}"
    )

(Path("/home/z/my-project/scripts/book/fontfaces.css")).write_text("\n".join(out_css) + "\n")
print(f"\nwrote {len(out_css)} @font-face rules -> scripts/book/fontfaces.css")
