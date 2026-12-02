import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type TreemapProps = {
  /** Figma: Type (variant) */
  type?: "flat" | "grouped";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Treemap: parts of a whole by area when there are many; label the big ones, the table lists all. */
export function Treemap({ type = "flat", title = "Revenue by service", meta = "November" }: TreemapProps) {
  const items: (string | number)[][] = [["Colour", 4700, "Hair"], ["Haircut", 3350, "Hair"], ["Treatment", 2100, "Care"], ["Highlights", 1500, "Hair"], ["Nails", 750, "Care"]];
  return (
    <ChartFrame title={title} meta={meta} summary="Colour earns the most revenue at 38%, then haircuts at 27%." data={items.map((it) => ({ Service: it[0], Group: it[2], "Revenue (RM)": it[1] }))}>
      {(() => { let x = 0; const tot = items.reduce((s, it) => s + (it[1] as number), 0); return items.map((it, i) => { const w = ((it[1] as number) / tot) * W; const r = <g key={i}><rect x={x + 1} y={1} width={w - 2} height={H - 2} rx={4} fill={series[type === "grouped" ? (it[2] === "Hair" ? 0 : 2) : i]} /><text x={x + 8} y={20} fontSize={12} fill="var(--color-text-inverse)">{w > 60 ? it[0] : ""}</text></g>; x += w; return r; }); })()}
    </ChartFrame>
  );
}
