import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type PayoutAccountRowProps = {
  /** Figma: State (variant) */
  state?: "fresh" | "stale";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Balance (text) */
  balance?: string;
  /** Figma: Logo initials (text) */
  logoInitials?: string;
};

/** One DS Payout account row: the account payouts go to, shown by its last 4 digits only, never the full number. */
export function PayoutAccountRow({ state = "fresh", title = "Business current account", balance = "RM 8,210.40", logoInitials = "BK" }: PayoutAccountRowProps) {
  return (
    <div style={{ ...row, ...card }}>
      <span aria-hidden className="label-sm" style={{ width: 40, height: 40, borderRadius: 10, display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{logoInitials}</span>
      <div style={{ flex: 1 }}><span className="label-md">{title}</span><br /><span className="body-xs" style={muted}>Account ending 4417{state === "stale" ? " · Balance may be out of date" : ""}</span></div>
      <span className="numeric-md">{balance}</span>
    </div>
  );
}
