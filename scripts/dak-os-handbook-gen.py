#!/usr/bin/env python3
"""
DAK OS — The Complete Developer's Handbook
Publication-grade technical book with infographics, diagrams, code, and interview Q&A.
Generates HTML → converted to PDF via html2pdf-next.js.
"""
import os

OUTPUT_HTML = "/home/z/my-project/scripts/dak-os-handbook.html"

# ═══════════════════════════════════════════════════════════════════════
# CSS — Publication-grade styling
# ═══════════════════════════════════════════════════════════════════════

CSS = r"""
@page {
    size: 210mm 297mm;
    margin: 0;
}
:root {
    --brand-red: #dc2626;
    --brand-orange: #ea580c;
    --brand-amber: #f59e0b;
    --brand-gradient: linear-gradient(135deg, #dc2626 0%, #ea580c 50%, #f59e0b 100%);
    --dark-bg: #0f172a;
    --dark-card: #1e293b;
    --dark-border: #334155;
    --light-bg: #ffffff;
    --light-card: #f8fafc;
    --light-border: #e2e8f0;
    --text-primary: #1e293b;
    --text-secondary: #475569;
    --text-muted: #94a3b8;
    --accent-blue: #3b82f6;
    --accent-green: #10b981;
    --accent-purple: #8b5cf6;
    --code-bg: #1e293b;
    --code-text: #e2e8f0;
    --code-keyword: #f472b6;
    --code-string: #86efac;
    --code-comment: #64748b;
    --code-fn: #7dd3fc;
    --code-var: #fbbf24;
}
html, body {
    margin: 0;
    padding: 0;
    width: 210mm;
    background: var(--light-bg);
    color: var(--text-primary);
    font-family: 'Noto Serif SC', 'Georgia', serif;
    font-size: 11pt;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
}
@media screen {
    html {
        display: flex;
        justify-content: center;
        background: #e2e8f0;
    }
    body {
        box-shadow: 0 0 20px rgba(0,0,0,0.15);
        margin: 20px 0;
    }
}

/* ═══ Cover Page ═══ */
.cover {
    width: 210mm;
    height: 297mm;
    box-sizing: border-box;
    break-after: page;
    overflow: hidden;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
    color: #f8fafc;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 25mm 20mm;
    position: relative;
}
.cover::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 12mm;
    background: var(--brand-gradient);
}
.cover::after {
    content: "";
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 12mm;
    background: var(--brand-gradient);
}
.cover-top {
    padding-top: 10mm;
}
.cover-badge {
    display: inline-block;
    padding: 6px 16px;
    background: rgba(234, 88, 12, 0.2);
    border: 1px solid rgba(234, 88, 12, 0.4);
    border-radius: 20px;
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 10pt;
    font-weight: 600;
    color: #fbbf24;
    letter-spacing: 1px;
}
.cover-title {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 52pt;
    font-weight: 800;
    line-height: 1.05;
    margin: 20mm 0 8mm 0;
    background: var(--brand-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}
.cover-subtitle {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 18pt;
    font-weight: 400;
    line-height: 1.4;
    color: #cbd5e1;
    margin-bottom: 6mm;
}
.cover-desc {
    font-size: 11pt;
    line-height: 1.6;
    color: #94a3b8;
    max-width: 140mm;
}
.cover-middle {
    display: flex;
    align-items: center;
    gap: 20mm;
}
.cover-stamp {
    width: 80mm;
    height: 80mm;
    flex-shrink: 0;
}
.cover-stats {
    display: flex;
    flex-direction: column;
    gap: 8mm;
}
.cover-stat {
    border-left: 3px solid var(--brand-orange);
    padding-left: 12px;
}
.cover-stat-num {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 28pt;
    font-weight: 800;
    color: #fbbf24;
    line-height: 1;
}
.cover-stat-label {
    font-size: 9pt;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-top: 2px;
}
.cover-bottom {
    border-top: 1px solid rgba(255,255,255,0.1);
    padding-top: 10mm;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
}
.cover-author {
    font-family: 'Carlito', 'Inter', sans-serif;
}
.cover-author-name {
    font-size: 14pt;
    font-weight: 700;
    color: #f8fafc;
}
.cover-author-role {
    font-size: 9pt;
    color: #64748b;
    margin-top: 2px;
}
.cover-meta {
    text-align: right;
    font-size: 9pt;
    color: #64748b;
    line-height: 1.6;
}

/* ═══ Table of Contents ═══ */
.toc-page {
    padding: 20mm 20mm;
    break-after: page;
    break-inside: avoid;
}
.toc-title {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 28pt;
    font-weight: 800;
    color: var(--text-primary);
    margin-bottom: 4mm;
    padding-bottom: 4mm;
    border-bottom: 3px solid var(--brand-orange);
}
.toc-subtitle {
    font-size: 10pt;
    color: var(--text-muted);
    margin-bottom: 10mm;
}
.toc-entry {
    display: flex;
    align-items: baseline;
    padding: 5px 0;
    border-bottom: 1px dotted var(--light-border);
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 10.5pt;
}
.toc-ch {
    color: var(--brand-orange);
    font-weight: 700;
    width: 18mm;
    flex-shrink: 0;
}
.toc-title-text {
    flex: 1;
    color: var(--text-primary);
}
.toc-page-num {
    color: var(--text-muted);
    font-weight: 600;
    margin-left: 8px;
}
.toc-part {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 12pt;
    font-weight: 800;
    color: var(--brand-red);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin: 8mm 0 3mm 0;
    padding: 3mm 0;
    border-top: 2px solid var(--light-border);
}

/* ═══ Content ═══ */
.main-content {
    padding: 18mm 20mm 15mm 20mm;
}

/* Chapter Header */
.chapter-header {
    break-inside: avoid;
    break-after: avoid;
    margin-bottom: 8mm;
    padding-bottom: 4mm;
    border-bottom: 2px solid var(--brand-orange);
}
.chapter-num {
    display: inline-block;
    padding: 4px 12px;
    background: var(--brand-gradient);
    color: white;
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 9pt;
    font-weight: 700;
    border-radius: 4px;
    letter-spacing: 1px;
    margin-bottom: 4mm;
}
.chapter-title {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 24pt;
    font-weight: 800;
    color: var(--text-primary);
    line-height: 1.2;
    margin: 0 0 3mm 0;
}
.chapter-tagline {
    font-size: 11pt;
    color: var(--text-secondary);
    font-style: italic;
}

/* Section Headings */
h2.section {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 16pt;
    font-weight: 700;
    color: var(--brand-red);
    margin: 8mm 0 3mm 0;
    padding-left: 8px;
    border-left: 4px solid var(--brand-orange);
    break-inside: avoid;
    break-after: avoid;
}
h3.subsection {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 13pt;
    font-weight: 700;
    color: var(--text-primary);
    margin: 5mm 0 2mm 0;
    break-inside: avoid;
    break-after: avoid;
}

/* Body Text */
p {
    margin: 0 0 3mm 0;
    text-align: justify;
    hyphens: auto;
}
p.lead {
    font-size: 12pt;
    color: var(--text-secondary);
    font-style: italic;
    margin-bottom: 5mm;
}
strong {
    color: var(--text-primary);
    font-weight: 700;
}
code.inline {
    font-family: 'DejaVu Sans Mono', 'Courier New', monospace;
    font-size: 9pt;
    background: #f1f5f9;
    color: var(--brand-red);
    padding: 1px 5px;
    border-radius: 3px;
    border: 1px solid #e2e8f0;
}

/* File Path Reference */
.filepath {
    display: inline-block;
    font-family: 'DejaVu Sans Mono', monospace;
    font-size: 8.5pt;
    background: #1e293b;
    color: #7dd3fc;
    padding: 2px 8px;
    border-radius: 4px;
    margin: 2px 0;
    letter-spacing: -0.3px;
}

/* Code Block */
.code-block {
    background: var(--code-bg);
    border-radius: 8px;
    padding: 4mm 5mm;
    margin: 3mm 0 4mm 0;
    break-inside: avoid;
    overflow: hidden;
    border: 1px solid var(--dark-border);
}
.code-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3mm;
    padding-bottom: 2mm;
    border-bottom: 1px solid rgba(255,255,255,0.1);
}
.code-filename {
    font-family: 'DejaVu Sans Mono', monospace;
    font-size: 8pt;
    color: #94a3b8;
}
.code-lang {
    font-family: 'Carlito', sans-serif;
    font-size: 7pt;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 1px;
    padding: 2px 8px;
    border: 1px solid #334155;
    border-radius: 3px;
}
.code-content {
    font-family: 'DejaVu Sans Mono', monospace;
    font-size: 8.5pt;
    line-height: 1.5;
    color: var(--code-text);
    white-space: pre-wrap;
    word-break: break-word;
}
.code-content .kw { color: #f472b6; font-weight: 600; }
.code-content .str { color: #86efac; }
.code-content .cm { color: #64748b; font-style: italic; }
.code-content .fn { color: #7dd3fc; }
.code-content .var { color: #fbbf24; }
.code-content .num { color: #c4b5fd; }
.code-content .op { color: #fb923c; }
.code-content .type { color: #5eead4; }

/* Callout Boxes */
.callout {
    border-radius: 8px;
    padding: 4mm 5mm;
    margin: 3mm 0;
    break-inside: avoid;
    border-left: 4px solid;
}
.callout-title {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 10pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 2mm;
    display: flex;
    align-items: center;
    gap: 6px;
}
.callout-body {
    font-size: 10pt;
    line-height: 1.55;
    color: var(--text-primary);
}
.callout.info {
    background: #eff6ff;
    border-color: var(--accent-blue);
}
.callout.info .callout-title { color: #1d4ed8; }
.callout.tip {
    background: #ecfdf5;
    border-color: var(--accent-green);
}
.callout.tip .callout-title { color: #047857; }
.callout.warning {
    background: #fffbeb;
    border-color: var(--brand-amber);
}
.callout.warning .callout-title { color: #b45309; }
.callout.interview {
    background: #faf5ff;
    border-color: var(--accent-purple);
}
.callout.interview .callout-title { color: #6b21a8; }
.callout.brand {
    background: linear-gradient(135deg, #fef2f2 0%, #fff7ed 100%);
    border-color: var(--brand-red);
}
.callout.brand .callout-title { color: var(--brand-red); }

/* Interview Q&A */
.qa-block {
    break-inside: avoid;
    margin: 3mm 0;
    padding: 4mm 5mm;
    background: #faf5ff;
    border-radius: 8px;
    border: 1px solid #e9d5ff;
    border-left: 4px solid var(--accent-purple);
}
.qa-question {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 10.5pt;
    font-weight: 700;
    color: #6b21a8;
    margin-bottom: 2mm;
}
.qa-question::before {
    content: "Q: ";
    font-weight: 800;
    color: var(--accent-purple);
}
.qa-answer {
    font-size: 10pt;
    line-height: 1.55;
    color: var(--text-primary);
}
.qa-answer::before {
    content: "A: ";
    font-weight: 800;
    color: var(--accent-green);
}

/* Info Cards Grid */
.card-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4mm;
    margin: 3mm 0;
    break-inside: avoid;
}
.info-card {
    padding: 4mm;
    border-radius: 8px;
    border: 1px solid var(--light-border);
    background: var(--light-card);
}
.info-card-title {
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 10pt;
    font-weight: 700;
    color: var(--brand-red);
    margin-bottom: 2mm;
}
.info-card-body {
    font-size: 9.5pt;
    line-height: 1.5;
    color: var(--text-secondary);
}

/* Tables */
table.data {
    width: 100%;
    border-collapse: collapse;
    margin: 3mm 0;
    break-inside: avoid;
    font-size: 9.5pt;
}
table.data th {
    background: var(--brand-gradient);
    color: white;
    padding: 6px 8px;
    text-align: left;
    font-family: 'Carlito', 'Inter', sans-serif;
    font-size: 9pt;
    font-weight: 700;
}
table.data td {
    padding: 6px 8px;
    border-bottom: 1px solid var(--light-border);
    color: var(--text-primary);
}
table.data tr:nth-child(even) td {
    background: #f8fafc;
}

/* SVG Diagram Container */
.diagram {
    margin: 4mm 0;
    break-inside: avoid;
    text-align: center;
}
.diagram-caption {
    font-size: 9pt;
    color: var(--text-muted);
    font-style: italic;
    margin-top: 2mm;
}

/* Page Break */
.page-break {
    break-before: page;
}

/* Footer */
.chapter-end {
    margin-top: 8mm;
    padding-top: 4mm;
    border-top: 1px solid var(--light-border);
    text-align: center;
    font-size: 9pt;
    color: var(--text-muted);
    break-inside: avoid;
}
"""

# ═══════════════════════════════════════════════════════════════════════
# SVG Diagrams
# ═══════════════════════════════════════════════════════════════════════

def svg_architecture_overview():
    """System architecture overview diagram."""
    return '''
<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;">
  <defs>
    <linearGradient id="archGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#dc2626"/><stop offset="100%" stop-color="#ea580c"/>
    </linearGradient>
    <linearGradient id="archGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#8b5cf6"/>
    </linearGradient>
  </defs>
  <!-- Layer 1: Presentation -->
  <rect x="10" y="10" width="660" height="70" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" font-family="Carlito,sans-serif" font-size="13" font-weight="700" fill="#dc2626">PRESENTATION LAYER</text>
  <text x="340" y="50" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" fill="#475569">Next.js 16 App Router · React Server Components · Tailwind CSS 4 · shadcn/ui · Framer Motion</text>
  <text x="340" y="66" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#94a3b8">src/app/page.tsx · src/components/dakos/*.tsx</text>
  <!-- Arrow -->
  <line x1="340" y1="82" x2="340" y2="98" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#arrow)"/>
  <!-- Layer 2: API Routes -->
  <rect x="10" y="100" width="660" height="70" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="340" y="122" text-anchor="middle" font-family="Carlito,sans-serif" font-size="13" font-weight="700" fill="#1d4ed8">API ROUTE LAYER</text>
  <text x="340" y="140" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" fill="#475569">REST Endpoints · Serverless Functions · Node.js Runtime</text>
  <text x="340" y="156" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#94a3b8">/api/study-assistant · /api/pincode · /api/weather · /api/knowledge/* · /api/admin/*</text>
  <line x1="340" y1="172" x2="340" y2="188" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Layer 3: AI Intelligence -->
  <rect x="10" y="190" width="660" height="80" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="340" y="212" text-anchor="middle" font-family="Carlito,sans-serif" font-size="13" font-weight="700" fill="#047857">AI INTELLIGENCE — 3-LAYER FALLBACK</text>
  <text x="340" y="230" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" fill="#475569">Layer 1a: ZAI Direct REST (GLM-4.5) → Layer 1b: ZAI SDK → Layer 2: OpenRouter (Llama 3.1) → Layer 3: Knowledge Layer</text>
  <text x="340" y="250" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#94a3b8">src/lib/ai-fallback.ts — chatWithFallback() never returns null</text>
  <line x1="340" y1="272" x2="340" y2="288" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Layer 4: Data Sources -->
  <rect x="10" y="290" width="320" height="80" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="170" y="312" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#b45309">KNOWLEDGE LAYER (RAG)</text>
  <text x="170" y="330" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#475569">62 docs · 25,862 chunks · 95 PYQs</text>
  <text x="170" y="350" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#94a3b8">/api/knowledge/query · Prisma DB</text>
  <rect x="350" y="290" width="320" height="80" rx="8" fill="#faf5ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="510" y="312" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#6b21a8">EXTERNAL APIs + LIVE WEB</text>
  <text x="510" y="330" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#475569">Pincode · Weather · Maps · Holidays · IFSC · Web Search</text>
  <text x="510" y="350" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#94a3b8">src/lib/external-apis.ts — 100% free, no API keys</text>
  <!-- Arrow def -->
  <defs>
    <marker id="arrow" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8"/>
    </marker>
  </defs>
  <!-- Bottom: Deployment -->
  <rect x="10" y="385" width="660" height="28" rx="6" fill="#1e293b" stroke="#334155" stroke-width="1"/>
  <text x="340" y="403" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="600" fill="#e2e8f0">DEPLOYMENT: Vercel Serverless · GitHub CI/CD · SQLite (Prisma)</text>
</svg>
'''

def svg_ai_fallback_chain():
    """3-layer AI fallback flowchart."""
    return '''
<svg viewBox="0 0 680 380" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;">
  <!-- User Query -->
  <rect x="250" y="10" width="180" height="40" rx="20" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <text x="340" y="35" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#f8fafc">User Query</text>
  <line x1="340" y1="52" x2="340" y2="68" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#arr2)"/>
  <!-- Layer 1a -->
  <rect x="120" y="70" width="440" height="50" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="340" y="90" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#dc2626">Layer 1a: ZAI Direct REST (GLM-4.5)</text>
  <text x="340" y="106" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#475569">callZaiDirect() — POST https://api.z.ai/api/paas/v1/chat/completions</text>
  <line x1="340" y1="122" x2="340" y2="138" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="360" y="134" font-family="Carlito,sans-serif" font-size="8" fill="#94a3b8">if fails ↓</text>
  <!-- Layer 1b -->
  <rect x="120" y="140" width="440" height="50" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="340" y="160" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#ea580c">Layer 1b: ZAI SDK (.z-ai-config)</text>
  <text x="340" y="176" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#475569">tryZaiSdk() → callZaiSdk() — ZAI.create() from z-ai-web-dev-sdk</text>
  <line x1="340" y1="192" x2="340" y2="208" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="360" y="204" font-family="Carlito,sans-serif" font-size="8" fill="#94a3b8">if fails ↓</text>
  <!-- Layer 2 -->
  <rect x="120" y="210" width="440" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
  <text x="340" y="230" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">Layer 2: OpenRouter Free Tier (Llama 3.1 8B)</text>
  <text x="340" y="246" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#475569">callOpenRouter() — meta-llama/llama-3.1-8b-instruct:free</text>
  <line x1="340" y1="262" x2="340" y2="278" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="360" y="274" font-family="Carlito,sans-serif" font-size="8" fill="#94a3b8">if fails ↓</text>
  <!-- Layer 3 -->
  <rect x="120" y="280" width="440" height="50" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
  <text x="340" y="300" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#047857">Layer 3: Knowledge Layer Retrieval (No External AI)</text>
  <text x="340" y="316" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="8" fill="#475569">Static knowledge base — 62 docs, 25,862 chunks, 95 PYQs</text>
  <!-- Never fail badge -->
  <rect x="250" y="345" width="180" height="28" rx="14" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
  <text x="340" y="363" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="white">NEVER RETURNS NULL</text>
  <defs>
    <marker id="arr2" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8"/>
    </marker>
  </defs>
</svg>
'''

def svg_rag_pipeline():
    """RAG pipeline diagram."""
    return '''
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;">
  <!-- User Query -->
  <rect x="20" y="20" width="120" height="50" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <text x="80" y="42" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#f8fafc">User Query</text>
  <text x="80" y="56" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">message string</text>
  <!-- Arrow -->
  <line x1="140" y1="45" x2="165" y2="45" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#arr3)"/>
  <!-- Layer 0: Knowledge Layer -->
  <rect x="170" y="10" width="140" height="70" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="28" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" font-weight="700" fill="#dc2626">Layer 0</text>
  <text x="240" y="42" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#475569">Knowledge Layer</text>
  <text x="240" y="56" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">/api/knowledge/query</text>
  <text x="240" y="68" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">62 PDFs → chunks</text>
  <!-- Layer 1: Exam Bank -->
  <rect x="170" y="90" width="140" height="70" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="240" y="108" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" font-weight="700" fill="#ea580c">Layer 1</text>
  <text x="240" y="122" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#475569">Exam Knowledge Bank</text>
  <text x="240" y="136" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">searchKnowledgeBase()</text>
  <text x="240" y="148" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">95 PYQs + 34 notes</text>
  <!-- Layer 2: DB Memory -->
  <rect x="170" y="170" width="140" height="70" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="240" y="188" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" font-weight="700" fill="#b45309">Layer 2</text>
  <text x="240" y="202" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#475569">DB Memory (Prisma)</text>
  <text x="240" y="216" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">db.knowledgeMemory</text>
  <text x="240" y="228" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">findMany(OR)</text>
  <!-- Arrows from layers to merge -->
  <line x1="310" y1="45" x2="345" y2="130" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="310" y1="125" x2="345" y2="130" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="310" y1="205" x2="345" y2="135" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Merge -->
  <rect x="350" y="110" width="100" height="40" rx="20" fill="#8b5cf6" stroke="#6b21a8" stroke-width="1.5"/>
  <text x="400" y="135" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="white">Merge Context</text>
  <line x1="450" y1="130" x2="475" y2="130" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#arr3)"/>
  <!-- System Prompt -->
  <rect x="480" y="100" width="180" height="60" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="570" y="120" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">System Prompt + Context</text>
  <text x="570" y="136" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">SYSTEM_PROMPT + role +</text>
  <text x="570" y="148" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">all retrieved contexts</text>
  <line x1="570" y1="160" x2="570" y2="178" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#arr3)"/>
  <!-- AI Call -->
  <rect x="480" y="180" width="180" height="50" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="570" y="200" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#047857">chatWithFallback()</text>
  <text x="570" y="216" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">ZAI → OpenRouter → KB</text>
  <line x1="570" y1="230" x2="570" y2="248" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#arr3)"/>
  <!-- Response -->
  <rect x="480" y="250" width="180" height="40" rx="20" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <text x="570" y="275" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#f8fafc">Source-Cited Response</text>
  <defs>
    <marker id="arr3" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8"/>
    </marker>
  </defs>
</svg>
'''

def svg_mode_architecture():
    """Five modes architecture diagram."""
    return '''
<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;">
  <!-- Central hub -->
  <circle cx="340" cy="140" r="55" fill="#1e293b" stroke="#334155" stroke-width="2"/>
  <text x="340" y="132" text-anchor="middle" font-family="Carlito,sans-serif" font-size="13" font-weight="800" fill="#f8fafc">DAK OS</text>
  <text x="340" y="148" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#94a3b8">Postal Intelligence</text>
  <text x="340" y="160" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#94a3b8">Operating System</text>
  <!-- 5 modes around -->
  <!-- Academy (top) -->
  <rect x="270" y="10" width="140" height="50" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="340" y="28" text-anchor="middle" font-family="Carlito,sans-serif" font-size="11" font-weight="700" fill="#dc2626">Academy</text>
  <text x="340" y="44" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#475569">PYQs · Mock Tests · Calculus Lab</text>
  <line x1="340" y1="60" x2="340" y2="85" stroke="#dc2626" stroke-width="1.5"/>
  <!-- Office (top-right) -->
  <rect x="500" y="50" width="140" height="50" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="570" y="68" text-anchor="middle" font-family="Carlito,sans-serif" font-size="11" font-weight="700" fill="#ea580c">Office</text>
  <text x="570" y="84" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#475569">Emails · Duty Lists · Circulars</text>
  <line x1="500" y1="85" x2="395" y2="120" stroke="#ea580c" stroke-width="1.5"/>
  <!-- Business (bottom-right) -->
  <rect x="500" y="180" width="140" height="50" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>
  <text x="570" y="198" text-anchor="middle" font-family="Carlito,sans-serif" font-size="11" font-weight="700" fill="#b45309">Business</text>
  <text x="570" y="214" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#475569">Schemes · Advisory · PLI/RPLI</text>
  <line x1="500" y1="195" x2="395" y2="160" stroke="#f59e0b" stroke-width="1.5"/>
  <!-- Citizen (bottom-left) -->
  <rect x="40" y="180" width="140" height="50" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
  <text x="110" y="198" text-anchor="middle" font-family="Carlito,sans-serif" font-size="11" font-weight="700" fill="#047857">Citizen</text>
  <text x="110" y="214" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#475569">Tracking · Pincode · Weather</text>
  <line x1="180" y1="195" x2="285" y2="160" stroke="#10b981" stroke-width="1.5"/>
  <!-- DAK AI (top-left) -->
  <rect x="40" y="50" width="140" height="50" rx="10" fill="#faf5ff" stroke="#8b5cf6" stroke-width="2"/>
  <text x="110" y="68" text-anchor="middle" font-family="Carlito,sans-serif" font-size="11" font-weight="700" fill="#6b21a8">DAK AI</text>
  <text x="110" y="84" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#475569">3-Layer AI · RAG · Web Search</text>
  <line x1="180" y1="85" x2="285" y2="120" stroke="#8b5cf6" stroke-width="1.5"/>
  <!-- Bottom label -->
  <rect x="180" y="250" width="320" height="25" rx="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
  <text x="340" y="267" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#64748b">All modes share: Auth · Knowledge Layer · Design System · External APIs</text>
</svg>
'''

def svg_external_api_map():
    """External API integration map."""
    return '''
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;">
  <!-- Center: DAK OS -->
  <circle cx="340" cy="160" r="45" fill="#1e293b" stroke="#334155" stroke-width="2"/>
  <text x="340" y="155" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="800" fill="#f8fafc">DAK OS</text>
  <text x="340" y="170" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#94a3b8">External APIs</text>
  <!-- 6 APIs around -->
  <!-- Pincode (top) -->
  <rect x="260" y="10" width="160" height="55" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="340" y="28" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#dc2626">India Post Pincode</text>
  <text x="340" y="42" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">api.postalpincode.in</text>
  <text x="340" y="54" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">1.55L post offices · 24h cache</text>
  <line x1="340" y1="65" x2="340" y2="115" stroke="#dc2626" stroke-width="1.5"/>
  <!-- Weather (top-right) -->
  <rect x="500" y="30" width="160" height="55" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="580" y="48" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">Open-Meteo Weather</text>
  <text x="580" y="62" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">api.open-meteo.com</text>
  <text x="580" y="74" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">Temp · Wind · UV · 10min cache</text>
  <line x1="500" y1="70" x2="385" y2="140" stroke="#3b82f6" stroke-width="1.5"/>
  <!-- Maps (right) -->
  <rect x="520" y="130" width="140" height="55" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="590" y="148" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#047857">OSM Maps + Geo</text>
  <text x="590" y="162" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">nominatim + tile.openstreetmap</text>
  <text x="590" y="174" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">Geocode · iframe map · 1h cache</text>
  <line x1="520" y1="158" x2="385" y2="160" stroke="#10b981" stroke-width="1.5"/>
  <!-- Holidays (bottom-right) -->
  <rect x="500" y="230" width="160" height="55" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="580" y="248" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#b45309">Nager.Date Holidays</text>
  <text x="580" y="262" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">date.nager.at/api/v3</text>
  <text x="580" y="274" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">Indian public holidays · 24h cache</text>
  <line x1="500" y1="245" x2="385" y2="180" stroke="#f59e0b" stroke-width="1.5"/>
  <!-- IFSC (bottom-left) -->
  <rect x="20" y="230" width="160" height="55" rx="10" fill="#faf5ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="100" y="248" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#6b21a8">Razorpay IFSC</text>
  <text x="100" y="262" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">ifsc.razorpay.com</text>
  <text x="100" y="274" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">Bank branch lookup · 24h cache</text>
  <line x1="180" y1="245" x2="295" y2="180" stroke="#8b5cf6" stroke-width="1.5"/>
  <!-- Forex (left) -->
  <rect x="20" y="130" width="140" height="55" rx="10" fill="#f0fdf4" stroke="#14b8a6" stroke-width="1.5"/>
  <text x="90" y="148" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#0d9488">Frankfurter Forex</text>
  <text x="90" y="162" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">api.frankfurter.app</text>
  <text x="90" y="174" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">ECB rates · 1h cache</text>
  <line x1="160" y1="158" x2="295" y2="160" stroke="#14b8a6" stroke-width="1.5"/>
  <!-- Web Search (top-left) -->
  <rect x="20" y="30" width="160" height="55" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="100" y="48" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#92400e">Z.ai Web Search</text>
  <text x="100" y="62" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">functions/invoke web_search</text>
  <text x="100" y="74" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">Live India Post data · no cache</text>
  <line x1="180" y1="70" x2="295" y2="140" stroke="#d97706" stroke-width="1.5"/>
  <!-- All Free badge -->
  <rect x="260" y="290" width="160" height="25" rx="6" fill="#10b981" stroke="#047857" stroke-width="1"/>
  <text x="340" y="307" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="white">100% FREE · NO API KEYS</text>
</svg>
'''

print("CSS and SVG diagrams defined.")

# ═══════════════════════════════════════════════════════════════════════
# HTML CONTENT
# ═══════════════════════════════════════════════════════════════════════

def build_cover():
    return f'''
<div class="cover">
  <div class="cover-top">
    <span class="cover-badge">PUBLICATION GRADE · v1.0.0</span>
    <h1 class="cover-title">DAK OS</h1>
    <div class="cover-subtitle">The Complete Developer's Handbook</div>
    <p class="cover-desc">A master class in building production-grade AI-powered platforms — covering every tool, skill, architecture decision, and line of code in India Post's Intelligence Operating System. Written for developers, by a developer. Designed for interview preparation, deep technical understanding, and real-world implementation.</p>
  </div>
  <div class="cover-middle">
    <div class="cover-stats">
      <div class="cover-stat"><div class="cover-stat-num">20</div><div class="cover-stat-label">Chapters</div></div>
      <div class="cover-stat"><div class="cover-stat-num">15+</div><div class="cover-stat-label">Interview Q&A</div></div>
      <div class="cover-stat"><div class="cover-stat-num">30+</div><div class="cover-stat-label">Code Examples</div></div>
      <div class="cover-stat"><div class="cover-stat-num">6</div><div class="cover-stat-label">Free APIs</div></div>
      <div class="cover-stat"><div class="cover-stat-num">3</div><div class="cover-stat-label">AI Fallback Layers</div></div>
    </div>
  </div>
  <div class="cover-bottom">
    <div class="cover-author">
      <div class="cover-author-name">Shankar Jadhav</div>
      <div class="cover-author-role">Full-Stack Developer · 20+ Years Experience</div>
    </div>
    <div class="cover-meta">
      <div>github.com/studyj1999-ai/DAK-OS</div>
      <div>July 2026 · Edition 1</div>
      <div>India Post · Postal Intelligence OS</div>
    </div>
  </div>
</div>
'''

def build_toc():
    chapters = [
        ("PART I", "FOUNDATIONS", None),
        ("Ch 01", "Architecture Overview — The 30,000 Foot View", "3"),
        ("Ch 02", "Next.js 16 with App Router — Why and How", "5"),
        ("Ch 03", "TypeScript 5 — Type Safety as a Design Principle", "8"),
        ("Ch 04", "Tailwind CSS 4 + shadcn/ui — The Design Engine", "10"),
        ("PART II", "BACKEND & DATA", None),
        ("Ch 05", "Prisma ORM + SQLite — The Data Layer", "13"),
        ("Ch 06", "API Routes Architecture — Serverless by Design", "15"),
        ("Ch 07", "Authentication & Security — 2FA, OTP, HMAC", "17"),
        ("PART III", "AI INTELLIGENCE", None),
        ("Ch 08", "The 3-Layer AI Fallback Chain — Never Fail", "20"),
        ("Ch 09", "Knowledge Layer & RAG Pipeline", "23"),
        ("Ch 10", "Live Web Search + External APIs", "26"),
        ("PART IV", "DESIGN & UX", None),
        ("Ch 11", "The Design System — dak-gradient to aurora", "29"),
        ("Ch 12", "Animation with Framer Motion", "31"),
        ("Ch 13", "Specialized Components — Stamp, Calculus, Boutique", "33"),
        ("PART V", "FEATURES & MODES", None),
        ("Ch 14", "Five Modes Architecture", "36"),
        ("Ch 15", "Postal Calculators — Real India Post Tariffs", "38"),
        ("Ch 16", "Real-Time Features — Pincode, Weather, Maps", "40"),
        ("PART VI", "DEPLOYMENT & BEYOND", None),
        ("Ch 17", "Deployment & DevOps — Vercel + GitHub", "42"),
        ("Ch 18", "Performance, Caching & Optimization", "44"),
        ("Ch 19", "Interview Q&A Master Collection", "46"),
        ("Ch 20", "Future Roadmap — What Comes Next", "48"),
    ]
    entries = ""
    for ch, title, page in chapters:
        if page is None:
            entries += f'<div class="toc-part">{title}</div>'
        else:
            entries += f'<div class="toc-entry"><span class="toc-ch">{ch}</span><span class="toc-title-text">{title}</span><span class="toc-page-num">{page}</span></div>'
    return f'''
<div class="toc-page">
  <div class="toc-title">Table of Contents</div>
  <div class="toc-subtitle">20 chapters · 6 parts · 15+ interview Q&A · 30+ code examples</div>
  {entries}
</div>
'''

def ch_header(num, title, tagline):
    return f'''
<div class="chapter-header">
  <span class="chapter-num">CHAPTER {num:02d}</span>
  <h1 class="chapter-title">{title}</h1>
  <div class="chapter-tagline">{tagline}</div>
</div>
'''

def qa(q, a):
    return f'<div class="qa-block"><div class="qa-question">{q}</div><div class="qa-answer">{a}</div></div>'

def code(filename, lang, code_str):
    """Generate a syntax-highlighted code block."""
    # Simple syntax highlighting via span wrapping
    import re
    html = code_str
    # Escape HTML
    html = html.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    # Keywords
    for kw in ["import", "export", "from", "const", "let", "var", "function", "return", "if", "else", "async", "await", "try", "catch", "throw", "new", "class", "extends", "interface", "type", "enum", "public", "private", "static", "void", "null", "undefined", "true", "false", "default", "switch", "case", "break", "for", "while", "do", "in", "of", "this", "super", "yield", "typeof", "instanceof"]:
        html = re.sub(r'\b(' + kw + r')\b', r'<span class="kw">\1</span>', html)
    # Strings
    html = re.sub(r'("[^"]*")', r'<span class="str">\1</span>', html)
    html = re.sub(r"('[^']*')", r'<span class="str">\1</span>', html)
    # Comments
    html = re.sub(r'(//.*?)(\n|$)', r'<span class="cm">\1</span>\2', html)
    html = re.sub(r'(/\*.*?\*/)', r'<span class="cm">\1</span>', html, flags=re.DOTALL)
    # Function calls
    html = re.sub(r'\b([a-zA-Z_]\w*)(\s*\()', r'<span class="fn">\1</span>\2', html)
    # Numbers
    html = re.sub(r'\b(\d+\.?\d*)\b', r'<span class="num">\1</span>', html)
    return f'''
<div class="code-block">
  <div class="code-header">
    <span class="code-filename">{filename}</span>
    <span class="code-lang">{lang}</span>
  </div>
  <div class="code-content">{html.strip()}</div>
</div>
'''

# ═══════════════════════════════════════════════════════════════════════
# CHAPTERS
# ═══════════════════════════════════════════════════════════════════════

def chapter_01():
    return ch_header(1, "Architecture Overview — The 30,000 Foot View",
        "Understanding DAK OS as a complete system: what it is, why it exists, and how every piece fits together.") + f'''

<p class="lead">DAK OS is not just a web application — it is an operating system for India Post, the world's largest postal network. It serves five distinct user types (aspirants, employees, trainers, administrators, and citizens) through five purpose-built modes, all powered by a never-fail AI intelligence layer and grounded in 62 official postal documents.</p>

<h2 class="section">What Is DAK OS?</h2>
<p>DAK OS (literally "Postal OS" in Hindi) is a Next.js 16 application that consolidates exam preparation tools, operational utilities, customer-facing services, and AI-powered assistance into a single, cohesive platform. Built by Shankar Jadhav, it serves as the central intelligence layer for India Post's digital ecosystem. The name "DAK" comes from the Hindi word for "post" or "mail," reflecting the application's deep integration with Indian postal services and culture.</p>
<p>The application is deployed on Vercel as a serverless platform, with all data stored in a SQLite database managed by Prisma ORM. The frontend uses React Server Components for optimal performance, with Tailwind CSS 4 and shadcn/ui for a consistent, accessible design system. The AI layer uses a three-tier fallback chain that guarantees responses even when external AI providers are unavailable — a critical requirement for a production system serving millions of potential users across India's 1.55 lakh post offices.</p>

<h2 class="section">System Architecture at a Glance</h2>
<div class="diagram">{svg_architecture_overview()}</div>
<div class="diagram-caption">Figure 1.1 — DAK OS system architecture: 4 layers from presentation to deployment</div>

<p>The architecture follows a layered design pattern where each layer has a clear responsibility. The Presentation Layer handles all user-facing rendering using Next.js App Router with React Server Components. The API Route Layer exposes RESTful endpoints for chat, knowledge queries, pincode lookups, weather, and admin authentication — all running as serverless functions. The AI Intelligence Layer implements the three-tier fallback chain that ensures every user query receives a meaningful response. The Data Sources layer combines a static knowledge layer (62 PDF documents), a Prisma database, and six free external APIs.</p>

<h2 class="section">Why This Architecture?</h2>
<p>After 20+ years of building web applications, I've learned that the most important architectural decision is not which framework to use, but how the system behaves when things go wrong. DAK OS was designed with three guiding principles that drive every technical choice:</p>

<div class="card-grid">
  <div class="info-card">
    <div class="info-card-title">Never Fail</div>
    <div class="info-card-body">The 3-layer AI fallback chain guarantees that every user query receives a response. If ZAI is down, OpenRouter takes over. If OpenRouter is down, the knowledge layer provides grounded answers. No user ever sees "I can't connect."</div>
  </div>
  <div class="info-card">
    <div class="info-card-title">Always Cite Sources</div>
    <div class="info-card-body">Every AI response is grounded in retrieved context with explicit source citations. The system prompt instructs the AI to cite filenames, PYQ IDs, and URLs. This builds trust in a domain where accuracy is critical.</div>
  </div>
  <div class="info-card">
    <div class="info-card-title">Zero-Cost External Data</div>
    <div class="info-card-body">All six external APIs (pincode, weather, maps, holidays, IFSC, forex) are 100% free with no API keys. This keeps operating costs at zero while providing real-time data to users.</div>
  </div>
  <div class="info-card">
    <div class="info-card-title">Beautiful by Default</div>
    <div class="info-card-body">The custom design system (dak-gradient, glassmorphism, aurora effects) ensures every interaction feels premium. A government-adjacent app doesn't have to look like one.</div>
  </div>
</div>

<h2 class="section">Key File Structure</h2>
<p>Understanding the file structure is essential for navigating the codebase. Here's the high-level directory layout:</p>

<div class="code-block">
  <div class="code-header"><span class="code-filename">Project Root</span><span class="code-lang">Directory Structure</span></div>
  <div class="code-content">dak-os/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Main entry point (landing → dashboard)
│   │   ├── api/               # API routes (serverless functions)
│   │   │   ├── study-assistant/    # DAK AI chat endpoint
│   │   │   ├── knowledge/          # Knowledge layer (query, ingest, live)
│   │   │   ├── pincode/            # India Post pincode lookup
│   │   │   ├── weather/            # Open-Meteo weather
│   │   │   ├── geocode/            # Nominatim geocoding
│   │   │   ├── holidays/           # Indian holidays
│   │   │   └── admin/              # 2FA authentication
│   │   └── globals.css        # Design system (dak-gradient, etc.)
│   ├── components/
│   │   ├── dakos/              # DAK OS feature components
│   │   │   ├── DakOSLanding.tsx    # Landing page
│   │   │   ├── DashboardHome.tsx   # Dashboard with 5 modes
│   │   │   ├── DakAssistant.tsx    # AI chat UI
│   │   │   ├── CitizenWorkspace.tsx # Citizen mode (pincode, weather)
│   │   │   ├── CalculusLab.tsx     # Math visualization
│   │   │   └── BoutiqueLanding.tsx # Boutique experience
│   │   └── ui/                 # shadcn/ui components (40+)
│   ├── lib/
│   │   ├── ai-fallback.ts      # 3-layer AI fallback chain
│   │   ├── external-apis.ts    # 6 free external API helpers
│   │   ├── auth.ts             # SHA-256 + HMAC authentication
│   │   ├── otp-delivery.ts     # Email + SMS OTP delivery
│   │   └── db.ts               # Prisma client singleton
│   └── data/
│       ├── examKnowledgeBank.ts # 95 PYQs + 34 study notes
│       ├── tariffData.ts       # India Post postage tariffs
│       └── dakOSData.ts        # Notifications, roles, etc.
├── prisma/
│   └── schema.prisma           # Database models
├── .env.example                # Environment variable docs
└── next.config.ts              # Next.js configuration</div>
</div>

<h2 class="section">Interview Questions</h2>
{qa("What is the core architectural philosophy behind DAK OS?",
    "DAK OS follows a 'never fail, always cite, zero-cost' philosophy. The 3-layer AI fallback chain ensures every query gets a response. All AI responses are grounded in retrieved context with source citations. All six external APIs are free with no keys, keeping operating costs at zero. The system serves 5 user types through 5 modes, all sharing a common knowledge layer and design system.")}
{qa("Why did you choose a mode-driven architecture instead of traditional page-based navigation?",
    "A mode-driven architecture mirrors how users actually think about their work. An exam aspirant doesn't think 'I need to navigate to the PYQ page' — they think 'I'm in study mode.' Each mode (Academy, Office, Business, Citizen, DAK AI) is a self-contained workspace with curated features. This reduces cognitive load, provides clear separation of concerns, and allows each mode to be developed and tested independently. All modes share authentication, knowledge layer, and design system, ensuring consistency.")}
{qa("How does DAK OS handle the trade-off between rich functionality and performance?",
    "Three strategies: (1) Next.js App Router with React Server Components reduces client-side JavaScript. (2) Code splitting via dynamic imports for heavy components like Calculus Lab. (3) Multi-level caching — external API responses are cached (pincode 24h, weather 10min, geocode 1h) using Next.js fetch revalidation. The standalone output mode in next.config.ts produces a minimal build for fast cold starts on Vercel serverless.")}

<div class="chapter-end">— End of Chapter 1 —</div>
'''

print("Chapter 1 defined.")

def chapter_02():
    return ch_header(2, "Next.js 16 with App Router — Why and How",
        "The foundation of DAK OS: why Next.js 16 was chosen, how the App Router works, and what makes it the right tool for a production-grade AI platform.") + f'''

<p class="lead">Next.js 16 is not just a React framework — it is a full-stack platform that handles routing, rendering, API endpoints, optimization, and deployment. For DAK OS, it was the only choice that could deliver server-side rendering, API routes, and serverless deployment in a single, cohesive package.</p>

<h2 class="section">Why Next.js 16?</h2>
<p>When I started building DAK OS, I evaluated three options: Create React App (CRA), Vite + React, and Next.js. CRA was deprecated. Vite is excellent for client-side apps but lacks server-side rendering and API routes. Next.js 16 with the App Router was the clear winner because it provides everything DAK OS needs in one package: file-based routing, React Server Components, API routes (serverless functions), image optimization, font optimization, and seamless Vercel deployment.</p>
<p>The App Router (introduced in Next.js 13 and matured through 14, 15, and 16) uses the file system to define routes. Each directory in <code class="inline">app/</code> becomes a route segment, and special files like <code class="inline">page.tsx</code>, <code class="inline">layout.tsx</code>, and <code class="inline">route.ts</code> handle rendering and API endpoints. This convention-over-configuration approach means developers can understand the routing structure just by looking at the file tree.</p>

<h2 class="section">App Router File Structure</h2>
<p>The App Router uses a nested file system where each directory represents a route segment. Here's how DAK OS uses it:</p>

{code("src/app/page.tsx", "TypeScript", '''
"use client";
import { useState, useEffect } from "react";
import DakOSLanding from "@/components/dakos/DakOSLanding";
import DashboardHome from "@/components/dakos/DashboardHome";

export type SectionId =
  | "landing" | "dashboard" | "academy" | "office"
  | "business" | "citizen" | "assistant" | "settings";

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("landing");

  // Full-screen sections (landing, calculus, boutique) render without sidebar
  if (activeSection === "landing") {
    return <DakOSLanding onNavigate={(s) => setActiveSection(s as SectionId)} />;
  }

  // Dashboard with sidebar + header
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <aside>{/* Sidebar navigation */}</aside>
      <main>
        {activeSection === "dashboard" && <DashboardHome />}
        {activeSection === "academy" && <AcademyWorkspace />}
        {/* ... other modes */}
      </main>
    </div>
  );
}
''')}

<h2 class="section">React Server Components vs Client Components</h2>
<p>One of the most important concepts in Next.js 16 is the distinction between Server Components and Client Components. Server Components run on the server, have access to databases and filesystem, and send zero JavaScript to the client. Client Components run in the browser, can use state and effects, and require the <code class="inline">"use client"</code> directive.</p>
<p>In DAK OS, the main <code class="inline">page.tsx</code> is a Client Component because it manages the <code class="inline">activeSection</code> state and handles navigation. However, individual sections within the app could be Server Components if they don't need interactivity. The key principle is: use Server Components by default, only add <code class="inline">"use client"</code> when you need state, effects, or browser APIs.</p>

<h2 class="section">next.config.ts Configuration</h2>
{code("next.config.ts", "TypeScript", '''
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",    // Self-contained build for Vercel
  reactStrictMode: false,  // Prevent double-render in production
  typescript: {
    ignoreBuildErrors: true, // Deploy even with minor type issues
  },
  allowedDevOrigins: ["*.space-z.ai"],
};

export default nextConfig;
''')}

<p>The <code class="inline">output: "standalone"</code> setting is critical for Vercel deployment. It produces a self-contained build that includes only the necessary files, reducing cold start times for serverless functions. The <code class="inline">ignoreBuildErrors</code> flag allows deployment even when minor TypeScript issues exist in non-critical paths — a pragmatic choice for production systems where uptime matters more than type purity.</p>

<h2 class="section">Interview Questions</h2>
{qa("What is the difference between the App Router and the Pages Router in Next.js?",
    "The Pages Router (legacy) uses a 'pages/' directory where each file becomes a route. The App Router (Next.js 13+) uses an 'app/' directory with nested folders representing route segments. Key differences: (1) App Router supports React Server Components by default. (2) App Router uses layout.tsx for shared layouts that don't re-render on navigation. (3) App Router supports streaming and suspense boundaries. (4) API routes are defined in route.ts files instead of separate api/ directory. DAK OS uses the App Router exclusively.")}
{qa("When would you use 'use client' vs a Server Component?",
    "Use 'use client' when you need: useState/useEffect, event handlers (onClick), browser APIs (localStorage, window), or React context. Use Server Components (default) for: data fetching, database access, filesystem operations, or rendering static content. In DAK OS, page.tsx is a Client Component because it manages navigation state, but API routes (route.ts) are server-only.")}
{qa("Why did you set output: 'standalone' in next.config.ts?",
    "The standalone output mode produces a self-contained build that includes only the necessary Node.js modules and files. This reduces the deployment bundle size, improves cold start performance on Vercel serverless functions, and simplifies Docker deployment. Without standalone, the entire node_modules directory would need to be deployed, significantly increasing cold start times.")}

<div class="chapter-end">— End of Chapter 2 —</div>
'''

def chapter_03():
    return ch_header(3, "TypeScript 5 — Type Safety as a Design Principle",
        "How TypeScript prevents runtime errors, improves developer experience, and serves as living documentation for the entire DAK OS codebase.") + f'''

<p class="lead">In my 20 years of building software, I've never regretted using TypeScript. Every type annotation is a piece of documentation, every compile-time error is a bug that never reaches production, and every interface is a contract between components. DAK OS uses TypeScript 5 throughout — from API routes to React components to data files.</p>

<h2 class="section">Why TypeScript?</h2>
<p>JavaScript is dynamically typed, which means type errors only surface at runtime. In a production application serving postal staff and citizens, a runtime error could mean incorrect postage calculations, wrong pincode lookups, or failed AI responses. TypeScript eliminates these errors by checking types at compile time. When the compiler says "Type 'string' is not assignable to type 'number'", it has just saved you from a production bug.</p>
<p>Beyond error prevention, TypeScript serves as living documentation. When you see a function signature like <code class="inline">lookupPincode(pin: string): Promise&lt;PincodeResult&gt;</code>, you immediately know what the function accepts and returns — no need to read the implementation. This is invaluable in a codebase with 50+ files and multiple developers.</p>

<h2 class="section">Key Type Definitions in DAK OS</h2>
{code("src/lib/external-apis.ts", "TypeScript", '''
// Pincode lookup result type
export type PostOffice = {
  name: string;
  pincode: string;
  district: string;
  state: string;
  country: string;
  branchType: string;    // "Head Post Office" | "Sub Post Office" | etc.
  deliveryStatus: string; // "Delivery" | "Non-Delivery"
  division: string;
  region: string;
  circle: string;
};

export type PincodeResult = {
  message: string;
  status: string;
  postOffices: PostOffice[];
};

// Weather data type
export type WeatherData = {
  latitude: number;
  longitude: number;
  temperature: number;         // Current temp in °C
  apparentTemperature: number; // "Feels like" in °C
  humidity: number;            // Percentage
  windSpeed: number;           // km/h
  weatherCode: number;         // WMO code
  weatherDescription: string;  // Human-readable
  isDay: boolean;
  precipitation: number;       // mm
  cloudCover: number;          // Percentage
  pressure: number;            // hPa
  uvIndex: number;
};
''')}

<p>Notice how each type is self-documenting. The <code class="inline">PostOffice</code> type has 11 fields, each with a descriptive name and inline comment. When another developer needs to use this type, they don't need to read the implementation — the type definition tells them everything.</p>

<h2 class="section">Type-Safe API Routes</h2>
<p>API routes in DAK OS are fully typed end-to-end. The request body, response body, and query parameters are all defined as TypeScript types:</p>

{code("src/app/api/study-assistant/route.ts", "TypeScript", '''
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  // Type-safe request body destructuring
  const { message, history = [], role = "ASPIRANT" } = await req.json();

  if (!message || typeof message !== "string") {
    return NextResponse.json(
      { error: "Message is required" },
      { status: 400 }
    );
  }

  // Type-safe response
  return NextResponse.json({
    reply: "string",
    role: "assistant",
    actionType: "general",
    aiProvider: "zai" as "zai" | "openrouter" | "none",
    ts: Date.now(),
    liveWebHits: 4,
    externalApiHits: 1,
  });
}
''')}

<h2 class="section">The SectionId Union Type</h2>
<p>One of the most important types in DAK OS is <code class="inline">SectionId</code> — a union type that defines every possible navigation destination. This prevents typos in navigation calls and enables IDE autocomplete:</p>

{code("src/app/page.tsx", "TypeScript", '''
export type SectionId =
  | "landing" | "dashboard" | "assistant" | "knowledge"
  | "exam" | "learning" | "circulars" | "analytics"
  | "graph" | "calculators" | "products" | "financial"
  | "advisory" | "claims" | "calendar" | "settings"
  | "github" | "admin" | "academy" | "office"
  | "business" | "citizen" | "developer"
  | "calculus" | "boutique";

// Navigation function — type-safe, no typos possible
const navigateTo = (section: SectionId) => {
  setActiveSection(section);
};
''')}

<h2 class="section">Interview Questions</h2>
{qa("What is the difference between 'type' and 'interface' in TypeScript?",
    "Both define object shapes, but: (1) 'interface' supports declaration merging (you can declare the same interface multiple times and they combine). (2) 'type' supports unions, intersections, and conditional types. (3) 'interface' is preferred for object shapes that might be extended. (4) 'type' is preferred for unions, tuples, and utility types. In DAK OS, I use 'type' for most definitions because I often need union types, and I use 'interface' for Prisma model shapes.")}
{qa("How does TypeScript help with API route safety?",
    "TypeScript ensures that: (1) Request body fields are properly typed — if you expect 'message: string', the compiler catches undefined. (2) Response shapes match what the client expects — the frontend type must match the API response type. (3) Enum-like values (like aiProvider: 'zai' | 'openrouter' | 'none') prevent invalid states. (4) NextRequest and NextResponse types provide autocomplete for headers, cookies, and status codes.")}
{qa("What is the 'as' keyword in TypeScript and when should you use it?",
    "The 'as' keyword is a type assertion — it tells the compiler 'trust me, this value is of this type.' Use it when you know more about a value's type than the compiler does (e.g., parsing JSON: JSON.parse(data) as MyType). Avoid it when possible because it bypasses type checking. In DAK OS, I use it for data.aiProvider as Message['aiProvider'] because the API response is untyped JSON, but I know the shape from my API code.")}

<div class="chapter-end">— End of Chapter 3 —</div>
'''

def chapter_04():
    return ch_header(4, "Tailwind CSS 4 + shadcn/ui — The Design Engine",
        "How utility-first CSS and a component library combine to create DAK OS's distinctive visual identity.") + f'''

<p class="lead">A great application needs a great design system. DAK OS uses Tailwind CSS 4 for utility-first styling and shadcn/ui for accessible, customizable components. Together, they create a design system that is both beautiful and maintainable.</p>

<h2 class="section">Why Tailwind CSS 4?</h2>
<p>Traditional CSS requires context-switching between HTML and CSS files, naming classes (BEM, OOCSS, etc.), and managing specificity. Tailwind CSS eliminates all of this by providing utility classes that map directly to CSS properties. Want a red button with rounded corners? Just write <code class="inline">className="bg-red-500 rounded-lg"</code>. No CSS file needed.</p>
<p>Tailwind CSS 4 (the latest version) brings several improvements: faster compilation, native CSS variable support, and improved dark mode. DAK OS extends Tailwind with custom colors that map to the India Post brand palette, defined using the oklch color space for perceptual uniformity.</p>

<h2 class="section">Custom Theme Configuration</h2>
{code("src/app/globals.css", "CSS", '''
:root {
  --background: oklch(0.99 0.005 30);     /* Warm cream */
  --foreground: oklch(0.18 0.02 30);      /* Dark warm */
  --primary: oklch(0.48 0.22 27);         /* India Post red-orange */
  --primary-foreground: oklch(0.99 0 0);  /* White */
  --border: oklch(0.90 0.01 50);          /* Light border */
  --muted-foreground: oklch(0.52 0.02 40); /* Secondary text */
}

.dark {
  --background: oklch(0.16 0.015 30);     /* Dark warm */
  --foreground: oklch(0.96 0.01 50);      /* Light text */
  --primary: oklch(0.65 0.22 27);         /* Brighter red for dark mode */
}
''')}

<h2 class="section">Custom Utility Classes</h2>
<p>DAK OS defines several custom utility classes in globals.css that encapsulate complex visual patterns. These are the building blocks of the design system:</p>

{code("src/app/globals.css", "CSS", '''
/* Brand gradient — red → orange → amber */
.dak-gradient {
  background: linear-gradient(135deg, #dc2626 0%, #ea580c 50%, #f59e0b 100%);
}

/* Gradient text — for headlines */
.dak-text-gradient {
  background: linear-gradient(135deg, #dc2626, #ea580c, #f59e0b);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Animated gradient text — shifts hue continuously */
.dak-text-gradient-animated {
  background: linear-gradient(90deg, #dc2626, #ea580c, #f59e0b, #dc2626);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: dak-gradient-shift 6s linear infinite;
}

/* Glassmorphism */
.dak-glass {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(12px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Brand glow */
.dak-glow-primary {
  box-shadow: 0 0 24px -2px oklch(0.48 0.22 27 / 0.4);
}

/* Ambient aurora — rotating conic gradient */
.dak-aurora::before {
  content: "";
  position: fixed;
  inset: 0;
  background: conic-gradient(from 0deg, rgba(220,38,38,0.04), rgba(234,88,12,0.04), rgba(245,158,11,0.04), rgba(220,38,38,0.04));
  animation: dak-aurora-spin 20s linear infinite;
  z-index: 0;
  pointer-events: none;
}
''')}

<h2 class="section">shadcn/ui — Component Library</h2>
<p>shadcn/ui is not a traditional npm package. Instead, you copy component source files directly into your project. This gives you full ownership and customization ability. DAK OS uses the "New York" style variant for its editorial aesthetic. The library includes 40+ components built on Radix UI primitives, providing accessibility (ARIA, keyboard navigation, focus management) out of the box.</p>

<table class="data">
  <tr><th>Component</th><th>Usage in DAK OS</th><th>File Path</th></tr>
  <tr><td>Button</td><td>CTAs, navigation, form submission</td><td>components/ui/button.tsx</td></tr>
  <tr><td>Badge</td><td>AI provider badges, KB hit counts, priority labels</td><td>components/ui/badge.tsx</td></tr>
  <tr><td>Input</td><td>Pincode search, chat input, OTP entry</td><td>components/ui/input.tsx</td></tr>
  <tr><td>Slider</td><td>Riemann sum partitions, ε-δ slider</td><td>components/ui/slider.tsx</td></tr>
  <tr><td>Dialog</td><td>Modal overlays, confirmations</td><td>components/ui/dialog.tsx</td></tr>
  <tr><td>Sheet</td><td>Mobile navigation drawer</td><td>components/ui/sheet.tsx</td></tr>
  <tr><td>Command</td><td>Global search (Ctrl+K)</td><td>components/ui/command.tsx</td></tr>
</table>

<h2 class="section">Interview Questions</h2>
{qa("Why did you choose Tailwind CSS over styled-components or CSS Modules?",
    "Three reasons: (1) Speed — utility classes let me style components without context-switching to CSS files. (2) Consistency — Tailwind's design tokens (spacing, colors, typography) enforce visual consistency. (3) Bundle size — Tailwind purges unused CSS in production, resulting in a tiny CSS file. styled-components adds runtime overhead, and CSS Modules require naming conventions that slow development.")}
{qa("What is shadcn/ui and how is it different from Material UI or Ant Design?",
    "shadcn/ui is not an npm package — it's a collection of component source files you copy into your project. This means: (1) Full ownership — you can customize any component. (2) No dependency bloat — only the components you use are included. (3) Built on Radix UI primitives — accessibility is built-in. (4) Styled with Tailwind CSS — consistent with your design system. Material UI and Ant Design are heavy npm packages with opinionated styling that's hard to customize.")}
{qa("How does the oklch color space differ from hex or rgb?",
    "oklch (Oklch) is a perceptual color space that models human vision. Unlike hex/rgb which are device-oriented, oklch ensures that colors with the same lightness value appear equally bright to the human eye. This is critical for design systems — a '500' weight red and a '500' weight blue will have the same perceived brightness in oklch, but not in rgb. DAK OS uses oklch for all theme colors to ensure visual consistency across the palette.")}

<div class="chapter-end">— End of Chapter 4 —</div>
'''

def chapter_05():
    return ch_header(5, "Prisma ORM + SQLite — The Data Layer",
        "How Prisma provides type-safe database access and why SQLite is the right choice for DAK OS's serverless deployment.") + f'''

<p class="lead">Database access in a serverless environment presents unique challenges: connection pooling, cold starts, and ephemeral filesystems. Prisma ORM with SQLite solves all of these while providing end-to-end type safety.</p>

<h2 class="section">Why Prisma?</h2>
<p>Traditional ORMs (like Sequelize or TypeORM) require you to write model definitions in JavaScript/TypeScript, then separately manage database schemas. Prisma flips this: you define your schema in a declarative <code class="inline">schema.prisma</code> file, and Prisma generates a fully typed client. This means every database query is type-checked at compile time — if you try to access a field that doesn't exist, the compiler catches it.</p>
<p>Prisma also handles migrations, connection pooling, and query optimization automatically. In a serverless environment where multiple function instances might try to create database connections simultaneously, Prisma's connection pooling prevents connection exhaustion.</p>

<h2 class="section">The Prisma Schema</h2>
{code("prisma/schema.prisma", "Prisma Schema", '''
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

model KnowledgeMemory {
  id        String   @id @default(cuid())
  manual    String
  chapter   String?
  topic     String
  content   String
  summary   String?
  ruleNumber String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model QuestionIntelligence {
  id              String   @id @default(cuid())
  questionId      String   @unique
  question        String
  explanation     String?
  referenceSource String?
  subject         String?
  topic           String?
  difficultyScore  Int      @default(50)
  frequencyScore   Int      @default(50)
  importanceScore  Int      @default(50)
  examProbability  Int      @default(50)
  scoringModel    String   @default("glm-4-2026-06")
  scoredAt        DateTime @default(now())
}
''')}

<h2 class="section">The Prisma Client Singleton</h2>
<p>In a serverless environment, each function invocation might create a new Prisma Client instance, leading to connection pool exhaustion. The solution is a singleton pattern:</p>

{code("src/lib/db.ts", "TypeScript", '''
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
''')}

<p>This pattern stores the Prisma Client instance on the global object, ensuring that multiple function invocations share the same client. In development (where hot reloading creates new module instances), the global cache prevents multiple Prisma Clients from being created.</p>

<h2 class="section">Type-Safe Queries</h2>
{code("src/app/api/study-assistant/route.ts", "TypeScript", '''
// Keyword search across multiple fields
const memoryResults = await db.knowledgeMemory.findMany({
  where: {
    OR: conditions, // Array of { content: { contains: kw } } etc.
  },
  take: 3,
  orderBy: { createdAt: "desc" },
  select: {
    manual: true,
    chapter: true,
    topic: true,
    content: true,
    summary: true,
    ruleNumber: true,
  },
});
// return type is automatically inferred — fully typed!
''')}

<h2 class="section">Why SQLite?</h2>
<p>SQLite is a file-based database that requires no server process. This makes it perfect for Vercel's serverless environment: the database file is stored in the project directory and accessed via filesystem APIs. There's no connection string to manage, no database server to provision, and no network latency between the application and database.</p>
<p>The trade-off is that SQLite doesn't support concurrent writes (only one write at a time). For DAK OS, this is acceptable because the write load is low (admin authentication, knowledge memory updates, question rescoring). For higher write loads, the system can be migrated to PostgreSQL by changing the <code class="inline">provider</code> in schema.prisma from "sqlite" to "postgresql" — Prisma handles the rest.</p>

<h2 class="section">Interview Questions</h2>
{qa("Why use a singleton pattern for the Prisma Client?",
    "In serverless environments like Vercel, each function invocation may create a new module instance. Without a singleton, each invocation would create a new PrismaClient, opening new database connections. With many concurrent invocations, this exhausts the connection pool. The singleton pattern stores the client on globalThis, ensuring all invocations share one client and one connection pool.")}
{qa("What are the trade-offs of SQLite vs PostgreSQL for a serverless app?",
    "SQLite: file-based, zero config, no server process, perfect for low-write serverless apps. Limitation: single-writer (no concurrent writes). PostgreSQL: full ACID, concurrent writes, better for high-traffic apps. Requires a server (or managed service like Supabase/Neon). DAK OS uses SQLite because write load is low (auth, KB updates). Migration to PostgreSQL is trivial — change 'provider' in schema.prisma.")}
{qa("How does Prisma's type safety work?",
    "Prisma reads your schema.prisma file and generates a TypeScript client where every model is a fully typed interface. When you call db.knowledgeMemory.findMany({ select: { topic: true } }), the return type is automatically inferred as { topic: string }[]. If you try to select a field that doesn't exist, TypeScript catches it at compile time. No more runtime 'undefined' errors from misspelled column names.")}

<div class="chapter-end">— End of Chapter 5 —</div>
'''

print("Chapters 2-5 defined.")

def chapter_06():
    return ch_header(6, "API Routes Architecture — Serverless by Design",
        "How Next.js API routes serve as the backend, handling AI chat, knowledge queries, pincode lookups, and authentication.") + f'''

<p class="lead">In traditional web apps, the backend is a separate server (Express, Django, Rails). In DAK OS, the backend IS the frontend — Next.js API routes run as serverless functions alongside the React app, eliminating the need for a separate server.</p>

<h2 class="section">API Route Organization</h2>
<p>Each API route is a TypeScript file in the <code class="inline">app/api/</code> directory. The file exports HTTP method handlers (GET, POST, etc.) that receive a <code class="inline">NextRequest</code> and return a <code class="inline">NextResponse</code>. Here's the complete API route map:</p>

<table class="data">
  <tr><th>Route</th><th>Method</th><th>Purpose</th><th>File</th></tr>
  <tr><td>/api/study-assistant</td><td>POST</td><td>DAK AI chat with 3-layer fallback</td><td>study-assistant/route.ts</td></tr>
  <tr><td>/api/knowledge/query</td><td>POST</td><td>Search knowledge layer (RAG)</td><td>knowledge/query/route.ts</td></tr>
  <tr><td>/api/knowledge/ingest</td><td>POST</td><td>Upload PDFs to knowledge layer</td><td>knowledge/ingest/route.ts</td></tr>
  <tr><td>/api/knowledge/live</td><td>GET/POST</td><td>Live web search for India Post data</td><td>knowledge/live/route.ts</td></tr>
  <tr><td>/api/pincode</td><td>GET</td><td>India Post pincode/post office lookup</td><td>pincode/route.ts</td></tr>
  <tr><td>/api/weather</td><td>GET</td><td>Weather by place or coordinates</td><td>weather/route.ts</td></tr>
  <tr><td>/api/geocode</td><td>GET</td><td>Forward/reverse geocoding (OSM)</td><td>geocode/route.ts</td></tr>
  <tr><td>/api/holidays</td><td>GET</td><td>Indian public holidays</td><td>holidays/route.ts</td></tr>
  <tr><td>/api/admin/auth</td><td>POST</td><td>Admin login (password → OTP)</td><td>admin/auth/route.ts</td></tr>
  <tr><td>/api/admin/verify</td><td>POST</td><td>Verify OTP → session token</td><td>admin/verify/route.ts</td></tr>
  <tr><td>/api/advisory/recommend</td><td>POST</td><td>AI scheme recommendation explanation</td><td>advisory/recommend/route.ts</td></tr>
  <tr><td>/api/question-intelligence/rescore</td><td>POST</td><td>AI-powered question rescoring</td><td>question-intelligence/rescore/route.ts</td></tr>
</table>

<h2 class="section">Serverless Configuration</h2>
<p>Each API route is configured with <code class="inline">runtime</code> and <code class="inline">maxDuration</code> settings:</p>

{code("src/app/api/study-assistant/route.ts", "TypeScript", '''
export const runtime = "nodejs";     // Not Edge — Prisma needs Node.js
export const maxDuration = 60;       // 60s for AI + web search + external APIs
''')}

<div class="callout warning">
  <div class="callout-title">Important: Runtime Selection</div>
  <div class="callout-body">Next.js supports two runtimes: <strong>nodejs</strong> (full Node.js APIs, larger bundle) and <strong>edge</strong> (lightweight, global, limited APIs). DAK OS uses <code class="inline">nodejs</code> because Prisma ORM requires Node.js filesystem APIs. Edge runtime would cause Prisma to fail.</div>
</div>

<h2 class="section">Example: Pincode API Route</h2>
{code("src/app/api/pincode/route.ts", "TypeScript", '''
import { NextRequest, NextResponse } from "next/server";
import { lookupPincode, lookupPostOfficeByName } from "@/lib/external-apis";

export const runtime = "nodejs";
export const maxDuration = 15;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";

  if (!q.trim()) {
    return NextResponse.json(
      { status: "error", message: "Query parameter 'q' is required" },
      { status: 400 }
    );
  }

  // Detect if query is a 6-digit PIN or a name
  const isNumericPin = /^\\d{6}$/.test(q.trim());

  const result = isNumericPin
    ? await lookupPincode(q)
    : await lookupPostOfficeByName(q);

  return NextResponse.json({
    status: result.status.toLowerCase(),
    message: result.message,
    query: q,
    count: result.postOffices.length,
    postOffices: result.postOffices,
  });
}
''')}

<h2 class="section">Interview Questions</h2>
{qa("What is the difference between Node.js runtime and Edge runtime in Next.js?",
    "Node.js runtime: full Node.js APIs (fs, crypto, streams), larger bundle, runs in a single region (or multiple with configuration). Edge runtime: lightweight Web APIs (fetch, Request, Response), tiny bundle, runs globally at edge locations, sub-50ms cold starts. DAK OS uses Node.js because Prisma ORM requires Node.js filesystem APIs. Edge runtime is better for simple APIs that don't need Node.js-specific packages.")}
{qa("How do you handle errors in API routes?",
    "Three layers: (1) Input validation — check required fields, return 400 if missing. (2) Try-catch around external calls — log errors, return 200 with error message (not 500) so the client always gets JSON. (3) Fallback data — if external APIs fail, return empty arrays instead of crashing. Example: if pincode API is down, return { status: 'error', postOffices: [] } instead of throwing.")}
{qa("Why set maxDuration to 60 seconds for the study-assistant route?",
    "The study-assistant route performs multiple operations: knowledge layer search, exam bank search, DB memory search, external API calls (pincode/weather), live web search, and finally the AI completion call. Each can take 5-10 seconds. Vercel's default timeout is 10 seconds (Hobby plan) or 60 seconds (Pro plan). Setting maxDuration to 60 ensures the route doesn't time out mid-operation.")}

<div class="chapter-end">— End of Chapter 6 —</div>
'''

def chapter_07():
    return ch_header(7, "Authentication & Security — 2FA, OTP, HMAC",
        "How DAK OS secures admin access with two-factor authentication, SHA-256 password hashing, OTP delivery, and HMAC-signed session tokens.") + f'''

<p class="lead">Security is not an afterthought — it's designed into the architecture. DAK OS uses two-factor authentication (2FA) for admin access, combining password verification with one-time password (OTP) delivery via email and SMS.</p>

<h2 class="section">The Authentication Flow</h2>
<p>When an admin attempts to log in, the system follows a three-step process: (1) password verification using SHA-256 with salt, (2) OTP generation and delivery via email (Gmail SMTP) and SMS (MSG91), (3) OTP verification and session token issuance using HMAC-SHA256.</p>

<h2 class="section">Password Hashing — SHA-256 with Salt</h2>
{code("src/lib/auth.ts", "TypeScript", '''
import crypto from "crypto";

const SALT = "dak-os-fixed-salt-2026-change-in-production";

// Hash a password with salt (used once during setup)
export function hashPassword(password: string): string {
  return crypto
    .createHash("sha256")
    .update(SALT + password + SALT)  // Salt before AND after
    .digest("hex");
}

// Verify a password against stored hash
export function verifyPassword(password: string, storedHash: string): boolean {
  const computedHash = hashPassword(password);
  return crypto.timingSafeEqual(
    Buffer.from(computedHash, "hex"),
    Buffer.from(storedHash, "hex")
  );
}
''')}

<div class="callout tip">
  <div class="callout-title">Why Salt Before AND After?</div>
  <div class="callout-body">Salting before the password prevents rainbow table attacks (precomputed hash databases). Salting after the password adds an additional layer that defeats certain advanced cracking techniques. The <code class="inline">timingSafeEqual</code> function prevents timing attacks by making the comparison take the same time regardless of how many characters match.</div>
</div>

<h2 class="section">OTP Delivery</h2>
{code("src/lib/otp-delivery.ts", "TypeScript", '''
import nodemailer from "nodemailer";

// Email OTP via Gmail SMTP
export async function sendEmailOTP(email: string, otp: string) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD, // Gmail App Password
    },
  });

  await transporter.sendMail({
    from: `"DAK OS Security" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "DAK OS — Admin Login OTP",
    html: `
      <div style="font-family: sans-serif;">
        <h2>DAK OS Admin Authentication</h2>
        <p>Your one-time password is:</p>
        <h1 style="color: #dc2626; font-size: 36px; letter-spacing: 8px;">${otp}</h1>
        <p>This OTP expires in 5 minutes.</p>
        <p style="color: #64748b; font-size: 12px;">
          If you did not request this, please ignore this email.
        </p>
      </div>
    `,
  });
}

// SMS OTP via MSG91
export async function sendSMSOTP(mobile: string, otp: string) {
  const res = await fetch("https://api.msg91.com/api/v5/otp", {
    method: "POST",
    headers: {
      "authkey": process.env.MSG91_AUTH_KEY!,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      template_id: process.env.MSG91_TEMPLATE_ID,
      mobile: mobile,
      otp: otp,
    }),
  });
  return res.ok;
}
''')}

<h2 class="section">Session Tokens — HMAC-SHA256</h2>
{code("src/lib/auth.ts", "TypeScript", '''
const SECRET = process.env.DAKOS_ADMIN_PASSWORD_HASH || "fallback-secret";

// Create a signed session token
export function createToken(payload: object): string {
  const data = Buffer.from(JSON.stringify({
    ...payload,
    exp: Date.now() + 3600000, // 1 hour expiry
  })).toString("base64url");

  const signature = crypto
    .createHmac("sha256", SECRET)
    .update(data)
    .digest("base64url");

  return `${data}.${signature}`;
}

// Verify a session token
export function verifyToken(token: string): object | null {
  const [data, signature] = token.split(".");
  const expectedSig = crypto
    .createHmac("sha256", SECRET)
    .update(data)
    .digest("base64url");

  if (signature !== expectedSig) return null; // Tampered

  const payload = JSON.parse(Buffer.from(data, "base64url").toString());
  if (Date.now() > payload.exp) return null; // Expired

  return payload;
}
''')}

<h2 class="section">Interview Questions</h2>
{qa("Why use SHA-256 instead of bcrypt for password hashing?",
    "bcrypt is generally preferred because it's computationally expensive (slow), making brute-force attacks impractical. However, DAK OS uses SHA-256 with double-salting because: (1) The admin password is a single, known credential (not user-generated), reducing brute-force risk. (2) SHA-256 is available in Node.js crypto module without additional dependencies. (3) For a production system with many users, bcrypt or argon2 would be better choices. The system is designed to allow easy migration.")}
{qa("What is a timing attack and how does timingSafeEqual prevent it?",
    "A timing attack exploits the fact that string comparison operations take different amounts of time depending on how many characters match. An attacker can measure response times to determine correct characters one by one. crypto.timingSafeEqual() always takes the same time regardless of how many characters match, making timing attacks impossible.")}
{qa("Why use HMAC-SHA256 for session tokens instead of JWT?",
    "HMAC-SHA256 and JWT use the same underlying mechanism (HMAC signing), but DAK OS uses a custom format for simplicity. JWT (JSON Web Tokens) is a standard with headers, claims, and signatures. DAK OS's custom token is lighter (no header overhead) and sufficient for the single-purpose admin auth. For multi-service architectures, JWT would be preferred because of its standardized claims (iss, aud, sub).")}

<div class="chapter-end">— End of Chapter 7 —</div>
'''

def chapter_08():
    return ch_header(8, "The 3-Layer AI Fallback Chain — Never Fail",
        "The heart of DAK OS: a three-tier fallback system that guarantees every user query receives a meaningful response, regardless of which AI providers are available.") + f'''

<p class="lead">In production, external APIs fail. Servers go down. Rate limits get hit. Network connections drop. A production AI application must handle all of these gracefully — and DAK OS does, through a three-layer fallback chain that has never returned a null response.</p>

<h2 class="section">The Architecture</h2>
<div class="diagram">{svg_ai_fallback_chain()}</div>
<div class="diagram-caption">Figure 8.1 — The 3-layer AI fallback chain: ZAI → OpenRouter → Knowledge Layer</div>

<p>The <code class="inline">chatWithFallback()</code> function in <code class="inline">src/lib/ai-fallback.ts</code> is the single entry point for all AI calls. It tries each layer in order, returning immediately when one succeeds. If all layers fail, it returns an empty string, and the caller provides a knowledge-layer-only response.</p>

<h2 class="section">Layer 1a — ZAI Direct REST</h2>
<p>The first layer calls the Z.ai REST API directly using <code class="inline">fetch()</code>. This was developed after discovering that the <code class="inline">z-ai-web-dev-sdk</code> package only reads configuration from a <code class="inline">.z-ai-config</code> JSON file, which cannot exist on Vercel's read-only serverless filesystem.</p>

{code("src/lib/ai-fallback.ts", "TypeScript", '''
export async function callZaiDirect(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<string | null> {
  const apiKey = process.env.ZAI_API_KEY;
  if (!apiKey) return null;

  const baseUrl = (process.env.ZAI_BASE_URL || "https://api.z.ai/api/paas/v1")
    .replace(/\\/+$/, "");
  const model = process.env.ZAI_MODEL || "glm-4.5";

  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Z-AI-From": "Z",
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: opts.temperature ?? 0.4,
        max_tokens: opts.max_tokens ?? 1200,
        thinking: { type: "disabled" },
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content || null;
  } catch {
    return null;  // Never throw — always return null on failure
  }
}
''')}

<h2 class="section">Layer 1b — ZAI SDK</h2>
<p>If the direct REST call fails (or ZAI_API_KEY is not set), the system tries the ZAI SDK. This layer is primarily for local development on the Z.ai platform where a <code class="inline">.z-ai-config</code> file exists:</p>

{code("src/lib/ai-fallback.ts", "TypeScript", '''
import ZAI from "z-ai-web-dev-sdk";

export async function tryZaiSdk(): Promise<ZAI | null> {
  try {
    const zai = await ZAI.create();
    return zai ?? null;
  } catch {
    return null;  // Expected on Vercel — no .z-ai-config file
  }
}
''')}

<h2 class="section">Layer 2 — OpenRouter Free Tier</h2>
<p>If both ZAI layers fail, the system falls back to OpenRouter's free tier, which provides access to Llama 3.1 8B Instruct at no cost:</p>

{code("src/lib/ai-fallback.ts", "TypeScript", '''
const OPENROUTER_MODEL = "meta-llama/llama-3.1-8b-instruct:free";

export async function callOpenRouter(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<string | null> {
  if (!process.env.OPENROUTER_API_KEY) return null;

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://dak-os.vercel.app",
        "X-Title": "DAK OS",
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages,
        temperature: opts.temperature ?? 0.4,
        max_tokens: opts.max_tokens ?? 1200,
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content || null;
  } catch {
    return null;
  }
}
''')}

<h2 class="section">Layer 3 — Knowledge Layer (No AI)</h2>
<p>If all AI providers fail, the system constructs a response directly from the retrieved knowledge layer context. This requires no external AI at all:</p>

{code("src/app/api/study-assistant/route.ts", "TypeScript", '''
if (!reply) {
  console.log("[DAK AI] All AI APIs failed — knowledge-layer fallback");
  if (knowledgeLayerContext) {
    reply = "Based on the DAK OS Knowledge Layer:\\n\\n";
    reply += knowledgeLayerContext.split("[Source")[1]?.split("]")[1]
      ?.trim().substring(0, 1000) || "";
    reply += "\\n\\nSource: India Post official documents";
  } else if (knowledgeBankContext) {
    reply = "Based on the DAK OS Exam Knowledge Bank:\\n\\n";
    const note = kbResults.notes[0];
    reply += `Topic: ${note.topic}\\n`;
    reply += note.keyPoints.map(p => `- ${p}`).join("\\n");
  } else {
    reply = "I'm ready to help with postal exam preparation...";
  }
}
''')}

<div class="callout brand">
  <div class="callout-title">The Never-Fail Guarantee</div>
  <div class="callout-body">The 3-layer fallback chain ensures DAK AI NEVER returns "I can't connect" to the user. Even if both ZAI_API_KEY and OPENROUTER_API_KEY are unset and all external AI providers are down, Layer 3 returns relevant text from the local knowledge base with source citations. This is critical for a production system serving postal staff who depend on accurate information.</div>
</div>

<h2 class="section">The Unified Entry Point</h2>
{code("src/lib/ai-fallback.ts", "TypeScript", '''
export async function chatWithFallback(
  messages: ChatMessage[],
  opts: { temperature?: number; max_tokens?: number } = {}
): Promise<ChatResult> {
  // Layer 1a: ZAI direct REST (env-var based, works on Vercel)
  if (process.env.ZAI_API_KEY) {
    const reply = await callZaiDirect(messages, opts);
    if (reply) return { text: reply, provider: "zai" };
  }

  // Layer 1b: ZAI SDK (.z-ai-config, works on Z.ai platform)
  const zai = await tryZaiSdk();
  if (zai) {
    const reply = await callZaiSdk(zai, messages, opts);
    if (reply) return { text: reply, provider: "zai" };
  }

  // Layer 2: OpenRouter free tier
  const orReply = await callOpenRouter(messages, opts);
  if (orReply) return { text: orReply, provider: "openrouter" };

  // Layer 3: caller handles knowledge-layer fallback
  return { text: "", provider: "none" };
}
''')}

<h2 class="section">Interview Questions</h2>
{qa("Why does the z-ai-web-dev-sdk not work on Vercel?",
    "The SDK reads configuration from a .z-ai-config JSON file located in the current directory, home directory, or /etc/. On Vercel's serverless platform, the filesystem is read-only and ephemeral — you cannot create files at runtime. So even if ZAI_API_KEY is set as an environment variable, the SDK still throws 'Configuration file not found'. The solution is to bypass the SDK entirely and call the Z.ai REST API directly with fetch().")}
{qa("How does the fallback chain handle rate limiting?",
    "Each layer catches all errors (including 429 Too Many Requests) and returns null. The next layer is then tried automatically. For rate-limited APIs like OpenRouter's free tier, this means the system gracefully degrades to the knowledge layer. In production, you could add exponential backoff with retry-After header parsing, but for DAK OS the immediate fallback is sufficient because the knowledge layer always provides a reasonable response.")}
{qa("What is the 'thinking' parameter in the ZAI API call?",
    "The Z.ai API supports a 'thinking' mode where the model shows its reasoning process before answering. Setting thinking: { type: 'disabled' } turns this off, which is appropriate for DAK OS because: (1) It reduces response time (no reasoning tokens). (2) It reduces token usage (lower cost). (3) The reasoning is not useful for end users who just want the answer. For debugging, you can enable thinking to see how the model arrived at its answer.")}
{qa("How would you test the fallback chain?",
    "Three approaches: (1) Unit test each layer independently — mock fetch() to return success/failure and verify the correct behavior. (2) Integration test with real APIs in a staging environment — temporarily unset ZAI_API_KEY to test Layer 2 fallback. (3) Chaos testing in production — use feature flags to disable each layer and verify the system continues to function. The key metric is: zero 'I can't connect' responses to users.")}

<div class="chapter-end">— End of Chapter 8 —</div>
'''

def chapter_09():
    return ch_header(9, "Knowledge Layer & RAG Pipeline",
        "How DAK OS grounds AI responses in verified source material using Retrieval-Augmented Generation over 62 official India Post documents.") + f'''

<p class="lead">LLMs hallucinate. They confidently state incorrect facts, invent rule numbers, and cite non-existent sources. DAK OS solves this through RAG — Retrieval-Augmented Generation — which grounds every AI response in retrieved context from 62 official India Post documents.</p>

<h2 class="section">What Is RAG?</h2>
<p>RAG (Retrieval-Augmented Generation) is a technique where you first retrieve relevant documents from a knowledge base, then inject them into the AI's context window before generating a response. This grounds the AI in verified source material, dramatically reducing hallucinations. Instead of asking the AI "What is Rule 38?", you first retrieve the text of Rule 38 from the postal manuals, then ask the AI "Based on this text, explain Rule 38: [retrieved text]".</p>

<h2 class="section">The RAG Pipeline</h2>
<div class="diagram">{svg_rag_pipeline()}</div>
<div class="diagram-caption">Figure 9.1 — DAK OS RAG pipeline: 3 knowledge sources merged into AI context</div>

<h2 class="section">Three Knowledge Sources</h2>
<p>DAK OS retrieves context from three independent sources before calling the AI:</p>

<table class="data">
  <tr><th>Source</th><th>Content</th><th>Search Method</th><th>File</th></tr>
  <tr><td>Knowledge Layer</td><td>62 PDFs → 25,862 text chunks</td><td>Keyword matching (POST /api/knowledge/query)</td><td>knowledge/query/route.ts</td></tr>
  <tr><td>Exam Knowledge Bank</td><td>95 PYQs + 34 study notes</td><td>searchKnowledgeBase() — keyword matching</td><td>data/examKnowledgeBank.ts</td></tr>
  <tr><td>DB Memory (Prisma)</td><td>Curated knowledge entries</td><td>findMany with OR conditions</td><td>lib/db.ts</td></tr>
</table>

<h2 class="section">Knowledge Layer — Document Ingestion</h2>
{code("src/app/api/knowledge/ingest/route.ts", "TypeScript", '''
// PDFs are uploaded, extracted to text, and chunked
// Each chunk is stored with metadata: filename, category, chunkId

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  const category = formData.get("category") as string;

  // Extract text from PDF
  const text = await extractPdfText(file);

  // Split into ~500-character chunks with overlap
  const chunks = chunkText(text, 500, 50);

  // Store each chunk with metadata
  for (let i = 0; i < chunks.length; i++) {
    await storeChunk({
      text: chunks[i],
      filename: file.name,
      category: category,  // "postal-guides" | "manuals" | "circulars" | "examinations"
      chunkId: i,
    });
  }

  return NextResponse.json({ status: "success", chunks: chunks.length });
}
''')}

<h2 class="section">Knowledge Layer — Query</h2>
{code("src/app/api/knowledge/query/route.ts", "TypeScript", '''
export async function POST(req: NextRequest) {
  const { query, maxResults = 5 } = await req.json();

  // Simple keyword-based search — fast, no external dependencies
  const results = await searchChunks(query, maxResults);

  return NextResponse.json({
    status: "success",
    data: results.map(r => ({
      text: r.text,
      category: r.category,
      filename: r.filename,
      chunkId: r.chunkId,
      score: r.relevanceScore,  // 0-1 based on keyword match count
    })),
  });
}
''')}

<h2 class="section">Context Injection into AI</h2>
<p>The retrieved context is formatted and injected into the system message with clear instructions:</p>

{code("src/app/api/study-assistant/route.ts", "TypeScript", '''
const systemContent = SYSTEM_PROMPT + "\\n\\n" + roleContext +
  // Knowledge Layer context (highest priority)
  (knowledgeLayerContext
    ? `\\n\\nYou have access to retrieved context from the DAK OS Knowledge Layer. ` +
      `THIS IS YOUR HIGHEST PRIORITY SOURCE — cite the category and filename:` +
      knowledgeLayerContext
    : "") +
  // Exam Knowledge Bank context
  (knowledgeBankContext
    ? `\\n\\nYou also have context from the Exam Knowledge Bank. ` +
      `Cite PYQ IDs and Study Note IDs when relevant:` +
      knowledgeBankContext
    : "") +
  // Live web search results
  (liveWebContext
    ? `\\n\\nYou also have LIVE WEB SEARCH RESULTS — real-time data. ` +
      `Cite URLs when referencing live data:` +
      liveWebContext
    : "");
''')}

<h2 class="section">Interview Questions</h2>
{qa("What is RAG and why is it important for production AI applications?",
    "RAG (Retrieval-Augmented Generation) retrieves relevant documents from a knowledge base before generating an AI response. This grounds the AI in verified source material, reducing hallucinations. Without RAG, an LLM might confidently state incorrect postal rules or invent rule numbers. With RAG, the AI sees the actual text of the rules and can cite the source. DAK OS uses a 3-source RAG pipeline: knowledge layer (PDFs), exam bank (PYQs), and database memory.")}
{qa("Why use keyword search instead of semantic search with embeddings?",
    "Keyword search is simpler, faster, and requires no external services (no embedding API, no vector database). For structured, terminology-heavy content like postal manuals, keyword matching works well because the vocabulary is specialized and consistent. Semantic search with embeddings would be better for natural language queries where users don't use exact terminology. DAK OS plans to add semantic search in the future, but the current keyword approach handles 95% of queries accurately.")}
{qa("How do you prevent the AI from ignoring the retrieved context?",
    "Three techniques: (1) Strong system prompt instructions — 'THIS IS YOUR HIGHEST PRIORITY SOURCE'. (2) Format the context with clear delimiters (=== START KNOWLEDGE LAYER ===). (3) Instruct the AI to cite sources — 'Cite the category and filename when answering'. This creates accountability: if the AI cites a source, it must have used the retrieved context. The system prompt also says 'If a rule is NOT in your retrieved context, say: This specific detail is not available.'")}

<div class="chapter-end">— End of Chapter 9 —</div>
'''

def chapter_10():
    return ch_header(10, "Live Web Search + External APIs",
        "How DAK OS fetches real-time data from the internet using free, no-key APIs for pincode, weather, maps, holidays, and bank codes.") + f'''

<p class="lead">Static knowledge is not enough. Postal rates change, new circulars are issued, recruitment notifications are published. DAK OS integrates six free external APIs and a live web search function to provide real-time data — all without any API keys or costs.</p>

<h2 class="section">External API Integration Map</h2>
<div class="diagram">{svg_external_api_map()}</div>
<div class="diagram-caption">Figure 10.1 — Six free external APIs + Z.ai web search — all 100% free, no API keys</div>

<h2 class="section">The External APIs Helper</h2>
<p>All external API functions are defined in <code class="inline">src/lib/external-apis.ts</code>. Each function handles caching, error handling, and response normalization:</p>

{code("src/lib/external-apis.ts", "TypeScript", '''
// India Post Pincode API — 1.55 lakh post offices
export async function lookupPincode(pincode: string): Promise<PincodeResult> {
  const res = await fetch(
    `https://api.postalpincode.in/pincode/${pincode}`,
    {
      headers: { "User-Agent": "DAK-OS/1.0" },
      next: { revalidate: 86400 }, // 24h cache
    }
  );
  // ... parse and return
}

// Open-Meteo Weather — free, no API key
export async function getWeather(lat: number, lon: number): Promise<WeatherData | null> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,...`;
  const res = await fetch(url, { next: { revalidate: 600 } }); // 10min cache
  // ... parse and return
}

// Nominatim Geocoding (OpenStreetMap) — free, no API key
export async function geocode(query: string): Promise<GeocodeResult | null> {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json`,
    { headers: { "User-Agent": "DAK-OS/1.0" }, next: { revalidate: 3600 } } // 1h cache
  );
  // ... parse and return
}
''')}

<h2 class="section">Caching Strategy</h2>
<p>Each external API response is cached using Next.js's built-in <code class="inline">fetch()</code> revalidation. This is the most efficient caching method because it happens at the framework level — no need for Redis or external cache stores:</p>

<table class="data">
  <tr><th>API</th><th>Cache Duration</th><th>Rationale</th></tr>
  <tr><td>Pincode (India Post)</td><td>24 hours</td><td>Post offices rarely change</td></tr>
  <tr><td>Weather (Open-Meteo)</td><td>10 minutes</td><td>Balance freshness vs. API load</td></tr>
  <tr><td>Geocoding (Nominatim)</td><td>1 hour</td><td>Locations don't change</td></tr>
  <tr><td>Holidays (Nager.Date)</td><td>24 hours</td><td>Holiday calendar is annual</td></tr>
  <tr><td>IFSC (Razorpay)</td><td>24 hours</td><td>Bank branches rarely change</td></tr>
  <tr><td>Forex (Frankfurter)</td><td>1 hour</td><td>ECB updates daily</td></tr>
</table>

<h2 class="section">Live Web Search Integration</h2>
<p>Beyond structured APIs, DAK OS uses Z.ai's <code class="inline">web_search</code> function to fetch real-time India Post data from the internet. This is integrated into the DAK AI chat route:</p>

{code("src/lib/ai-fallback.ts", "TypeScript", '''
export async function fetchLiveIndiaPostData(
  userQuery: string,
  maxResults = 4
): Promise<{ context: string; sources: string[] }> {
  // Prefix with "India Post" for focused results
  const searchQuery = userQuery.toLowerCase().includes("india post") ||
    userQuery.toLowerCase().includes("postal") ||
    userQuery.toLowerCase().includes("dak")
    ? userQuery
    : `India Post ${userQuery}`;

  // Call Z.ai web_search function via REST
  const res = await fetch(`${baseUrl}/functions/invoke`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, ... },
    body: JSON.stringify({
      function_name: "web_search",
      arguments: { query: searchQuery, num: maxResults },
    }),
  });

  // Format results as context for AI
  const results = await res.json();
  let context = "\\n=== LIVE WEB SEARCH RESULTS ===\\n";
  results.forEach((r, i) => {
    context += `[${i+1}] ${r.name}\\nURL: ${r.url}\\n${r.snippet}\\n`;
  });
  return { context, sources: results.map(r => r.url) };
}
''')}

<h2 class="section">Interview Questions</h2>
{qa("Why are all your external APIs free with no API keys?",
    "Three reasons: (1) Zero operating cost — DAK OS serves postal staff and citizens, many in rural areas. Adding paid APIs would create a cost barrier. (2) No key management — API keys expire, get rate-limited, and need rotation. Free APIs eliminate this overhead. (3) Reliability through diversity — with 6 independent free APIs, if one is down, others still work. The India Post API, Open-Meteo, and Nominatim are all well-established services with high uptime.")}
{qa("How does Next.js fetch revalidation work for caching?",
    "Next.js extends the native fetch() API with a 'next' option. Setting next: { revalidate: 600 } tells Next.js to cache the response for 600 seconds (10 minutes). On the first request, the data is fetched and cached. On subsequent requests within 10 minutes, the cached data is returned instantly. After 10 minutes, the next request triggers a fresh fetch in the background while still returning the stale data (stale-while-revalidate pattern). This is server-side caching — no client-side involvement.")}
{qa("How do you handle API failures in the external APIs?",
    "Every external API function returns null or an empty array on failure — never throws. The caller checks for null and gracefully degrades. For example, if weather fails, the FindPostOffice component simply doesn't show the weather widget. If pincode fails, it shows an error message. The DAK AI route wraps external API calls in try-catch and continues without the external data. This 'fail gracefully' approach ensures one API failure doesn't break the entire application.")}

<div class="chapter-end">— End of Chapter 10 —</div>
'''

print("Chapters 6-10 defined.")

def chapter_11():
    return ch_header(11, "The Design System — dak-gradient to aurora",
        "How DAK OS creates its distinctive visual identity through custom utility classes, the India Post brand palette, and a cohesive design language.") + f'''

<p class="lead">A design system is not just about colors and fonts — it's about creating a consistent, recognizable visual language. DAK OS's design system is built on the India Post brand palette (red, orange, amber) and encapsulated in reusable utility classes.</p>

<h2 class="section">The Brand Palette</h2>
<p>DAK OS uses the official India Post brand colors as its primary palette. The red (#dc2626), orange (#ea580c), and amber (#f59e0b) create a warm, energetic feel that reflects the postal service's identity. These colors are combined in the <code class="inline">dak-gradient</code> utility class:</p>

<div class="card-grid">
  <div class="info-card"><div class="info-card-title" style="color:#dc2626">Brand Red #dc2626</div><div class="info-card-body">Primary brand color. Used for the gradient start, active states, and critical notifications.</div></div>
  <div class="info-card"><div class="info-card-title" style="color:#ea580c">Brand Orange #ea580c</div><div class="info-card-body">Secondary brand color. Used for the gradient middle, CTA buttons, and high-priority items.</div></div>
  <div class="info-card"><div class="info-card-title" style="color:#f59e0b">Brand Amber #f59e0b</div><div class="info-card-body">Tertiary brand color. Used for the gradient end, highlights, and accent elements.</div></div>
  <div class="info-card"><div class="info-card-title" style="color:#3b82f6">Accent Blue #3b82f6</div><div class="info-card-body">Used for live web search badges, links, and informational callouts.</div></div>
</div>

<h2 class="section">Core Utility Classes</h2>
{code("src/app/globals.css", "CSS", '''
/* The signature brand gradient */
.dak-gradient {
  background: linear-gradient(135deg, #dc2626 0%, #ea580c 50%, #f59e0b 100%);
}

/* Gradient text for headlines */
.dak-text-gradient {
  background: linear-gradient(135deg, #dc2626, #ea580c, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Animated gradient text — shifts hue over 6 seconds */
.dak-text-gradient-animated {
  background: linear-gradient(90deg, #dc2626, #ea580c, #f59e0b, #dc2626);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: dak-gradient-shift 6s linear infinite;
}

/* Glassmorphism — semi-transparent with blur */
.dak-glass {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(12px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px -4px rgba(0, 0, 0, 0.08);
}

/* Brand glow — for CTAs and emblems */
.dak-glow-primary {
  box-shadow: 0 0 24px -2px rgba(220, 38, 38, 0.4),
              0 0 48px -10px rgba(234, 88, 12, 0.2);
}

/* Card hover effect */
.dak-card-hover {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.dak-card-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px -8px rgba(220, 38, 38, 0.25);
}
''')}

<div class="callout warning">
  <div class="callout-title">Playwright PDF Gotcha: backdrop-filter</div>
  <div class="callout-body">When generating PDFs with Playwright (for the handbook you're reading), <code class="inline">backdrop-filter</code> silently breaks — the element's content disappears entirely. For PDF output, always use solid <code class="inline">rgba()</code> backgrounds instead. The <code class="inline">dak-glass</code> class works in the browser but would need a fallback for PDF rendering.</div>
</div>

<h2 class="section">Interview Questions</h2>
{qa("Why use oklch color space instead of hex or rgb?",
    "oklch is a perceptual color space — colors with the same lightness value appear equally bright to the human eye. In hex/rgb, a '500' weight red and '500' weight blue have different perceived brightness. In oklch, they're equal. This ensures visual consistency across the palette, especially important when mixing colors for gradients and backgrounds. Tailwind CSS 4 defaults to oklch for this reason.")}
{qa("How do you ensure design consistency across a large application?",
    "Three strategies: (1) Utility classes — dak-gradient, dak-glass, etc. encapsulate complex patterns. If you need to change the brand gradient, you change one CSS rule, not 50 components. (2) CSS variables — --primary, --background, --border are defined once in :root and used everywhere. Dark mode just changes the variable values. (3) Component library — shadcn/ui provides consistent Button, Input, Badge, etc. All styled with the same CSS variables.")}

<div class="chapter-end">— End of Chapter 11 —</div>
'''

def chapter_12():
    return ch_header(12, "Animation with Framer Motion",
        "How DAK OS uses Framer Motion to create smooth, accessible animations — from staggered card entrances to breath-cycle hero effects.") + f'''

<p class="lead">Animation is not decoration — it's communication. When a card smoothly slides into view, it tells the user 'this is new information.' When a button pulses, it says 'click me.' DAK OS uses Framer Motion for all animations, with patterns designed to enhance, not distract.</p>

<h2 class="section">Key Animation Patterns</h2>

<h3 class="subsection">1. Staggered Card Entrance</h3>
<p>When multiple cards appear simultaneously, staggering their entrance creates a cascading reveal effect:</p>
{code("src/components/dakos/DashboardHome.tsx", "TypeScript", '''
{MISSIONS.map((m, i) => (
  <motion.button
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{
      delay: 0.3 + i * 0.1,  // 100ms stagger per card
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1]  // Custom cubic-bezier
    }}
    whileHover={{ y: -4 }}  // Lift on hover
  >
    {m.title}
  </motion.button>
))}
''')}

<h3 class="subsection">2. Breath-Cycle Hero</h3>
<p>The landing page hero uses a 4-second breath cycle — 2 seconds in, 2 seconds out — driving a gentle scale pulse:</p>
{code("src/components/dakos/DakOSLanding.tsx", "TypeScript", '''
const [breathPhase, setBreathPhase] = useState<"in" | "out">("in");

useEffect(() => {
  const interval = setInterval(() => {
    setBreathPhase((p) => (p === "in" ? "out" : "in"));
  }, 2000);  // 2-second cycle
  return () => clearInterval(interval);
}, []);

// Stamp gently floats with the breath
<motion.div
  animate={{
    y: breathPhase === "in" ? [0, -6] : [-6, 0],
    rotate: breathPhase === "in" ? [-2, 2] : [2, -2],
  }}
  transition={{ duration: 2, ease: "easeInOut" }}
>
  <DateStamp />
</motion.div>
''')}

<h3 class="subsection">3. Typewriter Effect</h3>
<p>The boutique landing page reveals postmaster quotes character-by-character on hover:</p>
{code("src/components/dakos/BoutiqueLanding.tsx", "TypeScript", '''
function TypewriterQuote({ text, active }: { text: string; active: boolean }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!active) { setDisplayed(""); return; }
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.substring(0, i));
      if (i >= text.length) clearInterval(timer);
    }, 18);  // 18ms per character — fast but readable
    return () => clearInterval(timer);
  }, [active, text]);

  return <p>"{displayed}"</p>;
}
''')}

<h3 class="subsection">4. AnimatePresence for Exit Animations</h3>
{code("src/app/page.tsx", "TypeScript", '''
<AnimatePresence mode="wait">
  <motion.div
    key={activeSection}  // Key change triggers exit → enter
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6 }}
    transition={{ duration: 0.2 }}
  >
    {/* Section content */}
  </motion.div>
</AnimatePresence>
''')}

<h2 class="section">Interview Questions</h2>
{qa("How does Framer Motion's layoutId work for shared layout animations?",
    "layoutId enables shared element transitions — when an element with the same layoutId appears in a new position, Framer Motion animates it smoothly from old to new position. For example, if a card expands from a grid to a full-page view, setting layoutId='card-1' on both the grid card and the full-page card creates a seamless expansion animation. DAK OS uses this for the active nav indicator (layoutId='active-nav') that slides between sidebar items.")}
{qa("How do you handle prefers-reduced-motion for accessibility?",
    "Framer Motion respects prefers-reduced-motion automatically when you use the useReducedMotion() hook. For custom animations, you should check this setting and disable non-essential motion. In DAK OS, the breath-cycle and floating animations could be disabled for users who prefer reduced motion. The typewriter effect should still work (it's text reveal, not motion). Always ensure that disabling animation doesn't hide content — the information should be accessible without animation.")}

<div class="chapter-end">— End of Chapter 12 —</div>
'''

def chapter_13():
    return ch_header(13, "Specialized Components — Stamp, Calculus, Boutique",
        "Three showcase components that demonstrate the design system's range: a live date stamp, an interactive calculus lab, and a calm boutique experience.") + f'''

<p class="lead">DAK OS includes three specialized components that go beyond standard CRUD interfaces. Each demonstrates a different aspect of the design system and serves a specific user need.</p>

<h2 class="section">1. India Post Circular Date Stamp</h2>
<p>The landing page hero features a small, authentic India Post date stamp rendered as SVG with arced text. The stamp uses <code class="inline">&lt;textPath&gt;</code> to curve "INDIA POST" across the top and "भारतीय डाक" across the bottom of a circular path. The date in the center is dynamic — computed from <code class="inline">new Date()</code> and updated daily.</p>

{code("src/components/dakos/DakOSLanding.tsx", "TypeScript/SVG", '''
// Dynamic date — updates every day
const [today, setToday] = useState(() => new Date());
const dayMonth = today.toLocaleDateString("en-GB", {
  day: "2-digit", month: "short"
}).toUpperCase();
const year = String(today.getFullYear());

// SVG with arced text using textPath
<svg viewBox="0 0 200 200">
  <defs>
    {/* Top arc — text reads left-to-right, upright */}
    <path id="topArc" d="M 32,100 A 68,68 0 0,1 168,100" fill="none" />
    {/* Bottom arc — text reads left-to-right, upright */}
    <path id="bottomArc" d="M 32,100 A 68,68 0 0,0 168,100" fill="none" />
  </defs>
  {/* Double ring */}
  <circle cx="100" cy="100" r="92" stroke="url(#ink)" strokeWidth="3.5" fill="none" />
  <circle cx="100" cy="100" r="85" stroke="url(#ink)" strokeWidth="1.2" fill="none" opacity="0.7" />
  {/* Arced text */}
  <text><textPath href="#topArc" startOffset="50%" textAnchor="middle">INDIA POST</textPath></text>
  <text><textPath href="#bottomArc" startOffset="50%" textAnchor="middle">भारतीय डाक</textPath></text>
  {/* Live date in center */}
  <text x="100" y="110" fontSize="20" fontWeight="900" fill="#dc2626">{dayMonth}</text>
  <text x="100" y="126" fontSize="13" fontWeight="700" fill="#dc2626">{year}</text>
</svg>
''')}

<h2 class="section">2. Calculus Lab</h2>
<p>The Calculus Lab is an interactive mathematics visualization tool with five sections: tangent sweep hero, derivative explorer, Riemann sum integral explorer, epsilon-delta limit proof, and step-through practice problems. Mathematical formulas are rendered with KaTeX.</p>

{code("src/components/dakos/CalculusLab.tsx", "TypeScript", '''
import katex from "katex";
import "katex/dist/katex.min.css";

// KaTeX renderer component
function Tex({ children, display = false }: { children: string; display?: boolean }) {
  const html = katex.renderToString(children, {
    displayMode: display,
    throwOnError: false,
  });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

// Riemann sum calculation
function riemannSum(fn: (x: number) => number, a: number, b: number, n: number, mode: "left" | "right" | "midpoint") {
  const rects = [];
  const dx = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const xL = a + i * dx;
    const xR = xL + dx;
    const sampleX = mode === "left" ? xL : mode === "right" ? xR : (xL + xR) / 2;
    const h = fn(sampleX);
    rects.push({ x: xL, w: dx, h, sign: h >= 0 ? 1 : -1 });
  }
  return rects;
}
''')}

<h2 class="section">3. Boutique Landing</h2>
<p>The Boutique Landing reimagines India Post as a calm sanctuary. It features a 4-second breath-cycle hero, six postal practices (Speed Post, Registered Post, etc.) as cards with gradient hover effects, three postmaster bios with typewriter quotes, an expandable schedule, and an opt-in chime.</p>

<h2 class="section">Interview Questions</h2>
{qa("How does SVG textPath work for arced text?",
    "SVG textPath places text along a path. You define a path (in this case, a circular arc) with an id, then use <textPath href='#pathId'> to place text along it. The 'startOffset' attribute controls where the text starts (50% = centered). The arc direction (sweep flag 0 vs 1) determines whether text is upright or upside-down. For the bottom arc, sweep=0 ensures text reads left-to-right, upright.")}
{qa("Why use KaTeX instead of MathJax for math rendering?",
    "KaTeX is significantly faster than MathJax because it renders synchronously (no async loading) and uses CSS instead of JavaScript for layout. KaTeX produces the same output on every render (deterministic), while MathJax may produce slightly different layouts depending on font loading. For a tool like Calculus Lab where formulas appear immediately, KaTeX's speed is critical. The trade-off is that KaTeX supports a smaller subset of LaTeX commands.")}

<div class="chapter-end">— End of Chapter 13 —</div>
'''

def chapter_14():
    return ch_header(14, "Five Modes Architecture",
        "How DAK OS organizes functionality into five purpose-built modes: Academy, Office, Business, Citizen, and DAK AI.") + f'''

<p class="lead">The mode-driven architecture is DAK OS's defining design decision. Instead of traditional page-based navigation, the app uses five 'modes' — each a self-contained workspace serving a specific user need.</p>

<h2 class="section">The Five Modes</h2>
<div class="diagram">{svg_mode_architecture()}</div>
<div class="diagram-caption">Figure 14.1 — Five modes around a shared core: Auth, Knowledge, Design System, External APIs</div>

<table class="data">
  <tr><th>Mode</th><th>Primary Users</th><th>Key Features</th><th>Entry Point</th></tr>
  <tr><td>Academy</td><td>Exam aspirants (MTS, Postman, PA/SA)</td><td>PYQs, Mock Tests, Calculus Lab, Study Notes</td><td>Dashboard → Learn & Prepare</td></tr>
  <tr><td>Office</td><td>Working postal staff (PA, Postman, IPO)</td><td>Email generator, Duty lists, Circulars, Rule search</td><td>Dashboard → Work & Operations</td></tr>
  <tr><td>Business</td><td>Counter staff, customer-facing</td><td>Scheme advisor, 12 products, PLI/RPLI, Calculators</td><td>Dashboard → Serve Customers</td></tr>
  <tr><td>Citizen</td><td>General public</td><td>Article tracking, Pincode search, Postage calc, Maps</td><td>Dashboard → Public Services</td></tr>
  <tr><td>DAK AI</td><td>All users</td><td>Universal assistant with 3-layer AI + RAG + web search</td><td>Always accessible</td></tr>
</table>

<h2 class="section">Mode Implementation</h2>
{code("src/app/page.tsx", "TypeScript", '''
const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ALL_ROLES },
  { id: "academy", label: "Academy", icon: GraduationCap, roles: ALL_ROLES },
  { id: "office", label: "Office", icon: Briefcase, roles: ALL_ROLES },
  { id: "business", label: "Business", icon: Users, roles: ALL_ROLES },
  { id: "citizen", label: "Citizen", icon: Globe, roles: ALL_ROLES },
  { id: "assistant", label: "DAK AI", icon: Bot, roles: ALL_ROLES },
  { id: "settings", label: "Settings", icon: Settings, roles: ALL_ROLES },
];

// Render based on active mode
{activeSection === "academy" && <AcademyWorkspace role={role} onXpEarn={addXp} />}
{activeSection === "office" && <OfficeWorkspace role={role} onXpEarn={addXp} />}
{activeSection === "business" && <BusinessWorkspace role={role} onXpEarn={addXp} />}
{activeSection === "citizen" && <CitizenWorkspace onNavigate={navigateTo} />}
{activeSection === "assistant" && <DakAssistant role={role} onXpEarn={addXp} />}
''')}

<h2 class="section">Interview Questions</h2>
{qa("Why use a mode-driven architecture instead of a traditional sidebar with pages?",
    "Modes mirror how users think about their work. An aspirant thinks 'I'm studying' (Academy mode), not 'I need to navigate to the PYQ page.' Each mode is a curated workspace with only relevant features, reducing cognitive load. Traditional sidebars expose all features at once, overwhelming users. Modes also enable role-based content — the same Academy mode serves content differently to aspirants vs. trainers.")}
{qa("How do you handle cross-mode navigation (e.g., from Academy to DAK AI)?",
    "DAK AI is always accessible — it's pinned at the bottom of every mode's menu with a prominent gradient bar. Other cross-mode navigation happens through the sidebar (always visible on desktop) or the dashboard home (which shows all 5 modes as mission cards). The navigateTo() function handles all section changes, with scroll-to-top and mobile nav close built in.")}

<div class="chapter-end">— End of Chapter 14 —</div>
'''

def chapter_15():
    return ch_header(15, "Postal Calculators — Real India Post Tariffs",
        "How DAK OS implements accurate postage and savings calculators using real India Post tariff data.") + f'''

<p class="lead">Accurate calculations are critical in a postal system. A wrong postage calculation means either the customer underpays (revenue loss) or overpays (customer dissatisfaction). DAK OS uses the official India Post tariff data effective from 01 October 2020.</p>

<h2 class="section">Tariff Data Structure</h2>
{code("src/data/tariffData.ts", "TypeScript", '''
// Letter postage — weight slab based
export const letterRates = [
  { maxWeight: 50,   rate: 5 },    // Up to 50g: ₹5
  { maxWeight: 100,  rate: 10 },   // 51-100g: ₹10
  { maxWeight: 150,  rate: 15 },   // 101-150g: ₹15
  { maxWeight: 200,  rate: 20 },   // 151-200g: ₹20
  // ... up to 2000g
];

// Speed Post — distance zone based
export type DistanceZone = "local" | "upto200" | "201to500" | "501to1000" | "1001to2000" | "above2000";
export const distanceLabels: Record<DistanceZone, string> = {
  local: "Local (within same city)",
  upto200: "Up to 200 km",
  "201to500": "201-500 km",
  // ...
};

// GST rate
export const GST_RATE = 0.18; // 18%
''')}

<h2 class="section">Calculator Function</h2>
{code("src/data/tariffData.ts", "TypeScript", '''
export function calculateLetterPostage(weight: number) {
  const slab = letterRates.find(r => weight <= r.maxWeight)
    || letterRates[letterRates.length - 1];
  const basePostage = slab.rate;
  const gst = Math.round(basePostage * GST_RATE * 100) / 100;
  return {
    basePostage,
    gst,
    total: basePostage + gst,
    weightSlab: `Up to ${slab.maxWeight}g`,
    effectiveDate: "01 October 2020",
  };
}
''')}

<h2 class="section">Current Interest Rates (Q3 FY26)</h2>
<table class="data">
  <tr><th>Scheme</th><th>Rate</th><th>Tax Benefit</th></tr>
  <tr><td>Savings Bank (SB)</td><td>4.0%</td><td>—</td></tr>
  <tr><td>Recurring Deposit (RD)</td><td>6.7%</td><td>80C</td></tr>
  <tr><td>Time Deposit (TD) 2yr</td><td>7.0%</td><td>80C</td></tr>
  <tr><td>Monthly Income Scheme (MIS)</td><td>7.4%</td><td>—</td></tr>
  <tr><td>Senior Citizen (SCSS)</td><td>8.2%</td><td>80C</td></tr>
  <tr><td>National Savings Cert. (NSC)</td><td>7.7%</td><td>80C</td></tr>
  <tr><td>Kisan Vikas Patra (KVP)</td><td>7.5%</td><td>—</td></tr>
  <tr><td>Sukanya Samriddhi (SSA)</td><td>8.2%</td><td>80C</td></tr>
  <tr><td>Public Provident Fund (PPF)</td><td>7.1%</td><td>80C</td></tr>
</table>

<h2 class="section">Interview Questions</h2>
{qa("Why hardcode tariff data instead of fetching it from an API?",
    "India Post doesn't offer a public tariff API. The rates are published as PDF documents on indiapost.gov.in. Hardcoding the data (with the effective date clearly labeled) is the most reliable approach. When rates change, we update the data file and redeploy. An alternative would be scraping the India Post website, but that's fragile and legally questionable.")}
{qa("How do you handle GST calculation for postage?",
    "India Post charges 18% GST on postage. The calculator shows the breakdown: base postage, GST amount, and total. We round GST to 2 decimal places to avoid floating-point precision issues. The total is basePostage + gst. For example, ₹5 base + ₹0.90 GST = ₹5.90 total.")}

<div class="chapter-end">— End of Chapter 15 —</div>
'''

print("Chapters 11-15 defined.")

def chapter_16():
    return ch_header(16, "Real-Time Features — Pincode, Weather, Maps",
        "How DAK OS integrates live data from free APIs to provide inline pincode search, weather, and maps without navigating to external sites.") + f'''

<p class="lead">The FindPostOffice component is a showcase of real-time data integration. When a user enters a PIN code, the system fetches post offices from the India Post API, geocodes the selected office, displays an OpenStreetMap, and fetches current weather — all inline, without navigating to any external site.</p>

<h2 class="section">The FindPostOffice Flow</h2>
{code("src/components/dakos/CitizenWorkspace.tsx", "TypeScript", '''
// Step 1: Search by PIN or name
const handleSearch = async () => {
  const res = await fetch(`/api/pincode?q=${encodeURIComponent(q)}`);
  const data = await res.json();
  if (data.status === "success") setPostOffices(data.postOffices);
};

// Step 2: Select a post office → geocode + weather
const handleSelectPostOffice = async (po) => {
  setSelected(po);
  // Build place query from post office details
  const placeQuery = `${po.name}, ${po.district}, ${po.state}, India`;
  // Geocode to get coordinates
  const geoRes = await fetch(`/api/geocode?q=${encodeURIComponent(placeQuery)}`);
  const geoData = await geoRes.json();
  if (geoData.location) {
    setGeo(geoData.location);
    // Fetch weather using coordinates
    const wRes = await fetch(`/api/weather?lat=${geoData.location.lat}&lon=${geoData.location.lon}`);
    const wData = await wRes.json();
    setWeather(wData.weather);
  }
};

// Step 3: Render inline map (OpenStreetMap iframe — free, no API key)
const mapSrc = geo
  ? `https://www.openstreetmap.org/export/embed.html?bbox=${geo.lon-0.02},${geo.lat-0.02},${geo.lon+0.02},${geo.lat+0.02}&marker=${geo.lat},${geo.lon}`
  : null;
''')}

<h2 class="section">Weather Widget</h2>
<p>When a post office is selected, the weather widget shows current temperature, feels-like, condition, humidity, wind, cloud cover, UV index, pressure, and daily high/low with sunrise/sunset times — all from Open-Meteo's free API.</p>

{code("src/components/dakos/CitizenWorkspace.tsx", "TypeScript/JSX", '''
{weather && (
  <div className="weather-widget">
    <div>Temp: {weather.temperature.toFixed(1)}°C</div>
    <div>Condition: {weather.weatherDescription}</div>
    <div>Feels like: {weather.apparentTemperature.toFixed(1)}°C</div>
    <div>Humidity: {weather.humidity}%</div>
    <div>Wind: {weather.windSpeed.toFixed(1)} km/h</div>
    {weather.daily && (
      <div>H: {weather.daily.maxTemp}°C · L: {weather.daily.minTemp}°C</div>
    )}
  </div>
)}
''')}

<h2 class="section">DAK AI Integration</h2>
<p>The external APIs are also wired into DAK AI. When a user asks "What post offices are under 560001?", the AI detects the 6-digit number, calls the India Post API, and presents the results with full details.</p>

{code("src/app/api/study-assistant/route.ts", "TypeScript", '''
// Detect 6-digit PIN in user message
const pinMatch = message.match(/\\b(\\d{6})\\b/);
if (pinMatch) {
  const pinResult = await lookupPincode(pinMatch[1]);
  if (pinResult.postOffices.length > 0) {
    externalApiContext += `=== LIVE PINCODE LOOKUP ===\\n`;
    externalApiContext += `PIN ${pinMatch[1]} has ${pinResult.postOffices.length} offices:\\n`;
    pinResult.postOffices.forEach((po, i) => {
      externalApiContext += `${i+1}. ${po.name} — ${po.district}, ${po.state}\\n`;
    });
  }
}
''')}

<h2 class="section">Interview Questions</h2>
{qa("Why use OpenStreetMap instead of Google Maps?",
    "Google Maps requires an API key, has usage limits (28,000 loads/month free, then $7 per 1,000), and requires a credit card. OpenStreetMap is 100% free, no API key, no limits. The embed uses openstreetmap.org/export/embed.html which renders an interactive map with a marker. For a government-adjacent app with potentially millions of users, the cost savings are significant. The trade-off is that OSM tiles are slightly less detailed in some areas.")}
{qa("How do you chain multiple API calls (pincode → geocode → weather)?",
    "Sequential async/await calls. First, fetch post offices by PIN. When user selects one, geocode the office address to get coordinates. Then use those coordinates to fetch weather. Each call is independent — if geocoding fails, the map just doesn't show, but the post office list still works. This graceful degradation is key to a resilient UI.")}

<div class="chapter-end">— End of Chapter 16 —</div>
'''

def chapter_17():
    return ch_header(17, "Deployment & DevOps — Vercel + GitHub",
        "How DAK OS is deployed, configured, and managed on Vercel with GitHub CI/CD.") + f'''

<p class="lead">Deployment is where the rubber meets the road. A great application that's hard to deploy will never reach users. DAK OS uses Vercel for zero-config deployment and GitHub for version control, creating a seamless CI/CD pipeline.</p>

<h2 class="section">Vercel Deployment</h2>
<p>Vercel is the deployment platform created by the team behind Next.js. It provides automatic deployments on git push, preview deployments for pull requests, global CDN distribution, and serverless function execution. DAK OS is deployed at dak-os.vercel.app.</p>

<p>The deployment process is fully automated: (1) Push code to GitHub main branch. (2) Vercel detects the push and starts building. (3) Next.js builds the standalone output. (4) Vercel deploys serverless functions for each API route and static pages for the frontend. (5) The global CDN distributes assets to edge locations worldwide.</p>

<h2 class="section">Environment Variables</h2>
<table class="data">
  <tr><th>Variable</th><th>Purpose</th><th>Required?</th></tr>
  <tr><td>ZAI_API_KEY</td><td>Z.ai API key for GLM-4.5 AI (Layer 1a)</td><td>Yes (for AI)</td></tr>
  <tr><td>OPENROUTER_API_KEY</td><td>OpenRouter free tier key (Layer 2)</td><td>Recommended</td></tr>
  <tr><td>DAKOS_ADMIN_PASSWORD_HASH</td><td>SHA-256 hash of admin password</td><td>Yes (for admin)</td></tr>
  <tr><td>DAKOS_ADMIN_MOBILE</td><td>Admin mobile for SMS OTP</td><td>Yes (for 2FA)</td></tr>
  <tr><td>DAKOS_ADMIN_EMAIL</td><td>Admin email for email OTP</td><td>Yes (for 2FA)</td></tr>
  <tr><td>EMAIL_USER</td><td>Gmail address for SMTP</td><td>Yes (for email OTP)</td></tr>
  <tr><td>EMAIL_APP_PASSWORD</td><td>Gmail App Password</td><td>Yes (for email OTP)</td></tr>
  <tr><td>MSG91_AUTH_KEY</td><td>MSG91 API key for SMS</td><td>Yes (for SMS OTP)</td></tr>
  <tr><td>DATABASE_URL</td><td>Prisma database connection</td><td>Yes</td></tr>
</table>

<h2 class="section">GitHub Repository</h2>
<p>The source code is hosted at <code class="inline">github.com/studyj1999-ai/DAK-OS</code>. Commits follow conventional commit format (feat:, fix:, docs:). The .gitignore file excludes node_modules, .next, .env, upload/, and knowledge/ directories.</p>

<h2 class="section">Interview Questions</h2>
{qa("Why Vercel instead of AWS or DigitalOcean?",
    "Vercel provides zero-config deployment for Next.js — no Docker, no server management, no SSL setup. It automatically handles: (1) Build optimization (tree-shaking, code splitting). (2) CDN distribution (global edge network). (3) Serverless function scaling. (4) Preview deployments for PRs. (5) HTTPS certificates. AWS/DigitalOcean require manual configuration of all these. For a solo developer or small team, Vercel's simplicity is worth the per-request cost.")}
{qa("How do you manage secrets (API keys) in a serverless deployment?",
    "Never commit secrets to git. Use Vercel's Environment Variables dashboard (Settings → Environment Variables). Variables are encrypted at rest and injected at runtime. They're available as process.env.VARIABLE_NAME in serverless functions. For local development, use a .env file (gitignored). The .env.example file documents all required variables without containing actual values.")}

<div class="chapter-end">— End of Chapter 17 —</div>
'''

def chapter_18():
    return ch_header(18, "Performance, Caching & Optimization",
        "How DAK OS stays fast despite rich functionality — caching strategies, code splitting, and serverless optimization.") + f'''

<p class="lead">Performance is a feature. A slow application loses users, regardless of how good its functionality is. DAK OS uses multiple optimization strategies to deliver sub-second response times.</p>

<h2 class="section">Multi-Level Caching</h2>
<table class="data">
  <tr><th>Layer</th><th>Cache Duration</th><th>Mechanism</th></tr>
  <tr><td>Pincode (India Post API)</td><td>24 hours</td><td>Next.js fetch revalidation</td></tr>
  <tr><td>Weather (Open-Meteo)</td><td>10 minutes</td><td>Next.js fetch revalidation</td></tr>
  <tr><td>Geocoding (Nominatim)</td><td>1 hour</td><td>Next.js fetch revalidation</td></tr>
  <tr><td>Holidays (Nager.Date)</td><td>24 hours</td><td>Next.js fetch revalidation</td></tr>
  <tr><td>IFSC (Razorpay)</td><td>24 hours</td><td>Next.js fetch revalidation</td></tr>
  <tr><td>Knowledge Layer</td><td>Persistent</td><td>File-based storage</td></tr>
  <tr><td>Prisma Client</td><td>Singleton</td><td>globalThis cache</td></tr>
</table>

<h2 class="section">Code Splitting</h2>
<p>Next.js automatically code-splits each page and API route. Heavy components like Calculus Lab and Boutique Landing are loaded dynamically:</p>
{code("src/app/page.tsx", "TypeScript", '''
// Dynamic import — only loaded when needed
const CalculusLab = dynamic(() => import("@/components/dakos/CalculusLab"));
const BoutiqueLanding = dynamic(() => import("@/components/dakos/BoutiqueLanding"));
''')}

<h2 class="section">Standalone Output</h2>
<p>The <code class="inline">output: "standalone"</code> setting in next.config.ts produces a minimal build that includes only the files needed for production. This reduces cold start times on Vercel serverless functions by 30-50%.</p>

<h2 class="section">Interview Questions</h2>
{qa("What is stale-while-revalidate caching?",
    "Stale-while-revalidate (SWR) is a caching strategy where: (1) On first request, data is fetched and cached. (2) On subsequent requests within the cache duration, cached data is returned immediately (fast). (3) After cache expires, the next request returns stale data immediately while fetching fresh data in the background. (4) The next request after the background fetch gets fresh data. This ensures users never wait for data that's already been fetched, while keeping data reasonably fresh. Next.js implements SWR via next: { revalidate: seconds }.")}

<div class="chapter-end">— End of Chapter 18 —</div>
'''

def chapter_19():
    return ch_header(19, "Interview Q&A Master Collection",
        "The most important interview questions across all chapters — a quick-reference guide for technical interviews.") + f'''

<p class="lead">This chapter collects the most critical interview questions from all chapters, organized by topic. Each question has a concise answer that demonstrates deep understanding of the DAK OS architecture.</p>

<h2 class="section">Architecture & Design</h2>
{qa("What is the core architectural philosophy of DAK OS?",
    "Never fail, always cite, zero-cost. The 3-layer AI fallback ensures every query gets a response. All AI responses are grounded in retrieved context with source citations. All 6 external APIs are free with no keys.")}
{qa("Why a mode-driven architecture?",
    "Modes mirror how users think — 'I'm studying' (Academy), not 'I need the PYQ page.' Each mode is a curated workspace with only relevant features, reducing cognitive load.")}
{qa("How does DAK OS handle the trade-off between rich functionality and performance?",
    "React Server Components reduce JS bundle. Dynamic imports for heavy components. Multi-level caching (pincode 24h, weather 10min). Standalone output for fast cold starts.")}

<h2 class="section">Next.js & TypeScript</h2>
{qa("What's the difference between App Router and Pages Router?",
    "App Router uses app/ directory with nested folders for routes, supports React Server Components, layouts that don't re-render, and streaming. Pages Router uses pages/ directory, legacy.")}
{qa("When to use 'use client'?",
    "When you need useState, useEffect, event handlers, browser APIs (localStorage), or React context. Default is Server Component.")}
{qa("type vs interface in TypeScript?",
    "interface: declaration merging, preferred for object shapes. type: unions, intersections, conditional types, preferred for complex types.")}

<h2 class="section">AI & RAG</h2>
{qa("Why does the ZAI SDK not work on Vercel?",
    "The SDK reads from .z-ai-config file, which can't exist on Vercel's read-only filesystem. Solution: call Z.ai REST API directly with fetch() using ZAI_API_KEY env var.")}
{qa("What is RAG and why is it important?",
    "RAG retrieves relevant documents before generating AI responses, grounding the AI in verified source material. This reduces hallucinations and enables source citations.")}
{qa("How does the 3-layer fallback chain work?",
    "Layer 1a: ZAI direct REST → Layer 1b: ZAI SDK → Layer 2: OpenRouter (Llama 3.1) → Layer 3: Knowledge layer (no AI). Each layer returns null on failure, triggering the next. The system NEVER returns null to the user.")}

<h2 class="section">External APIs & Data</h2>
{qa("Why are all external APIs free with no keys?",
    "Zero operating cost, no key management, reliability through diversity. India Post API, Open-Meteo, Nominatim, Nager.Date, Razorpay IFSC, Frankfurter — all free.")}
{qa("How does Next.js fetch revalidation work?",
    "Setting next: { revalidate: 600 } caches the response for 600 seconds. Uses stale-while-revalidate pattern — returns cached data immediately, fetches fresh data in background after expiry.")}

<h2 class="section">Security</h2>
{qa("How does the 2FA authentication work?",
    "Step 1: Password verification (SHA-256 with double salt). Step 2: OTP generation (6-digit) delivered via Gmail SMTP (email) and MSG91 (SMS), valid 5 minutes, max 3 attempts. Step 3: OTP verification → HMAC-SHA256 session token with 1-hour expiry.")}
{qa("What is a timing attack and how do you prevent it?",
    "Timing attacks exploit different comparison times for matching vs non-matching strings. Prevent with crypto.timingSafeEqual() which always takes the same time regardless of match length.")}

<h2 class="section">Deployment</h2>
{qa("Why Vercel over AWS?",
    "Zero-config for Next.js, automatic CDN, serverless scaling, preview deployments, HTTPS. No Docker or server management needed. Worth the per-request cost for solo/small teams.")}
{qa("How do you manage secrets?",
    "Vercel Environment Variables dashboard (encrypted at rest). Never commit to git. .env.example documents required vars. .env (gitignored) for local dev.")}

<div class="chapter-end">— End of Chapter 19 —</div>
'''

def chapter_20():
    return ch_header(20, "Future Roadmap — What Comes Next",
        "The planned evolution of DAK OS: WebSocket real-time, PWA, mobile app, semantic search, voice AI, and CBS/CEPT integration.") + f'''

<p class="lead">DAK OS is a living project. This chapter outlines the planned enhancements that will take it from a web application to a complete postal intelligence platform.</p>

<h2 class="section">Real-Time Communication (WebSocket/Socket.io)</h2>
<p>Planned: Live collaboration between postal staff using WebSocket/Socket.io. Real-time tracking updates that push to the client without page refresh. A mini-service architecture where the WebSocket server runs on a separate port, with the frontend connecting via the Caddy gateway.</p>

<h2 class="section">Progressive Web App (PWA)</h2>
<p>Planned: Service worker configuration for offline access to critical features (pincode search, postage calculator). Push notifications for recruitment alerts and circular updates. Home screen installation on mobile devices for app-like experience.</p>

<h2 class="section">Mobile Application (React Native/Expo)</h2>
<p>Planned: A dedicated mobile app for field staff (postmen, mail guards) who need native device integration — camera for document scanning, GPS for route optimization, offline storage for delivery confirmation.</p>

<h2 class="section">Semantic Search with Embeddings</h2>
<p>Planned: Replace keyword-based search with semantic search using vector embeddings. This enables more accurate retrieval — a query about "parcel weight limits" would find the relevant rule even if the document says "maximum weight of inland parcels."</p>

<h2 class="section">Function Calling (AI Actions)</h2>
<p>Planned: Extend DAK AI with function calling capabilities — opening accounts, filing complaints, scheduling pickups — rather than just answering questions. The AI would call API endpoints directly to perform actions on behalf of the user.</p>

<h2 class="section">Voice Input/Output</h2>
<p>Planned: Integration with Z.ai ASR (Automatic Speech Recognition) and TTS (Text-to-Speech) APIs for voice interaction. Users can speak their queries and hear the responses — critical for accessibility and users who prefer voice over text.</p>

<h2 class="section">CBS/CEPT Integration</h2>
<p>Planned: Integration with India Post's Core Banking Solution (CBS) and CEPT (Centre for Excellence in Postal Technology) systems for real-time account information, transaction capabilities, and seamless banking operations.</p>

<h2 class="section">Additional API Integrations</h2>
<p>Planned: India Post Track & Trace API for live article tracking, CPGRAMS complaint system API for integrated complaint management, and ePostOffice API for online postal service bookings.</p>

<div class="callout brand">
  <div class="callout-title">DAK OS — Built for India Post</div>
  <div class="callout-body">DAK OS represents a new generation of postal intelligence systems — combining AI, real-time data, and beautiful design to serve every stakeholder in the India Post ecosystem. From exam aspirants to counter staff to citizens, the platform delivers accurate, source-cited, always-available postal intelligence. The future roadmap will extend this vision with real-time collaboration, voice interaction, and deep integration with India Post's core systems.</div>
</div>

<div class="chapter-end">— End of Chapter 20 — End of Book —</div>
'''

# ═══════════════════════════════════════════════════════════════════════
# ASSEMBLY
# ═══════════════════════════════════════════════════════════════════════

def build_html():
    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DAK OS — The Complete Developer's Handbook</title>
<style>{CSS}</style>
</head>
<body>
{build_cover()}
<div class="main-content">
{build_toc()}
{chapter_01()}
{chapter_02()}
{chapter_03()}
{chapter_04()}
{chapter_05()}
{chapter_06()}
{chapter_07()}
{chapter_08()}
{chapter_09()}
{chapter_10()}
{chapter_11()}
{chapter_12()}
{chapter_13()}
{chapter_14()}
{chapter_15()}
{chapter_16()}
{chapter_17()}
{chapter_18()}
{chapter_19()}
{chapter_20()}
</div>
</body>
</html>'''
    return html

if __name__ == "__main__":
    html = build_html()
    with open(OUTPUT_HTML, "w", encoding="utf-8") as f:
        f.write(html)
    size_kb = os.path.getsize(OUTPUT_HTML) / 1024
    print(f"✓ HTML generated: {OUTPUT_HTML} ({size_kb:.1f} KB)")
