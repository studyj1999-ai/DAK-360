"use client";

import { useState } from "react";
import { Github, Upload, CheckCircle2, AlertCircle, Loader2, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function GitHubPushPage() {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  const [repoName, setRepoName] = useState("dak-os");
  const [visibility, setVisibility] = useState<"private" | "public">("private");
  const [status, setStatus] = useState<"idle" | "pushing" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [repoUrl, setRepoUrl] = useState("");

  const handlePush = async () => {
    if (!token || !username) {
      setStatus("error");
      setMessage("Please enter both your GitHub username and personal access token.");
      return;
    }

    setStatus("pushing");
    setMessage("Authenticating with GitHub...");

    try {
      const res = await fetch("/api/github-push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, username, repoName, visibility }),
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage(data.message);
        setRepoUrl(data.repoUrl);
        // Clear token from state immediately
        setToken("");
      } else {
        setStatus("error");
        setMessage(data.message || "Failed to push to GitHub.");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl dak-gradient flex items-center justify-center shadow-lg shadow-primary/30">
          <Github className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">Push to GitHub</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Upload your entire project to GitHub — directly from your phone
          </p>
        </div>
      </header>

      {/* Security notice */}
      <Card className="p-3 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900">
        <div className="flex items-start gap-2">
          <Lock className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-green-800 dark:text-green-200">
            <strong>100% Secure:</strong> Your token is used once to push code, then immediately
            discarded. It is <strong>NOT stored</strong> anywhere and <strong>NOT sent through chat logs</strong>.
            After pushing, delete the token from GitHub settings.
          </div>
        </div>
      </Card>

      {status === "success" ? (
        <Card className="p-6 text-center space-y-4">
          <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto" />
          <h2 className="text-xl font-bold text-green-700 dark:text-green-300">
            Successfully Pushed!
          </h2>
          <p className="text-sm text-muted-foreground">{message}</p>
          {repoUrl && (
            <div className="space-y-3">
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm"
              >
                <Github className="h-4 w-4" />
                Open Your Repository
              </a>
              <div className="p-3 rounded-md bg-muted/30 border border-border">
                <Label className="text-xs">Repository URL</Label>
                <p className="text-xs font-mono mt-1 break-all">{repoUrl}</p>
              </div>
            </div>
          )}
          <div className="p-3 rounded-md bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 text-left">
            <p className="text-xs text-amber-800 dark:text-amber-200">
              <strong>Important:</strong> Go to GitHub Settings → Developer settings → Personal access tokens
              and <strong>delete</strong> the token you just used. It's no longer needed.
            </p>
          </div>
        </Card>
      ) : (
        <Card className="p-4 space-y-4">
          {/* Step 1: Instructions */}
          <div className="space-y-2">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Badge variant="outline" className="text-[10px]">Step 1</Badge>
              Create a Personal Access Token
            </h3>
            <div className="p-3 rounded-md bg-muted/30 border border-border text-xs space-y-1.5">
              <p>1. Go to <a href="https://github.com/settings/tokens/new" target="_blank" rel="noopener noreferrer" className="text-primary underline">github.com/settings/tokens/new</a></p>
              <p>2. Note: type <code className="bg-muted px-1 rounded">DAK OS</code></p>
              <p>3. Expiration: select <strong>30 days</strong></p>
              <p>4. Scopes: check <strong>✅ repo</strong> (all sub-items)</p>
              <p>5. Click <strong>Generate token</strong> → copy it</p>
            </div>
          </div>

          {/* Step 2: Form */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Badge variant="outline" className="text-[10px]">Step 2</Badge>
              Enter your details
            </h3>

            <div>
              <Label className="text-xs">GitHub Username</Label>
              <Input
                type="text"
                placeholder="e.g., shankarjadhav"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 h-10"
                autoComplete="off"
              />
            </div>

            <div>
              <Label className="text-xs">Repository Name</Label>
              <Input
                type="text"
                placeholder="dak-os"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                className="mt-1 h-10"
              />
            </div>

            <div>
              <Label className="text-xs">Visibility</Label>
              <div className="flex gap-2 mt-1">
                <Button
                  variant={visibility === "private" ? "default" : "outline"}
                  size="sm"
                  className="flex-1 h-9"
                  onClick={() => setVisibility("private")}
                >
                  <Lock className="h-3.5 w-3.5 mr-1.5" />
                  Private
                </Button>
                <Button
                  variant={visibility === "public" ? "default" : "outline"}
                  size="sm"
                  className="flex-1 h-9"
                  onClick={() => setVisibility("public")}
                >
                  <Github className="h-3.5 w-3.5 mr-1.5" />
                  Public
                </Button>
              </div>
            </div>

            <div>
              <Label className="text-xs">Personal Access Token (ghp_...)</Label>
              <Input
                type="password"
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="mt-1 h-10 font-mono text-sm"
                autoComplete="off"
              />
              <p className="text-[10px] text-muted-foreground mt-1">
                🔒 Token is used once and immediately discarded. Never stored.
              </p>
            </div>
          </div>

          {/* Push button */}
          <Button
            className="w-full"
            size="lg"
            onClick={handlePush}
            disabled={status === "pushing" || !token || !username}
          >
            {status === "pushing" ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Pushing to GitHub...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Push to GitHub
              </>
            )}
          </Button>

          {status === "error" && (
            <div className="p-3 rounded-md bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-red-700 dark:text-red-300">{message}</p>
            </div>
          )}

          {status === "pushing" && (
            <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
              <p className="text-xs text-blue-700 dark:text-blue-300">{message}</p>
            </div>
          )}
        </Card>
      )}

      {/* What gets pushed */}
      <Card className="p-3 bg-muted/30">
        <h3 className="font-bold text-xs mb-2">What will be uploaded:</h3>
        <div className="grid grid-cols-2 gap-1.5 text-[10px]">
          {[
            "60 PYQ questions with AI scores",
            "8 exam definitions with syllabus",
            "12 postal products with details",
            "15 claim procedures",
            "30 flashcards",
            "20 study tips",
            "4 study materials (112K chars)",
            "58 knowledge graph nodes",
            "46 quarters of historical rates",
            "18 React components",
            "21 Prisma models",
            "6 API routes",
            "26,000+ lines of code",
            "Professional README.md",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-1">
              <CheckCircle2 className="h-2.5 w-2.5 text-green-600 flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
