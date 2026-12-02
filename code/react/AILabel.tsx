import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type AILabelProps = {
  /** Figma: Style (variant) */
  style?: "subtle" | "solid";
  /** Figma: Size (variant) */
  size?: "medium" | "small";
  /** Figma: Label (text) */
  label?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
};

/** One DS AI label: marks AI-generated content in words (Made with AI), never only with a sparkle icon. */
export function AILabel({ style = "subtle", size = "medium", label = "Made with AI", showIcon = true, icon }: AILabelProps) {
  return (
    <span className={size === "small" ? "label-xs" : "label-sm"} style={{ ...pill(style === "solid"), height: size === "small" ? 20 : 24, gap: 4 }}>
      {showIcon && <span aria-hidden style={{ display: "flex" }}>{icon ?? "✦"}</span>}{label}
    </span>
  );
}
