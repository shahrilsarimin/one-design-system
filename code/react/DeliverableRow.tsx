import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type DeliverableRowProps = {
  /** Figma: State (variant) */
  state?: "default" | "delivered";
};

/** One DS Deliverable row: one item in a scope of work with its due or delivered date; status in words. */
export function DeliverableRow({ state = "default" }: DeliverableRowProps) {
  return (
    <div style={{ ...row, padding: "12px 0", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <span aria-hidden>{state === "delivered" ? "✓" : "○"}</span>
      <span style={{ flex: 1 }}><span className="label-md">Booking flow prototype</span><br /><span className="body-xs" style={muted}>{state === "delivered" ? "Delivered 28 Nov" : "Due 9 Dec"}</span></span>
      <span className="label-xs" style={{ ...pill(state === "delivered"), height: 24 }}>{state === "delivered" ? "Delivered" : "In progress"}</span>
    </div>
  );
}
