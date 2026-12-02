import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type IndexBarProps = {
  /** Figma: Platform (variant) */
  platform?: "ios" | "android";
  /** Figma: State (variant) */
  state?: "default" | "scrubbing";
  /** Figma: Show bubble (boolean) */
  showBubble?: boolean;
  /** Figma: Bubble letter (text) */
  bubbleLetter?: string;
};

/** One DS Index bar: jumps through a long A to Z list; letters are real links to their sections so screen readers get them too. */
export function IndexBar({ platform = "ios", state = "default", showBubble = true, bubbleLetter = "M" }: IndexBarProps) {
  return (
    <nav aria-label="Index" style={{ display: "grid", gap: platform === "android" ? 0 : 2, justifyItems: "center", width: 24 }}>
      {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l) => <a key={l} href={`#letter-${l}`} className="label-xs" style={{ color: "var(--color-text-secondary)", textDecoration: "none", minHeight: 16 }}>{l}</a>)}
      {state === "scrubbing" && showBubble && <span aria-live="polite" className="heading-md" style={{ position: "absolute", right: 40, width: 56, height: 56, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)" }}>{bubbleLetter}</span>}
    </nav>
  );
}
