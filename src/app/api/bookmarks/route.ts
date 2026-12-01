import { NextRequest, NextResponse } from "next/server";
import { db, isDatabaseConfigured } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const itemType = req.nextUrl.searchParams.get("type");

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ status: "local_only", bookmarks: [] });
  }

  try {
    const where = itemType ? { itemType } : {};
    const bookmarks = await db.userBookmark.findMany({
      where,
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
  try {
    const body = await req.json();
    const { itemType, itemId, title, metadata } = body;

    if (!itemType || !itemId || !title) {
      return NextResponse.json({ error: "itemType, itemId and title required" }, { status: 400 });
    }

    if (!isDatabaseConfigured()) {
      return NextResponse.json({ status: "local_saved" });
    }

    const created = await db.userBookmark.upsert({
      where: {
        itemType_itemId: {
          itemType: String(itemType),
          itemId: String(itemId),
        },
      },
      update: {
        title: String(title).slice(0, 160),
        metadata: typeof metadata === "string" ? metadata : JSON.stringify(metadata || {}),
      },
      create: {
        itemType: String(itemType),
        itemId: String(itemId),
        title: String(title).slice(0, 160),
        metadata: typeof metadata === "string" ? metadata : JSON.stringify(metadata || {}),
      },
    });

    return NextResponse.json({ status: "success", bookmark: created });
  } catch (error) {
    console.error("Failed to save bookmark:", error);
    return NextResponse.json({ status: "local_saved" });
  }
}

export async function DELETE(req: NextRequest) {
  const itemType = req.nextUrl.searchParams.get("type");
  const itemId = req.nextUrl.searchParams.get("id");

  if (!itemType || !itemId) {
    return NextResponse.json({ error: "type and id required" }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ status: "ok" });
  }

  try {
    await db.userBookmark.delete({
      where: {
        itemType_itemId: {
          itemType,
          itemId,
        },
      },
    }).catch(() => null);
    return NextResponse.json({ status: "ok" });
  } catch {
    return NextResponse.json({ status: "ok" });
  }
}
