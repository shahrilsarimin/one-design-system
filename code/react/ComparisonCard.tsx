import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ComparisonCardProps = {
  /** Figma: Tone (variant) */
  tone?: "default" | "highlighted";
};

/** One DS Comparison card: one side of a comparison; included and missing items are said in words, not only with ticks. */
export function ComparisonCard({ tone = "default" }: ComparisonCardProps) {
  const feats = [["Online booking 24/7", true, false], ["Automatic reminders", true, false], ["Deposits", true, false], ["Works offline", false, true]];
  return (
    <article aria-label={tone === "highlighted" ? "Seri Studio" : "Paper diary"} style={{ ...card, ...stack("var(--space-stack-sm)"), boxShadow: tone === "highlighted" ? "inset 0 0 0 2px var(--color-text-primary)" : card.boxShadow }}>
      <h3 className="label-lg" style={{ margin: 0 }}>{tone === "highlighted" ? "Seri Studio" : "Paper diary"}</h3>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("8px") }} className="body-sm">{feats.map(([f, a, b]) => { const yes = tone === "highlighted" ? a : b; return <li key={f as string} style={row}><span aria-hidden>{yes ? "✓" : "–"}</span><span>{f}</span><span className="one-sr-only">{yes ? ", included" : ", not included"}</span></li>; })}</ul>
    </article>
  );
}
