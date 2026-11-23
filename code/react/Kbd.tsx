import type * as React from "react";
/** One DS Kbd: shortcut chip, radius/xs. Small (--kbd-height-sm, inline with body text) and Medium (--kbd-height-md, menus and palettes).
 * The .one-hide-touch class hides it on devices without hover (touch). */
export type KbdProps = { children: React.ReactNode; size?: "sm" | "md" };

export function Kbd({ children, size = "sm" }: KbdProps) {
  return (
    <kbd
      className={(size === "md" ? "body-sm" : "caption") + " one-hide-touch"}
      style={{ borderRadius: "var(--radius-xs)", background: "var(--color-surface-sunken)", color: "var(--color-text-secondary)", padding: "var(--space-inset-2xs) var(--space-inline-icon)",
        minHeight: size === "md" ? "var(--kbd-height-md)" : "var(--kbd-height-sm)", display: "inline-flex", alignItems: "center" }}
    >
      {children}
    </kbd>
  );
}
