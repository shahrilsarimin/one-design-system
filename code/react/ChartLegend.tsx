import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type ChartLegendProps = {
  /** Figma: Layout (variant) */
  layout?: "horizontal" | "vertical";
  /** Figma: State (variant) */
  state?: "default" | "toggled-off";
  /** Figma: Items (slot) */
  items?: React.ReactNode;
};

/** One DS Chart legend: names each series next to its colour; items toggle series on and off and say when one is hidden. */
export function ChartLegend({ layout = "horizontal", state = "default", items }: ChartLegendProps) {
  const names = ["Haircut", "Colour", "Treatment"]; const [off, setOff] = React.useState<string[]>(state === "toggled-off" ? ["Colour"] : []);
  return (
    <ul aria-label="Chart series" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: layout === "vertical" ? "column" : "row", flexWrap: "wrap", gap: layout === "vertical" ? 6 : 16 }}>
      {items ?? names.map((n, i) => <li key={n}><button type="button" aria-pressed={!off.includes(n)} onClick={() => setOff(off.includes(n) ? off.filter((x) => x !== n) : [...off, n])} className="label-sm" style={{ ...btnReset, ...row, gap: 6, minHeight: 32, opacity: off.includes(n) ? 0.45 : 1 }}><span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, background: series[i] }} />{n}{off.includes(n) && <span className="one-sr-only">, hidden</span>}</button></li>)}
    </ul>
  );
}
