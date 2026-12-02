import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type SetupChecklistProps = {
  /** Figma: State (variant) */
  state?: "in-progress" | "complete";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Steps (slot) */
  steps?: React.ReactNode;
};

/** One DS Setup checklist: the first few steps to get set up, with progress in words; the next step is obvious and done steps stay visible. */
export function SetupChecklist({ state = "in-progress", title = "Get Seri Studio ready", steps }: SetupChecklistProps) {
  const id = React.useId(); const items = ["Add your services", "Set opening hours", "Connect payouts", "Share your booking link"]; const done = state === "complete" ? 4 : 2;
  return (
    <section aria-labelledby={id} style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      <div style={{ ...row, justifyContent: "space-between" }}><h2 id={id} className="label-lg" style={{ margin: 0 }}>{title}</h2><span className="label-sm" style={muted}>{done} of {items.length} done</span></div>
      <progress aria-label={`${done} of ${items.length} steps done`} value={done} max={items.length} style={{ width: "100%", accentColor: "var(--color-action-primary-bg)" }} />
      {steps ?? <ol style={{ listStyle: "none", margin: 0, padding: 0, ...stack("4px") }}>{items.map((s, i) => <li key={s} className="body-md" style={{ ...row, minHeight: 44 }}><span aria-hidden>{i < done ? "✓" : "○"}</span><span style={{ textDecoration: i < done ? "line-through" : undefined, ...(i < done ? muted : {}) }}>{s}</span>{i < done && <span className="one-sr-only">, done</span>}</li>)}</ol>}
    </section>
  );
}
