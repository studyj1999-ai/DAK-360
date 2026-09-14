import { describe, expect, it } from "vitest";
import {
  classifyScannedText,
  decodeArticleNumber,
  s10CheckDigit,
} from "@/lib/articleNumber";

describe("s10CheckDigit — the UPU check digit", () => {
  it("computes the standard S10 check digit over 8 digits", () => {
    // Worked example: 12345678 → weighted sum 204 → 10 − 4 = 6.
    expect(s10CheckDigit("12345678")).toBe(6);
    expect(s10CheckDigit("23456789")).toBe(2);
    expect(s10CheckDigit("34567890")).toBe(8);
    // Sum landing exactly on a multiple of 10 must give 0, never 10.
    expect(s10CheckDigit("55555555")).toBe(0);
    // Guard rails.
    expect(s10CheckDigit("1234567")).toBeNull();
    expect(s10CheckDigit("1234567a")).toBeNull();
  });
});

describe("decodeArticleNumber — reads the 13 characters like a clerk", () => {
  it("splits a valid Speed Post number into its S10 anatomy", () => {
    const r = decodeArticleNumber("ee123456786in");
    expect(r.ok).toBe(true);
    expect(r.prefix).toBe("EE");
    expect(r.digits).toBe("123456786");
    expect(r.country).toBe("IN");
    expect(r.profile?.family).toBe("Speed Post (EMS)");
    expect(r.checkDigitOk).toBe(true);
  });

  it("flags a broken check digit — the classic caught typo", () => {
    const r = decodeArticleNumber("EE123456789IN");
    expect(r.ok).toBe(true);
    expect(r.checkDigitOk).toBe(false);
    expect(r.expectedCheckDigit).toBe(6);
  });

  it("knows the Registered and Parcel families by prefix", () => {
    expect(decodeArticleNumber("RR234567892IN").profile?.family).toBe("Registered Post");
    expect(decodeArticleNumber("CP345678908IN").profile?.family).toBe("Parcel Post");
  });

  it("admits unknown prefixes instead of guessing a family", () => {
    const r = decodeArticleNumber("ZZ123456786IN");
    expect(r.ok).toBe(true);
    expect(r.profile).toBeUndefined();
    expect(r.problem).toContain("confirm at the counter");
  });

  it("teaches the pattern when the shape is wrong", () => {
    expect(decodeArticleNumber("EE12345IN").problem).toContain("13 characters");
    expect(decodeArticleNumber("1234567890123").problem).toContain("2 letters, then 9 digits, then 2 letters");
  });
});

describe("classifyScannedText — what the camera saw", () => {
  it("recognises postal article numbers in any letter case", () => {
    expect(classifyScannedText("EE123456786IN").kind).toBe("article");
    expect(classifyScannedText("rr234567892in").kind).toBe("article");
  });

  it("separates retail barcodes from postal numbers", () => {
    expect(classifyScannedText("8901234567890").kind).toBe("ean");
    expect(classifyScannedText("89012345").kind).toBe("ean");
    expect(classifyScannedText("890123456789").kind).toBe("ean");
  });

  it("identifies UPI and URL QR payloads without acting on them", () => {
    expect(classifyScannedText("upi://pay?pa=dak@ippb&pn=Test").kind).toBe("upi");
    expect(classifyScannedText("https://www.indiapost.gov.in").kind).toBe("url");
  });

  it("stays honest about everything else", () => {
    expect(classifyScannedText("SOME-RANDOM-TEXT-9").kind).toBe("other");
    expect(classifyScannedText("").kind).toBe("other");
  });
});
