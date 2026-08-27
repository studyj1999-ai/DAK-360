import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const page = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const landing = readFileSync(new URL("./DakOSLanding.tsx", import.meta.url), "utf8");
const search = readFileSync(new URL("./GlobalSearch.tsx", import.meta.url), "utf8");

describe("retired Office navigation", () => {
  it("does not render or advertise the retired Office journey while keeping Financial Intelligence available", () => {
    expect(page).not.toContain('id: "office"');
    expect(page).not.toContain('activeSection === "office"');
    expect(page).toContain('activeSection === "financial"');
    expect(page).toContain("FinancialIntelligence");
    expect(landing).not.toContain('id: "office"');
    expect(landing).not.toContain("Academy, Office, Business");
  });

  it("sends knowledge search results to Business instead of the retired Office workspace", () => {
    expect(search).toContain('action: () => { onNavigate("business"); onClose(); },');
    expect(search).not.toContain('onNavigate("office")');
  });
});
