import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, "..");
const dataDirectory = path.join(repositoryRoot, "src", "data");
const outputDirectory = path.join(repositoryRoot, "backend-go", "internal", "content", "seed");
const generatedAt = new Date().toISOString();

const sourceKeys = [
  "officialSource",
  "source",
  "referenceSource",
  "sourceUrl",
  "sourceDocument",
  "manual",
  "document",
  "circularNo",
];

function hash(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function slug(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96) || "record";
}

function normalise(value) {
  return JSON.parse(
    JSON.stringify(value, (_key, candidate) => {
      if (typeof candidate === "bigint") return candidate.toString();
      if (typeof candidate === "undefined") return null;
      if (typeof candidate === "function") return `[Function: ${candidate.name || "anonymous"}]`;
      return candidate;
    }),
  );
}

function firstSource(value) {
	if (!value || typeof value !== "object") return "";
	if (Array.isArray(value)) {
		for (const entry of value) {
			const nested = firstSource(entry);
			if (nested) return nested;
		}
		return "";
	}
	for (const key of sourceKeys) {
		const candidate = value[key];
		if (typeof candidate === "string" && candidate.trim()) return candidate.trim();
	}
	for (const candidate of Object.values(value)) {
		const nested = firstSource(candidate);
		if (nested) return nested;
	}
	return "";
}

function titleFor(moduleName, exportName, value, index) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const key of ["title", "name", "topic", "label", "code", "id", "circularNo"]) {
      if (typeof value[key] === "string" && value[key].trim()) return value[key].trim();
    }
  }
  return index === null ? `${moduleName}: ${exportName}` : `${moduleName}: ${exportName} ${index + 1}`;
}

function contentType(exportName) {
  const lower = exportName.toLowerCase();
  if (lower.includes("question") || lower.includes("pyq")) return "question";
  if (lower.includes("chapter") || lower.includes("note") || lower.includes("material")) return "study_material";
  if (lower.includes("manual")) return "manual";
  if (lower.includes("rule")) return "rule";
  if (lower.includes("circular") || lower.includes("notification")) return "circular";
  if (lower.includes("product") || lower.includes("scheme") || lower.includes("rate") || lower.includes("tariff")) return "product";
  if (lower.includes("claim")) return "claim";
  if (lower.includes("calendar") || lower.includes("holiday")) return "calendar";
  if (lower.includes("flashcard") || lower.includes("tip")) return "learning_aid";
  return "reference";
}

function executeModule(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const transformed = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      esModuleInterop: true,
    },
    fileName: filePath,
  });
  const module = { exports: {} };
  const execute = new Function("exports", "require", "module", "__filename", "__dirname", transformed.outputText);
  execute(module.exports, () => {
    throw new Error(`Data module ${filePath} attempted to load an external dependency`);
  }, module, filePath, path.dirname(filePath));
  return { source, exports: module.exports };
}

const documents = [];
const sourceFiles = [];

for (const filename of fs.readdirSync(dataDirectory).filter((name) => name.endsWith(".ts")).sort()) {
  const filePath = path.join(dataDirectory, filename);
  const moduleName = path.basename(filename, ".ts");
  const { source, exports } = executeModule(filePath);
  const moduleChecksum = hash(source);
  sourceFiles.push({ module: moduleName, path: `src/data/${filename}`, checksum: moduleChecksum });

  for (const [exportName, exportValue] of Object.entries(exports).sort(([a], [b]) => a.localeCompare(b))) {
    if (typeof exportValue === "function") {
      const contentText = exportValue.toString();
      documents.push({
        id: `frontend-${slug(moduleName)}-${slug(exportName)}`,
        module: moduleName,
        exportName,
        title: `${moduleName}: ${exportName}`,
        contentType: "calculation_logic",
        contentText,
        sourceReference: `Frontend migration: src/data/${filename} export ${exportName}`,
        verificationStatus: "legacy_unverified",
        metadata: { path: `src/data/${filename}`, exportName, sourceChecksum: moduleChecksum, recordChecksum: hash(contentText), valueKind: "function" },
      });
      continue;
    }

    const entries = Array.isArray(exportValue) ? exportValue : [exportValue];
    entries.forEach((entry, index) => {
      const value = normalise(entry);
      const title = titleFor(moduleName, exportName, value, Array.isArray(exportValue) ? index : null);
		const sourceReference = firstSource(value) || `Frontend migration: src/data/${filename} export ${exportName}`;
      const contentText = JSON.stringify(value, null, 2);
      documents.push({
        id: `frontend-${slug(moduleName)}-${slug(exportName)}-${String(index + 1).padStart(5, "0")}`,
        module: moduleName,
        exportName,
        title,
        contentType: contentType(exportName),
        contentText,
        sourceReference,
        verificationStatus: sourceReference.startsWith("Frontend migration:") ? "legacy_unverified" : "source_declared",
			metadata: {
				path: `src/data/${filename}`,
				exportName,
				declaredSourceReference: sourceReference.startsWith("Frontend migration:") ? null : sourceReference,
          sourceChecksum: moduleChecksum,
          recordChecksum: hash(contentText),
          arrayIndex: Array.isArray(exportValue) ? index : null,
          valueKind: Array.isArray(exportValue) ? "array_item" : "object",
        },
      });
    });
  }
}

const catalog = {
  schemaVersion: 1,
  generatedAt,
  sourceFiles,
  documents,
};

const report = {
  schemaVersion: 1,
  generatedAt,
  sourceFileCount: sourceFiles.length,
  documentCount: documents.length,
  moduleCounts: Object.fromEntries(sourceFiles.map((file) => [file.module, documents.filter((document) => document.module === file.module).length])),
  contentTypeCounts: Object.fromEntries([...new Set(documents.map((document) => document.contentType))].sort().map((type) => [type, documents.filter((document) => document.contentType === type).length])),
  verificationCounts: Object.fromEntries([...new Set(documents.map((document) => document.verificationStatus))].sort().map((status) => [status, documents.filter((document) => document.verificationStatus === status).length])),
};

fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(path.join(outputDirectory, "frontend-data.json"), `${JSON.stringify(catalog, null, 2)}\n`);
fs.writeFileSync(path.join(outputDirectory, "migration-report.json"), `${JSON.stringify(report, null, 2)}\n`);

console.log(`Exported ${documents.length} source-traceable text records from ${sourceFiles.length} frontend data modules.`);
