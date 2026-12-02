import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type SkipLinkProps = {
  /** Figma: State (variant) */
  state?: "hidden" | "focused";
  /** Figma: Label (text) */
  label?: string;
  target?: string;
};

/** One DS Skip link: first focusable element that jumps past navigation to main content (WCAG 2.4.1); visible on focus, never display:none. */
export function SkipLink({ state = "hidden", label = "Skip to main content", target = "#main" }: SkipLinkProps) {
  return (
    <a href={target} className="one-skip-link label-md">{label}</a>
  );
}
