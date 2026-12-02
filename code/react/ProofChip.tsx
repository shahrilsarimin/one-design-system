import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ProofChipProps = {
  /** Figma: Tone (variant) */
  tone?: "default" | "inverse";
};

/** One DS Proof chip: one short, true proof point (a count, an award, a certification); never invented. */
export function ProofChip({ tone = "default" }: ProofChipProps) {
  return (
    <span className="label-sm" style={{ ...pill(tone === "inverse"), height: 32, gap: 6 }}><span aria-hidden>✓</span>1,200 studios use Seri</span>
  );
}
