import * as React from "react";

export type StickyCTABarProps = { visible: boolean; text?: string; children: React.ReactNode; label?: string };

/** One DS Sticky CTA bar: keeps the one next step in reach on a long marketing page once the hero action scrolls away, and hides above the footer (the page decides via visible). Never covers the focused element: the page should add scroll-padding-bottom. */
export function StickyCTABar({ visible, text, children, label = "Next step" }: StickyCTABarProps) {
  if (!visible) return null;
  return (
    <aside aria-label={label} style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: "var(--z-sticky)" as unknown as number, display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--space-inline-md)",
      padding: "var(--space-inset-sm) var(--layout-margin)", background: "var(--color-surface-base)", boxShadow: "var(--elevation-3)" }}>
      {text && <span className="body-md">{text}</span>}
      {children}
    </aside>
  );
}
