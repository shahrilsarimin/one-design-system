import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type InputGroupProps = {
  /** Figma: Type (variant) */
  type?: "prefix" | "suffix" | "both" | "pair-horizontal" | "pair-vertical";
  /** Figma: State (variant) */
  state?: "default" | "disabled";
  label?: string;
  prefix?: string;
  suffix?: string;
  secondLabel?: string;
};

/** One DS Input group: attaches fixed words to a field (https://, RM, minutes) or joins two fields answered together; the fixed words are part of the accessible description. */
export function InputGroup({ type = "prefix", state = "default", label = "Booking link", prefix = "https://", suffix = "minutes", secondLabel = "Second value" }: InputGroupProps) {
  const id = React.useId();
  return (
    <div role="group" aria-labelledby={`${id}-l`} style={{ ...stack("var(--space-stack-sm)"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      <span id={`${id}-l`} className="label-md">{label}</span>
      <div style={{ display: "flex", flexDirection: type === "pair-vertical" ? "column" : "row", ...fieldStyle(), padding: 0, height: "auto", overflow: "hidden" }}>
        {(type === "prefix" || type === "both") && <span aria-hidden className="body-lg" style={{ padding: "0 12px", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{prefix}</span>}
        <input aria-labelledby={`${id}-l`} aria-describedby={prefix || suffix ? `${id}-a` : undefined} disabled={state === "disabled"} className="body-lg" style={{ flex: 1, border: 0, padding: "0 12px", height: "var(--field-height)", background: "transparent" }} />
        {(type === "pair-horizontal" || type === "pair-vertical") && <input aria-label={secondLabel} disabled={state === "disabled"} className="body-lg" style={{ flex: 1, border: 0, borderLeft: type === "pair-horizontal" ? "1px solid var(--field-border)" : undefined, borderTop: type === "pair-vertical" ? "1px solid var(--field-border)" : undefined, padding: "0 12px", height: "var(--field-height)", background: "transparent" }} />}
        {(type === "suffix" || type === "both") && <span aria-hidden className="body-lg" style={{ padding: "0 12px", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{suffix}</span>}
      </div>
      <span id={`${id}-a`} className="one-sr-only">{[prefix, suffix].filter(Boolean).join(" ")}</span>
    </div>
  );
}
