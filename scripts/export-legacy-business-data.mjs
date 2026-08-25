import { mkdir, writeFile } from "node:fs/promises";
import * as academyChapters from "../src/data/academyChapters.ts";
import * as claimData from "../src/data/claimIntelligenceData.ts";
import * as dakOSData from "../src/data/dakOSData.ts";
import * as digitalNotesData from "../src/data/digitalNotesData.ts";
import * as examKnowledgeBank from "../src/data/examKnowledgeBank.ts";
import * as examTutorData from "../src/data/examTutorData.ts";
import * as postalCalendarData from "../src/data/postalCalendarData.ts";
import * as postalData from "../src/data/postalData.ts";
import * as productsData from "../src/data/productsData.ts";
import * as studyMaterialsData from "../src/data/studyMaterialsData.ts";
import * as tariffData from "../src/data/tariffData.ts";

const serializable = (value) => JSON.parse(JSON.stringify(value));
const modules = {
  "academy-chapters": academyChapters,
  "claim-intelligence": claimData,
  "dak-os": dakOSData,
  "digital-notes": digitalNotesData,
  "exam-knowledge-bank": examKnowledgeBank,
  "exam-tutor": examTutorData,
  "postal-calendar": postalCalendarData,
  "postal-data": postalData,
  "products": productsData,
  "study-materials": studyMaterialsData,
  "tariff": tariffData,
};

await mkdir("backend-go/internal/business/data", { recursive: true });
for (const [name, moduleData] of Object.entries(modules)) {
  await writeFile(`backend-go/internal/business/data/legacy-${name}.json`, `${JSON.stringify(serializable(moduleData), null, 2)}\n`);
}
