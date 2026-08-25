export type LegacyDataset =
  | "academy-chapters"
  | "claim-intelligence"
  | "claims"
  | "dak-os"
  | "digital-notes"
  | "exam-knowledge-bank"
  | "exam-tutor"
  | "postal-calendar"
  | "postal-data"
  | "products"
  | "study-materials"
  | "tariff";

export async function getLegacyDataset<T>(dataset: LegacyDataset): Promise<T> {
  const response = await fetch(`/api/v1/business/legacy/${dataset}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Legacy dataset ${dataset} is unavailable`);
  return response.json() as Promise<T>;
}
