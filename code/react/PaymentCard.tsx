import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type PaymentCardProps = {
  /** Figma: Side (variant) */
  side?: "front" | "back";
  /** Figma: State (variant) */
  state?: "default" | "frozen";
  /** Figma: Cardholder (text) */
  cardholder?: string;
  /** Figma: Brand (text) */
  brand?: string;
  /** Figma: Number (text) */
  number?: string;
  /** Figma: Expiry (text) */
  expiry?: string;
  /** Figma: Type (text) */
  type?: string;
  /** Figma: CVV (text) */
  cvv?: string;
  /** Figma: Note (text) */
  note?: string;
  /** Figma: Frozen label (text) */
  frozenLabel?: string;
};

/** One DS Payment card: a card shown with its last 4 digits only; the full number and CVV appear only after an explicit reveal. */
export function PaymentCard({ side = "front", state = "default", cardholder = "Nurul Huda", brand = "Seri Pay", number = "4417", expiry = "08/29", type = "Debit", cvv = "•••", note = "Never share your CVV", frozenLabel = "Card frozen" }: PaymentCardProps) {
  return (
    <figure aria-label={`${brand} card ending ${number.slice(-4)}${state === "frozen" ? ", frozen" : ""}`} style={{ margin: 0, aspectRatio: "1.586", maxWidth: 340, borderRadius: "var(--radius-lg)", padding: 20, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: state === "frozen" ? 0.6 : 1 }}>
      {side === "front" ? <><div style={{ ...row, justifyContent: "space-between" }}><span className="label-md">{brand}</span><span className="label-xs">{type}</span></div>
        <span className="numeric-md" style={{ letterSpacing: "0.12em" }}>•••• {number.slice(-4)}</span>
        <div style={{ ...row, justifyContent: "space-between" }} className="label-sm"><span>{cardholder}</span><span>{expiry}</span></div></>
      : <><span aria-hidden style={{ height: 36, margin: "0 -20px", background: "var(--color-text-primary)" }} /><span className="label-sm">CVV <span className="numeric-md">{cvv}</span></span><span className="body-xs">{note}</span></>}
      {state === "frozen" && <span role="status" className="label-sm">{frozenLabel}</span>}
    </figure>
  );
}
