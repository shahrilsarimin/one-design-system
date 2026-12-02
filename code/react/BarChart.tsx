import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type BarChartProps = {
  /** Figma: Orientation (variant) */
  orientation?: "vertical" | "horizontal";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Value (text) */
  value?: string;
};

/** One DS Bar chart: compares amounts across categories; bars start at zero, horizontal when labels are long. */
export function BarChart({ orientation = "vertical", title = "Bookings by day", value = "225 this week" }: BarChartProps) {
  return (
    <ChartFrame title={title} meta={value} summary="Saturday is the busiest day with 56 bookings; Monday the quietest with 18." data={rows(days, { Bookings: bookings })}>
      {orientation === "horizontal" ? days.map((d, i) => <g key={d}><text aria-hidden x={0} y={20 + i * 26} fontSize={11} fill={axis}>{d}</text><rect x={40} y={8 + i * 26} width={scale(bookings[i], 60, W - 80)} height={18} rx={3} fill={series[0]} /><text aria-hidden x={44 + scale(bookings[i], 60, W - 80)} y={21 + i * 26} fontSize={11} fill="var(--color-text-primary)">{bookings[i]}</text></g>)
        : <><Grid max={60} /><XLabels labels={days} bands />{bookings.map((v, i) => <rect key={i} x={band(i, 7) - bandW(7) * 0.3} y={yAt(v, 60)} width={bandW(7) * 0.6} height={H - PAD.b - yAt(v, 60)} rx={3} fill={series[0]} />)}</>}
    </ChartFrame>
  );
}
