import { describe, expect, it } from "vitest";
import { textPreview, type TextDocument } from "./text-catalog";

function documentWith(contentText: string): TextDocument {
  return {
    id: "test-record",
    module: "productsData",
    exportName: "products",
    title: "Test record",
    contentType: "product",
    contentText,
    sourceReference: "Official source",
    verificationStatus: "source_declared",
    metadata: {},
    currentVersion: 1,
    createdAt: "2026-08-23T00:00:00Z",
    updatedAt: "2026-08-23T00:00:00Z",
  };
}

describe("textPreview", () => {
  it("uses an overview from a backend-owned migrated product record instead of exposing raw JSON", () => {
    const preview = textPreview(
      documentWith(JSON.stringify({ overview: "Source-aware service summary for a postal customer." })),
    );

    expect(preview).toBe("Source-aware service summary for a postal customer.");
  });

  it("normalizes plain text when a record is not JSON", () => {
    expect(textPreview(documentWith("  A stored\nbackend text record.  "))).toBe("A stored backend text record.");
  });
});
