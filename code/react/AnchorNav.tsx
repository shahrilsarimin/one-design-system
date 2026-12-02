import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type AnchorNavProps = {
  /** Figma: Orientation (variant) */
  orientation?: "vertical" | "horizontal";
  /** Figma: Heading (text) */
  heading?: string;
  /** Figma: Show heading (boolean) */
  showHeading?: boolean;
  /** Figma: Items (slot) */
  items?: React.ReactNode;
};

/** One DS Anchor nav: jumps between sections of a long page and marks where you are (aria-current location). Not the main navigation. */
export function AnchorNav({ orientation = "vertical", heading = "On this page", showHeading = true, items }: AnchorNavProps) {
  return (
    <nav aria-label={heading} style={stack("var(--space-stack-xs)")}>
      {showHeading && <span className="label-sm" style={muted}>{heading}</span>}
      <ul style={{ display: "flex", flexDirection: orientation === "horizontal" ? "row" : "column", gap: 4, listStyle: "none", margin: 0, padding: 0 }}>
        {items ?? ["Overview", "Pricing", "FAQ"].map((l, i) => <li key={l}><a href={`#${l.toLowerCase()}`} aria-current={i === 0 ? "location" : undefined} className="body-sm" style={{ display: "block", padding: "6px 10px", borderRadius: "var(--radius-sm)", color: "inherit", textDecoration: "none", boxShadow: i === 0 ? (orientation === "horizontal" ? "inset 0 -2px 0 var(--color-text-primary)" : "inset 2px 0 0 var(--color-text-primary)") : undefined }}>{l}</a></li>)}
      </ul>
    </nav>
  );
}
