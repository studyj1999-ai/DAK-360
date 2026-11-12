import { CalendarClock, ExternalLink, RefreshCw } from "lucide-react";
import { CURRENT_SMALL_SAVINGS_SOURCE } from "@/data/currentSchemeRates";

function displayDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

export function CurrentRateStatus({ compact = false }: { compact?: boolean }) {
  const source = CURRENT_SMALL_SAVINGS_SOURCE;
  return <div className={`rounded-lg border border-sky-200 bg-sky-50/70 text-sky-950 dark:border-sky-900 dark:bg-sky-950/20 dark:text-sky-100 ${compact ? "p-2" : "p-3"}`}>
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="flex min-w-0 items-start gap-1.5"><CalendarClock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700 dark:text-sky-300" /><div><p className="text-[10px] font-bold">Current Government rate period</p><p className="mt-0.5 text-[9px] leading-3.5 text-sky-900/80 dark:text-sky-100/80">Effective: {displayDate(source.effectiveFrom)} · Valid until: {displayDate(source.effectiveTo)}</p></div></div>
      <a href={source.notificationUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-[9px] font-bold text-primary hover:underline">Official notice <ExternalLink className="h-3 w-3" /></a>
    </div>
    <p className="mt-1.5 flex items-start gap-1.5 text-[9px] leading-3.5 text-sky-900/80 dark:text-sky-100/80"><RefreshCw className="mt-0.5 h-3 w-3 shrink-0" /><span>Next period starts: <strong>{displayDate(source.nextPeriodStarts)}</strong>. DAK 360 refreshes displayed values only after the corresponding first-party notice is reviewed and verified.</span></p>
  </div>;
}
