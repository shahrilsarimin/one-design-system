import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type ChartHeaderProps = {
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Chart header: a chart's title with its period switch; the title says what is measured, the switch is a group of toggles. */
export function ChartHeader({ title = "Bookings" }: ChartHeaderProps) {
  const [period, setPeriod] = React.useState("7D");
  return (
    <div style={{ ...row, justifyContent: "space-between", flexWrap: "wrap" }}>
      <h2 className="label-lg" style={{ margin: 0 }}>{title}</h2>
      <div role="group" aria-label="Period" style={{ ...row, gap: 4 }}>{["7D", "30D", "90D"].map((p) => <button key={p} type="button" aria-pressed={p === period} onClick={() => setPeriod(p)} className="label-sm" style={{ ...pill(p === period), height: 32 }}>{p}</button>)}</div>
    </div>
  );
}
