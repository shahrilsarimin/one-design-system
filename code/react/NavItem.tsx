import * as React from "react";

export type NavItemProps = { label: string; icon: React.ReactNode; active?: boolean; count?: string;
  /** Words read after the count, for example "unread messages" (default "new"). */ countLabel?: string;
  href?: string; onClick?: () => void;
  /** Not available: no navigation, dimmed, skipped by Tab. */ disabled?: boolean };

/** One DS Nav item: 36 high (sidebar on tablet and up), radius 8. Hover and pressed fills come from .one-button--ghost,
 * the active fill from --sidebar-item-active; .one-hit keeps the hit area at the touch target. A link with href, otherwise a button. */
export function NavItem({ label, icon, active, count, countLabel = "new", href, onClick, disabled }: NavItemProps) {
  const style = { ...(active ? ({ "--one-bg": "var(--sidebar-item-active)", "--one-bg-hover": "var(--sidebar-item-active)" } as React.CSSProperties) : {}),
    display: "flex", alignItems: "center", gap: "var(--space-inline-md)", width: "100%", border: 0, cursor: "pointer", textAlign: "start" as const,
    height: "calc(var(--button-height-sm) + var(--space-inline-xs))", padding: "0 calc(var(--space-inset-sm) + var(--space-inset-2xs))", borderRadius: "var(--radius-md)", textDecoration: "none" };
  const content = (
    <>
      <span style={{ color: disabled ? "var(--color-icon-disabled)" : "var(--color-icon-primary)", display: "inline-flex" }}>{icon}</span>
      <span style={{ flex: 1 }}>{label}</span>
      {count && (
        <span className="label-sm" style={{ background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", borderRadius: "var(--radius-pill)", padding: "0 var(--space-inline-icon)" }}>
          {count}<span className="one-sr-only"> {countLabel}</span>
        </span>
      )}
    </>
  );
  const cls = "label-md one-button one-button--ghost one-press one-hit";
  if (disabled) return <button type="button" disabled className={cls} style={{ ...style, cursor: "not-allowed" }}>{content}</button>;
  return href
    ? <a href={href} aria-current={active ? "page" : undefined} className={cls} style={style}>{content}</a>
    : <button type="button" aria-current={active ? "page" : undefined} onClick={onClick} className={cls} style={style}>{content}</button>;
}
