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
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BackBar from "./BackBar";

type DevTab =
  | "doorbook"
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
    { id: "doorbook", label: "Door Book", icon: BookUser },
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
          {tab === "doorbook" && <DoorBookPanel />}
          {tab === "knowledge" && <KnowledgeUploadPanel />}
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
// PANEL: Door Book — the visitor register (owner request 6 Nov)
// ============================================================================

interface DoorEntry {
  name: string;
  firstSeen: number;
}

function DoorBookPanel() {
  const adminToken = useContext(AdminTokenContext);
  const [entries, setEntries] = useState<DoorEntry[] | null>(null);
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
          if (data.status === "success") setEntries(data.entries as DoorEntry[]);
          else setError(data.error || "The register could not be read.");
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
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="p-2 rounded-md bg-muted/30 text-center">
              <div className="text-lg font-bold">{entries.length}</div>
              <div className="text-[9px] uppercase text-muted-foreground">Signatures</div>
            </div>
            <div className="p-2 rounded-md bg-muted/30 text-center">
              <div className="text-[13px] font-bold leading-[1.9]">{fmt(latest!)}</div>
              <div className="text-[9px] uppercase text-muted-foreground">Latest signature</div>
            </div>
          </div>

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
    "operations", "business", "citizen-services", "analytics", "knowledge-graph",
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

  const deleteDoc = async (docId: string, filename: string) => {
    if (!window.confirm(`Remove "${filename}" from the knowledge index?`)) return;
    setLoading(true);
    try {
      const res = await fetch("/api/knowledge/ingest", {
        method: "POST",
        headers: adminHeaders(adminToken, true),
        body: JSON.stringify({ action: "delete", docId }),
      });
      const data = await res.json();
      setStatus(data.status === "success" ? `Removed ${filename} from the index.` : `Error: ${data.error}`);
      if (data.status === "success") loadDocs();
    } catch (err: unknown) {
      setStatus(`Error: ${err instanceof Error ? err.message : "delete failed"}`);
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
                      title="Remove from knowledge index"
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
      const list: any[] = Array.isArray(data?.results) ? data.results : [];
      setResults(list);
      setMeta(
        list.length > 0
          ? `${list.length} result(s) · source: ${data.source || "knowledge layer"} · ${(data.tookMs ?? 0)}ms`
          : data?.note || "No matches — the knowledge layer may be empty (upload docs in Knowledge Upload)."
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
  const endpoints = [
    { method: "GET", path: "/api/ai-status", desc: "AI provider key status (?ping=true live-tests every configured key)" },
    { method: "POST", path: "/api/study-assistant", desc: "DAK AI chat (GLM + RAG)" },
    { method: "POST", path: "/api/advisory/recommend", desc: "Scheme recommendation AI explanation" },
    { method: "POST", path: "/api/knowledge/ingest", desc: "PDF ingestion + chunking + embeddings" },
    { method: "POST", path: "/api/knowledge/query", desc: "Knowledge layer semantic search" },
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
                    ? "border-blue-400 dark:border-blue-700 text-blue-600 dark:text-blue-400"
                    : "border-green-400 dark:border-green-700 text-green-600 dark:text-green-400"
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
