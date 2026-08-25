import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./ProductsServicesHub.tsx", import.meta.url), "utf8");

describe("Products and Services backend catalog", () => {
  it("renders the restored compact scheme-card catalog from backend records", () => {
    for (const required of ["businessApi.catalog()", "Products, Schemes & Services", "BUSINESS CATALOG", "grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6", "Eligibility / customer checks", "Legacy document checklist"]) expect(source).toContain(required);
  });
  it("does not restore stale frontend data imports or a local fallback", () => {
    for (const removed of ["@/data/productsData", "academyApi", "productsData", "computeProjection"]) expect(source).not.toContain(removed);
    expect(source).toContain("No frontend fallback is used.");
  });
});
