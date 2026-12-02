import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type ComboChartProps = {
  /** Figma: Type (variant) */
  type?: "bar-and-line" | "target-vs-actual";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Combo chart: two related measures in one chart (bars plus a line, or bars against a target); label both axes, never two unrelated scales. */
export function ComboChart({ type = "bar-and-line", title = "Bookings and spend", meta = "This week" }: ComboChartProps) {
  const target = [25, 25, 25, 30, 35, 45, 30]; const spend = [62, 58, 60, 70, 82, 96, 74];
  return (
    <ChartFrame title={title} meta={meta} summary={type === "target-vs-actual" ? "Bookings beat the daily target on 4 of 7 days, missing on Monday to Wednesday." : "Revenue follows bookings; average spend rises at the weekend."} data={rows(days, type === "target-vs-actual" ? { Bookings: bookings, Target: target } : { Bookings: bookings, "Avg spend (RM)": spend })}>
      <Grid max={60} /><XLabels labels={days} bands />
      {bookings.map((v, i) => <rect key={i} x={band(i, 7) - bandW(7) * 0.3} y={yAt(v, 60)} width={bandW(7) * 0.6} height={H - PAD.b - yAt(v, 60)} rx={3} fill={series[0]} />)}
      {type === "target-vs-actual" ? target.map((v, i) => <line key={i} x1={band(i, 7) - bandW(7) * 0.4} x2={band(i, 7) + bandW(7) * 0.4} y1={yAt(v, 60)} y2={yAt(v, 60)} stroke="var(--color-text-primary)" strokeWidth={2} />)
        : <path d={spend.map((v, i) => `${i ? "L" : "M"}${band(i, 7)},${yAt(v, 120)}`).join(" ")} fill="none" stroke={series[1]} strokeWidth={2} />}
    </ChartFrame>
  );
}
