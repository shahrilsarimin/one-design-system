import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type StackedBarChartProps = {
  /** Figma: Mode (variant) */
  mode?: "stacked" | "grouped" | "100pct";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Stacked bar chart: parts of a total across categories: stacked for totals, grouped to compare parts, 100% for share. Up to 4 segments. */
export function StackedBarChart({ mode = "stacked", title = "Bookings by service", meta = "This week" }: StackedBarChartProps) {
  const a = [10, 12, 11, 15, 20, 26, 17], b = [5, 8, 6, 9, 14, 20, 11], c = [3, 4, 4, 6, 8, 10, 6]; const max = mode === "grouped" ? 30 : 60;
  return (
    <ChartFrame title={title} meta={meta} summary="Haircuts are the largest share every day; colour bookings peak on Saturday." data={rows(days, { Haircut: a, Colour: b, Treatment: c })}>
      <Grid max={max} fmt={(v) => mode === "100pct" ? `${Math.round((v / max) * 100)}%` : String(Math.round(v))} /><XLabels labels={days} bands />
      {days.map((d, i) => { const vals = [a[i], b[i], c[i]]; const tot = vals.reduce((s, v) => s + v, 0); const bw = bandW(7) * (mode === "grouped" ? 0.8 : 0.6); let acc = 0;
        return <g key={d}>{vals.map((v, k) => { const vv = mode === "100pct" ? (v / tot) * max : v;
          if (mode === "grouped") { const w = bw / 3; return <rect key={k} x={band(i, 7) - bw / 2 + k * w} y={yAt(v, max)} width={w - 2} height={H - PAD.b - yAt(v, max)} rx={2} fill={series[k]} />; }
          const y0 = yAt(acc, max); acc += vv; const y1 = yAt(acc, max); return <rect key={k} x={band(i, 7) - bw / 2} y={y1} width={bw} height={y0 - y1} fill={series[k]} stroke="var(--color-surface-base)" strokeWidth={1} />; })}</g>; })}
    </ChartFrame>
  );
}
