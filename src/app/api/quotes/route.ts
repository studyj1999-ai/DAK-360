import { NextRequest, NextResponse } from "next/server";
import { db, isDatabaseConfigured } from "@/lib/db";
import { readDeviceKey } from "@/lib/deviceKey";

export const runtime = "nodejs";

/** Saved calculator quotes are scoped to the caller's device key. */
function noDevice() {
  return NextResponse.json({ error: "device key required" }, { status: 400 });
}

const ID_RE = /^[A-Za-z0-9_-]{4,80}$/;

export async function GET(req: NextRequest) {
  const deviceId = readDeviceKey(req.headers);
  if (!deviceId) return noDevice();
  const calcType = req.nextUrl.searchParams.get("type");

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ status: "local_only", quotes: [] });
  }

  try {
    const quotes = await db.savedQuote.findMany({
      where: calcType ? { deviceId, calcType } : { deviceId },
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
  const deviceId = readDeviceKey(req.headers);
  if (!deviceId) return noDevice();
  try {
    const body = await req.json();
    const { id, calcType, title, summary, inputData, outputData } = body ?? {};

    if (!calcType || !title) {
      return NextResponse.json({ error: "calcType and title are required" }, { status: 400 });
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json({ status: "local_saved" });
    }

    const data = {
      calcType: String(calcType).slice(0, 32),
      title: String(title).slice(0, 128),
      summary: String(summary || "").slice(0, 256),
      inputData: typeof inputData === "string" ? inputData : JSON.stringify(inputData || {}),
      outputData: typeof outputData === "string" ? outputData : JSON.stringify(outputData || {}),
    };

    // The browser's own id is kept, so a later delete from this device
    // removes the same row instead of leaving a server copy behind.
    const quoteId = typeof id === "string" && ID_RE.test(id) ? id : undefined;
    if (quoteId) {
      const existing = await db.savedQuote.findUnique({ where: { id: quoteId } });
      if (existing && existing.deviceId !== deviceId) {
        return NextResponse.json({ error: "forbidden" }, { status: 403 });
      }
      const saved = existing
        ? await db.savedQuote.update({ where: { id: quoteId }, data })
        : await db.savedQuote.create({ data: { ...data, id: quoteId, deviceId } });
      return NextResponse.json({ status: "success", quote: saved });
    }

    const created = await db.savedQuote.create({ data: { ...data, deviceId } });
    return NextResponse.json({ status: "success", quote: created });
  } catch (error) {
    console.error("Failed to save quote:", error);
    return NextResponse.json({ status: "local_saved" });
  }
}

export async function DELETE(req: NextRequest) {
  const deviceId = readDeviceKey(req.headers);
  if (!deviceId) return noDevice();
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ status: "ok" });
  }

  try {
    await db.savedQuote.deleteMany({ where: { id, deviceId } });
    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Failed to delete quote:", error);
    return NextResponse.json({ status: "error" }, { status: 502 });
  }
}
