import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type CalendarProps = {
  /** Figma: View (variant) */
  view?: "week" | "month";
  /** Figma: Weekday label (text) */
  weekdayLabel?: string;
  /** Figma: Day label (text) */
  dayLabel?: string;
  /** Figma: Month (text) */
  month?: string;
};

/** One DS Calendar: month or week view as an ARIA grid: arrow keys move by day and week, the selected day is marked. */
export function Calendar({ view = "week", weekdayLabel, dayLabel, month = "December 2026" }: CalendarProps) {
  const [pick, setPick] = React.useState(2);
  return (
    <div role="grid" aria-label={month} style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
      <div role="row" style={{ display: "contents" }}>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d} role="columnheader" className="label-xs" style={{ ...muted, textAlign: "center" }}>{d}</span>)}</div>
      {Array.from({ length: 5 }, (_, w) => <div key={w} role="row" style={{ display: "contents" }}>{Array.from({ length: 7 }, (_, d) => { const n = w * 7 + d + 1; return <span key={d} role="gridcell" aria-selected={n === pick} tabIndex={n === pick ? 0 : -1} onClick={() => n <= 31 && setPick(n)} onKeyDown={(e) => { if (e.key === "ArrowRight") setPick(Math.min(pick + 1, 31)); if (e.key === "ArrowLeft") setPick(Math.max(pick - 1, 1)); if (e.key === "ArrowDown") setPick(Math.min(pick + 7, 31)); if (e.key === "ArrowUp") setPick(Math.max(pick - 7, 1)); }}
        className="body-sm" style={{ height: view === "week" ? 80 : 40, display: "grid", placeItems: "center", borderRadius: "var(--radius-sm)", background: n === pick ? "var(--color-text-primary)" : undefined, color: n === pick ? "var(--color-text-inverse)" : undefined, visibility: n > 31 ? "hidden" : undefined }}>{n <= 31 ? n : ""}</span>; })}</div>)}
    </div>
  );
}
