import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import { APP_VERSION } from "@/lib/appVersion";
import { checkPythonBackendHealth } from "@/lib/pythonBackend";

export const runtime = "nodejs";

export async function GET() {
  const python = await checkPythonBackendHealth();
  return NextResponse.json({
    app: "DAK 360",
    name: "DAK 360 India Post Knowledge & Operations Platform",
    tagline: "डाक सेवा · जन सेवा",
    version: APP_VERSION,
    runtime: {
      node: process.version,
      // Reported by the Python service itself; null when it is not reachable.
      python: python.pythonVersion ?? null,
      pythonBackend: python.connected ? "connected" : python.status ?? "unreachable",
    },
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
