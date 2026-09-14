import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const desk = readFileSync(new URL("./CustomsDeskGuide.tsx", import.meta.url), "utf8");

describe("Customs Desk — foreign post, customs and the checklist", () => {
  it("tells the journey with the FPO and the PAD inside it", () => {
    expect(desk).toContain("Foreign Post Office");
    expect(desk).toContain("Postal Appraising Department");
    expect(desk).toContain("Deputy/Assistant Commissioner");
    expect(desk).toContain("Mumbai, Delhi, Kolkata and Chennai");
    expect(desk).toContain("Export Extension Counters");
  });

  it("carries the ten-point interactive customs checklist — collapsed until wanted", () => {
    expect(desk).toContain("CHECKLIST");
    expect(desk).toContain("customs checklist");
    expect(desk).toContain("Customs-ready");
    expect(desk).toContain("aria-pressed");
    expect(desk).toContain("progress bar");
    // Collapsed by default so the desk stays clean — expands on demand.
    expect(desk).toContain("showChecklist");
    expect(desk).toContain("useState(false)");
    expect(desk).toContain("aria-expanded={showChecklist}");
    // The items that matter most on the sticker.
    expect(desk).toContain("return address");
    expect(desk).toContain("declared truthfully");
  });

  it("provides the CN22/CN23 form to fill the items — in expanded format", () => {
    expect(desk).toContain("CN22");
    expect(desk).toContain("CN23");
    expect(desk).toContain("300 SDR");
    expect(desk).toContain("SDR_INR_APPROX");
    // The fillable form: item rows, add/remove, verdict, copyable lines.
    expect(desk).toContain("fill your items");
    expect(desk).toContain("formItems");
    expect(desk).toContain("Add another item");
    expect(desk).toContain("Your declaration lines");
    expect(desk).toContain("navigator.clipboard");
    // Collapsed by default — the space stays clean until wanted.
    expect(desk).toContain("showForm");
    expect(desk).toContain("aria-expanded={showForm}");
    // The rate honesty — the counter converts at the day's rate.
    expect(desk).toContain("the rate floats");
  });

  it("lists the red lines including the gold bullion cap", () => {
    expect(desk).toContain("Narcotic drugs");
    expect(desk).toContain("Arms, ammunition");
    expect(desk).toContain("₹20,000");
    expect(desk).toContain("country-conditions");
  });

  it("carries the duty truths — gift, business, receiving, the USA lesson", () => {
    expect(desk).toContain("Postal Bill of Export");
    expect(desk).toContain("IEC");
    expect(desk).toContain("GSTN");
    expect(desk).toContain("42.08%");
    expect(desk).toContain("₹1,000");
    expect(desk).toContain("Delivery Duty Paid");
    expect(desk).toContain("15 October 2025");
    expect(desk).toContain("Dak Ghar Niryat Kendras");
  });

  it("explains Air, SAL and Surface with the SAL exception", () => {
    expect(desk).toContain("Surface Air Lifted");
    expect(desk).toContain("aerogrammes cannot travel SAL");
  });

  it("keeps the honest corner, the exam corner and the official hand-off", () => {
    expect(desk).toContain("Honest corner");
    expect(desk).toContain("not the rule book");
    expect(desk).toContain("Exam corner");
    expect(desk).toContain("1874");
    expect(desk).toContain("1876");
    expect(desk).toContain("2 kg");
    expect(desk).toContain("20 kg");
    expect(desk).toContain("Academy exam practice");
    // Prohibited-items page is the official verification boundary.
    expect(desk).toContain("prohibited-items");
  });
});
