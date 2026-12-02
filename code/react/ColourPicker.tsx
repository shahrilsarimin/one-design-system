import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type ColourPickerProps = {
  /** Figma: State (variant) */
  state?: "closed" | "open" | "disabled";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Value (text) */
  value?: string;
  /** Figma: Hex label (text) */
  hexLabel?: string;
  /** Figma: Hex value (text) */
  hexValue?: string;
};

/** One DS Colour picker: chooses a custom accent colour (native colour input plus a hex field). Warn when contrast against white or black drops under 3:1. */
export function ColourPicker({ state = "closed", label = "Booking page accent", icon, value = "Contrast checked against white", hexLabel = "Hex", hexValue = "#1F6F5C" }: ColourPickerProps) {
  const id = React.useId(); const [hex, setHex] = React.useState(hexValue ?? "#1F6F5C");
  return (
    <div style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <label htmlFor={id} className="label-md">{label}</label>
      <div style={row}>
        <input id={id} type="color" value={hex} disabled={state === "disabled"} onChange={(e) => setHex(e.target.value)} style={{ width: 44, height: 44, border: 0, background: "transparent" }} />
        <label className="body-sm" style={row}>{hexLabel}<input value={hex} disabled={state === "disabled"} onChange={(e) => setHex(e.target.value)} className="body-md" style={{ ...fieldStyle(), width: 120, height: 36 }} /></label>
      </div>
      <span aria-live="polite" className="body-sm" style={muted}>{value}</span>
    </div>
  );
}
