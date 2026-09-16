"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, Download, Filter } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { postalCalendar2026, calendarStats, type HolidayEntry } from "@/data/postalCalendarData";
import BackBar from "./BackBar";

const typeColors: Record<HolidayEntry["type"], string> = {
  Gazetted: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300 border-red-300 dark:border-red-900",
  Restricted: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-300 dark:border-amber-900",
  "Postal Holiday": "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border-purple-300 dark:border-purple-900",
  "Exam Date": "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border-blue-300 dark:border-blue-900",
  "Important Date": "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300 border-green-300 dark:border-green-900",
};

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function PostalCalendar({ onBack }: { onBack?: () => void }) {
  const [filter, setFilter] = useState<string>("All");
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);

  const filters = ["All", "Gazetted", "Restricted", "Postal Holiday", "Exam Date", "Important Date"];

  const filtered = useMemo(() => {
    let result = postalCalendar2026;
    if (filter !== "All") result = result.filter((h) => h.type === filter);
    if (selectedMonth !== null) {
      result = result.filter((h) => parseInt(h.date.split("-")[1]) - 1 === selectedMonth);
    }
    return result.sort((a, b) => a.date.localeCompare(b.date));
  }, [filter, selectedMonth]);

  const downloadCSV = () => {
    const headers = "Date,Day,Name,Type,Circle,Notes\n";
    const rows = filtered.map((h) =>
      `${h.date},${h.day},"${h.name}",${h.type},${h.circle || ""},"${h.notes || ""}"`
    ).join("\n");
    const csv = headers + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dak-os-postal-calendar-2026.csv";
    a.click();
  };

  return (
    <div className="space-y-3">
      {/* Sticky back row — this section hides from the sidebar, so the way
          back to the Dashboard stays pinned and always one tap away. */}
      {onBack && <BackBar onBack={onBack} label="Dashboard" />}

      <header className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg dak-gradient flex items-center justify-center shadow-md">
          <Calendar className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-bold tracking-tight">Postal Calendar 2026</h1>
            <Badge variant="outline" className="text-[10px] py-0">{calendarStats.totalEntries} entries</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {calendarStats.gazetted} Gazetted · {calendarStats.restricted} Restricted · {calendarStats.postalHolidays} Postal · {calendarStats.examDates} Exam · {calendarStats.importantDates} Important
          </p>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-xs" onClick={downloadCSV}>
          <Download className="h-3.5 w-3.5 mr-1" /> CSV
        </Button>
      </header>

      {/* Filters */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <Filter className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
        {filters.map((f) => (
          <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setFilter(f)}>
            {f}
          </Button>
        ))}
      </div>

      {/* Month selector */}
      <div className="flex items-center gap-1 flex-wrap">
        <Button variant={selectedMonth === null ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setSelectedMonth(null)}>
          All Months
        </Button>
        {monthNames.map((m, i) => (
          <Button key={m} variant={selectedMonth === i ? "default" : "outline"} size="sm" className="text-xs h-7" onClick={() => setSelectedMonth(i)}>
            {m.slice(0, 3)}
          </Button>
        ))}
      </div>

      {/* Calendar entries */}
      <div className="space-y-1.5">
        {filtered.map((h, i) => {
          const dateObj = new Date(h.date);
          const month = monthNames[dateObj.getMonth()];
          return (
            <motion.div
              key={`${h.date}-${h.name}`}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.3) }}
            >
              <Card className="p-2.5 flex items-start gap-3 hover:bg-muted/30 transition-colors">
                {/* Date block */}
                <div className="flex flex-col items-center justify-center w-12 flex-shrink-0">
                  <div className="text-[8px] uppercase text-muted-foreground">{month.slice(0, 3)}</div>
                  <div className="text-lg font-bold leading-tight">{dateObj.getDate()}</div>
                  <div className="text-[8px] text-muted-foreground">{h.day.slice(0, 3)}</div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-xs">{h.name}</span>
                    <Badge variant="outline" className={`text-[9px] py-0 ${typeColors[h.type]}`}>
                      {h.type}
                    </Badge>
                    {h.circle && (
                      <Badge variant="outline" className="text-[9px] py-0">Circle: {h.circle}</Badge>
                    )}
                  </div>
                  {h.notes && <p className="text-[10px] text-muted-foreground mt-0.5">{h.notes}</p>}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="p-8 text-center">
          <Calendar className="h-8 w-8 mx-auto text-muted-foreground mb-2 opacity-50" />
          <p className="text-xs text-muted-foreground">No entries for this filter.</p>
        </Card>
      )}

      {/* Legend */}
      <Card className="p-3 bg-muted/20">
        <div className="flex items-center gap-3 flex-wrap text-[10px]">
          <span className="font-semibold text-muted-foreground">Legend:</span>
          {Object.entries(typeColors).map(([type, color]) => (
            <Badge key={type} variant="outline" className={`text-[9px] py-0 ${color}`}>
              {type}
            </Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}
