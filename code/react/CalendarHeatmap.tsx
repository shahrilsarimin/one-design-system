import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type CalendarHeatmapProps = {
  /** Figma: Type (variant) */
  type?: "year" | "month";
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Calendar heatmap: activity per day across a month or year; shade shows amount, the table gives exact numbers. */
export function CalendarHeatmap({ type = "year", title = "Bookings per day" }: CalendarHeatmapProps) {
  const n = type === "month" ? 31 : 7 * 26; const vals = Array.from({ length: n }, (_, i) => [18, 24, 21, 30, 42, 56, 34][i % 7] - ((i * 7) % 11));
  return (
    <ChartFrame title={title} summary="Busiest days are Saturdays; Mondays are consistently quiet." data={vals.map((v, i) => ({ Day: i + 1, Bookings: v }))} height={type === "month" ? 160 : 120}>
      {vals.map((v, i) => { const s = type === "month" ? 26 : 12; const col = type === "month" ? i % 7 : Math.floor(i / 7); const r = type === "month" ? Math.floor(i / 7) : i % 7; return <rect key={i} x={PAD.l + col * (s + 3)} y={8 + r * (s + 3)} width={s} height={s} rx={3} fill={series[0]} fillOpacity={0.12 + (v / 56) * 0.88} />; })}
      {type === "month" && days.map((d, i) => <text key={d} aria-hidden x={PAD.l + i * 29 + 13} y={6} textAnchor="middle" fontSize={10} fill={axis}>{d[0]}</text>)}
    </ChartFrame>
  );
}
