import { NextRequest, NextResponse } from "next/server";
import { db, isDatabaseConfigured } from "@/lib/db";
import { readDeviceKey } from "@/lib/deviceKey";

export const runtime = "nodejs";

/** Bookmarks are scoped to the caller's device key — never shared. */
function noDevice() {
  return NextResponse.json({ error: "device key required" }, { status: 400 });
}

export async function GET(req: NextRequest) {
  const deviceId = readDeviceKey(req.headers);
  if (!deviceId) return noDevice();
  const itemType = req.nextUrl.searchParams.get("itemType") ?? req.nextUrl.searchParams.get("type");

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ status: "local_only", bookmarks: [] });
  }

  try {
    const bookmarks = await db.userBookmark.findMany({
      where: itemType ? { deviceId, itemType } : { deviceId },
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({ status: "success", bookmarks });
  } catch (error) {
    console.error("Failed to read bookmarks:", error);
    return NextResponse.json({ status: "local_only", bookmarks: [] });
  }
}

export async function POST(req: NextRequest) {
  const deviceId = readDeviceKey(req.headers);
  if (!deviceId) return noDevice();
  try {
    const body = await req.json();
    const { itemType, itemId, title, metadata } = body ?? {};

    if (!itemType || !itemId || !title) {
      return NextResponse.json({ error: "itemType, itemId and title required" }, { status: 400 });
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json({ status: "local_saved" });
    }

    const meta = typeof metadata === "string" ? metadata : JSON.stringify(metadata || {});
    const created = await db.userBookmark.upsert({
      where: {
        deviceId_itemType_itemId: {
          deviceId,
          itemType: String(itemType).slice(0, 32),
          itemId: String(itemId).slice(0, 160),
        },
      },
      update: { title: String(title).slice(0, 160), metadata: meta.slice(0, 4000) },
      create: {
        deviceId,
        itemType: String(itemType).slice(0, 32),
        itemId: String(itemId).slice(0, 160),
        title: String(title).slice(0, 160),
        metadata: meta.slice(0, 4000),
      },
    });

    return NextResponse.json({ status: "success", bookmark: created });
  } catch (error) {
    console.error("Failed to save bookmark:", error);
    return NextResponse.json({ status: "local_saved" });
  }
}

export async function DELETE(req: NextRequest) {
  const deviceId = readDeviceKey(req.headers);
  if (!deviceId) return noDevice();
  const sp = req.nextUrl.searchParams;
  // The app sends itemType/itemId; older callers used type/id.
  const itemType = sp.get("itemType") ?? sp.get("type");
  const itemId = sp.get("itemId") ?? sp.get("id");

  if (!itemType || !itemId) {
    return NextResponse.json({ error: "itemType and itemId required" }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ status: "ok" });
  }

  try {
    await db.userBookmark.deleteMany({ where: { deviceId, itemType, itemId } });
    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Failed to delete bookmark:", error);
    return NextResponse.json({ status: "error" }, { status: 502 });
  }
}
