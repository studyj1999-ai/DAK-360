"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Lock,
  Upload,
  Database,
  Activity,
  Settings as SettingsIcon,
  Wrench,
  Sparkles,
  RefreshCw,
  Bot,
  BookUser,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Search,
  Zap,
  Eye,
  EyeOff,
  Copy,
  HardDrive,
  KeyRound,
  ClipboardPaste,
  FileText,
  Globe,
  Server,
  Smartphone,
  UserX,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BackBar from "./BackBar";

type DevTab =
  | "database"
  | "doorbook"
  | "data-manager"
  | "knowledge"
  | "vector"
  | "search"
  | "providers"
  | "ping"
  | "api"
  | "diagnostics"
  | "security"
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
  // Signed OTP challenge issued by the server (stateless OTP — see src/lib/auth.ts).
  // Must be sent back with the OTP; updated on each wrong attempt.
  const [otpChallenge, setOtpChallenge] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [contactInfo, setContactInfo] = useState<{ mobile: string; email: string; emailSent?: boolean; smsSent?: boolean; gatewayWarning?: string } | null>(null);
  const [deliveryStatus, setDeliveryStatus] = useState<{ emailSent: boolean; smsSent: boolean; warning?: string } | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);

  const authed = !!authToken;

  // Validate a restored session token against the server on mount — a
  // stale (expired) sessionStorage token is logged out instead of being
  // trusted until the first 401.
  useEffect(() => {
    const token = sessionStorage.getItem("dakos-admin-token");
    if (!token) return;
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/verify", { headers: adminHeaders(token) });
        if (mounted && !res.ok) {
          sessionStorage.removeItem("dakos-admin-token");
          setAuthToken(null);
        }
      } catch {
        // Network hiccup — keep the session; the next API call decides.
      }
    })();
    return () => { mounted = false; };
  }, []);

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
        setOtpChallenge(data.otpChallenge || "");
        setContactInfo(data.contact);
        setDevOtp(data.devOtp || "");
        if (data.devOtp) {
          setOtp(data.devOtp); // Auto-fill test OTP for seamless testing
        }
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
        body: JSON.stringify({ step: "otp", otp, challenge: otpChallenge }),
      });
      const data = await res.json();
      if (data.status === "success" && data.token) {
        setAuthToken(data.token);
        setOtp("");
        setOtpChallenge("");
        setAuthStep("password");
        setContactInfo(null); setDeliveryStatus(null);
        
        try {
          sessionStorage.setItem("dakos-admin-token", data.token);
        } catch {}
      } else {
        if (data.nextChallenge) {
          // Wrong code but attempts remain — swap in the re-signed challenge
          setOtpChallenge(data.nextChallenge);
        } else {
          // Challenge dead (expired / max attempts / missing) — restart at password
          setAuthStep("password");
          setContactInfo(null); setDeliveryStatus(null);
          setOtpChallenge("");
        }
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
      setOtpChallenge("");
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

        <div className="max-w-md mx-auto mt-6 space-y-3">
        {/* ── Restricted-access gate — visible to every visitor; only the
            account owner passes. It sets the premium tone: a sealed entrance
            that answers "Access denied" to anything but the real 2FA. ── */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-700/60 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-5 text-white shadow-xl">
          <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-amber-500/10 blur-2xl" aria-hidden />
          <div className="absolute -left-14 -bottom-16 h-32 w-32 rounded-full bg-red-500/10 blur-2xl" aria-hidden />
          <div className="relative flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 shadow-lg">
              <Shield className="h-6 w-6 text-amber-400" aria-hidden />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-black tracking-tight">DEVELOPER CONSOLE</h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-red-400/40 bg-red-500/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-red-300">
                  Restricted
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                Authorized developer access only. Entry is sealed by 2FA — the
                administrator password plus a one-time code sent to the registered
                mobile &amp; email. Every attempt is verified server-side.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {["SHA-256 verified", "2FA · OTP", "Session expires in 1h"].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[9px] font-semibold text-slate-300"
                  >
                    <Lock className="h-2.5 w-2.5 text-amber-400/90" aria-hidden /> {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Card className="p-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-md ring-1 ring-slate-600/60">
              <Lock className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h2 className="font-bold text-base">
                {authStep === "password" ? "Identity Check" : "2FA Verification"}
              </h2>
              <p className="text-[10px] text-muted-foreground">
                {authStep === "password"
                  ? "Step 1 of 2: Enter the administrator password"
                  : "Step 2 of 2: Enter the one-time code sent to the admin mobile & email"}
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
                <div className="p-2 rounded bg-muted/40 border border-border text-[10px] text-muted-foreground text-center">
                  Protected system console. Authenticate with your administrator password and two-factor code.
                </div>
              </>
            )}

            {/* ─── STEP 2: OTP ─── */}
            {authStep === "otp" && contactInfo && (
              <>
                {devOtp && (
                  <div className="p-2.5 rounded-lg border border-amber-300 bg-amber-50 dark:border-amber-900/60 dark:bg-amber-950/40 flex items-center justify-between text-xs text-amber-900 dark:text-amber-200">
                    <div>
                      <span className="font-bold">Test OTP:</span> <code className="font-mono font-black text-sm">{devOtp}</code>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOtp(devOtp)}
                      className="px-2 py-0.5 rounded bg-amber-200 text-amber-900 dark:bg-amber-800 dark:text-amber-100 font-bold text-[10px]"
                    >
                      Fill OTP
                    </button>
                  </div>
                )}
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
                          <><CheckCircle2 className="h-3 w-3 text-green-600 dark:text-green-400" /> <span className="text-green-600 dark:text-green-400">Email delivered</span></>
                        ) : (
                          <><AlertCircle className="h-3 w-3 text-amber-600 dark:text-amber-400" /> <span className="text-amber-600 dark:text-amber-400">Email not configured</span></>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px]">
                        {deliveryStatus.smsSent ? (
                          <><CheckCircle2 className="h-3 w-3 text-green-600 dark:text-green-400" /> <span className="text-green-600 dark:text-green-400">SMS delivered</span></>
                        ) : (
                          <><AlertCircle className="h-3 w-3 text-amber-600 dark:text-amber-400" /> <span className="text-amber-600 dark:text-amber-400">SMS not configured</span></>
                        )}
                      </div>
                      {deliveryStatus.warning && (
                        <p className="text-[9px] text-amber-600 dark:text-amber-400 mt-1">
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
  const [tab, setTab] = useState<DevTab>("doorbook");

  const TABS: Array<{ id: DevTab; label: string; icon: any }> = [
    { id: "database", label: "Postgres & Supabase", icon: Database },
    { id: "doorbook", label: "Door Book", icon: BookUser },
    { id: "data-manager", label: "Data Manager", icon: HardDrive },
    { id: "knowledge", label: "Knowledge Upload", icon: Upload },
    { id: "vector", label: "Vector DB Status", icon: Database },
    { id: "search", label: "Search Tester", icon: Search },
    { id: "providers", label: "Provider Health", icon: Activity },
    { id: "ping", label: "Live AI Ping", icon: Zap },
    { id: "api", label: "API Configuration", icon: SettingsIcon },
    { id: "diagnostics", label: "System Diagnostics", icon: Wrench },
    { id: "security", label: "Session & Security", icon: Shield },
    { id: "feature", label: "Feature Builder", icon: Sparkles },
    { id: "ai-discussion", label: "AI Discussion", icon: Bot },
    { id: "reindex", label: "Knowledge Reindexing", icon: Database },
  ];

  return (
    <div className="space-y-3">
      {/* Sticky back row — the console opens from the sidebar now, so the
          way back is the Dashboard (one named row, the app's pattern). */}
      {onClose && <BackBar onBack={onClose} label="Dashboard" />}

      {/* Header */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-md">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Developer Console</h1>
            <p className="text-[10px] text-muted-foreground">
              Admin-only · Door Book · Knowledge ingestion · System health
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[9px] py-0 border-green-400 dark:border-green-700 text-green-600 dark:text-green-400">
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
          {tab === "database" && <DatabasePanel />}
          {tab === "doorbook" && <DoorBookPanel />}
          {tab === "data-manager" && <DataManagerPanel onNavigate={setTab} />}
          {tab === "knowledge" && <KnowledgeUploadPanel onNavigate={setTab} />}
          {tab === "vector" && <VectorDBPanel />}
          {tab === "search" && <KnowledgeSearchPanel />}
          {tab === "providers" && <ProviderHealthPanel />}
          {tab === "ping" && <LivePingPanel />}
          {tab === "api" && <APIConfigPanel />}
          {tab === "diagnostics" && <DiagnosticsPanel />}
          {tab === "security" && <SessionSecurityPanel />}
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
// PANEL: Database & Supabase (PostgreSQL)
// ============================================================================

function DatabasePanel() {
  const adminToken = useContext(AdminTokenContext);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [pinging, setPinging] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/admin/diagnostics", { headers: adminHeaders(adminToken) });
      const json = await res.json();
      if (json.status === "success") {
        setData(json.database);
      }
    } catch {
      setData({ error: "Failed to query server diagnostics" });
    } finally {
      setLoading(false);
    }
  }, [adminToken]);

  useEffect(() => {
    load();
  }, [load]);

  const runTestPing = async () => {
    setPinging(true);
    setTestResult(null);
    const start = Date.now();
    try {
      const res = await fetch("/api/admin/diagnostics", { headers: adminHeaders(adminToken) });
      const json = await res.json();
      const elapsed = Date.now() - start;
      if (json.database?.connected) {
        setTestResult(`Ping success: Connected to Supabase in ${json.database.latencyMs >= 0 ? json.database.latencyMs : elapsed}ms.`);
        setData(json.database);
      } else {
        setTestResult(`Ping checked (${elapsed}ms): ${json.database?.error || "Database URL not responding"}`);
      }
    } catch (e: any) {
      setTestResult(`Ping failed: ${e?.message || "Network error"}`);
    } finally {
      setPinging(false);
    }
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-primary" />
          <div>
            <h3 className="font-bold text-sm">PostgreSQL &amp; Supabase Database</h3>
            <p className="text-[10px] text-muted-foreground">Prisma ORM connection, transaction pooler status, and table telemetry</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="outline" onClick={runTestPing} disabled={pinging}>
            {pinging ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : <Zap className="h-3 w-3 mr-1 text-amber-500" />}
            Test DB Ping
          </Button>
          <Button size="sm" variant="ghost" onClick={load} disabled={loading}>
            <RefreshCw className="h-3 w-3 mr-1" /> Refresh
          </Button>
        </div>
      </div>

      {testResult && (
        <div className="p-2.5 rounded-lg border border-primary/30 bg-primary/5 text-xs text-foreground font-medium">
          {testResult}
        </div>
      )}

      {loading ? (
        <div className="p-6 text-center text-xs text-muted-foreground">Checking database status...</div>
      ) : (
        <>
          {/* Connection Overview Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl border border-border bg-card">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Environment Config</span>
              <div className="mt-1 flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${data?.configured ? "bg-emerald-500" : "bg-amber-500"}`} />
                <span className="font-bold text-sm">{data?.configured ? "DATABASE_URL Active" : "Missing DATABASE_URL"}</span>
              </div>
              <p className="mt-1 text-[10px] text-muted-foreground">
                {data?.configured ? "Server has connection string configured" : "Configure DATABASE_URL in Vercel environment"}
              </p>
            </div>

            <div className="p-3 rounded-xl border border-border bg-card">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Live Connection</span>
              <div className="mt-1 flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${data?.connected ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`} />
                <span className="font-bold text-sm">{data?.connected ? "Connected to Supabase" : "Disconnected"}</span>
              </div>
              <p className="mt-1 text-[10px] text-muted-foreground">
                {data?.latencyMs >= 0 ? `Latency: ${data.latencyMs}ms (Transaction Pooler)` : "Check credentials and pooler settings"}
              </p>
            </div>

            <div className="p-3 rounded-xl border border-border bg-card">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Target Engine</span>
              <div className="mt-1 font-bold text-sm">PostgreSQL / Supabase</div>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Port 6543 · Transaction pooler with pgbouncer=true
              </p>
            </div>
          </div>

          {/* Database Tables & Record Counts */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Application Tables &amp; Telemetry</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-2.5 rounded-lg border border-border bg-muted/20 text-center">
                <div className="text-lg font-black">{data?.doorSignatures ?? 0}</div>
                <div className="text-[10px] font-bold text-muted-foreground">Door Signatures</div>
              </div>
              <div className="p-2.5 rounded-lg border border-border bg-muted/20 text-center">
                <div className="text-lg font-black">{data?.authEvents ?? 0}</div>
                <div className="text-[10px] font-bold text-muted-foreground">Audit Log Events</div>
              </div>
              <div className="p-2.5 rounded-lg border border-border bg-muted/20 text-center">
                <div className="text-lg font-black">{data?.savedQuotes ?? 0}</div>
                <div className="text-[10px] font-bold text-muted-foreground">Saved Quotes</div>
              </div>
              <div className="p-2.5 rounded-lg border border-border bg-muted/20 text-center">
                <div className="text-lg font-black">{data?.userBookmarks ?? 0}</div>
                <div className="text-[10px] font-bold text-muted-foreground">User Bookmarks</div>
              </div>
            </div>
          </div>

          {/* Troubleshooting Checklist */}
          <div className="p-3 rounded-xl border border-border/80 bg-muted/30 text-xs space-y-1.5">
            <div className="font-bold text-foreground">Supabase PostgreSQL Configuration Checklist</div>
            <p className="text-[11px] text-muted-foreground leading-normal">
              For Vercel serverless functions, ensure your <code>DATABASE_URL</code> uses the Supabase Transaction Pooler URI on port <strong>6543</strong> with <code>?pgbouncer=true</code>.
            </p>
            <div className="mt-2 grid gap-1 text-[10px] font-mono text-muted-foreground">
              <div>• Format: postgres://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true</div>
              <div>• Status: {data?.connected ? "Active & queries passing" : (data?.error || "Awaiting credentials")}</div>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}


// ============================================================================
// PANEL: Door Book — the visitor register (owner request 6 Nov)
// ============================================================================

interface DoorEntry {
  name: string;
  firstSeen: number;
}

function DoorBookPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [entries, setEntries] = useState<DoorEntry[] | null>(null);
  const [counter, setCounter] = useState<number | null>(null);
  const [anonymised, setAnonymised] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/visit/admin", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      if (data.status === "success") {
        setEntries(data.entries as DoorEntry[]);
        setCounter(typeof data.counter === "number" ? data.counter : null);
        setAnonymised(data.anonymised || 0);
      } else {
        setError(data.error || "The register could not be read.");
      }
    } catch {
      setError("The register could not be read right now.");
    }
    setLoading(false);
  }, [adminToken]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/visit/admin", { headers: adminHeaders(adminToken) });
        const data = await res.json();
        if (mounted) {
          if (data.status === "success") {
            setEntries(data.entries as DoorEntry[]);
            setCounter(typeof data.counter === "number" ? data.counter : null);
            setAnonymised(data.anonymised || 0);
          } else setError(data.error || "The register could not be read.");
          setLoading(false);
        }
      } catch {
        if (mounted) {
          setError("The register could not be read right now.");
          setLoading(false);
        }
      }
    })();
    return () => { mounted = false; };
  }, [adminToken]);

  const fmt = (t: number) =>
    new Date(t).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

  const latest = entries && entries.length ? entries[0].firstSeen : null;

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0A1F44] text-[#F5C542] shrink-0">
            <BookUser className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h3 className="font-bold text-sm">The Door Book — Visitor Register</h3>
            <p className="text-[10px] text-muted-foreground">
              Every name signed at the door, newest first — admin's eyes only
            </p>
          </div>
        </div>
        <Button size="sm" variant="ghost" onClick={load} className="shrink-0">
          <RefreshCw className={`h-3 w-3 mr-1 ${loading ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </div>

      {loading && (
        <div className="p-6 text-center text-xs text-muted-foreground">Opening the register…</div>
      )}

      {!loading && error && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /> {error}
        </div>
      )}

      {!loading && !error && entries && entries.length === 0 && (
        <div className="rounded-lg border border-dashed p-6 text-center">
          <BookUser className="mx-auto h-6 w-6 text-muted-foreground/50" />
          <p className="mt-2 text-xs font-semibold">No names yet</p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            The register opens with the first visitor — share the app and watch it fill.
          </p>
        </div>
      )}

      {!loading && !error && entries && entries.length > 0 && (
        <>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="p-2 rounded-md bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200/60 dark:border-amber-900/50 text-center">
              <div className="text-lg font-black tabular-nums text-[#B8860B] dark:text-[#F5C542]">
                {counter === null ? "—" : counter < 0 ? "···" : counter}
              </div>
              <div className="text-[9px] uppercase text-muted-foreground">Visitors — permanent</div>
            </div>
            <div className="p-2 rounded-md bg-muted/30 text-center">
              <div className="text-lg font-bold">{entries.length}</div>
              <div className="text-[9px] uppercase text-muted-foreground">Names stored</div>
            </div>
            <div className="p-2 rounded-md bg-muted/30 text-center">
              <div className="text-[13px] font-bold leading-[1.9]">{fmt(latest!)}</div>
              <div className="text-[9px] uppercase text-muted-foreground">Latest signature</div>
            </div>
          </div>
          {anonymised > 0 && (
            <p className="mb-3 text-[10px] text-muted-foreground">
              + {anonymised} anonymised signature{anonymised !== 1 ? "s" : ""} (names cleared earlier — still counted, still deduped).
            </p>
          )}

          <div className="max-h-96 overflow-y-auto dak-scroll rounded-lg border divide-y">
            {entries.map((e, i) => (
              <div key={`${e.name}-${e.firstSeen}-${i}`} className="flex items-center gap-3 px-3 py-2.5">
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-black text-white"
                  style={{
                    background:
                      i < 3
                        ? "linear-gradient(135deg, #C8102E, #8E1230)"
                        : "linear-gradient(135deg, #16337A, #0A1F44)",
                    border: i < 3 ? "1px solid rgba(245,197,66,0.5)" : "none",
                  }}
                  aria-hidden
                >
                  {e.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold">{e.name}</p>
                  <p className="text-[10px] text-muted-foreground">{fmt(e.firstSeen)}</p>
                </div>
                {i === 0 && (
                  <Badge variant="outline" className="shrink-0 py-0 text-[8px] font-black uppercase tracking-wider border-[#F5C542]/60 text-[#B8860B] dark:text-[#F5C542]">
                    Latest
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}

// ============================================================================
// PANEL: Data Manager — every store DAK 360 keeps, real numbers, working
// controls. Owner request: delete the DATA, keep the COUNTS (the visitor
// total lives on a separate counter and only ever goes up).
// ============================================================================

function DataManagerPanel({ onNavigate }: { onNavigate?: (tab: DevTab) => void }) {
  const adminToken = useContext(AdminTokenContext);
  const [door, setDoor] = useState<{ counter: number; named: number; anonymised: number } | null>(null);
  const [doorError, setDoorError] = useState<string | null>(null);
  const [log, setLog] = useState<{ events: Array<{ t: number; type: string; detail: string }>; capacity: number } | null>(null);
  const [logError, setLogError] = useState<string | null>(null);
  const [kstat, setKstat] = useState<any>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [flash, setFlash] = useState<{ ok: boolean; text: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/visit/admin", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      if (data.status === "success") {
        setDoor({ counter: data.counter, named: (data.entries || []).length, anonymised: data.anonymised || 0 });
        setDoorError(null);
      } else setDoorError(data.error || "The register could not be read.");
    } catch { setDoorError("The register could not be read right now."); }
    try {
      const res = await fetch("/api/admin/authlog", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      if (data.status === "success") {
        setLog({ events: data.events || [], capacity: data.capacity });
        setLogError(null);
      } else setLogError(data.error || "The login log could not be read.");
    } catch { setLogError("The login log could not be read right now."); }
    try {
      const res = await fetch("/api/knowledge/ingest?action=status", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      if (data.status === "success") setKstat(data.data);
    } catch { /* surfaced by the knowledge card */ }
    setLoading(false);
  }, [adminToken]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [dRes, lRes, kRes] = await Promise.all([
          fetch("/api/visit/admin", { headers: adminHeaders(adminToken) }),
          fetch("/api/admin/authlog", { headers: adminHeaders(adminToken) }),
          fetch("/api/knowledge/ingest?action=status", { headers: adminHeaders(adminToken) }),
        ]);
        const d = await dRes.json().catch(() => null);
        if (mounted && d?.status === "success") setDoor({ counter: d.counter, named: (d.entries || []).length, anonymised: d.anonymised || 0 });
        else if (mounted) setDoorError(d?.error || "The register could not be read.");
        const l = await lRes.json().catch(() => null);
        if (mounted && l?.status === "success") setLog({ events: l.events || [], capacity: l.capacity });
        else if (mounted) setLogError(l?.error || "The login log could not be read.");
        const k = await kRes.json().catch(() => null);
        if (mounted && k?.status === "success") setKstat(k.data);
      } catch {
        if (mounted) { setDoorError("Data could not be read right now."); setLogError("Data could not be read right now."); }
      }
      if (mounted) setLoading(false);
    })();
    return () => { mounted = false; };
  }, [adminToken]);

  const post = async (url: string, body: any): Promise<any> => {
    const res = await fetch(url, { method: "POST", headers: adminHeaders(adminToken, true), body: JSON.stringify(body) });
    return res.json().catch(() => null);
  };

  /* ── Door Book: delete data, keep the count ── */
  const clearNames = async () => {
    if (!window.confirm(
      "Delete every stored visitor NAME?\n\n" +
      "• The permanent visitor count is NOT touched — it keeps growing.\n" +
      "• Dedupe hashes stay, so visitors already counted cannot be counted twice.\n" +
      "• The Door Book will no longer show names (only the running total)."
    )) return;
    setBusy("clear-names"); setFlash(null);
    const data = await post("/api/visit/admin", { action: "clear-names" });
    setBusy(null);
    if (data?.status === "success") {
      setFlash({ ok: true, text: data.message });
      loadAll();
    } else setFlash({ ok: false, text: data?.error || "The register could not be cleared." });
  };

  const wipeAll = async () => {
    if (!window.confirm(
      "WIPE the whole visitor register?\n\n" +
      "• Names AND dedupe hashes are deleted.\n" +
      "• The permanent visitor count still stands and keeps growing.\n" +
      "• Visitors who signed before could sign again (their dedupe memory is gone)."
    )) return;
    setBusy("wipe-all"); setFlash(null);
    const data = await post("/api/visit/admin", { action: "wipe-all" });
    setBusy(null);
    if (data?.status === "success") {
      setFlash({ ok: true, text: data.message });
      loadAll();
    } else setFlash({ ok: false, text: data?.error || "The register could not be wiped." });
  };

  /* ── Login log: clear when it grows ── */
  const clearLoginLog = async () => {
    if (!window.confirm("Clear the admin login log? Every recorded login step is deleted. New logins keep recording from now on.")) return;
    setBusy("clear-log"); setFlash(null);
    const data = await post("/api/admin/authlog", { action: "clear" });
    setBusy(null);
    if (data?.status === "success") {
      setFlash({ ok: true, text: data.message });
      loadAll();
    } else setFlash({ ok: false, text: data?.error || "The log could not be cleared." });
  };

  /* ── Knowledge: rebuild / wipe ── */
  const reindex = async () => {
    setBusy("reindex"); setFlash(null);
    const data = await post("/api/knowledge/ingest", { action: "reindex" });
    setBusy(null);
    if (data?.status === "success") {
      setFlash({ ok: true, text: data.data?.message || "Index rebuilt." });
      loadAll();
    } else setFlash({ ok: false, text: data?.error || "Reindex failed." });
  };

  const clearKnowledge = async () => {
    if (!window.confirm(
      "Delete EVERY uploaded manual?\n\n" +
      "• Removed from the DAK AI knowledge base.\n" +
      "• The built-in Exam Knowledge Bank (PYQs + notes) is untouched — DAK AI keeps working."
    )) return;
    setBusy("clear-knowledge"); setFlash(null);
    const data = await post("/api/knowledge/ingest", { action: "clear-all" });
    setBusy(null);
    if (data?.status === "success") {
      setFlash({ ok: true, text: data.data?.message || "Knowledge store cleared." });
      loadAll();
    } else setFlash({ ok: false, text: data?.error || "Clear failed." });
  };

  const fmt = (t: number) =>
    new Date(t).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });

  const eventStyle = (type: string) => {
    switch (type) {
      case "password_ok": return { label: "Password accepted", cls: "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400" };
      case "password_fail": return { label: "Wrong password", cls: "border-red-400 dark:border-red-700 text-red-600 dark:text-red-400" };
      case "otp_ok": return { label: "Login success", cls: "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400" };
      case "otp_fail": return { label: "OTP failed", cls: "border-amber-400 dark:border-amber-700 text-amber-600 dark:text-amber-400" };
      default: return { label: type, cls: "border-slate-400 dark:border-slate-600 text-slate-500 dark:text-slate-400" };
    }
  };

  const kb = kstat?.health?.diskBytes ? kstat.health.diskBytes / 1024 : 0;
  const kDocs = Math.max(kstat?.totalDocuments || 0, kstat?.health?.diskDocs || 0);
  const kMirror = kstat?.mirror?.fileCount || 0;
  const kEmpty = kDocs === 0 && kMirror === 0;

  return (
    <div className="space-y-3">
      {/* Where everything lives — the map that answers "why is storage empty" */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0A1F44] text-[#F5C542] shrink-0">
              <HardDrive className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h3 className="font-bold text-sm">Data Manager</h3>
              <p className="text-[10px] text-muted-foreground">
                Every byte DAK 360 keeps — delete the data you want; the visitor count never resets
              </p>
            </div>
          </div>
          <Button size="sm" variant="ghost" onClick={loadAll} className="shrink-0">
            <RefreshCw className={`h-3 w-3 mr-1 ${loading ? "animate-spin" : ""}`} /> Refresh
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { icon: Smartphone, title: "Visitors' devices", body: "Study progress & preferences — stays on each user's own phone, never sent anywhere" },
            { icon: Server, title: "Server disk", body: "Manuals + index for this instance. Serverless hosts reset it on every deploy" },
            { icon: Globe, title: "GitHub private store", body: "Permanent mirror: manuals, the door register, the login log" },
            { icon: HardDrive, title: "Visitor counter", body: "The running total — only ever goes up as visitors sign, never resets" },
          ].map((s) => (
            <div key={s.title} className="p-2.5 rounded-lg border border-border bg-muted/20">
              <s.icon className="h-3.5 w-3.5 text-primary mb-1.5" aria-hidden />
              <p className="text-[11px] font-bold leading-tight">{s.title}</p>
              <p className="mt-1 text-[9px] leading-[1.5] text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </Card>

      {flash && (
        <div className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${flash.ok ? "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900 text-green-700 dark:text-green-300" : "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300"}`}>
          {flash.ok ? <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" /> : <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />}
          {flash.text}
        </div>
      )}

      {/* ── Door Book ── */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <BookUser className="h-4 w-4 text-primary shrink-0" />
            <h3 className="font-bold text-sm">Door Book — visitor data</h3>
          </div>
          {onNavigate && (
            <Button size="sm" variant="ghost" className="shrink-0 h-7 text-[10px]" onClick={() => onNavigate("doorbook")}>
              Open register →
            </Button>
          )}
        </div>

        {doorError ? (
          <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /> {doorError}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="p-2 rounded-md bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200/60 dark:border-amber-900/50 text-center">
                <div className="text-2xl font-black tabular-nums text-[#B8860B] dark:text-[#F5C542]">
                  {door === null ? "—" : door.counter < 0 ? "···" : door.counter}
                </div>
                <div className="text-[9px] uppercase text-muted-foreground">Total visitors — permanent</div>
              </div>
              <div className="p-2 rounded-md bg-muted/30 text-center">
                <div className="text-2xl font-black tabular-nums">{door === null ? "—" : door.named}</div>
                <div className="text-[9px] uppercase text-muted-foreground">Names stored</div>
              </div>
              <div className="p-2 rounded-md bg-muted/30 text-center">
                <div className="text-2xl font-black tabular-nums">{door === null ? "—" : door.anonymised}</div>
                <div className="text-[9px] uppercase text-muted-foreground">Dedupe hashes kept</div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-3 p-2.5 rounded-lg border border-border">
                <UserX className="h-4 w-4 text-primary shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold">Delete names — keep the count</p>
                  <p className="text-[10px] leading-[1.5] text-muted-foreground">
                    Privacy wipe: every stored visitor name is deleted. The permanent count keeps growing, and dedupe hashes stay so nobody is counted twice.
                  </p>
                </div>
                <Button size="sm" variant="outline" className="shrink-0 h-8" onClick={clearNames} disabled={busy !== null || (door?.named ?? 0) === 0}>
                  {busy === "clear-names" ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : <UserX className="h-3 w-3 mr-1" />} Clear names
                </Button>
              </div>
              <div className="flex items-center gap-3 p-2.5 rounded-lg border border-red-200 bg-red-50/40 dark:border-red-900 dark:bg-red-950/20">
                <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold">Wipe register completely</p>
                  <p className="text-[10px] leading-[1.5] text-muted-foreground">
                    Names and dedupe hashes all go. The permanent visitor count still stands — only re-signing by old visitors becomes possible.
                  </p>
                </div>
                <Button
                  size="sm" variant="outline"
                  className="shrink-0 h-8 border-red-300 text-red-700 hover:bg-red-100 dark:hover:bg-red-950/30 dark:border-red-800 dark:text-red-300"
                  onClick={wipeAll}
                  disabled={busy !== null || ((door?.named ?? 0) === 0 && (door?.anonymised ?? 0) === 0)}
                >
                  {busy === "wipe-all" ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : <Trash2 className="h-3 w-3 mr-1" />} Wipe all
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>

      {/* ── Admin login activity ── */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2 min-w-0">
            <KeyRound className="h-4 w-4 text-primary shrink-0" />
            <h3 className="font-bold text-sm">Admin login activity</h3>
          </div>
          <Badge variant="outline" className="shrink-0 text-[9px] py-0">
            keeps last {log?.capacity ?? 150}
          </Badge>
        </div>
        <p className="text-[10px] leading-[1.5] text-muted-foreground mb-3">
          Every admin login step (password checks, OTP issues, successes, failures) — capped, so it can never grow unbounded. Clear it whenever you want.
        </p>

        {logError ? (
          <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /> {logError}
          </div>
        ) : !log || log.events.length === 0 ? (
          <div className="rounded-lg border border-dashed p-4 text-center">
            <KeyRound className="mx-auto h-5 w-5 text-muted-foreground/50" />
            <p className="mt-1.5 text-xs font-semibold">No login activity recorded yet</p>
            <p className="mt-1 text-[10px] text-muted-foreground">The next admin login (this one included) will appear here.</p>
          </div>
        ) : (
          <>
            <div className="max-h-56 overflow-y-auto dak-scroll rounded-lg border divide-y mb-2">
              {log.events.map((e, i) => {
                const st = eventStyle(e.type);
                return (
                  <div key={`${e.t}-${i}`} className="flex items-center gap-2.5 px-3 py-2">
                    <Badge variant="outline" className={`shrink-0 text-[8px] py-0 font-black uppercase tracking-wide ${st.cls}`}>{st.label}</Badge>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold">{e.detail}</p>
                      <p className="text-[9px] text-muted-foreground">{fmt(e.t)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Button size="sm" variant="outline" className="h-8 w-full" onClick={clearLoginLog} disabled={busy !== null}>
              {busy === "clear-log" ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Clearing…</> : <><Trash2 className="h-3 w-3 mr-1" /> Clear login log</>}
            </Button>
          </>
        )}
      </Card>

      {/* ── Knowledge storage ── */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2 min-w-0">
            <Database className="h-4 w-4 text-primary shrink-0" />
            <h3 className="font-bold text-sm">Knowledge storage — manuals &amp; guides</h3>
          </div>
          {onNavigate && (
            <Button size="sm" variant="ghost" className="shrink-0 h-7 text-[10px]" onClick={() => onNavigate("knowledge")}>
              Upload a manual →
            </Button>
          )}
        </div>

        {kstat ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
              <div className="p-2 rounded-md bg-muted/30 text-center">
                <div className="text-lg font-bold tabular-nums">{kDocs}</div>
                <div className="text-[9px] uppercase text-muted-foreground">Manuals on server</div>
              </div>
              <div className="p-2 rounded-md bg-muted/30 text-center">
                <div className="text-lg font-bold tabular-nums">{kstat.totalChunks || 0}</div>
                <div className="text-[9px] uppercase text-muted-foreground">Search chunks</div>
              </div>
              <div className="p-2 rounded-md bg-muted/30 text-center">
                <div className="text-lg font-bold tabular-nums">{kb < 1024 ? `${Math.round(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`}</div>
                <div className="text-[9px] uppercase text-muted-foreground">Disk used</div>
              </div>
              <div className="p-2 rounded-md bg-muted/30 text-center">
                <div className="text-lg font-bold tabular-nums">{kMirror}</div>
                <div className="text-[9px] uppercase text-muted-foreground">Mirror copies (permanent)</div>
              </div>
            </div>

            <div className="space-y-1.5 mb-3">
              <SecurityRow
                label="Server disk writable (uploads land instantly)"
                ok={!!kstat.health?.writable}
                okText="writable"
                badText="read-only — mirror only"
              />
              <SecurityRow
                label="Permanent GitHub mirror reachable"
                ok={!!kstat.mirror?.available}
                okText={kstat.mirror?.available ? `${kMirror} file(s) mirrored` : "offline"}
                badText="unreachable"
              />
            </div>

            {kEmpty && (
              <div className="mb-3 p-3 rounded-lg border border-amber-200 bg-amber-50/60 dark:border-amber-900 dark:bg-amber-950/20 text-[10px] leading-[1.6] text-amber-800 dark:text-amber-300">
                <strong>Why storage looks empty:</strong> the knowledge layer starts empty — it fills only with manuals you upload
                (Knowledge Upload tab). Every upload is also mirrored to the private GitHub store automatically, so it survives
                server resets. Until then, DAK AI answers from the built-in Exam Knowledge Bank.
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <Button size="sm" variant="outline" className="h-8" onClick={reindex} disabled={busy !== null}>
                {busy === "reindex" ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Rebuilding…</> : <><RefreshCw className="h-3 w-3 mr-1" /> Rebuild index</>}
              </Button>
              <Button
                size="sm" variant="outline"
                className="h-8 border-red-300 text-red-700 hover:bg-red-100 dark:hover:bg-red-950/30 dark:border-red-800 dark:text-red-300"
                onClick={clearKnowledge}
                disabled={busy !== null || (kDocs === 0 && kMirror === 0)}
              >
                {busy === "clear-knowledge" ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Clearing…</> : <><Trash2 className="h-3 w-3 mr-1" /> Delete ALL manuals</>}
              </Button>
            </div>
          </>
        ) : (
          <p className="text-xs text-muted-foreground text-center py-4">{loading ? "Reading the knowledge store…" : "Knowledge status unavailable."}</p>
        )}
      </Card>
    </div>
  );
}

// ============================================================================
// PANEL: Knowledge Upload (PDF Ingestion)
// ============================================================================

function KnowledgeUploadPanel({ onNavigate }: { onNavigate?: (tab: DevTab) => void }) {
  const adminToken = useContext(AdminTokenContext);
  const [category, setCategory] = useState("manuals");
  const [mode, setMode] = useState<"file" | "paste">("file");
  const [extractedText, setExtractedText] = useState("");
  const [filename, setFilename] = useState("");
  const [pasteName, setPasteName] = useState("");
  const [status, setStatus] = useState("");
  const [extractMeta, setExtractMeta] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [ingested, setIngested] = useState<{ chunks: number; mirrored: boolean } | null>(null);
  const [docs, setDocs] = useState<any[]>([]);

  const categories = [
    "postal-guides", "manuals", "circulars", "rules", "examinations",
    "operations", "business", "citizen-services", "analytics", "knowledge-graph",
  ];

  const loadDocs = useCallback(async () => {
    try {
      const res = await fetch("/api/knowledge/ingest?action=list", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      if (data.status === "success") setDocs(data.data);
    } catch {}
  }, [adminToken]);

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

  /** Extract ALL text from a PDF in the browser (pdf.js with its worker —
   *  the reliable path). Falls back with a clear message for scanned PDFs. */
  const extractPdf = async (file: File) => {
    setExtracting(true);
    setStatus(`Extracting text from ${file.name}…`);
    setExtractMeta("");
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfjs = await import("pdfjs-dist/build/pdf.mjs");
      // The worker must be pinned to the exact same version as the main
      // bundle — without it pdf.js falls back to a fragile fake worker.
      (pdfjs as any).GlobalWorkerOptions.workerSrc =
        "/pdf.worker.min.mjs"; // copied from node_modules at build (scripts: prebuild)
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      let text = "";
      let emptyPages = 0;
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map((item: any) => item.str).join(" ").replace(/\s+/g, " ").trim();
        if (pageText.length < 10) emptyPages += 1;
        text += `\n=== PAGE ${i} ===\n${pageText}\n`;
      }
      setExtractedText(text);
      const words = text.split(/\s+/).filter(Boolean).length;
      setExtractMeta(`${pdf.numPages} pages · ${text.length.toLocaleString()} characters · ~${words.toLocaleString()} words`);
      if (emptyPages === pdf.numPages) {
        setStatus("This PDF has no selectable text — it looks like a scan. Use the Paste text tab instead (type or paste the content).");
      } else if (emptyPages > 0) {
        setStatus(`Extracted ${pdf.numPages - emptyPages}/${pdf.numPages} pages with text (${emptyPages} scanned page(s) came out empty). Review and edit below before ingesting.`);
      } else {
        setStatus(`All text extracted from ${pdf.numPages} pages. Review, edit if needed, then ingest.`);
      }
    } catch (err: unknown) {
      setStatus(`PDF extraction failed: ${err instanceof Error ? err.message : "unknown error"}. Use the Paste text tab to add the content manually.`);
    } finally {
      setExtracting(false);
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFilename(file.name);
    setIngested(null);

    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      await extractPdf(file);
    } else if (file.size > 20 * 1024 * 1024) {
      setStatus("File is larger than 20 MB — split it or paste the important sections instead.");
    } else {
      // Plain text / markdown
      try {
        const text = await file.text();
        setExtractedText(text);
        setExtractMeta(`${text.length.toLocaleString()} characters`);
        setStatus(`Loaded ${text.length.toLocaleString()} characters. Review, edit if needed, then ingest.`);
      } catch {
        setStatus("Could not read that file. Use the Paste text tab instead.");
      }
    }
  };

  const upload = async () => {
    const effectiveName = mode === "paste" ? pasteName : filename;
    if (!extractedText || !effectiveName) {
      setStatus(mode === "paste" ? "Give the text a name first (e.g. PO Guide Part I)." : "Please select a file first.");
      return;
    }
    setLoading(true);
    setIngested(null);
    if (new Blob([extractedText]).size > 4_000_000) {
      setStatus("This text is over 4 MB — the upload limit. Split the PDF into parts (e.g. by chapter) and add each part separately.");
      setLoading(false);
      return;
    }
    setStatus("Storing in the DAK AI knowledge base — splitting into passages and indexing…");
    try {
      const res = await fetch("/api/knowledge/ingest", {
        method: "POST",
        headers: adminHeaders(adminToken, true),
        body: JSON.stringify({
          action: "upload",
          category,
          filename: effectiveName.endsWith(".txt") || effectiveName.endsWith(".pdf") || effectiveName.endsWith(".md") ? effectiveName : `${effectiveName}.txt`,
          content: extractedText,
          source: "Developer Console upload",
        }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setStatus(`✓ ${data.data.message}`);
        setIngested({ chunks: data.data.chunkCount, mirrored: !!data.data.mirrored });
        setExtractedText("");
        setFilename("");
        setPasteName("");
        setExtractMeta("");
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

  const deleteDoc = async (docId: string, docFilename: string) => {
    if (!window.confirm(`Remove "${docFilename}" from the knowledge store? DAK AI will stop using it.`)) return;
    setLoading(true);
    try {
      const res = await fetch("/api/knowledge/ingest", {
        method: "POST",
        headers: adminHeaders(adminToken, true),
        body: JSON.stringify({ action: "delete", docId }),
      });
      const data = await res.json();
      setStatus(data.status === "success" ? `Removed ${docFilename} from the DAK AI knowledge base.` : `Error: ${data.error}`);
      if (data.status === "success") loadDocs();
    } catch (err: unknown) {
      setStatus(`Error: ${err instanceof Error ? err.message : "delete failed"}`);
    } finally {
      setLoading(false);
    }
  };

  const activeName = mode === "paste" ? pasteName : filename;

  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2 min-w-0">
            <Upload className="h-4 w-4 text-primary shrink-0" />
            <h3 className="font-bold text-sm">Add a manual or guide</h3>
          </div>
          {onNavigate && (
            <Button size="sm" variant="ghost" className="shrink-0 h-7 text-[10px]" onClick={() => onNavigate("data-manager")}>
              Data Manager →
            </Button>
          )}
        </div>
        <p className="text-[10px] leading-[1.5] text-muted-foreground mb-3">
          Upload a PDF / TXT / MD or paste any text — ALL the text is extracted, chunked and embedded into the knowledge
          layer that DAK AI searches. Every upload is also mirrored to the private GitHub store, so it survives server
          resets and redeploys.
        </p>

        {/* mode switch */}
        <div className="dak-tabs mb-3">
          <button className={`dak-tab ${mode === "file" ? "dak-tab-active" : ""}`} onClick={() => { setMode("file"); setStatus(""); }}>
            <FileText className="h-3.5 w-3.5" /> Upload file
          </button>
          <button className={`dak-tab ${mode === "paste" ? "dak-tab-active" : ""}`} onClick={() => { setMode("paste"); setStatus(""); }}>
            <ClipboardPaste className="h-3.5 w-3.5" /> Paste text
          </button>
        </div>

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

          {mode === "file" ? (
            <div>
              <Label className="text-xs">PDF or text file</Label>
              <input
                type="file"
                accept=".pdf,.txt,.md"
                onChange={handleFile}
                disabled={extracting}
                className="w-full mt-1 text-xs file:mr-2 file:px-3 file:py-1.5 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              />
              {filename && <p className="text-[10px] text-muted-foreground mt-1">Selected: {filename}</p>}
            </div>
          ) : (
            <div>
              <Label className="text-xs">Name this text</Label>
              <Input
                placeholder="e.g. PO Guide Part I — Chapter 1"
                value={pasteName}
                onChange={(e) => setPasteName(e.target.value)}
                className="mt-1"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between gap-2">
              <Label className="text-xs">
                {mode === "file" ? "Extracted text (editable)" : "Paste the text here"}
              </Label>
              {extractMeta && <span className="text-[9px] text-muted-foreground">{extractMeta}</span>}
            </div>
            <textarea
              value={extractedText}
              onChange={(e) => { setExtractedText(e.target.value); setIngested(null); }}
              placeholder={
                mode === "paste"
                  ? "Paste any manual, guide, circular or notes here — everything pasted becomes searchable knowledge for DAK AI…"
                  : "Extracted text will appear here — you can clean it up before ingesting…"
              }
              className="w-full mt-1 h-40 p-2 text-[11px] font-mono rounded-md border border-border bg-muted/30 resize-y"
              disabled={extracting}
            />
            <p className="mt-1 text-[9px] text-muted-foreground">
              {extractedText.length.toLocaleString()} characters · {extractedText.split(/\s+/).filter(Boolean).length.toLocaleString()} words
            </p>
          </div>

          <Button className="w-full" onClick={upload} disabled={loading || extracting || !extractedText || !activeName}>
            {loading ? (
              <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Ingesting…</>
            ) : extracting ? (
              <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Extracting…</>
            ) : (
              <><Upload className="h-4 w-4 mr-1.5" /> Ingest into the knowledge layer</>
            )}
          </Button>

          {status && (
            <div className={`p-2 rounded-md text-xs border ${
              status.startsWith("✓")
                ? "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900 text-green-700 dark:text-green-300"
                : status.startsWith("Error")
                ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300"
                : "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900"
            }`}>
              {status}
            </div>
          )}

          {ingested && (
            <div className="flex flex-wrap gap-2">
              {onNavigate && (
                <Button size="sm" variant="outline" className="h-8" onClick={() => onNavigate("search")}>
                  <Search className="h-3 w-3 mr-1" /> Test it in Search Tester
                </Button>
              )}
              {onNavigate && (
                <Button size="sm" variant="outline" className="h-8" onClick={() => onNavigate("vector")}>
                  <Database className="h-3 w-3 mr-1" /> See storage status
                </Button>
              )}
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
          <p className="text-xs text-muted-foreground text-center py-4">
            No documents ingested yet — upload a PDF or paste text above, or check the permanent mirror in Data Manager.
          </p>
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
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <Badge variant="outline" className="text-[9px] py-0">
                      {new Date(doc.uploadedAt).toLocaleDateString()}
                    </Badge>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0 text-muted-foreground hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20"
                      onClick={() => deleteDoc(doc.id, doc.filename)}
                      disabled={loading}
                      title="Remove from the DAK AI knowledge base"
                      aria-label={`Delete ${doc.filename}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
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
      {/* health + permanent mirror */}
      {stats.health && (
        <div className="space-y-1.5 mb-3">
          <SecurityRow
            label={`Server disk — ${stats.health.writable ? "writable" : "read-only (serverless)"}`}
            ok={!!stats.health.writable}
            okText={`${((stats.health.diskBytes || 0) / 1024).toFixed(1)} KB used`}
            badText="uploads go to the mirror only"
          />
          {stats.mirror && (
            <SecurityRow
              label="Permanent mirror (GitHub, private)"
              ok={!!stats.mirror.available}
              okText={stats.mirror.fileCount > 0 ? `${stats.mirror.fileCount} manual(s) kept forever` : "reachable — no manuals yet"}
              badText="unreachable right now"
            />
          )}
        </div>
      )}
      {stats.mirror && stats.mirror.files && stats.mirror.files.length > 0 && (
        <div className="mb-3 p-2.5 rounded-lg border border-border bg-muted/20">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-1.5">Mirrored manuals (survive redeploys)</p>
          <div className="space-y-1 max-h-32 overflow-y-auto dak-scroll">
            {stats.mirror.files.map((f: string) => (
              <p key={f} className="text-[10px] font-mono text-muted-foreground truncate">{f}</p>
            ))}
          </div>
        </div>
      )}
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
      {(stats.totalDocuments || 0) === 0 && (stats.mirror?.fileCount || 0) === 0 && (
        <div className="mt-3 p-3 rounded-lg border border-amber-200 bg-amber-50/60 dark:border-amber-900 dark:bg-amber-950/20 text-[10px] leading-[1.6] text-amber-800 dark:text-amber-300">
          <strong>This is why storage is empty:</strong> nothing has been ingested yet. The layer fills the moment you add a
          manual (Knowledge Upload → upload a PDF or paste text). DAK AI is not waiting for it — it already answers from the
          built-in Exam Knowledge Bank.
        </div>
      )}
      <div className="text-[10px] text-muted-foreground mt-3">
        Last updated: {new Date(stats.lastUpdated).toLocaleString()}
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: Knowledge Search Tester
// ============================================================================

function KnowledgeSearchPanel() {
  const [query, setQuery] = useState("");
  const [maxResults, setMaxResults] = useState(3);
  const [results, setResults] = useState<any[] | null>(null);
  const [meta, setMeta] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const runSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResults(null);
    try {
      const res = await fetch("/api/knowledge/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim(), maxResults }),
      });
      const data = await res.json();
      // The route returns { data: [...] } (and count) — accept both shapes.
      const list: any[] = Array.isArray(data?.data) ? data.data : Array.isArray(data?.results) ? data.results : [];
      setResults(list);
      setMeta(
        list.length > 0
          ? `${list.length} result(s) · source: ${list[0]?.source === "mirror" ? "permanent mirror" : list[0]?.source === "builtin" ? "built-in knowledge bank" : "uploaded manuals"}`
          : "No matches — try different words, or add the topic via Knowledge Upload."
      );
    } catch (err: unknown) {
      setMeta(`Error: ${err instanceof Error ? err.message : "search failed"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-3">
        <Search className="h-4 w-4 text-primary" />
        <h3 className="font-bold text-sm">Knowledge Search Tester</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Test exactly what DAK AI retrieves from the knowledge layer for a question — the same
        search the chat uses under the hood. Verify uploads are findable before relying on them.
      </p>
      <div className="space-y-3">
        <div className="flex gap-2">
          <Input
            placeholder="e.g. business hours of post offices"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !loading && runSearch()}
            className="flex-1"
            disabled={loading}
          />
          <select
            value={maxResults}
            onChange={(e) => setMaxResults(Number(e.target.value))}
            className="px-2 rounded-md border border-border bg-background text-xs"
            aria-label="Max results"
          >
            {[1, 3, 5, 10].map((n) => (
              <option key={n} value={n}>top {n}</option>
            ))}
          </select>
          <Button onClick={runSearch} disabled={loading || !query.trim()}>
            {loading ? <><Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> Searching...</> : <><Search className="h-4 w-4 mr-1.5" /> Search</>}
          </Button>
        </div>
        {meta && <div className="text-[10px] text-muted-foreground">{meta}</div>}
        {results && results.length > 0 && (
          <div className="space-y-1.5 max-h-72 overflow-y-auto dak-scroll">
            {results.map((r, i) => (
              <div key={i} className="p-2 rounded-md border border-border text-xs">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-semibold truncate">{r.title || r.filename || `Result ${i + 1}`}</span>
                  {typeof r.score === "number" && (
                    <Badge variant="outline" className="text-[9px] py-0 flex-shrink-0">
                      score {(r.score * 100).toFixed(0)}%
                    </Badge>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed line-clamp-4">{r.content || r.text || ""}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

// ============================================================================
// PANEL: Live AI Ping
// ============================================================================

function LivePingPanel() {
  const [ping, setPing] = useState<any>(null);
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState("");

  const runPing = async () => {
    setLoading(true);
    setNote("");
    try {
      const res = await fetch("/api/ai-status?ping=true");
      const data = await res.json();
      setPing(data.ping || null);
      setProviders(Array.isArray(data.providers) ? data.providers : []);
      if (data.ping && !data.ping.attempted) setNote(data.ping.reason || "Throttled — wait and retry.");
    } catch (err: unknown) {
      setNote(`Error: ${err instanceof Error ? err.message : "ping failed"}`);
    } finally {
      setLoading(false);
    }
  };

  const pings = ping?.pings ? Object.entries<any>(ping.pings) : [];

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">Live AI Ping</h3>
        </div>
        <Button size="sm" onClick={runPing} disabled={loading}>
          {loading ? <><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Pinging...</> : <><Zap className="h-3 w-3 mr-1" /> Run live test</>}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Sends one tiny request to every configured AI provider and shows who actually answers,
        with latency and the exact upstream error for anyone who fails. Throttled server-side to
        one run per 30 seconds.
      </p>

      {/* Configured provider keys + previews */}
      <div className="space-y-1.5 mb-3">
        {providers.map((p) => (
          <div key={p.id} className="flex items-center justify-between gap-2 p-2 rounded-md border border-border text-xs">
            <div className="min-w-0">
              <span className="font-semibold">{p.name}</span>
              <span className="text-[10px] text-muted-foreground"> · {p.model}</span>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {p.keyPreview && <code className="text-[9px] text-muted-foreground">{p.keyPreview}</code>}
              <Badge variant="outline" className={`text-[9px] py-0 ${p.configured ? "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400" : "border-slate-400 dark:border-slate-600 text-slate-500 dark:text-slate-400"}`}>
                {p.configured ? "key set" : "no key"}
              </Badge>
            </div>
          </div>
        ))}
      </div>

      {ping && ping.attempted && (
        <div className="space-y-2">
          <div className={`p-2 rounded-md text-xs border ${ping.ok ? "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900 text-green-700 dark:text-green-300" : "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300"}`}>
            <strong>{ping.ok ? "Live engines: " : "No engine answered. "}</strong>
            {ping.ok ? (ping.liveEngines || []).join(", ") : ""} — {ping.reason}
          </div>
          {pings.map(([id, p]) => (
            <div key={id} className="p-2 rounded-md border border-border">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className="font-semibold text-xs">{id}</span>
                <div className="flex items-center gap-1.5">
                  {typeof p.latencyMs === "number" && <Badge variant="outline" className="text-[9px] py-0">{p.latencyMs}ms</Badge>}
                  <Badge variant="outline" className={`text-[9px] py-0 ${p.ok ? "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400" : "border-red-400 dark:border-red-700 text-red-600 dark:text-red-400"}`}>
                    {p.ok ? <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" /> : <AlertCircle className="h-2.5 w-2.5 mr-0.5" />} {p.ok ? "alive" : "failed"}
                  </Badge>
                </div>
              </div>
              <div className="text-[10px] text-muted-foreground">{p.reason}</div>
              {p.sample && <div className="mt-1 text-[10px] font-mono text-muted-foreground">reply: “{p.sample}”</div>}
            </div>
          ))}
        </div>
      )}
      {note && <div className="mt-2 p-2 rounded-md text-xs border bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-300">{note}</div>}
    </Card>
  );
}

// ============================================================================
// PANEL: Session & Security
// ============================================================================

// Status row used by the Session & Security panel (module level — never
// re-created during render).
function SecurityRow({ label, ok, okText, badText }: { label: string; ok: boolean; okText: string; badText: string }) {
  return (
    <div className="flex items-center justify-between gap-2 p-2 rounded-md border border-border text-xs">
      <span className="font-semibold">{label}</span>
      <Badge variant="outline" className={`text-[9px] py-0 ${ok ? "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400" : "border-amber-400 dark:border-amber-700 text-amber-600 dark:text-amber-400"}`}>
        {ok ? <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" /> : <AlertCircle className="h-2.5 w-2.5 mr-0.5" />} {ok ? okText : badText}
      </Badge>
    </div>
  );
}

function SessionSecurityPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [diag, setDiag] = useState<any>(null);
  const [session, setSession] = useState<{ role: string; minutes: number } | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [verifyRes, diagRes] = await Promise.all([
        fetch("/api/admin/verify", { headers: adminHeaders(adminToken) }),
        fetch("/api/admin/diagnostics", { headers: adminHeaders(adminToken) }),
      ]);
      const verifyData = await verifyRes.json().catch(() => null);
      if (verifyRes.ok && verifyData?.status === "success") {
        setSession({ role: verifyData.role, minutes: verifyData.expiresMinutes });
      }
      const diagData = await diagRes.json().catch(() => null);
      if (diagRes.ok && diagData?.status === "success") setDiag(diagData);
    } catch {
      // surfaced by the empty state below
    }
    setLoading(false);
  }, [adminToken]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [verifyRes, diagRes] = await Promise.all([
          fetch("/api/admin/verify", { headers: adminHeaders(adminToken) }),
          fetch("/api/admin/diagnostics", { headers: adminHeaders(adminToken) }),
        ]);
        const verifyData = await verifyRes.json().catch(() => null);
        if (mounted && verifyRes.ok && verifyData?.status === "success") {
          setSession({ role: verifyData.role, minutes: verifyData.expiresMinutes });
        }
        const diagData = await diagRes.json().catch(() => null);
        if (mounted && diagRes.ok && diagData?.status === "success") setDiag(diagData);
      } catch {}
      if (mounted) setLoading(false);
    })();
    return () => { mounted = false; };
  }, [adminToken]);

  if (loading) return <div className="p-6 text-center text-xs text-muted-foreground">Loading session & security status...</div>;

  const sec = diag?.security;
  const runtime = diag?.runtime;

  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            <h3 className="font-bold text-sm">Session & Security</h3>
          </div>
          <Button size="sm" variant="ghost" onClick={load}>
            <RefreshCw className="h-3 w-3 mr-1" /> Refresh
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="p-2 rounded-md bg-muted/30 text-center">
            <div className="text-lg font-bold">{session?.role || "—"}</div>
            <div className="text-[9px] uppercase text-muted-foreground">Role</div>
          </div>
          <div className="p-2 rounded-md bg-muted/30 text-center">
            <div className="text-lg font-bold">{session ? `${session.minutes}m` : "—"}</div>
            <div className="text-[9px] uppercase text-muted-foreground">Session left</div>
          </div>
          <div className="p-2 rounded-md bg-muted/30 text-center">
            <div className="text-lg font-bold">{sec ? `${sec.otpExpiryMinutes}m / ${sec.otpMaxAttempts}` : "—"}</div>
            <div className="text-[9px] uppercase text-muted-foreground">OTP life / tries</div>
          </div>
        </div>
        <div className="space-y-1.5">
          <SecurityRow label="Auth vault (salt + password)" ok={!!sec?.vaultArmed} okText="armed" badText="not configured" />
          <SecurityRow
            label={`OTP email road → ${sec?.contact?.emailMasked || "no email"}`}
            ok={!!sec?.emailRoad?.configured}
            okText="configured"
            badText={`missing: ${(sec?.emailRoad?.missing || []).join(", ")}`}
          />
          <SecurityRow
            label={`OTP SMS road → ${sec?.contact?.mobileMasked || "no mobile"}`}
            ok={!!sec?.smsRoad?.configured}
            okText="configured"
            badText={`missing: ${(sec?.smsRoad?.missing || []).join(", ")}`}
          />
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">
          Secrets never leave the server — this view shows only configured booleans and masked contacts.
        </p>
      </Card>

      {/* AI provider configuration + last known diagnostics */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">AI Engines (server view)</h3>
        </div>
        <div className="space-y-1.5">
          {(diag?.ai?.providers || []).map((p: any) => (
            <div key={p.id} className="p-2 rounded-md border border-border text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">{p.name}</span>
                <Badge variant="outline" className={`text-[9px] py-0 ${p.configured ? "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400" : "border-slate-400 dark:border-slate-600 text-slate-500 dark:text-slate-400"}`}>
                  {p.configured ? "key set" : "no key"}
                </Badge>
              </div>
              <div className="text-[10px] text-muted-foreground mt-0.5">models: {p.model}</div>
              {p.lastDiagnostic && (
                <div className={`text-[10px] mt-0.5 ${p.lastDiagnostic.ok ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                  last call: {p.lastDiagnostic.ok ? `ok via ${p.lastDiagnostic.usedModel}` : `failed after ${p.lastDiagnostic.tried} attempt(s)${p.lastDiagnostic.lastError ? ` — ${p.lastDiagnostic.lastError}` : ""}`}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Runtime health */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Wrench className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">Runtime Health (this instance)</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <div className="p-2 rounded-md bg-muted/30 text-center">
            <div className="text-sm font-bold">{runtime ? `${Math.floor(runtime.uptimeSeconds / 60)}m ${runtime.uptimeSeconds % 60}s` : "—"}</div>
            <div className="text-[9px] uppercase text-muted-foreground">Uptime</div>
          </div>
          <div className="p-2 rounded-md bg-muted/30 text-center">
            <div className="text-sm font-bold">{runtime ? `${runtime.memoryRssMb} MB` : "—"}</div>
            <div className="text-[9px] uppercase text-muted-foreground">Memory (RSS)</div>
          </div>
          <div className="p-2 rounded-md bg-muted/30 text-center">
            <div className="text-sm font-bold">{runtime ? `${runtime.heapUsedMb} MB` : "—"}</div>
            <div className="text-[9px] uppercase text-muted-foreground">Heap used</div>
          </div>
          <div className="p-2 rounded-md bg-muted/30 text-center">
            <div className="text-sm font-bold">{runtime?.nodeVersion || "—"}</div>
            <div className="text-[9px] uppercase text-muted-foreground">Node · {runtime?.platform || "—"}</div>
          </div>
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">
          Serverless instances recycle — uptime resets are normal. Checked {runtime ? new Date(runtime.checkedAt).toLocaleTimeString() : "—"}.
        </p>
      </Card>
    </div>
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
                    ? "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400"
                    : p.status === "external"
                    ? "border-blue-400 dark:border-blue-700 text-blue-600 dark:text-blue-400"
                    : "border-red-400 dark:border-red-700 text-red-600 dark:text-red-400"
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
  const adminToken = useContext(AdminTokenContext);
  const [testResults, setTestResults] = useState<Record<string, { status: number; ms: number; ok: boolean }>>({});
  const [testingEndpoint, setTestingEndpoint] = useState<string | null>(null);

  const endpoints = [
    { method: "GET", path: "/api/ai-status", desc: "AI provider key status (?ping=true live-tests every configured key)" },
    { method: "GET", path: "/api/admin/diagnostics", desc: "Server, PostgreSQL database & security diagnostics" },
    { method: "POST", path: "/api/study-assistant", desc: "DAK AI chat (GLM + RAG)" },
    { method: "POST", path: "/api/advisory/recommend", desc: "Scheme recommendation AI explanation" },
    { method: "POST", path: "/api/knowledge/ingest", desc: "PDF ingestion + chunking + embeddings" },
    { method: "POST", path: "/api/knowledge/query", desc: "Knowledge layer semantic search" },
    { method: "POST", path: "/api/admin/auth", desc: "Admin 2FA login (password + OTP) — every step recorded to the login log" },
    { method: "GET", path: "/api/admin/verify", desc: "Admin token verification" },
    { method: "GET", path: "/api/admin/authlog", desc: "Admin login activity log (capped, clearable)" },
    { method: "POST", path: "/api/admin/authlog", desc: "{ action: 'clear' } — wipe the login log" },
    { method: "GET", path: "/api/visit/admin", desc: "Door Book admin view — register + permanent counter" },
    { method: "POST", path: "/api/visit/admin", desc: "{ action: 'clear-names' | 'wipe-all' } — delete register data, counts stay" },
    { method: "GET", path: "/api/official-orders", desc: "Live India Post Orders & Notices feed (30-min cache)" },
    { method: "GET", path: "/api/pincode", desc: "Post-office lookup by PIN or name (native, 24-h cache)" },
    { method: "GET", path: "/api/geocode", desc: "Place → coordinates for the post-office map (Nominatim)" },
  ];

  const testEndpoint = async (e: { method: string; path: string }) => {
    const key = `${e.method}-${e.path}`;
    setTestingEndpoint(key);
    const start = Date.now();
    try {
      const url = e.path === "/api/pincode" ? "/api/pincode?pin=110001" : e.path === "/api/geocode" ? "/api/geocode?q=New+Delhi" : e.path;
      const res = await fetch(url, {
        method: e.method === "GET" ? "GET" : "POST",
        headers: {
          "Content-Type": "application/json",
          ...adminHeaders(adminToken),
        },
        body: e.method === "POST" ? JSON.stringify({ ping: true }) : undefined,
      });
      const ms = Date.now() - start;
      setTestResults((prev) => ({
        ...prev,
        [key]: { status: res.status, ms, ok: res.ok || res.status === 400 || res.status === 401 },
      }));
    } catch {
      setTestResults((prev) => ({
        ...prev,
        [key]: { status: 0, ms: Date.now() - start, ok: false },
      }));
    } finally {
      setTestingEndpoint(null);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <SettingsIcon className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">API Endpoints Configuration &amp; Live Tester</h3>
        </div>
        <span className="text-[10px] text-muted-foreground">{endpoints.length} Registered Endpoints</span>
      </div>
      <div className="space-y-1.5">
        {endpoints.map((e) => {
          const key = `${e.method}-${e.path}`;
          const res = testResults[key];
          const isTesting = testingEndpoint === key;

          return (
            <div key={key} className="p-2.5 rounded-lg border border-border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`text-[9px] py-0 font-mono ${
                      e.method === "GET"
                        ? "border-blue-400 dark:border-blue-700 text-blue-600 dark:text-blue-400"
                        : "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400"
                    }`}
                  >
                    {e.method}
                  </Badge>
                  <code className="font-mono text-[11px] font-bold">{e.path}</code>
                </div>
                <div className="text-[10px] text-muted-foreground mt-0.5">{e.desc}</div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {res && (
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    res.ok
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                      : "bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/20"
                  }`}>
                    {res.status > 0 ? `HTTP ${res.status}` : "Error"} ({res.ms}ms)
                  </span>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 text-[10px] px-2.5"
                  onClick={() => testEndpoint(e)}
                  disabled={isTesting}
                >
                  {isTesting ? <Loader2 className="h-3 w-3 animate-spin" /> : "Test Endpoint"}
                </Button>
              </div>
            </div>
          );
        })}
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

  const runDiagnostics = useCallback(async () => {
    setLoading(true);
    const results: { name: string; status: string; detail: string }[] = [];

    // Check 1: Server Health
    try {
      const res = await fetch("/api/admin/verify");
      const ok = res.status === 401 || res.ok;
      results.push({ name: "Next.js App Server", status: ok ? "pass" : "fail", detail: ok ? "Server runtime responding" : `HTTP ${res.status}` });
    } catch {
      results.push({ name: "Next.js App Server", status: "fail", detail: "Not responding" });
    }

    // Check 2: Database (Supabase PostgreSQL)
    try {
      const res = await fetch("/api/admin/diagnostics", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      if (data.database?.connected) {
        results.push({
          name: "Supabase PostgreSQL Database",
          status: "pass",
          detail: `Connected (${data.database.latencyMs}ms) · ${data.database.savedQuotes} quotes, ${data.database.userBookmarks} bookmarks`,
        });
      } else if (data.database?.configured) {
        results.push({ name: "Supabase PostgreSQL Database", status: "fail", detail: data.database.error || "Connection failed" });
      } else {
        results.push({ name: "Supabase PostgreSQL Database", status: "fail", detail: "DATABASE_URL not configured" });
      }
    } catch {
      results.push({ name: "Supabase PostgreSQL Database", status: "fail", detail: "Diagnostic endpoint failed" });
    }

    // Check 3: AI Engine Health
    try {
      const res = await fetch("/api/ai-status");
      const data = await res.json();
      const configuredNames = (data.providers || []).filter((p: any) => p.configured).map((p: any) => p.name);
      results.push({
        name: "AI Engine Configuration",
        status: "pass",
        detail: configuredNames.length > 0 ? `Active: ${configuredNames.join(", ")}` : "Built-in offline knowledge fallback",
      });
    } catch {
      results.push({ name: "AI Engine Configuration", status: "fail", detail: "Status check failed" });
    }

    // Check 4: Knowledge Base Layer
    try {
      const res = await fetch("/api/knowledge/ingest?action=status", { headers: adminHeaders(adminToken) });
      const data = await res.json();
      results.push({
        name: "Postal Knowledge Layer",
        status: res.ok ? "pass" : "fail",
        detail: `${data.data?.totalDocuments || 0} documents, ${data.data?.totalChunks || 0} syllabus chunks`,
      });
    } catch {
      results.push({ name: "Postal Knowledge Layer", status: "fail", detail: "Ingest endpoint unreachable" });
    }

    // Check 5: Semantic Search Vector Query
    try {
      const res = await fetch("/api/knowledge/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: "PO Guide", maxResults: 1 }),
      });
      results.push({ name: "Knowledge Semantic Search", status: res.ok ? "pass" : "fail", detail: res.ok ? "Vector & keyword query responding" : `HTTP ${res.status}` });
    } catch {
      results.push({ name: "Knowledge Semantic Search", status: "fail", detail: "Query failed" });
    }

    // Check 6: PWA Manifest & Static Assets
    try {
      const res = await fetch("/manifest.json");
      results.push({ name: "PWA Web App Manifest", status: res.ok ? "pass" : "fail", detail: res.ok ? "manifest.json valid & served" : `HTTP ${res.status}` });
    } catch {
      results.push({ name: "PWA Web App Manifest", status: "fail", detail: "Manifest failed to load" });
    }

    setChecks(results);
    setLoading(false);
  }, [adminToken]);

  useEffect(() => {
    runDiagnostics();
  }, [runDiagnostics]);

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
            <Badge variant="outline" className={`text-[9px] py-0 ${c.status === "pass" ? "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400" : "border-red-400 dark:border-red-700 text-red-600 dark:text-red-400"}`}>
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
  const [copied, setCopied] = useState(false);

  const copySpec = async () => {
    if (!response) return;
    try {
      await navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard blocked — selection fallback below stays available
    }
  };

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
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Feature specification</span>
              <Button size="sm" variant="ghost" className="h-6 px-2 text-[10px]" onClick={copySpec}>
                {copied ? <><CheckCircle2 className="h-3 w-3 mr-1 text-green-600 dark:text-green-400" /> Copied</> : <><Copy className="h-3 w-3 mr-1" /> Copy spec</>}
              </Button>
            </div>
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
      // Send the recent conversation as history so the discussion keeps
      // context across turns (same contract as the public DAK AI chat).
      const history = messages.slice(-8).map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content,
      }));
      const res = await fetch("/api/study-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Developer console discussion: ${userMsg}`,
          history,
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
