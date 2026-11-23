import type * as React from "react";
export type BadgeProps = { tone?: "neutral" | "inverse" | "accent" | "success" | "warning" | "error" | "info"; children: React.ReactNode };

/** One DS Badge: radius 4, label/sm. Colour always paired with text. Accent uses the brand roles (electric is reserved for focus and live state). */
export function Badge({ tone = "neutral", children }: BadgeProps) {
  const map: Record<string, [string, string]> = {
    neutral: ["var(--color-surface-sunken)", "var(--color-text-primary)"], inverse: ["var(--color-surface-inverse)", "var(--color-text-inverse)"],
    accent: ["var(--color-surface-brand)", "var(--color-text-brand)"], success: ["var(--color-feedback-success-surface)", "var(--color-feedback-success-text)"],
    warning: ["var(--color-feedback-warning-surface)", "var(--color-feedback-warning-text)"], error: ["var(--color-feedback-error-surface)", "var(--color-feedback-error-text)"],
    info: ["var(--color-feedback-info-surface)", "var(--color-feedback-info-text)"],
  };
  const [bg, fg] = map[tone];
  return <span className="label-sm" style={{ background: bg, color: fg, borderRadius: "var(--badge-radius)", padding: "var(--space-inset-2xs) var(--space-inline-icon)" }}>{children}</span>;
}
