import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type SeriesStatProps = {
  /** Figma: Size (variant) */
  size?: "large" | "small";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Value (text) */
  value?: string;
  /** Figma: Comparison (text) */
  comparison?: string;
  /** Figma: Show swatch (boolean) */
  showSwatch?: boolean;
  /** Figma: Show change (boolean) */
  showChange?: boolean;
};

/** One DS Series stat: one series' headline value under or beside a chart, tied to it by the same colour swatch and name. */
export function SeriesStat({ size = "large", label = "Haircut", value = "98", comparison = "Up 8 on last week", showSwatch = true, showChange = true }: SeriesStatProps) {
  return (
    <div style={stack("2px")}>
      <span className="label-sm" style={{ ...row, gap: 6, ...muted }}>{showSwatch && <span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: series[0] }} />}{label}</span>
      <span className={size === "large" ? "numeric-lg" : "numeric-md"}>{value}</span>
      {showChange && <span className="body-xs" style={muted}>{comparison}</span>}
    </div>
  );
}
