import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type SparklineProps = {
  /** Figma: Trend (variant) */
  trend?: "up" | "down";
  /** Figma: Show end (boolean) */
  showEnd?: boolean;
};

/** One DS Sparkline: a tiny trend beside a number, with its direction named; no axes, never the only place the value appears. */
export function Sparkline({ trend = "up", showEnd = true }: SparklineProps) {
  const up = [4, 8, 6, 12, 14, 18, 22]; const vals = trend === "down" ? [...up].reverse() : up;
  return (
    <svg role="img" aria-label={trend === "down" ? "Trending down over 7 days" : "Trending up over 7 days"} width={96} height={28} viewBox="0 0 96 28">
      <polyline points={vals.map((v, i) => `${i * 16},${26 - v}`).join(" ")} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
      {showEnd && <circle cx={96} cy={26 - vals[6]} r={2.5} fill="currentColor" />}
    </svg>
  );
}
