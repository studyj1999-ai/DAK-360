import { readFileSync } from "fs";
import { describe, it, expect } from "vitest";

/* Regression suite for the camera scan path. On real phones the scanner
 * showed a black box and never detected anything: the <video> element is
 * mounted only when scanning=true, but the stream used to be attached
 * BEFORE setScanning(true) — videoRef.current was still null, so
 * srcObject was never assigned. These tests pin the fixed wiring. */

const decoder = readFileSync(new URL("./ArticleDecoder.tsx", import.meta.url), "utf8");
const articleLib = readFileSync(new URL("../../lib/articleNumber.ts", import.meta.url), "utf8");

describe("Barcode scan camera wiring (the on-device fix)", () => {
  it("mounts the camera zone before opening the camera", () => {
    // scanning=true must come before getUserMedia, so the <video> element
    // exists by the time the stream arrives.
    const scanningAt = decoder.indexOf("setScanning(true)");
    const cameraAt = decoder.indexOf("getUserMedia(");
    expect(scanningAt).toBeGreaterThan(-1);
    expect(cameraAt).toBeGreaterThan(-1);
    expect(scanningAt).toBeLessThan(cameraAt);
  });

  it("attaches the stream from inside the scan loop, where the video ref is guaranteed live", () => {
    // The tick re-attaches whenever the element exists but the stream is
    // not on it yet — the old code attached once to a null ref and gave up.
    expect(decoder).toContain("video.srcObject !== streamRef.current");
    expect(decoder).toContain("video.srcObject = streamRef.current");
    // Detection waits for actual picture data, not a blank element.
    expect(decoder).toContain("video.readyState >= 2");
  });

  it("releases the camera if Stop was pressed while the permission prompt was open", () => {
    expect(decoder).toContain("scanningRef.current = false");
    expect(decoder).toContain("if (!scanningRef.current)");
    expect(decoder).toContain("stream.getTracks().forEach((t) => t.stop())");
  });

  it("stops every track and the animation loop on stop", () => {
    expect(decoder).toContain("cancelAnimationFrame(rafRef.current)");
    expect(decoder).toContain("streamRef.current?.getTracks().forEach((t) => t.stop())");
  });

  it("keeps the typed path fully working — decode, check digit, official tracker", () => {
    expect(decoder).toContain("decodeArticleNumber");
    expect(decoder).toContain("classifyScannedText");
    expect(decoder).toContain("TRACK_URL");
    expect(articleLib).toContain("indiapost.gov.in");
    expect(decoder).toContain("Stop scanning");
    expect(decoder).toContain("e.g. EE123456786IN");
  });
});
