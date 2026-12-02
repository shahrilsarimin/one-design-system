import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type DividerProps = {
  /** Figma: Orientation (variant) */
  orientation?: "horizontal" | "vertical";
  /** Figma: Emphasis (variant) */
  emphasis?: "subtle" | "default";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Show label (boolean) */
  showLabel?: boolean;
};

/** One DS Divider: separates groups only when space alone can't (role separator); prefer spacing first. */
export function Divider({ orientation = "horizontal", emphasis = "subtle", label = "or", showLabel = false }: DividerProps) {
  return (
    <>{showLabel && orientation === "horizontal" ? <div role="separator" aria-label={label} style={{ ...row, gap: 12 }}><span aria-hidden style={{ flex: 1, height: 1, background: emphasis === "default" ? "var(--color-border-default)" : "var(--color-border-subtle)" }} /><span className="label-xs" style={muted}>{label}</span><span aria-hidden style={{ flex: 1, height: 1, background: emphasis === "default" ? "var(--color-border-default)" : "var(--color-border-subtle)" }} /></div>
      : <div role="separator" aria-orientation={orientation} style={{ [orientation === "vertical" ? "width" : "height"]: 1, [orientation === "vertical" ? "alignSelf" : "width"]: orientation === "vertical" ? "stretch" : "100%", minHeight: orientation === "vertical" ? 24 : undefined, background: emphasis === "default" ? "var(--color-border-default)" : "var(--color-border-subtle)" }} />}</>
  );
}
