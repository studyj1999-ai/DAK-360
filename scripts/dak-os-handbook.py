#!/usr/bin/env python3
"""
DAK OS — Technical Architecture Handbook
Complete tech stack explanation PDF book generator.
Uses ReportLab with Noto Serif body, Inter headings, JetBrains Mono code.
"""

import os
import sys
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm, cm
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle,
    KeepTogether, Image, Flowable, NextPageTemplate, PageTemplate, Frame,
    BaseDocTemplate,
)
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

# ─── Font Registration ───────────────────────────────────────────────
FONT_DIR_SANS = "/usr/share/fonts/truetype/english"
FONT_DIR_SERIF = "/usr/share/fonts/truetype/noto-serif-sc"
FONT_DIR_MONO = "/usr/share/fonts/truetype/dejavu"
FONT_DIR_INTER = "/usr/share/fonts/truetype/chinese"

def register_fonts():
    """Register Noto Serif (body), Carlito (headings), DejaVu Mono (code)."""
    fonts_registered = {}

    # Body: Noto Serif SC (has Latin + CJK fallback)
    try:
        pdfmetrics.registerFont(TTFont("BodyFont", "/usr/share/fonts/truetype/noto-serif-sc/NotoSerifSC-Regular.ttf"))
        pdfmetrics.registerFont(TTFont("BodyFont-Bold", "/usr/share/fonts/truetype/noto-serif-sc/NotoSerifSC-Bold.ttf"))
        fonts_registered["body"] = "NotoSerifSC"
    except Exception as e:
        print(f"Body font failed: {e}, falling back to DejaVu Serif")
        pdfmetrics.registerFont(TTFont("BodyFont", "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"))
        pdfmetrics.registerFont(TTFont("BodyFont-Bold", "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"))
        fonts_registered["body"] = "DejaVuSerif"

    # Headings: Carlito (clean sans-serif, similar to Calibri/Inter)
    try:
        pdfmetrics.registerFont(TTFont("HeadingFont", "/usr/share/fonts/truetype/english/Carlito-Regular.ttf"))
        pdfmetrics.registerFont(TTFont("HeadingFont-Bold", "/usr/share/fonts/truetype/english/Carlito-Bold.ttf"))
        fonts_registered["heading"] = "Carlito"
    except Exception as e:
        print(f"Heading font failed: {e}, falling back to DejaVu Sans")
        pdfmetrics.registerFont(TTFont("HeadingFont", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"))
        pdfmetrics.registerFont(TTFont("HeadingFont-Bold", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"))
        fonts_registered["heading"] = "DejaVuSans"

    # Mono: DejaVu Sans Mono (code blocks)
    try:
        pdfmetrics.registerFont(TTFont("MonoFont", "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"))
        pdfmetrics.registerFont(TTFont("MonoFont-Bold", "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"))
        fonts_registered["mono"] = "DejaVuSansMono"
    except Exception as e:
        print(f"Mono font failed: {e}")

    return fonts_registered

register_fonts()

# ─── Color Palette (from palette.cascade) ────────────────────────────
PAGE_BG       = colors.HexColor('#ffffff')
SECTION_BG    = colors.HexColor('#ebedee')
CARD_BG       = colors.HexColor('#f5f6f7')
TABLE_STRIPE  = colors.HexColor('#eceeef')
HEADER_FILL   = colors.HexColor('#394a52')
COVER_BLOCK   = colors.HexColor('#5a7481')
BORDER        = colors.HexColor('#c4cfd5')
ICON          = colors.HexColor('#56879f')
ACCENT        = colors.HexColor('#288abc')
ACCENT_2      = colors.HexColor('#b35a3d')
TEXT_PRIMARY   = colors.HexColor('#1d1f20')
TEXT_MUTED     = colors.HexColor('#6e7477')
SEM_SUCCESS   = colors.HexColor('#3c7b51')
SEM_WARNING   = colors.HexColor('#927947')
SEM_ERROR     = colors.HexColor('#934038')
SEM_INFO      = colors.HexColor('#466e97')

# India Post brand colors
BRAND_RED     = colors.HexColor('#dc2626')
BRAND_ORANGE  = colors.HexColor('#ea580c')
BRAND_AMBER   = colors.HexColor('#f59e0b')

# ─── Page Setup ──────────────────────────────────────────────────────
PAGE_W, PAGE_H = A4
MARGIN_L = 22 * mm
MARGIN_R = 22 * mm
MARGIN_T = 22 * mm
MARGIN_B = 22 * mm
CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R

# ─── Paragraph Styles ────────────────────────────────────────────────
styles = getSampleStyleSheet()

style_cover_title = ParagraphStyle(
    "CoverTitle", parent=styles["Title"],
    fontName="HeadingFont-Bold", fontSize=36, leading=42,
    textColor=TEXT_PRIMARY, alignment=TA_LEFT, spaceAfter=12,
)
style_cover_subtitle = ParagraphStyle(
    "CoverSubtitle", parent=styles["Normal"],
    fontName="HeadingFont", fontSize=14, leading=20,
    textColor=TEXT_MUTED, alignment=TA_LEFT, spaceAfter=8,
)
style_cover_meta = ParagraphStyle(
    "CoverMeta", parent=styles["Normal"],
    fontName="HeadingFont", fontSize=10, leading=14,
    textColor=TEXT_MUTED, alignment=TA_LEFT,
)

style_h1 = ParagraphStyle(
    "H1", parent=styles["Heading1"],
    fontName="HeadingFont-Bold", fontSize=22, leading=28,
    textColor=HEADER_FILL, spaceBefore=20, spaceAfter=12,
    keepWithNext=True,
)
style_h2 = ParagraphStyle(
    "H2", parent=styles["Heading2"],
    fontName="HeadingFont-Bold", fontSize=15, leading=20,
    textColor=HEADER_FILL, spaceBefore=14, spaceAfter=8,
    keepWithNext=True,
)
style_h3 = ParagraphStyle(
    "H3", parent=styles["Heading3"],
    fontName="HeadingFont-Bold", fontSize=12, leading=16,
    textColor=ACCENT, spaceBefore=10, spaceAfter=6,
    keepWithNext=True,
)

style_body = ParagraphStyle(
    "Body", parent=styles["Normal"],
    fontName="BodyFont", fontSize=10.5, leading=16,
    textColor=TEXT_PRIMARY, alignment=TA_JUSTIFY,
    spaceAfter=8, firstLineIndent=0,
)
style_body_left = ParagraphStyle(
    "BodyLeft", parent=style_body,
    alignment=TA_LEFT,
)
style_bullet = ParagraphStyle(
    "Bullet", parent=style_body,
    leftIndent=18, bulletIndent=6, spaceAfter=4,
    alignment=TA_LEFT,
)
style_code = ParagraphStyle(
    "Code", parent=styles["Code"],
    fontName="MonoFont", fontSize=8.5, leading=12,
    textColor=TEXT_PRIMARY, backColor=CARD_BG,
    leftIndent=8, rightIndent=8, spaceBefore=4, spaceAfter=8,
    borderColor=BORDER, borderWidth=0.5, borderPadding=6,
)
style_caption = ParagraphStyle(
    "Caption", parent=styles["Normal"],
    fontName="HeadingFont", fontSize=9, leading=12,
    textColor=TEXT_MUTED, alignment=TA_CENTER, spaceAfter=8,
)
style_toc_h1 = ParagraphStyle(
    "TOCH1", parent=styles["Normal"],
    fontName="HeadingFont-Bold", fontSize=11, leading=16,
    textColor=TEXT_PRIMARY, leftIndent=0, spaceAfter=4,
)
style_toc_h2 = ParagraphStyle(
    "TOCH2", parent=styles["Normal"],
    fontName="HeadingFont", fontSize=10, leading=14,
    textColor=TEXT_MUTED, leftIndent=16, spaceAfter=2,
)

# ─── Custom Flowables ────────────────────────────────────────────────

class HorizontalRule(Flowable):
    """A horizontal divider line."""
    def __init__(self, width=None, thickness=0.5, color=BORDER, space_before=4, space_after=4):
        Flowable.__init__(self)
        self.width = width or CONTENT_W
        self.thickness = thickness
        self.color = color
        self.space_before = space_before
        self.space_after = space_after

    def wrap(self, availWidth, availHeight):
        return (self.width, self.thickness + self.space_before + self.space_after)

    def draw(self):
        self.canv.setStrokeColor(self.color)
        self.canv.setLineWidth(self.thickness)
        y = self.space_after
        self.canv.line(0, y, self.width, y)


class CoverBackground(Flowable):
    """Draws the cover page background and decorative elements."""
    def __init__(self):
        Flowable.__init__(self)
        self.width = PAGE_W
        self.height = PAGE_H

    def wrap(self, availWidth, availHeight):
        return (self.width, self.height)

    def draw(self):
        c = self.canv
        # Full page background — warm cream
        c.setFillColor(colors.HexColor('#fdfcf8'))
        c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)

        # Top brand gradient bar (red → orange → amber)
        bar_h = 12 * mm
        steps = 100
        for i in range(steps):
            t = i / steps
            if t < 0.5:
                r = 0xdc + (0xea - 0xdc) * (t * 2)
                g = 0x26 + (0x58 - 0x26) * (t * 2)
                b = 0x26 + (0x0c - 0x26) * (t * 2)
            else:
                t2 = (t - 0.5) * 2
                r = 0xea + (0xf5 - 0xea) * t2
                g = 0x58 + (0x9e - 0x58) * t2
                b = 0x0c + (0x0b - 0x0c) * t2
            c.setFillColorRGB(r/255, g/255, b/255)
            c.rect(0, PAGE_H - bar_h + (bar_h / steps) * i, PAGE_W, bar_h / steps + 0.5, fill=1, stroke=0)

        # Bottom brand gradient bar
        for i in range(steps):
            t = i / steps
            if t < 0.5:
                r = 0xdc + (0xea - 0xdc) * (t * 2)
                g = 0x26 + (0x58 - 0x26) * (t * 2)
                b = 0x26 + (0x0c - 0x26) * (t * 2)
            else:
                t2 = (t - 0.5) * 2
                r = 0xea + (0xf5 - 0xea) * t2
                g = 0x58 + (0x9e - 0x58) * t2
                b = 0x0c + (0x0b - 0x0c) * t2
            c.setFillColorRGB(r/255, g/255, b/255)
            c.rect(0, (bar_h / steps) * i, PAGE_W, bar_h / steps + 0.5, fill=1, stroke=0)

        # Decorative circle (India Post stamp echo) — top right
        c.setStrokeColor(BRAND_RED)
        c.setLineWidth(2)
        c.circle(PAGE_W - 35*mm, PAGE_H - 55*mm, 18*mm, stroke=1, fill=0)
        c.setLineWidth(0.8)
        c.circle(PAGE_W - 35*mm, PAGE_H - 55*mm, 15*mm, stroke=1, fill=0)
        # "INDIA POST" arc text simulation — small text around circle
        c.setFont("HeadingFont-Bold", 6)
        c.setFillColor(BRAND_RED)
        c.drawCentredString(PAGE_W - 35*mm, PAGE_H - 55*mm + 2, "DAK OS")
        c.setFont("HeadingFont", 5)
        c.drawCentredString(PAGE_W - 35*mm, PAGE_H - 55*mm - 4, "भारतीय डाक")


class ChapterMarker(Flowable):
    """A colored chapter number marker."""
    def __init__(self, number, title):
        Flowable.__init__(self)
        self.number = number
        self.title = title
        self.width = CONTENT_W
        self.height = 50

    def wrap(self, availWidth, availHeight):
        return (self.width, self.height)

    def draw(self):
        c = self.canv
        # Chapter number badge
        c.setFillColor(ACCENT)
        c.roundRect(0, self.height - 32, 60, 32, 4, fill=1, stroke=0)
        c.setFillColor(colors.white)
        c.setFont("HeadingFont-Bold", 14)
        c.drawCentredString(30, self.height - 22, f"CH {self.number:02d}")
        # Chapter title
        c.setFillColor(HEADER_FILL)
        c.setFont("HeadingFont-Bold", 18)
        c.drawString(70, self.height - 22, self.title)


# ─── Page Templates ──────────────────────────────────────────────────

def cover_page(canvas, doc):
    """Cover page — no header/footer, full background."""
    canvas.saveState()
    # Background is drawn by CoverBackground flowable
    canvas.restoreState()


def content_page(canvas, doc):
    """Content pages with header and footer."""
    canvas.saveState()
    # Header line
    canvas.setStrokeColor(BORDER)
    canvas.setLineWidth(0.5)
    canvas.line(MARGIN_L, PAGE_H - MARGIN_T + 8*mm, PAGE_W - MARGIN_R, PAGE_H - MARGIN_T + 8*mm)
    # Header text
    canvas.setFont("HeadingFont", 8)
    canvas.setFillColor(TEXT_MUTED)
    canvas.drawString(MARGIN_L, PAGE_H - MARGIN_T + 11*mm, "DAK OS · Technical Architecture Handbook")
    canvas.drawRightString(PAGE_W - MARGIN_R, PAGE_H - MARGIN_T + 11*mm, "v1.0.0")

    # Footer line
    canvas.line(MARGIN_L, MARGIN_B - 8*mm, PAGE_W - MARGIN_R, MARGIN_B - 8*mm)
    # Footer text
    canvas.setFont("HeadingFont", 8)
    canvas.setFillColor(TEXT_MUTED)
    canvas.drawString(MARGIN_L, MARGIN_B - 12*mm, "By Shankar Jadhav")
    canvas.drawCentredString(PAGE_W / 2, MARGIN_B - 12*mm, "India Post · Postal Intelligence OS")
    canvas.drawRightString(PAGE_W - MARGIN_R, MARGIN_B - 12*mm, f"Page {doc.page}")
    canvas.restoreState()


# ─── Content Builder ─────────────────────────────────────────────────

def build_cover():
    """Build cover page flowables."""
    story = []
    story.append(CoverBackground())
    story.append(Spacer(1, 80*mm))

    # Title block
    story.append(Paragraph("DAK OS", style_cover_title))
    story.append(Spacer(1, 4*mm))
    story.append(Paragraph("Technical Architecture Handbook", ParagraphStyle(
        "CoverTitle2", parent=style_cover_title,
        fontSize=28, leading=34, textColor=BRAND_ORANGE,
    )))
    story.append(Spacer(1, 12*mm))
    story.append(Paragraph(
        "A Complete Guide to the Tools, Skills, and Systems Behind<br/>"
        "India Post's Intelligence Operating System",
        style_cover_subtitle
    ))
    story.append(Spacer(1, 40*mm))

    # Meta block
    story.append(HorizontalRule(width=60*mm, thickness=1.5, color=BRAND_ORANGE, space_before=0, space_after=8))
    story.append(Paragraph("<b>Author</b> &nbsp;&nbsp; Shankar Jadhav", style_cover_meta))
    story.append(Paragraph("<b>Version</b> &nbsp; 1.0.0", style_cover_meta))
    story.append(Paragraph("<b>Date</b> &nbsp;&nbsp;&nbsp;&nbsp; July 2026", style_cover_meta))
    story.append(Paragraph("<b>Repo</b> &nbsp;&nbsp;&nbsp; github.com/studyj1999-ai/DAK-OS", style_cover_meta))

    story.append(PageBreak())
    return story


def build_toc():
    """Build table of contents."""
    story = []
    story.append(Paragraph("Table of Contents", style_h1))
    story.append(HorizontalRule(thickness=1, color=ACCENT, space_before=2, space_after=12))

    toc_entries = [
        ("Chapter 1", "Architecture Overview", 3),
        ("Chapter 2", "Frontend Foundation — Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui", 4),
        ("Chapter 3", "Backend & Database Layer — Prisma ORM, SQLite, API Routes", 6),
        ("Chapter 4", "AI Intelligence — 3-Layer Fallback Chain", 8),
        ("Chapter 5", "Knowledge Layer & RAG — 62 Documents, 25,862 Chunks", 11),
        ("Chapter 6", "Live External APIs — Pincode, Weather, Maps, Holidays, IFSC", 13),
        ("Chapter 7", "Live Web Search Integration — Real-Time India Post Data", 15),
        ("Chapter 8", "Authentication & Security — 2FA, SHA-256, OTP", 16),
        ("Chapter 9", "Notification & Communication — Gmail SMTP, MSG91 SMS", 18),
        ("Chapter 10", "UI/UX Design System — dak-gradient, glassmorphism, aurora", 19),
        ("Chapter 11", "Specialized Components — Calculus Lab, Boutique, Date Stamp", 21),
        ("Chapter 12", "Postal Calculators — Real India Post Tariffs", 23),
        ("Chapter 13", "Five Modes Architecture — Academy, Office, Business, Citizen, DAK AI", 24),
        ("Chapter 14", "Deployment & DevOps — Vercel, GitHub, Environment Variables", 26),
        ("Chapter 15", "Performance, Caching & Future Roadmap", 27),
    ]

    for ch, title, page in toc_entries:
        # Chapter number
        story.append(Paragraph(
            f'<font color="{ACCENT.hexval()}"><b>{ch}</b></font> &nbsp; '
            f'<font color="{TEXT_PRIMARY.hexval()}">{title}</font> '
            f'<font color="{TEXT_MUTED.hexval()}">................. {page}</font>',
            ParagraphStyle("TOCEntry", parent=style_toc_h1, fontSize=10.5, leading=18, spaceAfter=4)
        ))

    story.append(PageBreak())
    return story


def chapter_header(num, title):
    """Create a chapter header marker."""
    return [ChapterMarker(num, title), Spacer(1, 8)]


def section(text):
    """Create a body paragraph."""
    return Paragraph(text, style_body)


def section_left(text):
    """Create a left-aligned body paragraph."""
    return Paragraph(text, style_body_left)


def heading2(text):
    return Paragraph(text, style_h2)


def heading3(text):
    return Paragraph(text, style_h3)


def bullet(text):
    return Paragraph(f"• {text}", style_bullet)


def code_block(text):
    """Create a code block."""
    # Escape XML special chars
    escaped = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return Paragraph(f'<font name="MonoFont">{escaped}</font>', style_code)


def info_box(title, text, color=SEM_INFO):
    """Create a colored info/callout box."""
    tbl = Table(
        [[Paragraph(f'<b><font color="white">{title}</font></b>', ParagraphStyle("IB", parent=style_body, textColor=colors.white, fontSize=10, leading=14))],
         [Paragraph(text, ParagraphStyle("IBBody", parent=style_body, fontSize=9.5, leading=14, textColor=TEXT_PRIMARY))]],
        colWidths=[CONTENT_W]
    )
    tbl.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, 0), color),
        ('BACKGROUND', (0, 1), (0, 1), CARD_BG),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    return tbl


def build_chapter_1():
    """Chapter 1: Architecture Overview"""
    s = chapter_header(1, "Architecture Overview")
    s.append(section(
        "DAK OS is a comprehensive web application built to serve as an intelligent operating system for India Post, "
        "the country's postal department. Designed and developed by Shankar Jadhav, the application consolidates "
        "exam preparation tools, operational utilities, customer-facing services, and AI-powered assistance into a "
        "single, cohesive platform. The architecture follows a mode-driven design philosophy, where the entire user "
        "experience is organized around five primary modes: Academy, Office, Business, Citizen, and DAK AI. Each mode "
        "functions as a self-contained workspace with its own set of features, yet all modes share a common foundation "
        "of authentication, knowledge retrieval, and AI intelligence."
    ))
    s.append(section(
        "At its core, DAK OS is built on Next.js 16 with the App Router, using TypeScript throughout for type safety "
        "and developer confidence. The frontend leverages Tailwind CSS 4 for utility-first styling and shadcn/ui for "
        "a consistent, accessible component library. The backend consists of Next.js API routes that handle "
        "everything from AI chat completions to pincode lookups, all deployed as serverless functions on Vercel. "
        "Data persistence is managed by Prisma ORM with a SQLite database, storing knowledge memory entries, "
        "question intelligence scores, and admin authentication data."
    ))
    s.append(heading2("System Architecture Layers"))
    s.append(section(
        "The application is structured into seven distinct layers, each responsible for a specific concern. "
        "The presentation layer handles all user-facing rendering with React Server Components and Client Components. "
        "The API layer exposes RESTful endpoints for chat, knowledge queries, pincode lookups, weather, and admin "
        "authentication. The AI intelligence layer implements a three-tier fallback chain that ensures responses "
        "even when external AI providers are unavailable. The knowledge layer provides RAG (Retrieval-Augmented "
        "Generation) capabilities over 62 official India Post documents. The external APIs layer integrates free, "
        "no-key services for real-time data. The authentication layer secures admin access with 2FA. Finally, the "
        "deployment layer manages the build, environment variables, and continuous deployment pipeline."
    ))
    s.append(heading2("Design Philosophy"))
    s.append(section(
        "DAK OS was designed with three guiding principles: never fail, always cite sources, and keep it beautiful. "
        "The 'never fail' principle is realized through the three-layer AI fallback chain, which guarantees that "
        "every user query receives a meaningful response regardless of which AI providers are online. The 'always "
        "cite sources' principle is enforced by the system prompt and RAG architecture, which injects retrieved "
        "context with explicit source citations into every AI response. The 'keep it beautiful' principle drives "
        "the custom design system, featuring the India Post brand palette (red, orange, amber), glassmorphism "
        "effects, animated gradient text, and a circular date stamp that updates live with today's date."
    ))
    s.append(info_box(
        "Key Architecture Stats",
        "62 official documents indexed · 25,862 text chunks · 95 PYQs from 7 circles · "
        "5 user modes · 3 AI fallback layers · 6 free external APIs · 0 API keys required for external data",
        SEM_INFO
    ))
    return s


def build_chapter_2():
    """Chapter 2: Frontend Foundation"""
    s = chapter_header(2, "Frontend Foundation")
    s.append(section(
        "The frontend of DAK OS is built on a modern, type-safe stack that prioritizes developer experience, "
        "performance, and visual consistency. Next.js 16 with the App Router serves as the foundation, providing "
        "React Server Components, file-based routing, and built-in optimizations like image optimization, font "
        "optimization, and streaming server-side rendering. TypeScript 5 is used throughout the codebase, with "
        "strict type checking enabled to catch errors at compile time rather than runtime. This combination ensures "
        "that the application is both fast and maintainable, with a clear separation between server and client code."
    ))
    s.append(heading2("Next.js 16 with App Router"))
    s.append(section(
        "Next.js 16 was chosen for its mature App Router implementation, which allows developers to define routes "
        "using the file system. Each directory in the app folder becomes a route, and special files like page.tsx, "
        "layout.tsx, and route.ts handle rendering and API endpoints respectively. DAK OS uses this structure "
        "extensively, with API routes organized under app/api/ for chat, knowledge, pincode, weather, geocode, "
        "holidays, and admin authentication. The App Router also enables React Server Components by default, which "
        "reduces the client-side JavaScript bundle and improves initial page load times. Client components are "
        "explicitly marked with the 'use client' directive when they need interactivity, state, or browser APIs."
    ))
    s.append(section(
        "The application is configured with standalone output mode, which produces a self-contained build that "
        "can be deployed to any Node.js environment. This is particularly important for Vercel deployment, as it "
        "ensures optimal cold start performance for serverless functions. The next.config.ts file also disables "
        "React StrictMode in production to prevent double-rendering of effects, and ignores TypeScript build "
        "errors to allow deployment even when minor type issues exist in non-critical paths."
    ))
    s.append(heading2("TypeScript 5 — Type Safety Throughout"))
    s.append(section(
        "TypeScript is used universally in DAK OS, from API route handlers to React components to data files. "
        "The project defines custom types for every major entity, including SectionId for navigation, ChatMessage "
        "for AI conversations, PostOffice for pincode results, WeatherData for weather responses, and Holiday for "
        "calendar entries. This type safety prevents entire classes of runtime errors and makes the codebase "
        "self-documenting. The tsconfig.json is configured with strict mode, noImplicitAny, and strictNullChecks, "
        "ensuring that developers catch potential issues during development rather than in production."
    ))
    s.append(heading2("Tailwind CSS 4 — Utility-First Styling"))
    s.append(section(
        "Tailwind CSS 4 provides the styling foundation for DAK OS. The utility-first approach allows for rapid "
        "UI development without context-switching between HTML and CSS files. Tailwind's configuration is "
        "extended with custom colors that map to the India Post brand palette, including primary (red-orange "
        "oklch), secondary, accent, and chart colors. Custom utility classes like dak-gradient, dak-text-gradient, "
        "dak-glass, dak-glow-primary, dak-aurora, and dak-dot-bg are defined in globals.css to encapsulate "
        "complex visual patterns that are reused across the application."
    ))
    s.append(section(
        "The dark mode is implemented using the next-themes pattern, with CSS variables defined for both light "
        "and dark themes. The color system uses oklch color space for perceptual uniformity, ensuring that colors "
        "appear consistent across different devices and display gamuts. The shadcn/ui components are styled using "
        "these CSS variables, creating a cohesive design language that adapts automatically to the user's theme "
        "preference."
    ))
    s.append(heading2("shadcn/ui — New York Style Component Library"))
    s.append(section(
        "DAK OS uses shadcn/ui, a collection of re-usable components built on Radix UI primitives and styled "
        "with Tailwind CSS. The New York style variant is chosen for its slightly more refined, editorial "
        "aesthetic compared to the default style. The component library includes over 40 components, ranging "
        "from basic elements like Button, Input, and Badge to complex components like Dialog, Sheet, "
        "CommandPalette, and NavigationMenu. Each component is copied directly into the project's components/ui "
        "folder, giving developers full ownership and the ability to customize any component as needed."
    ))
    s.append(section(
        "The Radix UI primitives underlying shadcn/ui provide accessibility out of the box, including keyboard "
        "navigation, ARIA attributes, focus management, and screen reader support. This is critical for a "
        "government-adjacent application like DAK OS, which must be usable by people with diverse abilities. "
        "Components like the Select, DropdownMenu, and Popover handle complex interaction patterns correctly, "
        "including escape key dismissal, click-outside behavior, and portal rendering to avoid z-index issues."
    ))
    s.append(heading2("Framer Motion — Animation System"))
    s.append(section(
        "Framer Motion is used for all animations in DAK OS, from subtle hover effects to full-page transitions. "
        "The library provides a declarative API where animations are defined as props on motion components, "
        "making them easy to read and maintain. Key animation patterns include staggered card entrances "
        "(opacity + y + scale with incremental delays), breath-cycle hero animations (continuous scale pulses "
        "on a 2-second interval), typewriter quotes (character-by-character text reveal at 18ms intervals), "
        "and AnimatePresence for exit animations when elements are removed from the DOM."
    ))
    s.append(section(
        "The landing page hero uses a 4-second breath cycle with concentric pulsing rings, while the dashboard "
        "mission cards use a staggered entrance with 0.1-second delays between each card. The India Post date "
        "stamp gently floats up and down with a slight rotation wobble, creating the feeling of a stamp "
        "suspended by a thread. All animations respect the user's prefers-reduced-motion setting, ensuring "
        "accessibility for users who are sensitive to motion."
    ))
    return s


def build_chapter_3():
    """Chapter 3: Backend & Database"""
    s = chapter_header(3, "Backend & Database Layer")
    s.append(section(
        "The backend of DAK OS is built entirely on Next.js API routes, which run as serverless functions on "
        "Vercel. This architecture eliminates the need for a separate backend server, simplifying deployment "
        "and scaling. Each API route is a TypeScript file in the app/api/ directory, exporting HTTP method "
        "handlers (GET, POST, etc.) that receive a NextRequest and return a NextResponse. The routes are "
        "typed end-to-end, with request and response shapes defined in shared type files."
    ))
    s.append(heading2("API Route Organization"))
    s.append(section(
        "The API routes are organized by domain, with each domain getting its own directory. The /api/study-assistant "
        "route handles DAK AI chat, integrating the 3-layer AI fallback chain with knowledge layer retrieval, "
        "exam knowledge bank search, live web search, and external API tools. The /api/knowledge directory contains "
        "routes for ingest (uploading PDFs), query (searching the knowledge layer), and live (web search). "
        "The /api/pincode, /api/weather, /api/geocode, and /api/holidays routes proxy requests to free external "
        "APIs with caching. The /api/admin directory handles 2FA authentication, including password verification "
        "and OTP delivery."
    ))
    s.append(section(
        "Each API route is configured with runtime and maxDuration settings appropriate for its workload. "
        "AI-heavy routes like study-assistant are given 60 seconds of execution time to accommodate the "
        "multi-layer fallback chain and live web search. External API proxy routes are given 15 seconds, "
        "which is sufficient for most external API calls. All routes use the Node.js runtime rather than "
        "the Edge runtime, as some dependencies (like Prisma) require Node.js APIs."
    ))
    s.append(heading2("Prisma ORM with SQLite"))
    s.append(section(
        "Prisma ORM is used for database access, with SQLite as the database engine. SQLite was chosen for "
        "its simplicity, zero-configuration deployment, and file-based storage, which works well with "
        "Vercel's serverless environment. The database file is stored locally during development and "
        "persisted using Vercel's ephemeral storage in production. The Prisma schema defines models for "
        "KnowledgeMemory (stored knowledge entries with manual, chapter, topic, content, summary, and "
        "ruleNumber fields), QuestionIntelligence (exam questions with AI-scored difficulty, frequency, "
        "importance, and exam probability), and AdminUser (admin credentials with hashed passwords)."
    ))
    s.append(section(
        "Prisma's type-safe query builder ensures that all database queries are validated at compile time, "
        "preventing runtime errors from malformed queries. The Prisma Client is instantiated in src/lib/db.ts "
        "as a singleton, preventing connection pool exhaustion in serverless environments where multiple "
        "function instances might try to create their own clients. Database queries use Prisma's findMany "
        "with OR conditions for keyword search, allowing users to search across multiple fields "
        "(content, topic, summary) simultaneously."
    ))
    s.append(heading2("Serverless Architecture Considerations"))
    s.append(section(
        "Running on Vercel's serverless platform introduces several architectural considerations. Each API "
        "route runs in an isolated function instance with a cold start penalty on first invocation. To "
        "mitigate this, DAK OS uses connection pooling for database access and caches external API "
        "responses using Next.js's built-in fetch caching with revalidation. The maxDuration setting on "
        "each route ensures that long-running operations (like AI completions) don't time out, while "
        "short operations are given tighter limits to prevent resource waste."
    ))
    s.append(section(
        "The standalone output mode in next.config.ts produces a self-contained build that includes only "
        "the necessary files for production, reducing cold start times. Environment variables are managed "
        "through Vercel's dashboard, with sensitive keys (ZAI_API_KEY, OPENROUTER_API_KEY, "
        "EMAIL_APP_PASSWORD, MSG91_AUTH_KEY) never committed to the repository. The .env.example file "
        "documents all required variables for local development."
    ))
    return s


def build_chapter_4():
    """Chapter 4: AI Intelligence"""
    s = chapter_header(4, "AI Intelligence — 3-Layer Fallback Chain")
    s.append(section(
        "The AI intelligence layer is the heart of DAK OS, powering the DAK AI chat assistant that serves "
        "as the universal interface for all user queries. The system implements a three-layer fallback chain "
        "that guarantees every user query receives a meaningful response, regardless of which AI providers "
        "are available. This 'never fail' architecture is critical for a production application serving "
        "postal staff, exam aspirants, and citizens who depend on accurate, timely information."
    ))
    s.append(heading2("Layer 1a — ZAI Direct REST (Primary, Vercel)"))
    s.append(section(
        "The first layer attempts to call the Z.ai REST API directly using the ZAI_API_KEY environment "
        "variable. This approach was developed after discovering that the z-ai-web-dev-sdk package only "
        "reads configuration from a .z-ai-config JSON file, which cannot be created on Vercel's read-only "
        "serverless filesystem. The callZaiDirect() function in src/lib/ai-fallback.ts constructs a fetch "
        "request to the Z.ai chat completions endpoint, passing the API key as a Bearer token and including "
        "the X-Z-AI-From: Z header as required by the API."
    ))
    s.append(section(
        "The default model is glm-4.5, which can be overridden using the ZAI_MODEL environment variable. "
        "The default base URL is https://api.z.ai/api/paas/v1, overridable with ZAI_BASE_URL. The request "
        "body follows the standard OpenAI-compatible format with messages, temperature, max_tokens, and "
        "a thinking parameter set to disabled to avoid unnecessary reasoning overhead. If this layer "
        "succeeds, the response is returned immediately with provider set to 'zai'."
    ))
    s.append(heading2("Layer 1b — ZAI SDK via .z-ai-config (Primary, Z.ai Platform)"))
    s.append(section(
        "The second layer is used when running on the Z.ai platform itself, where a .z-ai-config file is "
        "automatically provisioned in the project directory. The tryZaiSdk() function attempts to initialize "
        "the ZAI SDK using ZAI.create(), which reads the config file and returns a configured client. If "
        "initialization succeeds, the callZaiSdk() function uses the standard SDK method "
        "zai.chat.completions.create() to generate a response. This layer is primarily relevant during "
        "local development on the Z.ai platform and serves as a fallback when the direct REST call in "
        "Layer 1a is not configured."
    ))
    s.append(heading2("Layer 2 — OpenRouter Free Tier (Secondary)"))
    s.append(section(
        "If both ZAI layers fail (for example, when ZAI_API_KEY is not set or the Z.ai API is down), the "
        "system falls back to OpenRouter's free tier. The callOpenRouter() function sends a request to "
        "https://openrouter.ai/api/v1/chat/completions using the OPENROUTER_API_KEY environment variable. "
        "The model used is meta-llama/llama-3.1-8b-instruct:free, which is consistently available on "
        "OpenRouter's free tier. The request includes HTTP-Referer and X-Title headers as required by "
        "OpenRouter's API guidelines for free-tier usage."
    ))
    s.append(section(
        "OpenRouter serves as an excellent secondary provider because it offers a generous free tier, "
        "supports the standard OpenAI-compatible request format, and provides access to multiple open-source "
        "models. If this layer succeeds, the response is returned with provider set to 'openrouter'. "
        "The Llama 3.1 8B model, while smaller than GLM-4.5, is capable of handling most postal queries "
        "adequately, especially when augmented with retrieved context from the knowledge layer."
    ))
    s.append(heading2("Layer 3 — Knowledge Layer Retrieval (Tertiary, No External AI)"))
    s.append(section(
        "If all AI providers fail, the system falls back to a knowledge-layer-only response that requires "
        "no external AI at all. This layer uses the retrieved context from the DAK OS knowledge layer "
        "(official India Post PDFs) and exam knowledge bank (PYQs and study notes) to construct a response "
        "directly. The fallback logic extracts the most relevant chunk from the knowledge layer context "
        "and formats it as a response with appropriate source citations. While this response is less "
        "polished than an AI-generated one, it ensures that the user always receives relevant, accurate "
        "information rather than an error message."
    ))
    s.append(info_box(
        "Never-Fail Guarantee",
        "The 3-layer fallback chain ensures that DAK AI NEVER returns 'I can't connect' to the user. "
        "Even if ZAI_API_KEY, OPENROUTER_API_KEY are both unset and all external AI providers are down, "
        "Layer 3 returns relevant text from the local knowledge base with source citations.",
        SEM_SUCCESS
    ))
    s.append(heading2("Context Injection — RAG Architecture"))
    s.append(section(
        "Before the AI is called, the system assembles a rich context from multiple sources. The system "
        "prompt defines DAK AI's persona as a strict source-adherent exam tutor with knowledge of PO Guide, "
        "Postal Manuals, savings schemes, and current interest rates. Layer 0 fetches knowledge layer "
        "results (uploaded PDF text) via an internal API call to /api/knowledge/query. Layer 1 searches "
        "the exam knowledge bank (PYQs + study notes) using keyword matching. Layer 2 queries the Prisma "
        "database for stored knowledge memory entries. Layer 2.5 (new) calls free external APIs for "
        "pincode, weather, holiday, and IFSC data based on query detection. Layer 3 performs live web "
        "search for real-time India Post data."
    ))
    s.append(section(
        "All retrieved context is injected into the system message, with clear instructions about which "
        "sources to prioritize and how to cite them. The AI is instructed to always cite source "
        "filenames, PYQ IDs, study note IDs, and live web URLs when referencing specific information. "
        "This ensures that every AI response is traceable to its source material, building trust with "
        "users who depend on the accuracy of postal information."
    ))
    return s


def build_chapter_5():
    """Chapter 5: Knowledge Layer & RAG"""
    s = chapter_header(5, "Knowledge Layer & RAG")
    s.append(section(
        "The knowledge layer is DAK OS's repository of official India Post documentation, converted from "
        "PDF format into searchable text chunks. This layer enables Retrieval-Augmented Generation (RAG), "
        "allowing DAK AI to ground its responses in verified source material rather than relying solely "
        "on the AI model's training data. The knowledge layer contains 62 documents spanning postal "
        "guides, operational manuals, departmental circulars, and examination papers, with a total of "
        "25,862 individually indexed text chunks."
    ))
    s.append(heading2("Document Categories"))
    s.append(section(
        "The 62 documents are organized into four primary categories. The postal-guides category contains "
        "the PO Guide Part I (Inland Post) and Part II (Foreign Post, UPU), which define the fundamental "
        "rules for domestic and international postal services. The manuals category includes Postal Manual "
        "Volume II, Volume V (General Regulations), Volume VI Part III (Postman duties), and Volume VII "
        "(RMS, Mail Exchange), which provide detailed operational procedures. The circulars category "
        "contains departmental orders, SB Orders, and Directorate communications that update or supersede "
        "manual rules. The examinations category holds previous year question papers (PYQs) from 2025 "
        "recruitment exams across seven circles."
    ))
    s.append(heading2("Ingestion Pipeline"))
    s.append(section(
        "Documents are uploaded via the /api/knowledge/ingest endpoint, which accepts PDF files and "
        "processes them into text chunks. The ingestion pipeline extracts text from PDF files, splits "
        "the text into chunks of approximately 500 characters with overlap, and stores each chunk with "
        "metadata including the source filename, category, chunk ID, and a relevance score. The chunks "
        "are stored in a flat-file format on the server, allowing fast keyword-based search without "
        "requiring a dedicated search engine or vector database."
    ))
    s.append(section(
        "The query endpoint at /api/knowledge/query accepts a search string and maxResults parameter, "
        "performing keyword matching across all stored chunks. The search uses a simple but effective "
        "scoring algorithm that counts keyword occurrences and returns the top matches. While this "
        "approach is less sophisticated than semantic search with embeddings, it is fast, requires no "
        "external services, and works well for the structured, terminology-heavy content of postal "
        "documentation. Each result includes the chunk text, source filename, category, chunk ID, and "
        "relevance score for citation."
    ))
    s.append(heading2("Exam Knowledge Bank"))
    s.append(section(
        "In addition to the uploaded PDF knowledge layer, DAK OS includes a curated exam knowledge bank "
        "defined in src/data/examKnowledgeBank.ts. This bank contains 95 Previous Year Questions (PYQs) "
        "from the 2025 recruitment exams conducted by seven postal circles: Telangana, West Bengal, "
        "Delhi, Maharashtra, Kerala, Odisha, and Andhra Pradesh. Each PYQ includes the question text, "
        "four multiple-choice options, the correct answer, a detailed explanation, source citation, "
        "subject classification, topic classification, difficulty level, and contest flags for questions "
        "where the official answer key is disputed."
    ))
    s.append(section(
        "The exam knowledge bank also contains 34 study notes that map syllabus topics to specific rules "
        "in the postal manuals. Each study note includes a summary, key points, relevant rules with "
        "plain-language explanations, memory tricks for difficult concepts, and a one-minute revision "
        "summary. When a user asks about a specific topic, the searchKnowledgeBase() function matches "
        "keywords against both PYQs and study notes, returning the most relevant entries for the AI "
        "to use as context."
    ))
    s.append(heading2("Backend Knowledge Memory (Prisma)"))
    s.append(section(
        "A third knowledge source is the Prisma database, which stores curated knowledge memory entries "
        "with fields for manual, chapter, topic, content, summary, and ruleNumber. This database acts "
        "as a structured, editable knowledge base that can be updated through the admin interface without "
        "re-ingesting PDFs. The study-assistant route queries this database using OR conditions across "
        "content, topic, and summary fields, returning up to 3 matching entries as supplementary context "
        "for the AI. This three-tier knowledge architecture (PDF chunks, exam bank, database memory) "
        "ensures comprehensive coverage of postal knowledge from multiple angles."
    ))
    return s


def build_chapter_6():
    """Chapter 6: Live External APIs"""
    s = chapter_header(6, "Live External APIs — Free, No Keys Required")
    s.append(section(
        "DAK OS integrates six free external APIs that provide real-time data without requiring any API "
        "keys, registration, or payment. This design choice ensures that the application can access "
        "live data about post offices, weather, locations, holidays, bank codes, and currency rates "
        "without incurring costs or managing authentication for external services. All APIs are called "
        "from server-side API routes, which handle caching, error handling, and response formatting "
        "before returning data to the client."
    ))
    s.append(heading2("India Post Pincode API"))
    s.append(section(
        "The official India Post Pincode API at api.postalpincode.in provides free access to the complete "
        "database of 1.55 lakh post offices across India. The API supports two query modes: lookup by PIN "
        "code (6-digit postal code) returns all post offices under that PIN, and lookup by post office "
        "name returns matching offices across India. Each result includes the office name, PIN code, "
        "district, state, branch type (Head Office, Sub Office, Branch Office), delivery status, division, "
        "region, and circle. DAK OS uses this API in the FindPostOffice component, allowing users to "
        "search by PIN or name and see results inline without navigating to the India Post website."
    ))
    s.append(section(
        "The lookupPincode() and lookupPostOfficeByName() functions in src/lib/external-apis.ts handle "
        "the API calls with a 24-hour cache (post offices rarely change) using Next.js's fetch revalidation. "
        "The results are also integrated into DAK AI, which detects 6-digit numbers in user queries and "
        "automatically fetches pincode data, presenting it in a clean, formatted response with source "
        "citation. This integration means users can ask 'What post offices are under 560001?' and receive "
        "a live, accurate answer from the India Post API."
    ))
    s.append(heading2("Open-Meteo Weather API"))
    s.append(section(
        "Open-Meteo is a free weather API that provides current conditions and daily forecasts without "
        "requiring an API key. The API accepts latitude and longitude coordinates and returns temperature, "
        "apparent temperature (feels like), humidity, wind speed and direction, weather code, cloud cover, "
        "precipitation, pressure, UV index, and daily high/low temperatures with sunrise and sunset times. "
        "DAK OS uses WMO weather interpretation codes to convert numeric weather codes into human-readable "
        "descriptions like 'Clear sky', 'Partly cloudy', 'Light drizzle', and 'Thunderstorm'."
    ))
    s.append(section(
        "The getWeather() function caches responses for 10 minutes, balancing freshness with API load. "
        "The getWeatherByPlace() function combines geocoding with weather, first converting a place name "
        "to coordinates using Nominatim, then fetching weather for those coordinates. In the FindPostOffice "
        "component, when a user selects a post office, the system geocodes the office address, fetches "
        "weather for that location, and displays both the map and current weather inline. DAK AI can "
        "also answer weather queries like 'Weather in Bengaluru?' by detecting the keyword and extracting "
        "the place name."
    ))
    s.append(heading2("Nominatim Geocoding (OpenStreetMap)"))
    s.append(section(
        "Nominatim is OpenStreetMap's free geocoding service, providing forward geocoding (place name to "
        "lat/lon) and reverse geocoding (lat/lon to place name). The API requires a User-Agent header "
        "identifying the application and is rate-limited to 1 request per second for heavy usage. DAK OS "
        "uses Nominatim to convert post office addresses into coordinates for map display and weather "
        "lookup. The geocode() function restricts results to India (countrycodes=in) and returns the "
        "display name, coordinates, type, importance score, and structured address data."
    ))
    s.append(section(
        "For map display, DAK OS embeds OpenStreetMap tiles using an iframe with the export/embed.html "
        "endpoint, which accepts a bounding box and optional marker. This approach requires no API key "
        "and renders a fully interactive map with zoom, pan, and a location marker. The map is displayed "
        "at 192px height in the FindPostOffice component, with a link to open the full map on "
        "openstreetmap.org for users who want more detail."
    ))
    s.append(heading2("Nager.Date Indian Holidays API"))
    s.append(section(
        "The Nager.Date API provides public holiday data for 100+ countries, including India. The endpoint "
        "at date.nager.at/api/v3/PublicHolidays/{year}/IN returns all Indian public holidays for a given "
        "year, including the date, local name, English name, country code, and whether it's a fixed or "
        "global holiday. DAK OS uses this API to power holiday queries in DAK AI and the Postal Calendar "
        "feature. The getUpcomingIndianHolidays() function filters holidays to those occurring after "
        "today and returns the next N upcoming holidays, sorted by date."
    ))
    s.append(heading2("Razorpay IFSC API"))
    s.append(section(
        "Razorpay provides a free IFSC (Indian Financial System Code) lookup API at ifsc.razorpay.com. "
        "Given a valid IFSC code (format: AAAA0XXXXXX), the API returns the bank name, branch name, "
        "address, city, district, state, MICR code, and supported services (NEFT, RTGS, IMPS, UPI). "
        "DAK OS uses this API in DAK AI to answer questions about bank branches, which is useful for "
        "IPPB (India Post Payments Bank) and postal banking queries. The lookupIFSC() function validates "
        "the IFSC format before making the API call and caches results for 24 hours."
    ))
    s.append(heading2("Frankfurter Forex API"))
    s.append(section(
        "The Frankfurter API provides free foreign exchange rate data sourced from the European Central "
        "Bank. The API at api.frankfurter.app/latest accepts base and target currency codes and returns "
        "the current exchange rate. DAK OS includes the getForexRate() function for potential use in "
        "international postal money order calculations and currency conversion features. The API is "
        "cached for 1 hour, balancing freshness with load, and requires no authentication."
    ))
    s.append(info_box(
        "Caching Strategy Summary",
        "Pincode: 24h · Weather: 10min · Geocode: 1h · Holidays: 24h · IFSC: 24h · Forex: 1h. "
        "All caching uses Next.js fetch revalidation for server-side cache management.",
        SEM_INFO
    ))
    return s


def build_chapter_7():
    """Chapter 7: Live Web Search"""
    s = chapter_header(7, "Live Web Search Integration")
    s.append(section(
        "In addition to the structured external APIs, DAK OS integrates live web search capabilities "
        "that allow DAK AI to fetch real-time information from the internet about India Post. This "
        "integration ensures that the AI can answer questions about the latest circulars, current "
        "interest rates, recent recruitment notifications, and breaking news — information that may "
        "not yet be in the static knowledge layer. The web search uses Z.ai's functions/invoke "
        "endpoint, which provides access to the web_search function."
    ))
    s.append(heading2("Z.ai web_search Function"))
    s.append(section(
        "The Z.ai SDK exposes a functions.invoke() method that calls server-side functions like "
        "web_search and page_reader. The web_search function accepts a query string and a num "
        "parameter (number of results) and returns an array of search results, each containing a "
        "title, URL, snippet, host name, rank, date, and favicon. DAK OS calls this function via "
        "two paths: the SDK path (for Z.ai platform deployment with .z-ai-config) and the direct "
        "REST path (for Vercel deployment with ZAI_API_KEY)."
    ))
    s.append(section(
        "The liveWebSearch() function in src/lib/external-apis.ts (actually in ai-fallback.ts) first "
        "tries the SDK path, then falls back to the direct REST path. The REST call posts to "
        "{ZAI_BASE_URL}/functions/invoke with a JSON body containing the function_name and arguments. "
        "The response is parsed and normalized into a consistent WebSearchResult type with title, url, "
        "and snippet fields. If both paths fail (no ZAI_API_KEY configured), the function returns an "
        "empty array, and the AI continues with the other knowledge sources."
    ))
    s.append(heading2("India Post Context Prefixing"))
    s.append(section(
        "The fetchLiveIndiaPostData() function wraps the web search with India Post context. It checks "
        "if the user's query already mentions India Post, postal, or dak — if not, it prefixes the "
        "query with 'India Post' to focus results on postal services. This simple prefixing dramatically "
        "improves result relevance, ensuring that a query like 'latest interest rates' returns India "
        "Post savings scheme rates rather than general bank rates. The function returns a formatted "
        "context string with source URLs that is injected into the AI's system message."
    ))
    s.append(section(
        "When DAK AI receives a response that included live web search results, the UI displays a "
        "blue badge showing the number of live web sources used. This transparency helps users "
        "understand when they're seeing real-time data versus static knowledge base information. "
        "The AI is instructed to cite URLs when referencing live web data, allowing users to verify "
        "the information by visiting the source websites."
    ))
    s.append(heading2("Dedicated API Route"))
    s.append(section(
        "DAK OS also exposes the web search capability through a dedicated API route at "
        "/api/knowledge/live. This route supports both GET and POST methods, allowing other components "
        "(like the Knowledge Engine or future features) to perform live web searches independently of "
        "the DAK AI chat. The GET method accepts a query parameter q and optional maxResults, returning "
        "raw search results. The POST method accepts a JSON body with query, maxResults, and "
        "indiaPostPrefix options, returning formatted context and sources for AI integration."
    ))
    return s


def build_chapter_8():
    """Chapter 8: Authentication & Security"""
    s = chapter_header(8, "Authentication & Security")
    s.append(section(
        "DAK OS implements a robust two-factor authentication (2FA) system for admin access, combining "
        "password-based authentication with one-time password (OTP) verification. This dual-layer "
        "approach ensures that even if an admin password is compromised, an attacker cannot gain "
        "access without also controlling the admin's email or phone. The authentication system is "
        "implemented in src/lib/auth.ts and src/lib/otp-delivery.ts, with API routes in "
        "src/app/api/admin/auth and src/app/api/admin/verify."
    ))
    s.append(heading2("Password Hashing — SHA-256 with Salt"))
    s.append(section(
        "Admin passwords are never stored in plaintext. Instead, they are hashed using SHA-256 with "
        "a salt value. The hashing function in src/lib/auth.ts concatenates a fixed salt string "
        "('dak-os-fixed-salt-2026-change-in-production') before and after the password, creating "
        "a salted hash that is resistant to rainbow table attacks. The resulting hash is stored in "
        "the DAKOS_ADMIN_PASSWORD_HASH environment variable. During authentication, the submitted "
        "password is hashed using the same salt+password+salt formula and compared to the stored hash."
    ))
    s.append(section(
        "While SHA-256 with salt is adequate for this application's threat model, the system is "
        "designed to allow easy migration to stronger algorithms like bcrypt or argon2 in the future. "
        "The salt string includes a 'change-in-production' reminder, encouraging deployment-specific "
        "salt customization for enhanced security. The admin password, mobile number, and email "
        "address are all configured through environment variables, keeping sensitive credentials "
        "out of the codebase."
    ))
    s.append(heading2("OTP Delivery — Email and SMS"))
    s.append(section(
        "After password verification, the system generates a 6-digit one-time password and delivers "
        "it to the admin's registered mobile number (via SMS) and email address (via email). The "
        "OTP is valid for 5 minutes (configurable via DAKOS_OTP_EXPIRY_MINUTES) and allows a maximum "
        "of 3 verification attempts (configurable via DAKOS_OTP_MAX_ATTEMPTS) before being invalidated. "
        "This time-limiting and attempt-limiting prevents brute-force attacks on the OTP."
    ))
    s.append(section(
        "Email delivery uses Nodemailer with Gmail SMTP, requiring the EMAIL_USER and "
        "EMAIL_APP_PASSWORD environment variables. The EMAIL_APP_PASSWORD is a Gmail App Password "
        "(not the regular Gmail password), which can be generated from the Google Account security "
        "settings. SMS delivery uses the MSG91 API, requiring MSG91_AUTH_KEY and MSG91_TEMPLATE_ID "
        "environment variables. MSG91 is chosen for its free tier that supports Indian mobile numbers, "
        "making it cost-effective for the application's primary user base."
    ))
    s.append(heading2("Session Tokens — HMAC-SHA256"))
    s.append(section(
        "Upon successful OTP verification, the system generates a session token using HMAC-SHA256 "
        "signature. The token encodes the admin user ID, role, and expiration timestamp, signed with "
        "a secret key derived from the admin password hash. The token has a 1-hour expiration, after "
        "which the admin must re-authenticate. The token is returned to the client and stored in "
        "localStorage, included in subsequent API requests as a Bearer token for authorization."
    ))
    s.append(section(
        "The HMAC-SHA256 signature ensures that tokens cannot be tampered with — any modification to "
        "the token payload invalidates the signature, causing the server to reject the token. This "
        "stateless token approach works well in serverless environments, as it doesn't require server-side "
        "session storage. The token verification function checks both the signature validity and the "
        "expiration time, returning the decoded payload if valid or null if invalid or expired."
    ))
    s.append(heading2("Role-Based Access Control"))
    s.append(section(
        "DAK OS supports five user roles: ASPIRANT (exam candidates), EMPLOYEE (working postal staff), "
        "TRAINER (content creators and faculty), ADMINISTRATOR (system governors), and KNOWLEDGE_MANAGER "
        "(content curators). The role is stored in localStorage and passed to components that need "
        "role-aware behavior. While all five modes (Academy, Office, Business, Citizen, DAK AI) are "
        "visible to all roles, the content and depth of responses are tailored based on the role. "
        "For example, the DAK AI system prompt includes role-specific instructions: ASPIRANT gets "
        "exam-focused responses with PYQ examples, EMPLOYEE gets operational responses with rule "
        "numbers, and TRAINER gets pedagogical responses with teaching approaches."
    ))
    return s


def build_chapter_9():
    """Chapter 9: Notification & Communication"""
    s = chapter_header(9, "Notification & Communication")
    s.append(section(
        "DAK OS includes a comprehensive notification system that keeps users informed about the latest "
        "circulars, recruitment alerts, rate changes, and system updates. The notification system "
        "consists of a bell icon in the top header, a dropdown panel that displays recent notifications, "
        "and a data layer that categorizes notifications by type, priority, and source. The system is "
        "designed to be non-intrusive, allowing users to check notifications when convenient rather "
        "than interrupting their workflow."
    ))
    s.append(heading2("Notification Data Model"))
    s.append(section(
        "Notifications are defined in src/data/dakOSData.ts as an array of notification objects. Each "
        "notification includes an ID, title, body text, category (like recruitment, circular, rate_change, "
        "exam_alert), priority level (critical, high, normal), source (like Directorate, Circle Office, "
        "SB Directorate), publication date, and optional circle tag for region-specific notifications. "
        "The notifications are sorted by date, with the most recent appearing first. The system currently "
        "includes 17 pre-loaded notifications covering topics like MTS recruitment, savings rate updates, "
        "PLI bonus declarations, and cyclone warning protocols."
    ))
    s.append(heading2("Notification Dropdown UI"))
    s.append(section(
        "The notification bell icon in the header displays a red dot indicator when there are unread "
        "notifications. Clicking the bell opens a dropdown panel that renders at the root level of the "
        "DOM (outside the header element) to avoid CSS containing block issues with backdrop-filter. "
        "The panel includes a full-screen backdrop that dims the rest of the interface and closes the "
        "panel when clicked. The panel header shows the total notification count and a close button, "
        "while the body contains a scrollable list of notifications with priority-colored indicators "
        "(red for critical, orange for high, blue for normal)."
    ))
    s.append(section(
        "Each notification item displays the category badge, optional circle badge, title, body text "
        "(truncated to 2 lines), publication date, and source. Clicking a notification closes the panel "
        "and navigates to the Circular Intelligence section for more details. The panel footer includes "
        "a 'View all notifications by category' link. The dropdown uses Framer Motion for smooth entrance "
        "and exit animations, with opacity and y-axis transitions for a polished feel."
    ))
    s.append(heading2("Email Communication — Nodemailer + Gmail SMTP"))
    s.append(section(
        "Beyond the in-app notification system, DAK OS uses Nodemailer with Gmail SMTP for transactional "
        "email communication. The primary use case is OTP delivery for admin 2FA authentication, but "
        "the infrastructure supports any email communication need. The email configuration requires "
        "two environment variables: EMAIL_USER (the Gmail address) and EMAIL_APP_PASSWORD (a Gmail App "
        "Password, not the regular account password). The otp-delivery.ts module constructs the email "
        "with a professional template, including the OTP code, expiration time, and a security warning "
        "against sharing the code."
    ))
    s.append(section(
        "Gmail SMTP is chosen for its reliability, deliverability, and zero cost for low-volume email. "
        "The App Password mechanism is more secure than using the regular account password, as it can "
        "be revoked independently and is restricted to SMTP use. For higher volume needs, the system "
        "can be migrated to services like SendGrid, Postmark, or Amazon SES by updating the Nodemailer "
        "transport configuration."
    ))
    s.append(heading2("SMS Communication — MSG91 API"))
    s.append(section(
        "For SMS delivery, DAK OS integrates the MSG91 API, which specializes in SMS communication "
        "for Indian mobile numbers. MSG91 offers a free tier that supports a limited number of SMS "
        "per month, making it suitable for the application's admin OTP use case. The SMS integration "
        "requires MSG91_AUTH_KEY and MSG91_TEMPLATE_ID environment variables. The template ID references "
        "a pre-approved SMS template that includes the OTP variable, ensuring compliance with Indian "
        "telecom regulations that require pre-registered templates for transactional SMS."
    ))
    s.append(section(
        "The OTP delivery system attempts both email and SMS simultaneously, ensuring that the admin "
        "receives the OTP through at least one channel even if one fails. The delivery function logs "
        "success or failure for each channel, allowing administrators to diagnose delivery issues. "
        "If both channels fail, the system returns an error to the client, prompting the user to "
        "verify their contact information or try again later."
    ))
    return s


def build_chapter_10():
    """Chapter 10: UI/UX Design System"""
    s = chapter_header(10, "UI/UX Design System")
    s.append(section(
        "DAK OS features a custom design system built on top of Tailwind CSS and shadcn/ui, with "
        "India Post's brand colors as the foundation. The design system prioritizes visual consistency, "
        "accessibility, and performance, with reusable utility classes that encapsulate complex visual "
        "patterns. The system is defined in src/app/globals.css and used throughout the application's "
        "components, creating a cohesive look and feel that is instantly recognizable as DAK OS."
    ))
    s.append(heading2("Color Palette — India Post Brand"))
    s.append(section(
        "The primary brand palette is derived from India Post's official colors: red (#dc2626), orange "
        "(#ea580c), and amber (#f59e0b). These colors are used in the dak-gradient utility class, which "
        "creates a diagonal gradient from red through orange to amber, applied to buttons, logos, and "
        "accent elements. The palette is defined using the oklch color space for perceptual uniformity, "
        "ensuring that colors appear consistent across different displays and gamuts. The primary color "
        "is set to oklch(0.48 0.22 27), a warm red-orange that matches India Post's visual identity."
    ))
    s.append(section(
        "Secondary colors include cream backgrounds (oklch(0.99 0.005 30)), white cards, and muted "
        "foregrounds (oklch(0.52 0.02 40)) for secondary text. The dark mode inverts the palette, "
        "using dark backgrounds (oklch(0.16 0.015 30)) with light text. Both light and dark modes "
        "use the same accent colors for brand consistency. The chart palette includes five colors "
        "(red, orange, amber, green, purple) for data visualization, all derived from the same hue "
        "family for visual harmony."
    ))
    s.append(heading2("Custom Utility Classes"))
    s.append(section(
        "The design system includes several custom utility classes that encapsulate complex visual "
        "patterns. The dak-gradient class creates the brand gradient background. The dak-text-gradient "
        "class applies the same gradient to text using background-clip, creating eye-catching headlines. "
        "The dak-text-gradient-animated class extends this with a 6-stop shifting gradient animation "
        "that cycles through hues over 6 seconds, used for hero headlines and the 'OS' in the logo."
    ))
    s.append(section(
        "The dak-glass class implements glassmorphism with a semi-transparent white background "
        "(rgba(255,255,255,0.65)), backdrop-filter blur with saturation boost, and a subtle border. "
        "This is used for the sticky top bar and notification dropdown. The dak-glow-primary class "
        "adds a brand-colored box-shadow glow, used for CTAs and emblems. The dak-aurora class creates "
        "an ambient rotating conic gradient background, and dak-dot-bg adds a subtle dot pattern for "
        "textured backgrounds."
    ))
    s.append(heading2("Typography System"))
    s.append(section(
        "DAK OS uses Inter as the primary sans-serif font for headings and UI text, loaded through "
        "Next.js's font optimization system. Inter is chosen for its excellent legibility at small "
        "sizes, modern geometric design, and extensive weight support (100-900). For body text in "
        "longer-form content, the system falls back to system serif fonts. For code blocks and "
        "monospace text, DejaVu Sans Mono is used for its clear character differentiation and "
        "consistent rendering across platforms."
    ))
    s.append(section(
        "The type scale follows a modular system with base size 10.5pt for body text, 15pt for h2 "
        "headings, 22pt for h1 headings, and 36pt for cover titles. Line heights are set to 1.5x "
        "the font size for body text for comfortable reading, and tighter (1.2x) for headings to "
        "create visual density. Letter spacing is slightly increased for uppercase labels and "
        "decreased for large display text, following editorial typography best practices."
    ))
    s.append(heading2("Animation Patterns"))
    s.append(section(
        "Framer Motion powers all animations in DAK OS, with several reusable patterns. The staggered "
        "entrance pattern animates lists of items with incremental delays, creating a cascading reveal "
        "effect. The breath-cycle pattern uses a 2-second interval to alternate between 'in' and 'out' "
        "phases, driving the gentle scale pulsing of the hero emblem and date stamp. The typewriter "
        "pattern reveals text character-by-character at 18ms intervals for postmaster quotes on the "
        "boutique landing page. The Ken Burns pattern slowly zooms images on hover for a cinematic feel."
    ))
    s.append(section(
        "All animations are designed to be subtle and non-distracting, enhancing the user experience "
        "without drawing attention to themselves. The animation durations range from 200ms for micro-"
        "interactions to 4 seconds for ambient effects, with easing curves that feel natural. The "
        "system respects prefers-reduced-motion, disabling non-essential animations for users who "
        "are sensitive to motion. This accessibility consideration is critical for a government-"
        "adjacent application with a diverse user base."
    ))
    return s


def build_chapter_11():
    """Chapter 11: Specialized Components"""
    s = chapter_header(11, "Specialized Components")
    s.append(section(
        "DAK OS includes several specialized components that demonstrate the design system's range "
        "and the application's commitment to rich, interactive experiences. These components go beyond "
        "standard CRUD interfaces, incorporating mathematical visualization, cinematic landing pages, "
        "and authentic postal design elements. Each component is self-contained, reusable, and "
        "accessible from specific modes within the application."
    ))
    s.append(heading2("Calculus Lab — Mathematical Visualization"))
    s.append(section(
        "The Calculus Lab is an interactive mathematics visualization tool accessible from Academy "
        "mode. It demonstrates derivatives, integrals, and limits through animated SVG graphs rendered "
        "on graph paper with a millimeter grid. The lab features five sections: a hero section with "
        "an animated tangent line sweeping along sin(x), a derivative explorer with side-by-side "
        "function and derivative plots, a Riemann sum integral explorer with adjustable partition "
        "count, an epsilon-delta limit visual proof tool, and a practice section with step-through "
        "worked examples."
    ))
    s.append(section(
        "Mathematical formulas are rendered using KaTeX, a fast, accurate math typesetting library. "
        "The Tex component wraps KaTeX's renderToString function, supporting both inline and display "
        "mode. The derivative explorer allows users to drag a point along a curve and see the tangent "
        "line update in real-time, with the slope value displayed live. The Riemann sum explorer "
        "lets users adjust the number of partitions from 1 to 60 and switch between left, midpoint, "
        "and right sampling, watching the approximation converge to the exact integral value. The "
        "color palette uses navy, paper white, derivative orange, and integral green on a graph "
        "paper background."
    ))
    s.append(heading2("Boutique Landing — Calm Postal Experience"))
    s.append(section(
        "The Boutique Landing page reimagines India Post as a calm, considered sanctuary, drawing "
        "design language from boutique yoga studios. The page features a 4-second breath-cycle hero "
        "with a slow-breathing visual, six postal practices (Speed Post, Registered Post, Insured "
        "Parcel, Savings & RD, PLI/RPLI, Philately) presented as cards with gradient hover effects, "
        "three postmaster bios with typewriter quotes that type out character-by-character on hover, "
        "an expandable weekly schedule with seat availability, and a first-visit booking form."
    ))
    s.append(section(
        "The page uses the full DAK OS brand palette with warm sand, sage green, off-white, terracotta, "
        "and dusk pink colors. Key interactions include a 600ms ease fade-up for headlines as they "
        "enter view, Ken Burns zoom on portrait images, a typewriter effect for postmaster quotes at "
        "18ms per character, expandable schedule rows that reveal room and prerequisite information, "
        "an opt-in soft chime that plays once on first scroll using the Web Audio API, and a booking "
        "form that transitions to a success state on submission. The page is accessible from Citizen "
        "mode and demonstrates the design system's ability to create emotionally resonant experiences."
    ))
    s.append(heading2("India Post Circular Date Stamp"))
    s.append(section(
        "The landing page hero features a small, authentic India Post circular date stamp rendered "
        "as an SVG with arced text. The stamp design mimics the rubber date stamps used in post "
        "offices across India, with 'INDIA POST' arced across the top using SVG textPath on a "
        "circular arc, star separators at the 9 o'clock and 3 o'clock positions, 'भारतीय डाक' arced "
        "across the bottom, and the current date in the center. The date is dynamic, computed from "
        "new Date() and formatted as 'DD MMM' (e.g., '18 JUL') with the current year below."
    ))
    s.append(section(
        "The stamp uses a double-ring circle (outer bold, inner thin) for the classic date stamp "
        "look, with a brand gradient ink color (red to orange to dark red). An feTurbulence filter "
        "adds subtle ink texture for an authentic rubber stamp feel. The stamp gently floats up and "
        "down with a slight rotation wobble, driven by the breath-cycle animation, creating the "
        "feeling of a stamp suspended by a thread. A date-rollover check runs every 60 seconds, "
        "ensuring the stamp stays in sync across midnight. The stamp is rendered at 140x140 pixels, "
        "small enough to be an accent element rather than a focal point."
    ))
    return s


def build_chapter_12():
    """Chapter 12: Postal Calculators"""
    s = chapter_header(12, "Postal Calculators — Real India Post Tariffs")
    s.append(section(
        "DAK OS includes accurate postal calculators based on real India Post tariff data, effective "
        "from 01 October 2020. The calculators cover letters, parcels, Speed Post documents, and "
        "Speed Post parcels, with support for distance zones, weight slabs, optional services, and "
        "GST calculation. The tariff data is defined in src/data/tariffData.ts, a comprehensive "
        "dataset that mirrors the official India Post rate card."
    ))
    s.append(heading2("Letter Postage Calculator"))
    s.append(section(
        "The letter postage calculator handles inland letters up to 2 kg. The tariff structure uses "
        "weight slabs: up to 50g, 51-100g, 101-150g, 151-200g, 201-250g, 251-500g, 501-1000g, "
        "1001-2000g. Each slab has a specific rate, and the calculator returns the base postage, "
        "GST (18%), and total amount. The calculator also supports registration fee and acknowledgment "
        "fee for add-on services. The calculateLetterPostage() function takes a weight in grams and "
        "returns a breakdown object with all components."
    ))
    s.append(heading2("Parcel Postage Calculator"))
    s.append(section(
        "Parcel postage is calculated based on weight and distance zone. India Post defines six "
        "distance zones: Local (within same city), Up to 200 km, 201-500 km, 501-1000 km, "
        "1001-2000 km, and Above 2000 km. Each zone has a different rate per kg, with fractional kg "
        "rounded up. The maximum inland parcel weight is 20 kg (35 kg with prior Circle Head "
        "approval). The calculateParcelPostage() function takes weight and zone, returning the "
        "postage breakdown including GST."
    ))
    s.append(heading2("Speed Post Calculator"))
    s.append(section(
        "Speed Post has separate tariffs for documents and parcels. The document tariff covers up to "
        "2 kg with slab-based pricing, while the parcel tariff covers up to 35 kg with zone-based "
        "pricing. Speed Post also offers optional OTP delivery confirmation and proof of delivery "
        "services, each with additional fees. The calculateSpeedPostDocument() and "
        "calculateSpeedPostParcel() functions handle these calculations, returning itemized breakdowns "
        "that show the base tariff, each optional service fee, GST, and total."
    ))
    s.append(heading2("Savings Scheme Calculators"))
    s.append(section(
        "Beyond postage, DAK OS includes maturity calculators for postal savings schemes: Recurring "
        "Deposit (RD), Time Deposit (TD), Monthly Income Scheme (MIS), Senior Citizen Savings Scheme "
        "(SCSS), and Sukanya Samriddhi Account (SSA). These calculators use the current Q3 FY26 "
        "interest rates (RD: 6.7%, TD: 6.9-7.5%, MIS: 7.4%, SCSS: 8.2%, SSA: 8.2%) and compute "
        "maturity values, interest earned, and monthly income where applicable. The calculators "
        "are integrated into the Business mode and the Calculators Hub, accessible from multiple "
        "entry points."
    ))
    s.append(info_box(
        "Current Interest Rates (Q3 FY26)",
        "SB: 4.0% · RD: 6.7% · TD: 6.9-7.5% · MIS: 7.4% · SCSS: 8.2% · NSC: 7.7% · "
        "KVP: 7.5% · PPF: 7.1% · SSA: 8.2% · PLI Bonus WLA: ₹80, EA: ₹75, AEA: ₹70 per ₹1000 SA",
        SEM_INFO
    ))
    return s


def build_chapter_13():
    """Chapter 13: Five Modes Architecture"""
    s = chapter_header(13, "Five Modes Architecture")
    s.append(section(
        "DAK OS organizes its functionality into five primary modes, each serving a distinct user "
        "need and audience. This mode-driven architecture, inspired by modern operating systems, "
        "provides clear separation of concerns while maintaining a unified user experience. All "
        "modes share the same authentication, navigation, and design system, but each presents "
        "a curated set of features relevant to its purpose. The modes are accessible from the "
        "left sidebar and the dashboard home's mission selection cards."
    ))
    s.append(heading2("Academy Mode — Learn & Prepare"))
    s.append(section(
        "Academy mode serves exam aspirants preparing for MTS, Postman, Mail Guard, PA/SA, IP, and "
        "PS Group B recruitment exams. The mode includes Continue Learning (study progress tracking), "
        "My Exams (exam-specific preparation paths), PYQs (Previous Year Questions bank with 95 "
        "questions from 7 circles), Mock Tests (AI-scored practice tests), Calculus Lab (math "
        "visualization), Notifications (recruitment alerts), and Recent Activity (study history). "
        "Each feature is designed to support the exam preparation lifecycle, from initial learning "
        "through practice to final revision."
    ))
    s.append(section(
        "The PYQ bank is particularly valuable, containing verified questions from Telangana, West "
        "Bengal, Delhi, Maharashtra, Kerala, Odisha, and Andhra Pradesh 2025 exams. Each question "
        "includes the correct answer, detailed explanation, source citation, difficulty level, and "
        "contest flags for disputed answers. The mock test generator can create 10-question tests "
        "from the PYQ bank, with AI-powered scoring that assesses difficulty, frequency, importance, "
        "and exam probability for each question."
    ))
    s.append(heading2("Office Mode — Work & Operations"))
    s.append(section(
        "Office mode serves working postal staff (PAs, Postmen, Mail Guards, IPOs) with operational "
        "tools. Features include Generate Email (AI-drafted official emails), Duty Lists (duty roster "
        "generation), Circulars (latest circulars and orders), Orders (departmental orders), Office "
        "Tools (calculators and references), and Knowledge Base (search manuals and rules). The "
        "email generator can draft official communications based on brief descriptions, while the "
        "duty list generator creates rosters based on staff and shift inputs."
    ))
    s.append(section(
        "The Knowledge Base search is powered by the same RAG architecture as DAK AI, searching "
        "across 62 official documents and 25,862 text chunks. Office mode is designed for quick, "
        "operational lookups — when a customer asks about Rule 38 transfers, an employee can type "
        "one sentence and get the rule, explanation, and source citation in under three seconds."
    ))
    s.append(heading2("Business Mode — Serve Customers"))
    s.append(section(
        "Business mode serves counter staff and customer-facing employees with tools for scheme "
        "recommendations and product information. Features include Customer Advisor (AI-powered "
        "scheme recommendations from customer profile), Savings Schemes (12 products with full "
        "details), PLI (Postal Life Insurance plans), RPLI (Rural Postal Life Insurance), Product "
        "Comparison (side-by-side scheme comparison), and Calculators (maturity and premium "
        "calculators). The Customer Advisor takes inputs like age, goal, monthly investment, "
        "duration, risk tolerance, and tax bracket to recommend suitable schemes."
    ))
    s.append(section(
        "The 12 savings products include SB, RD, TD, MIS, SCSS, NSC, KVP, SSA, PPF, PLI, RPLI, "
        "and IPPB, each with current interest rates, eligibility criteria, tax benefits, and "
        "maturity rules. The Financial Intelligence engine maintains 40 quarters of historical "
        "rate data (2015-2026), enabling trend analysis and projection. The advisory AI generates "
        "customer-friendly explanations that counter staff can read directly to customers."
    ))
    s.append(heading2("Citizen Mode — Public Services"))
    s.append(section(
        "Citizen mode serves the general public with self-service tools. Features include Track "
        "Article (Speed Post and parcel tracking), Postage Calculator (accurate tariff calculation), "
        "Find Post Office (pincode search with map and weather), Service Guide (12 citizen-facing "
        "services explained), FAQ Center (common questions answered), Complaints (CPGRAMS portal), "
        "Savings Schemes (citizen-facing scheme information), and Boutique Experience (calm postal "
        "service showcase). The Find Post Office feature uses the live India Post API for pincode "
        "lookup, OpenStreetMap for location display, and Open-Meteo for weather — all inline without "
        "navigating to external sites."
    ))
    s.append(heading2("DAK AI — Universal Assistant"))
    s.append(section(
        "DAK AI is the fifth and most versatile mode, serving as a universal assistant accessible "
        "from all other modes. It uses the 3-layer AI fallback chain (ZAI direct REST, ZAI SDK, "
        "OpenRouter, knowledge layer) to answer any question about postal services, exam preparation, "
        "savings schemes, rules, and procedures. DAK AI integrates live web search for real-time "
        "data, external APIs for pincode/weather/holiday/IFSC lookups, and the full knowledge layer "
        "for grounded, source-cited responses. The chat interface shows badges indicating which "
        "knowledge sources were used (KB hits, live web hits, live API hits, AI provider)."
    ))
    return s


def build_chapter_14():
    """Chapter 14: Deployment & DevOps"""
    s = chapter_header(14, "Deployment & DevOps")
    s.append(section(
        "DAK OS is deployed on Vercel, the platform created by the team behind Next.js. Vercel "
        "provides seamless GitHub integration, automatic deployments on push, preview deployments "
        "for pull requests, and global CDN distribution. The deployment pipeline is configured "
        "through the next.config.ts file and Vercel's project settings, with environment variables "
        "managed through the Vercel dashboard for security."
    ))
    s.append(heading2("Vercel Deployment Configuration"))
    s.append(section(
        "The next.config.ts file is configured with output: 'standalone', which produces a self-"
        "contained build that includes only the necessary files for production. This reduces cold "
        "start times for serverless functions and ensures optimal performance. The TypeScript "
        "configuration includes ignoreBuildErrors: true, allowing deployment even when minor type "
        "issues exist in non-critical paths. React StrictMode is disabled in production to prevent "
        "double-rendering of effects, which can cause issues with animations and side effects."
    ))
    s.append(section(
        "Vercel automatically detects Next.js projects and configures the build and deployment "
        "pipeline. The build command runs 'next build' which compiles the application, optimizes "
        "assets, and creates the standalone output. Serverless functions are deployed for each API "
        "route, with automatic scaling based on traffic. The global CDN distributes static assets "
        "from edge locations worldwide, ensuring fast page loads for users across India and beyond."
    ))
    s.append(heading2("Environment Variables"))
    s.append(section(
        "DAK OS requires several environment variables for full functionality. The ZAI_API_KEY "
        "enables direct REST calls to the Z.ai API for GLM-4.5 AI completions. The OPENROUTER_API_KEY "
        "enables the OpenRouter fallback layer with Llama 3.1 8B. The DAKOS_ADMIN_PASSWORD and "
        "DAKOS_ADMIN_PASSWORD_HASH configure admin authentication, while DAKOS_ADMIN_MOBILE and "
        "DAKOS_ADMIN_EMAIL specify OTP delivery targets. EMAIL_USER and EMAIL_APP_PASSWORD configure "
        "Gmail SMTP for email OTP delivery. MSG91_AUTH_KEY and MSG91_TEMPLATE_ID configure SMS "
        "OTP delivery."
    ))
    s.append(section(
        "Optional variables include ZAI_BASE_URL (defaults to https://api.z.ai/api/paas/v1) and "
        "ZAI_MODEL (defaults to glm-4.5) for custom Z.ai endpoint configuration. The DATABASE_URL "
        "variable configures the Prisma database connection, defaulting to a local SQLite file. "
        "All environment variables are documented in the .env.example file, which serves as a "
        "template for local development. Sensitive variables are never committed to the repository "
        "and are managed exclusively through the Vercel dashboard's Environment Variables section."
    ))
    s.append(heading2("GitHub Version Control"))
    s.append(section(
        "The DAK OS source code is hosted on GitHub at github.com/studyj1999-ai/DAK-OS. The "
        "repository uses a main branch for production releases, with feature development on "
        "separate branches. Commits follow conventional commit format (feat:, fix:, docs:, etc.) "
        "for clear change history. The .gitignore file excludes node_modules, .next, .env, "
        "upload/, knowledge/, and other generated or sensitive files from version control."
    ))
    s.append(section(
        "GitHub integration with Vercel is configured through the Vercel dashboard, connecting "
        "the repository to the Vercel project. Every push to the main branch triggers an automatic "
        "deployment to production. Pull requests create preview deployments with unique URLs, "
        "allowing for testing before merging. The GitHub Push feature in DAK OS Settings allows "
        "users to push code directly from the application interface using a personal access token, "
        "which is used once and immediately discarded for security."
    ))
    return s


def build_chapter_15():
    """Chapter 15: Performance, Caching & Future Roadmap"""
    s = chapter_header(15, "Performance, Caching & Future Roadmap")
    s.append(section(
        "DAK OS is designed with performance as a first-class concern, balancing rich functionality "
        "with fast load times and responsive interactions. The application uses multiple caching "
        "strategies, code splitting, and optimized rendering patterns to deliver a smooth user "
        "experience. This chapter covers the current performance optimizations and outlines the "
        "future roadmap for the platform."
    ))
    s.append(heading2("Caching Strategy"))
    s.append(section(
        "Caching is implemented at multiple levels throughout DAK OS. External API responses are "
        "cached using Next.js's built-in fetch revalidation, with cache durations tuned to each "
        "data source's update frequency. Pincode lookups are cached for 24 hours, as post offices "
        "rarely change. Weather data is cached for 10 minutes, balancing freshness with API load. "
        "Geocoding results are cached for 1 hour, and holiday data for 24 hours. IFSC bank code "
        "lookups are cached for 24 hours, and forex rates for 1 hour."
    ))
    s.append(section(
        "On the client side, React's built-in memoization (useMemo, useCallback) prevents unnecessary "
        "recomputations and re-renders. The DAK AI chat history is maintained in component state, "
        "avoiding unnecessary API calls for repeated queries. The Prisma database client is "
        "instantiated as a singleton, preventing connection pool exhaustion in serverless "
        "environments. These caching strategies ensure that the application remains responsive "
        "even under load."
    ))
    s.append(heading2("Code Splitting and Lazy Loading"))
    s.append(section(
        "Next.js automatically code-splits each page and API route, loading only the necessary "
        "JavaScript for the current view. Heavy components like the Calculus Lab and Boutique Landing "
        "are dynamically imported, reducing the initial bundle size. Images are optimized through "
        "Next.js's Image component, which supports lazy loading, responsive sizing, and modern "
        "formats like WebP. The standalone output mode further reduces bundle size by tree-shaking "
        "unused dependencies."
    ))
    s.append(heading2("Future Roadmap"))
    s.append(section(
        "The DAK OS roadmap includes several planned enhancements. Real-time communication features "
        "using WebSocket/Socket.io are planned for live collaboration between postal staff and "
        "real-time tracking updates. A Progressive Web App (PWA) configuration would enable offline "
        "access to critical features, push notifications, and home screen installation on mobile "
        "devices. A dedicated mobile application (React Native or Expo) would provide native "
        "performance and device integration for field staff."
    ))
    s.append(section(
        "Additional external API integrations are planned, including India Post's Track & Trace "
        "API for live article tracking, the CPGRAMS complaint system API for integrated complaint "
        "management, and the ePostOffice API for online postal service bookings. The knowledge layer "
        "will be enhanced with semantic search using embeddings, enabling more accurate retrieval "
        "of relevant information. Multi-language support (Hindi, Tamil, Telugu, Bengali) is planned "
        "to serve users across India's diverse linguistic landscape."
    ))
    s.append(section(
        "The AI intelligence layer will be extended with function calling capabilities, allowing "
        "DAK AI to perform actions (like opening accounts, filing complaints, scheduling pickups) "
        "rather than just answering questions. Voice input and output using the Z.ai ASR and TTS "
        "APIs would make the application accessible to users who prefer voice interaction. "
        "Integration with India Post's CBS (Core Banking Solution) and CEPT (Centre for Excellence "
        "in Postal Technology) systems would enable real-time account information and transaction "
        "capabilities."
    ))
    s.append(info_box(
        "DAK OS — Built for India Post",
        "DAK OS represents a new generation of postal intelligence systems — combining AI, real-time "
        "data, and beautiful design to serve every stakeholder in the India Post ecosystem. From "
        "exam aspirants to counter staff to citizens, the platform delivers accurate, source-cited, "
        "always-available postal intelligence.",
        SEM_SUCCESS
    ))
    return s


# ─── Main Build Function ─────────────────────────────────────────────

def build_pdf(output_path):
    """Build the complete PDF book."""
    print(f"Building DAK OS Technical Architecture Handbook → {output_path}")

    # Create document with custom page templates
    doc = BaseDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=MARGIN_L,
        rightMargin=MARGIN_R,
        topMargin=MARGIN_T,
        bottomMargin=MARGIN_B,
        title="DAK OS — Technical Architecture Handbook",
        author="Shankar Jadhav",
        subject="Complete tech stack explanation for DAK OS — India Post's Intelligence Operating System",
        creator="DAK OS PDF Generator",
    )

    # Define page templates
    frame_cover = Frame(0, 0, PAGE_W, PAGE_H, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0, id='cover')
    frame_content = Frame(MARGIN_L, MARGIN_B, CONTENT_W, PAGE_H - MARGIN_T - MARGIN_B, id='content')

    doc.addPageTemplates([
        PageTemplate(id='Cover', frames=frame_cover, onPage=cover_page),
        PageTemplate(id='Content', frames=frame_content, onPage=content_page),
    ])

    # Build story
    story = []

    # Cover page
    story.extend(build_cover())

    # Switch to content template
    story.append(NextPageTemplate('Content'))

    # Table of contents
    story.extend(build_toc())

    # Chapters
    story.extend(build_chapter_1())
    story.extend(build_chapter_2())
    story.extend(build_chapter_3())
    story.extend(build_chapter_4())
    story.extend(build_chapter_5())
    story.extend(build_chapter_6())
    story.extend(build_chapter_7())
    story.extend(build_chapter_8())
    story.extend(build_chapter_9())
    story.extend(build_chapter_10())
    story.extend(build_chapter_11())
    story.extend(build_chapter_12())
    story.extend(build_chapter_13())
    story.extend(build_chapter_14())
    story.extend(build_chapter_15())

    # Build
    doc.build(story)
    print(f"✓ PDF built successfully: {output_path}")
    print(f"  Size: {os.path.getsize(output_path) / 1024:.1f} KB")


if __name__ == "__main__":
    output = "/home/z/my-project/download/DAK-OS-Technical-Architecture-Handbook.pdf"
    build_pdf(output)
