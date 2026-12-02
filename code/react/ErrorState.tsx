import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type ErrorStateProps = {
  /** Figma: Type (variant) */
  type?: "load-failed" | "offline";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  onRetry?: () => void;
};

/** One DS Error state: recovers from a failure: what happened, whether data is safe, one way forward. No error codes as headlines, no 'Oops'. */
export function ErrorState({ type = "load-failed", title, showIcon = true, showActions = true, icon, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "var(--space-stack-sm)", padding: "var(--space-inset-lg)" }}>
      {showIcon && <span aria-hidden style={{ display: "flex" }}>{icon ?? "!"}</span>}
      <h2 className="label-lg" style={{ margin: 0 }}>{title ?? (type === "offline" ? "You're offline" : "Bookings didn't load")}</h2>
      <p className="body-sm" style={{ margin: 0, ...muted }}>{type === "offline" ? "Changes will sync when you reconnect." : "Your data is safe. Try again in a moment."}</p>
      {showActions && <button type="button" onClick={onRetry} className="label-md" style={pill(true)}>Try again</button>}
    </div>
  );
}
