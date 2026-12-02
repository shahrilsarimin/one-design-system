import React from "react";
import { grid, axis } from "./_parts";

export const W = 480;
export const H = 200;
export const PAD = { l: 36, r: 8, t: 8, b: 24 };
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const bookings = [18, 24, 21, 30, 42, 56, 34];
export const lastWeek = [15, 20, 22, 26, 38, 49, 30];

/** x position of index i of n points across the plot area. */
export const xAt = (i: number, n: number) => PAD.l + (n === 1 ? 0 : (i / (n - 1)) * (W - PAD.l - PAD.r));
/** centre of band i of n bands. */
export const band = (i: number, n: number) => PAD.l + ((i + 0.5) / n) * (W - PAD.l - PAD.r);
export const bandW = (n: number) => (W - PAD.l - PAD.r) / n;
/** y position of value v given max. */
export const yAt = (v: number, max: number, min = 0) => H - PAD.b - ((v - min) / (max - min || 1)) * (H - PAD.t - PAD.b);
export const line = (vals: number[], max: number, min = 0) => vals.map((v, i) => `${i ? "L" : "M"}${xAt(i, vals.length).toFixed(1)},${yAt(v, max, min).toFixed(1)}`).join(" ");
export const area = (vals: number[], max: number, base: number[] | null = null) => {
  const top = vals.map((v, i) => `${xAt(i, vals.length).toFixed(1)},${yAt(v, max).toFixed(1)}`);
  const bot = (base ?? vals.map(() => 0)).map((v, i) => `${xAt(i, vals.length).toFixed(1)},${yAt(v, max).toFixed(1)}`).reverse();
  return `M${top.join(" L")} L${bot.join(" L")} Z`;
};

/** horizontal gridlines with y-axis value labels. */
export function Grid({ max, ticks = 4, min = 0, fmt = (v: number) => String(Math.round(v)) }: { max: number; ticks?: number; min?: number; fmt?: (v: number) => string }) {
  return <g aria-hidden>{Array.from({ length: ticks + 1 }, (_, i) => { const v = min + ((max - min) / ticks) * i; const y = yAt(v, max, min); return <g key={i}><line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke={grid} /><text x={PAD.l - 6} y={y + 4} textAnchor="end" fontSize={11} fill={axis}>{fmt(v)}</text></g>; })}</g>;
}
/** category labels under the plot, at point or band positions. */
export function XLabels({ labels, bands = false }: { labels: string[]; bands?: boolean }) {
  return <g aria-hidden>{labels.map((l, i) => <text key={l + i} x={bands ? band(i, labels.length) : xAt(i, labels.length)} y={H - 6} textAnchor="middle" fontSize={11} fill={axis}>{l}</text>)}</g>;
}
/** zip parallel arrays into table rows for ChartFrame. */
export const rows = (labels: string[], cols: Record<string, (number | string)[]>, key = "Day") => labels.map((l, i) => ({ [key]: l, ...Object.fromEntries(Object.entries(cols).map(([k, v]) => [k, v[i]])) }));
