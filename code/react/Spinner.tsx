import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type SpinnerProps = {
  /** Figma: Size (variant) */
  size?: "large" | "medium" | "small" | "extra-small" | "extra-large";
  /** Figma: Show track (boolean) */
  showTrack?: boolean;
  label?: string;
};

/** One DS Spinner: activity of unknown length, named for screen readers; switch to a skeleton when the layout matters. */
export function Spinner({ size = "large", showTrack = true, label = "Loading" }: SpinnerProps) {
  const px = { "extra-small": 12, small: 16, medium: 24, large: 32, "extra-large": 48 }[size ?? "medium"];
  return (
    <span role="status" aria-label={label} style={{ display: "inline-grid", placeItems: "center" }}>
      <span aria-hidden className="one-spinner" style={{ width: px, height: px, borderWidth: px > 24 ? 3 : 2, borderStyle: "solid", borderColor: showTrack ? "var(--color-surface-sunken)" : "transparent", borderTopColor: "var(--color-text-primary)", borderRadius: "50%" }} />
    </span>
  );
}
