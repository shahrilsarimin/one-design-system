import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type MapProps = {
  /** Figma: Type (variant) */
  type?: "markers" | "route" | "area";
  /** Figma: Show controls (boolean) */
  showControls?: boolean;
  /** Figma: Zoom in icon (swap) */
  zoomInIcon?: React.ReactNode;
  /** Figma: Zoom out icon (swap) */
  zoomOutIcon?: React.ReactNode;
  /** Figma: Locate icon (swap) */
  locateIcon?: React.ReactNode;
  /** Figma: Placeholder (text) */
  placeholder?: string;
};

/** One DS Map: shows where something is; the address or route is also given in text, and controls are named buttons. */
export function Map({ type = "markers", showControls = true, zoomInIcon, zoomOutIcon, locateIcon, placeholder = "Seri Studio, 12 Jalan Damai, Sentul" }: MapProps) {
  return (
    <figure style={{ margin: 0, position: "relative", height: 240, borderRadius: "var(--radius-lg)", background: "var(--color-surface-sunken)", overflow: "hidden" }}>
      <svg role="img" aria-label={`Map: ${placeholder}`} width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice">
        <path d="M0 160 Q80 120 160 150 T320 110" fill="none" stroke="var(--color-border-default)" strokeWidth={8} />
        {type === "route" && <path d="M60 180 L140 140 L240 120" fill="none" stroke="var(--color-text-primary)" strokeWidth={3} strokeDasharray="6 4" />}
        {type === "area" && <circle cx={160} cy={120} r={60} fill="var(--color-dataviz-categorical-1)" opacity={0.25} />}
        <circle cx={160} cy={120} r={8} fill="var(--color-text-primary)" /></svg>
      <figcaption className="one-sr-only">{placeholder}</figcaption>
      {showControls && <div style={{ position: "absolute", right: 8, top: 8, ...stack("4px") }}>{[["Zoom in", zoomInIcon ?? "+"], ["Zoom out", zoomOutIcon ?? "−"], ["Show my location", locateIcon ?? "◎"]].map(([l, ic]) => <button key={l as string} type="button" aria-label={l as string} style={{ ...pill(), width: 40, padding: 0, justifyContent: "center", background: "var(--color-surface-raised)" }}><span aria-hidden>{ic}</span></button>)}</div>}
    </figure>
  );
}
