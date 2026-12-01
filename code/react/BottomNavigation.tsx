import * as React from "react";

export type BottomNavItem = { label: string; icon: React.ReactNode; href?: string; active?: boolean; onSelect?: () => void; badge?: string };
export type BottomNavigationProps = { label?: string; items: BottomNavItem[] };

/** One DS Bottom navigation: a named nav landmark with 3 to 5 destinations. The current one carries aria-current="page". Labels may be 10 px here only (TOK-09). */
export function BottomNavigation({ label = "Main", items }: BottomNavigationProps) {
  return (
    <nav aria-label={label} style={{ position: "sticky", bottom: 0, display: "flex", justifyContent: "space-around", padding: "var(--space-inset-xs) var(--space-inset-sm) calc(var(--space-inset-xs) + env(safe-area-inset-bottom))",
      background: "var(--tabbar-bg)", backdropFilter: "blur(20px)" }}>
      {items.map((it) => {
        const content = (
          <>
            <span aria-hidden style={{ display: "inline-flex", color: it.active ? "var(--tabbar-icon-active)" : "var(--tabbar-icon-inactive)" }}>{it.icon}</span>
            <span className="label-2xs">{it.label}</span>
            {it.badge && <span className="label-2xs" aria-label={`${it.badge} new`} style={{ position: "absolute", top: 2, right: 8, padding: "0 4px", borderRadius: "var(--radius-pill)", background: "var(--color-feedback-error-icon)", color: "var(--color-text-inverse)" }}>{it.badge}</span>}
          </>
        );
        const st: React.CSSProperties = { position: "relative", display: "grid", justifyItems: "center", gap: 2, minWidth: 64, minHeight: 48, padding: "var(--space-inset-xs)", border: 0, background: "transparent",
          color: it.active ? "var(--color-text-primary)" : "var(--color-text-secondary)", textDecoration: "none" };
        return it.href
          ? <a key={it.label} href={it.href} aria-current={it.active ? "page" : undefined} style={st}>{content}</a>
          : <button key={it.label} type="button" aria-current={it.active ? "page" : undefined} onClick={it.onSelect} style={st}>{content}</button>;
      })}
    </nav>
  );
}
