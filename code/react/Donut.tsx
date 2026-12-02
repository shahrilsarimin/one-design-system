import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type DonutProps = {
  /** Figma: Type (variant) */
  type?: "donut" | "pie";
  /** Figma: Size (variant) */
  size?: "full" | "half";
  /** Figma: Legend label (text) */
  legendLabel?: string;
  /** Figma: Show legend (boolean) */
  showLegend?: boolean;
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Value (text) */
  value?: string;
};

/** One DS Donut: share of a whole for 2 to 5 parts; label each part with its percentage, otherwise use a bar chart. */
export function Donut({ type = "donut", size = "full", legendLabel = "62% online", showLegend = true, title = "Booking channels", value = "November" }: DonutProps) {
  const parts: (string | number)[][] = [["Online", 62], ["Walk-in", 24], ["Phone", 14]];
  return (
    <ChartFrame title={title} meta={value} summary="Online bookings are 62% of the total, walk-ins 24%, phone 14%." data={parts.map((p) => ({ Channel: p[0], Share: `${p[1]}%` }))} width={240} height={size === "half" ? 130 : 220}>
      {(() => { let a0 = -Math.PI * (size === "half" ? 1 : 0.5); const span = size === "half" ? Math.PI : Math.PI * 2; const r = 90, cx = 120, cy = size === "half" ? 120 : 110, ri = type === "pie" ? 0 : 56;
        return parts.map((p, i) => { const a1 = a0 + (span * (p[1] as number)) / 100; const lg = a1 - a0 > Math.PI ? 1 : 0; const P = (a: number, rr: number) => `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`;
          const d = `M${P(a0, r)} A${r} ${r} 0 ${lg} 1 ${P(a1, r)} ${ri ? `L${P(a1, ri)} A${ri} ${ri} 0 ${lg} 0 ${P(a0, ri)}` : `L${cx},${cy}`} Z`; a0 = a1; return <path key={i} d={d} fill={series[i]} stroke="var(--color-surface-base)" strokeWidth={2} />; }); })()}
      {showLegend && <text x={120} y={size === "half" ? 112 : 114} textAnchor="middle" fontSize={13} fill="var(--color-text-primary)">{legendLabel}</text>}
    </ChartFrame>
  );
}
