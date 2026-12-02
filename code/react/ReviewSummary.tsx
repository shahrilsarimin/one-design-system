import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ReviewSummaryProps = {
  /** Figma: Type (variant) */
  type?: "inline" | "tile";
};

/** One DS Review summary: the average rating and review count, read as one sentence; stars are decorative. */
export function ReviewSummary({ type = "inline" }: ReviewSummaryProps) {
  return (
    <div role="group" aria-label="4.8 out of 5 from 320 reviews" style={{ ...(type === "tile" ? { ...card, display: "grid", gap: 4, justifyItems: "start" } : { ...row, gap: 8 }) }}>
      <span aria-hidden className={type === "tile" ? "numeric-lg" : "label-md"}>4.8</span><span aria-hidden style={{ letterSpacing: 2 }}>★★★★★</span><span aria-hidden className="body-sm" style={muted}>320 reviews</span>
    </div>
  );
}
