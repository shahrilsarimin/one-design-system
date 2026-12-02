import * as React from "react";

/** Internal building blocks shared by One DS components. Not exported from the package. */
export const card: React.CSSProperties = { background: "var(--color-surface-base)", borderRadius: "var(--radius-lg)", boxShadow: "inset 0 0 0 1px var(--color-border-default)", padding: "var(--space-inset-md)" };
export const stone: React.CSSProperties = { background: "var(--color-surface-sunken)", borderRadius: "var(--radius-lg)", padding: "var(--space-inset-md)" };
export const muted: React.CSSProperties = { color: "var(--color-text-secondary)" };
export const row: React.CSSProperties = { display: "flex", alignItems: "center", gap: "var(--space-inline-md)" };
export const stack = (gap = "var(--space-stack-md)"): React.CSSProperties => ({ display: "grid", gap });
export const btnReset: React.CSSProperties = { border: 0, background: "transparent", color: "inherit", font: "inherit", padding: 0, cursor: "pointer" };
export const pill = (active = false): React.CSSProperties => ({ ...btnReset, display: "inline-flex", alignItems: "center", gap: 6, height: 32, padding: "0 14px", borderRadius: "var(--radius-pill)",
  background: active ? "var(--button-primary-bg)" : "var(--color-surface-sunken)", color: active ? "var(--button-primary-label)" : "var(--color-text-primary)" });

/** A marketing or app section: a labelled landmark with optional eyebrow, title and lead. */
export function Section({ eyebrow, title, body, children, tone = "base", as: Tag = "section", center }: { eyebrow?: React.ReactNode; title?: React.ReactNode; body?: React.ReactNode; children?: React.ReactNode; tone?: "base" | "stone" | "inverse"; as?: "section" | "main" | "header" | "article"; center?: boolean }) {
  const id = React.useId();
  const bg = tone === "stone" ? "var(--color-surface-sunken)" : tone === "inverse" ? "var(--color-surface-inverse)" : "var(--color-surface-base)";
  return (
    <Tag aria-labelledby={title ? id : undefined} style={{ background: bg, color: tone === "inverse" ? "var(--color-text-inverse)" : undefined, padding: "var(--space-layout-lg) var(--layout-margin)", display: "grid", gap: "var(--space-stack-group)", textAlign: center ? "center" : undefined }}>
      {(eyebrow || title || body) && <div style={{ display: "grid", gap: "var(--space-stack-sm)", maxWidth: 720, marginInline: center ? "auto" : undefined }}>
        {eyebrow && <span className="label-sm" style={{ textTransform: "uppercase", letterSpacing: "0.08em", color: tone === "inverse" ? "inherit" : "var(--color-text-secondary)" }}>{eyebrow}</span>}
        {title && (Tag === "main" || Tag === "header" ? <h1 id={id} className="display-lg" style={{ margin: 0 }}>{title}</h1> : <h2 id={id} className="heading-lg" style={{ margin: 0 }}>{title}</h2>)}
        {body && <p className="body-lg" style={{ margin: 0, color: tone === "inverse" ? "inherit" : "var(--color-text-secondary)" }}>{body}</p>}
      </div>}
      {children}
    </Tag>
  );
}

export type Datum = { label: string; value: number; [k: string]: string | number };

/** A chart: figure with title and meta, an SVG drawing named by a summary (role img), and the same data as a table for screen readers and anyone who prefers numbers. */
export function ChartFrame({ title, meta, summary, data, columns, children, height = 200, width = 480 }: { title?: string; meta?: string; summary: string; data: Record<string, string | number>[]; columns?: string[]; children: React.ReactNode; height?: number; width?: number }) {
  const cols = columns ?? (data[0] ? Object.keys(data[0]) : []);
  return (
    <figure style={{ margin: 0, ...card, display: "grid", gap: "var(--space-stack-sm)" }}>
      {(title || meta) && <figcaption style={{ display: "grid", gap: 2 }}>{title && <span className="label-lg">{title}</span>}{meta && <span className="body-sm" style={muted}>{meta}</span>}</figcaption>}
      <svg role="img" aria-label={summary} viewBox={`0 0 ${width} ${height}`} width="100%" style={{ display: "block", maxHeight: height, overflow: "visible" }}>{children}</svg>
      <table className="one-sr-only"><caption>{title ?? summary}</caption><thead><tr>{cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{data.map((d, i) => <tr key={i}>{cols.map((c) => <td key={c}>{String(d[c] ?? "")}</td>)}</tr>)}</tbody></table>
    </figure>
  );
}

export const series = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `var(--color-dataviz-categorical-${i})`);
export const grid = "var(--color-dataviz-grid)";
export const axis = "var(--color-dataviz-axis)";
export const scale = (v: number, max: number, size: number) => (max ? (v / max) * size : 0);
