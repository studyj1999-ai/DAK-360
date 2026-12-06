import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { knowledgeStatus, runKnowledgeRefresh, type RefreshScope } from "@/server/rag/refresh";
import { embeddingsEnabled } from "@/server/rag/embed";

/**
 * /api/knowledge/refresh — keeps DAK AI's knowledge base current.
 *
 *   GET  (Vercel Cron)  Authorization: Bearer $CRON_SECRET   → full refresh
 *   GET  ?action=status Authorization: Bearer <admin token>  → counts + last run
 *   POST {scope}        Authorization: Bearer <admin token>  → manual refresh
 *        scope: "all" | "official" | "builtin" | "circulars"
 */
export const runtime = "nodejs";
export const maxDuration = 300;

function bearer(req: NextRequest): string | null {
  const h = req.headers.get("authorization");
  return h?.startsWith("Bearer ") ? h.slice(7) : null;
}
function isCron(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  return Boolean(secret) && bearer(req) === secret;
}
function isAdmin(req: NextRequest): boolean {
  const t = bearer(req);
  return Boolean(t) && verifyToken(t!) !== null;
}
const SCOPES: RefreshScope[] = ["all", "official", "builtin", "circulars"];

export async function GET(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured" }, { status: 503 });
  }
  if (req.nextUrl.searchParams.get("action") === "status") {
    if (!isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    try {
      return NextResponse.json({ ...(await knowledgeStatus()), embeddings: embeddingsEnabled() });
    } catch {
      return NextResponse.json(
        { error: "Knowledge tables not found. Run prisma/sql/002_knowledge_base.sql in Supabase." },
        { status: 500 },
      );
    }
  }
  if (!isCron(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    return NextResponse.json(await runKnowledgeRefresh("cron", "all"));
  } catch {
    return NextResponse.json({ error: "Refresh failed" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured" }, { status: 503 });
  }
  const body = await req.json().catch(() => ({}));
  const scope: RefreshScope = SCOPES.includes(body?.scope) ? body.scope : "all";
  try {
    return NextResponse.json(await runKnowledgeRefresh("admin", scope));
  } catch {
    return NextResponse.json({ error: "Refresh failed" }, { status: 500 });
  }
}
