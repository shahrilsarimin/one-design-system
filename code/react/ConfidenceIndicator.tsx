import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ConfidenceIndicatorProps = {
  /** Figma: Level (variant) */
  level?: "high" | "medium" | "low";
  /** Figma: Label (text) */
  label?: string;
};

/** One DS Confidence indicator: how sure the AI is, always in words (High, Medium, Low) with bars as support; Low tells people to check. */
export function ConfidenceIndicator({ level = "high", label = "Medium confidence" }: ConfidenceIndicatorProps) {
  return (
    <span className="label-sm" style={{ ...row, gap: 6 }}>
      <span aria-hidden style={{ display: "inline-flex", gap: 2 }}>{[0, 1, 2].map((i) => <span key={i} style={{ width: 4, height: 8 + i * 4, borderRadius: 1, background: i < (level === "high" ? 3 : level === "medium" ? 2 : 1) ? "var(--color-text-primary)" : "var(--color-border-default)" }} />)}</span>
      {label}
    </span>
  );
}
