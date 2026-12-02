import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type PullQuoteProps = {
  /** Figma: Layout (variant) */
  layout?: "stacked" | "split";
};

/** One DS Pull quote: one sentence lifted from an article or interview, large, with who said it. */
export function PullQuote({ layout = "stacked" }: PullQuoteProps) {
  return (
    <figure style={{ margin: 0, display: layout === "split" ? "grid" : "block", gridTemplateColumns: layout === "split" ? "minmax(0, 1fr) minmax(0, 2fr)" : undefined, gap: 24, paddingLeft: layout === "stacked" ? 20 : 0, borderLeft: layout === "stacked" ? "2px solid var(--color-text-primary)" : undefined }}>
      {layout === "split" && <figcaption className="label-md" style={{ alignSelf: "end" }}>Nurul Huda<br /><span className="body-sm" style={muted}>Owner, Huda Hair</span></figcaption>}
      <blockquote className="heading-sm" style={{ margin: 0 }}>No-shows dropped by half in the first month.</blockquote>
      {layout === "stacked" && <figcaption className="body-sm" style={{ marginTop: 12, ...muted }}>Nurul Huda, Owner, Huda Hair</figcaption>}
    </figure>
  );
}
