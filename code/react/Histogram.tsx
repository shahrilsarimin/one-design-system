import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type HistogramProps = {
  /** Figma: Type (variant) */
  type?: "count" | "density";
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Histogram: how values are distributed across ranges; bars touch because bins are continuous. */
export function Histogram({ type = "count", title = "How far ahead people book" }: HistogramProps) {
  const bins = ["0", "1", "2", "3", "4–7", "8–14", "15+"]; const counts = [12, 64, 58, 41, 30, 14, 6]; const total = counts.reduce((a, b) => a + b, 0);
  return (
    <ChartFrame title={title} summary="Most bookings are made 1 to 3 days ahead; very few on the same day." data={bins.map((b, i) => ({ "Days ahead": b, [type === "density" ? "Share" : "Bookings"]: type === "density" ? `${Math.round((counts[i] / total) * 100)}%` : counts[i] }))}>
      <Grid max={type === "density" ? 40 : 80} fmt={(v) => type === "density" ? `${Math.round(v)}%` : String(Math.round(v))} /><XLabels labels={bins} bands />
      {counts.map((c, i) => { const v = type === "density" ? (c / total) * 100 : c; const m = type === "density" ? 40 : 80; return <rect key={i} x={PAD.l + i * bandW(bins.length) + 1} y={yAt(v, m)} width={bandW(bins.length) - 2} height={H - PAD.b - yAt(v, m)} fill={series[0]} />; })}
    </ChartFrame>
  );
}
