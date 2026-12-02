import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type FieldReviewRowProps = {
  /** Figma: State (variant) */
  state?: "verified" | "needs-review" | "edited";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Show citation (boolean) */
  showCitation?: boolean;
  /** Figma: Status (text) */
  status?: string;
  value?: string;
};

/** One DS Field review row: one value the AI extracted, with whether it is verified, needs review or was edited, and an edit action. */
export function FieldReviewRow({ state = "verified", label = "Business name", showCitation = true, status = "Needs review", value = "Seri Studio Sdn Bhd" }: FieldReviewRowProps) {
  return (
    <div style={{ ...row, padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <div style={{ flex: 1 }}><span className="body-xs" style={muted}>{label}</span><br /><span className="body-md">{value}</span>{showCitation && <sup className="label-xs" style={muted}> 1</sup>}</div>
      <span className="label-xs" style={{ ...pill(state === "verified"), height: 24 }}><span aria-hidden>{state === "verified" ? "✓" : state === "edited" ? "✎" : "!"}</span>{status}</span>
      <button type="button" aria-label={`Edit ${label}`} className="label-sm" style={{ ...btnReset, minWidth: 44, minHeight: 44 }}>Edit</button>
    </div>
  );
}
