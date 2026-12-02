import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";

export type InstitutionCardProps = {
  /** Figma: Holdings (slot) */
  holdings?: React.ReactNode;
  /** Figma: Name (text) */
  name?: string;
  /** Figma: Meta (text) */
  meta?: string;
  /** Figma: Show change (boolean) */
  showChange?: boolean;
  /** Figma: Show top holding (boolean) */
  showTopHolding?: boolean;
  /** Figma: Show increased (boolean) */
  showIncreased?: boolean;
  /** Figma: Logo (swap) */
  logo?: React.ReactNode;
  /** Figma: Section label (text) */
  sectionLabel?: string;
  /** Figma: Increased section label (text) */
  increasedSectionLabel?: string;
};

/** One DS Institution card: one fund or institution with its headline change and top holdings; holdings are chips, change is said in words. */
export function InstitutionCard({ holdings, name = "Lestari Fund", meta = "Updated 2 Dec", showChange = true, showTopHolding = true, showIncreased = true, logo, sectionLabel = "Top holdings", increasedSectionLabel = "Increased this quarter" }: InstitutionCardProps) {
  return (
    <article style={{ ...card, ...stack("var(--space-stack-sm)") }}>
      <div style={row}><span aria-hidden style={{ display: "flex" }}>{logo ?? <span className="label-sm" style={{ width: 40, height: 40, borderRadius: 10, display: "grid", placeItems: "center", background: "var(--color-surface-sunken)" }}>LF</span>}</span>
        <div style={{ flex: 1 }}><h3 className="label-lg" style={{ margin: 0 }}>{name}</h3><span className="body-xs" style={muted}>{meta}</span></div>{showChange && <span className="label-sm"><span className="one-sr-only">Up </span>↑ 4.2%</span>}</div>
      {showTopHolding && <><span className="label-xs" style={muted}>{sectionLabel}</span>{holdings}</>}
      {showIncreased && <span className="label-xs" style={muted}>{increasedSectionLabel}</span>}
    </article>
  );
}
