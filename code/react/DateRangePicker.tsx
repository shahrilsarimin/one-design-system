import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type DateRangePickerProps = {
  /** Figma: Mode (variant) */
  mode?: "date-and-time" | "range" | "range-and-time";
  /** Figma: Show summary (boolean) */
  showSummary?: boolean;
  /** Figma: Start day (text) */
  startDay?: string;
  /** Figma: End day (text) */
  endDay?: string;
};

/** One DS Date range picker: picks a start and end date (and times) in typed date fields; the range and its length are said in words. */
export function DateRangePicker({ mode = "date-and-time", showSummary = true, startDay = "Fri 12 Dec", endDay = "Sun 14 Dec" }: DateRangePickerProps) {
  const [from, setFrom] = React.useState("2026-12-12"); const [to, setTo] = React.useState("2026-12-14"); const nights = Math.round((Date.parse(to) - Date.parse(from)) / 864e5);
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)") }}>
      <legend className="label-md" style={{ padding: 0 }}>Dates</legend>
      <div style={{ ...row, flexWrap: "wrap" }}>
        {mode !== "range" && mode !== "date-and-time" ? null : null}
        <label className="body-sm" style={stack("var(--space-stack-xs)")}>Depart<input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="body-md" style={{ ...fieldStyle(), height: 40 }} /></label>
        {mode !== "date-and-time" && <label className="body-sm" style={stack("var(--space-stack-xs)")}>Return<input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} className="body-md" style={{ ...fieldStyle(), height: 40 }} /></label>}
        {mode !== "range" && <label className="body-sm" style={stack("var(--space-stack-xs)")}>Time<input type="time" defaultValue="09:00" className="body-md" style={{ ...fieldStyle(), height: 40 }} /></label>}
      </div>
      {showSummary && <span aria-live="polite" className="body-sm" style={muted}>{nights > 0 ? `${startDay} to ${endDay} · ${nights} night${nights === 1 ? "" : "s"}` : startDay}</span>}
    </fieldset>
  );
}
