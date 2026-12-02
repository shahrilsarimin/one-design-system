import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type TrustRowProps = {
  /** Figma: Type (variant) */
  type?: "payment" | "guarantee";
};

/** One DS Trust row: reassurance near a payment or signup: accepted methods as text, or the guarantees that apply. */
export function TrustRow({ type = "payment" }: TrustRowProps) {
  return (
    <ul aria-label={type === "payment" ? "Accepted payments" : "Our guarantees"} style={{ listStyle: "none", margin: 0, padding: 0, ...row, flexWrap: "wrap", gap: 12 }} className="label-sm">
      {(type === "payment" ? ["Card", "Online banking", "QR pay", "E-wallet"] : ["Free cancellation 24h before", "Deposit refunded automatically", "Secure checkout"]).map((t) => <li key={t} style={{ ...(type === "payment" ? { ...pill(), height: 28 } : row), gap: 6 }}>{type === "guarantee" && <span aria-hidden>✓</span>}{t}</li>)}
    </ul>
  );
}
