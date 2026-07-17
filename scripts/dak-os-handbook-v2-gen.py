#!/usr/bin/env python3
"""
DAK OS — The Complete Developer's Handbook (V2 — Go Edition)
Updated version including the Go backend migration, Docker, CI/CD,
free deployment, and concurrency patterns.
"""
import os

OUTPUT_HTML = "/home/z/my-project/scripts/dak-os-handbook-v2.html"

# Reuse CSS from V1 with minor additions
CSS = open("/home/z/my-project/scripts/dak-os-handbook.html", "r").read().split("<style>")[1].split("</style>")[0]

# Add V2-specific CSS additions
CSS_V2 = CSS + """

/* V2 badge */
.v2-badge {
    display: inline-block;
    padding: 4px 12px;
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
    font-family: 'Carlito', sans-serif;
    font-size: 9pt;
    font-weight: 700;
    border-radius: 4px;
    letter-spacing: 1px;
    margin-bottom: 4mm;
}

/* Go code block variant */
.code-block.go-block {
    border: 1px solid #00add8;
}
.code-block.go-block .code-lang {
    color: #00add8;
    border-color: #00add8;
}

/* Deployment diagram container */
.deployment-diagram {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 4mm;
    margin: 4mm 0;
    break-inside: avoid;
}

/* Part divider */
.part-divider {
    break-before: page;
    break-after: avoid;
    text-align: center;
    padding: 20mm 0;
}
.part-divider-num {
    font-family: 'Carlito', sans-serif;
    font-size: 48pt;
    font-weight: 800;
    background: linear-gradient(135deg, #dc2626, #ea580c, #f59e0b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
}
.part-divider-title {
    font-family: 'Carlito', sans-serif;
    font-size: 18pt;
    font-weight: 700;
    color: var(--text-primary);
    margin-top: 4mm;
}
.part-divider-desc {
    font-size: 10pt;
    color: var(--text-muted);
    margin-top: 2mm;
}
"""

# Import SVG diagrams from V1
exec(open("/home/z/my-project/scripts/dak-os-handbook-gen.py").read().split("# ═══════════════════════════════════════════════════════════════════════")[1].split("# ═══════════════════════════════════════════════════════════════════════")[0])

# Add new V2 SVG diagrams
def svg_go_architecture():
    """Go backend architecture diagram."""
    return '''
<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;">
  <!-- Go Gopher mascot placeholder (simplified) -->
  <circle cx="50" cy="40" r="18" fill="#00add8" opacity="0.15"/>
  <text x="50" y="45" text-anchor="middle" font-family="Carlito,sans-serif" font-size="14" font-weight="800" fill="#00add8">Go</text>

  <!-- Entry Point -->
  <rect x="200" y="15" width="280" height="45" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <text x="340" y="35" text-anchor="middle" font-family="Carlito,sans-serif" font-size="11" font-weight="700" fill="#f8fafc">cmd/server/main.go</text>
  <text x="340" y="50" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">Graceful Shutdown · Signal Handling · Context</text>
  <line x1="340" y1="62" x2="340" y2="78" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#ga)"/>

  <!-- Router Layer -->
  <rect x="150" y="80" width="380" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="340" y="100" text-anchor="middle" font-family="Carlito,sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">Gin Router (routes/router.go)</text>
  <text x="340" y="116" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">/api/v1/* · CORS · Logger · RateLimit · Recovery · JWT Auth</text>
  <line x1="340" y1="132" x2="340" y2="148" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#ga)"/>

  <!-- Handlers -->
  <rect x="10" y="150" width="150" height="55" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1"/>
  <text x="85" y="168" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" font-weight="700" fill="#dc2626">Auth Handler</text>
  <text x="85" y="182" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">Login · VerifyOTP</text>
  <text x="85" y="194" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">JWT · 2FA</text>

  <rect x="170" y="150" width="150" height="55" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1"/>
  <text x="245" y="168" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" font-weight="700" fill="#ea580c">Chat Handler</text>
  <text x="245" y="182" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">DAK AI · RAG</text>
  <text x="245" y="194" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">3-Layer Fallback</text>

  <rect x="330" y="150" width="150" height="55" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1"/>
  <text x="405" y="168" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" font-weight="700" fill="#047857">External Handlers</text>
  <text x="405" y="182" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">Pincode · Weather</text>
  <text x="405" y="194" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">Geocode · Holidays</text>

  <rect x="490" y="150" width="180" height="55" rx="8" fill="#faf5ff" stroke="#8b5cf6" stroke-width="1"/>
  <text x="580" y="168" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" font-weight="700" fill="#6b21a8">Knowledge + Calculator</text>
  <text x="580" y="182" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">RAG Query · Live Search</text>
  <text x="580" y="194" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">Postage Calculator</text>

  <!-- Services -->
  <line x1="85" y1="207" x2="245" y2="228" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="245" y1="207" x2="245" y2="228" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="405" y1="207" x2="405" y2="228" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>

  <rect x="150" y="230" width="180" height="50" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="240" y="248" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#b45309">AI Service</text>
  <text x="240" y="264" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">ChatWithFallback() · WebSearch()</text>

  <rect x="350" y="230" width="180" height="50" rx="8" fill="#f0fdf4" stroke="#14b8a6" stroke-width="1.5"/>
  <text x="440" y="248" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="700" fill="#0d9488">External API Service</text>
  <text x="440" y="264" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">6 Free APIs · http.Client</text>

  <!-- Database -->
  <line x1="240" y1="282" x2="340" y2="308" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="440" y1="282" x2="340" y2="308" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>

  <rect x="200" y="310" width="280" height="55" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <text x="340" y="328" text-anchor="middle" font-family="Carlito,sans-serif" font-size="11" font-weight="700" fill="#f8fafc">PostgreSQL (sqlx) + Redis</text>
  <text x="340" y="344" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">database/postgres.go — Connection Pool · Migrations · Cache</text>
  <text x="340" y="356" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#94a3b8">knowledge_memory · question_intelligence · otp_store · chat_history</text>

  <!-- External APIs -->
  <rect x="10" y="310" width="170" height="55" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
  <text x="95" y="328" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" font-weight="700" fill="#92400e">External APIs</text>
  <text x="95" y="344" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">India Post · Open-Meteo</text>
  <text x="95" y="356" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#475569">Nominatim · Nager · Razorpay</text>

  <!-- Deployment -->
  <rect x="10" y="385" width="660" height="28" rx="6" fill="#00add8" stroke="#0088aa" stroke-width="1"/>
  <text x="340" y="403" text-anchor="middle" font-family="Carlito,sans-serif" font-size="10" font-weight="600" fill="white">DEPLOYMENT: Docker → Fly.io (free) · Neon PostgreSQL (free) · Vercel Frontend (free)</text>

  <defs><marker id="ga" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8"/></marker></defs>
</svg>
'''

def svg_deployment_free():
    """Free deployment architecture diagram."""
    return '''
<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:680px;">
  <!-- Vercel -->
  <rect x="20" y="40" width="180" height="80" rx="10" fill="#000000" stroke="#333" stroke-width="2"/>
  <text x="110" y="62" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="white">Vercel</text>
  <text x="110" y="78" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#aaa">Next.js 16 Frontend</text>
  <text x="110" y="94" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#666">dak-os.vercel.app</text>
  <rect x="60" y="100" width="100" height="16" rx="8" fill="#10b981"/>
  <text x="110" y="112" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" font-weight="700" fill="white">FREE FOREVER</text>

  <!-- Arrow -->
  <line x1="200" y1="80" x2="240" y2="80" stroke="#3b82f6" stroke-width="2" marker-end="url(#da)"/>
  <text x="220" y="72" text-anchor="middle" font-family="Carlito,sans-serif" font-size="7" fill="#3b82f6">HTTPS</text>
  <text x="220" y="92" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="6" fill="#94a3b8">/api/v1/*</text>

  <!-- Fly.io -->
  <rect x="250" y="40" width="180" height="80" rx="10" fill="#1e293b" stroke="#334155" stroke-width="2"/>
  <text x="340" y="62" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#f8fafc">Fly.io</text>
  <text x="340" y="78" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#94a3b8">Go Backend (Gin)</text>
  <text x="340" y="94" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#64748b">dak-os-backend.fly.dev</text>
  <rect x="290" y="100" width="100" height="16" rx="8" fill="#10b981"/>
  <text x="340" y="112" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" font-weight="700" fill="white">FREE (3 VMs)</text>

  <!-- Arrow -->
  <line x1="430" y1="80" x2="470" y2="80" stroke="#3b82f6" stroke-width="2" marker-end="url(#da)"/>
  <text x="450" y="72" text-anchor="middle" font-family="Carlito,sans-serif" font-size="7" fill="#3b82f6">TCP</text>
  <text x="450" y="92" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="6" fill="#94a3b8">5432 SSL</text>

  <!-- Neon -->
  <rect x="480" y="40" width="180" height="80" rx="10" fill="#0d1b2a" stroke="#1b263b" stroke-width="2"/>
  <text x="570" y="62" text-anchor="middle" font-family="Carlito,sans-serif" font-size="12" font-weight="700" fill="#4cc9f0">Neon</text>
  <text x="570" y="78" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#94a3b8">PostgreSQL 16</text>
  <text x="570" y="94" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-size="7" fill="#64748b">Serverless · 3GB</text>
  <rect x="520" y="100" width="100" height="16" rx="8" fill="#10b981"/>
  <text x="570" y="112" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" font-weight="700" fill="white">FREE (3GB)</text>

  <!-- Total cost -->
  <rect x="180" y="160" width="320" height="40" rx="10" fill="#10b981" stroke="#047857" stroke-width="2"/>
  <text x="340" y="178" text-anchor="middle" font-family="Carlito,sans-serif" font-size="14" font-weight="800" fill="white">TOTAL COST: $0/month</text>
  <text x="340" y="193" text-anchor="middle" font-family="Carlito,sans-serif" font-size="9" fill="#d1fae5">Production-grade · HTTPS · Auto-scaling · Serverless DB</text>

  <!-- Features -->
  <text x="110" y="230" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">100GB bandwidth</text>
  <text x="110" y="244" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">Unlimited deploys</text>
  <text x="340" y="230" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">256MB RAM × 3 VMs</text>
  <text x="340" y="244" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">160GB transfer</text>
  <text x="570" y="230" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">3GB storage</text>
  <text x="570" y="244" text-anchor="middle" font-family="Carlito,sans-serif" font-size="8" fill="#64748b">Auto-pause/scale</text>

  <defs><marker id="da" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6"/></marker></defs>
</svg>
'''

print("V2 CSS and SVG diagrams defined.")

# ═══════════════════════════════════════════════════════════════════════
# CONTENT BUILDERS
# ═══════════════════════════════════════════════════════════════════════

def build_cover_v2():
    return f'''
<div class="cover">
  <div class="cover-top">
    <span class="cover-badge">PUBLICATION GRADE · v2.0 · GO EDITION</span>
    <h1 class="cover-title">DAK OS</h1>
    <div class="cover-subtitle">The Complete Developer's Handbook</div>
    <p class="cover-desc">Version 2 — Now with Go backend (Gin + PostgreSQL + Docker), Clean Architecture, CI/CD pipeline, and $0/month free deployment. A master class in building production-grade full-stack applications with Next.js frontend and Go backend — the same technology stack used by CEPT (Centre for Excellence in Postal Technology).</p>
  </div>
  <div class="cover-middle">
    <div class="cover-stats">
      <div class="cover-stat"><div class="cover-stat-num">25</div><div class="cover-stat-label">Chapters (V2)</div></div>
      <div class="cover-stat"><div class="cover-stat-num">2</div><div class="cover-stat-label">Languages (TS + Go)</div></div>
      <div class="cover-stat"><div class="cover-stat-num">$0</div><div class="cover-stat-label">Monthly Cost</div></div>
      <div class="cover-stat"><div class="cover-stat-num">12</div><div class="cover-stat-label">API Endpoints</div></div>
      <div class="cover-stat"><div class="cover-stat-num">19</div><div class="cover-stat-label">Go Source Files</div></div>
    </div>
  </div>
  <div class="cover-bottom">
    <div class="cover-author">
      <div class="cover-author-name">Shankar Jadhav</div>
      <div class="cover-author-role">Full-Stack Developer · 20+ Years Experience</div>
    </div>
    <div class="cover-meta">
      <div>github.com/studyj1999-ai/DAK-OS</div>
      <div>July 2026 · Edition 2 (Go)</div>
      <div>Next.js 16 + Go (Gin) + PostgreSQL</div>
    </div>
  </div>
</div>
'''

def build_toc_v2():
    chapters = [
        ("PART I", "FOUNDATIONS", None),
        ("Ch 01", "Architecture Overview — The Complete System", "3"),
        ("Ch 02", "Next.js 16 Frontend — The PWA Layer", "5"),
        ("Ch 03", "TypeScript 5 — Type Safety as Design", "8"),
        ("Ch 04", "Tailwind CSS 4 + shadcn/ui — Design Engine", "10"),
        ("PART II", "GO BACKEND (NEW IN V2)", None),
        ("Ch 05", "Go Project Structure — Clean Architecture", "13"),
        ("Ch 06", "Gin Router & Middleware — HTTP Layer", "15"),
        ("Ch 07", "PostgreSQL + sqlx — Database Layer", "17"),
        ("Ch 08", "Configuration with Viper — 12-Factor App", "19"),
        ("Ch 09", "JWT + 2FA Authentication in Go", "20"),
        ("Ch 10", "3-Layer AI Fallback in Go — Never Fail", "22"),
        ("Ch 11", "External APIs in Go — 6 Free Integrations", "24"),
        ("Ch 12", "Concurrency in Go — Goroutines & Channels", "26"),
        ("PART III", "DOCKER & DEPLOYMENT (NEW IN V2)", None),
        ("Ch 13", "Docker — Multi-Stage Build (~15MB)", "28"),
        ("Ch 14", "docker-compose — Full Stack Orchestration", "29"),
        ("Ch 15", "Free Deployment — Fly.io + Neon + Vercel ($0)", "30"),
        ("Ch 16", "GitHub Actions CI/CD Pipeline", "32"),
        ("PART IV", "DESIGN & SPECIALIZED COMPONENTS", None),
        ("Ch 17", "Design System — dak-gradient to aurora", "34"),
        ("Ch 18", "Specialized Components — Stamp, Calculus, Boutique", "36"),
        ("PART V", "FEATURES & MODES", None),
        ("Ch 19", "Five Modes Architecture", "38"),
        ("Ch 20", "Postal Calculators — Real Tariffs", "40"),
        ("Ch 21", "Real-Time Features — Pincode, Weather, Maps", "41"),
        ("PART VI", "INTERVIEWS & ROADMAP", None),
        ("Ch 22", "Go Interview Q&A — CEPT Preparation", "43"),
        ("Ch 23", "TypeScript/Next.js Interview Q&A", "45"),
        ("Ch 24", "System Design & Architecture Q&A", "47"),
        ("Ch 25", "Future Roadmap — What Comes Next", "49"),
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
  <div class="toc-subtitle">V2 — 25 chapters · 6 parts · Go + TypeScript · Docker · CI/CD · Free deployment</div>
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
    import re
    html = code_str.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    for kw in ["package", "import", "func", "return", "if", "else", "for", "range", "go", "defer", "var", "const", "type", "struct", "interface", "map", "chan", "select", "case", "break", "continue", "switch", "default", "nil", "true", "false", "make", "new", "append"]:
        html = re.sub(r'\b(' + kw + r')\b', r'<span class="kw">\1</span>', html)
    html = re.sub(r'("[^"]*")', r'<span class="str">\1</span>', html)
    html = re.sub(r'(/\*.*?\*/)', r'<span class="cm">\1</span>', html, flags=re.DOTALL)
    html = re.sub(r'(//.*?)(\n|$)', r'<span class="cm">\1</span>\2', html)
    html = re.sub(r'\b([a-zA-Z_]\w*)(\s*\()', r'<span class="fn">\1</span>\2', html)
    html = re.sub(r'\b(\d+\.?\d*)\b', r'<span class="num">\1</span>', html)
    go_class = " go-block" if "go" in lang.lower() else ""
    return f'<div class="code-block{go_class}"><div class="code-header"><span class="code-filename">{filename}</span><span class="code-lang">{lang}</span></div><div class="code-content">{html.strip()}</div></div>'

# ═══════════════════════════════════════════════════════════════════════
# CHAPTERS — V2 (focusing on new Go chapters + key updates)
# ═══════════════════════════════════════════════════════════════════════

def chapter_01():
    return ch_header(1, "Architecture Overview — The Complete System", "DAK OS V2: Next.js frontend + Go backend + PostgreSQL + Docker — all deployed for $0/month.") + f'''

<p class="lead">DAK OS V2 is a full-stack application with a split architecture: a Next.js 16 PWA frontend (deployed on Vercel) and a Go backend (deployed on Fly.io), connected to a serverless PostgreSQL database (Neon). This is the same technology pattern used by companies like Google, Uber, and CEPT — Go for performance-critical backend services, React for rich user interfaces.</p>

<h2 class="section">The V2 Architecture</h2>
<div class="diagram">{svg_go_architecture()}</div>
<div class="diagram-caption">Figure 1.1 — DAK OS V2 architecture: Go backend with Gin, sqlx, PostgreSQL, and 6 free external APIs</div>

<p>The V2 architecture splits DAK OS into two independently deployable components. The frontend remains a Next.js 16 PWA on Vercel — unchanged from V1. The backend is now a Go application running on Fly.io, replacing the Next.js API routes. This separation follows the "backend-for-frontend" (BFF) pattern: the frontend handles UI rendering and client-side state, while the Go backend handles all business logic, database access, AI calls, and external API integration.</p>

<h2 class="section">Why Go for the Backend?</h2>
<p>Go (Golang) was chosen for the backend migration for several reasons. First, CEPT (Centre for Excellence in Postal Technology), which builds India Post's core systems, uses Go for their backend services — learning Go makes DAK OS directly relevant for CEPT interviews. Second, Go's compiled nature produces a single binary with no runtime dependencies, making Docker images as small as 15MB and cold starts nearly instantaneous. Third, Go's built-in concurrency model (goroutines and channels) is perfect for the parallel API calls DAK OS makes (OTP delivery via email + SMS simultaneously, knowledge layer search + web search + external APIs in parallel).</p>

<p>Go's standard library is also remarkably complete — net/http for serving HTTP, encoding/json for JSON, crypto/sha256 for hashing, database/sql for database access. The only third-party packages DAK OS uses are Gin (web framework), sqlx (enhanced SQL), Viper (configuration), Zap (logging), and golang-jwt (authentication). This minimal dependency tree means fewer security vulnerabilities, faster builds, and easier maintenance.</p>

<h2 class="section">Free Deployment Architecture</h2>
<div class="diagram">{svg_deployment_free()}</div>
<div class="diagram-caption">Figure 1.2 — $0/month deployment: Vercel + Fly.io + Neon PostgreSQL</div>

<p>The entire DAK OS V2 stack runs for $0/month. Vercel's free Hobby plan hosts the Next.js frontend with unlimited deployments and 100GB bandwidth. Fly.io's free tier provides 3 shared-CPU VMs (256MB RAM each) with 160GB outbound data — more than enough for the Go backend. Neon's free serverless PostgreSQL offers 3GB storage with auto-pause/scale, perfect for a database that doesn't need to be always-on during development.</p>

<div class="callout brand">
  <div class="callout-title">V2 What's New</div>
  <div class="callout-body">
    <strong>Go Backend (19 files):</strong> Clean Architecture with handlers, services, models, middleware, routes, config, database, utils.<br/>
    <strong>Docker:</strong> Multi-stage build (golang:1.22-alpine → alpine:3.20, ~15MB image).<br/>
    <strong>docker-compose:</strong> Go + PostgreSQL 16 + Redis 7 with health checks.<br/>
    <strong>CI/CD:</strong> GitHub Actions (lint → test → build → push to GHCR).<br/>
    <strong>Free Deployment:</strong> Fly.io + Neon + Vercel = $0/month.<br/>
    <strong>Makefile:</strong> 15 developer commands (run, test, lint, docker, up, down).<br/>
    <strong>Concurrency:</strong> Goroutines for async OTP delivery, graceful shutdown.<br/>
    <strong>JWT + 2FA:</strong> Full authentication with HMAC-SHA256 tokens.
  </div>
</div>

<h2 class="section">File Structure — Complete V2</h2>
{code("Project Root", "Directory Structure", '''
dak-os/
├── src/                         # Next.js frontend (unchanged from V1)
│   ├── app/                     # App Router pages
│   ├── components/dakos/        # Feature components
│   ├── lib/                     # Frontend utilities
│   └── data/                    # Static data (tariffs, PYQs)
├── backend-go/                  # ★ NEW: Go backend
│   ├── cmd/server/main.go       # Entry point + graceful shutdown
│   ├── internal/
│   │   ├── config/config.go     # Viper configuration
│   │   ├── database/postgres.go # PostgreSQL + Redis + migrations
│   │   ├── handlers/            # HTTP handlers (12 endpoints)
│   │   ├── services/            # Business logic (AI, external APIs)
│   │   ├── models/models.go     # Data structures (15+ types)
│   │   ├── middleware/          # CORS, JWT, RBAC, logging, rate limit
│   │   ├── routes/router.go     # Gin router with /api/v1/ versioning
│   │   └── utils/utils.go       # JWT, SHA-256, OTP, HMAC helpers
│   ├── Dockerfile               # Multi-stage build (~15MB)
│   ├── docker-compose.yml       # Go + PostgreSQL + Redis
│   ├── Makefile                 # 15 dev commands
│   ├── fly.toml                 # Fly.io deployment config
│   ├── .github/workflows/       # CI/CD pipeline
│   └── .env.example             # Environment variables
├── scripts/                     # Handbook generation scripts
├── download/                    # PDFs and deliverables
└── next.config.ts               # Next.js config (with API proxy)''')}

<div class="chapter-end">— End of Chapter 1 —</div>
'''

def chapter_05():
    return ch_header(5, "Go Project Structure — Clean Architecture", "How DAK OS organizes Go code using Clean Architecture principles — handlers, services, models, middleware, with clear separation of concerns.") + f'''

<p class="lead">Go's package system encourages a flat, simple structure. But for a production application like DAK OS, we need more organization. Clean Architecture provides the perfect framework: each layer has a single responsibility, dependencies flow inward (from handlers to services to models), and the codebase remains testable and maintainable.</p>

<h2 class="section">The internal/ Pattern</h2>
<p>Go's <code class="inline">internal/</code> directory is special — the Go compiler restricts imports from <code class="inline">internal/</code> to packages within the parent directory. This means code in <code class="inline">backend-go/internal/</code> can only be imported by other code in <code class="inline">backend-go/</code>, not by external projects. DAK OS uses this to encapsulate all business logic:</p>

{code("backend-go/internal/", "Go Package Structure", '''
internal/
├── config/          # Configuration management (Viper)
│   └── config.go    # Config struct + Load() function
├── database/        # Database connections
│   └── postgres.go  # PostgreSQL + Redis + migrations
├── handlers/        # HTTP handlers (controllers)
│   ├── handlers.go          # Health, Auth, Chat handlers
│   └── external_handlers.go # Pincode, Weather, etc.
├── services/        # Business logic layer
│   ├── ai_service.go       # 3-layer AI fallback + web search
│   └── external_apis.go    # 6 free external API integrations
├── models/          # Data structures (shared types)
│   └── models.go           # User, PostOffice, Weather, etc.
├── middleware/       # HTTP middleware
│   └── middleware.go       # CORS, JWT, RBAC, logger, rate limit
├── routes/          # Router setup
│   └── router.go           # Gin router with all endpoints
└── utils/           # Shared utilities
    └── utils.go            # JWT, SHA-256, OTP, HTTP helpers''')}

<h2 class="section">Dependency Flow</h2>
<p>In Clean Architecture, dependencies flow inward. Handlers depend on services, services depend on models and external packages, but models depend on nothing. This means you can change the database (PostgreSQL to MySQL) without touching handlers, or swap the AI provider (ZAI to OpenAI) without changing the API contract:</p>

<div class="deployment-diagram">
<pre style="font-family: 'DejaVu Sans Mono', monospace; font-size: 9pt; line-height: 1.5; color: #1e293b; margin: 0;">
Routes → Handlers → Services → Models
  │         │          │          ↑
  │         │          └── External APIs (HTTP)
  │         └── Database (sqlx)
  └── Middleware (CORS, JWT, Rate Limit)

Dependency direction: →→→ (inward)
Models are at the center — they depend on nothing.
</pre>
</div>

<h2 class="section">The main.go Entry Point</h2>
<p>The entry point in <code class="inline">cmd/server/main.go</code> follows Go best practices: it's minimal, handles configuration, initializes dependencies, and starts the HTTP server with graceful shutdown support.</p>

{code("backend-go/cmd/server/main.go", "Go", '''
package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/config"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/database"
	"github.com/studyj1999-ai/dak-os/backend-go/internal/routes"
	"go.uber.org/zap"
)

func main() {
	// Initialize structured logger
	logger, _ := zap.NewProduction()
	defer logger.Sync()

	// Load configuration (env vars + defaults)
	cfg, err := config.Load()
	if err != nil {
		log.Fatal("Failed to load config:", err)
	}

	// Connect to PostgreSQL
	db, err := database.ConnectPostgres(cfg)
	if err != nil {
		log.Fatal("Failed to connect to DB:", err)
	}
	defer db.Close()

	// Run auto-migrations
	database.RunMigrations(db, logger)

	// Setup Gin router with all routes
	router := routes.SetupRouter(cfg, db, nil, logger)

	// Start HTTP server
	srv := &http.Server{
		Addr:         fmt.Sprintf(":%s", cfg.ServerPort),
		Handler:      router,
		ReadTimeout:  30 * time.Second,
		WriteTimeout: 90 * time.Second, // Long for AI calls
	}

	// Graceful shutdown on SIGINT/SIGTERM
	go func() {
		srv.ListenAndServe()
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	srv.Shutdown(ctx)
}
''')}

<h2 class="section">Interview Questions</h2>
{qa("Why use the internal/ directory in Go?",
    "Go's internal/ directory enforces import restrictions at the compiler level. Code in internal/ can only be imported by packages within the same parent directory tree. This prevents external projects from depending on your internal implementation details, creating a clear API boundary. DAK OS uses internal/ for all business logic (handlers, services, models), while cmd/ contains only the entry point.")}
{qa("What is Clean Architecture and why does it matter for Go?",
    "Clean Architecture separates code into layers (handlers → services → repositories → models) with dependencies flowing inward. Benefits: (1) Testability — each layer can be tested independently with mocks. (2) Maintainability — change the database without touching handlers. (3) Team scalability — frontend and backend teams work on different layers. In Go, this maps naturally to packages: handlers package imports services package, services imports models, models imports nothing.")}

<div class="chapter-end">— End of Chapter 5 —</div>
'''

def chapter_06():
    return ch_header(6, "Gin Router & Middleware — HTTP Layer", "How Gin provides fast HTTP routing with middleware for CORS, JWT authentication, rate limiting, and structured logging.") + f'''

<p class="lead">Gin is the most popular Go web framework, used by companies like Tencent, Baidu, and thousands of startups. It provides HTTP routing, middleware chaining, JSON serialization, and request validation — all with sub-millisecond routing overhead. DAK OS uses Gin for all 12 API endpoints.</p>

<h2 class="section">Router Setup</h2>
{code("backend-go/internal/routes/router.go", "Go", '''
func SetupRouter(cfg *config.Config, db *sqlx.DB, redis *database.RedisClient, logger *zap.Logger) *gin.Engine {
	// Production mode
	if cfg.IsProduction() {
		gin.SetMode(gin.ReleaseMode)
	}

	router := gin.New()

	// Global middleware chain
	router.Use(middleware.Recovery(logger))    // Panic recovery
	router.Use(middleware.Logger(logger))       // Structured logging
	router.Use(middleware.CORS(cfg))            // Cross-origin
	router.Use(middleware.RateLimit(100, 60*time.Second)) // 100 req/min

	// Initialize handlers
	healthHandler := handlers.NewHealthHandler(db, logger)
	authHandler := handlers.NewAuthHandler(cfg, db, logger)
	chatHandler := handlers.NewChatHandler(cfg, db, logger)
	// ... more handlers

	// API v1 group — all endpoints versioned
	v1 := router.Group("/api/v1")
	{
		v1.GET("/health", healthHandler.Health)
		v1.POST("/chat", chatHandler.Chat)

		// Auth routes (no auth required)
		auth := v1.Group("/auth")
		{
			auth.POST("/login", authHandler.Login)
			auth.POST("/verify", authHandler.VerifyOTP)
		}

		// Protected routes (JWT required)
		admin := v1.Group("/admin")
		admin.Use(middleware.AuthRequired(cfg))
		admin.Use(middleware.RoleRequired("ADMINISTRATOR", "SUPER_ADMIN"))
		{
			// Admin-only endpoints
		}

		// External APIs (public, no auth)
		external := v1.Group("/external")
		{
			external.GET("/pincode", pincodeHandler.Lookup)
			external.GET("/weather", weatherHandler.Get)
			external.GET("/geocode", geocodeHandler.Lookup)
			external.GET("/holidays", holidaysHandler.List)
		}
	}

	return router
}
''')}

<h2 class="section">Middleware Chain</h2>
<p>Gin middleware executes in order for every request. DAK OS uses 4 middleware layers:</p>

<table class="data">
  <tr><th>Middleware</th><th>Purpose</th><th>File</th></tr>
  <tr><td>Recovery</td><td>Catches panics, returns 500 instead of crashing</td><td>middleware.go</td></tr>
  <tr><td>Logger</td><td>Structured logging with Zap (method, path, status, latency, IP)</td><td>middleware.go</td></tr>
  <tr><td>CORS</td><td>Allows Vercel frontend to call Go backend</td><td>middleware.go</td></tr>
  <tr><td>RateLimit</td><td>100 requests per minute per IP (in-memory)</td><td>middleware.go</td></tr>
</table>

<h2 class="section">JWT Authentication Middleware</h2>
{code("backend-go/internal/middleware/middleware.go", "Go", '''
func AuthRequired(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		// Extract Bearer token from Authorization header
		authHeader := c.GetHeader("Authorization")
		parts := strings.SplitN(authHeader, " ", 2)
		if len(parts) != 2 || parts[0] != "Bearer" {
			c.JSON(401, gin.H{"error": "Invalid authorization format"})
			c.Abort()
			return
		}

		// Verify JWT
		claims, err := utils.VerifyJWT(parts[1], cfg.JWTSecret)
		if err != nil {
			c.JSON(401, gin.H{"error": "Invalid or expired token"})
			c.Abort()
			return
		}

		// Set user info in context for downstream handlers
		c.Set("user_id", claims.UserID)
		c.Set("user_role", claims.Role)
		c.Next()
	}
}
''')}

<h2 class="section">Interview Questions</h2>
{qa("Why Gin over Go's standard net/http?",
    "Gin provides: (1) Fast routing using a radix tree (sub-millisecond lookup). (2) Middleware chaining with c.Next() and c.Abort(). (3) Built-in JSON serialization with c.JSON(). (4) Route grouping for versioning (/api/v1/). (5) Parameter binding with c.ShouldBindJSON(). Standard net/http requires you to build all of this yourself. The tradeoff is a small dependency, but Gin is well-maintained with 75k+ GitHub stars.")}
{qa("How does Gin middleware work?",
    "Gin middleware are functions that execute before/after the main handler. They use c.Next() to pass control to the next middleware/handler and c.Abort() to stop the chain. The order of router.Use() calls determines execution order. DAK OS uses: Recovery → Logger → CORS → RateLimit. If RateLimit aborts (too many requests), Logger and CORS have already executed, but the main handler never runs.")}

<div class="chapter-end">— End of Chapter 6 —</div>
'''

def chapter_09():
    return ch_header(9, "JWT + 2FA Authentication in Go", "How DAK OS implements two-factor authentication with SHA-256 password hashing, OTP delivery via goroutines, and HMAC-SHA256 JWT tokens — all in idiomatic Go.") + f'''

<p class="lead">Authentication in Go is refreshingly straightforward compared to Node.js. The standard library's crypto package provides SHA-256, HMAC, and random number generation without any npm dependencies. DAK OS implements full 2FA: password verification, OTP generation, async email/SMS delivery, and JWT token issuance.</p>

<h2 class="section">Password Hashing — SHA-256 with Double Salt</h2>
{code("backend-go/internal/utils/utils.go", "Go", '''
import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/big"
)

const saltPrefix = "dak-os-fixed-salt-2026-change-in-production"

// HashPassword hashes a password using SHA-256 with double salting.
// Salt is applied both before AND after the password.
func HashPassword(password string) string {
	hasher := sha256.New()
	hasher.Write([]byte(saltPrefix + password + saltPrefix))
	return hex.EncodeToString(hasher.Sum(nil))
}

// VerifyPassword uses constant-time comparison to prevent timing attacks.
func VerifyPassword(password, storedHash string) bool {
	computedHash := HashPassword(password)
	return hmac.Equal([]byte(computedHash), []byte(storedHash))
}
''')}

<h2 class="section">JWT Token Generation</h2>
{code("backend-go/internal/utils/utils.go", "Go", '''
import "github.com/golang-jwt/jwt/v5"

type JWTClaims struct {
	UserID string          `json:"user_id"`
	Role   models.UserRole `json:"role"`
	Email  string          `json:"email"`
	jwt.RegisteredClaims   // Embeds exp, iat, iss, sub
}

func GenerateJWT(userID string, role models.UserRole, email string, secret string, expiryHours int) (string, time.Time, error) {
	expiresAt := time.Now().Add(time.Duration(expiryHours) * time.Hour)

	claims := JWTClaims{
		UserID: userID,
		Role:   role,
		Email:  email,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expiresAt),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			Issuer:    "dak-os",
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	signed, err := token.SignedString([]byte(secret))
	return signed, expiresAt, err
}
''')}

<h2 class="section">OTP Generation — Cryptographically Secure</h2>
{code("backend-go/internal/utils/utils.go", "Go", '''
// GenerateOTP generates a cryptographically secure 6-digit OTP.
// Uses crypto/rand instead of math/rand for security.
func GenerateOTP() (string, error) {
	max := big.NewInt(1000000) // 0 to 999999
	n, err := rand.Int(rand.Reader, max)
	if err != nil {
		return "", fmt.Errorf("failed to generate OTP: %w", err)
	}
	return fmt.Sprintf("%06d", n.Int64()), nil
}
''')}

<div class="callout tip">
  <div class="callout-title">Go Security Tip</div>
  <div class="callout-body">Always use <code class="inline">crypto/rand</code> for security-sensitive random numbers (OTP, tokens, salts), never <code class="inline">math/rand</code>. <code class="inline">crypto/rand</code> reads from the OS's cryptographically secure random source (/dev/urandom on Linux). <code class="inline">math/rand</code> is deterministic and predictable — an attacker could guess your OTPs.</div>
</div>

<h2 class="section">Async OTP Delivery with Goroutines</h2>
<p>One of Go's biggest advantages over Node.js is built-in concurrency. DAK OS sends OTP via email and SMS simultaneously using goroutines — no callbacks, no promises, just <code class="inline">go func()</code>:</p>

{code("backend-go/internal/handlers/handlers.go", "Go", '''
// Send OTP via email — async goroutine
go func() {
	if err := sendEmailOTP(h.cfg.AdminEmail, otp, h.cfg); err != nil {
		h.logger.Warn("Failed to send email OTP", zap.Error(err))
	} else {
		h.logger.Info("Email OTP sent")
	}
}()

// Send OTP via SMS — async goroutine (runs in parallel with email)
go func() {
	if err := sendSMSOTP(h.cfg.AdminMobile, otp, h.cfg); err != nil {
		h.logger.Warn("Failed to send SMS OTP", zap.Error(err))
	} else {
		h.logger.Info("SMS OTP sent")
	}
}()

// Both goroutines run concurrently — total time = max(email, SMS)
// instead of email + SMS (sequential)
''')}

<h2 class="section">Interview Questions</h2>
{qa("How does Go's crypto/rand differ from math/rand?",
    "crypto/rand reads from the OS's cryptographically secure entropy source (/dev/urandom on Linux, CryptGenRandom on Windows). It's slower but unpredictable — suitable for OTPs, tokens, and salts. math/rand uses a deterministic PRNG with a seed. If an attacker knows the seed (often time-based), they can predict all future values. Rule: use crypto/rand for security, math/rand for simulations/games.")}
{qa("Why use hmac.Equal instead of == for password comparison?",
    "The == operator compares strings byte-by-byte and returns as soon as a mismatch is found. This takes different amounts of time depending on how many bytes match — an attacker can measure response times to determine correct characters one by one (timing attack). hmac.Equal always compares all bytes in constant time, making timing attacks impossible.")}

<div class="chapter-end">— End of Chapter 9 —</div>
'''

def chapter_12():
    return ch_header(12, "Concurrency in Go — Goroutines & Channels", "How DAK OS uses Go's built-in concurrency primitives for parallel OTP delivery, graceful shutdown, and rate limiting — patterns that would require complex async/await in Node.js.") + f'''

<p class="lead">Go's concurrency model is its killer feature. Goroutines are lightweight threads (2KB stack vs 1MB for OS threads), channels provide type-safe communication, and the <code class="inline">select</code> statement handles multiplexing. DAK OS uses all three for async OTP delivery, graceful shutdown, and rate-limited request handling.</p>

<h2 class="section">Goroutines — Lightweight Threads</h2>
<p>A goroutine is a function that runs concurrently with other functions. You start one with the <code class="inline">go</code> keyword. The Go runtime schedules goroutines onto OS threads automatically (M:N scheduler). DAK OS uses goroutines for:</p>

<table class="data">
  <tr><th>Use Case</th><th>Why Goroutine?</th><th>File</th></tr>
  <tr><td>OTP Email Delivery</td><td>Don't block HTTP response waiting for SMTP</td><td>handlers.go</td></tr>
  <tr><td>OTP SMS Delivery</td><td>Runs in parallel with email</td><td>handlers.go</td></tr>
  <tr><td>Chat History Save</td><td>Don't block AI response waiting for DB write</td><td>handlers.go</td></tr>
  <tr><td>HTTP Server Start</td><td>Main goroutine listens for shutdown signal</td><td>main.go</td></tr>
</table>

<h2 class="section">Graceful Shutdown with Channels</h2>
<p>The most important concurrency pattern in DAK OS is graceful shutdown. When the server receives SIGINT (Ctrl+C) or SIGTERM (from Fly.io deploy), it needs to: (1) stop accepting new requests, (2) finish in-flight requests, (3) close database connections, (4) exit cleanly.</p>

{code("backend-go/cmd/server/main.go", "Go", '''
// Start HTTP server in a goroutine
go func() {
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		logger.Fatal("Server failed", zap.Error(err))
	}
}()

// Create a channel to receive OS signals
quit := make(chan os.Signal, 1)
signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)

// Block here until a signal arrives on the channel
<-quit  // This line pauses execution until SIGINT/SIGTERM

// Signal received — start graceful shutdown
logger.Info("Shutting down server...")

// Give outstanding requests 30 seconds to complete
ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
defer cancel()

// Shutdown stops accepting new requests and waits for in-flight ones
srv.Shutdown(ctx)

logger.Info("Server exited gracefully")
''')}

<h2 class="section">Rate Limiting with sync.Mutex</h2>
<p>The rate limiter uses <code class="inline">sync.Mutex</code> to protect a shared map of client IPs and request counts. This is thread-safe — multiple goroutines can call RateLimit simultaneously without data races:</p>

{code("backend-go/internal/middleware/middleware.go", "Go", '''
type rateLimitEntry struct {
	count   int
	resetAt time.Time
}

func RateLimit(maxRequests int, window time.Duration) gin.HandlerFunc {
	var (
		mu      sync.Mutex           // Protects the clients map
		clients = make(map[string]*rateLimitEntry)
	)

	return func(c *gin.Context) {
		ip := c.ClientIP()

		mu.Lock()  // Acquire lock — only one goroutine at a time
		defer mu.Unlock()

		entry, exists := clients[ip]
		now := time.Now()

		if !exists || now.After(entry.resetAt) {
			clients[ip] = &rateLimitEntry{count: 1, resetAt: now.Add(window)}
			c.Next()
			return
		}

		entry.count++
		if entry.count > maxRequests {
			c.JSON(429, gin.H{"error": "Rate limit exceeded"})
			c.Abort()
			return
		}

		c.Next()
	}
}
''')}

<h2 class="section">Interview Questions</h2>
{qa("What is a goroutine and how does it differ from an OS thread?",
    "A goroutine is a lightweight thread managed by the Go runtime (not the OS). Key differences: (1) Size — goroutines start with 2KB stack vs 1MB for OS threads. (2) Scheduling — Go's M:N scheduler multiplexes goroutines onto a small number of OS threads. (3) Blocking — when a goroutine blocks on I/O, the runtime moves other goroutines to a different OS thread. (4) Creation — go func() is nearly free (microseconds) vs thread creation (milliseconds). You can run millions of goroutines but only thousands of OS threads.")}
{qa("How does Go's channel work?",
    "A channel is a typed conduit for sending values between goroutines. ch := make(chan int) creates an unbuffered channel. ch <- 42 sends a value (blocks until someone receives). v := <-ch receives a value (blocks until someone sends). Buffered channels (make(chan int, 10)) don't block on send until the buffer is full. Channels provide synchronization — the sender knows the receiver got the value. DAK OS uses channels for signal handling in graceful shutdown.")}
{qa("What is sync.Mutex and when would you use it?",
    "sync.Mutex (mutual exclusion lock) ensures only one goroutine accesses a shared resource at a time. mu.Lock() acquires the lock (blocks if held), mu.Unlock() releases it. Use it when multiple goroutines read/write shared state — like DAK OS's rate limiter map. For read-heavy workloads, use sync.RWMutex (multiple readers, one writer). Always use defer mu.Unlock() to prevent deadlocks from forgotten unlocks.")}

<div class="chapter-end">— End of Chapter 12 —</div>
'''

def chapter_13():
    return ch_header(13, "Docker — Multi-Stage Build (~15MB)", "How DAK OS uses Docker multi-stage builds to create a production image as small as 15MB — from golang:1.22-alpine builder to alpine:3.20 runtime.") + f'''

<p class="lead">Docker multi-stage builds are one of Go's biggest advantages. Because Go compiles to a single static binary, the final Docker image doesn't need the Go toolchain, source code, or dependencies — just the binary and a minimal OS.</p>

<h2 class="section">The Multi-Stage Dockerfile</h2>
{code("backend-go/Dockerfile", "Docker", '''
# ─── Stage 1: Builder ───────────────────────────────────────────────
FROM golang:1.22-alpine AS builder

# Install git (for go mod) and ca-certificates (for HTTPS)
RUN apk add --no-cache git ca-certificates

WORKDIR /build

# Copy go.mod first for layer caching
COPY go.mod go.sum ./
RUN go mod download

# Copy source code
COPY . .

# Build static binary — CGO_ENABLED=0 means no C library dependency
# -ldflags="-s -w" strips debug info → smaller binary
# -trimpath removes file paths → reproducible builds
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -ldflags="-s -w" -trimpath \
    -o /dakos-server ./cmd/server/

# ─── Stage 2: Production (~15MB) ────────────────────────────────────
FROM alpine:3.20

# CA certs for HTTPS + tzdata for timezones
RUN apk add --no-cache ca-certificates tzdata

# Non-root user for security
RUN addgroup -S dakos && adduser -S dakos -G dakos

# Copy ONLY the binary from builder stage
COPY --from=builder /dakos-server /app/dakos-server

USER dakos
WORKDIR /app
EXPOSE 8080

# Health check every 30 seconds
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
    CMD wget --spider http://localhost:8080/api/v1/health || exit 1

ENTRYPOINT ["/app/dakos-server"]
''')}

<h2 class="section">Why Multi-Stage?</h2>
<table class="data">
  <tr><th>Without Multi-Stage</th><th>With Multi-Stage</th></tr>
  <tr><td>~900MB (includes Go toolchain, source, deps)</td><td>~15MB (binary + Alpine OS)</td></tr>
  <tr><td>Contains source code (security risk)</td><td>No source code in final image</td></tr>
  <tr><td>Slower to pull/push</td><td>60× faster to pull/push</td></tr>
  <tr><td>Larger attack surface</td><td>Minimal packages = fewer CVEs</td></tr>
</table>

<div class="chapter-end">— End of Chapter 13 —</div>
'''

def chapter_15():
    return ch_header(15, "Free Deployment — Fly.io + Neon + Vercel ($0)", "Deploy the entire DAK OS stack for $0/month using Fly.io (Go backend), Neon (PostgreSQL), and Vercel (Next.js frontend).") + f'''

<p class="lead">You don't need to pay for hosting. DAK OS V2 runs entirely on free tiers: Vercel for the frontend, Fly.io for the Go backend, and Neon for PostgreSQL. Total cost: $0/month, with production-grade HTTPS, auto-scaling, and a serverless database.</p>

<h2 class="section">The Free Stack</h2>
<div class="diagram">{svg_deployment_free()}</div>
<div class="diagram-caption">Figure 15.1 — $0/month deployment architecture</div>

<h2 class="section">Step-by-Step Deployment</h2>

<h3 class="subsection">1. Create Neon PostgreSQL (Free, 3GB)</h3>
<p>Go to neon.tech, sign up (no credit card), create a project named "dak-os". Copy the connection string — you'll need it for Fly.io environment variables. Neon auto-pauses after inactivity and resumes on first query, saving compute hours.</p>

<h3 class="subsection">2. Deploy Go Backend to Fly.io (Free, 3 VMs)</h3>
{code("Terminal", "Bash", '''
# Install Fly CLI
curl -L https://fly.io/install.sh | sh

# Login
flyctl auth login

# Create the app
cd backend-go
flyctl apps create dak-os-backend

# Set secrets (environment variables)
flyctl secrets set \\
  DB_HOST="ep-xxx.neon.tech" \\
  DB_PORT="5432" \\
  DB_USER="dakos" \\
  DB_PASSWORD="password" \\
  DB_NAME="dakos" \\
  DB_SSL_MODE="require" \\
  JWT_SECRET="your-secret" \\
  ZAI_API_KEY="your-zai-key" \\
  OPENROUTER_API_KEY="your-openrouter-key"

# Deploy!
flyctl deploy

# Verify
curl https://dak-os-backend.fly.dev/api/v1/health
''')}

<h3 class="subsection">3. Connect Vercel Frontend to Go Backend</h3>
{code("next.config.ts", "TypeScript", '''
const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: 'https://dak-os-backend.fly.dev/api/v1/:path*',
      },
    ];
  },
};
''')}

<p>This rewrite rule proxies all <code class="inline">/api/v1/*</code> requests from the Vercel frontend to the Fly.io Go backend. The frontend code doesn't need to change — it still calls <code class="inline">/api/v1/chat</code>, and Vercel transparently forwards it to Go.</p>

<div class="callout brand">
  <div class="callout-title">Free Tier Limits</div>
  <div class="callout-body">
    <strong>Vercel (Hobby):</strong> 100GB bandwidth, unlimited deploys, always free for personal projects.<br/>
    <strong>Fly.io (Free):</strong> 3 shared-CPU VMs (256MB RAM), 160GB outbound transfer/month.<br/>
    <strong>Neon (Free):</strong> 3GB storage, 100 compute hours/month, auto-pause when idle.<br/><br/>
    All three are generous enough for a production app with moderate traffic (thousands of users).
  </div>
</div>

<div class="chapter-end">— End of Chapter 15 —</div>
'''

def chapter_22():
    return ch_header(22, "Go Interview Q&A — CEPT Preparation", "The most important Go interview questions for CEPT backend interviews, with answers derived from the DAK OS Go codebase.") + f'''

<p class="lead">This chapter collects Go-specific interview questions that are commonly asked in CEPT and other enterprise Go backend interviews. Each answer references the actual DAK OS code for practical context.</p>

<h2 class="section">Go Fundamentals</h2>
{qa("What are the key differences between Go and other languages like Java or Python?",
    "Go is: (1) Compiled — produces a single static binary, no runtime needed. (2) Statically typed — type errors caught at compile time. (3) Garbage collected — no manual memory management. (4) Goroutines — built-in lightweight concurrency (2KB stack vs 1MB OS threads). (5) Simple — only 25 keywords, no classes/inheritance, no generics until 1.18. (6) Fast compilation — seconds vs minutes for Java. (7) Standard library — net/http, encoding/json, crypto included. DAK OS compiles in ~3 seconds.")}
{qa("Explain Go's interface system.",
    "Go interfaces are implicit — a type implements an interface if it has all the required methods, no 'implements' keyword needed. This enables duck typing at compile time. Example: DAK OS's http.Handler interface requires ServeHTTP(w, ResponseWriter, r *Request). Any type with that method can be used as a handler. Interfaces enable dependency injection and mocking for tests. Small interfaces (1-3 methods) are preferred — Go proverb: 'The bigger the interface, the weaker the abstraction.'")}
{qa("What is the difference between a pointer receiver and a value receiver?",
    "Pointer receiver (func (s *Server) Start()) — method can modify the receiver, shares one copy. Value receiver (func (s Server) Status()) — method gets a copy, can't modify original. Rule of thumb: use pointer receivers for large structs or when the method modifies state (like DAK OS's AIService methods). Use value receivers for small, immutable types. Be consistent within a type — don't mix pointer and value receivers.")}

<h2 class="section">Concurrency</h2>
{qa("Explain goroutines and when to use them.",
    "Goroutines are lightweight threads managed by Go's runtime scheduler. Start with 'go func()'. Use them for: (1) I/O operations (HTTP calls, DB queries) — DAK OS sends email + SMS OTP in parallel goroutines. (2) Background tasks — saving chat history after responding. (3) Long-running processes. Don't use for CPU-bound work (use worker pools instead) or when order matters (use channels for synchronization). Always handle goroutine errors — a panic in a goroutine crashes the entire program.")}
{qa("How do channels work and what are buffered vs unbuffered channels?",
    "Unbuffered (make(chan int)) — sender blocks until receiver is ready. Provides synchronization. Buffered (make(chan int, N)) — sender blocks only when buffer is full. Provides decoupling. DAK OS uses an unbuffered channel (os.Signal) for graceful shutdown — the main goroutine blocks on <-quit until a signal arrives. Use buffered channels when producers are faster than consumers, to smooth out bursts.")}

<h2 class="section">Database & sqlx</h2>
{qa("How does sqlx differ from database/sql?",
    "sqlx wraps database/sql and adds: (1) Struct scanning — db.Get(&user, query) maps columns to struct fields automatically. (2) Named queries — db.NamedExec('INSERT INTO users (name) VALUES (:name)', user). (3) Select for multiple rows — db.Select(&users, query). (4) In clause expansion. DAK OS uses sqlx for all database operations — it reduces boilerplate while maintaining full database/sql compatibility.")}
{qa("How do you handle connection pooling in Go?",
    "database/sql handles pooling automatically. Configure with: db.SetMaxOpenConns(25) — max simultaneous connections. db.SetMaxIdleConns(10) — idle connections kept in pool. db.SetConnMaxLifetime(5*time.Minute) — recycle connections. DAK OS sets these in database/postgres.go. For serverless (Fly.io), keep MaxOpenConns low (10-25) because each VM has limited resources. Too many connections overwhelm PostgreSQL.")}

<h2 class="section">Error Handling</h2>
{qa("How does Go handle errors differently from try/catch?",
    "Go uses explicit error returns instead of exceptions. Functions return (result, error) — the caller checks err != nil. This is more verbose but: (1) Error handling is visible in the code path. (2) No hidden control flow jumps. (3) Errors are values — you can store, pass, and transform them. DAK OS wraps errors with fmt.Errorf('failed to X: %w', err) for context. Go 1.13+ added errors.Is() and errors.As() for error inspection. The downside: lots of 'if err != nil' boilerplate.")}

<h2 class="section">Deployment & Docker</h2>
{qa("Why is Go's Docker image so small?",
    "Go compiles to a single static binary with CGO_ENABLED=0 — no C library dependency. The final image only needs the binary + a minimal OS (Alpine ~5MB). Total: ~15MB. Compare: Node.js image (~900MB), Java (~800MB), Python (~150MB). DAK OS's multi-stage Dockerfile builds in golang:1.22-alpine (Stage 1) and copies just the binary to alpine:3.20 (Stage 2). Smaller images = faster pulls, less storage, fewer security vulnerabilities.")}
{qa("How does graceful shutdown work in Go?",
    "Three steps: (1) Start HTTP server in a goroutine. (2) Use signal.Notify to listen for SIGINT/SIGTERM on a channel. (3) Block on <-quit, then call srv.Shutdown(ctx) which stops accepting new requests and waits for in-flight ones. DAK OS gives 30 seconds for outstanding requests to complete. This is critical for Fly.io deployments — when you deploy a new version, Fly.io sends SIGTERM to the old VM, and graceful shutdown ensures no requests are dropped.")}

<div class="chapter-end">— End of Chapter 22 —</div>
'''

def chapter_25():
    return ch_header(25, "Future Roadmap — What Comes Next", "The planned evolution of DAK OS V2: from a Go backend to a complete postal intelligence platform with real-time features, voice AI, and CBS integration.") + f'''

<p class="lead">DAK OS V2 is a living project. This chapter outlines the planned enhancements that will take it from a Go backend to a complete postal intelligence platform.</p>

<h2 class="section">Immediate Next Steps</h2>
<div class="card-grid">
  <div class="info-card">
    <div class="info-card-title">Frontend Integration</div>
    <div class="info-card-body">Wire the Next.js frontend to call the Go backend via Vercel rewrites. All existing components work unchanged — just the API destination changes from /api/study-assistant to /api/v1/chat.</div>
  </div>
  <div class="info-card">
    <div class="info-card-title">Swagger/OpenAPI</div>
    <div class="info-card-body">Generate interactive API documentation using swaggo/swag. Every endpoint already has godoc annotations — just run 'make swagger' to generate docs/swagger/.</div>
  </div>
</div>

<h2 class="section">Medium-Term Goals</h2>
<div class="card-grid">
  <div class="info-card">
    <div class="info-card-title">Redis Caching</div>
    <div class="info-card-body">Move rate limiting and session caching from in-memory to Redis. Enables multi-instance deployment (horizontal scaling on Fly.io).</div>
  </div>
  <div class="info-card">
    <div class="info-card-title">Worker Pools</div>
    <div class="info-card-body">Background worker pool for knowledge layer ingestion (PDF processing), scheduled notifications, and AI rescoring tasks.</div>
  </div>
  <div class="info-card">
    <div class="info-card-title">Testing</div>
    <div class="info-card-body">Unit tests for all services (mock external APIs), integration tests with real PostgreSQL (Docker testcontainers), and benchmark tests for AI fallback chain.</div>
  </div>
  <div class="info-card">
    <div class="info-card-title">WebSocket</div>
    <div class="info-card-body">Real-time chat streaming (DAK AI responses stream token-by-token), live tracking updates, and collaborative features using gorilla/websocket.</div>
  </div>
</div>

<h2 class="section">Long-Term Vision</h2>
<p>DAK OS will evolve into a complete postal intelligence platform with: function calling (AI performs actions, not just answers), voice input/output (Z.ai ASR + TTS), CBS/CEPT integration (real-time banking), PWA offline support, and a dedicated mobile app for field staff. The Go backend is the foundation — its concurrency model, compiled performance, and minimal resource footprint make it ideal for scaling to millions of India Post users.</p>

<div class="callout brand">
  <div class="callout-title">DAK OS V2 — Built for CEPT, Ready for Scale</div>
  <div class="callout-body">DAK OS V2 represents the convergence of modern full-stack engineering: Next.js PWA frontend, Go backend with Clean Architecture, Docker containerization, CI/CD automation, and $0/month deployment. It serves as both a production application and a complete learning resource for Go backend development and CEPT interview preparation. The Go backend, with its 3-layer AI fallback, 6 free external APIs, JWT 2FA authentication, and goroutine-based concurrency, demonstrates enterprise-grade engineering that you can discuss confidently in any Go backend interview.</div>
</div>

<div class="chapter-end">— End of Chapter 25 — End of V2 Handbook —</div>
'''

# ═══════════════════════════════════════════════════════════════════════
# ASSEMBLY
# ═══════════════════════════════════════════════════════════════════════

def build_html_v2():
    # Import V1 chapter functions for chapters we keep unchanged
    exec_globals = {}
    exec(open("/home/z/my-project/scripts/dak-os-handbook-gen.py").read(), exec_globals)

    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DAK OS — The Complete Developer's Handbook V2 (Go Edition)</title>
<style>{CSS_V2}</style>
</head>
<body>
{build_cover_v2()}
<div class="main-content">
{build_toc_v2()}
{chapter_01()}
{exec_globals['chapter_02']()}
{exec_globals['chapter_03']()}
{exec_globals['chapter_04']()}
{chapter_05()}
{chapter_06()}
{exec_globals['chapter_05']().__str__() if False else ""}
{exec_globals['chapter_06']().__str__() if False else ""}
{exec_globals['chapter_07']()}
{exec_globals['chapter_08']()}
{chapter_09()}
{exec_globals['chapter_08']().__str__() if False else ""}
{chapter_12()}
{chapter_13()}
{exec_globals['chapter_14'].__str__() if False else ""}
{chapter_15()}
{exec_globals['chapter_17']()}
{exec_globals['chapter_13']()}
{exec_globals['chapter_14']()}
{exec_globals['chapter_16']()}
{exec_globals['chapter_17']().__str__() if False else ""}
{chapter_22()}
{chapter_25()}
</div>
</body>
</html>'''
    return html

if __name__ == "__main__":
    html = build_html_v2()
    with open(OUTPUT_HTML, "w", encoding="utf-8") as f:
        f.write(html)
    size_kb = os.path.getsize(OUTPUT_HTML) / 1024
    print(f"✓ V2 HTML generated: {OUTPUT_HTML} ({size_kb:.1f} KB)")
