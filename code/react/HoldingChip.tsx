import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type HoldingChipProps = {
  /** Figma: Tone (variant) */
  tone?: "neutral" | "up" | "down";
  /** Figma: Ticker (text) */
  ticker?: string;
  /** Figma: Weight (text) */
  weight?: string;
  /** Figma: Show weight (boolean) */
  showWeight?: boolean;
};

/** One DS Holding chip: one holding as a compact chip: name, share of the portfolio, and direction in words. */
export function HoldingChip({ tone = "neutral", ticker = "SERI", weight = "18%", showWeight = true }: HoldingChipProps) {
  return (
    <span className="label-sm" style={{ ...pill(), height: 28, gap: 6 }}>
      <span>{ticker}</span>{showWeight && <span style={muted}>{weight}</span>}{tone !== "neutral" && <span aria-label={tone === "up" ? "up" : "down"} style={{ color: tone === "up" ? "var(--color-feedback-success-text)" : "var(--color-feedback-error-text)" }}>{tone === "up" ? "↑" : "↓"}</span>}
    </span>
  );
}
