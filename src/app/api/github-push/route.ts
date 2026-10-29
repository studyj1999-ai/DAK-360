import { NextRequest, NextResponse } from "next/server";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { verifyToken } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 120;

function run(command: string, args: string[], cwd: string, env?: Record<string, string | undefined>): string {
  return execFileSync(command, args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, ...env },
    timeout: 120_000,
  });
}

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const adminToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!verifyToken(adminToken)) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const token = body?.token;
    const username = body?.username;
    const repoName = body?.repoName;
    const visibility = body?.visibility;

    if (typeof token !== "string" || !/^[A-Za-z0-9_]{20,255}$/.test(token)) {
      return NextResponse.json({ success: false, message: "Invalid GitHub token format." }, { status: 400 });
    }
    if (typeof username !== "string" || !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(username)) {
      return NextResponse.json({ success: false, message: "Invalid GitHub username." }, { status: 400 });
    }
    if (typeof repoName !== "string" || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(repoName) || repoName === "." || repoName === "..") {
      return NextResponse.json({ success: false, message: "Invalid repository name." }, { status: 400 });
    }
    if (visibility !== "private" && visibility !== "public") {
      return NextResponse.json({ success: false, message: "Visibility must be private or public." }, { status: 400 });
    }

    const projectDir = process.env.DAK360_REPO_PATH || process.cwd();
    if (!existsSync(path.join(projectDir, ".git"))) {
      return NextResponse.json(
        { success: false, message: "GitHub sync requires a trusted checkout with a .git directory; it is unavailable in this deployment." },
        { status: 503 },
      );
    }

    const repoSlug = `${username}/${repoName}`;
    const repoUrl = `https://github.com/${repoSlug}.git`;
    const ghEnv = { GH_TOKEN: token };
    const askpassDir = mkdtempSync(path.join(os.tmpdir(), "dak360-git-"));
    const askpassPath = path.join(askpassDir, "askpass.sh");
    let originalOrigin: string | null = null;

    writeFileSync(
      askpassPath,
      '#!/bin/sh\ncase "$1" in\n  *Username*) printf "%s\\n" "x-access-token" ;;\n  *Password*) printf "%s" "$DAK_GITHUB_TOKEN" ;;\n  *) exit 1 ;;\nesac\n',
      { mode: 0o700 },
    );

    const gitEnv = {
      GIT_ASKPASS: askpassPath,
      GIT_TERMINAL_PROMPT: "0",
      DAK_GITHUB_TOKEN: token,
    };

    try {
      try {
        originalOrigin = run("git", ["remote", "get-url", "origin"], projectDir).trim() || null;
      } catch {
        originalOrigin = null;
      }

      try {
        run("gh", ["repo", "view", repoSlug], projectDir, ghEnv);
      } catch {
        run(
          "gh",
          ["repo", "create", repoSlug, visibility === "public" ? "--public" : "--private", "--description", "DAK 360 — Postal Knowledge, Services & Learning"],
          projectDir,
          ghEnv,
        );
      }

      run("git", ["config", "user.name", username], projectDir);
      run("git", ["config", "user.email", `${username}@users.noreply.github.com`], projectDir);
      run("git", ["add", "-A"], projectDir);
      run("git", ["commit", "-m", "DAK 360 update", "--allow-empty"], projectDir);

      const branch = run("git", ["rev-parse", "--abbrev-ref", "HEAD"], projectDir).trim();
      if (!branch || branch === "HEAD") {
        throw new Error("A named Git branch is required.");
      }
      if (originalOrigin) run("git", ["remote", "set-url", "origin", repoUrl], projectDir);
      else run("git", ["remote", "add", "origin", repoUrl], projectDir);
      run("git", ["push", "-u", "origin", `${branch}:${branch}`], projectDir, gitEnv);

      return NextResponse.json({
        success: true,
        message: `Successfully pushed DAK 360 to ${visibility} repository ${repoSlug}.`,
        repoUrl: `https://github.com/${repoSlug}`,
      });
    } finally {
      try {
        if (originalOrigin) run("git", ["remote", "set-url", "origin", originalOrigin], projectDir);
        else run("git", ["remote", "remove", "origin"], projectDir);
      } catch {}
      rmSync(askpassDir, { recursive: true, force: true });
    }
  } catch {
    return NextResponse.json(
      { success: false, message: "GitHub sync failed. Verify the token scope, repository permissions, and trusted checkout configuration." },
      { status: 500 },
    );
  }
}
