import * as React from "react";

export type ToastProps = { message: string; type?: "success" | "error" | "undo" | "loading"; onUndo?: () => void; icon?: React.ReactNode };

/** One DS Toast: an inverse pill for transient news. Announced politely (role="status"); an Undo toast stays until acted on or dismissed and never takes focus. */
export function Toast({ message, type = "success", onUndo, icon }: ToastProps) {
  return (
    <div role="status" aria-live="polite" className="body-sm" style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-inline-md)", minHeight: 48, padding: "0 var(--space-inset-md)",
      borderRadius: "var(--radius-pill)", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", boxShadow: "var(--elevation-3)" }}>
      {type === "loading" ? <span className="one-spinner" aria-hidden /> : icon ? <span aria-hidden style={{ display: "inline-flex" }}>{icon}</span> : null}
      <span>{message}</span>
      {type === "undo" && onUndo && <button type="button" onClick={onUndo} className="label-md one-hit" style={{ position: "relative", border: 0, background: "transparent", color: "inherit", textDecoration: "underline" }}>Undo</button>}
    </div>
  );
}
