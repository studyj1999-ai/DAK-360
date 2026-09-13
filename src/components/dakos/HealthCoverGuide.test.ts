import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  knowledgeQuestions,
  serviceQuestions,
  tariffQuestions,
} from "@/lib/counterScenarios";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const guide = readFileSync(new URL("./HealthCoverGuide.tsx", import.meta.url), "utf8");

describe("Health Cover at the Postal Counter — IPPB-resource infographic", () => {
  it("mounts the guide as a citizen feature tile routed to HealthCoverGuide", () => {
    expect(citizen).toContain("Health Cover");
    expect(citizen).toContain("IPPB route to insurance");
    expect(citizen).toContain('feature === "health"');
    expect(citizen).toContain("<HealthCoverGuide />");
    // The small-card grid survives with the new tile in it.
    expect(citizen).toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
    expect(citizen).toContain('{feature === "find" && <PostOfficeLookup />}');
  });

  it("shows the shelf IPPB actually offers — plans, partners and price anchors", () => {
    expect(guide).toContain("Health Cover at the Postal Counter");
    expect(guide).toContain("The 30-second idea");
    expect(guide).toContain("The plan shelf");
    // Niva Bupa Super Top-Up — the ₹899 anchor over a ₹2 lakh deductible.
    expect(guide).toContain("Super Top-Up");
    expect(guide).toContain("Niva Bupa");
    expect(guide).toContain("₹899");
    expect(guide).toContain("₹1,399");
    expect(guide).toContain("₹1,799");
    expect(guide).toContain("₹15 lakh");
    expect(guide).toContain("₹2 lakh deductible");
    // Tata AIG Medicare — restore benefit and the 36-month PED wait.
    expect(guide).toContain("Medicare");
    expect(guide).toContain("Tata AIG");
    expect(guide).toContain("100% Restore Benefit");
    expect(guide).toContain("36-month wait");
    // Personal accident and the Shramik scheme — the counter's own covers.
    expect(guide).toContain("Personal Accident");
    expect(guide).toContain("₹549");
    expect(guide).toContain("₹749");
    expect(guide).toContain("Shramik Suraksha");
    expect(guide).toContain("₹289");
    expect(guide).toContain("₹499");
  });

  it("carries the full infographic body — steps, spectrum, deductible, claims", () => {
    expect(guide).toContain("How it works — the four steps");
    expect(guide).toContain("What the cover pays");
    expect(guide).toContain("Day-care procedures");
    expect(guide).toContain("AYUSH");
    expect(guide).toContain("Tele-consultation");
    expect(guide).toContain("Preventive check-ups");
    expect(guide).toContain("The deductible picture");
    expect(guide).toContain("Claims — the two doors");
    expect(guide).toContain("Cashless");
    expect(guide).toContain("Reimbursement");
    // Colourful, content-rich: the hero and the shelf use gradients.
    expect(guide).toContain("bg-gradient-to-br");
    expect(guide).toContain("dak-glow");
  });

  it("explains the model correctly in our own words — IPPB never underwrites", () => {
    // The core teaching point: payments bank + corporate agent = distribution only.
    expect(guide).toContain("payments bank");
    expect(guide).toContain("never writes insurance");
    expect(guide).toContain("corporate-agent licence");
    expect(guide).toContain("IRDAI");
    expect(guide).toContain("Bajaj Allianz");
    // Deductible logic is taught with a worked picture.
    expect(guide).toContain("wakes up after your deductible");
    // Waiting-period truths, including the IRDAI cap.
    expect(guide).toContain("3 years");
    // Tax benefit stated.
    expect(guide).toContain("Section 80D");
  });

  it("offers expanded study and keeps our signature honesty and exam corners", () => {
    expect(guide).toContain("StudyExpand");
    expect(guide).toContain("Payments bank vs a full bank");
    expect(guide).toContain("The corporate-agent licence — who promises what");
    expect(guide).toContain("Deductible math, worked out");
    expect(guide).toContain("Tax: Section 80D");
    expect(guide).toContain("Honest corner — read before you buy");
    expect(guide).toContain("bridge, not the promise");
    expect(guide).toContain("Exam corner — rapid-fire facts");
    // The social-security strip and the verify footer.
    expect(guide).toContain("PMJJBY");
    expect(guide).toContain("PMSBY");
    expect(guide).toContain("verify current");
    expect(guide).toContain("ippbonline.bank.in/web/ippb/health-insurance");
  });

  it("keeps the guide our own summary — sells nothing and says so", () => {
    expect(guide).toContain("not a policy document");
    expect(guide).toContain("sells you nothing");
    expect(guide).toContain("orientation");
  });
});

describe("Virtual Counter — IPPB queue integration", () => {
  it("adds IPPB knowledge questions to the counter queue", () => {
    const all = [...serviceQuestions, ...knowledgeQuestions, ...tariffQuestions()];
    const prompts = all.map((q) => q.prompt);
    expect(prompts).toContain("What kind of bank is India Post Payments Bank (IPPB)?");
    expect(prompts).toContain("IPPB distributes insurance in which capacity?");
    expect(prompts).toContain("When does a super top-up health plan start paying?");
    expect(prompts).toContain("What does PMJJBY provide for its yearly premium?");
    // Every new question still obeys the four-option contract.
    for (const q of all) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options[q.answerIndex]).toBeTruthy();
    }
  });

  it("states the payments-bank and corporate-agent facts correctly", () => {
    const ippbBank = knowledgeQuestions.find(
      (q) => q.prompt === "What kind of bank is India Post Payments Bank (IPPB)?"
    )!;
    expect(ippbBank.options[ippbBank.answerIndex]).toBe("Payments bank");
    expect(ippbBank.explain).toContain("cannot lend or issue credit cards");

    const ippbAgent = knowledgeQuestions.find(
      (q) => q.prompt === "IPPB distributes insurance in which capacity?"
    )!;
    expect(ippbAgent.options[ippbAgent.answerIndex]).toBe("IRDAI-registered corporate agent");

    const pmjjby = knowledgeQuestions.find(
      (q) => q.prompt === "What does PMJJBY provide for its yearly premium?"
    )!;
    expect(pmjjby.options[pmjjby.answerIndex]).toBe("₹2 lakh life cover");
  });
});
