import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type ScatterPlotProps = {
  /** Figma: Type (variant) */
  type?: "scatter" | "bubble";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Scatter plot: the relationship between two measures; bubble adds a third as size. Label outliers, not every point. */
export function ScatterPlot({ type = "scatter", title = "Price against duration", meta = "All services" }: ScatterPlotProps) {
  const pts: (string | number)[][] = [["Beard trim", 20, 25, 30], ["Haircut", 45, 45, 60], ["Wash and style", 40, 55, 22], ["Treatment", 60, 90, 18], ["Highlights", 90, 150, 12], ["Colour", 120, 180, 20]];
  return (
    <ChartFrame title={title} meta={meta} summary="Longer services earn more; colour is the clear outlier at RM 180 for 120 minutes." data={pts.map((p) => ({ Service: p[0], Minutes: p[1], "Price (RM)": p[2], Bookings: p[3] }))}>
      <Grid max={200} />
      <g aria-hidden>{[0, 30, 60, 90, 120].map((m) => <text key={m} x={PAD.l + (m / 120) * (W - PAD.l - PAD.r)} y={H - 6} textAnchor="middle" fontSize={11} fill={axis}>{m}m</text>)}</g>
      {pts.map((p) => <circle key={p[0] as string} cx={PAD.l + ((p[1] as number) / 120) * (W - PAD.l - PAD.r)} cy={yAt(p[2] as number, 200)} r={type === "bubble" ? 4 + (p[3] as number) / 6 : 5} fill={series[0]} fillOpacity={type === "bubble" ? 0.5 : 0.9} stroke={series[0]} />)}
    </ChartFrame>
  );
}
