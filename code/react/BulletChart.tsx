import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type BulletChartProps = {
  /** Figma: Type (variant) */
  type?: "horizontal" | "vertical";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Bullet chart: progress toward a target with qualitative ranges in one compact bar; say actual and target in text. */
export function BulletChart({ type = "horizontal", title = "December revenue", meta = "Target RM 10,000" }: BulletChartProps) {
  return (
    <ChartFrame title={title} meta={meta} summary="December revenue is RM 8,200 against a RM 10,000 target, in the good range." data={[{ Measure: "Revenue", Actual: "RM 8,200", Target: "RM 10,000" }]} height={type === "vertical" ? 200 : 72} width={type === "vertical" ? 120 : 480}>
      {type === "horizontal" ? <g>{[[100, "var(--color-surface-sunken)"], [80, "var(--color-dataviz-grid)"], [60, "var(--color-border-default)"]].map(([p, c]) => <rect key={p as number} x={0} y={16} width={(p as number) * 4.6} height={40} fill={c as string} />)}<rect x={0} y={28} width={82 * 4.6} height={16} fill="var(--color-text-primary)" /><line x1={460} x2={460} y1={10} y2={62} stroke="var(--color-text-primary)" strokeWidth={3} /></g>
      : <g>{[[100, "var(--color-surface-sunken)"], [80, "var(--color-dataviz-grid)"]].map(([p, c]) => <rect key={p as number} x={30} y={200 - (p as number) * 1.9} width={60} height={(p as number) * 1.9} fill={c as string} />)}<rect x={50} y={200 - 82 * 1.9} width={20} height={82 * 1.9} fill="var(--color-text-primary)" /><line x1={24} x2={96} y1={10} y2={10} stroke="var(--color-text-primary)" strokeWidth={3} /></g>}
    </ChartFrame>
  );
}
