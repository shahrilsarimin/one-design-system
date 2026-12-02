import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type BylineProps = {
  /** Figma: Size (variant) */
  size?: "default" | "compact";
};

/** One DS Byline: who wrote it, when, and how long it takes to read. */
export function Byline({ size = "default" }: BylineProps) {
  return (
    <div style={{ ...row, gap: size === "compact" ? 6 : 10 }}>
      <span aria-hidden className="label-xs" style={{ width: size === "compact" ? 24 : 36, height: size === "compact" ? 24 : 36, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>SH</span>
      <span className={size === "compact" ? "body-xs" : "body-sm"}><span className="label-sm">Shahida Hassan</span><span style={muted}> · <time dateTime="2026-12-02">2 Dec 2026</time> · 4 min read</span></span>
    </div>
  );
}
