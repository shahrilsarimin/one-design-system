import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type FormSectionProps = {
  /** Figma: Layout (variant) */
  layout?: "stacked" | "side-by-side";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Description (text) */
  description?: string;
  /** Figma: Fields (slot) */
  fields?: React.ReactNode;
};

/** One DS Form section: groups fields under one topic; one primary action at the end of the whole form, not per section. */
export function FormSection({ layout = "stacked", title = "Business details", description = "Shown on your booking page.", fields }: FormSectionProps) {
  const id = React.useId();
  return (
    <section aria-labelledby={id} style={{ display: "grid", gridTemplateColumns: layout === "side-by-side" ? "minmax(0, 280px) 1fr" : "1fr", gap: "var(--space-stack-group)", paddingBottom: "var(--space-stack-group)", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <div style={stack("var(--space-stack-xs)")}><h2 id={id} className="heading-sm" style={{ margin: 0 }}>{title}</h2><p className="body-sm" style={{ margin: 0, ...muted }}>{description}</p></div>
      <div style={stack("var(--space-stack-md)")}>{fields}</div>
    </section>
  );
}
