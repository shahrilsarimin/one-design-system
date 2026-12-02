import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type WaterfallProps = {
  /** Figma: Type (variant) */
  type?: "vertical" | "horizontal";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Waterfall: how a starting value becomes an end value through gains and losses; totals are solid, steps float. */
export function Waterfall({ type = "vertical", title = "Where November's money went", meta = "Gross to net" }: WaterfallProps) {
  const steps: (string | number)[][] = [["Gross sales", 12400], ["Refunds", -650], ["Card fees", -300], ["Tips", 400], ["Net sales", 11850]];
  return (
    <ChartFrame title={title} meta={meta} summary="Gross sales of RM 12,400 end as RM 11,850 net: refunds and card fees take RM 950, tips add RM 400." data={steps.map((s) => ({ Step: s[0], "Amount (RM)": s[1] }))}>
      <Grid max={14000} fmt={(v) => `${Math.round(v / 1000)}k`} /><XLabels labels={steps.map((s) => (s[0] as string).split(" ")[0])} bands />
      {(() => { let acc = 0; return steps.map((s, i) => { const v = s[1] as number; const total = i === 0 || i === steps.length - 1; const from = total ? 0 : acc; const to = total ? v : acc + v; if (!total) acc += v; else acc = v;
        return <rect key={i} x={band(i, steps.length) - bandW(steps.length) * 0.3} y={yAt(Math.max(from, to), 14000)} width={bandW(steps.length) * 0.6} height={Math.abs(yAt(from, 14000) - yAt(to, 14000))} fill={total ? "var(--color-text-primary)" : v < 0 ? series[3] : series[0]} />; }); })()}
    </ChartFrame>
  );
}
