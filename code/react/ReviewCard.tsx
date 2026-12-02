import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type ReviewCardProps = {
  /** Figma: Type (variant) */
  type?: "text" | "with-headline" | "video";
};

/** One DS Review card: one customer review with rating in words, the reviewer, and whether the booking was verified. */
export function ReviewCard({ type = "text" }: ReviewCardProps) {
  return (
    <article style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      {type === "video" && <a href="#" aria-label="Play Nurul's video review, 0:45" style={{ position: "relative", display: "grid", placeItems: "center", aspectRatio: "16 / 9", borderRadius: 12, background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)" }}><span aria-hidden>▶</span></a>}
      <span role="img" aria-label="5 out of 5 stars">★★★★★</span>
      {type === "with-headline" && <h3 className="label-lg" style={{ margin: 0 }}>Finally a salon that texts back</h3>}
      <p className="body-md" style={{ margin: 0 }}>Booked at midnight, got a reminder the day before, and the cut was perfect.</p>
      <span className="body-xs" style={muted}>Nurul Huda · Verified booking · 28 Nov</span>
    </article>
  );
}
