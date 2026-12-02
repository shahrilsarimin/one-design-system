import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type BreadcrumbsProps = {
  /** Figma: Parent crumb (text) */
  parentCrumb?: string;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Current page (text) */
  currentPage?: string;
};

/** One DS Breadcrumbs: shows where you are in a hierarchy; the current page is marked aria-current. On mobile use a back link. */
export function Breadcrumbs({ parentCrumb = "Bookings", icon, currentPage = "Aisyah Rahman" }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb"><ol style={{ ...row, gap: 6, listStyle: "none", margin: 0, padding: 0 }} className="body-sm">
      <li style={row}><a href="#" style={{ color: "var(--color-text-secondary)" }}>{parentCrumb}</a><span aria-hidden style={{ display: "flex", ...muted }}>{icon ?? "/"}</span></li>
      <li><span aria-current="page">{currentPage}</span></li>
    </ol></nav>
  );
}
