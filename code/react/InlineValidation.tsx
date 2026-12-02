import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type InlineValidationProps = {
  /** Figma: State (variant) */
  state?: "hint" | "checking" | "valid" | "error";
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
};

/** One DS Inline validation: the message under a field as people type: hint, checking, valid or error, announced politely and fixed with a suggestion. */
export function InlineValidation({ state = "hint", showIcon = true, icon }: InlineValidationProps) {
  return (
    <span role={state === "error" ? "alert" : "status"} aria-live="polite" className="body-xs" style={{ ...row, gap: 4, color: state === "error" ? "var(--color-feedback-error-text)" : state === "valid" ? "var(--color-feedback-success-text)" : "var(--color-text-secondary)" }}>
      {showIcon && <span aria-hidden style={{ display: "flex" }}>{icon ?? (state === "checking" ? <span className="one-spinner" style={{ width: 12, height: 12 }} /> : state === "valid" ? "✓" : state === "error" ? "!" : "i")}</span>}
      {state === "hint" ? "Lowercase letters and numbers only" : state === "checking" ? "Checking availability…" : state === "valid" ? "seri-studio is available" : "That link is taken. Try seri-studio-kl."}
    </span>
  );
}
