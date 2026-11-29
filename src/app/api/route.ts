import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    app: "DAK 360",
    name: "DAK 360 India Post Knowledge & Operations Platform",
    tagline: "डाक सेवा · जन सेवा",
    version: "2.0.0",
    status: "operational",
    environment: process.env.NODE_ENV || "production",
    services: {
      database: isDatabaseConfigured() ? "configured" : "unconfigured",
      doorbook: "active",
      officialOrders: "active",
      pincodeService: "active",
      tariffsEngine: "active",
      pliEngine: "active",
    },
    timestamp: new Date().toISOString(),
  });
}
