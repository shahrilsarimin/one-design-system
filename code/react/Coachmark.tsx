import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type CoachmarkProps = {
  /** Figma: Placement (variant) */
  placement?: "below" | "above";
  /** Figma: Step (variant) */
  step?: "first" | "last";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Show skip (boolean) */
  showSkip?: boolean;
  /** Figma: Body (text) */
  body?: string;
  /** Figma: Skip label (text) */
  skipLabel?: string;
};

/** One DS Coachmark: points at one new thing during onboarding; 3 steps at most, always skippable, never covers the control it explains. */
export function Coachmark({ placement = "below", step = "first", title = "Share your booking link", showSkip = true, body = "Customers book from this link without calling you.", skipLabel = "Skip tour" }: CoachmarkProps) {
  const id = React.useId();
  return (
    <div role="dialog" aria-labelledby={`${id}-t`} aria-describedby={`${id}-b`} style={{ position: "relative", width: 300, padding: 16, borderRadius: 16, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", ...stack("8px"), marginTop: placement === "below" ? 10 : 0, marginBottom: placement === "above" ? 10 : 0 }}>
      <span aria-hidden style={{ position: "absolute", left: 24, [placement === "below" ? "top" : "bottom"]: -6, width: 12, height: 12, background: "inherit", transform: "rotate(45deg)" }} />
      <h2 id={`${id}-t`} className="label-lg" style={{ margin: 0 }}>{title}</h2><p id={`${id}-b`} className="body-sm" style={{ margin: 0, opacity: 0.85 }}>{body}</p>
      <div style={{ ...row, justifyContent: "space-between" }}><span className="label-xs" style={{ opacity: 0.7 }}>{step === "first" ? "1 of 3" : "3 of 3"}</span><span style={row}>{showSkip && step !== "last" && <button type="button" className="label-sm" style={{ ...btnReset, color: "inherit", minHeight: 36 }}>{skipLabel}</button>}<button type="button" className="label-md" style={{ ...pill(), background: "var(--color-surface-base)", color: "var(--color-text-primary)" }}>{step === "last" ? "Done" : "Next"}</button></span></div>
    </div>
  );
}
