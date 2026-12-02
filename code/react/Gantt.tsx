import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset, ChartFrame, series, grid, axis, scale } from "./_parts";
import { W, H, PAD, days, bookings, lastWeek, xAt, yAt, band, bandW, line, area, Grid, XLabels, rows } from "./_charts";

export type GanttProps = {
  /** Figma: Type (variant) */
  type?: "weeks" | "days";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
};

/** One DS Gantt: tasks over time with overlaps; each bar's start and length are also in the table. */
export function Gantt({ type = "weeks", title = "Salon refit plan", meta = "December to January" }: GanttProps) {
  const unit = type === "days" ? "Day" : "Week"; const span = type === "days" ? 14 : 6; const tasks: (string | number)[][] = type === "days" ? [["Strip out", 1, 3], ["Electrical", 3, 4], ["Painting", 6, 4], ["Fit chairs", 10, 3]] : [["Strip out", 1, 1], ["Electrical", 2, 2], ["Painting", 3, 2], ["Fit chairs", 5, 2]];
  return (
    <ChartFrame title={title} meta={meta} summary="Salon refit runs 6 weeks; electrical work overlaps painting in week 3." data={tasks.map((t) => ({ Task: t[0], Start: `${unit} ${t[1]}`, Length: `${t[2]} ${unit.toLowerCase()}s` }))}>
      <g aria-hidden>{Array.from({ length: span }, (_, i) => <text key={i} x={120 + i * ((W - 128) / span)} y={12} fontSize={10} fill={axis}>{unit[0]}{i + 1}</text>)}</g>
      {tasks.map((t, i) => <g key={t[0] as string}><text x={0} y={36 + i * 32} fontSize={12} fill="var(--color-text-primary)">{t[0]}</text><rect x={120 + ((t[1] as number) - 1) * ((W - 128) / span)} y={24 + i * 32} width={(t[2] as number) * ((W - 128) / span) - 4} height={18} rx={4} fill={series[i % 4]} /></g>)}
    </ChartFrame>
  );
}
