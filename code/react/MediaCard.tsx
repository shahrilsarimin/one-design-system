import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { useDismiss } from "./_internal";

export type MediaCardProps = {
  /** Figma: Ratio (variant) */
  ratio?: "landscape" | "portrait";
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Meta (text) */
  meta?: string;
  /** Figma: Play icon (swap) */
  playIcon?: React.ReactNode;
};

/** One DS Media card: image or video led card; the title is real text, never baked into the thumbnail. */
export function MediaCard({ ratio = "landscape", title = "How Seri Studio fills Fridays", meta = "3 min · Case study", playIcon }: MediaCardProps) {
  return (
    <article style={{ ...stack("var(--space-stack-sm)") }}>
      <a href="#" aria-label={`${title}, play video`} style={{ position: "relative", display: "block", aspectRatio: ratio === "portrait" ? "3 / 4" : "16 / 9", borderRadius: "var(--radius-lg)", background: "var(--color-surface-inverse)" }}>
        <span aria-hidden style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "var(--color-text-inverse)" }}>{playIcon ?? "▶"}</span></a>
      <h3 className="label-lg" style={{ margin: 0 }}>{title}</h3><span className="body-sm" style={muted}>{meta}</span>
    </article>
  );
}
