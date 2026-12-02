import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type FilterChipProps = {
  /** Figma: Selected (variant) */
  selected?: "false" | "true";
  /** Figma: State (variant) */
  state?: "default" | "disabled";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  onToggle?: () => void;
};

/** One DS Filter chip: toggles one filter on a list, map or calendar (aria-pressed). Use Tabs for navigation. */
export function FilterChip({ selected = "false", state = "default", label = "Available today", icon, onToggle }: FilterChipProps) {
  return (
    <button type="button" aria-pressed={selected === "true"} disabled={state === "disabled"} onClick={onToggle} style={{ ...pill(selected === "true"), opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }} className="label-md">{icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}{label}</button>
  );
}
