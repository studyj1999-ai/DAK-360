import { describe, expect, it } from "vitest";
import { decodeBlueprint } from "./AcademyTextbookReader";

function visualData(visualData: string) {
  return {
    id: "visual-test",
    topicId: "p1-organisation",
    sourceDocumentId: "dop-current-organisation",
    visualKind: "hierarchy",
    title: "Test visual",
    visualData,
    sourceBasis: "Test source boundary",
    verificationStatus: "current_source_verified",
    sortOrder: 1,
  };
}

describe("decodeBlueprint", () => {
  it("normalizes legacy string nodes and preserves a source-governed APS note", () => {
    const blueprint = decodeBlueprint(visualData(JSON.stringify({
      eyebrow: "Current organisation view · first-party source",
      currentBoundary: "Current source boundary",
      historicalBoundary: "Historical source boundary",
      layers: [
        { label: "Legacy", nodes: ["Postal / RMS Divisions"] },
        { label: "Base Circle — APS", nodes: [{ title: "Army Postal Service", note: "Supports Armed Forces postal communication." }] },
      ],
    })));

    expect(blueprint.layers).toEqual([
      { label: "Legacy", nodes: [{ title: "Postal / RMS Divisions" }] },
      { label: "Base Circle — APS", nodes: [{ title: "Army Postal Service", note: "Supports Armed Forces postal communication." }] },
    ]);
    expect(blueprint.currentBoundary).toBe("Current source boundary");
    expect(blueprint.historicalBoundary).toBe("Historical source boundary");
  });

	it("returns an empty safe shape when a visual payload is invalid", () => {
		expect(decodeBlueprint(visualData("not-json"))).toEqual({ layers: [] });
	});

	it("preserves detailed product-booking nodes and the current-versus-historical boundary", () => {
		const blueprint = decodeBlueprint(visualData(JSON.stringify({
			currentBoundary: "Use a current tariff source before booking.",
			historicalBoundary: "Do not use old franking terms as live instructions.",
			layers: [
				{ label: "Prepay", nodes: [{ title: "Current payment check", note: "Confirm an accepted payment method." }] },
				{ label: "Present article", nodes: ["Address, packing and declaration conditions"] },
			],
		})));

		expect(blueprint.layers[0]?.nodes[0]).toEqual({ title: "Current payment check", note: "Confirm an accepted payment method." });
		expect(blueprint.layers[1]?.nodes[0]).toEqual({ title: "Address, packing and declaration conditions" });
		expect(blueprint.currentBoundary).toContain("current tariff");
		expect(blueprint.historicalBoundary).toContain("franking");
	});
});
