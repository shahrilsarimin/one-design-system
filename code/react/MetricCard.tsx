import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type MetricCardProps = {
  /** Figma: Chart (variant) */
  chart?: "none" | "sparkline" | "area" | "compare" | "columns" | "progress" | "ring" | "steps" | "pie" | "map";
  /** Figma: Tone (variant) */
  tone?: "default" | "stone" | "inverse";
};

/** One DS Metric card: one key number with its change in words and an optional small chart; the number is text, the chart supports it. */
export function MetricCard({ chart = "none", tone = "default" }: MetricCardProps) {
  return (
    <article style={{ ...(tone === "stone" ? stone : card), background: tone === "inverse" ? "var(--color-surface-inverse)" : tone === "stone" ? stone.background : card.background, color: tone === "inverse" ? "var(--color-text-inverse)" : undefined, ...stack("var(--space-stack-xs)") }}>
      <h3 className="label-sm" style={{ margin: 0, opacity: 0.75 }}>Bookings this week</h3>
      <p style={{ margin: 0, ...row, gap: 8, alignItems: "baseline" }}><span className="numeric-lg">225</span><span className="label-sm"><span className="one-sr-only">Up </span>↑ 12%</span></p>
      {chart !== "none" && <svg role="img" aria-label={`${chart} chart: bookings rising through the week`} viewBox="0 0 200 48" width="100%" height={48}>
        {chart === "columns" || chart === "steps" ? bookings.map((v, i) => <rect key={i} x={i * 29} y={48 - v * 0.8} width={22} height={v * 0.8} rx={2} fill="currentColor" opacity={0.7} />)
        : chart === "progress" ? <><rect x={0} y={20} width={200} height={8} rx={4} fill="currentColor" opacity={0.15} /><rect x={0} y={20} width={150} height={8} rx={4} fill="currentColor" /></>
        : chart === "ring" || chart === "pie" ? <><circle cx={24} cy={24} r={20} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={6} /><circle cx={24} cy={24} r={20} fill="none" stroke="currentColor" strokeWidth={6} pathLength={100} strokeDasharray="75 100" transform="rotate(-90 24 24)" /></>
        : chart === "map" ? <circle cx={100} cy={24} r={8} fill="currentColor" />
        : <><path d={bookings.map((v, i) => `${i ? "L" : "M"}${i * 33},${48 - v * 0.8}`).join(" ")} fill="none" stroke="currentColor" strokeWidth={2} />{chart === "compare" && <path d={lastWeek.map((v, i) => `${i ? "L" : "M"}${i * 33},${48 - v * 0.8}`).join(" ")} fill="none" stroke="currentColor" strokeOpacity={0.4} strokeDasharray="4 3" />}{chart === "area" && <path d={`${bookings.map((v, i) => `${i ? "L" : "M"}${i * 33},${48 - v * 0.8}`).join(" ")} L198,48 L0,48 Z`} fill="currentColor" opacity={0.15} />}</>}
      </svg>}
    </article>
  );
}
