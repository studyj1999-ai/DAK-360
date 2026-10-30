import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const dockerfile = readFileSync(new URL("../../backend-go/Dockerfile", import.meta.url), "utf8");
const rootRenderBlueprint = readFileSync(new URL("../../render.yaml", import.meta.url), "utf8");
// The CI workflow was moved out of backend-go/.github/ (GitHub Actions only
// reads workflows from the repository root). The pushable canonical copy
// lives at docs/ci/go-ci.yml — it is pasted into .github/workflows/ in the
// GitHub web UI (a workflow-scoped token can push it directly).
const ciWorkflow = readFileSync(new URL("../../docs/ci/go-ci.yml", import.meta.url), "utf8");

describe("Render deployment configuration", () => {
        it("uses backend-go as the Docker build context everywhere", () => {
                expect(dockerfile).toContain("COPY . ./");
                expect(rootRenderBlueprint).toContain("dockerfilePath: ./backend-go/Dockerfile");
                expect(rootRenderBlueprint).toContain("dockerContext: ./backend-go");
        });

        it("keeps exactly ONE Render blueprint (root) — the inner backend-go copy was removed", () => {
                expect(existsSync(new URL("../../backend-go/render.yaml", import.meta.url))).toBe(false);
        });

        it("keeps exactly ONE copy of the CI workflow — the dead backend-go/.github one is gone", () => {
                // GitHub never executed the old backend-go/.github copy; it
                // must not come back alongside the live root workflow.
                expect(existsSync(new URL("../../backend-go/.github/workflows/go-ci.yml", import.meta.url))).toBe(false);
        });

        it("the CI workflow runs from the repository root context with backend-go as working directory", () => {
                expect(ciWorkflow).toContain("working-directory: backend-go");
                expect(ciWorkflow).toContain("gofmt -l .");
                expect(ciWorkflow).toContain("go test -race -count=1 ./...");
                expect(ciWorkflow).toContain("go build -p=2 -ldflags=\"-s -w\" -trimpath");
        });
});
