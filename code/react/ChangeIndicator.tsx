import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ChangeIndicatorProps = {
  /** Figma: Direction (variant) */
  direction?: "up" | "down" | "flat";
  /** Figma: Style (variant) */
  style?: "pill" | "plain";
  /** Figma: Value (text) */
  value?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
};

/** One DS Change indicator: how a number moved, in words for screen readers and an arrow on screen; colour only supports it. */
export function ChangeIndicator({ direction = "up", style = "pill", value = "12%", showIcon = true }: ChangeIndicatorProps) {
  return (
    <span className="label-sm" style={{ ...(style === "pill" ? { ...pill(), height: 24 } : row), gap: 4, color: direction === "up" ? "var(--color-feedback-success-text)" : direction === "down" ? "var(--color-feedback-error-text)" : undefined }}>
      {showIcon && <span aria-hidden>{direction === "up" ? "↑" : direction === "down" ? "↓" : "→"}</span>}<span className="one-sr-only">{direction === "up" ? "Up " : direction === "down" ? "Down " : "No change "}</span>{value}
    </span>
  );
}
