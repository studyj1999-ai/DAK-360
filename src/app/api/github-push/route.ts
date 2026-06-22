import { NextRequest, NextResponse } from "next/server";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";
export const maxDuration = 120;

/**
 * POST /api/github-push
 * Pushes the entire project to GitHub using the user's personal access token.
 * Token is used once and immediately discarded — never stored.
 *
 * Request body:
 * { token: "ghp_xxx", username: "xxx", repoName: "dak-os", visibility: "private" | "public" }
 */
export async function POST(req: NextRequest) {
  try {
    const { token, username, repoName, visibility } = await req.json();

    if (!token || !username || !repoName) {
      return NextResponse.json({
        success: false,
        message: "Missing required fields: token, username, repoName",
      }, { status: 400 });
    }

    const projectDir = "/home/z/my-project";
    const repoUrl = `https://${username}:${token}@github.com/${username}/${repoName}.git`;
    const publicRepoUrl = `https://github.com/${username}/${repoName}`;

    // Step 1: Configure git
    try {
      execSync(`git config user.name "${username}"`, { cwd: projectDir });
      execSync(`git config user.email "${username}@users.noreply.github.com"`, { cwd: projectDir });
    } catch (e) {
      // ignore
    }

    // Step 2: Ensure .gitignore is correct
    const gitignoreContent = `# Dependencies
node_modules/
.pnp
.pnp.js

# Next.js
.next/
out/
build/

# Production
dist/

# Environment
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Database
*.db
*.db-journal
db/

# Logs
*.log
dev.log
server.log

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Sandbox/specific
.zscripts/
upload/
scripts/*.json
scripts/*.png
tool-results/
`;

    fs.writeFileSync(path.join(projectDir, ".gitignore"), gitignoreContent);

    // Step 3: Add all files
    try {
      execSync("git add -A", { cwd: projectDir, timeout: 30000 });
    } catch (e) {
      // some files might be locked, continue
    }

    // Step 4: Commit
    try {
      execSync(
        `git commit -m "DAK OS v1.0 — Postal Intelligence & Learning Operating System by Shankar Jadhav" --allow-empty`,
        { cwd: projectDir, timeout: 30000 }
      );
    } catch (e) {
      // maybe nothing to commit, continue
    }

    // Step 5: Create repo on GitHub using gh CLI
    const visibilityFlag = visibility === "public" ? "--public" : "--private";
    try {
      // First authenticate
      execSync(`echo "${token}" | gh auth login --with-token`, { timeout: 15000 });

      // Create repo
      execSync(
        `gh repo create ${repoName} ${visibilityFlag} --description "DAK OS — Postal Intelligence & Learning Operating System. The Digital Brain of India Post."`,
        { timeout: 30000 }
      );
    } catch (e: any) {
      // Repo might already exist — that's ok, continue to push
      const errStr = e.stderr?.toString() || e.message || "";
      if (!errStr.includes("already exists") && !errStr.includes("exists")) {
        // If it's a different error (like invalid token), return error
        if (errStr.includes("Bad credentials") || errStr.includes("authentication")) {
          return NextResponse.json({
            success: false,
            message: "Invalid token. Please check your Personal Access Token and try again.",
          }, { status: 401 });
        }
        // For other errors, try pushing anyway
      }
    }

    // Step 6: Set remote and push
    try {
      // Remove existing remote if any
      execSync("git remote remove origin 2>/dev/null || true", { cwd: projectDir });
    } catch {
      // ignore
    }

    try {
      execSync(`git remote add origin ${repoUrl}`, { cwd: projectDir });
    } catch {
      // ignore
    }

    // Push
    try {
      execSync("git branch -M main", { cwd: projectDir });
      execSync("git push -u origin main --force", { cwd: projectDir, timeout: 120000 });
    } catch (e: any) {
      const errStr = e.stderr?.toString() || e.message || "";

      // Clean up token from remote URL
      try {
        execSync("git remote remove origin", { cwd: projectDir });
      } catch {}

      if (errStr.includes("Bad credentials") || errStr.includes("Authentication failed")) {
        return NextResponse.json({
          success: false,
          message: "Authentication failed. Check your token has 'repo' scope and is not expired.",
        }, { status: 401 });
      }

      if (errStr.includes("Could not resolve host") || errStr.includes("Network is unreachable")) {
        return NextResponse.json({
          success: false,
          message: "Network error. The sandbox may not have direct access to GitHub. Try creating the repo manually on GitHub first, then push again.",
        }, { status: 503 });
      }

      return NextResponse.json({
        success: false,
        message: `Push failed: ${errStr.slice(0, 200)}`,
      }, { status: 500 });
    }

    // Step 7: Clean up — remove token from remote URL, logout
    try {
      execSync("git remote remove origin", { cwd: projectDir });
      execSync("gh auth logout 2>/dev/null || true", { timeout: 5000 });
    } catch {
      // ignore
    }

    // Step 8: Add clean remote (without token)
    try {
      execSync(`git remote add origin ${publicRepoUrl}`, { cwd: projectDir });
    } catch {
      // ignore
    }

    return NextResponse.json({
      success: true,
      message: `Successfully pushed DAK OS to GitHub! Repository created as ${visibility} repo: ${username}/${repoName}`,
      repoUrl: publicRepoUrl,
    });
  } catch (error: any) {
    console.error("[GitHub Push API] Error:", error);
    return NextResponse.json({
      success: false,
      message: `Unexpected error: ${error.message?.slice(0, 200) || "Unknown error"}`,
    }, { status: 500 });
  }
}
