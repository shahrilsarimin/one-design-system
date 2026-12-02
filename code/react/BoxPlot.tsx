import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type BoxPlotProps = {
  /** Figma: Type (variant) */
  type?: "vertical" | "horizontal";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Box plot: spread and median of a measure across groups; the table gives the five numbers for each. */
export function BoxPlot({ type = "vertical", title = "Appointment length", meta = "Minutes, November" }: BoxPlotProps) {
  const boxes: (string | number)[][] = [["Haircut", 35, 40, 45, 50, 60], ["Colour", 80, 100, 115, 130, 150], ["Treatment", 45, 55, 60, 70, 85], ["Trim", 15, 18, 20, 24, 30]];
  return (
    <ChartFrame title={title} meta={meta} summary="Colour appointments vary most, from 80 to 150 minutes; haircuts are consistent." data={boxes.map((b) => ({ Service: b[0], Min: b[1], Q1: b[2], Median: b[3], Q3: b[4], Max: b[5] }))}>
      <Grid max={160} fmt={(v) => `${Math.round(v)}m`} /><XLabels labels={boxes.map((b) => b[0] as string)} bands />
      {boxes.map((b, i) => { const [, mn, q1, md, q3, mx] = b as number[]; const cx = band(i, boxes.length); return <g key={i} stroke="var(--color-text-primary)"><line x1={cx} x2={cx} y1={yAt(mn, 160)} y2={yAt(mx, 160)} /><rect x={cx - 24} y={yAt(q3, 160)} width={48} height={yAt(q1, 160) - yAt(q3, 160)} fill={series[0]} fillOpacity={0.4} /><line x1={cx - 24} x2={cx + 24} y1={yAt(md, 160)} y2={yAt(md, 160)} strokeWidth={2} /></g>; })}
    </ChartFrame>
  );
}
