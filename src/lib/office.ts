export type OfficeRuleReference = {
  id: string;
  manualCode: string;
  ruleNumber: string;
  tags: string[];
  sourceStatus: "SOURCE_ATTACHMENT_REQUIRED";
};

export type OfficeCircularReference = {
  id: string;
  circularNo: string;
  category: string;
  circle?: string;
  sourceStatus: "SOURCE_ATTACHMENT_REQUIRED";
};

type ApiEnvelope<T> = { status: string; data: T; message?: string };

async function officeRequest<T>(path: string): Promise<T> {
  const response = await fetch(`/api/v1/office${path}`, { cache: "no-store" });
  const payload = (await response.json()) as ApiEnvelope<T>;
  if (!response.ok || payload.status !== "success") throw new Error(payload.message || "Office reference data is unavailable right now.");
  return payload.data;
}

export const officeApi = {
  listRuleReferences: () => officeRequest<OfficeRuleReference[]>("/rules"),
  listCircularReferences: () => officeRequest<OfficeCircularReference[]>("/circulars"),
};
