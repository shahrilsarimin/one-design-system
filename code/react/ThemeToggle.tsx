import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type ThemeToggleProps = {
  /** Figma: Value (variant) */
  value?: "light" | "dark" | "system";
  /** Figma: State (variant) */
  state?: "default" | "disabled";
  onChange?: (v: "light" | "dark" | "system") => void;
};

/** One DS Theme toggle: picks Light, Dark or the device setting (a radiogroup with named options); remember the choice per device. */
export function ThemeToggle({ value = "light", state = "default", onChange }: ThemeToggleProps) {
  const [pick, setPick] = React.useState(value);
  return (
    <div role="radiogroup" aria-label="Theme" style={{ display: "inline-flex", gap: 2, padding: 2, borderRadius: "var(--radius-pill)", background: "var(--color-surface-sunken)", opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {(["light", "dark", "system"] as const).map((v) => <button key={v} type="button" role="radio" aria-checked={pick === v} disabled={state === "disabled"} onClick={() => { setPick(v); onChange?.(v); }}
        className="label-sm" style={{ ...btnReset, height: 32, padding: "0 12px", borderRadius: "var(--radius-pill)", background: pick === v ? "var(--color-surface-base)" : "transparent", boxShadow: pick === v ? "var(--elevation-1)" : undefined }}>{v === "light" ? "Light" : v === "dark" ? "Dark" : "System"}</button>)}
    </div>
  );
}
