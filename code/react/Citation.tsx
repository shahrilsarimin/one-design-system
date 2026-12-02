import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type CitationProps = {
  /** Figma: Type (variant) */
  type?: "inline" | "card";
  /** Figma: Source (text) */
  source?: string;
  /** Figma: Excerpt (text) */
  excerpt?: string;
  /** Figma: Index (text) */
  index?: string;
};

/** One DS Citation: points to where an AI claim came from; every number links to a real source the user can open. */
export function Citation({ type = "inline", source = "Booking policy.pdf, page 2", excerpt = "Deposits are refunded if cancelled 24 hours before.", index = "1" }: CitationProps) {
  return (
    <>{type === "inline" ? <sup><a href="#" aria-label={`Source ${index}: ${source}`} className="label-xs" style={{ ...pill(), height: 18, padding: "0 6px", textDecoration: "none" }}>{index}</a></sup>
      : <a href="#" style={{ ...card, display: "grid", gap: 4, textDecoration: "none", color: "inherit" }}><span className="label-sm"><span style={muted}>{index}</span> {source}</span><span className="body-sm" style={muted}>{excerpt}</span></a>}</>
  );
}
