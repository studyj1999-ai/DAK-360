/* Article-number library — the clerk's eye for postal barcodes.
 *
 * The UPU S10 standard: 2-letter service prefix + 9 digits (last one a
 * check digit) + 2-letter country code. Everything here is pure logic so
 * the Barcode Scan tool, its tests and the Virtual Counter all share one
 * source of truth. Our own presentation of the official numbering plan. */

export interface ServiceProfile {
  family: string;
  gradient: string;
  window: string;
  note: string;
}

export const PREFIX_MAP: Record<string, ServiceProfile> = {
  EE: { family: "Speed Post (EMS)", gradient: "from-red-500 to-orange-500", window: "1–5 days", note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days." },
  EM: { family: "Speed Post (EMS)", gradient: "from-red-500 to-orange-500", window: "1–5 days", note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days." },
  EF: { family: "Speed Post (EMS)", gradient: "from-red-500 to-orange-500", window: "1–5 days", note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days." },
  EX: { family: "Speed Post (EMS)", gradient: "from-red-500 to-orange-500", window: "1–5 days", note: "Express, end-to-end tracked. Local next-day is common; remote destinations take the outer days." },
  RR: { family: "Registered Post", gradient: "from-sky-500 to-blue-600", window: "2–8 days", note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed." },
  RN: { family: "Registered Post", gradient: "from-sky-500 to-blue-600", window: "2–8 days", note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed." },
  RM: { family: "Registered Post", gradient: "from-sky-500 to-blue-600", window: "2–8 days", note: "Recorded booking with delivery proof. Slower than Speed Post — the trail is the guarantee, not the speed." },
  CP: { family: "Parcel Post", gradient: "from-emerald-500 to-teal-600", window: "3–8 days", note: "Surface movement by default. Distance and connectivity decide the outer days." },
  CO: { family: "Parcel Post", gradient: "from-emerald-500 to-teal-600", window: "3–8 days", note: "Surface movement by default. Distance and connectivity decide the outer days." },
};

/* Country codes a counter clerk meets most — our short friendly map. */
export const COUNTRY_NOTES: Record<string, string> = {
  IN: "booked in India",
  US: "United States", GB: "United Kingdom", AE: "United Arab Emirates",
  SA: "Saudi Arabia", SG: "Singapore", AU: "Australia", CA: "Canada",
  DE: "Germany", FR: "France", JP: "Japan", CN: "China", HK: "Hong Kong",
  MY: "Malaysia", LK: "Sri Lanka", NP: "Nepal", BD: "Bangladesh", PK: "Pakistan",
};

/* ── The S10 check digit — catch a typo before the counter does.
 * UPU S10: multiply the first 8 digits by 8,6,4,2,3,5,9,7; add them up;
 * check digit = (10 − sum mod 10) mod 10. The 9th digit must equal it. */
const S10_WEIGHTS = [8, 6, 4, 2, 3, 5, 9, 7];

export function s10CheckDigit(eightDigits: string): number | null {
  if (!/^\d{8}$/.test(eightDigits)) return null;
  let sum = 0;
  for (let i = 0; i < 8; i++) sum += Number(eightDigits[i]) * S10_WEIGHTS[i];
  return (10 - (sum % 10)) % 10;
}

export interface DecodeResult {
  ok: boolean;
  input: string;
  prefix?: string;
  digits?: string;
  country?: string;
  profile?: ServiceProfile;
  problem?: string;
  checkDigitOk?: boolean;
  expectedCheckDigit?: number | null;
}

export function decodeArticleNumber(raw: string): DecodeResult {
  const input = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (!input) return { ok: false, input };
  if (input.length !== 13) {
    return { ok: false, input, problem: `A postal article number is 13 characters — yours has ${input.length}. The pattern is 2 letters + 9 digits + 2 letters.` };
  }
  const prefix = input.slice(0, 2);
  const digits = input.slice(2, 11);
  const country = input.slice(11, 13);
  if (!/^[A-Z]{2}$/.test(prefix) || !/^[0-9]{9}$/.test(digits) || !/^[A-Z]{2}$/.test(country)) {
    return { ok: false, input, problem: "The pattern does not match. It should read as 2 letters, then 9 digits, then 2 letters — e.g. EE123456786IN." };
  }
  const expectedCheckDigit = s10CheckDigit(digits.slice(0, 8));
  const checkDigitOk = expectedCheckDigit !== null && Number(digits[8]) === expectedCheckDigit;
  const profile = PREFIX_MAP[prefix];
  if (!profile) {
    return { ok: true, input, prefix, digits, country, checkDigitOk, expectedCheckDigit, problem: `The prefix ${prefix} is not one of the common India Post families. It may belong to a foreign postal operator or a newer service — confirm at the counter.` };
  }
  return { ok: true, input, prefix, digits, country, profile, checkDigitOk, expectedCheckDigit };
}

/* ── What did the camera actually see?
 * A postal article (Code 128 barcode), a retail product barcode (EAN/UPC),
 * a UPI payment QR, a plain link — or something else entirely. */
export type ScannedKind = "article" | "ean" | "upi" | "url" | "other";

export interface ScanClassification {
  kind: ScannedKind;
  label: string;
  note: string;
}

export function classifyScannedText(raw: string): ScanClassification {
  const text = (raw ?? "").trim();
  if (!text) return { kind: "other", label: "Nothing yet", note: "Scan a barcode or QR — or type the number." };

  if (/^[A-Za-z]{2}\d{9}[A-Za-z]{2}$/.test(text.replace(/\s+/g, ""))) {
    return {
      kind: "article",
      label: "Postal article number",
      note: "The 13-character UPU S10 identity — the same number the barcode carries and the print below it shows.",
    };
  }
  if (/^\d{8}$|^\d{12}$|^\d{13}$/.test(text)) {
    return {
      kind: "ean",
      label: "Retail product barcode",
      note: "This is an EAN/UPC shop barcode, not a postal article number — useful for parcels' contents, useless for tracking mail.",
    };
  }
  if (/^upi:\/\//i.test(text)) {
    return {
      kind: "upi",
      label: "UPI payment QR",
      note: "A payment code, not mail. Read it only with your UPI app — DAK-360 never initiates payments.",
    };
  }
  if (/^https?:\/\//i.test(text)) {
    return {
      kind: "url",
      label: "Web link",
      note: "A QR holding a web address. Open it only if you trust where it came from.",
    };
  }
  return {
    kind: "other",
    label: "Unrecognised code",
    note: "Neither a postal number nor a known QR type. Read it carefully and confirm at the counter.",
  };
}

export const TRACK_URL = (n: string) =>
  `https://www.indiapost.gov.in/_layouts/15/DOP.Portal.Tracking/TrackConsignment.aspx?consignmentno=${encodeURIComponent(n)}`;
