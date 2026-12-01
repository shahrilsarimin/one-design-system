import * as React from "react";

export type Status = "confirmed" | "pending" | "checked-in" | "cancelled" | "no-show";
export type StatusPillProps = { status: Status; showDot?: boolean; label?: string };

const MAP: Record<Status, { label: string; tone: "success" | "warning" | "info" | "error" }> = {
  confirmed: { label: "Confirmed", tone: "success" }, pending: { label: "Pending", tone: "warning" }, "checked-in": { label: "Checked in", tone: "info" },
  cancelled: { label: "Cancelled", tone: "error" }, "no-show": { label: "No-show", tone: "error" },
};

/** One DS Status pill: the status word always shows (never colour alone); the dot is decorative. */
export function StatusPill({ status, showDot = true, label }: StatusPillProps) {
  const m = MAP[status];
  return (
    <span className="label-sm" style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-inline-xs)", height: 24, padding: "0 var(--space-inset-compact) 0 var(--space-inset-sm)",
      borderRadius: "var(--radius-pill)", background: `var(--color-feedback-${m.tone}-surface)`, color: `var(--color-feedback-${m.tone}-text)` }}>
      {showDot && <span aria-hidden style={{ width: 6, height: 6, borderRadius: "50%", background: `var(--color-feedback-${m.tone}-icon)` }} />}
      {label ?? m.label}
    </span>
  );
}
