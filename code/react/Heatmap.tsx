import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type HeatmapProps = {
  /** Figma: Type (variant) */
  type?: "week-x-hour" | "weekdays-x-hour";
  /** Figma: Hour label (text) */
  hourLabel?: string;
  /** Figma: Show legend (boolean) */
  showLegend?: boolean;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Value (text) */
  value?: string;
};

/** One DS Heatmap: intensity across two dimensions such as day and hour; shade is relative, the table gives the numbers. */
export function Heatmap({ type = "week-x-hour", hourLabel = "Darker is busier", showLegend = true, title = "Busy hours", value = "Last 4 weeks" }: HeatmapProps) {
  const rowsD = type === "weekdays-x-hour" ? days.slice(0, 5) : days; const hours = ["9", "10", "11", "12", "13", "14", "15", "16", "17", "18"]; const m = rowsD.map((_, r) => hours.map((_, c) => Math.min(10, Math.round((r >= 4 ? 4 : 1) + (c > 1 && c < 6 ? 4 : 1) + ((r * 3 + c) % 3)))));
  return (
    <ChartFrame title={title} meta={value} summary="Busiest hours are 11:00 to 14:00 on Saturday; weekday mornings are quiet." data={rowsD.map((d, r) => ({ Day: d, ...Object.fromEntries(hours.map((h, c) => [h, m[r][c]])) }))}>
      {rowsD.map((d, r) => <g key={d}><text aria-hidden x={0} y={18 + r * 26} fontSize={11} fill={axis}>{d}</text>{hours.map((h, c) => <rect key={h} x={40 + c * 34} y={6 + r * 26} width={30} height={22} rx={3} fill={series[0]} fillOpacity={0.1 + (m[r][c] / 10) * 0.9} />)}</g>)}
      <g aria-hidden>{hours.map((h, c) => <text key={h} x={55 + c * 34} y={H - 4} textAnchor="middle" fontSize={10} fill={axis}>{h}</text>)}</g>
      {showLegend && <text aria-hidden x={W - 4} y={H - 4} textAnchor="end" fontSize={10} fill={axis}>{hourLabel}</text>}
    </ChartFrame>
  );
}
