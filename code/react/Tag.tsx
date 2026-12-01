import * as React from "react";

export type TagProps = { label: string; size?: "md" | "sm"; onRemove?: () => void; removeIcon?: React.ReactNode };

/** One DS Tag: a label for a chosen value. The remove button is named "Remove <label>". */
export function Tag({ label, size = "md", onRemove, removeIcon }: TagProps) {
  return (
    <span className={size === "sm" ? "label-sm" : "label-md"} style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-inline-xs)", height: size === "sm" ? 24 : 32,
      padding: "0 var(--space-inset-sm)", borderRadius: "var(--radius-pill)", background: "var(--color-surface-sunken)", color: "var(--color-text-primary)" }}>
      {label}
      {onRemove && (
        <button type="button" className="one-hit" aria-label={`Remove ${label}`} onClick={onRemove}
          style={{ position: "relative", border: 0, background: "transparent", padding: 0, display: "inline-flex", color: "var(--color-text-secondary)" }}>
          <span aria-hidden>{removeIcon ?? "×"}</span>
        </button>
      )}
    </span>
  );
}
