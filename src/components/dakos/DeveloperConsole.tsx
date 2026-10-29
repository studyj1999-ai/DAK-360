"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Lock,
  Github,
  Upload,
  Database,
  Activity,
  Settings as SettingsIcon,
  Wrench,
  Sparkles,
  RefreshCw,
  Bot,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Search,
  Eye,
  EyeOff,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BackBar from "./BackBar";

type DevTab =
  | "github"
  | "knowledge"
  | "vector"
  | "providers"
  | "api"
  | "diagnostics"
  | "feature"
  | "ai-discussion"
  | "reindex";

const AdminTokenContext = createContext("");

function adminHeaders(token: string, json = false): Record<string, string> {
  return json
    ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }
    : { Authorization: `Bearer ${token}` };
}

interface Props {
  onClose?: () => void;
}

export default function DeveloperConsole({ onClose }: Props) {
  // Token stored in sessionStorage — password NEVER stored client-side
  const [authToken, setAuthToken] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem("dakos-admin-token");
    } catch {
      return null;
    }
  });
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 2FA state
  const [authStep, setAuthStep] = useState<"password" | "otp">("password");
  const [otp, setOtp] = useState("");
  const [contactInfo, setContactInfo] = useState<{ mobile: string; email: string; emailSent?: boolean; smsSent?: boolean; gatewayWarning?: string } | null>(null);
  const [deliveryStatus, setDeliveryStatus] = useState<{ emailSent: boolean; smsSent: boolean; warning?: string } | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);

  const authed = !!authToken;

  // Start cooldown timer for OTP resend
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  // Step 1: Password verification → server generates OTP
  const submitPassword = async () => {
    if (!password) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step: "password", password }),
      });
      const data = await res.json();
      if (data.status === "success" && data.step === "otp") {
        setAuthStep("otp");
        setContactInfo(data.contact);
        setDeliveryStatus({
          emailSent: data.delivery?.emailSent || false,
          smsSent: data.delivery?.smsSent || false,
          warning: data.gatewayWarning,
        });
        setPassword(""); // Clear password immediately
        setResendCooldown(30); // 30-second cooldown
      } else {
        setError(data.error || "Authentication failed.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: OTP verification → server returns token
  const submitOtp = async () => {
    if (!otp || otp.length !== 6) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step: "otp", otp }),
      });
      const data = await res.json();
      if (data.status === "success" && data.token) {
        setAuthToken(data.token);
        setOtp("");
        setAuthStep("password");
        setContactInfo(null); setDeliveryStatus(null);
        
        try {
          sessionStorage.setItem("dakos-admin-token", data.token);
        } catch {}
      } else {
        setError(data.error || "OTP verification failed.");
        setOtp("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const resendOtp = async () => {
    if (resendCooldown > 0) return;
    setLoading(true);
    setError("");
    try {
      // Need to re-enter password to resend
      setAuthStep("password");
      setOtp("");
      setContactInfo(null); setDeliveryStatus(null);
      
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setAuthToken(null);
    setPassword("");
    setOtp("");
    setAuthStep("password");
    setContactInfo(null); setDeliveryStatus(null);
    
    try {
      sessionStorage.removeItem("dakos-admin-token");
    } catch {}
  };

  if (!authed) {
    return (
      <div className="space-y-3">
        {/* Sticky back row — the console hides from the sidebar (opened from
            Settings), so the way back stays pinned and one tap away. */}
        {onClose && <BackBar onBack={onClose} label="Settings" />}

        <div className="max-w-md mx-auto mt-6">
        <Card className="p-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg dak-gradient flex items-center justify-center shadow-md">
              <Lock className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-base">
                {authStep === "password" ? "Admin Login" : "2FA Verification"}
              </h2>
              <p className="text-[10px] text-muted-foreground">
                {authStep === "password"
                  ? "Step 1 of 2: Enter your password"
                  : "Step 2 of 2: Enter the OTP sent to your mobile & email"}
              </p>
            </div>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-4">
            <div className={`flex-1 h-1 rounded-full ${authStep === "password" || authStep === "otp" ? "bg-primary" : "bg-muted"}`} />
            <div className={`flex-1 h-1 rounded-full ${authStep === "otp" ? "bg-primary" : "bg-muted"}`} />
          </div>

          <div className="space-y-3">
            {/* ─── STEP 1: PASSWORD ─── */}
            {authStep === "password" && (
              <>
                <div>
                  <Label className="text-xs">Admin Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter admin password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && !loading && submitPassword()}
                      className="pr-10"
                      disabled={loading}
                    />
                    <button
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                      type="button"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                {error && (
                  <div className="p-2 rounded-md bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                    {error}
                  </div>
                )}
                <Button className="w-full" onClick={submitPassword} disabled={!password || loading}>
                  {loading ? (
                    <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Verifying...</>
                  ) : (
                    <><Shield className="h-4 w-4 mr-1.5" /> Continue to OTP</>
                  )}
                </Button>
                <p className="text-[10px] text-muted-foreground text-center">
                  Password verified server-side (SHA-256). After password, an OTP will be sent
                  to your registered mobile and email for 2FA.
                </p>
              </>
            )}

            {/* ─── STEP 2: OTP ─── */}
            {authStep === "otp" && contactInfo && (
              <>
                <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                  <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">
                    OTP sent to:
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Mobile: {contactInfo.mobile}<br />
                    Email: {contactInfo.email}
                  </p>
                  {deliveryStatus && (
                    <div className="mt-2 space-y-0.5">
                      <div className="flex items-center gap-1.5 text-[10px]">
                        {deliveryStatus.emailSent ? (
                          <><CheckCircle2 className="h-3 w-3 text-green-600" /> <span className="text-green-600">Email delivered</span></>
                        ) : (
                          <><AlertCircle className="h-3 w-3 text-amber-600" /> <span className="text-amber-600">Email not configured</span></>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px]">
                        {deliveryStatus.smsSent ? (
                          <><CheckCircle2 className="h-3 w-3 text-green-600" /> <span className="text-green-600">SMS delivered</span></>
                        ) : (
                          <><AlertCircle className="h-3 w-3 text-amber-600" /> <span className="text-amber-600">SMS not configured</span></>
                        )}
                      </div>
                      {deliveryStatus.warning && (
                        <p className="text-[9px] text-amber-600 mt-1">
                          {deliveryStatus.warning}
                        </p>
                      )}
                    </div>
                  )}
                </div>
                <div>
                  <Label className="text-xs">Enter 6-digit OTP</Label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
                    onKeyDown={(e) => e.key === "Enter" && !loading && otp.length === 6 && submitOtp()}
                    className="text-center text-2xl tracking-[0.5em] font-bold"
                    maxLength={6}
                    disabled={loading}
                  />
                </div>
                {error && (
                  <div className="p-2 rounded-md bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                    {error}
                  </div>
                )}
                <Button className="w-full" onClick={submitOtp} disabled={otp.length !== 6 || loading}>
                  {loading ? (
                    <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Verifying OTP...</>
                  ) : (
                    <><Shield className="h-4 w-4 mr-1.5" /> Verify & Login</>
                  )}
                </Button>
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => { setAuthStep("password"); setOtp(""); setError(""); setContactInfo(null); setDeliveryStatus(null);  }}
                    className="text-[10px] text-muted-foreground hover:text-foreground"
                  >
                    ← Back to password
                  </button>
                  <p className="text-[10px] text-muted-foreground">
                    OTP expires in 5 min
                  </p>
                </div>
              </>
            )}
          </div>
        </Card>
        </div>
      </div>
    );
  }

  return <ConsoleBody authToken={authToken ?? ""} onLogout={logout} onClose={onClose} />;
}

// ============================================================================
// CONSOLE BODY — shown after admin login
// ============================================================================

function ConsoleBody({ authToken, onLogout, onClose }: { authToken: string; onLogout: () => void; onClose?: () => void }) {
  const [tab, setTab] = useState<DevTab>("github");

  const TABS: Array<{ id: DevTab; label: string; icon: any }> = [
    { id: "github", label: "GitHub Sync", icon: Github },
    { id: "knowledge", label: "Knowledge Upload", icon: Upload },
    { id: "vector", label: "Vector DB Status", icon: Database },
    { id: "providers", label: "Provider Health", icon: Activity },
    { id: "api", label: "API Configuration", icon: SettingsIcon },
    { id: "diagnostics", label: "System Diagnostics", icon: Wrench },
    { id: "feature", label: "Feature Builder", icon: Sparkles },
    { id: "ai-discussion", label: "AI Discussion", icon: Bot },
    { id: "reindex", label: "Knowledge Reindexing", icon: Database },
  ];

  return (
    <div className="space-y-3">
      {/* Sticky back row — pinned so the way back to Settings stays one tap
          away anywhere in the console (the header below scrolls away). */}
      {onClose && <BackBar onBack={onClose} label="Settings" />}

      {/* Header */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-md">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Developer Console</h1>
            <p className="text-[10px] text-muted-foreground">
              Admin-only · GitHub sync · Knowledge ingestion · System health · Feature builder
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[9px] py-0 border-green-400 text-green-600">
            <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" /> Admin Authenticated
          </Badge>
          <Button size="sm" variant="ghost" onClick={onLogout}>
            Logout
          </Button>
          {onClose && (
            <Button size="sm" variant="ghost" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      </div>

      {/* Tab nav */}
      <div className="dak-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`dak-tab ${
                tab === t.id ? "dak-tab-active" : ""
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      <AdminTokenContext.Provider value={authToken}>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
        >
          {tab === "github" && <GitHubSyncPanel />}
          {tab === "knowledge" && <KnowledgeUploadPanel />}
          {tab === "vector" && <VectorDBPanel />}
          {tab === "providers" && <ProviderHealthPanel />}
          {tab === "api" && <APIConfigPanel />}
          {tab === "diagnostics" && <DiagnosticsPanel />}
          {tab === "feature" && <FeatureBuilderPanel />}
          {tab === "ai-discussion" && <AIDiscussionPanel />}
          {tab === "reindex" && <ReindexPanel />}
        </motion.div>
      </AnimatePresence>
      </AdminTokenContext.Provider>
    </div>
  );
}

// ============================================================================
// PANEL: GitHub Sync
// ============================================================================

function GitHubSyncPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("studyj1999-ai");
  const [repo, setRepo] = useState("POSTAL-AI");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const push = async () => {
    if (!token || !username || !repo) {
      setStatus("Please enter token, username, and repo name.");
      return;
    }
    setLoading(true);
    setStatus("Pushing to GitHub...");
    try {
      const res = await fetch("/api/github-push", {
        method: "POST",
        headers: adminHeaders(adminToken, true),
        body: JSON.stringify({ token, username, repoName: repo, visibility: "private" }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus(`Successfully pushed to https://github.com/${username}/${repo}`);
        setToken(""); // Clear token immediately
      } else {
        setStatus(`Error: ${data.error || "Push failed"}`);
      }
    } catch (err: unknown) {
      setStatus(`Error: ${err instanceof Error ? err.message : "Push failed"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Github className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Push to GitHub</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Push the current DAK 360 codebase to your GitHub repository. Token is used once and immediately cleared.
      </p>
      <div className="space-y-3">
        <div>
          <Label className="text-xs">GitHub Username</Label>
          <Input value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label className="text-xs">Repository Name</Label>
          <Input value={repo} onChange={(e) => setRepo(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label className="text-xs">Personal Access Token (PAT)</Label>
          <Input
            type="password"
            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="mt-1"
          />
          <p className="text-[10px] text-muted-foreground mt-1">
            Create at github.com/settings/tokens/new with "repo" scope
          </p>
        </div>
        <Button className="w-full" onClick={push} disabled={loading}>
          {loading ? <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Pushing...</> : <><Github className="h-4 w-4 mr-1.5" /> Push to GitHub</>}
        </Button>
        {status && (
          <div className={`p-2 rounded-md text-xs border ${status.startsWith("Error") ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300" : "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900 text-green-700 dark:text-green-300"}`}>
            {status}
          </div>
        )}
        <div className="text-[10px] text-muted-foreground p-2 rounded-md bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
          <strong>Security:</strong> After pushing, go to GitHub Settings → Developer settings → Personal access tokens and DELETE the token. It's no longer needed.
        </div>
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: Knowledge Upload (PDF Ingestion)
// ============================================================================

function KnowledgeUploadPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [category, setCategory] = useState("manuals");
  const [extractedText, setExtractedText] = useState("");
  const [filename, setFilename] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [docs, setDocs] = useState<any[]>([]);

  const categories = [
    "postal-guides", "manuals", "circulars", "rules", "examinations",
    "operations", "business", "finder-tools", "analytics", "knowledge-graph",
  ];

  const loadDocs = useCallback(async () => {
    try {
      const res = await fetch("/api/knowledge/ingest?action=list", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      if (data.status === "success") setDocs(data.data);
    } catch {}
  }, [adminToken]);

  // Load docs on mount (async IIFE to avoid setState-in-effect warning)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/knowledge/ingest?action=list", { headers: adminHeaders(adminToken) });
        const data = await res.json();
        if (mounted && data.status === "success") setDocs(data.data);
      } catch {}
    })();
    return () => { mounted = false; };
  }, [adminToken]);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFilename(file.name);
    setStatus(`Extracting text from ${file.name}...`);

    // Use pdf.js to extract text client-side (PDFs only)
    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      try {
        const arrayBuffer = await file.arrayBuffer();
        // Dynamic import of pdfjs-dist (worker runs in browser)
        const pdfjs = await import("pdfjs-dist/build/pdf.mjs");
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
        let text = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const pageText = content.items.map((item: any) => item.str).join(" ");
          text += `\n=== PAGE ${i} ===\n${pageText}\n`;
        }
        setExtractedText(text);
        setStatus(`Extracted ${text.length.toLocaleString()} characters from ${pdf.numPages} pages`);
      } catch (err: unknown) {
        setStatus(`PDF extraction failed: ${err instanceof Error ? err.message : "unknown error"}. For scanned PDFs, manual text paste is required.`);
      }
    } else {
      // Plain text file
      const text = await file.text();
      setExtractedText(text);
      setStatus(`Loaded ${text.length.toLocaleString()} characters`);
    }
  };

  const upload = async () => {
    if (!extractedText || !filename) {
      setStatus("Please select a file first");
      return;
    }
    setLoading(true);
    setStatus("Uploading to knowledge layer...");
    try {
      const res = await fetch("/api/knowledge/ingest", {
        method: "POST",
        headers: adminHeaders(adminToken, true),
        body: JSON.stringify({
          action: "upload",
          category,
          filename,
          content: extractedText,
          source: "Developer Console upload",
        }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setStatus(`Successfully ingested ${data.data.chunkCount} chunks into ${category}/`);
        setExtractedText("");
        setFilename("");
        loadDocs();
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch (err: unknown) {
      setStatus(`Error: ${err instanceof Error ? err.message : "upload failed"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Upload className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">Upload PDF to Knowledge Layer</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Upload postal PDFs (manuals, circulars, guides). System extracts text, chunks it, generates embeddings, and adds to the centralized knowledge layer. Knowledge is shared across all modes + DAK AI.
        </p>
        <div className="space-y-3">
          <div>
            <Label className="text-xs">Category</Label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full mt-1 px-2 py-1.5 rounded-md border border-border bg-background text-sm"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <Label className="text-xs">PDF or Text File</Label>
            <input
              type="file"
              accept=".pdf,.txt,.md"
              onChange={handleFile}
              className="w-full mt-1 text-xs file:mr-2 file:px-3 file:py-1.5 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
            {filename && <p className="text-[10px] text-muted-foreground mt-1">Selected: {filename}</p>}
          </div>
          <div>
            <Label className="text-xs">Extracted Text Preview ({extractedText.length.toLocaleString()} chars)</Label>
            <textarea
              value={extractedText.slice(0, 2000) + (extractedText.length > 2000 ? "..." : "")}
              readOnly
              className="w-full mt-1 h-24 p-2 text-[10px] font-mono rounded-md border border-border bg-muted/30 resize-none"
              placeholder="Extracted text will appear here..."
            />
          </div>
          <Button className="w-full" onClick={upload} disabled={loading || !extractedText}>
            {loading ? <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Ingesting...</> : <><Upload className="h-4 w-4 mr-1.5" /> Ingest to Knowledge Layer</>}
          </Button>
          {status && (
            <div className="p-2 rounded-md text-xs border bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
              {status}
            </div>
          )}
        </div>
      </Card>

      {/* Existing documents */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-primary" />
            <h3 className="font-bold text-sm">Knowledge Index ({docs.length} docs)</h3>
          </div>
          <Button size="sm" variant="ghost" onClick={loadDocs}>
            <RefreshCw className="h-3 w-3 mr-1" /> Refresh
          </Button>
        </div>
        {docs.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-4">No documents ingested yet. Upload a PDF above.</p>
        ) : (
          <div className="space-y-1.5 max-h-64 overflow-y-auto dak-scroll">
            {docs.map((doc) => (
              <div key={doc.id} className="p-2 rounded-md border border-border bg-card text-xs">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{doc.filename}</div>
                    <div className="text-[10px] text-muted-foreground">
                      {doc.category} · {doc.chunkCount} chunks · {(doc.size / 1024).toFixed(1)} KB
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[9px] py-0 flex-shrink-0">
                    {new Date(doc.uploadedAt).toLocaleDateString()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

// ============================================================================
// PANEL: Vector DB Status
// ============================================================================

function VectorDBPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/knowledge/ingest?action=status", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      if (data.status === "success") setStats(data.data);
    } catch {}
    setLoading(false);
  }, [adminToken]);

  // Use async IIFE to avoid setState-in-effect warning
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/knowledge/ingest?action=status", { headers: adminHeaders(adminToken) });
        const data = await res.json();
        if (mounted && data.status === "success") {
          setStats(data.data);
          setLoading(false);
        }
      } catch {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [adminToken]);

  if (loading) return <div className="p-6 text-center text-xs text-muted-foreground">Loading vector DB status...</div>;
  if (!stats) return <div className="p-6 text-center text-xs text-muted-foreground">Failed to load</div>;

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">Vector DB Status</h3>
        </div>
        <Button size="sm" variant="ghost" onClick={load}>
          <RefreshCw className="h-3 w-3 mr-1" /> Refresh
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        <div className="p-2 rounded-md bg-muted/30 text-center">
          <div className="text-lg font-bold">{stats.totalDocuments}</div>
          <div className="text-[9px] uppercase text-muted-foreground">Documents</div>
        </div>
        <div className="p-2 rounded-md bg-muted/30 text-center">
          <div className="text-lg font-bold">{stats.totalChunks}</div>
          <div className="text-[9px] uppercase text-muted-foreground">Chunks</div>
        </div>
        <div className="p-2 rounded-md bg-muted/30 text-center">
          <div className="text-lg font-bold">{Object.keys(stats.categories).length}</div>
          <div className="text-[9px] uppercase text-muted-foreground">Categories</div>
        </div>
        <div className="p-2 rounded-md bg-muted/30 text-center">
          <div className="text-lg font-bold">{stats.version}</div>
          <div className="text-[9px] uppercase text-muted-foreground">Schema Version</div>
        </div>
      </div>
      <div className="space-y-1.5">
        {Object.entries(stats.categories).map(([cat, info]: any) => (
          <div key={cat} className="flex items-center justify-between p-2 rounded-md border border-border text-xs">
            <div>
              <div className="font-mono font-semibold">{cat}</div>
              <div className="text-[10px] text-muted-foreground">{info.description}</div>
            </div>
            <Badge variant={info.count > 0 ? "default" : "outline"} className="text-[10px] py-0">
              {info.count} docs
            </Badge>
          </div>
        ))}
      </div>
      <div className="text-[10px] text-muted-foreground mt-3">
        Last updated: {new Date(stats.lastUpdated).toLocaleString()}
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: Provider Health
// ============================================================================

function ProviderHealthPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [providers, setProviders] = useState<{ name: string; status: string; desc: string; latency: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const results: { name: string; status: string; desc: string; latency: string }[] = [];

      // Check every AI provider key configuration (no token cost)
      try {
        const start = Date.now();
        const res = await fetch("/api/ai-status");
        const data = await res.json().catch(() => null);
        const latency = `${Date.now() - start}ms`;
        const list: Array<{ id: string; name: string; tier: string; envName: string; configured: boolean; model: string; signupUrl: string }> =
          Array.isArray(data?.providers) ? data.providers : [];
        if (list.length > 0) {
          for (const p of list) {
            results.push(
              p.configured
                ? { name: `${p.name} key`, status: "active", desc: `${p.tier === "free" ? "FREE tier" : "Paid tier"} · ${p.envName} is set · models ${p.model}`, latency }
                : { name: `${p.name} key`, status: "external", desc: `Not set · get a${p.tier === "free" ? " FREE" : ""} key at ${p.signupUrl} → Vercel env ${p.envName} → redeploy`, latency }
            );
          }
        } else {
          results.push({ name: "AI provider keys", status: "error", desc: "Could not read /api/ai-status", latency });
        }
      } catch {
        results.push({ name: "AI provider keys", status: "error", desc: "Could not read /api/ai-status", latency: "timeout" });
      }

      // Check which AI layer actually answers a live query
      try {
        const start = Date.now();
        const res = await fetch("/api/study-assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: "hi", role: "ASPIRANT" }),
        });
        const latency = `${Date.now() - start}ms`;
        const data = await res.json().catch(() => null);
        const provider = data?.aiProvider;
        if (provider === "zai") {
          results.push({ name: "DAK AI live reply", status: "active", desc: "Answered by GLM (Z.ai key) — primary layer working", latency });
        } else if (provider === "gemini") {
          results.push({ name: "DAK AI live reply", status: "active", desc: "Answered by Gemini (FREE Google key) — free layer working", latency });
        } else if (provider === "groq") {
          results.push({ name: "DAK AI live reply", status: "active", desc: "Answered by Groq (FREE key) — free layer working", latency });
        } else if (provider === "openrouter") {
          results.push({ name: "DAK AI live reply", status: "external", desc: "Answered by OpenRouter free models — backup layer", latency });
        } else if (provider === "none") {
          results.push({ name: "DAK AI live reply", status: "error", desc: "No AI layer answered — knowledge bank fallback only. Add a FREE key (Gemini/Groq) to activate AI replies.", latency });
        } else {
          results.push({ name: "DAK AI live reply", status: res.ok ? "active" : "error", desc: "AI chat endpoint", latency });
        }
      } catch {
        results.push({ name: "DAK AI live reply", status: "error", desc: "AI chat endpoint unreachable", latency: "timeout" });
      }

      // Check Knowledge Layer
      try {
        const start = Date.now();
        const res = await fetch("/api/knowledge/ingest?action=status", { headers: adminHeaders(adminToken) });
        const latency = `${Date.now() - start}ms`;
        results.push({ name: "Knowledge Layer (local)", status: res.ok ? "active" : "error", desc: "Vector search", latency });
      } catch {
        results.push({ name: "Knowledge Layer (local)", status: "error", desc: "Vector search", latency: "timeout" });
      }

      // Check Knowledge Query
      try {
        const start = Date.now();
        const res = await fetch("/api/knowledge/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: "test", maxResults: 1 }),
        });
        const latency = `${Date.now() - start}ms`;
        results.push({ name: "Knowledge Search API", status: res.ok ? "active" : "error", desc: "Semantic search", latency });
      } catch {
        results.push({ name: "Knowledge Search API", status: "error", desc: "Semantic search", latency: "timeout" });
      }

      // Check Advisory API
      try {
        const start = Date.now();
        const res = await fetch("/api/advisory/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile: {}, recommendations: [] }),
        });
        const latency = `${Date.now() - start}ms`;
        results.push({ name: "Advisory API", status: res.ok ? "active" : "error", desc: "Scheme recommendation", latency });
      } catch {
        results.push({ name: "Advisory API", status: "error", desc: "Scheme recommendation", latency: "timeout" });
      }

      // External services
      results.push({ name: "India Post Website", status: "external", desc: "indiapost.gov.in — external link", latency: "varies" });
      results.push({ name: "CPGRAMS Portal", status: "external", desc: "pgportal.gov.in — external link", latency: "varies" });

      if (mounted) {
        setProviders(results);
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [adminToken]);

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Activity className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">AI Provider Health</h3>
      </div>
      <div className="space-y-2">
        {loading && <p className="text-xs text-muted-foreground text-center py-4">Checking providers...</p>}
        {!loading && providers.map((p) => (
          <div key={p.name} className="p-2 rounded-md border border-border">
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <span className="font-semibold text-xs">{p.name}</span>
              <Badge
                variant="outline"
                className={`text-[9px] py-0 ${
                  p.status === "active"
                    ? "border-green-400 text-green-600"
                    : p.status === "external"
                    ? "border-blue-400 text-blue-600"
                    : "border-red-400 text-red-600"
                }`}
              >
                {p.status === "active" && <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" />}
                {p.status === "external" && <AlertCircle className="h-2.5 w-2.5 mr-0.5" />}
                {p.status}
              </Badge>
            </div>
            <div className="text-[10px] text-muted-foreground">{p.desc}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">Latency: {p.latency}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 p-2 rounded-md bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 text-[10px] text-muted-foreground">
        <strong>DAK AI Fallback Chain:</strong> GLM (Z.ai) → Gemini (FREE) → Groq (FREE) → OpenRouter (FREE) → Knowledge Bank. Never returns "Provider Error" — always falls back. Get a FREE key at https://aistudio.google.com/apikey and add GEMINI_API_KEY on Vercel to activate the AI layers.
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: API Configuration
// ============================================================================

function APIConfigPanel() {
  const endpoints = [
    { method: "GET", path: "/api/ai-status", desc: "AI provider key status (?ping=true live-tests every configured key)" },
    { method: "POST", path: "/api/study-assistant", desc: "DAK AI chat (GLM + RAG)" },
    { method: "POST", path: "/api/advisory/recommend", desc: "Scheme recommendation AI explanation" },
    { method: "POST", path: "/api/knowledge/ingest", desc: "PDF ingestion + chunking + embeddings" },
    { method: "POST", path: "/api/knowledge/query", desc: "Knowledge layer semantic search" },
    { method: "POST", path: "/api/github-push", desc: "Push codebase to GitHub" },
    { method: "POST", path: "/api/admin/auth", desc: "Admin 2FA login (password + OTP)" },
    { method: "GET", path: "/api/admin/verify", desc: "Admin token verification" },
    { method: "GET", path: "/api/official-orders", desc: "Live India Post Orders & Notices feed (30-min cache)" },
    { method: "GET", path: "/api/pincode", desc: "Post-office lookup by PIN or name (native, 24-h cache)" },
    { method: "GET", path: "/api/geocode", desc: "Place → coordinates for the post-office map (Nominatim)" },
  ];

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <SettingsIcon className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">API Configuration</h3>
      </div>
      <div className="space-y-1.5">
        {endpoints.map((e) => (
          <div key={e.path} className="p-2 rounded-md border border-border text-xs">
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={`text-[9px] py-0 font-mono ${
                  e.method === "GET"
                    ? "border-blue-400 text-blue-600"
                    : "border-green-400 text-green-600"
                }`}
              >
                {e.method}
              </Badge>
              <code className="font-mono text-[11px]">{e.path}</code>
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">{e.desc}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: System Diagnostics
// ============================================================================

function DiagnosticsPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [checks, setChecks] = useState<{ name: string; status: string; detail: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const results: { name: string; status: string; detail: string }[] = [];

      // Check 1: Server responding
      try {
        const res = await fetch("/api/knowledge/ingest?action=status", { headers: adminHeaders(adminToken) });
        results.push({ name: "Server", status: res.ok ? "pass" : "fail", detail: res.ok ? `HTTP ${res.status}` : `HTTP ${res.status}` });
      } catch {
        results.push({ name: "Server", status: "fail", detail: "Not responding" });
      }

      // Check 2: Knowledge layer
      try {
        const res = await fetch("/api/knowledge/ingest?action=status", { headers: adminHeaders(adminToken) });
        const data = await res.json();
        results.push({ name: "Knowledge Layer", status: "pass", detail: `${data.data?.totalDocuments || 0} docs, ${data.data?.totalChunks || 0} chunks` });
      } catch {
        results.push({ name: "Knowledge Layer", status: "fail", detail: "Not accessible" });
      }

      // Check 3: DAK AI (study-assistant)
      try {
        const res = await fetch("/api/study-assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: "health check", role: "ASPIRANT" }),
        });
        results.push({ name: "DAK AI (GLM-4)", status: res.ok ? "pass" : "fail", detail: res.ok ? "Responding" : `HTTP ${res.status}` });
      } catch {
        results.push({ name: "DAK AI (GLM-4)", status: "fail", detail: "Not responding" });
      }

      // Check 4: Admin auth
      try {
        const res = await fetch("/api/admin/verify");
        const ok = res.status === 401 || res.ok; // 401 = endpoint alive, token simply absent
        results.push({ name: "Admin Auth API", status: ok ? "pass" : "fail", detail: ok ? `Endpoint active (HTTP ${res.status})` : `HTTP ${res.status}` });
      } catch {
        results.push({ name: "Admin Auth API", status: "fail", detail: "Not accessible" });
      }

      // Check 5: Knowledge Query
      try {
        const res = await fetch("/api/knowledge/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: "test", maxResults: 1 }),
        });
        results.push({ name: "Knowledge Search", status: res.ok ? "pass" : "fail", detail: res.ok ? "Search active" : `HTTP ${res.status}` });
      } catch {
        results.push({ name: "Knowledge Search", status: "fail", detail: "Not accessible" });
      }

      // Check 6: Advisory API
      try {
        const res = await fetch("/api/advisory/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile: {}, recommendations: [] }),
        });
        results.push({ name: "Advisory API", status: res.ok ? "pass" : "fail", detail: res.ok ? "Endpoint active" : `HTTP ${res.status}` });
      } catch {
        results.push({ name: "Advisory API", status: "fail", detail: "Not accessible" });
      }

      // Check 7: PWA manifest (real fetch)
      try {
        const res = await fetch("/manifest.json");
        results.push({ name: "PWA Manifest", status: res.ok ? "pass" : "fail", detail: res.ok ? "manifest.json served" : `HTTP ${res.status}` });
      } catch {
        results.push({ name: "PWA Manifest", status: "fail", detail: "Not served" });
      }

      if (mounted) {
        setChecks(results);
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [adminToken]);

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Wrench className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">System Diagnostics</h3>
      </div>
      <div className="space-y-1.5">
        {loading && <p className="text-xs text-muted-foreground text-center py-4">Running diagnostics...</p>}
        {!loading && checks.map((c) => (
          <div key={c.name} className="flex items-center justify-between p-2 rounded-md border border-border">
            <div>
              <div className="font-semibold text-xs">{c.name}</div>
              <div className="text-[10px] text-muted-foreground">{c.detail}</div>
            </div>
            <Badge variant="outline" className={`text-[9px] py-0 ${c.status === "pass" ? "border-green-400 text-green-600" : "border-red-400 text-red-600"}`}>
              {c.status === "pass" ? <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" /> : <AlertCircle className="h-2.5 w-2.5 mr-0.5" />} {c.status}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: Feature Builder (AI-assisted)
// ============================================================================

function FeatureBuilderPanel() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse("");
    try {
      const res = await fetch("/api/study-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `You are a feature builder AI. Generate a feature specification for the following request: ${prompt}. Respond with: 1) Feature name, 2) User stories, 3) Data model, 4) API endpoints needed, 5) UI components needed, 6) Integration points. Keep it concise.`,
          role: "ADMINISTRATOR",
        }),
      });
      const data = await res.json();
      setResponse(data.reply || "No response");
    } catch (err: unknown) {
      setResponse(`Error: ${err instanceof Error ? err.message : "generation failed"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Feature Builder (AI-Assisted)</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Describe a feature you want to add to DAK 360. AI will generate a specification you can hand to a developer.
      </p>
      <div className="space-y-3">
        <textarea
          placeholder="e.g. Add a feature to track daily postal transactions with revenue analytics..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full h-24 p-2 text-xs rounded-md border border-border bg-background resize-none"
        />
        <Button className="w-full" onClick={generate} disabled={loading || !prompt.trim()}>
          {loading ? <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Generating spec...</> : <><Sparkles className="h-4 w-4 mr-1.5" /> Generate Feature Spec</>}
        </Button>
        {response && (
          <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
            <pre className="text-xs whitespace-pre-wrap font-sans">{response}</pre>
          </div>
        )}
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: AI Discussion Console
// ============================================================================

function AIDiscussionPanel() {
  const [messages, setMessages] = useState<Array<{ role: "user" | "ai"; content: string }>>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages([...messages, { role: "user", content: userMsg }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/study-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Developer console discussion: ${userMsg}`,
          role: "ADMINISTRATOR",
        }),
      });
      const data = await res.json();
      setMessages([...messages, { role: "user", content: userMsg }, { role: "ai", content: data.reply || "No response" }]);
    } catch {
      setMessages([...messages, { role: "user", content: userMsg }, { role: "ai", content: "Error: Could not reach DAK AI" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Bot className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">AI Discussion Console</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Direct chat with DAK AI from the developer console. Use for architecture discussions, code reviews, debugging.
      </p>
      <div className="space-y-2 mb-3 max-h-64 overflow-y-auto dak-scroll">
        {messages.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-4">Start a discussion with DAK AI...</p>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`p-2 rounded-md text-xs ${m.role === "user" ? "bg-primary/10 ml-4" : "bg-muted/30 mr-4"}`}>
              <div className="font-semibold text-[10px] mb-0.5">{m.role === "user" ? "You" : "DAK AI"}</div>
              <div className="whitespace-pre-wrap">{m.content}</div>
            </div>
          ))
        )}
        {loading && (
          <div className="p-2 text-xs text-muted-foreground flex items-center gap-2">
            <Loader2 className="h-3 w-3 animate-spin" /> DAK AI is thinking...
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <Input
          placeholder="Ask DAK AI anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          className="flex-1"
        />
        <Button onClick={send} disabled={loading || !input.trim()}>Send</Button>
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: Knowledge Reindexing
// ============================================================================

function ReindexPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const reindex = async () => {
    setLoading(true);
    setStatus("Reindexing knowledge layer...");
    try {
      const res = await fetch("/api/knowledge/ingest", {
        method: "POST",
        headers: adminHeaders(adminToken, true),
        body: JSON.stringify({ action: "reindex" }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setStatus(`Reindex complete. ${data.data.totalDocuments} docs, ${data.data.totalChunks} chunks.`);
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch (err: unknown) {
      setStatus(`Error: ${err instanceof Error ? err.message : "reindex failed"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Database className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Knowledge Reindexing</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Rebuild the knowledge index from the filesystem. Useful after manually adding files to knowledge/ folders.
      </p>
      <Button className="w-full" onClick={reindex} disabled={loading}>
        {loading ? <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Reindexing...</> : <><RefreshCw className="h-4 w-4 mr-1.5" /> Reindex Knowledge Layer</>}
      </Button>
      {status && (
        <div className="mt-3 p-2 rounded-md text-xs border bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
          {status}
        </div>
      )}
    </Card>
  );
}
