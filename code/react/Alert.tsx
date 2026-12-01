import * as React from "react";

export type AlertProps = { tone?: "info" | "success" | "warning" | "error"; title: string; children?: React.ReactNode; icon?: React.ReactNode; action?: React.ReactNode; onClose?: () => void };

/** One DS Alert: status that needs attention. Errors use role="alert" (assertive); others role="status" (polite). The icon is decorative; the title carries the meaning. */
export function Alert({ tone = "info", title, children, icon, action, onClose }: AlertProps) {
  return (
    <div role={tone === "error" ? "alert" : "status"} style={{ display: "flex", gap: "var(--space-inline-md)", padding: "var(--space-inset-md)", borderRadius: "var(--radius-md)",
      background: `var(--color-feedback-${tone}-surface)`, border: `1px solid var(--color-feedback-${tone}-border)` }}>
      {icon && <span aria-hidden style={{ color: `var(--color-feedback-${tone}-icon)`, display: "inline-flex" }}>{icon}</span>}
      <div style={{ display: "grid", gap: "var(--space-stack-xs)", flex: 1 }}>
        <p className="label-md" style={{ margin: 0, color: `var(--color-feedback-${tone}-text)` }}>{title}</p>
        {children && <div className="body-sm" style={{ color: "var(--color-text-primary)" }}>{children}</div>}
        {action}
      </div>
      {onClose && <button type="button" className="one-hit" aria-label="Dismiss" onClick={onClose} style={{ position: "relative", border: 0, background: "transparent", alignSelf: "flex-start" }}><span aria-hidden>×</span></button>}
    </div>
  );
}
