import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type AreaChartProps = {
  /** Figma: Type (variant) */
  type?: "single" | "stacked";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Area chart: a trend over time where the size of the total matters; stacked shows parts of it. Never more than 3 stacked series. */
export function AreaChart({ type = "single", title = "Bookings this week", meta = "Online and walk-in" }: AreaChartProps) {
  const walk = [4, 6, 5, 8, 10, 12, 7]; const max = 80;
  return (
    <ChartFrame title={title} meta={meta} summary={`Bookings rise through the week to a peak of 56 on Saturday${type === "stacked" ? ", walk-ins add 4 to 12 a day" : ""}.`} data={rows(days, type === "stacked" ? { Online: bookings, "Walk-in": walk } : { Bookings: bookings })}>
      <Grid max={max} /><XLabels labels={days} />
      {type === "stacked" && <path d={area(bookings.map((b, i) => b + walk[i]), max, bookings)} fill={series[1]} opacity={0.5} />}
      <path d={area(bookings, max)} fill={series[0]} opacity={0.35} /><path d={line(bookings, max)} fill="none" stroke={series[0]} strokeWidth={2} />
    </ChartFrame>
  );
}
