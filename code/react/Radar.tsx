import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type RadarProps = {
  /** Figma: Type (variant) */
  type?: "single" | "compare";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Radar: several measures of one thing on shared scales; at most 2 shapes, and only when the measures share a scale. */
export function Radar({ type = "single", title = "Customer ratings", meta = "Out of 5" }: RadarProps) {
  const axes = ["Quality", "Price", "Punctual", "Response", "Cleanliness"]; const now = [4.8, 3.9, 4.9, 4.4, 4.7]; const prev = [4.6, 3.8, 4.7, 3.6, 4.5];
  const pt = (i: number, v: number) => { const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2; return [120 + Math.cos(a) * v * 17, 112 + Math.sin(a) * v * 17]; }; const pts = (vs: number[]) => vs.map((v, i) => pt(i, v).join(",")).join(" ");
  return (
    <ChartFrame title={title} meta={meta} summary="Seri Studio scores highest on punctuality and lowest on price; last quarter was weaker on response time." data={axes.map((a, i) => ({ Measure: a, "This quarter": now[i], ...(type === "compare" ? { "Last quarter": prev[i] } : {}) }))} width={240} height={220}>
      {[0.25, 0.5, 0.75, 1].map((r) => <polygon key={r} points={pts(axes.map(() => 5 * r))} fill="none" stroke={grid} />)}
      {axes.map((a, i) => { const [x, y] = pt(i, 5.9); return <text key={a} aria-hidden x={x} y={y} textAnchor="middle" fontSize={10} fill={axis}>{a}</text>; })}
      {type === "compare" && <polygon points={pts(prev)} fill={series[1]} fillOpacity={0.2} stroke={series[1]} />}
      <polygon points={pts(now)} fill={series[0]} fillOpacity={0.3} stroke={series[0]} strokeWidth={2} />
    </ChartFrame>
  );
}
