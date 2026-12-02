import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type SliderProps = {
  /** Figma: Type (variant) */
  type?: "single" | "range";
  /** Figma: State (variant) */
  state?: "default" | "disabled";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Value text (text) */
  valueText?: string;
  /** Figma: Range text (text) */
  rangeText?: string;
};

/** One DS Slider: pick a value or a range (native range inputs, arrow keys step 10). Shows the value as you drag; pair with a field when precision matters. */
export function Slider({ type = "single", state = "default", label = "Price", valueText, rangeText }: SliderProps) {
  const [lo, setLo] = React.useState(type === "range" ? 20 : 40); const [hi, setHi] = React.useState(80);
  return (
    <fieldset disabled={state === "disabled"} style={{ border: 0, padding: 0, margin: 0, ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <legend className="label-md" style={{ padding: 0, display: "flex", justifyContent: "space-between", width: "100%" }}><span>{label}</span><output className="label-md" aria-live="polite">{type === "range" ? (rangeText ?? `${lo} to ${hi}`) : (valueText ?? lo)}</output></legend>
      <input type="range" min={0} max={100} step={10} value={lo} aria-label={type === "range" ? `${label}, from` : label} onChange={(e) => setLo(Math.min(+e.target.value, type === "range" ? hi : 100))} style={{ accentColor: "var(--color-action-primary-bg)" }} />
      {type === "range" && <input type="range" min={0} max={100} step={10} value={hi} aria-label={`${label}, to`} onChange={(e) => setHi(Math.max(+e.target.value, lo))} style={{ accentColor: "var(--color-action-primary-bg)" }} />}
    </fieldset>
  );
}
