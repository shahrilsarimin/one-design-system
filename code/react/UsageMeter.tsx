import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type UsageMeterProps = {
  /** Figma: Tone (variant) */
  tone?: "default" | "near-limit" | "full";
  /** Figma: Title (text) */
  title?: string;
};

/** One DS Usage meter: how much of a limit is used (role meter) with the numbers in text; near the limit it says what happens next. */
export function UsageMeter({ tone = "default", title = "Reminder messages" }: UsageMeterProps) {
  const used = tone === "full" ? 500 : tone === "near-limit" ? 410 : 180;
  return (
    <div style={stack("6px")}>
      <div style={{ ...row, justifyContent: "space-between" }}><span className="label-md">{title}</span><span className="label-sm" style={{ color: tone === "full" ? "var(--color-feedback-error-text)" : tone === "near-limit" ? "var(--color-feedback-warning-text)" : "var(--color-text-secondary)" }}>{used} of 500</span></div>
      <div role="meter" aria-label={title} aria-valuenow={used} aria-valuemin={0} aria-valuemax={500} aria-valuetext={`${used} of 500 used`} style={{ height: 8, borderRadius: 4, background: "var(--color-surface-sunken)", overflow: "hidden" }}><div style={{ width: `${used / 5}%`, height: "100%", background: tone === "full" ? "var(--color-feedback-error-border)" : "var(--color-text-primary)" }} /></div>
      {tone !== "default" && <span className="body-xs" style={muted}>{tone === "full" ? "Limit reached. Reminders pause until 1 Jan." : "80% used. Upgrade to keep sending."}</span>}
    </div>
  );
}
