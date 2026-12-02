import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type SankeyProps = {
  /** Figma: Type (variant) */
  type?: "flow" | "funnel-flow";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Sankey: how quantities flow and split between stages; label each node with its count, the table lists every flow. */
export function Sankey({ type = "flow", title = "From visit to deposit", meta = "November" }: SankeyProps) {
  const flows: (string | number)[][] = [["Visit", "Started booking", 420], ["Visit", "Left", 580], ["Started booking", "Paid deposit", 310], ["Started booking", "Abandoned", 110]];
  const cols: (string | number)[][][] = [[["Visits 1,000", 10, 180]], [["Started 420", 10, 84], ["Left 580", 120, 70]], [["Paid 310", 10, 62], ["Abandoned 110", 80, 22]]];
  return (
    <ChartFrame title={title} meta={meta} summary="Of 1,000 visits, 420 started a booking and 310 paid a deposit; most drop-off happens at service choice." data={flows.map((f) => ({ From: f[0], To: f[1], People: f[2] }))}>
      {cols.map((c, ci) => c.map((n, ni) => <g key={n[0] as string}><rect x={20 + ci * 200} y={n[1] as number} width={14} height={n[2] as number} fill={ci === 2 && ni > 0 ? series[3] : series[0]} /><text x={ci === 2 ? 20 + ci * 200 - 4 : 20 + ci * 200 + 18} y={(n[1] as number) + 14} textAnchor={ci === 2 ? "end" : "start"} fontSize={11} fill="var(--color-text-primary)">{n[0]}</text></g>))}
      <path d="M34 10 C134 10 134 10 220 10 L220 94 C134 94 134 94 34 94 Z" fill={series[0]} fillOpacity={0.25} />
      <path d="M34 94 C134 94 134 120 220 120 L220 190 C134 190 134 190 34 190 Z" fill={series[3]} fillOpacity={0.2} />
      <path d="M234 10 C334 10 334 10 420 10 L420 72 C334 72 334 72 234 72 Z" fill={series[0]} fillOpacity={0.25} />
      <path d="M234 72 C334 72 334 80 420 80 L420 102 C334 102 334 94 234 94 Z" fill={series[3]} fillOpacity={0.2} />
    </ChartFrame>
  );
}
