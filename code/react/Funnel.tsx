import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type FunnelProps = {
  /** Figma: Type (variant) */
  type?: "horizontal" | "vertical";
  /** Figma: Steps (slot) */
  steps?: React.ReactNode;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Value (text) */
  value?: string;
};

/** One DS Funnel: drop-off through ordered steps, with counts and the share kept at each step. */
export function Funnel({ type = "horizontal", steps, title = "Booking funnel", value = "November" }: FunnelProps) {
  const stages: (string | number)[][] = [["Visited", 1000], ["Opened booking", 720], ["Picked a time", 410], ["Paid deposit", 310]];
  return (
    <ChartFrame title={title} meta={value} summary="72% of visitors open the booking page and 31% pay a deposit; the biggest drop is at choosing a time." data={stages.map((s) => ({ Step: s[0], People: s[1], Share: `${Math.round(((s[1] as number) / 1000) * 100)}%` }))} height={type === "vertical" ? 200 : 160}>
      {steps ?? stages.map((s, i) => { const w = ((s[1] as number) / 1000) * (type === "vertical" ? 400 : W - 180); return type === "vertical"
        ? <g key={i}><rect x={(480 - w) / 2} y={i * 48} width={w} height={40} rx={4} fill={series[0]} fillOpacity={1 - i * 0.18} /><text x={240} y={i * 48 + 25} textAnchor="middle" fontSize={12} fill="var(--color-text-primary)">{s[0]} · {s[1]}</text></g>
        : <g key={i}><text x={0} y={i * 38 + 22} fontSize={12} fill="var(--color-text-primary)">{s[0]}</text><rect x={130} y={i * 38 + 6} width={w} height={26} rx={4} fill={series[0]} fillOpacity={1 - i * 0.18} /><text x={136 + w} y={i * 38 + 23} fontSize={11} fill={axis}>{s[1]}</text></g>; })}
    </ChartFrame>
  );
}
