import * as React from "react";
import { Switch } from "./Switch";

export type ListItemProps = {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  type?: "navigation" | "value" | "toggle";
  value?: string;
  checked?: boolean;
  onToggle?: (checked: boolean) => void;
  onClick?: () => void;
  href?: string;
  divider?: boolean;
  disabled?: boolean;
};

/** One DS List item: a 64 px row on layout/edge-inset. Navigation rows are links or buttons with a chevron; Value rows show a value; Toggle rows hold a Switch named by the title. */
export function ListItem({ title, subtitle, leading, type = "navigation", value, checked = false, onToggle, onClick, href, divider, disabled }: ListItemProps) {
  const body = (
    <>
      {leading && <span aria-hidden style={{ display: "inline-grid", placeItems: "center", width: 40, height: 40, borderRadius: "50%", background: "var(--color-surface-sunken)", flex: "none" }}>{leading}</span>}
      <span style={{ display: "grid", gap: "var(--space-stack-xs)", flex: 1, minWidth: 0, textAlign: "start" }}>
        <span className="body-md" style={{ color: "var(--color-text-primary)" }}>{title}</span>
        {subtitle && <span className="body-sm" style={{ color: "var(--color-text-secondary)" }}>{subtitle}</span>}
      </span>
      {type === "value" && value && <span className="body-md" style={{ color: "var(--color-text-secondary)" }}>{value}</span>}
      {type === "navigation" && <span aria-hidden style={{ color: "var(--color-text-tertiary)" }}>›</span>}
    </>
  );
  const row: React.CSSProperties = { display: "flex", alignItems: "center", gap: "var(--space-inline-md)", width: "100%", minHeight: "var(--row-height)", padding: "var(--space-inset-sm) var(--layout-edge-inset)",
    background: "var(--color-surface-base)", border: 0, borderBottom: divider ? "1px solid var(--row-divider)" : 0, color: "inherit", textDecoration: "none", opacity: disabled ? "var(--opacity-disabled)" : undefined };
  if (type === "toggle") {
    return <div style={row}>{body}<Switch label={title} checked={checked} onChange={onToggle} disabled={disabled} /></div>;
  }
  if (href && !disabled) return <a href={href} className="one-press" style={row}>{body}</a>;
  if (onClick || type === "navigation") return <button type="button" className="one-press" onClick={onClick} disabled={disabled} style={row}>{body}</button>;
  return <div style={row}>{body}</div>;
}
