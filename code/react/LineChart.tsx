import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series as palette, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type LineChartProps = {
  /** Figma: Series (variant) */
  series?: "single" | "compare";
  /** Figma: Change (text) */
  change?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Value (text) */
  value?: string;
};

/** One DS Line chart: a trend over time; compare adds a dashed previous period. Up to 4 lines, labelled directly or with a legend. */
export function LineChart({ series = "single", change = "Up 12% on last week", icon, title = "Bookings", value = "225" }: LineChartProps) {
  return (
    <ChartFrame title={title} meta={`${value} · ${change}`} summary={`Bookings climb to 56 on Saturday${series === "compare" ? ", ahead of last week every day but Wednesday" : ""}.`} data={rows(days, series === "compare" ? { "This week": bookings, "Last week": lastWeek } : { Bookings: bookings })}>
      <Grid max={60} /><XLabels labels={days} />
      {series === "compare" && <path d={line(lastWeek, 60)} fill="none" stroke={palette[1]} strokeWidth={2} strokeDasharray="5 4" />}
      <path d={line(bookings, 60)} fill="none" stroke={palette[0]} strokeWidth={2.5} />
      <circle cx={xAt(6, 7)} cy={yAt(34, 60)} r={4} fill={palette[0]} />
    </ChartFrame>
  );
}
