# DAK OS — Centralized Knowledge Layer

This directory is the **single source of truth** for all postal knowledge in DAK OS.
All knowledge is shared across all modes (Academy, Office, Business, Citizen) and DAK AI.

## Structure

```
knowledge/
├── postal-guides/      ← PO Guide Part I, Part II (text extracts)
├── manuals/            ← Postal Manual Vol II, III, V, VI Part III, VII
├── circulars/          ← SB Orders, Directorate Orders, Circle circulars
├── rules/              ← FR-SR, PLI Rules, SB Manual rules
├── examinations/       ← PYQ PDFs, syllabus docs, answer keys
├── operations/         ← SOPs, mail operations, parcel operations
├── business/           ← Product specs, scheme details, calculator rules
├── citizen-services/   ← Service guides, FAQ docs, complaint procedures
├── analytics/          ← Performance metrics, trend reports
└── knowledge-graph/    ← Graph node/edge definitions, linkages
```

## PDF Ingestion Flow

When an admin uploads a PDF via Developer Console → Knowledge Upload:

```
PDF Upload → OCR (if scanned) → Text Extraction → Chunking →
Embeddings (z-ai-web-dev-sdk) → Vector Storage → Metadata Index →
Knowledge Graph Linking → Available to all modes + DAK AI
```

Each uploaded PDF creates:
1. A raw text file in the appropriate subfolder (e.g. `manuals/postal_manual_vol_7.txt`)
2. A metadata entry in `index.json` (source, category, upload date, chunk count)
3. Chunks in `chunks/` subfolder (each chunk is ~500 chars with 100 char overlap)
4. Embeddings in `embeddings/` subfolder (one JSON file per chunk)

## Usage

- DAK AI searches the knowledge layer first via `/api/knowledge/query`
- All modes share the same knowledge — no duplication
- The knowledge graph links PDFs to existing rules, circulars, and PYQs
- Admin can re-index via Developer Console → Knowledge Reindexing

## Single Source of Truth Rule

A postal rule uploaded for **Office Mode** is automatically available to:
- Academy Mode (for exam preparation)
- Business Mode (for customer advisory)
- Citizen Mode (for FAQ)
- DAK AI (for query answering)

There is no mode-specific knowledge. Knowledge is universal.
