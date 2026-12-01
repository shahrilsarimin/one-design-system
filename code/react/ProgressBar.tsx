import * as React from "react";

export type ProgressBarProps = { value: number; label: string; showValue?: boolean };

/** One DS Progress bar: role="progressbar" with its value; the label names what is progressing. */
export function ProgressBar({ value, label, showValue = true }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  const id = React.useId();
  return (
    <div style={{ display: "grid", gap: "var(--space-stack-sm)" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span id={id} className="label-sm">{label}</span>
        {showValue && <span className="label-sm" aria-hidden style={{ color: "var(--color-text-secondary)" }}>{v}%</span>}
      </div>
      <div role="progressbar" aria-labelledby={id} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} style={{ height: 6, borderRadius: "var(--radius-pill)", background: "var(--color-surface-sunken)", overflow: "hidden" }}>
        <div style={{ width: `${v}%`, height: "100%", background: "var(--color-action-primary-bg)" }} />
      </div>
    </div>
  );
}
