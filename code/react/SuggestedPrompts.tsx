import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type SuggestedPromptsProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Show title (boolean) */
  showTitle?: boolean;
  /** Figma: Prompts (slot) */
  prompts?: React.ReactNode;
};

/** One DS Suggested prompts: a few starting prompts as buttons that send exactly what they say; 3 to 4, specific to the context. */
export function SuggestedPrompts({ title = "Try asking", showTitle = true, prompts }: SuggestedPromptsProps) {
  return (
    <section aria-label={title} style={stack("var(--space-stack-sm)")}>
      {showTitle && <h2 className="label-sm" style={{ margin: 0, ...muted }}>{title}</h2>}
      {prompts ?? <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>{["Who booked today?", "Fill Friday afternoon", "Draft a reminder"].map((p) => <li key={p}><button type="button" className="label-md" style={pill()}>{p}</button></li>)}</ul>}
    </section>
  );
}
