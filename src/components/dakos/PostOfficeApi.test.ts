import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/* Find Post Office was failing in the field: the lookup went through a
 * Go backend hosted on a free Render tier that sleeps between requests,
 * so the fetch hung on cold starts and the feature looked dead. The
 * lookups now run as native Next.js routes inside the app itself —
 * always awake, no external backend in the path. */

const pincodeRoute = readFileSync(new URL("../../app/api/pincode/route.ts", import.meta.url), "utf8");
const geocodeRoute = readFileSync(new URL("../../app/api/geocode/route.ts", import.meta.url), "utf8");
const lookup = readFileSync(new URL("./PostOfficeLookup.tsx", import.meta.url), "utf8");
const vercel = readFileSync(new URL("../../../vercel.json", import.meta.url), "utf8");
const providers = readFileSync(new URL("../../lib/external-apis.ts", import.meta.url), "utf8");
const developerConsole = readFileSync(new URL("./DeveloperConsole.tsx", import.meta.url), "utf8");

describe("Find Post Office — native API routes, no sleeping backend", () => {
  it("the pincode and geocode routes exist and run on the Node runtime", () => {
    expect(existsSync(new URL("../../app/api/pincode/route.ts", import.meta.url))).toBe(true);
    expect(existsSync(new URL("../../app/api/geocode/route.ts", import.meta.url))).toBe(true);
    expect(pincodeRoute).toContain('export const runtime = "nodejs"');
    expect(geocodeRoute).toContain('export const runtime = "nodejs"');
  });

  it("the pincode route wraps the shared lookup lib — PIN or post-office name", () => {
    expect(pincodeRoute).toContain('import { lookupPincode, lookupPostOfficeByName } from "@/lib/external-apis"');
    expect(pincodeRoute).toContain("/^\\d{6}$/.test(q)");
    expect(pincodeRoute).toContain("await lookupPincode(q)");
    expect(pincodeRoute).toContain("await lookupPostOfficeByName(q)");
    // The response keeps the shape the client has always consumed.
    expect(pincodeRoute).toContain('"success"');
    expect(pincodeRoute).toContain("postOffices");
  });

  it("the geocode route wraps the shared Nominatim helper with a soft not-found", () => {
    expect(geocodeRoute).toContain('import { geocode } from "@/lib/external-apis"');
    expect(geocodeRoute).toContain("await geocode(q)");
    expect(geocodeRoute).toContain('"not_found"');
    // A missing place must never throw the map section away with an error.
    expect(providers).toContain("nominatim.openstreetmap.org");
  });

  it("the lookup component calls the app's own routes — the /api/v1 proxy path is gone", () => {
    expect(lookup).toContain("/api/pincode?q=");
    expect(lookup).toContain("/api/geocode?q=");
    expect(lookup).not.toContain("/api/v1");
    // Friendly failure copy: a retry suggestion, not a dead-end.
    expect(lookup).toContain("tap Search again");
  });

  it("no rewrite to the sleeping Render backend remains in the deployment config", () => {
    expect(vercel).not.toContain("dak-os-backend.onrender.com");
    expect(vercel).not.toContain("/api/v1");
    // The developer console advertises the native routes instead.
    expect(developerConsole).not.toContain("Go backend — pincode");
    expect(developerConsole).toContain('"/api/pincode"');
    expect(developerConsole).toContain('"/api/geocode"');
  });

  it("the upstream providers stay the free key-less ones, called server-side", () => {
    expect(providers).toContain("https://api.postalpincode.in/pincode/");
    expect(providers).toContain("https://api.postalpincode.in/postoffice/");
    // Server-side cache hints keep the free providers happy.
    expect(providers).toContain("revalidate: 86400");
  });
});
