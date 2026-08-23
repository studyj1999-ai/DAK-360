export type VerificationStatus = "source_declared" | "legacy_unverified";

export interface TextCatalogStatus {
  catalogGeneratedAt: string;
  sourceFiles: number;
  catalogRecords: number;
  persistedRecords: number;
}

export interface TextDocument {
  id: string;
  module: string;
  exportName: string;
  title: string;
  contentType: string;
  contentText: string;
  sourceReference: string;
  verificationStatus: VerificationStatus;
  metadata: Record<string, unknown>;
  currentVersion: number;
  createdAt: string;
  updatedAt: string;
}

interface ApiEnvelope<T> {
  status: "success" | "error";
  data: T;
}

const apiBase = process.env.NEXT_PUBLIC_DAK_API_BASE || "/api/v1";
const requestTimeoutMs = 8000;

async function fetchEnvelope<T>(path: string): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), requestTimeoutMs);
  try {
    const response = await fetch(`${apiBase}${path}`, { cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new Error(`Backend request failed with ${response.status}`);
    const payload = (await response.json()) as ApiEnvelope<T>;
    if (payload.status !== "success") throw new Error("Backend returned an error response");
    return payload.data;
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === "AbortError") {
      throw new Error("The Memory Brain backend did not respond in time.");
    }
    throw cause;
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function getTextCatalogStatus() {
	return fetchEnvelope<TextCatalogStatus>("/brain/status");
}

export async function listTextDocuments(options: {
  module?: string;
  contentType?: string;
  limit?: number;
  offset?: number;
} = {}) {
  const params = new URLSearchParams();
  if (options.module) params.set("module", options.module);
  if (options.contentType) params.set("contentType", options.contentType);
  params.set("limit", String(options.limit ?? 24));
  params.set("offset", String(options.offset ?? 0));
	return fetchEnvelope<{ total: number; items: TextDocument[] }>(`/brain/records?${params}`);
}

export async function searchTextDocuments(query: string, options: { module?: string; contentType?: string; limit?: number } = {}) {
  const params = new URLSearchParams({ q: query, limit: String(options.limit ?? 24) });
  if (options.module) params.set("module", options.module);
  if (options.contentType) params.set("contentType", options.contentType);
	return fetchEnvelope<{ query: string; total: number; items: TextDocument[] }>(`/brain/search?${params}`);
}

export function textPreview(document: TextDocument, length = 220) {
  try {
    const parsed = JSON.parse(document.contentText) as Record<string, unknown>;
    const candidates = [
      parsed.summary,
      parsed.overview,
      parsed.description,
      parsed.beginnerExplanation,
      parsed.content,
      parsed.details,
      parsed.question,
      parsed.title,
      parsed.topic,
      parsed.tagline,
    ];
    const value = candidates.find((candidate) => typeof candidate === "string" && candidate.trim()) as string | undefined;
    if (value) return value.replace(/\s+/g, " ").trim().slice(0, length);
  } catch {
    // A calculation record can contain JavaScript source rather than JSON.
  }
  return document.contentText.replace(/\s+/g, " ").trim().slice(0, length);
}
