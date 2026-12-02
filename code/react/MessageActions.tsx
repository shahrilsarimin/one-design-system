import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type MessageActionsProps = {
  /** Figma: State (variant) */
  state?: "default" | "rated-good" | "rated-bad";
  /** Figma: Show read aloud (boolean) */
  showReadAloud?: boolean;
  /** Figma: Show share (boolean) */
  showShare?: boolean;
};

/** One DS Message actions: actions under an AI message as a toolbar of named buttons; ratings are toggles that confirm politely. */
export function MessageActions({ state = "default", showReadAloud = true, showShare = true }: MessageActionsProps) {
  const [rating, setRating] = React.useState(state === "rated-good" ? "good" : state === "rated-bad" ? "bad" : "");
  return (
    <div role="toolbar" aria-label="Message actions" style={{ ...row, gap: 2 }}>
      <button type="button" aria-label="Copy" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>⧉</span></button>
      <button type="button" aria-label="Good response" aria-pressed={rating === "good"} onClick={() => setRating(rating === "good" ? "" : "good")} style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>👍</span></button>
      <button type="button" aria-label="Bad response" aria-pressed={rating === "bad"} onClick={() => setRating(rating === "bad" ? "" : "bad")} style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>👎</span></button>
      {showReadAloud && <button type="button" aria-label="Read aloud" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>🔈</span></button>}
      {showShare && <button type="button" aria-label="Share" style={{ ...btnReset, width: 36, height: 36 }}><span aria-hidden>↗</span></button>}
      <span aria-live="polite" className="one-sr-only">{rating ? "Thanks for the feedback" : ""}</span>
    </div>
  );
}
