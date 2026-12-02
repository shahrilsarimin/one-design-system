import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type StepperProps = {
  /** Figma: State (variant) */
  state?: "default" | "min" | "disabled";
  /** Figma: Value (text) */
  value?: string;
  /** Figma: Min value (text) */
  minValue?: string;
  label?: string;
  max?: number;
};

/** One DS Stepper: increments a small number between min and max; the value is announced politely. Use a field above about 20. */
export function Stepper({ state = "default", value = "1", minValue = "1", label = "Guests", max = 20 }: StepperProps) {
  const min = Number(minValue) || 0; const [n, setN] = React.useState(Number(state === "min" ? minValue : value) || min);
  return (
    <div role="group" aria-label={label} style={{ ...row, opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <button type="button" aria-label={`Decrease ${label}`} disabled={state === "disabled" || n <= min} onClick={() => setN(n - 1)} className="one-hit" style={{ ...pill(), width: 40, justifyContent: "center", padding: 0 }}><span aria-hidden>−</span></button>
      <output aria-live="polite" className="numeric-md" style={{ minWidth: 32, textAlign: "center" }}>{n}</output>
      <button type="button" aria-label={`Increase ${label}`} disabled={state === "disabled" || n >= max} onClick={() => setN(n + 1)} className="one-hit" style={{ ...pill(), width: 40, justifyContent: "center", padding: 0 }}><span aria-hidden>+</span></button>
    </div>
  );
}
