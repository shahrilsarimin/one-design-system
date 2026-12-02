import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type QRCodeProps = {
  /** Figma: Size (variant) */
  size?: "medium" | "small";
  /** Figma: State (variant) */
  state?: "default" | "expired";
  /** Figma: Caption (text) */
  caption?: string;
  /** Figma: Show caption (boolean) */
  showCaption?: boolean;
  /** Figma: Expired label (text) */
  expiredLabel?: string;
};

/** One DS QR code: a code to scan, with a caption saying what scanning does; expired codes say so in words and offer a refresh. */
export function QRCode({ size = "medium", state = "default", caption = "Scan to book with Seri Studio", showCaption = true, expiredLabel = "Expired. Refresh" }: QRCodeProps) {
  return (
    <figure style={{ margin: 0, display: "grid", justifyItems: "center", gap: 8 }}>
      <div style={{ position: "relative" }}><svg role="img" aria-label={state === "expired" ? "Expired QR code" : `QR code: ${caption}`} viewBox="0 0 21 21" width={size === "small" ? 96 : 160} height={size === "small" ? 96 : 160} shapeRendering="crispEdges" style={{ opacity: state === "expired" ? 0.2 : 1 }}>{Array.from({ length: 441 }, (_, i) => (i * 11) % 7 < 3 ? <rect key={i} x={i % 21} y={Math.floor(i / 21)} width={1} height={1} fill="currentColor" /> : null)}</svg>
        {state === "expired" && <span role="status" className="label-md" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{expiredLabel}</span>}</div>
      {showCaption && <figcaption className="body-sm" style={muted}>{caption}</figcaption>}
    </figure>
  );
}
