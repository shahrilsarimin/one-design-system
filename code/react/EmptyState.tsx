import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type EmptyStateProps = {
  /** Figma: Context (variant) */
  context?: "page" | "inline";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Body (text) */
  body?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Actions (slot) */
  actions?: React.ReactNode;
};

/** One DS Empty state: first use or no results: says what the area is for and offers one action. Never blames the user. */
export function EmptyState({ context = "page", title = "No services yet", body = "Add your first service so customers can book it.", icon, actions }: EmptyStateProps) {
  return (
    <div role="status" style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "var(--space-stack-sm)", padding: context === "page" ? "var(--space-layout-md)" : "var(--space-inset-lg)" }}>
      {icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}
      <h2 className={context === "page" ? "heading-sm" : "label-lg"} style={{ margin: 0 }}>{title}</h2><p className="body-sm" style={{ margin: 0, maxWidth: 360, ...muted }}>{body}</p>
      {actions ?? <a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>Add a service</a>}
    </div>
  );
}
