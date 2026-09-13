import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  buildSession,
  gradeFor,
  GRADE_LADDER,
  serviceQuestions,
  knowledgeQuestions,
  tariffQuestions,
} from "@/lib/counterScenarios";

const citizen = readFileSync(new URL("./CitizenWorkspace.tsx", import.meta.url), "utf8");
const trainer = readFileSync(new URL("./CounterTrainer.tsx", import.meta.url), "utf8");

describe("Virtual Counter — citizen flagship trainer", () => {
  it("mounts the counter trainer as the flagship card of the citizen workspace", () => {
    // The hero row sits above the small-card grid and routes to the trainer.
    expect(citizen).toContain("Virtual Counter");
    expect(citizen).toContain('setFeature("counter")');
    expect(citizen).toContain('feature === "counter"');
    expect(citizen).toContain("<CounterTrainer />");
    expect(citizen).toContain("COUNTER_META");
    // The trainer itself builds sessions and grades them.
    expect(trainer).toContain("buildSession");
    expect(trainer).toContain("gradeFor");
    expect(trainer).toContain("verified booking engine");
  });

  it("keeps the small-card grid and office lookup untouched", () => {
    expect(citizen).toContain("grid grid-cols-2 gap-2 sm:grid-cols-3");
    expect(citizen).toContain('{feature === "find" && <PostOfficeLookup />}');
    expect(citizen).not.toContain("open-meteo");
  });

  it("positions the trainer as the counter-clerk role-play, not a customer tool", () => {
    // The differentiation line: Dak Sewa serves customers, this trains the clerk.
    expect(trainer).toContain("Dak Sewa serves customers");
    expect(trainer).toContain("the person at the counter");
  });
});

describe("counterScenarios engine", () => {
  it("grades accuracy against the exam career ladder", () => {
    expect(gradeFor(5, 5)?.title).toBe("Counter Master (ASP)");
    expect(gradeFor(4, 5)?.title).toBe("Inspector (IP)");
    expect(gradeFor(3, 5)?.title).toBe("Postal Assistant (PA/SA)");
    expect(gradeFor(2, 5)?.title).toBe("Postman / Mail Guard");
    expect(gradeFor(1, 5)?.title).toBe("Trainee");
    expect(gradeFor(0, 5)?.title).toBe("Trainee");
    expect(gradeFor(0, 0)).toBeNull();
    expect(GRADE_LADDER).toHaveLength(5);
  });

  it("builds five-question sessions with four unique options and one marked answer", () => {
    for (let run = 0; run < 20; run++) {
      const session = buildSession();
      expect(session).toHaveLength(5);
      const kinds = session.map((q) => q.kind);
      expect(kinds.filter((k) => k === "service")).toHaveLength(2);
      expect(kinds.filter((k) => k === "tariff")).toHaveLength(2);
      expect(kinds.filter((k) => k === "knowledge")).toHaveLength(1);
      for (const q of session) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(4);
        expect(q.explain.length).toBeGreaterThan(10);
        expect(q.examTip.length).toBeGreaterThan(10);
      }
    }
  });

  it("computes tariff answers live from the verified booking engine", () => {
    const tqs = tariffQuestions();
    expect(tqs.length).toBeGreaterThanOrEqual(10);

    const answerOf = (marker: string) => {
      const q = tqs.find((t) => t.customerLine.includes(marker) || t.prompt.includes(marker));
      expect(q).toBeDefined();
      return q!.options[q!.answerIndex];
    };

    // Weight-step arithmetic: 60 g letter = 3 × ₹5 = ₹15.
    expect(answerOf("60 g")).toBe("₹15");
    // Flat articles: letter card ₹2.50, post card 50 paise.
    expect(answerOf("letter card")).toBe("₹2.50");
    expect(answerOf("post card")).toBe("₹0.50");
    // Book Post 120 g = first 50 g + 2 steps → ₹10.
    expect(answerOf("120 g")).toBe("₹10");
    // Retail parcel 501–1000 g within state = ₹91 (pre-GST).
    expect(answerOf("800 g")).toBe("₹91");
    // 6 kg other states = 5 kg slab ₹515 + 1 × ₹90 = ₹605.
    expect(answerOf("6 kg")).toBe("₹605");
    // Speed document 40 g local opening base = ₹19.
    expect(answerOf("40 g")).toBe("₹19");
    // eMO ₹2,000 commission = 100 × ₹1 = ₹100.
    expect(answerOf("2,000")).toBe("₹100");
    // Speed Post POD fee = ₹10.
    expect(answerOf("Proof of Delivery")).toBe("₹10");
  });

  it("keeps every question bank answer self-consistent", () => {
    for (const q of [...serviceQuestions, ...knowledgeQuestions, ...tariffQuestions()]) {
      // The marked answer must exist among the options.
      expect(q.options[q.answerIndex]).toBeTruthy();
      // No question may reveal its answer in the prompt itself.
      const answerText = q.options[q.answerIndex];
      expect(q.prompt.includes(answerText)).toBe(false);
    }
  });
});
