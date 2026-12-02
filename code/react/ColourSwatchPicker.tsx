import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type ColourSwatchPickerProps = {
  /** Figma: State (variant) */
  state?: "default" | "selected" | "disabled";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Swatches (slot) */
  swatches?: React.ReactNode;
};

/** One DS Colour swatch picker: picks a preset colour; each swatch is a named radio so colour is never the only signal. */
export function ColourSwatchPicker({ state = "default", label = "Calendar colour", swatches }: ColourSwatchPickerProps) {
  const colours = [1, 2, 3, 4, 5, 6].map((i) => ({ name: ["Ink", "Stone", "Sage", "Clay", "Sky", "Plum"][i - 1]!, v: `var(--color-dataviz-categorical-${i})` })); const [pick, setPick] = React.useState("Ink");
  return (
    <div role="radiogroup" aria-label={label} style={{ ...row, gap: 8, flexWrap: "wrap", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {swatches ?? colours.map((c) => <button key={c.name} type="button" role="radio" aria-checked={pick === c.name} aria-label={c.name} disabled={state === "disabled"} onClick={() => setPick(c.name)}
        style={{ ...btnReset, width: 36, height: 36, borderRadius: "50%", display: "grid", placeItems: "center", boxShadow: pick === c.name ? "0 0 0 2px var(--color-text-primary)" : undefined }}><span aria-hidden style={{ width: 28, height: 28, borderRadius: "50%", background: c.v }} /></button>)}
    </div>
  );
}
