import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type PageHeaderProps = {
  /** Figma: Title (text) */
  title?: string;
  /** Figma: Description (text) */
  description?: string;
  /** Figma: Show breadcrumbs (boolean) */
  showBreadcrumbs?: boolean;
  /** Figma: Show description (boolean) */
  showDescription?: boolean;
  /** Figma: Show actions (boolean) */
  showActions?: boolean;
  /** Figma: Actions (slot) */
  actions?: React.ReactNode;
  /** Figma: Back label (text) */
  backLabel?: string;
};

/** One DS Page header: opens a page with where you are, what it's for and its main action; one level 1 heading. */
export function PageHeader({ title = "Bookings", description = "Everything booked for this week.", showBreadcrumbs = true, showDescription = true, showActions = true, actions, backLabel = "Dashboard" }: PageHeaderProps) {
  return (
    <header style={{ ...stack("var(--space-stack-sm)"), paddingBottom: "var(--space-stack-md)" }}>
      {showBreadcrumbs && <nav aria-label="Breadcrumb"><a href="#" className="body-sm" style={{ color: "var(--color-text-secondary)" }}>‹ {backLabel}</a></nav>}
      <div style={{ ...row, justifyContent: "space-between", flexWrap: "wrap" }}><h1 className="heading-lg" style={{ margin: 0 }}>{title}</h1>{showActions && <div style={row}>{actions ?? <a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>New booking</a>}</div>}</div>
      {showDescription && <p className="body-md" style={{ margin: 0, ...muted }}>{description}</p>}
    </header>
  );
}
