import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  knowledgeQuestions,
  serviceQuestions,
  tariffQuestions,
} from "@/lib/counterScenarios";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const guide = readFileSync(new URL("./HealthCoverGuide.tsx", import.meta.url), "utf8");

describe("Health Cover at the Postal Counter — IPPB route infographic", () => {
  it("mounts the guide as a citizen feature tile routed to HealthCoverGuide", () => {
    expect(citizen).toContain("Health Cover");
    expect(citizen).toContain("IPPB route to insurance");
    expect(citizen).toContain('feature === "health"');
    expect(citizen).toContain("<HealthCoverGuide />");
    // The small-card grid survives with the new tile in it.
    expect(citizen).toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
    expect(citizen).toContain('{feature === "find" && <PostOfficeLookup />}');
  });

  it("is an original infographic — sections, stepper, layers, honest + exam corners", () => {
    // Infographic structure: hero, stat blocks, four-step flow, six layers.
    expect(guide).toContain("Health Cover at the Postal Counter");
    expect(guide).toContain("The 30-second idea");
    expect(guide).toContain("How it works — the four steps");
    expect(guide).toContain("The six protection layers");
    expect(guide).toContain("Hospital Shield");
    expect(guide).toContain("The Booster");
    expect(guide).toContain("Day-Care & Modern");
    expect(guide).toContain("Around the Stay");
    expect(guide).toContain("Wellness Layer");
    expect(guide).toContain("Accident Guard");
    // Our signature honesty and exam corners.
    expect(guide).toContain("Honest corner — read before you buy");
    expect(guide).toContain("bridge, not the promise");
    expect(guide).toContain("Exam corner — rapid-fire facts");
    expect(guide).toContain("Corporate Agent");
    // The social-security strip and the verify footer.
    expect(guide).toContain("PMJJBY");
    expect(guide).toContain("PMSBY");
    expect(guide).toContain("verify current");
  });

  it("explains the model correctly in our own words — IPPB never underwrites", () => {
    // The core teaching point: payments bank + corporate agent = distribution only.
    expect(guide).toContain("payments bank");
    expect(guide).toContain("never writes insurance");
    expect(guide).toContain("corporate-agent licence");
    expect(guide).toContain("IRDAI");
    // Deductible logic is taught, not just named.
    expect(guide).toContain("wakes up only after your deductible");
    // Tax benefit stated.
    expect(guide).toContain("Section 80D");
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
