"use client";

import { useState, useEffect } from "react";
import { CalendarDays, Keyboard, RotateCcw } from "lucide-react";

/**
 * DobInput — one date-of-birth field, three ways to enter it.
 *
 * Type the digits (15071999 becomes 15-07-1999 as you go), switch to the
 * calendar and pick, or reset and start over. Born inside the PLI/RPLI DOB
 * check card, now the single DOB entry used wherever an age rule decides
 * the answer — insurance premiums, SCSS/SSA age gates, claim estimates.
 *
 * The parent owns the ISO value ("1999-07-15" or ""); DobInput owns the
 * typed text, the mode and the error state, and reports every committed
 * date through onIsoChange.
 */

// ─── digit formatting — shared by every DOB field in the app ────────────────

/** "15071999" → "15-07-1999": progressive DD-MM-YYYY while the user types. */
export function formatDobDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
}

/** "15-07-1999" → "1999-07-15" for the engines — null unless a real, past date. */
export function dobTextToIso(text: string): string | null {
  const digits = text.replace(/\D/g, "");
  if (digits.length !== 8) return null;
  const dd = Number(digits.slice(0, 2));
  const mm = Number(digits.slice(2, 4));
  const yyyy = Number(digits.slice(4));
  if (mm < 1 || mm > 12 || dd < 1 || dd > 31 || yyyy < 1900) return null;
  const d = new Date(yyyy, mm - 1, dd);
  if (d.getDate() !== dd || d.getMonth() !== mm - 1 || d.getFullYear() !== yyyy) return null;
  if (d.getTime() > Date.now()) return null;
  return `${yyyy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
}

/** "1999-07-15" → "15-07-1999": a calendar pick shown inside the typed box. */
export function isoToDobText(iso: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso.slice(8, 10)}-${iso.slice(5, 7)}-${iso.slice(0, 4)}` : "";
}

// ─── the component ──────────────────────────────────────────────────────────

interface DobInputProps {
  /** Field label shown above the input row (e.g. "Date of Birth"). */
  label: string;
  /** The parent's ISO date ("1999-07-15") — "" means no date chosen. */
  iso: string;
  /** Reports every committed change: a valid ISO string, or "" when cleared. */
  onIsoChange: (iso: string) => void;
  /** Calendar maximum (inclusive), e.g. five years back for PLI entry ages. */
  maxDate?: string;
  /** Override the typed-mode hint line. */
  hintType?: string;
  /** Override the calendar-mode hint line. */
  hintCalendar?: string;
  /** Override the invalid-date error line. */
  errorText?: string;
}

export default function DobInput({
  label,
  iso,
  onIsoChange,
  maxDate,
  hintType = "Type 15071999 → 15-07-1999",
  hintCalendar = "Picked from the calendar — or switch back to typing",
  errorText = "Check the date — type it as DD-MM-YYYY, e.g. 15071999.",
}: DobInputProps) {
  const [mode, setMode] = useState<"type" | "calendar">("type");
  const [text, setText] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (iso) {
      const formatted = isoToDobText(iso);
      if (formatted !== text) {
        setText(formatted);
        setError(false);
      }
    } else if (!iso && text.length === 10) {
      setText("");
    }
  }, [iso]);

  /** Typed entry — auto-formats 15071999 into 15-07-1999 and auto-chooses the date. */
  const onType = (raw: string) => {
    const formatted = formatDobDigits(raw);
    const parsed = dobTextToIso(formatted);
    setText(formatted);
    setError(!parsed && formatted.replace(/\D/g, "").length === 8);
    onIsoChange(parsed ?? "");
  };

  /** Calendar entry — mirrors the pick into the typed box. */
  const onCalendar = (value: string) => {
    setText(isoToDobText(value));
    setError(false);
    onIsoChange(value);
  };

  /** Reset — clears the typed box, the calendar pick and the chosen date. */
  const reset = () => {
    setText("");
    setError(false);
    onIsoChange("");
  };

  return (
    <div>
      <label className="mb-2 block text-[10px] font-bold text-muted-foreground">
        <CalendarDays className="mr-1 inline h-3 w-3" />
        {label}
      </label>
      <div className="flex items-stretch gap-1.5">
        {mode === "type" ? (
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="DD-MM-YYYY"
            value={text}
            onChange={(e) => onType(e.target.value)}
            aria-label={`${label} — type 15071999 and it becomes 15-07-1999`}
            className="h-10 min-w-0 flex-1 rounded-xl border bg-background px-3 text-[13px] font-black tabular-nums tracking-[0.04em] focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        ) : (
          <input
            type="date"
            value={iso}
            max={maxDate}
            onChange={(e) => onCalendar(e.target.value)}
            aria-label={`${label} — pick from the calendar`}
            className="h-10 min-w-0 flex-1 rounded-xl border bg-background px-3 text-[13px] font-bold focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        )}
        <button
          type="button"
          onClick={() => setMode((m) => (m === "type" ? "calendar" : "type"))}
          title={mode === "type" ? "Switch to the calendar" : "Switch to typing"}
          aria-label={mode === "type" ? `Choose the ${label.toLowerCase()} from the calendar` : `Type the ${label.toLowerCase()} as digits`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-background text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          {mode === "type" ? <CalendarDays className="h-4 w-4" /> : <Keyboard className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={reset}
          title="Reset the date of birth"
          aria-label={`Reset the ${label.toLowerCase()}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-background text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
      {error ? (
        <p className="mt-1.5 text-[9px] font-bold text-amber-700 dark:text-amber-300">{errorText}</p>
      ) : (
        <p className="mt-1.5 text-[9px] font-semibold text-muted-foreground">
          {mode === "type" ? hintType : hintCalendar}
        </p>
      )}
    </div>
  );
}
