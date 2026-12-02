import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type StepperWizardProps = {
  /** Figma: Current (variant) */
  current?: "1" | "2" | "3" | "4";
  /** Figma: Status (variant) */
  status?: "default" | "error";
  /** Figma: Steps (slot) */
  steps?: React.ReactNode;
  /** Figma: Segments (slot) */
  segments?: React.ReactNode;
  labels?: string[];
};

/** One DS Stepper (wizard): shows progress through a multi-step task; the current step is aria-current and each step says done, current or error in words. */
export function StepperWizard({ current = "1", status = "default", steps, segments, labels = ["Details", "Time", "Pay", "Done"] }: StepperWizardProps) {
  return (
    <nav aria-label="Progress"><ol style={{ ...row, listStyle: "none", margin: 0, padding: 0, gap: "var(--space-inline-sm)" }}>
      {(steps ? [] : labels).map((l, i) => { const n = i + 1, cur = Number(current); return <li key={l} aria-current={n === cur ? "step" : undefined} style={{ ...row, gap: 6, flex: 1 }} className="label-sm">
        <span aria-hidden style={{ width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", background: n < cur ? "var(--color-text-primary)" : n === cur ? (status === "error" ? "var(--color-feedback-error-border)" : "var(--color-text-primary)") : "var(--color-surface-sunken)", color: n <= cur ? "var(--color-text-inverse)" : undefined }}>{n < cur ? "✓" : n}</span>
        <span>{l}<span className="one-sr-only">{n < cur ? ", done" : n === cur ? (status === "error" ? ", has an error" : ", current") : ""}</span></span></li>; })}
      {steps}{segments}
    </ol></nav>
  );
}
