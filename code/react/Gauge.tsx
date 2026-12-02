import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type GaugeProps = {
  /** Figma: Type (variant) */
  type?: "arc" | "meter";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Gauge: one value against a fixed range; say the number and the target in text, use sparingly. */
export function Gauge({ type = "arc", title = "Chair occupancy", meta = "Today" }: GaugeProps) {
  const v = 78;
  return (
    <ChartFrame title={title} meta={meta} summary={`Chair occupancy is ${v}% today, above the 70% target.`} data={[{ Measure: "Occupancy", Value: `${v}%`, Target: "70%" }]} height={140} width={240}>
      {type === "arc" ? <g><path d="M30 120 A90 90 0 0 1 210 120" fill="none" stroke="var(--color-surface-sunken)" strokeWidth={18} strokeLinecap="round" />
        <path d="M30 120 A90 90 0 0 1 210 120" fill="none" stroke={series[0]} strokeWidth={18} strokeLinecap="round" pathLength={100} strokeDasharray={`${v} 100`} />
        <text x={120} y={112} textAnchor="middle" fontSize={32} fontWeight={300} fill="var(--color-text-primary)">{v}%</text></g>
      : <g><rect x={20} y={56} width={200} height={16} rx={8} fill="var(--color-surface-sunken)" /><rect x={20} y={56} width={2 * v} height={16} rx={8} fill={series[0]} /><line x1={160} x2={160} y1={48} y2={80} stroke="var(--color-text-primary)" strokeWidth={2} /><text x={20} y={40} fontSize={24} fill="var(--color-text-primary)">{v}%</text></g>}
    </ChartFrame>
  );
}
