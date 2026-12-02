import * as React from "react";
import { card, stone, muted, row, stack, pill, btnReset } from "./_parts";
import { fieldStyle, useDismiss } from "./_internal";

export type MegaMenuProps = {
  /** Figma: Type (variant) */
  type?: "columns-feature" | "columns";
  /** Figma: Feature eyebrow (text) */
  featureEyebrow?: string;
  /** Figma: Show icon (boolean) */
  showIcon?: boolean;
  /** Figma: Icon (swap) */
  icon?: React.ReactNode;
  /** Figma: Featured (slot) */
  featured?: React.ReactNode;
};

/** One DS Mega menu: rich product menu that opens on click (aria-expanded), closes on Escape or outside click; up to 3 columns. */
export function MegaMenu({ type = "columns-feature", featureEyebrow = "New", showIcon = true, icon, featured }: MegaMenuProps) {
  const id = React.useId(); const [open, setOpen] = React.useState(true); const ref = React.useRef<HTMLDivElement>(null); useDismiss(open, () => setOpen(false), ref);
  const cols = [{ t: "Book", l: ["Online booking", "Waitlist", "Deposits"] }, { t: "Run", l: ["Calendar", "Staff", "Reports"] }, ...(type === "columns" ? [{ t: "Grow", l: ["Reviews", "Campaigns"] }] : [])];
  return (
    <div style={{ position: "relative" }} ref={ref}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="label-md" style={{ ...btnReset, minHeight: 44 }}>Product</button>
      {open && <div id={id} style={{ position: "absolute", top: "100%", left: 0, marginTop: 8, display: "grid", gridTemplateColumns: type === "columns-feature" ? "1fr 1fr 1.2fr" : "1fr 1fr 1fr", gap: "var(--space-stack-group)", padding: "var(--space-inset-lg)", width: 720, ...card, boxShadow: "var(--elevation-3)", zIndex: "var(--z-dropdown)" as unknown as number }}>
        {cols.map((c) => <nav key={c.t} aria-label={c.t}><span className="label-sm" style={muted}>{c.t}</span><ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0", ...stack("var(--space-stack-xs)") }}>{c.l.map((l) => <li key={l}><a href="#" className="body-md" style={{ color: "inherit", textDecoration: "none" }}>{l}</a></li>)}</ul></nav>)}
        {type === "columns-feature" && (featured ?? <a href="#" style={{ ...stone, color: "inherit", textDecoration: "none", ...stack("var(--space-stack-xs)") }}>{showIcon && icon && <span aria-hidden style={{ display: "flex" }}>{icon}</span>}<span className="label-sm" style={muted}>{featureEyebrow}</span><span className="label-lg">AI receptionist</span></a>)}
      </div>}
    </div>
  );
}
