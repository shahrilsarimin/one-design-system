import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type PaymentRowProps = {
  /** Figma: Type (variant) */
  type?: "debit" | "credit" | "pending";
  /** Figma: Show leading (boolean) */
  showLeading?: boolean;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  title?: string;
  meta?: string;
  amount?: string;
};

/** One DS Payment row: one deposit, refund, payout or fee in a list; direction is said in words, not only by sign or colour. */
export function PaymentRow({ type = "debit", showLeading = true, showIcon = true, title = "Deposit · Aisyah Rahman", meta = "Tue 2 Dec, 10:31", amount = "RM 50.00" }: PaymentRowProps) {
  return (
    <div style={{ ...row, padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      {showLeading && <span aria-hidden style={{ width: 40, height: 40, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>{showIcon ? (type === "credit" ? "↓" : "↑") : null}</span>}
      <div style={{ flex: 1 }}><span className="body-md">{title}</span><br /><span className="body-xs" style={muted}>{meta}{type === "pending" ? " · Pending" : ""}</span></div>
      <span className="numeric-md" style={{ fontVariantNumeric: "tabular-nums" }}><span className="one-sr-only">{type === "credit" ? "Received " : type === "debit" ? "Paid " : "Pending "}</span>{type === "credit" ? "+" : "−"}{amount}</span>
    </div>
  );
}
