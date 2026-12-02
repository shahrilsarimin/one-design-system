import * as React from "react";

export type ActionBarProps = { count: number; noun?: string; onClear: () => void; children: React.ReactNode };

/** One DS Action bar: bulk actions for selected items. Hidden until one is selected; the count is announced politely; up to 4 actions, the rest in a menu. */
export function ActionBar({ count, noun = "selected", onClear, children }: ActionBarProps) {
  return (
    <>
      <span aria-live="polite" className="one-sr-only">{count ? `${count} ${noun}` : ""}</span>
      {count > 0 && (
        <div role="toolbar" aria-label={`${count} ${noun}`} style={{ display: "flex", alignItems: "center", gap: "var(--space-inline-md)", padding: "var(--space-inset-sm) var(--space-inset-md)", borderRadius: "var(--radius-pill)",
          background: "var(--color-surface-inverse)", color: "var(--color-text-inverse)", boxShadow: "var(--elevation-3)" }}>
          <button type="button" aria-label="Clear selection" onClick={onClear} style={{ border: 0, background: "transparent", color: "inherit", minWidth: 32, minHeight: 32 }}><span aria-hidden>×</span></button>
          <span className="label-md">{count} {noun}</span>
          <div style={{ display: "flex", gap: "var(--space-inline-sm)", marginLeft: "auto" }}>{children}</div>
        </div>
      )}
    </>
  );
}
