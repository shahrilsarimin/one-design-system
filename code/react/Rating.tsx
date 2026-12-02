import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle } from "./_internal";

export type RatingProps = {
  /** Figma: Value (variant) */
  value?: "0" | "1" | "2" | "3" | "4" | "5";
  /** Figma: State (variant) */
  state?: "default" | "disabled";
  label?: string;
};

/** One DS Rating: scores 0 to 5 with whole stars; each star is a named radio. Ask for a comment only after a low score. */
export function Rating({ value = "0", state = "default", label = "Your rating" }: RatingProps) {
  const [n, setN] = React.useState(Number(value) || 0);
  return (
    <div role="radiogroup" aria-label={label} style={{ ...row, gap: 4, opacity: state === "disabled" ? "var(--opacity-disabled)" : undefined }}>
      {[1, 2, 3, 4, 5].map((i) => <button key={i} type="button" role="radio" aria-checked={n === i} aria-label={`Rate ${i} of 5`} disabled={state === "disabled"} onClick={() => setN(i)} className="one-hit" style={{ ...btnReset, fontSize: 24, color: i <= n ? "var(--color-text-primary)" : "var(--color-border-strong)" }}><span aria-hidden>{i <= n ? "★" : "☆"}</span></button>)}
    </div>
  );
}
