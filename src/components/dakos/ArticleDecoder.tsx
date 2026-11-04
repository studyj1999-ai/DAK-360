"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScanBarcode, AlertTriangle, CheckCircle2, ExternalLink, Info, Timer, Ban,
  Camera, Copy, Check, History, Trash2, Flashlight, Square, QrCode, XCircle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import StudyExpand from "./StudyExpand";
import {
  classifyScannedText,
  decodeArticleNumber,
  TRACK_URL,
  COUNTRY_NOTES,
} from "@/lib/articleNumber";

/* Barcode Scan — point at any article barcode or QR code and the number
 * appears on screen, even when the print below the barcode has worn away.
 * Live scanning uses the phone's on-device BarcodeDetector (nothing is
 * uploaded anywhere); typing the number works everywhere else. Decoding
 * follows the UPU S10 standard — our own presentation of it. */

const EXAMPLES = ["EE123456786IN", "RR234567892IN", "CP345678908IN"];

interface ScanEntry {
  text: string;
  at: number;
}

export default function ArticleDecoder() {
  const [value, setValue] = useState("");
  const [source, setSource] = useState<"camera" | "typed">("typed");
  const [history, setHistory] = useState<ScanEntry[]>([]);
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState("");
  const [torchOn, setTorchOn] = useState(false);
  const [torchAvailable, setTorchAvailable] = useState(false);
  const [copied, setCopied] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const detectorRef = useRef<any>(null);
  /* True between "Start scanning" and stop — survives across the async
   * permission prompt so a stream that resolves after Stop is still
   * released instead of leaving the camera light on. */
  const scanningRef = useRef(false);

  const result = useMemo(() => decodeArticleNumber(value), [value]);
  const cls = useMemo(() => classifyScannedText(value), [value]);
  const isArticle = cls.kind === "article";
  const trackable = isArticle && result.ok && !result.problem;

  /* ── camera lifecycle ── */
  const stopScan = useCallback(() => {
    scanningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    detectorRef.current = null;
    setScanning(false);
    setTorchOn(false);
    setTorchAvailable(false);
  }, []);

  useEffect(() => () => stopScan(), [stopScan]);

  const onCode = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;
      stopScan();
      try { navigator.vibrate?.(100); } catch { /* no vibe, no problem */ }
      setValue(text);
      setSource("camera");
      setHistory((h) => [{ text, at: Date.now() }, ...h.filter((x) => x.text !== text)].slice(0, 8));
    },
    [stopScan]
  );

  const startScan = async () => {
    setScanError("");
    const BD = (window as any).BarcodeDetector;
    if (!BD || !navigator.mediaDevices?.getUserMedia) {
      setScanError("This browser cannot scan live — Chrome on Android supports it. Type the number below instead; every other part works the same.");
      return;
    }
    // Build the detector before asking for the camera — if it cannot be
    // constructed, the user never sees a permission prompt for a scan
    // that can never run. Some Android builds reject an explicit format
    // list, so fall back to the detector's own defaults.
    try {
      let formats: string[] | undefined;
      try { formats = await BD.getSupportedFormats?.(); } catch { /* detector decides */ }
      try {
        detectorRef.current = formats?.length ? new BD({ formats }) : new BD();
      } catch {
        detectorRef.current = new BD();
      }
    } catch {
      setScanError("This browser cannot scan live — Chrome on Android supports it. Type the number below instead; every other part works the same.");
      return;
    }
    // Show the camera zone BEFORE the stream exists. The <video> element is
    // mounted by scanning=true — the stream needs it in the DOM to attach to.
    // (The old order attached to a ref that was still null: black box, no
    // preview, no detection on real phones.)
    scanningRef.current = true;
    setScanning(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      if (!scanningRef.current) {
        // Stop was pressed while the permission prompt was open — release
        // the camera instead of leaking it.
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;

      const track = stream.getVideoTracks()[0];
      try {
        const caps: any = track.getCapabilities?.();
        setTorchAvailable(Boolean(caps?.torch));
      } catch { /* no torch support */ }

      // Self-healing scan loop: on every frame it (re)attaches the stream
      // to the video if needed, waits for real picture data, then runs the
      // on-device detector. Nothing here can wedge: a missing element or an
      // unready frame simply waits one frame and tries again.
      const tick = async () => {
        if (!streamRef.current) return; // scan stopped
        const video = videoRef.current;
        if (video && video.srcObject !== streamRef.current) {
          video.srcObject = streamRef.current;
          video.play().catch(() => { /* retried on the next frame */ });
        }
        if (video && video.readyState >= 2) {
          try {
            const codes = await detectorRef.current?.detect(video);
            if (codes?.length && codes[0]?.rawValue) {
              onCode(String(codes[0].rawValue));
              return;
            }
          } catch { /* frame not ready yet — keep scanning */ }
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch (e: any) {
      const name = e?.name ?? "";
      setScanError(
        name === "NotAllowedError"
          ? "Camera permission was refused. Allow camera access for this site in your browser settings — or simply type the number below."
          : name === "NotFoundError"
          ? "No camera found on this device. Type the number below — every other part works."
          : "The camera could not start. Close other camera apps and try again, or type the number below."
      );
      stopScan();
    }
  };

  const toggleTorch = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;
    try {
      await track.applyConstraints({ advanced: [{ torch: !torchOn }] } as any);
      setTorchOn((t) => !t);
    } catch { /* some devices refuse the torch */ }
  };

  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard blocked — the number stays selectable on screen */ }
  };

  const countryNote = result.country
    ? result.country === "IN"
      ? "IN — booked in India."
      : `${result.country} — ${COUNTRY_NOTES[result.country] ?? "foreign origin"}; India Post handles the domestic leg only.`
    : "";

  return (
    <div className="space-y-2">
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <ScanBarcode className="h-4 w-4 text-primary" />
          <h3 className="font-bold text-sm">Barcode Scan</h3>
          <Badge variant="outline" className="ml-auto text-[8px] py-0">The number shows on screen</Badge>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Point at any article barcode or QR code — the hidden number appears on screen, even when the
          print below the barcode has worn away. Or type it manually; both roads decode it the same way.
        </p>

        {/* ── The scanner zone ── */}
        {!scanning ? (
          <div className="space-y-2">
            <button
              onClick={startScan}
              className="dak-lift group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 p-3 text-white shadow-md dak-glow transition-all"
            >
              <Camera className="h-4 w-4" />
              <span className="text-sm font-bold">Start scanning</span>
              <QrCode className="h-4 w-4 opacity-70 group-hover:scale-110 transition-transform" />
            </button>
            <p className="flex items-center gap-1 text-[9px] leading-3.5 text-muted-foreground">
              <Info className="h-2.5 w-2.5 flex-shrink-0" />
              Scanning runs entirely on your phone — barcodes and QR codes never leave the device. Works on
              Chrome for Android; elsewhere, type the number.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="relative overflow-hidden rounded-xl border border-sky-300/60 bg-black dak-glow">
              <video ref={videoRef} playsInline muted autoPlay className="aspect-video w-full object-cover" />
              {/* corner brackets + travelling scan line */}
              <div className="pointer-events-none absolute inset-6">
                <div className="absolute left-0 top-0 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-sky-300" />
                <div className="absolute right-0 top-0 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-sky-300" />
                <div className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-sky-300" />
                <div className="absolute bottom-0 right-0 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-sky-300" />
                <motion.div
                  className="absolute left-1 right-1 h-0.5 bg-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.9)]"
                  animate={{ top: ["4%", "92%", "4%"] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-bold text-white">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" /> scanning…
              </div>
              {torchAvailable && (
                <button
                  onClick={toggleTorch}
                  aria-label={torchOn ? "Turn torch off" : "Turn torch on"}
                  className={`absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full ${torchOn ? "bg-amber-400 text-black" : "bg-black/60 text-white"} transition-colors`}
                >
                  <Flashlight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <Button variant="outline" size="sm" className="w-full text-[11px]" onClick={stopScan}>
              <Square className="mr-1 h-3 w-3" /> Stop scanning
            </Button>
          </div>
        )}

        {scanError && (
          <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-amber-300/60 bg-amber-50/60 p-2 dark:border-amber-900 dark:bg-amber-950/20">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
            <p className="text-[10px] leading-4">{scanError}</p>
          </div>
        )}

        {/* ── The number on your screen ── */}
        {value.trim() !== "" && (
          <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="mt-3">
            <div className="rounded-xl border border-sky-300/60 bg-sky-50/50 p-2.5 dark:border-sky-900 dark:bg-sky-950/20">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[9px] font-bold uppercase tracking-widest text-sky-700 dark:text-sky-300">
                  The number on your screen
                </div>
                <Badge variant="outline" className="h-3.5 px-1 text-[8px] py-0 border-sky-400/50 dark:border-sky-700 text-sky-600 dark:text-sky-300">
                  {source === "camera" ? "via camera scan" : "typed"}
                </Badge>
              </div>
              <div className="mt-1.5 select-all break-all rounded-lg bg-card p-2.5 font-mono text-base font-black tracking-wider shadow-inner">
                {value}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <Badge variant="outline" className="h-4 px-1.5 text-[9px] py-0">{cls.label}</Badge>
                <div className="flex-1" />
                <Button size="sm" variant="outline" className="h-6 px-2 text-[10px]" onClick={copyValue}>
                  {copied ? <Check className="mr-1 h-3 w-3 text-emerald-600 dark:text-emerald-400" /> : <Copy className="mr-1 h-3 w-3" />}
                  {copied ? "Copied" : "Copy number"}
                </Button>
                {trackable && (
                  <Button size="sm" className="h-6 px-2 text-[10px]" onClick={() => window.open(TRACK_URL(result.input), "_blank", "noopener,noreferrer")}>
                    Track <ExternalLink className="ml-1 h-3 w-3" />
                  </Button>
                )}
                {cls.kind === "url" && (
                  <Button size="sm" className="h-6 px-2 text-[10px]" onClick={() => window.open(value, "_blank", "noopener,noreferrer")}>
                    Open link <ExternalLink className="ml-1 h-3 w-3" />
                  </Button>
                )}
                <Button size="sm" variant="ghost" className="h-6 px-2 text-[10px]" onClick={() => { setValue(""); setSource("typed"); }}>
                  <XCircle className="mr-1 h-3 w-3" /> Clear
                </Button>
              </div>
              <p className="mt-1.5 text-[9px] leading-3.5 text-muted-foreground">{cls.note}</p>
            </div>
          </motion.div>
        )}

        {/* ── The S10 anatomy — for postal article numbers ── */}
        {isArticle && result.ok && (
          <motion.div initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }} className="mt-2.5">
            <div className="rounded-lg border border-border bg-muted/30 p-2.5">
              <div className="flex items-baseline justify-center gap-0.5 font-mono">
                <span className="rounded bg-primary/15 px-1.5 py-0.5 text-sm font-bold text-primary">{result.prefix}</span>
                <span className="rounded bg-muted px-1.5 py-0.5 text-sm font-semibold">{result.digits}</span>
                <span className="rounded bg-violet-500/15 px-1.5 py-0.5 text-sm font-bold text-violet-600 dark:text-violet-300">{result.country}</span>
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-1 text-center text-[8px] text-muted-foreground">
                <span>service family</span>
                <span>serial number</span>
                <span>origin country</span>
              </div>
              {result.checkDigitOk !== undefined && (
                <div className="mt-1.5 flex justify-center">
                  {result.checkDigitOk ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[8px] font-bold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-2.5 w-2.5" /> S10 check digit matches — the number is internally consistent
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-red-400/50 dark:border-red-700 bg-red-500/10 px-2 py-0.5 text-[8px] font-bold text-red-600 dark:text-red-400">
                      <AlertTriangle className="h-2.5 w-2.5" /> Check digit should be {result.expectedCheckDigit} — likely a typo; re-scan or re-read
                    </span>
                  )}
                </div>
              )}
            </div>

            {result.profile ? (
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center gap-2 rounded-lg border border-border p-2">
                  <div className={`h-7 w-7 rounded-lg bg-gradient-to-br ${result.profile.gradient} flex items-center justify-center flex-shrink-0`}>
                    <Timer className="h-3.5 w-3.5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold">{result.profile.family}</div>
                    <div className="text-[10px] text-muted-foreground">{result.profile.note}</div>
                  </div>
                  <Badge variant="outline" className="shrink-0 border-primary/30 text-primary text-[9px] py-0">{result.profile.window}</Badge>
                </div>
                <div className="flex items-start gap-1.5 rounded-md bg-muted/40 p-1.5">
                  <Info className="mt-0.5 h-3 w-3 flex-shrink-0 text-muted-foreground" />
                  <p className="text-[9px] leading-3.5 text-muted-foreground">
                    {countryNote} The delivery window is indicative — distance and connectivity decide
                    the real date. Track the live trail on the official portal.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-amber-300/60 bg-amber-50/60 p-2 dark:border-amber-900 dark:bg-amber-950/20">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
                <p className="text-[10px] leading-4">{result.problem}</p>
              </div>
            )}
          </motion.div>
        )}

        {isArticle && !result.ok && result.problem && (
          <div className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-red-300/60 bg-red-50/60 p-2 dark:border-red-900 dark:bg-red-950/20">
            <Ban className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-red-500" />
            <p className="text-[10px] leading-4">{result.problem}</p>
          </div>
        )}

        {/* ── Manual entry — always available ── */}
        <div className="mt-3 border-t border-border pt-3">
          <div className="mb-1.5 flex items-center gap-1.5">
            <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Or type the number</span>
            <span className="text-[9px] text-muted-foreground">— the worn-print rescue works both ways</span>
          </div>
          <Input
            placeholder="e.g. EE123456786IN"
            value={value}
            onChange={(e) => {
              setValue(e.target.value.toUpperCase().replace(/[^A-Z0-9:/.\-_]/g, "").slice(0, 40));
              setSource("typed");
            }}
            className="font-mono tracking-wider"
          />
          <div className="mt-1.5 flex flex-wrap gap-1">
            <span className="text-[9px] text-muted-foreground self-center mr-0.5">Try:</span>
            {EXAMPLES.map((ex) => (
              <button key={ex} onClick={() => { setValue(ex); setSource("typed"); }}
                className="rounded-full bg-muted/60 px-2 py-0.5 font-mono text-[9px] font-medium hover:bg-muted transition-colors">
                {ex}
              </button>
            ))}
          </div>
        </div>

        {/* ── Scan history ── */}
        <AnimatePresence>
          {history.length > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="mt-3 border-t border-border pt-3">
                <div className="mb-1.5 flex items-center gap-1.5">
                  <History className="h-3 w-3 text-muted-foreground" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">This session&apos;s scans</span>
                  <button onClick={() => setHistory([])} className="ml-auto inline-flex items-center gap-0.5 text-[9px] text-muted-foreground hover:text-red-500 transition-colors">
                    <Trash2 className="h-2.5 w-2.5" /> Clear
                  </button>
                </div>
                <div className="max-h-32 space-y-1 overflow-y-auto dak-scroll">
                  {history.map((h) => (
                    <button key={h.text + h.at} onClick={() => { setValue(h.text); setSource("camera"); }}
                      className="flex w-full items-center gap-2 rounded-md border border-border bg-card p-1.5 text-left hover:border-primary/40 transition-colors">
                      <ScanBarcode className="h-3 w-3 flex-shrink-0 text-sky-500" />
                      <span className="min-w-0 flex-1 truncate font-mono text-[10px] font-semibold">{h.text}</span>
                      <span className="shrink-0 text-[8px] text-muted-foreground">
                        {new Date(h.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      <StudyExpand
        accent="sky"
        topics={[
          {
            title: "What the barcode actually carries",
            blocks: [
              {
                h: "The same 13 characters, drawn in bars",
                b: "India Post article labels print the number twice — once in bars (a Code 128 barcode) and once in human digits beneath it. The bars and the digits are the same S10 identity; when ink fades or a label tears, the barcode often survives longer than the print, which is exactly when scanning earns its keep.",
              },
              {
                h: "Where you meet barcodes and QR codes",
                b: "Speed Post and registered labels carry the article barcode; booking receipts and parcel documents increasingly carry QR codes; IPPB counters and shop counters carry payment QRs. One scanner in your pocket reads all of them — and tells you which is mail and which is not.",
              },
            ],
          },
          {
            title: "The check digit — catch a typo before the counter does",
            blocks: [
              {
                h: "The last digit is a witness",
                b: "In the 9-digit serial, the final digit is not part of the count — it is computed from the first eight, using UPU weights 8, 6, 4, 2, 3, 5, 9, 7: multiply, sum, then subtract from the next multiple of ten. If the digit you typed or scanned does not match, one character somewhere is wrong.",
              },
              {
                h: "Why that matters at the counter",
                b: "A mistyped article number books trouble: the tracking trail never starts, and the money-back claim on premium tiers needs the correct number. The check digit is the cheapest quality control in the whole postal chain — one multiplication table catching one fat-finger mistake.",
              },
            ],
          },
          {
            title: "Scanning safely — nothing leaves your phone",
            blocks: [
              {
                h: "On-device only",
                b: "The scan happens in your browser using the phone's own barcode detector. No image, no number, no QR content is uploaded, stored or shared by DAK-360 — the session history you see lives in the page and vanishes when you close it.",
              },
              {
                h: "Payment QRs are read, never paid",
                b: "If the camera lands on a UPI or payment QR, this tool only names it and stops there. Money movement belongs to your UPI app and your confirmation — a study tool never initiates a payment.",
              },
            ],
          },
        ]}
      />

      <p className="px-1 flex items-center gap-1 text-[9px] leading-3.5 text-muted-foreground">
        <CheckCircle2 className="h-2.5 w-2.5 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
        Numbering pattern: the UPU S10 standard used by postal operators worldwide. Live status always
        comes from the official tracker — this tool decodes, it does not track.
      </p>
    </div>
  );
}
