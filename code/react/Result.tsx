import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss, useModal } from "./_internal";

export type ResultProps = {
  /** Figma: Type (variant) */
  type?: "success" | "info" | "warning" | "error" | "not-found" | "no-access";
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
};

/** One DS Result: the outcome of a whole task or page (success, info, warning, error, not found, no access) with one way forward. */
export function Result({ type = "success", showActions = true }: ResultProps) {
  const tone = type === "success" ? "success" : type === "warning" ? "warning" : type === "error" ? "error" : "info";
  const m = ({ success: ["Booking confirmed", "✓", "Aisyah gets a confirmation message now.", "View booking"], info: ["Changes take effect tomorrow", "i", "New opening hours apply from 3 Dec.", "Back to settings"], warning: ["Payment is still pending", "!", "We'll confirm once your bank approves it.", "Check status"], error: ["Payment didn't go through", "!", "No money was taken. Try another method.", "Try again"], "not-found": ["Page not found", "?", "The link may be old. Search or go home.", "Go to home"], "no-access": ["You don't have access", "🔒", "Ask the studio owner to invite you.", "Request access"] } as Record<string, string[]>)[type ?? "success"];
  return (
    <div role={type === "error" ? "alert" : "status"} style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "var(--space-stack-sm)", padding: "var(--space-layout-md) var(--space-inset-lg)" }}>
      <span aria-hidden className="heading-md" style={{ width: 64, height: 64, borderRadius: "50%", display: "grid", placeItems: "center", background: `var(--color-feedback-${tone}-surface)`, color: `var(--color-feedback-${tone}-text)` }}>{m[1]}</span>
      <h1 className="heading-sm" style={{ margin: 0 }}>{m[0]}</h1><p className="body-md" style={{ margin: 0, maxWidth: 420, ...muted }}>{m[2]}</p>
      {showActions && <div style={{ ...row, flexWrap: "wrap", justifyContent: "center" }}><a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>{m[3]}</a></div>}
    </div>
  );
}
