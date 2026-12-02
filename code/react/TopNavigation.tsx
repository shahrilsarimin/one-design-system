import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type TopNavigationProps = {
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  brand?: string;
  links?: string[];
};

/** One DS Top navigation: site header: brand, a labelled main nav with the current page marked, one filled action. */
export function TopNavigation({ icon, brand = "Seri Studio", links = ["Product", "Pricing", "Customers", "Blog"] }: TopNavigationProps) {
  return (
    <header style={{ ...row, justifyContent: "space-between", padding: "12px var(--layout-margin)", background: "var(--color-surface-base)", borderBottom: "1px solid var(--color-border-subtle)" }}>
      <a href="/" className="label-lg" style={{ color: "inherit", textDecoration: "none" }}>{brand}</a>
      <nav aria-label="Main"><ul style={{ ...row, listStyle: "none", margin: 0, padding: 0 }}>{links.map((l, i) => <li key={l}><a href="#" aria-current={i === 0 ? "page" : undefined} className="label-md" style={{ color: "inherit", textDecoration: "none", padding: "8px 4px", display: "inline-block" }}>{l}</a></li>)}</ul></nav>
      <div style={row}>{icon && <button type="button" aria-label="Search" style={{ ...btnReset, width: 44, height: 44 }}><span aria-hidden style={{ display: "flex", justifyContent: "center" }}>{icon}</span></button>}<a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>Get started</a></div>
    </header>
  );
}
