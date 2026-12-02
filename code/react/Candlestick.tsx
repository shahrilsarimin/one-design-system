import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type CandlestickProps = {
  /** Figma: Type (variant) */
  type?: "candlestick" | "ohlc";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Candlestick: open, high, low and close per period for prices; rise and fall use shape as well as colour (filled up, hollow down). */
export function Candlestick({ type = "candlestick", title = "SERI share price", meta = "This week" }: CandlestickProps) {
  const c = [[2.32, 2.36, 2.28, 2.34], [2.34, 2.4, 2.33, 2.38], [2.38, 2.39, 2.3, 2.31], [2.31, 2.42, 2.3, 2.41], [2.41, 2.47, 2.4, 2.45], [2.45, 2.46, 2.38, 2.4], [2.4, 2.5, 2.39, 2.48]];
  return (
    <ChartFrame title={title} meta={meta} summary="The share price rose 4 of 7 days, closing the week at RM 2.48." data={days.map((d, i) => ({ Day: d, Open: c[i][0], High: c[i][1], Low: c[i][2], Close: c[i][3] }))}>
      <Grid max={2.6} min={2.2} fmt={(v) => v.toFixed(2)} /><XLabels labels={days} bands />
      {c.map(([o, h, l, cl], i) => { const up = cl >= o; const cx = band(i, 7); const col = up ? "var(--color-feedback-success-icon)" : "var(--color-feedback-error-icon)";
        return type === "ohlc" ? <g key={i} stroke={col} strokeWidth={2}><line x1={cx} x2={cx} y1={yAt(h, 2.6, 2.2)} y2={yAt(l, 2.6, 2.2)} /><line x1={cx - 8} x2={cx} y1={yAt(o, 2.6, 2.2)} y2={yAt(o, 2.6, 2.2)} /><line x1={cx} x2={cx + 8} y1={yAt(cl, 2.6, 2.2)} y2={yAt(cl, 2.6, 2.2)} /></g>
        : <g key={i}><line x1={cx} x2={cx} y1={yAt(h, 2.6, 2.2)} y2={yAt(l, 2.6, 2.2)} stroke={col} /><rect x={cx - 10} y={yAt(Math.max(o, cl), 2.6, 2.2)} width={20} height={Math.max(2, Math.abs(yAt(o, 2.6, 2.2) - yAt(cl, 2.6, 2.2)))} fill={up ? col : "var(--color-surface-base)"} stroke={col} /></g>; })}
    </ChartFrame>
  );
}
