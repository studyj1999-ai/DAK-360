import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const dockerfile = readFileSync(new URL("../../backend-go/Dockerfile", import.meta.url), "utf8");
const rootRenderBlueprint = readFileSync(new URL("../../render.yaml", import.meta.url), "utf8");
const backendWorkflow = readFileSync(new URL("../../backend-go/.github/workflows/go-ci.yml", import.meta.url), "utf8");

describe("Render deployment configuration", () => {
        it("uses backend-go as the Docker build context everywhere", () => {
                expect(dockerfile).toContain("COPY . ./");
                expect(rootRenderBlueprint).toContain("dockerfilePath: ./backend-go/Dockerfile");
                expect(rootRenderBlueprint).toContain("dockerContext: ./backend-go");
                expect(backendWorkflow).toContain("working-directory: backend-go");
                expect(backendWorkflow).toContain("docker build -t ${{ env.DOCKER_IMAGE }}:latest .");
        });

        it("keeps exactly ONE Render blueprint (root) — the inner backend-go copy was removed", () => {
                expect(existsSync(new URL("../../backend-go/render.yaml", import.meta.url))).toBe(false);
        });
});
