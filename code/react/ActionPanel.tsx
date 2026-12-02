import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ActionPanelProps = {
  /** Figma: Layout (variant) */
  layout?: "list" | "grid";
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Action panel: the next few things a user can do here, as plain links; up to 6, most common first. */
export function ActionPanel({ layout = "list", title = "Quick actions" }: ActionPanelProps) {
  const acts = [["New booking", "＋"], ["Block time", "⏸"], ["Send reminder", "✉"], ["Add service", "✂"]];
  return (
    <section aria-label={title} style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      <h2 className="label-lg" style={{ margin: 0 }}>{title}</h2>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: layout === "grid" ? "repeat(2, minmax(0, 1fr))" : "1fr", gap: 8 }}>{acts.map((a) => <li key={a[0]}><a href="#" style={{ ...row, minHeight: 56, padding: "8px 12px", borderRadius: 12, background: "var(--color-surface-sunken)", textDecoration: "none", color: "inherit" }}><span aria-hidden>{a[1]}</span><span className="label-md">{a[0]}</span></a></li>)}</ul>
    </section>
  );
}
