import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type ChartTooltipProps = {
  /** Figma: Type (variant) */
  type?: "single" | "multi-series";
  /** Figma: Date (text) */
  date?: string;
};

/** One DS Chart tooltip: the exact values at one point in a chart, on hover and keyboard focus; the same values are in the chart's data table. */
export function ChartTooltip({ type = "single", date = "Fri 5 Dec" }: ChartTooltipProps) {
  return (
    <div role="tooltip" style={{ ...card, boxShadow: "var(--elevation-3)", padding: "10px 12px", width: "fit-content", minWidth: 160, ...stack("4px") }}>
      <span className="label-sm">{date}</span>
      {(type === "multi-series" ? [["Haircut", "20"], ["Colour", "14"], ["Treatment", "8"]] : [["Bookings", "42"]]).map(([k, v], i) => <span key={k} className="body-sm" style={{ ...row, gap: 8, justifyContent: "space-between" }}><span style={{ ...row, gap: 6 }}><span aria-hidden style={{ width: 8, height: 8, borderRadius: 2, background: series[i] }} />{k}</span><span className="label-sm" style={{ fontVariantNumeric: "tabular-nums" }}>{v}</span></span>)}
    </div>
  );
}
