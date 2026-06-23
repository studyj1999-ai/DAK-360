import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * POST /api/knowledge-memory/seed
 * Seeds ALL digital notes, manuals, rules, and study materials into the KnowledgeMemory database.
 * This is a one-time operation that permanently stores all postal knowledge in the backend.
 *
 * The AI agent (DAK Mitra) can then query this memory via /api/knowledge-memory/search
 * to retrieve relevant context before generating responses (RAG-style).
 */
export async function POST(req: NextRequest) {
  try {
    // Import all data sources
    const { digitalNotes } = await import("@/data/digitalNotesData");
    const { studyMaterials } = await import("@/data/studyMaterialsData");
    const { rules } = await import("@/data/dakOSData");
    const { manuals } = await import("@/data/dakOSData");
    const { circulars } = await import("@/data/dakOSData");
    const { questions } = await import("@/data/dakOSData");

    let seeded = 0;
    let skipped = 0;

    // 1. Seed digital notes (8 notes, 272K+ chars)
    for (const note of digitalNotes) {
      try {
        await db.knowledgeMemory.create({
          data: {
            manual: note.manual,
            chapter: note.chapter,
            topic: note.syllabusTopic,
            content: note.content,
            keyPoints: JSON.stringify(note.keyPoints),
            examCodes: JSON.stringify(note.examCodes),
            difficulty: note.difficulty,
            sourceType: "notes",
            tags: JSON.stringify(note.keyPoints.slice(0, 5)),
          },
        });
        seeded++;
      } catch (e) {
        skipped++;
      }
    }

    // 2. Seed study materials (4 materials, 112K+ chars)
    for (const mat of studyMaterials) {
      try {
        await db.knowledgeMemory.create({
          data: {
            manual: mat.source,
            chapter: mat.topic,
            topic: mat.topic,
            content: mat.content,
            examCodes: JSON.stringify(mat.examCodes),
            difficulty: "Intermediate",
            sourceType: "notes",
          },
        });
        seeded++;
      } catch (e) {
        skipped++;
      }
    }

    // 3. Seed rules (10 rules)
    for (const rule of rules) {
      try {
        const manual = manuals.find((m) => m.code === rule.manualCode);
        await db.knowledgeMemory.create({
          data: {
            manual: manual?.title || rule.manualCode,
            chapter: "Rules",
            topic: `${rule.ruleNumber} — ${rule.title}`,
            ruleNumber: rule.ruleNumber,
            content: rule.content,
            summary: rule.summary,
            keyPoints: JSON.stringify(rule.tags),
            examCodes: JSON.stringify(["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"]),
            difficulty: "Intermediate",
            sourceType: "manual",
            tags: JSON.stringify(rule.tags),
          },
        });
        seeded++;
      } catch (e) {
        skipped++;
      }
    }

    // 4. Seed manual sections (12 manuals × multiple sections)
    for (const manual of manuals) {
      for (const section of manual.sections) {
        try {
          await db.knowledgeMemory.create({
            data: {
              manual: manual.title,
              chapter: manual.category,
              topic: section.name,
              content: `${section.name}: ${section.description}`,
              examCodes: JSON.stringify(manual.relevance),
              difficulty: "Basic",
              sourceType: "guide",
              tags: JSON.stringify([manual.code, manual.category]),
            },
          });
          seeded++;
        } catch (e) {
          skipped++;
        }
      }
    }

    // 5. Seed circulars (7 circulars with impact analysis)
    for (const circ of circulars) {
      try {
        await db.knowledgeMemory.create({
          data: {
            manual: "Circulars",
            chapter: circ.category,
            topic: `${circ.circularNo} — ${circ.title}`,
            content: circ.content,
            summary: circ.summary,
            keyPoints: JSON.stringify(circ.impactAnalysis.keyChanges),
            examCodes: JSON.stringify(["MTS", "POSTMAN_MG", "PA", "SA", "IP", "ASP"]),
            difficulty: "Intermediate",
            sourceType: "circular",
            tags: JSON.stringify([circ.circularNo, circ.category]),
          },
        });
        seeded++;
      } catch (e) {
        skipped++;
      }
    }

    // 6. Seed questions with explanations (60 questions)
    for (const q of questions) {
      try {
        await db.knowledgeMemory.create({
          data: {
            manual: "Question Bank",
            chapter: q.subject,
            topic: q.topic,
            content: `Q: ${q.question}\n\nCorrect Answer: ${q.options[q.correctAnswer] || q.correctText}\n\nExplanation: ${q.explanation}\n\nSource: ${q.referenceSource}`,
            keyPoints: JSON.stringify([`Difficulty: ${q.difficulty}`, `Importance: ${q.importanceScore}/100`, `Frequency: ${q.frequencyScore}/100`]),
            examCodes: JSON.stringify(q.examCodes),
            difficulty: q.difficulty === "easy" ? "Basic" : q.difficulty === "medium" ? "Intermediate" : "Advanced",
            sourceType: "question",
            tags: JSON.stringify(q.tags),
          },
        });
        seeded++;
      } catch (e) {
        skipped++;
      }
    }

    // Count total entries
    const total = await db.knowledgeMemory.count();

    return NextResponse.json({
      success: true,
      message: `Knowledge memory seeded successfully. ${seeded} entries added, ${skipped} skipped. Total entries in memory: ${total}`,
      data: {
        seeded,
        skipped,
        total,
        breakdown: {
          digitalNotes: digitalNotes.length,
          studyMaterials: studyMaterials.length,
          rules: rules.length,
          manualSections: manuals.reduce((s, m) => s + m.sections.length, 0),
          circulars: circulars.length,
          questions: questions.length,
        },
      },
    });
  } catch (error: any) {
    console.error("[Knowledge Memory Seed API] Error:", error);
    return NextResponse.json({
      success: false,
      message: `Failed to seed knowledge memory: ${error.message}`,
    }, { status: 500 });
  }
}

/**
 * GET /api/knowledge-memory/seed
 * Returns the current status of the knowledge memory.
 */
export async function GET() {
  try {
    const total = await db.knowledgeMemory.count();
    const bySource = await db.knowledgeMemory.groupBy({
      by: ["sourceType"],
      _count: true,
    });
    const byManual = await db.knowledgeMemory.groupBy({
      by: ["manual"],
      _count: true,
      orderBy: { _count: { manual: "desc" } },
      take: 10,
    });

    return NextResponse.json({
      success: true,
      data: {
        totalEntries: total,
        bySource: bySource.map((s) => ({ type: s.sourceType, count: s._count })),
        byManual: byManual.map((m) => ({ manual: m.manual, count: m._count })),
      },
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: error.message,
    }, { status: 500 });
  }
}
