import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type InvoiceProps = {
  /** Figma: Status (variant) */
  status?: "due" | "paid" | "overdue";
  /** Figma: Business (text) */
  business?: string;
  /** Figma: Invoice no. (text) */
  invoiceNo?: string;
  /** Figma: Amount (text) */
  amount?: string;
  /** Figma: Billed to (text) */
  billedTo?: string;
  /** Figma: Show line items (boolean) */
  showLineItems?: boolean;
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
};

/** One DS Invoice: what is owed, to whom and by when; status in words, the pay button restates the amount. */
export function Invoice({ status = "due", business = "Seri Studio", invoiceNo = "0412", amount = "RM 225.00", billedTo = "Aisyah Rahman", showLineItems = true, showActions = true }: InvoiceProps) {
  return (
    <article aria-label={`Invoice ${invoiceNo}`} style={{ ...card, ...stack("var(--space-stack-md)") }}>
      <div style={{ ...row, justifyContent: "space-between" }}><div><h2 className="label-lg" style={{ margin: 0 }}>{business}</h2><span className="body-xs" style={muted}>Invoice {invoiceNo}</span></div>
        <span className="label-xs" style={{ ...pill(status === "paid"), height: 24, background: status === "overdue" ? "var(--color-feedback-error-surface)" : undefined, color: status === "overdue" ? "var(--color-feedback-error-text)" : undefined }}>{status === "due" ? "Due 9 Dec" : status === "paid" ? "Paid" : "Overdue by 3 days"}</span></div>
      <span className="body-sm" style={muted}>Billed to {billedTo}</span>
      {showLineItems && <table className="body-sm" style={{ width: "100%", borderCollapse: "collapse" }}><caption className="one-sr-only">Line items</caption><tbody>{[["Haircut", "RM 45.00"], ["Colour", "RM 180.00"]].map(([a, b]) => <tr key={a}><th scope="row" style={{ textAlign: "left", fontWeight: 400, padding: "6px 0" }}>{a}</th><td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{b}</td></tr>)}</tbody></table>}
      <p style={{ margin: 0, ...row, justifyContent: "space-between" }}><span className="label-md">Total</span><span className="numeric-lg">{amount}</span></p>
      {showActions && status !== "paid" && <div style={row}><button type="button" className="label-md" style={pill(true)}>Pay {amount}</button><button type="button" className="label-md" style={pill()}>Download PDF</button></div>}
    </article>
  );
}
