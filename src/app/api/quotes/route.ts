import { NextRequest, NextResponse } from "next/server";
import { db, isDatabaseConfigured } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const calcType = req.nextUrl.searchParams.get("type");

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ status: "local_only", quotes: [] });
  }

  try {
    const where = calcType ? { calcType } : {};
    const quotes = await db.savedQuote.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json({ status: "success", quotes });
  } catch (error) {
    console.error("Failed to read quotes from db:", error);
    return NextResponse.json({ status: "local_only", quotes: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { calcType, title, summary, inputData, outputData } = body;

    if (!calcType || !title) {
      return NextResponse.json({ error: "calcType and title are required" }, { status: 400 });
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json({ status: "local_saved", id: "local_" + Date.now() });
    }

    const created = await db.savedQuote.create({
      data: {
        calcType: String(calcType).slice(0, 32),
        title: String(title).slice(0, 128),
        summary: String(summary || "").slice(0, 256),
        inputData: typeof inputData === "string" ? inputData : JSON.stringify(inputData || {}),
        outputData: typeof outputData === "string" ? outputData : JSON.stringify(outputData || {}),
      },
    });

    return NextResponse.json({ status: "success", quote: created });
  } catch (error) {
    console.error("Failed to save quote:", error);
    return NextResponse.json({ status: "local_saved", id: "local_" + Date.now() });
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ status: "ok" });
  }

  try {
    await db.savedQuote.delete({ where: { id } }).catch(() => null);
    return NextResponse.json({ status: "ok" });
  } catch {
    return NextResponse.json({ status: "ok" });
  }
}
