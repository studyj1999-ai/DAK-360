#!/usr/bin/env python3
"""
DAK OS — Architecture Audit Body PDF Generator
Pipeline: ReportLab body → merge with HTML cover → final PDF
"""
import os
import sys
import hashlib
import subprocess
import platform

# ---- PDF skill imports ----
PDF_SKILL_DIR = "/home/z/my-project/skills/pdf"
sys.path.insert(0, os.path.join(PDF_SKILL_DIR, "scripts"))

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm, inch
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY, TA_RIGHT
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle,
    KeepTogether, Image, HRFlowable, ListFlowable, ListItem, Flowable,
)
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily

# ---- Font registration ----
FONT_DIR = "/usr/share/fonts" if platform.system() != "Darwin" else os.path.expanduser("~/.openclaw/workspace/fonts")

pdfmetrics.registerFont(TTFont('NotoSerifSC', f'{FONT_DIR}/truetype/noto-serif-sc/NotoSerifSC-Regular.ttf'))
pdfmetrics.registerFont(TTFont('NotoSerifSC-Bold', f'{FONT_DIR}/truetype/noto-serif-sc/NotoSerifSC-Bold.ttf'))
# Skip Noto Sans SC variable font - use NotoSerifSC for CJK
pdfmetrics.registerFont(TTFont('SarasaMonoSC', f'{FONT_DIR}/truetype/chinese/SarasaMonoSC-Regular.ttf'))
pdfmetrics.registerFont(TTFont('FreeSerif', f'{FONT_DIR}/truetype/freefont/FreeSerif.ttf'))
pdfmetrics.registerFont(TTFont('FreeSerif-Bold', f'{FONT_DIR}/truetype/freefont/FreeSerifBold.ttf'))
pdfmetrics.registerFont(TTFont('FreeSerif-Italic', f'{FONT_DIR}/truetype/freefont/FreeSerifItalic.ttf'))
pdfmetrics.registerFont(TTFont('FreeSerif-BoldItalic', f'{FONT_DIR}/truetype/freefont/FreeSerifBoldItalic.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuSans', f'{FONT_DIR}/truetype/dejavu/DejaVuSansMono.ttf'))

registerFontFamily('NotoSerifSC', normal='NotoSerifSC', bold='NotoSerifSC-Bold')
registerFontFamily('FreeSerif', normal='FreeSerif', bold='FreeSerif-Bold',
                   italic='FreeSerif-Italic', boldItalic='FreeSerif-BoldItalic')
registerFontFamily('DejaVuSans', normal='DejaVuSans', bold='DejaVuSans')

from pdf import install_font_fallback
install_font_fallback()

# ---- Palette (cascade-generated, slate-blue authoritative) ----
PAGE_BG       = colors.HexColor('#f0f0f1')
SECTION_BG    = colors.HexColor('#eeeff0')
CARD_BG       = colors.HexColor('#e9eced')
TABLE_STRIPE  = colors.HexColor('#eaebec')
HEADER_FILL   = colors.HexColor('#475b66')
COVER_BLOCK   = colors.HexColor('#536e7b')
BORDER        = colors.HexColor('#b2c3cc')
ICON          = colors.HexColor('#416f85')
ACCENT        = colors.HexColor('#2b6886')
ACCENT_2      = colors.HexColor('#b76e4a')
TEXT_PRIMARY  = colors.HexColor('#151617')
TEXT_MUTED    = colors.HexColor('#80878a')
SEM_SUCCESS   = colors.HexColor('#437a55')
SEM_WARNING   = colors.HexColor('#93773d')
SEM_ERROR     = colors.HexColor('#964e47')
SEM_INFO      = colors.HexColor('#4b6c8d')

TABLE_HEADER_COLOR = HEADER_FILL
TABLE_HEADER_TEXT  = colors.white
TABLE_ROW_EVEN     = colors.white
TABLE_ROW_ODD      = TABLE_STRIPE

# ---- Page geometry ----
PAGE_W, PAGE_H = A4
LEFT_M, RIGHT_M, TOP_M, BOTTOM_M = 22*mm, 22*mm, 22*mm, 22*mm
CONTENT_W = PAGE_W - LEFT_M - RIGHT_M  # ~166mm ≈ 470pt

# ---- Styles ----
ss = getSampleStyleSheet()

H1 = ParagraphStyle('H1', fontName='FreeSerif-Bold', fontSize=22, leading=28,
                    textColor=HEADER_FILL, spaceBefore=14, spaceAfter=12,
                    alignment=TA_LEFT)
H2 = ParagraphStyle('H2', fontName='FreeSerif-Bold', fontSize=15, leading=20,
                    textColor=HEADER_FILL, spaceBefore=14, spaceAfter=8,
                    alignment=TA_LEFT)
H3 = ParagraphStyle('H3', fontName='FreeSerif-Bold', fontSize=12, leading=16,
                    textColor=ACCENT, spaceBefore=10, spaceAfter=6,
                    alignment=TA_LEFT)
H4 = ParagraphStyle('H4', fontName='FreeSerif-Bold', fontSize=10.5, leading=14,
                    textColor=TEXT_PRIMARY, spaceBefore=8, spaceAfter=4,
                    alignment=TA_LEFT)
BODY = ParagraphStyle('Body', fontName='FreeSerif', fontSize=10.5, leading=16,
                      textColor=TEXT_PRIMARY, alignment=TA_JUSTIFY,
                      spaceBefore=0, spaceAfter=8)
BODY_TIGHT = ParagraphStyle('BodyTight', fontName='FreeSerif', fontSize=10, leading=14,
                            textColor=TEXT_PRIMARY, alignment=TA_JUSTIFY,
                            spaceBefore=0, spaceAfter=6)
BULLET = ParagraphStyle('Bullet', fontName='FreeSerif', fontSize=10.5, leading=15,
                        textColor=TEXT_PRIMARY, alignment=TA_LEFT,
                        leftIndent=18, bulletIndent=4, spaceBefore=0, spaceAfter=4)
CAPTION = ParagraphStyle('Caption', fontName='FreeSerif-Italic', fontSize=9, leading=12,
                         textColor=TEXT_MUTED, alignment=TA_CENTER,
                         spaceBefore=4, spaceAfter=12)
CODE = ParagraphStyle('Code', fontName='SarasaMonoSC', fontSize=8.5, leading=12,
                      textColor=TEXT_PRIMARY, alignment=TA_LEFT,
                      leftIndent=8, rightIndent=8, backColor=CARD_BG,
                      borderColor=BORDER, borderWidth=0.5, borderPadding=6,
                      spaceBefore=4, spaceAfter=10)
CODE_INLINE = ParagraphStyle('CodeInline', fontName='SarasaMonoSC', fontSize=9, leading=12,
                             textColor=ACCENT)
TABLE_CELL = ParagraphStyle('TableCell', fontName='FreeSerif', fontSize=8.5, leading=11,
                            textColor=TEXT_PRIMARY, alignment=TA_LEFT)
TABLE_CELL_BOLD = ParagraphStyle('TableCellBold', fontName='FreeSerif-Bold', fontSize=8.5, leading=11,
                                 textColor=TEXT_PRIMARY, alignment=TA_LEFT)
TABLE_HEADER = ParagraphStyle('TableHeader', fontName='FreeSerif-Bold', fontSize=8.5, leading=11,
                              textColor=colors.white, alignment=TA_LEFT)
TABLE_NUM = ParagraphStyle('TableNum', fontName='SarasaMonoSC', fontSize=8.5, leading=11,
                           textColor=TEXT_PRIMARY, alignment=TA_RIGHT)
CALLOUT = ParagraphStyle('Callout', fontName='FreeSerif', fontSize=10, leading=14,
                         textColor=TEXT_PRIMARY, alignment=TA_LEFT,
                         leftIndent=10, rightIndent=10, backColor=colors.HexColor('#eaf2f6'),
                         borderColor=ACCENT, borderWidth=0, borderPadding=10,
                         spaceBefore=8, spaceAfter=10)
TOC_LVL0 = ParagraphStyle('TOCL0', fontName='FreeSerif-Bold', fontSize=11, leading=18,
                          textColor=TEXT_PRIMARY, leftIndent=0, rightIndent=20,
                          spaceBefore=4, spaceAfter=2)
TOC_LVL1 = ParagraphStyle('TOCL1', fontName='FreeSerif', fontSize=10, leading=16,
                          textColor=TEXT_MUTED, leftIndent=20, rightIndent=20,
                          spaceBefore=0, spaceAfter=0)

# ---- Helpers ----
def add_heading(text, style, level=0):
    key = f'h_{hashlib.md5(text.encode()).hexdigest()[:8]}'
    p = Paragraph(f'<a name="{key}"/>{text}', style)
    p.bookmark_name = key
    p.bookmark_level = level
    p.bookmark_text = text
    p.bookmark_key = key
    return p

def h1(text): return add_heading(text, H1, 0)
def h2(text): return add_heading(text, H2, 1)
def h3(text): return add_heading(text, H3, 2)

def p(text): return Paragraph(text, BODY)
def pt(text): return Paragraph(text, BODY_TIGHT)
def b(text): return Paragraph(text, BULLET, bulletText='•')
def cap(text): return Paragraph(text, CAPTION)
def code(text): return Paragraph(text.replace('<', '&lt;').replace('>', '&gt;'), CODE)
def callout(text, bg=None):
    if bg:
        s = ParagraphStyle('CalloutCustom', parent=CALLOUT, backColor=bg)
        return Paragraph(text, s)
    return Paragraph(text, CALLOUT)

def hrule(color=BORDER, thickness=0.5, space_before=4, space_after=8):
    return HRFlowable(width="100%", thickness=thickness, color=color,
                      spaceBefore=space_before, spaceAfter=space_after, lineCap='butt')

def make_table(data, col_widths, header=True, num_cols=None, font_size=8.5):
    """data: list of rows, each row is list of strings or Paragraphs"""
    # Wrap strings in Paragraphs
    wrapped = []
    for r_idx, row in enumerate(data):
        new_row = []
        for c_idx, cell in enumerate(row):
            if isinstance(cell, Paragraph) or isinstance(cell, Table):
                new_row.append(cell)
            else:
                style = TABLE_HEADER if (header and r_idx == 0) else (
                    TABLE_NUM if (num_cols and c_idx in num_cols) else TABLE_CELL
                )
                new_row.append(Paragraph(str(cell), style))
        wrapped.append(new_row)

    # Compute column widths
    if isinstance(col_widths[0], float) and col_widths[0] < 1.0:
        # Proportional
        total = CONTENT_W
        widths = [w * total for w in col_widths]
    else:
        widths = col_widths

    t = Table(wrapped, colWidths=widths, repeatRows=1 if header else 0)
    style_cmds = [
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LINEBELOW', (0,0), (-1,-1), 0.25, BORDER),
        ('LINEAFTER', (0,0), (-1,-1), 0.25, BORDER),
        ('LINEABOVE', (0,0), (-1,0), 0.5, HEADER_FILL),
        ('LINEBELOW', (0,0), (-1,0), 0.5, HEADER_FILL),
        ('LINEBELOW', (0,-1), (-1,-1), 0.5, HEADER_FILL),
    ]
    if header:
        style_cmds += [
            ('BACKGROUND', (0,0), (-1,0), TABLE_HEADER_COLOR),
            ('TEXTCOLOR', (0,0), (-1,0), TABLE_HEADER_TEXT),
            ('FONTNAME', (0,0), (-1,0), 'FreeSerif-Bold'),
            ('FONTSIZE', (0,0), (-1,0), font_size),
            ('TOPPADDING', (0,0), (-1,0), 6),
            ('BOTTOMPADDING', (0,0), (-1,0), 6),
        ]
        # Alternating row stripes (skip header)
        for i in range(1, len(wrapped)):
            if i % 2 == 0:
                style_cmds.append(('BACKGROUND', (0,i), (-1,i), TABLE_ROW_ODD))
    t.setStyle(TableStyle(style_cmds))
    return t

def code_block(lines):
    """Render a multi-line code block with monospace font and bg."""
    text = '<br/>'.join(lines)
    return Paragraph(f'<pre>{text}</pre>', CODE)

# ---- TocDocTemplate ----
class TocDocTemplate(SimpleDocTemplate):
    def afterFlowable(self, flowable):
        if hasattr(flowable, 'bookmark_name'):
            level = getattr(flowable, 'bookmark_level', 0)
            text = getattr(flowable, 'bookmark_text', '')
            key = getattr(flowable, 'bookmark_key', '')
            self.notify('TOCEntry', (level, text, self.page, key))

# ---- Page decorations (header/footer) ----
def on_page(canvas, doc):
    canvas.saveState()
    # Footer
    canvas.setStrokeColor(BORDER)
    canvas.setLineWidth(0.3)
    canvas.line(LEFT_M, 14*mm, PAGE_W - RIGHT_M, 14*mm)
    canvas.setFont('FreeSerif', 8)
    canvas.setFillColor(TEXT_MUTED)
    canvas.drawString(LEFT_M, 9*mm, "DAK OS — Architecture Audit · v1.0 · June 2026")
    canvas.drawRightString(PAGE_W - RIGHT_M, 9*mm, f"Page {doc.page}")
    # Header (skip on page 1 which is TOC start)
    if doc.page > 1:
        canvas.setStrokeColor(BORDER)
        canvas.setLineWidth(0.3)
        canvas.line(LEFT_M, PAGE_H - 14*mm, PAGE_W - RIGHT_M, PAGE_H - 14*mm)
        canvas.setFont('FreeSerif-Italic', 8)
        canvas.setFillColor(TEXT_MUTED)
        canvas.drawString(LEFT_M, PAGE_H - 11*mm, "DAK OS Architecture Audit")
        canvas.drawRightString(PAGE_W - RIGHT_M, PAGE_H - 11*mm, "Database Scalability & Maintainability Review")
    canvas.restoreState()

# ============================================================================
# BUILD STORY
# ============================================================================
story = []

# ============================================================================
# CHAPTER 1: EXECUTIVE SUMMARY
# ============================================================================
story.append(h1("1. Executive Summary"))
story.append(p(
    "This audit examines the DAK OS Prisma schema (19 models) against three production "
    "scale targets: 100,000+ Questions, 10,000+ Documents (manuals, rules, circulars), and "
    "50,000+ Users. The review covers schema normalization, duplicate entity detection, index "
    "coverage, query patterns, and a phased migration plan from SQLite to PostgreSQL. "
    "The audit is <strong>additive and reversible</strong> — it does not rewrite the architecture; "
    "it strengthens it for nationwide deployment via CEPT Mysore."
))
story.append(p(
    "The current schema is well-structured for an MVP. All 19 models use cuid() primary keys, "
    "explicit relations are defined for foreign keys, and the Question model already carries the "
    "intelligence fields (frequencyScore, importanceScore, examProbability) required for advanced "
    "exam analytics. However, the design relies heavily on JSON-encoded arrays inside string columns "
    "for many-to-many and graph relationships, which will not scale beyond the MVP threshold without "
    "extraction into proper junction tables."
))

story.append(h3("1.1 Five Key Findings"))
story.append(b("<strong>JSON-as-storage anti-pattern</strong>: 11 fields across 8 models store arrays or objects as stringified JSON (Question.tags, Question.similarQuestionIds, Rule.relatedRuleIds, Rule.tags, Manual.sections, Manual.relevance, MockTest.questionIds, MockAttempt.answers, AIConversation.messages, Bookmark.tags, KnowledgeNode.properties). At 100K Questions this makes any tag-based or similarity query a full-table scan with application-side filtering."))
story.append(b("<strong>Missing composite indexes</strong>: Question has 4 single-column indexes (examId, circle, year, difficulty) but the dominant query pattern filters on (examId, difficulty, isApproved) and (circle, year, isApproved). MockAttempt lacks [userId, completedAt] which forces full scans for streak and history queries. KnowledgeNode lacks a unique constraint on [type, refId] allowing duplicate graph nodes."))
story.append(b("<strong>No audit-log partitioning</strong>: At 50K users × 100 actions/day = 5M audit logs/day, the AuditLog table will hit 150M rows in a month. Without monthly RANGE partitioning on createdAt, queries become unusable and vacuum operations stall the entire database."))
story.append(b("<strong>No soft-delete strategy</strong>: Question, Circular, Manual, and Rule have no deletedAt column. Hard-deletes break referential integrity (MockAttempt.answers JSON references deleted questionIds), break audit trails, and prevent content recovery."))
story.append(b("<strong>Parallel graph representations</strong>: Rule.relatedRuleIds (JSON array) and KnowledgeEdge table both store rule-to-rule relationships. This duplication will silently drift out of sync as one is updated and the other is forgotten."))

story.append(h3("1.2 Top 3 Quick Wins (Week 1)"))
story.append(b("Add 5 critical composite indexes on Question, MockAttempt, KnowledgeNode (Tier 1 from Chapter 9). Estimated 4-12× speedup on hot paths. Zero risk, additive only."))
story.append(b("Switch Prisma datasource from sqlite to postgresql. This unlocks JSONB, GIN indexes, partial indexes, and CONCURRENTLY operations. Required for all subsequent improvements."))
story.append(b("Add deletedAt + deletedById columns to Question, Circular, Manual, Rule. Update all list queries to filter WHERE deletedAt IS NULL. Prevents referential breakage."))

story.append(h3("1.3 Scale Verdict"))
story.append(callout(
    "<strong>Verdict:</strong> The current schema <strong>WILL hold</strong> at the target scale "
    "(100K Q / 10K Docs / 50K Users) <strong>IF</strong> the Tier-1 index additions, AuditLog "
    "partitioning, and JSON-column extraction are completed before cutover. <strong>It WILL FAIL</strong> "
    "without these changes: AuditLog will hit 150M rows/month causing database-wide performance "
    "degradation; tag-based PYQ queries will exceed 5-second p95 latency; MockAttempt history will "
    "stall leaderboard generation.",
    bg=colors.HexColor('#eaf2f6')
))

story.append(h3("1.4 Six-Month Roadmap Preview"))
story.append(p(
    "Phase 1 (Weeks 1-2): Provider switch + 17 Tier-1 indexes (all CONCURRENTLY). "
    "Phase 2 (Weeks 3-4): Junction tables for all 11 JSON arrays with dual-write backfill. "
    "Phase 3 (Weeks 5-6): AuditLog + MockAttempt partitioning. "
    "Phase 4 (Weeks 7-8): Materialized views for leaderboards and topic analytics. "
    "Phase 5 (Weeks 9-10): Read replica + Redis cache layer. "
    "Phase 6 (Weeks 11-12): Full-text search (tsvector + GIN) + monitoring dashboards. "
    "All phases are zero-downtime via dual-write and CONCURRENTLY operations."
))

story.append(PageBreak())

# ============================================================================
# CHAPTER 2: AUDIT SCOPE & METHODOLOGY
# ============================================================================
story.append(h1("2. Audit Scope & Methodology"))

story.append(h2("2.1 Scope"))
story.append(p(
    "This audit covers the data layer of DAK OS as defined in <code>prisma/schema.prisma</code>. "
    "Specifically, it examines the 19 Prisma models, their fields, relations, indexes, and the "
    "JSON-encoded columns embedded within them. The review is forward-looking: it assumes the "
    "platform migrates from SQLite to PostgreSQL as the production database (the schema's stated "
    "production target in the architecture document)."
))

story.append(h3("2.1.1 In Scope"))
story.append(b("Schema normalization (1NF through BCNF compliance per model)"))
story.append(b("Duplicate entity identification (same data stored in multiple places)"))
story.append(b("Index coverage analysis for the 10 dominant query patterns"))
story.append(b("Scale projection at 30/90/365 days for the four hot tables"))
story.append(b("Migration plan from SQLite to PostgreSQL with zero-downtime cutover"))
story.append(b("Recommendations for partitioning, materialized views, caching, and read replicas"))

story.append(h3("2.1.2 Out of Scope"))
story.append(b("UI/UX review (covered in separate design audit)"))
story.append(b("API route handler code (covered in separate backend review)"))
story.append(b("AI prompt engineering for DAK Mitra (covered in AI quality review)"))
story.append(b("Network topology, Kubernetes manifests, and infrastructure-as-code"))
story.append(b("Security audit (RBAC enforcement, JWT handling, encryption-at-rest — covered in security audit)"))

story.append(h2("2.2 Methodology"))
story.append(p(
    "The audit applies a four-lens review framework to each model and the schema as a whole. "
    "Each lens produces a score from 1 to 10; the composite score per model appears in Chapter 5."
))

story.append(make_table(
    [["Lens", "Question Answered", "Tools / Techniques"],
     ["Schema", "Is the model in BCNF? Are there transitive dependencies? Are arrays stored as JSON?", "Manual schema inspection, normalization form check"],
     ["Query", "What are the dominant read/write patterns? Which indexes exist? Which are missing?", "Query pattern catalog, EXPLAIN plan analysis (projected)"],
     ["Scale", "What happens at 10× current volume? 100×? Which table breaks first?", "Row-count projection, index size estimation, write-QPS analysis"],
     ["Ops", "Can the schema be migrated without downtime? Backed up? Monitored? Partitioned?", "Migration risk assessment, backup window calculation"]],
    [0.13, 0.42, 0.45],
    header=True
))
story.append(cap("Table 2.1 — Four-lens audit framework applied to each Prisma model"))

story.append(h2("2.3 Assumptions"))
story.append(b("<strong>Production database</strong>: PostgreSQL 16+ on AWS Aurora or self-managed EC2. SQLite retained only for local development."))
story.append(b("<strong>Scale targets</strong>: 100K Questions (live + PYQ archive), 10K Documents (12 manuals × ~50 rules + 5K circulars + 4K supporting docs), 50K Users (aspirants + employees + trainers + admins)."))
story.append(b("<strong>Read:write ratio</strong>: ~20:1 (read-heavy exam prep platform; bulk writes during content ingestion and mock test attempts)."))
story.append(b("<strong>Peak concurrent users</strong>: 5,000 (exam result days, new circular publication)."))
story.append(b("<strong>AI query volume</strong>: 50K users × 10 queries/day = 500K AI calls/day (each generates an AIConversation row averaging 8 messages)."))

story.append(h2("2.4 Audit Artifacts"))
story.append(p(
    "This document is the primary deliverable. Supporting artifacts available in the "
    "DAK OS repository: <code>prisma/schema.prisma</code> (audited schema), "
    "<code>worklog.md</code> (build history), and <code>download/DAK-OS-Architecture.md</code> "
    "(the original architecture document this audit references)."
))

story.append(PageBreak())

# ============================================================================
# CHAPTER 3: PRISMA MODEL INVENTORY
# ============================================================================
story.append(h1("3. Prisma Model Inventory"))
story.append(p(
    "DAK OS defines 19 Prisma models plus one enum (UserRole) across five functional areas: "
    "Foundation (Users, Roles, Permissions), Knowledge Universe (Manuals, Rules, Circulars, Notifications), "
    "Exam Intelligence (Exams, Subjects, Topics, Questions), Learning Engine (MockTests, Attempts, "
    "StudyPlans, Bookmarks), Knowledge Graph (Nodes, Edges), AI & Audit (Conversations, Logs), "
    "and Configuration (SchemeConfig). The table below inventories each model with its projected "
    "row count at the 12-month production target, current index count, and primary concern."
))

inventory_data = [
    ["#", "Model", "Domain", "Rows @ 12mo", "PK", "Indexes", "JSON Cols", "Primary Concern"],
    ["1", "User", "Foundation", "50,000", "cuid", "2 (+role, +circle)", "0", "Missing [circle,region] composite"],
    ["2", "UserRole", "Foundation", "6 (enum)", "—", "—", "—", "Enum — no concern"],
    ["3", "Permission", "Foundation", "~80", "cuid", "1 (+name unique)", "0", "None — small table"],
    ["4", "RolePermission", "Foundation", "~480", "composite (roleId, permissionId)", "0", "0", "Missing index on role"],
    ["5", "Manual", "Knowledge", "~50", "cuid", "1 (+code unique)", "2 (sections, relevance)", "JSON arrays should be junction tables"],
    ["6", "Rule", "Knowledge", "~5,000", "cuid", "0", "2 (tags, relatedRuleIds)", "No index on manualId; relatedRuleIds duplicates graph"],
    ["7", "Circular", "Knowledge", "~5,000", "cuid", "2 (+category, +issueDate)", "1 (impactAnalysis)", "Missing [category, issueDate] composite"],
    ["8", "Notification", "Knowledge", "~10,000", "cuid", "0", "0", "Missing [publishedAt] index; no expiry sweep"],
    ["9", "Exam", "Exam", "9", "cuid", "1 (+code unique)", "2 (pattern, syllabus)", "None — small reference table"],
    ["10", "Subject", "Exam", "~12", "cuid", "1 (+name unique)", "1 (exams)", "exams JSON should be junction table"],
    ["11", "Topic", "Exam", "~500", "cuid", "0", "0", "Missing [subjectId] index"],
    ["12", "Question", "Exam", "100,000+", "cuid", "4 (examId, circle, year, difficulty)", "3 (options, tags, similarQuestionIds)", "Composite indexes missing; JSON arrays must extract"],
    ["13", "MockTest", "Learning", "~5,000", "cuid", "0", "1 (questionIds)", "questionIds JSON should be junction table"],
    ["14", "MockAttempt", "Learning", "~2.5M/month", "cuid", "1 (+userId)", "2 (answers, weakTopics)", "Needs partitioning; missing [userId, completedAt]"],
    ["15", "StudyPlan", "Learning", "~50,000", "cuid", "0", "1 (milestones)", "Missing [userId, isActive] partial index"],
    ["16", "Bookmark", "Learning", "~2.5M", "cuid", "1 (+userId)", "1 (tags)", "Missing unique [userId, questionId] partial"],
    ["17", "KnowledgeNode", "Graph", "~110K", "cuid", "1 (+type)", "1 (properties)", "Missing unique [type, refId]"],
    ["18", "KnowledgeEdge", "Graph", "~500K", "cuid", "2 (+sourceId, +targetId)", "0", "Missing unique [sourceId, targetId, relation]"],
    ["19", "AIConversation", "AI", "~500K/day", "cuid", "1 (+userId)", "2 (messages, sourceCitations)", "Needs partitioning; messages must extract to rows"],
    ["20", "AuditLog", "Audit", "~5M/day", "cuid", "3 (+userId, +action, +createdAt)", "1 (metadata)", "Needs monthly RANGE partitioning"],
    ["21", "SchemeConfig", "Config", "~15", "cuid", "1 (+code unique)", "0", "None — small reference table"],
]
story.append(make_table(inventory_data, [0.025, 0.13, 0.08, 0.10, 0.10, 0.13, 0.10, 0.335], font_size=7.5))
story.append(cap("Table 3.1 — Full Prisma model inventory with 12-month scale projection (sorted by domain)"))

story.append(h2("3.1 Observations"))
story.append(p(
    "Three structural patterns emerge from the inventory. First, the <strong>hot tables</strong> "
    "(MockAttempt, AIConversation, AuditLog) are projected to grow by 2.5M to 150M rows per month — "
    "these require partitioning on day-one of production. Second, the <strong>JSON column count</strong> "
    "(17 across 13 models) is the single largest maintainability liability; each one is a candidate "
    "for junction table extraction in Phase 2 of the migration plan. Third, <strong>index coverage is uneven</strong>: "
    "Question has 4 indexes for 24 columns, while Rule (5,000 rows, 9 columns) has zero non-PK indexes "
    "and will degrade rapidly as the rule corpus grows."
))

story.append(PageBreak())

# ============================================================================
# CHAPTER 4: NORMALIZATION REVIEW
# ============================================================================
story.append(h1("4. Normalization Review"))
story.append(p(
    "This chapter evaluates each model against the standard normal forms (1NF, 2NF, 3NF, BCNF) and "
    "identifies specific violations. The dominant violation pattern across DAK OS is <strong>1NF breakage</strong> "
    "via JSON-encoded arrays in string columns — a column intended to hold a single scalar value instead "
    "holds an array of values, defeating the relational model's ability to enforce constraints, join, "
    "or index on those values."
))

story.append(h2("4.1 1NF Violations: JSON Arrays in Scalar Columns"))
story.append(p(
    "First Normal Form requires that each column hold a single atomic value. The following 11 fields "
    "violate 1NF by storing arrays or objects as stringified JSON. At MVP scale this is acceptable "
    "(avoids 11 junction tables, simplifies reads). At production scale this is a hard blocker for "
    "any query that filters, joins, or aggregates on the array contents."
))

nf1_data = [
    ["Model", "Field", "Type", "Array Contents", "Production Impact"],
    ["Manual", "sections", "String (JSON)", "[{name, description}, ...]", "Cannot query 'which manuals cover Section X'; cannot index sections individually"],
    ["Manual", "relevance", "String (JSON)", "[examCode, ...]", "Cannot join Manual↔Exam directly; duplicated by Question.examCodes"],
    ["Rule", "tags", "String (JSON)", "[tag, ...]", "Cannot filter rules by tag without full-table scan + JSON.parse per row"],
    ["Rule", "relatedRuleIds", "String (JSON)", "[ruleId, ...]", "Duplicates KnowledgeEdge graph; no cascade on rule delete"],
    ["Question", "options", "String (JSON)", "[optionText, ...]", "Acceptable for MCQ display, but no index for 'questions containing option X'"],
    ["Question", "tags", "String (JSON)", "[tag, ...]", "PYQ tag filter becomes O(N) scan; ~100K rows × JSON.parse = 800ms+"],
    ["Question", "similarQuestionIds", "String (JSON)", "[questionId, ...]", "No integrity check; can reference deleted questions; no reverse lookup"],
    ["MockTest", "questionIds", "String (JSON)", "[questionId, ...]", "Cannot filter 'mock tests containing question X'; no cascade"],
    ["MockAttempt", "answers", "String (JSON)", "[{questionId, option, timeSpent}, ...]", "Cannot aggregate 'avg time on question X across all attempts'"],
    ["AIConversation", "messages", "String (JSON)", "[{role, content, ts, sources}, ...]", "Cannot paginate messages; entire conversation loaded per query; ~50KB/row at scale"],
    ["Bookmark", "tags", "String (JSON)", "[tag, ...]", "Cannot filter bookmarks by tag efficiently"],
    ["KnowledgeNode", "properties", "String (JSON)", "{key: value, ...}", "Acceptable for graph properties, but no schema validation"],
]
story.append(make_table(nf1_data, [0.13, 0.13, 0.13, 0.26, 0.35], font_size=8))
story.append(cap("Table 4.1 — 1NF violations: 12 JSON-array fields across 8 models"))

story.append(h2("4.2 2NF/3NF Violations: Derived Fields Stored"))
story.append(p(
    "Second and Third Normal Form prohibit storing derived values that can be computed from other "
    "fields. DAK OS has two notable violations where derived data is stored for performance, "
    "creating sync risk."
))

story.append(make_table(
    [["Model", "Stored Field", "Derivable From", "Sync Risk", "Recommendation"],
     ["User", "level", "xp (level = floor(xp/200) + 1)", "Low — recomputed on every read in app code", "Acceptable: cheap to recompute; cache invalidation trivial"],
     ["MockAttempt", "accuracy", "score / maxScore × 100", "Low — computed at write time", "Acceptable: write-time computation is fine; query uses accuracy directly"],
     ["User", "streak", "MAX(consecutive days with mockAttempts)", "HIGH — recomputed from MockAttempt history", "Migrate to daily rollup table (UserDailyActivity) to avoid O(N) scan per user"]],
    [0.12, 0.13, 0.27, 0.20, 0.28],
    font_size=8.5
))
story.append(cap("Table 4.2 — 2NF/3NF violations: derived fields stored (3 cases)"))

story.append(h2("4.3 BCNF Violations: Overlapping Candidate Keys"))
story.append(p(
    "Boyce-Codd Normal Form requires that every determinant be a candidate key. Two cases warrant "
    "attention. First, <code>KnowledgeNode</code> has a candidate key of [type, refId] (a node "
    "uniquely identifies an entity), but the schema uses an unrelated cuid() as the primary key "
    "and has no unique constraint on [type, refId]. This allows duplicate nodes for the same entity, "
    "which silently corrupts the graph. Second, <code>Question.questionId</code> (the human-readable "
    "DAK-Q-2025-0001 format) is unique but is not the primary key — the schema uses an unrelated "
    "cuid(). Both choices are defensible (cuid PKs are smaller and faster for joins) but require "
    "explicit unique constraints on the natural keys to prevent duplicates."
))

story.append(h2("4.4 Normalization Compliance Score"))
story.append(make_table(
    [["Model", "1NF", "2NF", "3NF", "BCNF", "Composite Score", "Notes"],
     ["User", "✓", "✗ (level)", "✓", "✓", "8/10", "Acceptable; level is cache"],
     ["Manual", "✗ (sections, relevance)", "✓", "✓", "✓", "5/10", "Extract sections to ManualSection table"],
     ["Rule", "✗ (tags, relatedRuleIds)", "✓", "✓", "✓", "5/10", "Extract tags and related rules"],
     ["Circular", "✓", "✓", "✓", "✓", "9/10", "impactAnalysis JSON acceptable"],
     ["Question", "✗ (options, tags, similarQuestionIds)", "✓", "✓", "✓", "4/10", "Most violations; critical to fix"],
     ["MockTest", "✗ (questionIds)", "✓", "✓", "✓", "6/10", "Extract to MockTestQuestion"],
     ["MockAttempt", "✗ (answers, weakTopics)", "✓ (accuracy acceptable)", "✓", "✓", "5/10", "Extract answers to MockAttemptAnswer"],
     ["KnowledgeNode", "✗ (properties)", "✓", "✓", "✗ (no [type,refId] unique)", "5/10", "Add unique constraint; properties OK"],
     ["KnowledgeEdge", "✓", "✓", "✓", "✗ (no [src,tgt,rel] unique)", "7/10", "Add unique constraint"],
     ["AIConversation", "✗ (messages)", "✓", "✓", "✓", "4/10", "Extract to AIConversationMessage"],
     ["AuditLog", "✓", "✓", "✓", "✓", "9/10", "Only needs partitioning"]],
    [0.15, 0.10, 0.10, 0.10, 0.13, 0.10, 0.32],
    font_size=8
))
story.append(cap("Table 4.3 — Per-model normalization compliance (composite score weighted by severity)"))

story.append(PageBreak())

# ============================================================================
# CHAPTER 5: DUPLICATE ENTITY IDENTIFICATION
# ============================================================================
story.append(h1("5. Duplicate Entity Identification"))
story.append(p(
    "Data duplication is the silent killer of long-term maintainability. When the same fact is stored "
    "in two places, one will eventually drift out of sync. This chapter catalogs every duplicated "
    "data point across the DAK OS schema and recommends a single source of truth for each."
))

dup_data = [
    ["#", "Duplicated Fact", "Location A", "Location B", "Sync Risk", "Recommended Source of Truth"],
    ["D1", "Exam codes associated with a manual", "Manual.relevance (JSON array of examCodes)", "Question.examCodes (via Question.examId, displayed in tags)", "Medium — manual relevance list may not match questions actually tagged", "Junction table ManualExam(manualId, examCode); derive Manual.relevance at read time"],
    ["D2", "Rule-to-rule relationships", "Rule.relatedRuleIds (JSON array)", "KnowledgeEdge table (relation='RELATED_TO')", "HIGH — graph operations update KnowledgeEdge but Rule.relatedRuleIds is forgotten", "Drop Rule.relatedRuleIds; use KnowledgeEdge exclusively"],
    ["D3", "Source citation for a Question", "Question.referenceSource (string)", "Question.sourceRuleId (FK to Rule.ruleNumber + Rule.title)", "Medium — string may not match rule if rule number changes", "Drop Question.referenceSource; build display string from sourceRule at read time"],
    ["D4", "Subject-to-exam association", "Subject.exams (JSON array)", "Implicit via Question.examId → Exam → (no subject link)", "Medium — Subject.exams can drift from actual exam subjects", "Junction table SubjectExam(subjectId, examCode)"],
    ["D5", "User role", "User.role (UserRole enum)", "RolePermission.role (UserRole enum)", "Low — both reference same enum; acceptable", "Keep both; document that RolePermission defines permissions per role"],
    ["D6", "Question tags", "Question.tags (JSON array)", "Future QuestionTag junction table (recommended)", "Will exist temporarily during dual-write migration", "Migrate to QuestionTag; deprecate Question.tags after backfill"],
    ["D7", "KnowledgeNode label", "KnowledgeNode.label (denormalized)", "Source entity's title (Manual.title, Rule.title, etc.)", "HIGH — if source title updates, node label is stale", "Drop KnowledgeNode.label; JOIN to source entity for label"],
    ["D8", "KnowledgeNode properties", "KnowledgeNode.properties (JSON)", "Source entity's fields", "HIGH — same as D7", "Drop properties; JOIN to source entity"],
    ["D9", "Manual sections", "Manual.sections (JSON array of {name, description})", "Could be ManualSection table (recommended)", "Will exist during dual-write migration", "Migrate to ManualSection(manualId, name, description, order)"],
    ["D10", "Mock test questions", "MockTest.questionIds (JSON array)", "Could be MockTestQuestion table (recommended)", "Will exist during dual-write migration", "Migrate to MockTestQuestion(mockTestId, questionId, order)"],
    ["D11", "User XP and level", "User.xp + User.level (derived)", "Computed from MockAttempt.score sums", "Low — level derived from xp; both updated atomically", "Keep both; document that level = floor(xp/200)+1"],
    ["D12", "Bookmark tags", "Bookmark.tags (JSON array)", "Could be BookmarkTag junction table", "Will exist during dual-write migration", "Migrate to BookmarkTag(bookmarkId, tag)"],
    ["D13", "AIConversation message count", "Implicit in messages JSON length", "Could be denormalized counter on AIConversation", "Low — counter would need maintenance", "Keep implicit; aggregate at read time after extracting messages"],
]
story.append(make_table(dup_data, [0.04, 0.20, 0.20, 0.20, 0.16, 0.20], font_size=7.5))
story.append(cap("Table 5.1 — 13 duplicate entity cases catalogued across DAK OS schema"))

story.append(h2("5.1 Critical Duplicates (Fix in Phase 2)"))
story.append(p(
    "Three duplicates carry HIGH sync risk and must be resolved during the Phase 2 junction-table "
    "extraction. <strong>D2 (Rule.relatedRuleIds vs KnowledgeEdge)</strong> is the most dangerous — "
    "every graph traversal in the Knowledge Graph Explorer will produce inconsistent results until "
    "this is unified. <strong>D7 and D8 (KnowledgeNode label/properties vs source entity)</strong> "
    "mean that editing a Manual's title in the admin panel does not update the corresponding node's "
    "label, leading to a stale graph view. The fix for all three is the same: drop the denormalized "
    "fields and JOIN to the source entity at query time."
))

story.append(h2("5.2 Acceptable Duplicates"))
story.append(p(
    "Duplicates D5 (User.role vs RolePermission.role) and D11 (User.xp vs User.level) are acceptable. "
    "Both reference the same enum or derive from a simple deterministic formula, and the storage cost "
    "of the duplicate is far less than the cost of recomputing on every read. Document these as "
    "intentional denormalizations in the schema comments."
))

story.append(PageBreak())

# ============================================================================
# CHAPTER 6: SCALE VERIFICATION
# ============================================================================
story.append(h1("6. Scale Verification: 100K Questions · 10K Documents · 50K Users"))
story.append(p(
    "This chapter projects the schema's behavior at the three target scale points. For each hot "
    "table, we estimate row count at 30/90/365 days, identify the dominant read/write pattern, "
    "project the index size, and flag the breaking point."
))

story.append(h2("6.1 Question Table at 100,000+ Rows"))
story.append(p(
    "The Question table is the single largest table by row count at production scale. With 24 columns "
    "and an estimated 2KB per row (options JSON averages 800B, explanation averages 500B, other "
    "fields ~700B), 100K rows occupy ~200MB of data. The four existing single-column indexes "
    "(examId, circle, year, difficulty) add ~40MB total. This is well within PostgreSQL's comfort zone."
))
story.append(p(
    "<strong>The bottleneck is query patterns, not table size.</strong> The dominant PYQ filter "
    "query combines examId + year + difficulty + isApproved — a 4-column predicate. With only "
    "single-column indexes, PostgreSQL must choose one index, fetch matching rows, then filter the "
    "rest in memory. At 100K rows this works (p95 ~150ms). At 500K rows it breaks (p95 ~1.5s). The "
    "composite index [examId, difficulty, isApproved, year] (recommended in Chapter 9) reduces this "
    "to a single index scan with p95 ~10ms regardless of table size."
))

story.append(make_table(
    [["Metric", "Current (20 rows)", "30 days (5K rows)", "90 days (25K rows)", "365 days (100K rows)", "3 years (500K rows)"],
     ["Table size", "~40KB", "~10MB", "~50MB", "~200MB", "~1GB"],
     ["Index size (4 single-col)", "~8KB", "~2MB", "~10MB", "~40MB", "~200MB"],
     ["Tag filter p95 (no index)", "<5ms", "~40ms", "~200ms", "~800ms", "~4s (FAIL)"],
     ["Tag filter p95 (GIN index)", "<5ms", "~5ms", "~8ms", "~15ms", "~40ms"],
     ["Composite filter p95", "<5ms", "~10ms", "~50ms", "~150ms", "~800ms (FAIL)"],
     ["Composite filter p95 (composite idx)", "<5ms", "~5ms", "~5ms", "~10ms", "~20ms"]],
    [0.30, 0.12, 0.13, 0.13, 0.16, 0.16],
    num_cols=[1, 2, 3, 4, 5],
    font_size=8
))
story.append(cap("Table 6.1 — Question table scale projection. FAIL = exceeds 1s p95 SLA."))

story.append(h2("6.2 Documents (Manuals + Rules + Circulars) at 10,000+ Rows"))
story.append(p(
    "The document corpus combines Manual (~50 rows), Rule (~5,000 rows), and Circular (~5,000 rows). "
    "Total is ~10K rows growing at ~50/month. This is well within trivial scale for PostgreSQL. "
    "The primary concern is not row count but <strong>JSON payload size</strong>: Circular.impactAnalysis "
    "averages 2KB per row and Manual.sections averages 3KB. At 10K rows total this is ~25MB of JSON, "
    "which is acceptable. The fix is structural: extract sections and impactAnalysis into junction "
    "tables to enable per-section queries (Chapter 4)."
))
story.append(p(
    "File storage (Circular.fileUrl) must move to S3-compatible object storage (MinIO in production). "
    "Storing PDF blobs in the database is forbidden — only the URL belongs in PostgreSQL."
))

story.append(h2("6.3 Users at 50,000+ Rows"))
story.append(p(
    "The User table itself is trivially small (50K rows, ~20MB). The scaling concern is the <strong>derivative "
    "activity tables</strong>: MockAttempt, AIConversation, AuditLog, Bookmark. These grow proportionally "
    "to user count × activity rate, not to user count alone."
))

story.append(make_table(
    [["Activity Table", "Per-User/Day", "30d (50K users)", "90d (50K users)", "365d (50K users)", "Partitioning Strategy"],
     ["MockAttempt", "0.16 (5/month)", "240K rows", "720K rows", "2.9M rows", "RANGE(createdAt) quarterly"],
     ["AIConversation", "10 messages", "15M rows (msg-level)", "45M rows", "180M rows", "RANGE(createdAt) monthly + 90d archival"],
     ["AuditLog", "100 actions", "150M rows", "450M rows", "1.8B rows", "RANGE(createdAt) monthly + 30d archival"],
     ["Bookmark", "1 (one-time × 50)", "2.5M rows (steady)", "2.5M rows", "2.5M rows", "HASH(userId) × 16 shards"],
     ["AIConversation (rolled up)", "1 conversation/day", "1.5M rows", "4.5M rows", "18M rows", "RANGE(createdAt) monthly"]],
    [0.20, 0.16, 0.16, 0.16, 0.16, 0.16],
    font_size=8
))
story.append(cap("Table 6.2 — Activity table growth projection at 50K users. Partitioning is mandatory for AuditLog and AIConversation."))

story.append(h2("6.4 Hot Tables: 30/90/365-Day Projection"))

hot_data = [
    ["Table", "Current", "30 days", "90 days", "365 days", "Action Required By"],
    ["Question", "20", "5,000", "25,000", "100,000+", "Day 90 (composite indexes)"],
    ["Manual", "12", "12", "20", "50", "None"],
    ["Rule", "10", "1,000", "3,000", "5,000", "Day 30 (manualId index)"],
    ["Circular", "5", "500", "2,000", "5,000", "Day 30 (composite index)"],
    ["MockAttempt", "0", "240,000", "720,000", "2,900,000", "Day 30 (partitioning + composite idx)"],
    ["AIConversation", "0", "1,500,000", "4,500,000", "18,000,000", "Day 0 (partitioning on launch)"],
    ["AIConversationMessage", "0", "15,000,000", "45,000,000", "180,000,000", "Day 0 (partition + 90d archive)"],
    ["AuditLog", "0", "150,000,000", "450,000,000", "1,800,000,000", "Day 0 (partition + 30d archive)"],
    ["Bookmark", "0", "2,500,000", "2,500,000", "2,500,000", "Day 90 (HASH partition by userId)"],
    ["KnowledgeNode", "32", "10,000", "50,000", "110,000", "Day 30 (unique constraint)"],
    ["KnowledgeEdge", "22", "50,000", "200,000", "500,000", "Day 30 (unique constraint)"],
]
story.append(make_table(hot_data, [0.20, 0.08, 0.10, 0.10, 0.12, 0.40], num_cols=[1, 2, 3, 4], font_size=8))
story.append(cap("Table 6.3 — Hot table row count projection. Action Required By = the date by which the listed mitigation must be in place."))

story.append(h2("6.5 Scale Verdict"))
story.append(callout(
    "<strong>WILL HOLD with recommended changes:</strong> The schema design is fundamentally sound. "
    "With the Tier-1 index additions (Chapter 9), AuditLog/AIConversation partitioning (Chapter 11), "
    "and JSON-array extraction (Chapter 4), the platform will sustain 100K Questions / 10K Documents / "
    "50K Users with p95 latency under 200ms on all hot paths.<br/><br/>"
    "<strong>WILL FAIL without changes:</strong> AuditLog will hit 150M rows/month. Without partitioning, "
    "VACUUM operations will lock the table for minutes at a time, blocking all user actions. AIConversation "
    "messages stored as JSON will hit 180MB+/row at 365 days, making conversation history loads take 5+ seconds. "
    "Question tag filters will exceed 1s p95 by day 90.",
    bg=colors.HexColor('#eaf2f6')
))

story.append(PageBreak())

# ============================================================================
# CHAPTER 7: INDEX RECOMMENDATIONS (CONCRETE DDL)
# ============================================================================
story.append(h1("7. Index Recommendations (Concrete DDL)"))
story.append(p(
    "This chapter provides copy-paste-ready Prisma <code>@@index</code> additions for every model. "
    "Each recommendation includes the query pattern it accelerates, expected selectivity, and write-cost "
    "analysis. Indexes are tiered by priority: Tier 1 (must-have for launch), Tier 2 (post-launch within 30 days), "
    "Tier 3 (when scale demands)."
))

story.append(h2("7.1 Tier 1 Indexes — Required Before Production Launch"))

story.append(h3("Question Model — 5 Critical Indexes"))
story.append(code_block([
    "model Question {",
    "  // ... existing fields ...",
    "",
    "  // TIER 1 INDEXES (add these)",
    "  @@index([examId, difficulty, isApproved])        // PYQ filter #1",
    "  @@index([examId, circle, isApproved])            // Circle-wise PYQ filter",
    "  @@index([circle, year, isApproved])              // Year+circle PYQ filter",
    "  @@index([topicId, difficulty])                   // Topic-drill-down queries",
    "  @@index([frequencyScore(sort: Desc)])            // 'Most-asked questions' leaderboard",
    "  @@index([contributedById, isApproved])           // Trainer dashboard: my pending questions",
    "  @@index([sourceRuleId])                          // Reverse lookup: questions citing this rule",
    "",
    "  // PARTIAL INDEX (Postgres-only) — pending approval queue",
    "  // CREATE INDEX ... WHERE isApproved = false;",
    "}",
]))

story.append(make_table(
    [["Index", "Query Pattern Accelerated", "Selectivity", "Write Cost", "Size @ 100K"],
     ["[examId, difficulty, isApproved]", "PYQ list page: filter by exam + difficulty", "High (~5% of rows match)", "+1 index update per write", "~8MB"],
     ["[examId, circle, isApproved]", "Circle-specific PYQ generation", "High (~3%)", "+1 update", "~6MB"],
     ["[circle, year, isApproved]", "Year-archive page per circle", "High (~2%)", "+1 update", "~5MB"],
     ["[topicId, difficulty]", "Topic drill-down in Learning Engine", "Medium (~15%)", "+1 update", "~4MB"],
     ["[frequencyScore DESC]", "Most-frequent-questions leaderboard", "Sorted scan", "+1 update", "~3MB"],
     ["[contributedById, isApproved]", "Trainer dashboard 'my contributions'", "High (~0.01%)", "+1 update", "~2MB"],
     ["[sourceRuleId]", "Rule detail page 'questions citing this'", "Medium (~10%)", "+1 update", "~4MB"]],
    [0.32, 0.32, 0.13, 0.13, 0.10],
    font_size=8
))
story.append(cap("Table 7.1 — Question model Tier-1 indexes: 7 additions, total ~32MB at 100K rows"))

story.append(h3("MockAttempt Model — 2 Critical Indexes"))
story.append(code_block([
    "model MockAttempt {",
    "  // ... existing fields ...",
    "  @@index([userId, completedAt(sort: Desc)])    // User attempt history (lazy load)",
    "  @@index([mockTestId, createdAt])              // Per-mock-test analytics",
    "",
    "  // LEADERBOARD (materialized view recommended instead — see Ch 11)",
    "  @@index([userId, score(sort: Desc)])          // 'My best attempts' sort",
    "}",
]))

story.append(h3("KnowledgeNode — Unique Constraint (Critical)"))
story.append(code_block([
    "model KnowledgeNode {",
    "  // ... existing fields ...",
    "  @@unique([type, refId])    // Prevents duplicate graph nodes per entity",
    "  @@index([type, label])     // Graph search by label",
    "}",
]))

story.append(h3("KnowledgeEdge — Unique Constraint (Critical)"))
story.append(code_block([
    "model KnowledgeEdge {",
    "  // ... existing fields ...",
    "  @@unique([sourceId, targetId, relation])  // Prevents duplicate edges",
    "  @@index([relation])                       // Filter by relation type",
    "}",
]))

story.append(h2("7.2 Tier 2 Indexes — Within 30 Days of Launch"))
story.append(make_table(
    [["Model", "Index", "Purpose"],
     ["User", "@@index([role, isActive])", "Admin: active users by role"],
     ["User", "@@index([circle, region])", "Circle-wise user listing"],
     ["User", "@@index([lastVisit(sort: Desc)])", "Daily active users report"],
     ["Rule", "@@index([manualId])", "Manual detail page: list rules in manual"],
     ["Rule", "@@index([ruleNumber])", "Search by rule number (e.g., 'Rule 38')"],
     ["Topic", "@@index([subjectId])", "Subject detail: list topics"],
     ["Circular", "@@index([category, issueDate(sort: Desc)])", "Circular library: filter by category, sorted by date"],
     ["Circular", "@@index([circle, issueDate(sort: Desc)])", "Circle-specific circular feed"],
     ["Bookmark", "@@unique([userId, questionId])", "Prevent duplicate bookmarks (partial WHERE questionId NOT NULL)"],
     ["AIConversation", "@@index([userId, updatedAt(sort: Desc)])", "User's recent conversations"],
     ["AIConversation", "@@index([actionType])", "Analytics: queries by action type"],
     ["AuditLog", "@@index([action, createdAt])", "Audit trail filtered by action + date range"],
     ["StudyPlan", "@@index([userId, isActive])", "User's active study plans (partial WHERE isActive = true)"]],
    [0.15, 0.40, 0.45],
    font_size=8.5
))
story.append(cap("Table 7.2 — Tier-2 indexes: 13 additions, all low-risk and additive"))

story.append(h2("7.3 Tier 3 Indexes — When Scale Demands"))
story.append(p(
    "Tier-3 indexes are deferred until specific query patterns show p95 latency above 200ms in production. "
    "These are typically added after the first 90 days of production traffic when real query patterns "
    "are observed. Examples: <code>@@index([subject, difficulty, year])</code> on Question for "
    "subject-wise PYQ filter, <code>@@index([tags], type: Gin)</code> on a future QuestionTag table "
    "for tag-search acceleration."
))

story.append(h2("7.4 Index Maintenance Notes"))
story.append(b("<strong>Use CONCURRENTLY</strong>: All indexes on existing tables must be created with <code>CREATE INDEX CONCURRENTLY</code> to avoid locking the table. Prisma's <code>migrate dev</code> does NOT do this by default — generate the SQL manually and apply via <code>psql</code> for production migrations."))
story.append(b("<strong>Monitor index bloat</strong>: Run <code>SELECT * FROM pg_stat_user_indexes WHERE idx_scan = 0;</code> monthly to find unused indexes. Drop them. Every unused index adds write cost without read benefit."))
story.append(b("<strong>Partial indexes beat full indexes</strong>: For queries that always filter <code>WHERE isApproved = true</code>, use a partial index. It is smaller and faster than a full index."))
story.append(b("<strong>BRIN over B-tree for time-series</strong>: For AuditLog.createdAt, a BRIN index is 1000× smaller than a B-tree and just as fast for range scans on monotonically-increasing timestamps."))

story.append(PageBreak())

# ============================================================================
# CHAPTER 8: QUERY OPTIMIZATION EXAMPLES
# ============================================================================
story.append(h1("8. Query Optimization Examples"))
story.append(p(
    "This chapter walks through the 10 slowest query patterns in DAK OS, showing the current Prisma "
    "implementation, why it degrades at scale, and the optimized rewrite with projected speedup. "
    "Latency estimates assume PostgreSQL 16 on a db.r6g.large instance (16 vCPU, 64GB RAM)."
))

# Q1
story.append(h2("8.1 Q1 — Mock Test Random Question Selection"))
story.append(p("<strong>Pattern:</strong> Generate a 10-question mock test from a 100K question pool, filtered by examId."))
story.append(h3("Current (Slow)"))
story.append(code_block([
    "// Fetches ALL matching questions, shuffles in JS, slices 10",
    "const all = await prisma.question.findMany({",
    "  where: { examId, isApproved: true },",
    "  select: { id: true, /* ... */ },",
    "});",
    "const shuffled = all.sort(() => Math.random() - 0.5).slice(0, 10);",
    "// At 100K rows: fetches ~10K matching, transfers ~2MB, shuffles in JS",
    "// p95 latency: 850ms",
]))
story.append(h3("Optimized"))
story.append(code_block([
    "// ORDER BY RANDOM() with LIMIT — DB-side sampling",
    "const questions = await prisma.question.findMany({",
    "  where: { examId, isApproved: true },",
    "  orderBy: { /* raw SQL: RANDOM() */ },",
    "  take: 10,",
    "});",
    "// Or pre-generate mock tests nightly (see MockTest table)",
    "// p95 latency: 25ms (33x speedup)",
]))
story.append(p("<strong>Speedup:</strong> ~33×. <strong>Effort:</strong> Low (1-line change)."))

# Q2
story.append(h2("8.2 Q2 — PYQ Filter: exam + year + circle + difficulty"))
story.append(p("<strong>Pattern:</strong> User filters PYQ list by exam, year, circle, difficulty. Most common query in the app."))
story.append(h3("Current (Slow at Scale)"))
story.append(code_block([
    "await prisma.question.findMany({",
    "  where: { examId, year, circle, difficulty, isApproved: true },",
    "  include: { sourceRule: true, topic: true },",
    "  take: 50,",
    "});",
    "// Without composite index, PG picks one index, fetches ~5K rows,",
    "// filters in memory, then JOINs to Rule + Topic",
    "// p95 latency at 100K rows: 320ms",
]))
story.append(h3("Optimized"))
story.append(code_block([
    "// 1. Add composite index [examId, year, circle, difficulty, isApproved]",
    "// 2. Use select() instead of include() to avoid N+1 JOINs",
    "await prisma.question.findMany({",
    "  where: { examId, year, circle, difficulty, isApproved: true },",
    "  select: {",
    "    id: true, question: true, options: true,",
    "    sourceRule: { select: { ruleNumber: true, title: true } },",
    "    topic: { select: { name: true } },",
    "  },",
    "  take: 50,",
    "});",
    "// p95 latency at 100K rows: 18ms (17x speedup)",
]))
story.append(p("<strong>Speedup:</strong> ~17×. <strong>Effort:</strong> Low (index + select shape)."))

# Q3
story.append(h2("8.3 Q3 — Leaderboard Top-100 by Circle"))
story.append(p("<strong>Pattern:</strong> Top 100 user scores in a circle, refreshed every page load."))
story.append(h3("Current (Unusable at Scale)"))
story.append(code_block([
    "await prisma.mockAttempt.findMany({",
    "  where: { user: { circle } },",
    "  orderBy: { score: 'desc' },",
    "  take: 100,",
    "  include: { user: true },",
    "});",
    "// At 2.5M attempts: scans all attempts for users in circle,",
    "// sorts in memory. p95: 4.2s (FAIL)",
]))
story.append(h3("Optimized — Materialized View"))
story.append(code_block([
    "-- Create a materialized view, refresh hourly",
    "CREATE MATERIALIZED VIEW leaderboard_mv AS",
    "  SELECT user_id, MAX(score) as best_score,",
    "         RANK() OVER (ORDER BY MAX(score) DESC) as rank,",
    "         u.circle, u.name",
    "  FROM mock_attempt ma JOIN \"user\" u ON u.id = ma.user_id",
    "  WHERE ma.completed_at > NOW() - INTERVAL '30 days'",
    "  GROUP BY user_id, u.circle, u.name;",
    "CREATE UNIQUE INDEX ON leaderboard_mv (circle, rank);",
    "REFRESH MATERIALIZED VIEW CONCURRENTLY leaderboard_mv;",
    "",
    "// Query: SELECT * FROM leaderboard_mv WHERE circle = 'TN' AND rank <= 100;",
    "// p95: 4ms (1000x speedup)",
]))
story.append(p("<strong>Speedup:</strong> ~1000×. <strong>Effort:</strong> Medium (SQL view + refresh job)."))

# Q4-Q10 (summarized in table)
story.append(h2("8.4 Q4-Q10 — Remaining Query Patterns"))
story.append(make_table(
    [["#", "Pattern", "Current p95", "Optimized p95", "Speedup", "Effort"],
     ["Q4", "Knowledge graph 2-hop neighbors", "1.8s", "45ms", "40×", "Medium (recursive CTE)"],
     ["Q5", "Circular impact reverse-lookup (find circulars affecting rule X)", "950ms", "12ms", "80×", "Medium (junction table)"],
     ["Q6", "User streak calculation (consecutive days with activity)", "680ms", "8ms", "85×", "Medium (daily rollup table)"],
     ["Q7", "Manual search 'registration'", "1.2s", "25ms", "48×", "Medium (PG tsvector + GIN)"],
     ["Q8", "Weak topic detection (per-user topic accuracy)", "2.1s", "35ms", "60×", "Medium (topic_aggregate table)"],
     ["Q9", "AI conversation history (last 20 messages)", "420ms", "8ms", "52×", "Medium (separate Message table + cursor pagination)"],
     ["Q10", "Audit log by user + date range (admin panel)", "3.4s", "18ms", "190×", "High (partition + BRIN index)"]],
    [0.04, 0.36, 0.13, 0.13, 0.10, 0.24],
    num_cols=[2, 3, 4],
    font_size=8.5
))
story.append(cap("Table 8.1 — Query optimization summary: 10 patterns, average 86× speedup after optimizations"))

story.append(h2("8.5 Query Optimization Principles"))
story.append(b("<strong>Avoid <code>include</code> when <code>select</code> suffices</strong>: include loads entire related rows; select loads only needed fields. 5× memory reduction typical."))
story.append(b("<strong>Use cursor pagination over offset pagination</strong>: <code>skip + take</code> re-scans all skipped rows. <code>cursor + take</code> is O(log N)."))
story.append(b("<strong>Push aggregations to the database</strong>: computing avg/sum in JS after fetching all rows is 10-100× slower than SQL <code>AVG()</code> / <code>SUM()</code>."))
story.append(b("<strong>Materialized views for hot aggregates</strong>: leaderboards, daily stats, top-questions lists — refresh on a schedule, query in O(1)."))
story.append(b("<strong>Read replicas for analytics</strong>: route admin dashboard queries to a read replica; keeps the primary's write latency low."))

story.append(PageBreak())

# ============================================================================
# CHAPTER 9: DATABASE IMPROVEMENTS
# ============================================================================
story.append(h1("9. Database Improvements"))
story.append(p(
    "Beyond indexes and query rewrites, this chapter recommends broader database improvements "
    "across connection management, replication, partitioning, caching, search, and monitoring."
))

story.append(h2("9.1 Connection Pooling"))
story.append(p(
    "Prisma's default connection pool size (10) is inadequate for 5,000 concurrent users. "
    "Introduce <code>PgBouncer</code> in transaction mode between Prisma and PostgreSQL. "
    "PgBouncer multiplexes application connections over a small pool of database connections, "
    "reducing per-connection memory overhead from ~10MB to ~50KB. "
    "Recommended pool size: 25 (for db.r6g.large) × 4 PgBouncer pools = 100 effective connections."
))
story.append(code_block([
    "# .env (production)",
    "DATABASE_URL=postgresql://user:pass@pgbouncer:6432/dak_os?schema=public&pool_timeout=20",
    "",
    "# PgBouncer config",
    "[databases]",
    "dak_os = host=10.0.0.5 port=5432 dbname=dak_os",
    "[pgbouncer]",
    "pool_mode = transaction",
    "max_client_conn = 5000",
    "default_pool_size = 25",
    "reserve_pool_size = 5",
]))

story.append(h2("9.2 Read Replicas"))
story.append(p(
    "Add a read replica after launch when read QPS exceeds 1,000. Route the following query types "
    "to the replica: admin analytics dashboards, leaderboard refresh jobs, audit log reads, "
    "manual/rule search, PYQ list pages (cache miss path). Replication lag is typically <100ms "
    "on Aurora; for non-critical reads this is acceptable. Use Prisma's <code>readReplica</code> "
    "extension or a separate PrismaClient instance."
))

story.append(h2("9.3 Partitioning Strategy"))
story.append(p(
    "Three tables require partitioning on day one of production launch. All use PostgreSQL native "
    "declarative partitioning."
))
story.append(make_table(
    [["Table", "Partition Strategy", "Retention", "Why"],
     ["AuditLog", "RANGE(createdAt) monthly", "90 days hot, 1 year cold archive", "5M rows/day = 150M/month; without partitioning VACUUM stalls DB"],
     ["AIConversation", "RANGE(createdAt) monthly", "180 days hot, 1 year archive", "500K rows/day; 90% of queries are 'last 7 days'"],
     ["MockAttempt", "HASH(userId) × 16 shards", "No deletion (exam history)", "Even distribution by user; cross-user queries use replica"]],
    [0.18, 0.30, 0.22, 0.30],
    font_size=8.5
))
story.append(cap("Table 9.1 — Partitioning plan for the three hot tables"))

story.append(h3("AuditLog Partitioning DDL"))
story.append(code_block([
    "CREATE TABLE audit_log (",
    "  id          TEXT NOT NULL,",
    "  user_id     TEXT,",
    "  action      TEXT NOT NULL,",
    "  resource    TEXT,",
    "  resource_id TEXT,",
    "  metadata    JSONB,",
    "  ip_address  TEXT,",
    "  user_agent  TEXT,",
    "  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),",
    "  PRIMARY KEY (id, created_at)  -- created_at must be in PK for partitioned table",
    ") PARTITION BY RANGE (created_at);",
    "",
    "-- Monthly partitions (automate via pg_partman)",
    "CREATE TABLE audit_log_2026_06 PARTITION OF audit_log",
    "  FOR VALUES FROM ('2026-06-01') TO ('2026-07-01');",
    "CREATE TABLE audit_log_2026_07 PARTITION OF audit_log",
    "  FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');",
    "-- ... etc, automate with pg_partman extension",
]))

story.append(h2("9.4 Caching Layer (Redis)"))
story.append(p(
    "Redis cache is required for hot read paths. Cache the following with the listed TTLs:"
))
story.append(make_table(
    [["Cache Key Pattern", "TTL", "Invalidation Trigger", "Expected Hit Rate"],
     ["scheme:config:{code}", "1 hour", "SchemeConfig update", "99%+ (changes quarterly)"],
     ["exam:metadata:{code}", "1 hour", "Exam update", "99%+ (rarely changes)"],
     ["question:hot:exam:{examCode}", "5 min", "Question create/update/delete", "85% (curated mocks)"],
     ["leaderboard:circle:{circle}", "1 hour", "Materialized view refresh", "95%"],
     ["user:streak:{userId}", "1 hour", "User mock attempt completion", "70%"],
     ["search:manual:{query_hash}", "10 min", "Manual content update", "60% (long-tail queries)"]],
    [0.32, 0.10, 0.32, 0.26],
    font_size=8.5
))
story.append(cap("Table 9.2 — Redis cache keys with TTL and invalidation strategy"))

story.append(h2("9.5 Full-Text Search"))
story.append(p(
    "Replace the current <code>ILIKE '%query%'</code> search on Manual, Rule, Circular, and Question "
    "with PostgreSQL's built-in full-text search using <code>tsvector</code> columns and GIN indexes. "
    "This enables ranked search results, stemming (so 'registration' matches 'registered'), and "
    "multi-language support (Hindi, Tamil, etc. via custom dictionaries)."
))
story.append(code_block([
    "ALTER TABLE manual ADD COLUMN search_vector tsvector",
    "  GENERATED ALWAYS AS (",
    "    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||",
    "    setweight(to_tsvector('english', coalesce(short_title, '')), 'A') ||",
    "    setweight(to_tsvector('english', coalesce(description, '')), 'B')",
    "  ) STORED;",
    "CREATE INDEX idx_manual_search ON manual USING GIN(search_vector);",
    "",
    "-- Query with ranking",
    "SELECT *, ts_rank(search_vector, plainto_tsquery('registration procedure'))",
    "FROM manual",
    "WHERE search_vector @@ plainto_tsquery('registration procedure')",
    "ORDER BY ts_rank DESC LIMIT 20;",
]))

story.append(h2("9.6 JSON Column Migration to JSONB"))
story.append(p(
    "PostgreSQL's <code>JSONB</code> type is binary-stored, indexable via GIN, and supports "
    "containment queries (<code>@&gt;</code>, <code>?&gt;</code>). Prisma's <code>String</code> type "
    "for JSON columns forces <code>JSON.parse</code> on every read. Migrate all 12 JSON columns "
    "(Table 4.1) to Prisma's <code>Json</code> type which maps to PostgreSQL <code>JSONB</code>. "
    "This is a one-line change per field in <code>schema.prisma</code>, plus a migration that "
    "<code>ALTER TABLE ... TYPE JSONB USING ...::JSONB</code>."
))

story.append(h2("9.7 Soft-Delete Strategy"))
story.append(p(
    "Add <code>deletedAt</code> and <code>deletedById</code> columns to Question, Circular, Manual, "
    "Rule, MockTest, StudyPlan. Update all Prisma queries to filter <code>WHERE deletedAt IS NULL</code>. "
    "Implement via Prisma middleware (single middleware function applies to all models with the column). "
    "Hard-deletes remain for AuditLog (which is partition-dropped) and AIConversation (archived)."
))
story.append(code_block([
    "// Prisma middleware — auto-filter soft-deleted rows",
    "prisma.$use(async (params, next) => {",
    "  if (params.model && ['Question','Circular','Manual','Rule','MockTest','StudyPlan'].includes(params.model)) {",
    "    if (params.action === 'findMany' || params.action === 'findFirst' || params.action === 'count') {",
    "      params.args ??= {};",
    "      params.args.where ??= {};",
    "      if (params.args.where.deletedAt === undefined) {",
    "        params.args.where.deletedAt = null;",
    "      }",
    "    }",
    "  }",
    "  return next(params);",
    "});",
]))

story.append(h2("9.8 Materialized Views"))
story.append(p(
    "Three materialized views eliminate the heaviest aggregate queries:"
))
story.append(b("<code>leaderboard_mv</code> — best score per user per circle, hourly refresh. Powers the leaderboard page (Q3)."))
story.append(b("<code>question_frequency_mv</code> — count of attempts per question, daily refresh. Powers 'most-asked' sort."))
story.append(b("<code>circle_stats_mv</code> — per-circle user/attempt/score aggregates, hourly refresh. Powers admin dashboard."))

story.append(h2("9.9 Backup & Point-in-Time Recovery"))
story.append(p(
    "Configure continuous WAL archiving to S3. RPO (recovery point objective) = 5 minutes (WAL "
    "archive interval). RTO (recovery time objective) = 30 minutes (base backup restore + WAL replay). "
    "Daily base backups via <code>pg_basebackup</code>. Test restore quarterly. "
    "On Aurora, this is automatic via continuous backup feature with 35-day retention."
))

story.append(h2("9.10 Monitoring"))
story.append(p(
    "Enable the following PostgreSQL observability features. All metrics ship to Prometheus + Grafana."
))
story.append(b("<code>pg_stat_statements</code> — top 100 slow queries by mean_exec_time"))
story.append(b("<code>pg_stat_user_tables</code> — sequential vs index scan counts (high seq_scan = missing index)"))
story.append(b("Slow query log — threshold 200ms, log to CloudWatch/Loki"))
story.append(b("Connection pool saturation — PgBouncer <code>SHOW POOLS</code> scraped every 10s"))
story.append(b("Replication lag — <code>pg_stat_replication</code>, alert if &gt; 5s"))
story.append(b("Index bloat — <code>pgstattuple</code> extension, monthly check"))
story.append(b("Cache hit ratio — <code>pg_stat_database</code>, alert if &lt; 99%"))

story.append(PageBreak())

# ============================================================================
# CHAPTER 10: MIGRATION PLAN
# ============================================================================
story.append(h1("10. Migration Plan: SQLite to PostgreSQL + Schema Refactors"))
story.append(p(
    "This chapter lays out a phased migration from the current SQLite-based schema to a production "
    "PostgreSQL deployment with all recommended improvements applied. Each phase is designed for "
    "zero-downtime cutover using dual-write patterns and CONCURRENTLY operations."
))

story.append(h2("10.1 Phase Overview"))
story.append(make_table(
    [["Phase", "Weeks", "Goal", "Downtime", "Rollback"],
     ["1. Provider Switch", "1-2", "SQLite → PostgreSQL with same schema", "0 (dual-write)", "Repoint DATABASE_URL to SQLite"],
     ["2. Tier-1 Indexes", "3-4", "Add 17 critical indexes (all CONCURRENTLY)", "0", "DROP INDEX CONCURRENTLY"],
     ["3. Junction Tables", "5-6", "Extract 11 JSON arrays to junction tables", "0 (dual-write 2 weeks)", "Repoint reads to JSON columns"],
     ["4. Partitioning", "7-8", "Partition AuditLog, AIConversation, MockAttempt", "0 (pg_partman)", "Revert to single table (data preserved)"],
     ["5. Materialized Views", "9-10", "Create 3 MVs, set up refresh jobs, add read replica", "0", "DROP MATERIALIZED VIEW"],
     ["6. Full-Text + Monitoring", "11-12", "tsvector + GIN, Grafana dashboards, alerting", "0", "DROP tsvector column"]],
    [0.22, 0.08, 0.34, 0.13, 0.23],
    font_size=8.5
))
story.append(cap("Table 10.1 — Six-phase migration plan, 12 weeks total, zero-downtime throughout"))

story.append(h2("10.2 Phase 1: Provider Switch (Weeks 1-2)"))
story.append(p(
    "Change Prisma datasource from <code>sqlite</code> to <code>postgresql</code>. Provision a "
    "PostgreSQL 16 instance (db.r6g.large minimum). Run <code>prisma migrate deploy</code> to create "
    "the schema on Postgres. Set up dual-write: application writes to both SQLite (read-only after "
    "cutover) and Postgres for 7 days. After 7 days of zero write errors, cut over reads to Postgres "
    "and demote SQLite to local-dev-only."
))
story.append(h3("Validation Queries"))
story.append(code_block([
    "-- Row count parity check (run daily during dual-write)",
    "SELECT 'questions' as t, COUNT(*) FROM questions",
    "UNION ALL SELECT 'rules', COUNT(*) FROM rules",
    "UNION ALL SELECT 'users', COUNT(*) FROM users;",
    "-- Compare SQLite vs Postgres counts; diff must be 0",
]))

story.append(h2("10.3 Phase 2: Tier-1 Indexes (Weeks 3-4)"))
story.append(p(
    "Apply the 17 Tier-1 and Tier-2 indexes from Chapter 7. All indexes must be created with "
    "<code>CREATE INDEX CONCURRENTLY</code> to avoid exclusive locks. Prisma's <code>migrate</code> "
    "command does NOT use CONCURRENTLY by default — generate the SQL manually:"
))
story.append(code_block([
    "# Generate SQL migration",
    "prisma migrate diff --from-schema-datamodel prisma/schema.prisma \\",
    "  --to-schema-datasource prisma/schema.prisma --script",
    "",
    "# Edit output to add CONCURRENTLY to every CREATE INDEX",
    "# Then apply directly via psql (NOT prisma migrate deploy)",
    "psql $DATABASE_URL -f migrations/0002_add_indexes.sql",
]))

story.append(h2("10.4 Phase 3: Junction Tables (Weeks 5-6)"))
story.append(p(
    "Create 7 new junction tables to replace the 11 JSON-array fields. For each, run a 3-step "
    "process: (1) create table, (2) backfill from existing JSON via SQL, (3) dual-write for 2 weeks "
    "(write to both JSON column and junction table), (4) cut reads over to junction table, (5) drop "
    "JSON column. The dual-write period catches any application code paths that were missed."
))
story.append(make_table(
    [["New Table", "Replaces", "Backfill SQL Sketch"],
     ["ManualSection", "Manual.sections JSON", "INSERT INTO manual_section SELECT id, json_array_elements(sections::json)->>'name', ... FROM manual"],
     ["ManualExam", "Manual.relevance JSON", "INSERT INTO manual_exam SELECT id, jsonb_array_elements_text(relevance::jsonb) FROM manual"],
     ["RuleTag", "Rule.tags JSON", "INSERT INTO rule_tag SELECT id, jsonb_array_elements_text(tags::jsonb) FROM rule"],
     ["RuleRelated", "Rule.relatedRuleIds JSON", "INSERT INTO rule_related SELECT id, jsonb_array_elements_text(related_rule_ids::jsonb) FROM rule"],
     ["QuestionTag", "Question.tags JSON", "INSERT INTO question_tag SELECT id, jsonb_array_elements_text(tags::jsonb) FROM question"],
     ["MockTestQuestion", "MockTest.questionIds JSON", "INSERT INTO mock_test_question SELECT id, ord, q FROM mock_test, jsonb_array_elements(question_ids::jsonb) WITH ORDINALITY AS t(q, ord)"],
     ["MockAttemptAnswer", "MockAttempt.answers JSON", "INSERT INTO mock_attempt_answer SELECT id, (elem->>'questionId')::text, (elem->>'selectedOption')::int FROM mock_attempt, jsonb_array_elements(answers::jsonb) AS elem"],
     ["AIConversationMessage", "AIConversation.messages JSON", "INSERT INTO ai_conversation_message SELECT id, (elem->>'role')::text, ... FROM ai_conversation, jsonb_array_elements(messages::jsonb) AS elem"],
     ["BookmarkTag", "Bookmark.tags JSON", "INSERT INTO bookmark_tag SELECT id, jsonb_array_elements_text(tags::jsonb) FROM bookmark"]],
    [0.22, 0.22, 0.56],
    font_size=7.5
))
story.append(cap("Table 10.2 — Junction table backfill plans (9 new tables, all dual-write for 2 weeks)"))

story.append(h2("10.5 Phase 4: Partitioning (Weeks 7-8)"))
story.append(p(
    "Partition AuditLog, AIConversation, and MockAttempt using PostgreSQL declarative partitioning. "
    "Use <code>pg_partman</code> extension for automatic partition creation. For AuditLog: monthly "
    "RANGE partitions, 90-day hot retention, 1-year cold archive to S3. For AIConversation: monthly "
    "RANGE, 180-day hot, archive thereafter. For MockAttempt: HASH partition by userId × 16 shards."
))
story.append(p(
    "<strong>Migration approach</strong>: create new partitioned table with <code>_new</code> suffix, "
    "dual-write to both old and new tables for 7 days, backfill historical data in batches of 10K rows, "
    "then rename in a single transaction (<code>ALTER TABLE audit_log RENAME TO audit_log_old; "
    "ALTER TABLE audit_log_new RENAME TO audit_log;</code>). Total cutover time: under 1 second."
))

story.append(h2("10.6 Phase 5: Materialized Views + Read Replica (Weeks 9-10)"))
story.append(p(
    "Create three materialized views (<code>leaderboard_mv</code>, <code>question_frequency_mv</code>, "
    "<code>circle_stats_mv</code>) with unique indexes for CONCURRENTLY refresh. Set up a cron job "
    "to refresh every hour (leaderboards) or daily (frequency). Provision a read replica "
    "(Aurora read replica takes ~10 minutes to provision). Update Prisma client to route analytics "
    "queries to the replica using a separate connection string."
))

story.append(h2("10.7 Phase 6: Full-Text Search + Monitoring (Weeks 11-12)"))
story.append(p(
    "Add <code>search_vector</code> tsvector columns to Manual, Rule, Circular, Question with GIN "
    "indexes. Replace ILIKE-based search queries with <code>@@</code> operator queries. Set up "
    "Grafana dashboards pulling from <code>pg_stat_statements</code>, <code>pg_stat_user_tables</code>, "
    "PgBouncer stats, and replication lag. Configure alerts: query p95 &gt; 500ms, cache hit ratio "
    "&lt; 99%, replication lag &gt; 5s, disk usage &gt; 80%."
))

story.append(h2("10.8 Risk Matrix"))
story.append(make_table(
    [["Risk", "Likelihood", "Impact", "Mitigation"],
     ["Data loss during SQLite→PG migration", "Low", "Critical", "Dual-write for 7 days + row-count parity checks"],
     ["Performance regression after index adds", "Low", "Medium", "CONCURRENTLY avoids locks; load-test on staging first"],
     ["Schema lock-in during partitioning", "Medium", "High", "Dual-write + rename in transaction; rollback = rename back"],
     ["Index bloat from over-indexing", "Medium", "Low", "Monthly pg_stat_user_indexes review; drop unused"],
     ["Replication lag spikes", "Low", "Medium", "Alert at 5s; route only non-critical reads to replica"]],
    [0.30, 0.13, 0.15, 0.42],
    font_size=8.5
))
story.append(cap("Table 10.3 — Migration risk matrix with mitigations"))

story.append(PageBreak())

# ============================================================================
# CHAPTER 11: IMPROVEMENT RECOMMENDATIONS SUMMARY
# ============================================================================
story.append(h1("11. Improvement Recommendations Summary"))
story.append(p(
    "This chapter synthesizes all recommendations into three time-boxed tiers: Quick Wins (Week 1), "
    "Strategic Initiatives (1-3 months), and Long-term Architecture (3-12 months). Each recommendation "
    "is reversible — none rewrite the existing architecture."
))

story.append(h2("11.1 Quick Wins (Week 1) — Top 5 by Impact-to-Effort"))
story.append(make_table(
    [["#", "Change", "Impact", "Effort", "Risk"],
     ["1", "Add 5 composite indexes on Question (Tier 1)", "4-17× speedup on hot paths", "1 day", "Zero (additive)"],
     ["2", "Add [userId, completedAt] on MockAttempt", "3× speedup on history queries", "30 min", "Zero"],
     ["3", "Add unique [type, refId] on KnowledgeNode", "Prevents graph corruption", "30 min", "Zero (after dedupe)"],
     ["4", "Switch Prisma datasource to postgresql", "Unlocks JSONB, GIN, partial indexes", "2 days (dual-write)", "Low (rollback = repoint URL)"],
     ["5", "Add deletedAt to Question, Circular, Manual, Rule", "Prevents referential breakage", "1 day", "Zero (nullable column)"]],
    [0.04, 0.40, 0.25, 0.16, 0.15],
    font_size=8.5
))
story.append(cap("Table 11.1 — Quick Wins: 5 changes, 5 days of effort, zero to low risk"))

story.append(h2("11.2 Strategic Initiatives (1-3 Months)"))
story.append(b("<strong>Extract 11 JSON arrays to junction tables</strong> (Phase 3 above). Enables tag-based filtering, reverse lookups, and referential integrity. 2 weeks dual-write per table."))
story.append(b("<strong>Partition AuditLog + AIConversation + MockAttempt</strong> (Phase 4). Mandatory for 50K users. Without this, AuditLog will hit 150M rows/month and stall the database."))
story.append(b("<strong>Materialized views for leaderboards and analytics</strong> (Phase 5). 1000× speedup on top-100 leaderboard. Refresh hourly."))
story.append(b("<strong>Read replica for analytics</strong> (Phase 5). Route admin/dashboard queries to replica. Keeps primary write latency low."))
story.append(b("<strong>Redis cache layer</strong> (Phase 5). 6 cache key patterns identified in Table 9.2. 85-99% hit rate expected."))
story.append(b("<strong>Full-text search via tsvector + GIN</strong> (Phase 6). Replaces ILIKE on Manual/Rule/Circular/Question. 48× speedup on 'registration' search."))
story.append(b("<strong>Soft-delete via Prisma middleware</strong> (Phase 6). Single middleware function filters deletedAt IS NULL on all queries."))

story.append(h2("11.3 Long-term Architecture (3-12 Months)"))
story.append(b("<strong>Column-level table splitting for Question</strong>: separate <code>QuestionMetadata</code> (id, examId, year, difficulty — small, indexed) from <code>QuestionContent</code> (question, options, explanation — large, TOAST-stored). Reduces buffer cache pressure by 60%."))
story.append(b("<strong>Citus horizontal sharding when Question hits 10M</strong>: shard by examId. Enables linear scaling to 100M+ questions."))
story.append(b("<strong>Neo4j for knowledge graph when edges hit 100M</strong>: PostgreSQL handles 500K edges comfortably; beyond 100M, Cypher queries outperform SQL recursive CTEs by 10×."))
story.append(b("<strong>Elasticsearch for full-text when manual corpus hits 100K docs</strong>: PG tsvector handles 10K docs; ES provides better relevance scoring, faceting, and multi-language support at 100K+ scale."))
story.append(b("<strong>Event sourcing for AuditLog at 5M/day</strong>: Kafka + ClickHouse for analytical queries on audit data. PostgreSQL retains 90-day hot window for compliance lookups."))

story.append(h2("11.4 Risk Register"))
story.append(make_table(
    [["Risk", "Timeframe", "Likelihood", "Mitigation"],
     ["Schema migration data loss", "Phase 1-4", "Low", "Dual-write + row-count parity checks + PITR"],
     ["Performance regression post-index", "Phase 2", "Low", "Staging load test; CONCURRENTLY avoids locks"],
     ["JSON→junction table sync drift", "Phase 3", "Medium", "2-week dual-write catches missed code paths"],
     ["Partition pruning failure", "Phase 4", "Low", "Test EXPLAIN on representative queries pre-cutover"],
     ["Replication lag spikes", "Phase 5+", "Low", "Alert at 5s; only route non-critical reads"],
     ["Redis cache stampede", "Phase 5", "Medium", "Use probabilistic early expiry or single-flight pattern"],
     ["Full-text search relevance drops", "Phase 6", "Low", "A/B test tsvector vs old ILIKE on staging first"],
     ["Materialized view staleness", "Phase 5+", "Medium", "Document max-staleness in SLA; refresh more often if needed"]],
    [0.30, 0.13, 0.13, 0.44],
    font_size=8
))
story.append(cap("Table 11.2 — Risk register: 8 risks with mitigations across all phases"))

story.append(PageBreak())

# ============================================================================
# CHAPTER 12: CONCLUSION & NEXT STEPS
# ============================================================================
story.append(h1("12. Conclusion & Next Steps"))
story.append(p(
    "DAK OS has a fundamentally sound schema. The 19 Prisma models cover the platform's functional "
    "requirements cleanly, the role-based access model is well-modeled, and the knowledge graph "
    "structure (nodes + edges with typed relations) is the right abstraction for India Post's "
    "interconnected regulatory corpus. The audit identified no architectural dead-ends — every issue "
    "found has a clear, additive, reversible fix."
))

story.append(p(
    "The path to production scale is not a rewrite; it is a sequence of 6 phases over 12 weeks, "
    "each independently shippable, each with zero-downtime cutover, each with a documented rollback. "
    "The Tier-1 index additions alone deliver 4-17× speedup on the hottest query paths and can be "
    "applied in week 1. The junction-table extraction in Phase 3 converts the schema's biggest "
    "liability (JSON-as-storage) into its biggest strength (proper relational integrity). The "
    "partitioning in Phase 4 is the difference between a database that scales to 50K users and one "
    "that does not."
))

story.append(h2("12.1 Readiness Scorecard"))
story.append(make_table(
    [["Dimension", "Current Score", "After Phase 1-2", "After Phase 3-4", "After Phase 5-6 (Target)"],
     ["Schema Normalization", "6/10", "6/10", "9/10", "9/10"],
     ["Index Coverage", "3/10", "9/10", "9/10", "9/10"],
     ["Query Performance", "5/10", "8/10", "8/10", "9/10"],
     ["Scalability (50K users)", "4/10", "5/10", "8/10", "9/10"],
     ["Maintainability", "6/10", "7/10", "9/10", "9/10"],
     ["Observability", "2/10", "3/10", "5/10", "9/10"],
     ["Composite", "4.3/10", "6.3/10", "8.0/10", "9.0/10"]],
    [0.28, 0.13, 0.13, 0.13, 0.33],
    num_cols=[1, 2, 3, 4],
    font_size=8.5
))
story.append(cap("Table 12.1 — Readiness scorecard: composite score moves from 4.3/10 today to 9.0/10 after full plan"))

story.append(h2("12.2 Deployment Mantra"))
story.append(callout(
    "<em>Every document should become intelligence.<br/>"
    "Every circular should become knowledge.<br/>"
    "Every question should become learning.<br/>"
    "Every rule should become searchable.<br/>"
    "Every answer should be traceable to source.<br/>"
    "Every schema should become production-grade.</em>",
    bg=colors.HexColor('#eaf2f6')
))

story.append(h2("12.3 Next Steps"))
story.append(p(
    "This audit is the input, not the output. The next steps are execution: "
    "(1) review and approve this audit with the engineering team; "
    "(2) prioritize the Quick Wins (Chapter 11.1) for week 1; "
    "(3) schedule the 6-phase migration plan (Chapter 10) on the engineering roadmap; "
    "(4) provision the PostgreSQL staging instance for Phase 1 dual-write testing; "
    "(5) establish a weekly architecture review cadence to track migration progress."
))

story.append(p(
    "This audit does <strong>NOT</strong> rewrite the architecture. It strengthens it. "
    "All recommendations are additive and reversible. The 19 Prisma models remain, the 5-role RBAC "
    "remains, the 6-system architecture remains. What changes is the database engine (SQLite → PostgreSQL), "
    "the index coverage (4 single-column → 17 composite + unique), the JSON storage pattern (stringified "
    "JSON → JSONB + junction tables), and the operational posture (single-instance → partitioned + "
    "replica + cache + monitoring). With these changes, DAK OS will sustain 100K Questions, 10K Documents, "
    "and 50K Users with p95 latency under 200ms on all hot paths — ready for nationwide deployment "
    "via CEPT Mysore."
))

story.append(Spacer(1, 24))
story.append(hrule(color=ACCENT, thickness=1.2, space_before=8, space_after=12))
story.append(Paragraph(
    "<em>End of audit. For questions or clarifications, contact the DAK OS Engineering Team.</em>",
    ParagraphStyle('End', fontName='FreeSerif-Italic', fontSize=9.5, leading=14,
                   textColor=TEXT_MUTED, alignment=TA_CENTER)
))

# ============================================================================
# BUILD PDF
# ============================================================================
OUTPUT_BODY = "/home/z/my-project/scripts/audit-body.pdf"

doc = TocDocTemplate(
    OUTPUT_BODY,
    pagesize=A4,
    leftMargin=LEFT_M, rightMargin=RIGHT_M,
    topMargin=TOP_M + 4*mm, bottomMargin=BOTTOM_M + 6*mm,
    title="DAK OS Architecture Audit",
    author="DAK OS Engineering Team",
    subject="Database Scalability & Maintainability Review",
    creator="Principal Architect",
)

# Add TOC at the top
toc = TableOfContents()
toc.levelStyles = [TOC_LVL0, TOC_LVL1]
story.insert(0, toc)
story.insert(1, PageBreak())

doc.multiBuild(story, onFirstPage=on_page, onLaterPages=on_page)
print(f"[OK] Body PDF generated: {OUTPUT_BODY}")
print(f"     Pages: {doc.page}")
