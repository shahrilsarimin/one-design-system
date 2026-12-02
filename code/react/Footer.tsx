import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type FooterProps = {
  /** Figma: Tone (variant) */
  tone?: "light" | "dark";
  /** Figma: Status (text) */
  status?: string;
  /** Figma: Legal (text) */
  legal?: string;
  /** Figma: Columns (slot) */
  columns?: React.ReactNode;
};

/** One DS Footer: site footer: up to 5 link columns as named navs, legal line and status; doesn't repeat the full nav. */
export function Footer({ tone = "light", status = "All systems normal", legal = "© 2026 Seri Studio Sdn Bhd", columns }: FooterProps) {
  const cols = [{ t: "Product", l: ["Booking", "Payments", "AI receptionist"] }, { t: "Company", l: ["About", "Careers"] }, { t: "Help", l: ["Support", "Status", "Privacy"] }];
  return (
    <footer style={{ padding: "var(--space-layout-md) var(--layout-margin)", background: tone === "dark" ? "var(--color-surface-inverse)" : "var(--color-surface-sunken)", color: tone === "dark" ? "var(--color-text-inverse)" : undefined, ...stack("var(--space-stack-group)") }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "var(--space-stack-group)" }}>{columns ?? cols.map((c) => <nav key={c.t} aria-label={c.t}><h2 className="label-md" style={{ margin: 0 }}>{c.t}</h2><ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0", ...stack("var(--space-stack-xs)") }}>{c.l.map((l) => <li key={l}><a href="#" className="body-sm" style={{ color: "inherit" }}>{l}</a></li>)}</ul></nav>)}</div>
      <div style={{ ...row, justifyContent: "space-between", flexWrap: "wrap" }} className="body-sm"><span>{legal}</span><span>{status}</span></div>
    </footer>
  );
}
