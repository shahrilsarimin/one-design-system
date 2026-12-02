import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type ChartCardProps = {
  /** Figma: Chart (variant) */
  chart?: "line" | "line-gradient" | "line-area" | "line-step" | "column" | "column-grouped" | "column-stacked" | "column-track" | "column-target" | "column-dense" | "bar" | "bar-double" | "bar-stacked" | "bar-negative" | "candle" | "donut" | "pie" | "progress" | "progress-half";
  /** Figma: Tone (variant) */
  tone?: "default" | "inverse";
  /** Figma: Show period (boolean) */
  showPeriod?: boolean;
  /** Figma: Show stats (boolean) */
  showStats?: boolean;
  /** Figma: Show legend (boolean) */
  showLegend?: boolean;
  /** Figma: Show footer (boolean) */
  showFooter?: boolean;
};

/** One DS Chart card: a self-contained dashboard card: title, period, headline number and one chart of any type, with its summary as the chart's name. */
export function ChartCard({ chart = "line", tone = "default", showPeriod = true, showStats = true, showLegend = true, showFooter = true }: ChartCardProps) {
  const c = chart ?? "line"; const isLine = c.startsWith("line"); const isRound = c === "donut" || c === "pie"; const isProgress = c.startsWith("progress"); const isBar = c.startsWith("bar");
  const pts = bookings.map((v, i) => `${i ? "L" : "M"}${i * 45},${100 - v * 1.6}`).join(" ");
  return (
    <article style={{ ...card, background: tone === "inverse" ? "var(--color-surface-inverse)" : card.background, color: tone === "inverse" ? "var(--color-text-inverse)" : undefined, ...stack("var(--space-stack-sm)") }}>
      <div style={{ ...row, justifyContent: "space-between" }}><h3 className="label-lg" style={{ margin: 0 }}>Bookings</h3>{showPeriod && <span className="label-sm" style={{ opacity: 0.7 }}>This week</span>}</div>
      {showStats && <p style={{ margin: 0, ...row, gap: 8, alignItems: "baseline" }}><span className="numeric-lg">225</span><span className="label-sm"><span className="one-sr-only">Up </span>↑ 12%</span></p>}
      <svg role="img" aria-label={`${(chart ?? "line").replace(/-/g, " ")} chart of bookings by day, peaking at 56 on Saturday`} viewBox="0 0 280 100" width="100%" height={100}>
        {isLine ? <><path d={pts} fill="none" stroke="currentColor" strokeWidth={2} />{(chart === "line-area" || chart === "line-gradient") && <path d={`${pts} L270,100 L0,100 Z`} fill="currentColor" opacity={0.12} />}</>
        : isRound ? <><circle cx={50} cy={50} r={38} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={chart === "pie" ? 38 : 14} /><circle cx={50} cy={50} r={38} fill="none" stroke="currentColor" strokeWidth={chart === "pie" ? 38 : 14} pathLength={100} strokeDasharray="62 100" transform="rotate(-90 50 50)" /></>
        : isProgress ? <><rect x={0} y={44} width={280} height={12} rx={6} fill="currentColor" opacity={0.15} /><rect x={0} y={44} width={chart === "progress-half" ? 140 : 210} height={12} rx={6} fill="currentColor" /></>
        : isBar ? bookings.map((v, i) => <rect key={i} x={0} y={i * 14} width={v * 4.5} height={10} rx={2} fill="currentColor" opacity={0.8} />)
        : bookings.map((v, i) => <rect key={i} x={i * 40 + 6} y={100 - v * 1.6} width={28} height={v * 1.6} rx={3} fill="currentColor" opacity={0.8} />)}
      </svg>
      {showLegend && <span className="label-xs" style={{ ...row, gap: 6, opacity: 0.75 }}><span aria-hidden style={{ width: 8, height: 8, borderRadius: 2, background: "currentColor" }} />Bookings</span>}
      {showFooter && <a href="#" className="label-sm" style={{ color: "inherit" }}>View report</a>}
    </article>
  );
}
