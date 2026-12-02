import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type CountdownProps = {
  /** Figma: Tone (variant) */
  tone?: "neutral" | "warning" | "critical";
  /** Figma: Size (variant) */
  size?: "inline" | "block";
  /** Figma: Time (text) */
  time?: string;
  /** Figma: Label (text) */
  label?: string;
};

/** One DS Countdown: time left before something expires (role timer, not announced every second); warn early and say what happens at zero. */
export function Countdown({ tone = "neutral", size = "inline", time = "04:59", label = "left to pay deposit" }: CountdownProps) {
  return (
    <span role="timer" aria-live="off" aria-label={`${label} ${time}`} className={size === "block" ? "numeric-lg" : "label-md"} style={{ display: size === "block" ? "grid" : "inline-flex", gap: size === "block" ? 4 : 6, color: tone === "critical" ? "var(--color-feedback-error-text)" : tone === "warning" ? "var(--color-feedback-warning-text)" : undefined }}>
      {size === "block" && <span className="label-sm" style={muted}>{label}</span>}<span style={{ fontVariantNumeric: "tabular-nums" }}>{time}</span>{size === "inline" && <span className="body-sm" style={muted}>{label}</span>}
    </span>
  );
}
