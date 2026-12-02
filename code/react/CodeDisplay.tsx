import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type CodeDisplayProps = {
  /** Figma: Type (variant) */
  type?: "qr" | "barcode";
  /** Figma: Value (text) */
  value?: string;
  /** Figma: Hint (text) */
  hint?: string;
};

/** One DS Code display: a scannable code with its value in text beside it, so people can type it if scanning fails. */
export function CodeDisplay({ type = "qr", value = "SERI-4417", hint = "Show this at the counter" }: CodeDisplayProps) {
  return (
    <figure style={{ margin: 0, display: "grid", justifyItems: "center", gap: 8, ...card }}>
      {type === "qr" ? <svg role="img" aria-label={`QR code for ${value}`} viewBox="0 0 21 21" width={160} height={160} shapeRendering="crispEdges">{Array.from({ length: 21 * 21 }, (_, i) => ((i * 7) % 5 < 2 || [0, 1, 2, 18, 19, 20].includes(i % 21) && [0, 1, 2, 18, 19, 20].includes(Math.floor(i / 21))) ? <rect key={i} x={i % 21} y={Math.floor(i / 21)} width={1} height={1} fill="currentColor" /> : null)}</svg>
        : <svg role="img" aria-label={`Barcode for ${value}`} viewBox="0 0 120 40" width={240} height={80}>{Array.from({ length: 40 }, (_, i) => <rect key={i} x={i * 3} y={0} width={(i * 13) % 3 === 0 ? 2 : 1} height={40} fill="currentColor" />)}</svg>}
      <figcaption style={{ textAlign: "center" }}><span className="numeric-md" style={{ letterSpacing: "0.1em" }}>{value}</span><br /><span className="body-xs" style={muted}>{hint}</span></figcaption>
    </figure>
  );
}
